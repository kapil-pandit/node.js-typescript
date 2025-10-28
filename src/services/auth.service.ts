import { Repository } from "typeorm";
import { User } from "../entities/user.entity";
import { IUser } from "../interfaces/user.interface";
import { LoginPayload, RegisterPayload } from "../types/auth.types";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export class AuthService {
  private userRepo: Repository<User>;

  constructor(userRepo: Repository<User>) {
    this.userRepo = userRepo;
  }

  public async register(payload: RegisterPayload): Promise<IUser> {
    const existingUser = await this.userRepo.findOne({ where: { email: payload.email } });
    if (existingUser) throw new Error("User already exists");

    const hashedPassword = await bcrypt.hash(payload.password, 10);
    const newUser = this.userRepo.create({ ...payload, password: hashedPassword });
    return this.userRepo.save(newUser);
  }

  public async login(payload: LoginPayload): Promise<{ token: string }> {
    const user = await this.userRepo.findOne({ where: { email: payload.email } });
    if (!user) throw new Error("Invalid credentials");

    const isValid = await bcrypt.compare(payload.password, user.password);
    if (!isValid) throw new Error("Invalid credentials");

    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET || "secret",
      { expiresIn: "1h" }
    );

    return { token };
  }
}
