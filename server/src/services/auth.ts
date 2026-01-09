import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v4 as uuidv4 } from 'uuid';
import { store } from './store.js';
import { User } from '../types/index.js';

const SECRET_KEY = process.env.JWT_SECRET || 'dev_secret_key_123';

export class AuthService {
    async register(username: string, password: string): Promise<{ user: User; token: string }> {
        const existing = await store.findUserByUsername(username);
        if (existing) {
            throw new Error('Username already exists');
        }

        const passwordHash = await bcrypt.hash(password, 10);
        const user: User = {
            id: uuidv4(),
            username,
            passwordHash,
        };

        await store.createUser(user);
        const token = this.generateToken(user);

        return { user, token };
    }

    async login(username: string, password: string): Promise<{ user: User; token: string }> {
        const user = await store.findUserByUsername(username);
        if (!user) {
            throw new Error('Invalid credentials');
        }

        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid) {
            throw new Error('Invalid credentials');
        }

        const token = this.generateToken(user);
        return { user, token };
    }

    private generateToken(user: User): string {
        return jwt.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '1d' });
    }
}

export const authService = new AuthService();
