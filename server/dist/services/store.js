"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.store = void 0;
class InMemoryStore {
    constructor() {
        this.users = [];
        this.nodes = [];
    }
    // Users
    async findUserByUsername(username) {
        return this.users.find(u => u.username === username);
    }
    async createUser(user) {
        this.users.push(user);
        return user;
    }
    async getUserById(id) {
        return this.users.find(u => u.id === id);
    }
    // Nodes
    async createNode(node) {
        this.nodes.push(node);
        return node;
    }
    async getNodes() {
        return this.nodes;
    }
    async getNodeById(id) {
        return this.nodes.find(n => n.id === id);
    }
}
exports.store = new InMemoryStore();
