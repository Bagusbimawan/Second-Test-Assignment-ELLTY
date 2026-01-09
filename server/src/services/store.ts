import { User, CalculationNode } from '../types/index.js';

class InMemoryStore {
    private users: User[] = [];
    private nodes: CalculationNode[] = [];

    // Users
    async findUserByUsername(username: string): Promise<User | undefined> {
        return this.users.find(u => u.username === username);
    }

    async createUser(user: User): Promise<User> {
        this.users.push(user);
        return user;
    }

    async getUserById(id: string): Promise<User | undefined> {
        return this.users.find(u => u.id === id);
    }

    // Nodes
    async createNode(node: CalculationNode): Promise<CalculationNode> {
        this.nodes.push(node);
        return node;
    }

    async getNodes(): Promise<CalculationNode[]> {
        return this.nodes;
    }

    async getNodeById(id: string): Promise<CalculationNode | undefined> {
        return this.nodes.find(n => n.id === id);
    }
}

export const store = new InMemoryStore();
