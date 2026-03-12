import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [tailwind()],
  
  // Configuración de optimización de imágenes
  image: {
    service: {
      entrypoint: 'astro/assets/services/sharp', // Usa Sharp que ya instalaste
      config: {
        quality: 85,
        format: ['avif', 'webp', 'jpeg', 'png'],
      }
    }
  }
});