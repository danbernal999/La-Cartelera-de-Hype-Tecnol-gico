import { Injectable } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class VideosService {
  private getRelativeTime(dateString: string): string {
    const now = new Date();
    const published = new Date(dateString);
    const diffMs = now.getTime() - published.getTime();

    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const diffMonths = Math.floor(diffDays / 30);
    const diffYears = Math.floor(diffDays / 365);

    if (diffDays < 1) return 'Hoy';
    if (diffDays < 7) return `Hace ${diffDays} día${diffDays > 1 ? 's' : ''}`;
    if (diffDays < 30) {
      const weeks = Math.floor(diffDays / 7);
      return `Hace ${weeks} semana${weeks > 1 ? 's' : ''}`;
    }
    if (diffMonths < 12) return `Hace ${diffMonths} mes${diffMonths > 1 ? 'es' : ''}`;
    return `Hace ${diffYears} año${diffYears > 1 ? 's' : ''}`;
  }

  private calculateHype(title: string, likes: number, comments: number | null, views: number): number {
    // Si no tiene comentarios (desactivados), Hype es 0
    if (comments === null) return 0;

    // Evitar division por cero
    if (views === 0) return 0;

    let hype = (likes + comments) / views;

    // Modificador: si el título contiene "tutorial" (sin importar mayúsculas)
    if (title.toLowerCase().includes('tutorial')) {
      hype *= 2;
    }

    return Math.round(hype * 10000) / 10000; // 4 decimales
  }

  getVideos() {
    const filePath = path.join(process.cwd(), 'data', 'mock-youtube-api.json');
    const raw = fs.readFileSync(filePath, 'utf-8');
    const data = JSON.parse(raw);

    const videos = data.items.map((item: any) => {
      const stats = item.statistics;
      const likes = parseInt(stats.likeCount || '0');
      const views = parseInt(stats.viewCount || '0');
      // Si no existe commentCount, los comentarios están desactivados
      const comments = stats.commentCount !== undefined ? parseInt(stats.commentCount) : null;

      return {
        id: item.id,
        title: item.snippet.title,
        author: item.snippet.channelTitle,
        thumbnail: item.snippet.thumbnails.high.url,
        publishedAt: this.getRelativeTime(item.snippet.publishedAt),
        rawDate: item.snippet.publishedAt,
        hype: this.calculateHype(item.snippet.title, likes, comments, views),
      };
    });

    // Ordenar de mayor a menor hype
    return videos.sort((a: any, b: any) => b.hype - a.hype);
  }
}