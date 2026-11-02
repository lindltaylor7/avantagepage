/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera un sitio estático en `out/` listo para subir a cualquier hosting.
  output: 'export',
  // Emite `/privacidad/index.html` en vez de `/privacidad.html`, para que
  // servidores estáticos (Apache/cPanel, Nginx, Netlify) resuelvan las rutas
  // sin configuración adicional.
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
