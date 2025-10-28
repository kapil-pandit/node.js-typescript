import { AuthService } from "../src/services/auth.service";
import { Repository } from "typeorm";
import { User } from "../src/entities/user.entity";

describe("AuthService", () => {
  let authService: AuthService;
  let mockRepo: Partial<Repository<User>>;

  beforeEach(() => {
    mockRepo = {
      findOne: jest.fn(),
      create: jest.fn(),
      save: jest.fn(),
    };
    authService = new AuthService(mockRepo as Repository<User>);
  });

  it("should register a new user", async () => {
    (mockRepo.findOne as jest.Mock).mockResolvedValue(null);
    (mockRepo.create as jest.Mock).mockReturnValue({ email: "test@example.com" });
    (mockRepo.save as jest.Mock).mockResolvedValue({ id: 1, email: "test@example.com" });

    const result = await authService.register({
      email: "test@example.com",
      password: "12345",
    });

    expect(result.email).toBe("test@example.com");
  });

  it("should fail login with wrong credentials", async () => {
    (mockRepo.findOne as jest.Mock).mockResolvedValue(null);
    await expect(
      authService.login({ email: "wrong@example.com", password: "wrong" })
    ).rejects.toThrow("Invalid credentials");
  });
});
