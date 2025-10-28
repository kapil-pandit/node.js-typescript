"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthController = void 0;
const auth_service_1 = require("../services/auth.service");
const data_source_1 = require("../data-source");
const user_entity_1 = require("../entities/user.entity");
class AuthController {
    constructor() {
        this.register = async (req, res) => {
            try {
                const user = await this.authService.register(req.body);
                res.status(201).json(user);
            }
            catch (error) {
                res.status(400).json({ error: error.message });
            }
        };
        this.login = async (req, res) => {
            try {
                const token = await this.authService.login(req.body);
                res.status(200).json(token);
            }
            catch (error) {
                res.status(401).json({ error: error.message });
            }
        };
        const userRepo = data_source_1.AppDataSource.getRepository(user_entity_1.User);
        this.authService = new auth_service_1.AuthService(userRepo);
    }
}
exports.AuthController = AuthController;
