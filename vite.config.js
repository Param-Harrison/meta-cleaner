import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { viteStaticCopy } from 'vite-plugin-static-copy';

export default defineConfig({
  plugins: [
    react(),
    viteStaticCopy({
      targets: [
        {
          src: 'src/main/**/*',
          dest: 'main'
        },
        {
          src: 'node_modules/@img/sharp-darwin-arm64/**/*',
          dest: 'node_modules/@img/sharp-darwin-arm64'
        },
        {
          src: 'node_modules/@img/sharp-libvips-darwin-arm64/**/*',
          dest: 'node_modules/@img/sharp-libvips-darwin-arm64'
        }
      ]
    })
  ],
  base: './',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: '.',
    rollupOptions: {
      input: {
        index: path.resolve(__dirname, 'index.html'),
        preload: path.resolve(__dirname, 'src/preload.js')
      },
      external: [
        'sharp',
        'ffmpeg-static',
        'music-metadata',
        'pdf-lib',
        'exiftool-vendored',
        'fs',
        'path',
        'child_process',
        'crypto',
        'util'
      ],
      output: {
        entryFileNames: '[name].js',
        chunkFileNames: '[name].[hash].js',
        assetFileNames: '[name].[hash].[ext]'
      }
    },
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info'],
        passes: 2
      },
      mangle: true,
      format: {
        comments: false
      }
    },
    sourcemap: false,
    reportCompressedSize: false
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  esbuild: {
    loader: 'jsx',
    include: /src\/.*\.jsx?$/,
    exclude: [],
  },
  optimizeDeps: {
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
    },
  },
  server: {
    port: 5173
  }
}); 