"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authService = exports.AuthService = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const uuid_1 = require("uuid");
const store_1 = require("./store");
const SECRET_KEY = process.env.JWT_SECRET || 'dev_secret_key_123';
class AuthService {
    async register(username, password) {
        const existing = await store_1.store.findUserByUsername(username);
        if (existing) {
            throw new Error('Username already exists');
        }
        const passwordHash = await bcryptjs_1.default.hash(password, 10);
        const user = {
            id: (0, uuid_1.v4)(),
            username,
            passwordHash,
        };
        await store_1.store.createUser(user);
        const token = this.generateToken(user);
        return { user, token };
    }
    async login(username, password) {
        const user = await store_1.store.findUserByUsername(username);
        if (!user) {
            throw new Error('Invalid credentials');
        }
        const valid = await bcryptjs_1.default.compare(password, user.passwordHash);
        if (!valid) {
            throw new Error('Invalid credentials');
        }
        const token = this.generateToken(user);
        return { user, token };
    }
    generateToken(user) {
        return jsonwebtoken_1.default.sign({ id: user.id, username: user.username }, SECRET_KEY, { expiresIn: '1d' });
    }
}
exports.AuthService = AuthService;
exports.authService = new AuthService();
