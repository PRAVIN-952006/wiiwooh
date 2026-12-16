import { createServer, type Server as HttpServer } from "node:http";
import type { AddressInfo } from "node:net";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { Server } from "socket.io";
import { io as createClient, type Socket as ClientSocket } from "socket.io-client";
import { EVENTS, type Ack, type RoomStatePayload } from "@wiiwooh/shared";
import { Rooms } from "./rooms";
import { registerHandlers } from "./socket";

type CreateAck = Ack<{ code: string; hostToken: string }>;
type JoinAck = Ack<{ playerId: string; token: string }>;

const emitAck = <T>(socket: ClientSocket, event: string, payload: unknown): Promise<T> =>
  new Promise((resolve) => {
    socket.emit(event, payload, (res: T) => resolve(res));
  });

const waitForRoomState = (
  socket: ClientSocket,
  predicate: (state: RoomStatePayload) => boolean,
  timeoutMs = 1500
): Promise<RoomStatePayload> =>
  new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      socket.off(EVENTS.roomState, handler);
      reject(new Error("Timed out waiting for matching room:state"));
    }, timeoutMs);
    const handler = (state: RoomStatePayload) => {
      if (!predicate(state)) return;
      clearTimeout(timer);
      socket.off(EVENTS.roomState, handler);
      resolve(state);
    };
    socket.on(EVENTS.roomState, handler);
  });

const waitMs = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

