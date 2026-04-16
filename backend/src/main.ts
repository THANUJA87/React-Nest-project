import { Logger, ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";
import { loadEnvFromFile } from "./load-env";

loadEnvFromFile();

function corsOriginConfig(): boolean | string[] {
  const isProd = process.env.NODE_ENV === "production";
  if (!isProd) {
    // Reflect any Origin (localhost, 127.0.0.1, LAN IP, etc.). Safe for local dev only.
    return true;
  }
  const list = (process.env.FRONTEND_ORIGIN ?? "http://localhost:5173")
    .split(",")
    .map((o) => o.trim())
    .filter((o) => o.length > 0);
  return list.length > 0 ? list : ["http://localhost:5173"];
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableShutdownHooks();
  // Bearer tokens in Authorization — no cookies — so credentials: false avoids strict ACAO+ACAC pairing issues.
  app.enableCors({
    origin: corsOriginConfig(),
    methods: ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization", "Accept"],
    // Explicitly false: required for credentialed requests to work with wildcard-like dev setups; we do not use cookie auth.
    credentials: false,
  });
  app.setGlobalPrefix("api");
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
    })
  );
  const port = Number(process.env.PORT) || 4000;
  await app.listen(port, "0.0.0.0");
  Logger.log(`Listening on port ${port} (e.g. http://127.0.0.1:${port}/api)`);
}

void bootstrap();
