"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const auth_service_1 = require("../src/services/auth.service");
describe("AuthService", () => {
    let authService;
    let mockRepo;
    beforeEach(() => {
        mockRepo = {
            findOne: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
        };
        authService = new auth_service_1.AuthService(mockRepo);
    });
    it("should register a new user", async () => {
        mockRepo.findOne.mockResolvedValue(null);
        mockRepo.create.mockReturnValue({ email: "test@example.com" });
        mockRepo.save.mockResolvedValue({ id: 1, email: "test@example.com" });
        const result = await authService.register({
            email: "test@example.com",
            password: "12345",
        });
        expect(result.email).toBe("test@example.com");
    });
    it("should fail login with wrong credentials", async () => {
        mockRepo.findOne.mockResolvedValue(null);
        await expect(authService.login({ email: "wrong@example.com", password: "wrong" })).rejects.toThrow("Invalid credentials");
    });
});
