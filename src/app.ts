import express, { Application } from "express";
import dotenv from "dotenv";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";
import authRoutes from "./routes/auth.routes";
import { AppDataSource } from "./data-source";

dotenv.config();

export class App {
  public app: Application;
  private port: number;

  constructor() {
    this.app = express();
    this.port = Number(process.env.PORT) || 3000;

    this.initializeMiddlewares();
    this.initializeRoutes();
    this.initializeSwagger();
    this.initializeDatabase();
  }

  private initializeMiddlewares(): void {
    this.app.use(express.json());
  }

  private initializeRoutes(): void {
    this.app.use("/api/auth", authRoutes);
  }

  /** ✅ Swagger setup method */
  private initializeSwagger(): void {
    const options = {
      definition: {
        openapi: "3.0.0",
        info: {
          title: "Node-TS Auth API",
          version: "1.0.0",
          description: "API documentation for authentication service built in TypeScript",
        },
        servers: [
          {
            url: `http://localhost:${this.port}`,
            description: "Local server",
          },
        ],
      },
      // Path to the API route files where JSDoc comments will be parsed
      apis: ["./src/routes/*.ts"],
    };

    const swaggerSpec = swaggerJsdoc(options);
    this.app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

    console.log("📘 Swagger docs available at /api-docs");
  }

  private async initializeDatabase(): Promise<void> {
    try {
      await AppDataSource.initialize();
      console.log("✅ Database connected successfully");
    } catch (error) {
      console.error("❌ DB Connection Error:", error);
    }
  }

  public listen(): void {
    this.app.listen(this.port, () => {
      console.log(`🚀 Server running on port ${this.port}`);
      console.log(`📘 Swagger Docs → http://localhost:${this.port}/api-docs`);
    });
  }
}

// Instantiate and export
const server = new App();
export default server.app;
