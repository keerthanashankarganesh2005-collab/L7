import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
})



// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';
// import tailwindcss from '@tailwindcss/vite';

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
//   build: {
//     chunkSizeWarningLimit: 600, // Optional: increase limit if chunks are slightly over 500kb
//     rollupOptions: {
//       output: {
//         manualChunks(id) {
//           if (id.includes('node_modules')) {
//             // Group some heavy libraries separately
//             if (id.includes('react')) return 'vendor_react';
//             if (id.includes('lodash')) return 'vendor_lodash';
//             if (id.includes('chart.js')) return 'vendor_chartjs';
//             return 'vendor'; // fallback vendor chunk
//           }
//         }
//       }
//     }
//   }
// });
