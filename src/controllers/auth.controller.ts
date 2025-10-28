import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { AppDataSource } from "../data-source";
import { User } from "../entities/user.entity";

export class AuthController {
  private authService: AuthService;

  constructor() {
    const userRepo = AppDataSource.getRepository(User);
    this.authService = new AuthService(userRepo);
  }

  public register = async (req: Request, res: Response): Promise<void> => {
    try {
      const user = await this.authService.register(req.body);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  };

  public login = async (req: Request, res: Response): Promise<void> => {
    try {
      const token = await this.authService.login(req.body);
      res.status(200).json(token);
    } catch (error: any) {
      res.status(401).json({ error: error.message });
    }
  };
}
