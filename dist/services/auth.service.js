"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthService {
    constructor(userRepo) {
        this.userRepo = userRepo;
    }
    async register(payload) {
        const existingUser = await this.userRepo.findOne({ where: { email: payload.email } });
        if (existingUser)
            throw new Error("User already exists");
        const hashedPassword = await bcrypt_1.default.hash(payload.password, 10);
        const newUser = this.userRepo.create({ ...payload, password: hashedPassword });
        return this.userRepo.save(newUser);
    }
    async login(payload) {
        const user = await this.userRepo.findOne({ where: { email: payload.email } });
        if (!user)
            throw new Error("Invalid credentials");
        const isValid = await bcrypt_1.default.compare(payload.password, user.password);
        if (!isValid)
            throw new Error("Invalid credentials");
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET || "secret", { expiresIn: "1h" });
        return { token };
    }
}
exports.AuthService = AuthService;
