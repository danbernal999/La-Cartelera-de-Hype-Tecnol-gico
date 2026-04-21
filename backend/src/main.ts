import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Permite que React pueda consumir el backend
  app.setGlobalPrefix('api'); // Todas las rutas empiezan con /api
  await app.listen(3001); // Puerto 3001 para no chocar con React
  console.log('Backend corriendo en http://localhost:3001');
}
bootstrap();