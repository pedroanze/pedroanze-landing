# Configuración Vercel - IMPORTANTE

## ⚠️ Configuración Requerida en Vercel Dashboard

Para que el proyecto funcione correctamente, debes configurar lo siguiente en Vercel:

1. **Ve a**: https://vercel.com/dashboard
2. **Selecciona** tu proyecto
3. **Ve a**: Settings → General
4. **Root Directory**: 
   - DEBE estar **VACÍO** o tener solo un punto `.`
   - ❌ NO debe decir `dist`
   - ✅ Correcto: (vacío) o `.`
5. **Build & Development Settings**:
   - Framework Preset: **Other** o **Astro**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

## Si el Root Directory está mal configurado:

1. Ve a Settings → General
2. Busca "Root Directory"
3. Bórralo completamente (déjalo vacío)
4. Guarda los cambios
5. Vuelve a desplegar

## Alternativa: Usar Netlify

Si tienes problemas con Vercel, Netlify es más simple:
1. Ve a https://netlify.com
2. Importa el repositorio
3. Configura:
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Deploy automático ✨


