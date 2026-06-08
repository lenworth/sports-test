/**
 * Native multiplayer stub — WebSocket-ready architecture.
 * Swap transport layer when backend is available.
 */
export class MultiplayerRoom {
  constructor(roomId = null) {
    this.roomId = roomId;
    this.players = [];
    this.listeners = new Map();
    this.connected = false;
  }

  on(event, callback) {
    if (!this.listeners.has(event)) this.listeners.set(event, []);
    this.listeners.get(event).push(callback);
  }

  emit(event, data) {
    (this.listeners.get(event) || []).forEach((cb) => cb(data));
  }

  async connect(roomId) {
    this.roomId = roomId;
    // Future: new WebSocket(`wss://api.sportsacademygames.com/rooms/${roomId}`)
    this.connected = false;
    return { status: 'offline', message: 'Multiplayer coming soon — play solo!' };
  }

  join(player) {
    this.players.push({ id: player.id, name: player.name, score: 0 });
    this.emit('playerJoined', player);
  }

  broadcastProblem(problem) {
    this.emit('newProblem', { roomId: this.roomId, problem, timestamp: Date.now() });
    // Future: ws.send(JSON.stringify({ type: 'newProblem', problem }))
  }

  submitAnswer(playerId, answer, timeMs) {
    const result = { playerId, answer, timeMs, timestamp: Date.now() };
    this.emit('playerAnswer', result);
    // Future: ws.send(JSON.stringify({ type: 'playerAnswer', ...result }))
    return result;
  }

  resolveRace(correctAnswer, submissions) {
    const correct = submissions
      .filter((s) => s.answer === correctAnswer)
      .sort((a, b) => a.timeMs - b.timeMs);
    return correct[0] || null;
  }
}
