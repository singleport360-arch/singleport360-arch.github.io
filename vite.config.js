import { defineConfig } from 'vite';
import { resolve } from 'node:path';

const siteUrl = (process.env.VITE_SITE_URL || 'https://singleport360-arch.github.io').replace(/\/$/, '');

export default defineConfig({
  base: './',
  plugins: [{
    name: 'site-url-html-replacement',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', siteUrl)
  }],
  build: {
    rollupOptions: {
      input: {
        index: resolve(__dirname, 'index.html'),
        theory: resolve(__dirname, 'theory.html'),
        principles: resolve(__dirname, 'principles.html'),
        research: resolve(__dirname, 'research.html'),
        about: resolve(__dirname, 'about.html'),
        videos: resolve(__dirname, 'videos.html'),
        videoAdhesiolysis: resolve(__dirname, 'video-adhesiolysis.html'),
        videoMyomectomy300g: resolve(__dirname, 'video-myomectomy-300g.html'),
        videoHysterectomy1075g: resolve(__dirname, 'video-hysterectomy-1075g.html'),
        videoEndometriomaAdhesions: resolve(__dirname, 'video-endometrioma-adhesions.html'),
        404: resolve(__dirname, '404.html')
      }
    }
  }
});