describe("socket player reconnection cleanup", () => {
  let httpServer: HttpServer;
  let io: Server;
  let rooms: Rooms;
  let url: string;
  let clients: ClientSocket[];

  const connectClient = async (): Promise<ClientSocket> => {
    const client = createClient(url, {
      transports: ["websocket"],
      reconnection: false,
    });
    clients.push(client);
    await new Promise<void>((resolve, reject) => {
      client.once("connect", () => resolve());
      client.once("connect_error", (err) => reject(err));
    });
    return client;
  };

  beforeEach(async () => {
    clients = [];
    rooms = new Rooms();
    httpServer = createServer();
    io = new Server(httpServer);
    registerHandlers(io, rooms);
    await new Promise<void>((resolve) => httpServer.listen(0, "127.0.0.1", () => resolve()));
    const { port } = httpServer.address() as AddressInfo;
    url = ["http:", "//127.0.0.1:", String(port)].join("");
  });

  afterEach(async () => {
    for (const c of clients) {
      if (c.connected) c.disconnect();
      c.removeAllListeners();
    }
    await new Promise<void>((resolve) => io.close(() => resolve()));
    if (httpServer.listening) {
      await new Promise<void>((resolve) => httpServer.close(() => resolve()));
    }
  });

  it("removes the previous live socket from the room, clears its data, and stops room:state broadcasts to it", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    expect(created.ok).toBe(true);
    if (!created.ok) throw new Error(created.error);

    const oldClient = await connectClient();
    const firstStatePromise = waitForRoomState(oldClient, (s) => s.players.length === 1);
    const firstJoin = await emitAck<JoinAck>(oldClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Alice",
      color: "sky",
    });
    expect(firstJoin.ok).toBe(true);
    if (!firstJoin.ok) throw new Error(firstJoin.error);
    await firstStatePromise;

    const oldReceived: RoomStatePayload[] = [];
    oldClient.on(EVENTS.roomState, (state: RoomStatePayload) => oldReceived.push(state));

    const newClient = await connectClient();
    const reclaim = await emitAck<JoinAck>(newClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Alice",
      color: "sky",
      token: firstJoin.token,
    });
    expect(reclaim.ok).toBe(true);
    if (!reclaim.ok) throw new Error(reclaim.error);

    // Original player ID and token are preserved
    expect(reclaim.playerId).toBe(firstJoin.playerId);
    expect(reclaim.token).toBe(firstJoin.token);

    // Server-side membership and socket.data assertions
    const oldServerSocket = io.sockets.sockets.get(oldClient.id!);
    const newServerSocket = io.sockets.sockets.get(newClient.id!);
    expect(oldServerSocket).toBeDefined();
    expect(newServerSocket).toBeDefined();
    expect(oldServerSocket!.rooms.has(created.code)).toBe(false);
    expect(oldServerSocket!.data.roomCode).toBeUndefined();
    expect(oldServerSocket!.data.playerId).toBeUndefined();
    expect(newServerSocket!.rooms.has(created.code)).toBe(true);
    expect(newServerSocket!.data.roomCode).toBe(created.code);
    expect(newServerSocket!.data.playerId).toBe(firstJoin.playerId);

    const room = rooms.get(created.code)!;
    expect(room.players.get(firstJoin.playerId)?.socketId).toBe(newClient.id);

    // Observable behaviour: trigger a broadcast and confirm only newClient receives room:state
    const newStatePromise = waitForRoomState(newClient, (s) => s.mode === "coop");
    const modeAck = await emitAck<Ack>(host, EVENTS.roomSetMode, { mode: "coop" });
    expect(modeAck.ok).toBe(true);
    const newState = await newStatePromise;
    expect(newState.mode).toBe("coop");

    await waitMs(50);
    expect(oldReceived).toHaveLength(0);
  });

  it("keeps the socket in the room when the same socket sends player:join twice", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    if (!created.ok) throw new Error(created.error);

    const player = await connectClient();
    const first = await emitAck<JoinAck>(player, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Bob",
      color: "orange",
    });
    if (!first.ok) throw new Error(first.error);

    const second = await emitAck<JoinAck>(player, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Bob",
      color: "orange",
      token: first.token,
    });
    expect(second.ok).toBe(true);
    if (!second.ok) throw new Error(second.error);
    expect(second.playerId).toBe(first.playerId);
    expect(second.token).toBe(first.token);

    const serverSocket = io.sockets.sockets.get(player.id!)!;
    expect(serverSocket.rooms.has(created.code)).toBe(true);
    expect(serverSocket.data.roomCode).toBe(created.code);
    expect(serverSocket.data.playerId).toBe(first.playerId);

    const statePromise = waitForRoomState(player, (s) => s.mode === "coop");
    const modeAck = await emitAck<Ack>(host, EVENTS.roomSetMode, { mode: "coop" });
    expect(modeAck.ok).toBe(true);
    const state = await statePromise;
    expect(state.mode).toBe("coop");
  });

  it("reconnects cleanly after the old socket has already disconnected", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    if (!created.ok) throw new Error(created.error);

    const oldClient = await connectClient();
    const first = await emitAck<JoinAck>(oldClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Cara",
      color: "green",
    });
    if (!first.ok) throw new Error(first.error);

    const disconnectedStatePromise = waitForRoomState(
      host,
      (s) => s.players.some((p) => p.id === first.playerId && !p.connected)
    );
    oldClient.disconnect();
    const disconnectedState = await disconnectedStatePromise;
    expect(disconnectedState.players.find((p) => p.id === first.playerId)?.connected).toBe(false);

    const newClient = await connectClient();
    const reconnectedStatePromise = waitForRoomState(
      host,
      (s) => s.players.some((p) => p.id === first.playerId && p.connected)
    );
    const reclaim = await emitAck<JoinAck>(newClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Cara",
      color: "green",
      token: first.token,
    });
    expect(reclaim.ok).toBe(true);
    if (!reclaim.ok) throw new Error(reclaim.error);
    expect(reclaim.playerId).toBe(first.playerId);
    expect(reclaim.token).toBe(first.token);

    const reconnectedState = await reconnectedStatePromise;
    expect(reconnectedState.players.find((p) => p.id === first.playerId)?.connected).toBe(true);
  });

  it("keeps the reclaimed player connected when the old socket disconnects late", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    if (!created.ok) throw new Error(created.error);

    const oldClient = await connectClient();
    const first = await emitAck<JoinAck>(oldClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Dan",
      color: "pink",
    });
    if (!first.ok) throw new Error(first.error);

    const newClient = await connectClient();
    const reclaim = await emitAck<JoinAck>(newClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Dan",
      color: "pink",
      token: first.token,
    });
    expect(reclaim.ok).toBe(true);
    if (!reclaim.ok) throw new Error(reclaim.error);

    // Late disconnect from old socket
    oldClient.disconnect();
    await waitMs(50);

    // Observable room:state broadcast confirms reclaimed player is still connected
    const statePromise = waitForRoomState(newClient, (s) => s.mode === "coop");
    const modeAck = await emitAck<Ack>(host, EVENTS.roomSetMode, { mode: "coop" });
    expect(modeAck.ok).toBe(true);
    const state = await statePromise;
    const dan = state.players.find((p) => p.id === first.playerId);
    expect(dan?.connected).toBe(true);
    expect(rooms.get(created.code)?.players.get(first.playerId)?.socketId).toBe(newClient.id);
  });

  it("does not affect an existing player when an invalid token fails to join", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    if (!created.ok) throw new Error(created.error);

    const existingClient = await connectClient();
    const first = await emitAck<JoinAck>(existingClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Eve",
      color: "sky",
    });
    if (!first.ok) throw new Error(first.error);

    const badClient = await connectClient();
    const badJoin = await emitAck<JoinAck>(badClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "Eve",
      color: "sky",
      token: "invalid-token-does-not-match",
    });
    expect(badJoin.ok).toBe(false);

    const existingServerSocket = io.sockets.sockets.get(existingClient.id!)!;
    expect(existingServerSocket.rooms.has(created.code)).toBe(true);
    expect(existingServerSocket.data.roomCode).toBe(created.code);
    expect(existingServerSocket.data.playerId).toBe(first.playerId);
    expect(rooms.get(created.code)?.players.get(first.playerId)?.socketId).toBe(existingClient.id);

    const statePromise = waitForRoomState(existingClient, (s) => s.mode === "coop");
    const modeAck = await emitAck<Ack>(host, EVENTS.roomSetMode, { mode: "coop" });
    expect(modeAck.ok).toBe(true);
    const state = await statePromise;
    expect(state.mode).toBe("coop");
  });

  it("does not clear or remove an old socket that has since joined as a different player", async () => {
    const host = await connectClient();
    const created = await emitAck<CreateAck>(host, EVENTS.roomCreate, {});
    if (!created.ok) throw new Error(created.error);

    const sharedClient = await connectClient();
    const playerOne = await emitAck<JoinAck>(sharedClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "PlayerOne",
      color: "sky",
    });
    if (!playerOne.ok) throw new Error(playerOne.error);

    // Same socket joins as a different player
    const playerTwo = await emitAck<JoinAck>(sharedClient, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "PlayerTwo",
      color: "orange",
    });
    if (!playerTwo.ok) throw new Error(playerTwo.error);
    expect(playerTwo.playerId).not.toBe(playerOne.playerId);

    // Another socket reclaims PlayerOne using PlayerOne's token
    const reclaimer = await connectClient();
    const reclaim = await emitAck<JoinAck>(reclaimer, EVENTS.playerJoin, {
      roomCode: created.code,
      name: "PlayerOne",
      color: "sky",
      token: playerOne.token,
    });
    expect(reclaim.ok).toBe(true);
    if (!reclaim.ok) throw new Error(reclaim.error);

    // sharedClient still belongs to PlayerTwo and must keep its room membership and identity
    const sharedServerSocket = io.sockets.sockets.get(sharedClient.id!)!;
    expect(sharedServerSocket.rooms.has(created.code)).toBe(true);
    expect(sharedServerSocket.data.roomCode).toBe(created.code);
    expect(sharedServerSocket.data.playerId).toBe(playerTwo.playerId);

    const statePromise = waitForRoomState(sharedClient, (s) => s.mode === "coop");
    const modeAck = await emitAck<Ack>(host, EVENTS.roomSetMode, { mode: "coop" });
    expect(modeAck.ok).toBe(true);
    const state = await statePromise;
    expect(state.mode).toBe("coop");
  });
});
