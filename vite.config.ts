import { defineConfig } from 'vite';
import { studio } from './src/config';

const metadata: Record<string, string> = {
  TITLE: studio.brand + ' | Editorial Photography Studio',
  DESCRIPTION: studio.description,
  IMAGE: new URL('photos/' + studio.hero.file + '-' + Math.max(...studio.hero.widths) + '.webp', studio.siteUrl).href,
  IMAGE_ALT: studio.hero.alt,
  LOGO: studio.logo,
};

export default defineConfig({
  base: './',
  plugins: [{
    name: 'studio-metadata',
    transformIndexHtml(html) {
      return html.replace(/%STUDIO_(\w+)%/g, (placeholder, key: string) => {
        const value = metadata[key];
        return value === undefined ? placeholder : value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      });
    },
  }],
});
