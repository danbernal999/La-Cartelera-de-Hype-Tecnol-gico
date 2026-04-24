import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3001;

  app.enableCors(); // Permite que React pueda consumir el backend
  app.setGlobalPrefix('api'); // Todas las rutas empiezan con /api
  await app.listen(port); // Puerto 3001 para no chocar con React
  console.log(`Backend corriendo en http://localhost:${port}`);
}
bootstrap();