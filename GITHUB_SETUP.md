# Instrucciones para subir a GitHub

## 1. Crear repositorio en GitHub
- Ve a https://github.com/new
- Crea un nuevo repositorio (ejemplo: `pedroanze-curso-web`)
- **NO** marques las opciones de inicializar con README, .gitignore o licencia
- Haz clic en "Create repository"

## 2. Conectar tu repositorio local con GitHub

Una vez creado el repositorio, GitHub te mostrará comandos similares a estos. Ejecuta:

```bash
git remote add origin https://github.com/TU_USUARIO/NOMBRE_REPOSITORIO.git
git push -u origin main
```

Reemplaza:
- `TU_USUARIO` con tu usuario de GitHub
- `NOMBRE_REPOSITORIO` con el nombre que le diste al repositorio

## 3. Verificar que se subió correctamente

```bash
git remote -v
```

Deberías ver las URLs de tu repositorio.

## Listo para Vercel

Una vez que el código esté en GitHub, puedes:
1. Ir a https://vercel.com
2. Importar proyecto desde GitHub
3. Seleccionar tu repositorio
4. Vercel detectará automáticamente Astro
5. Asegúrate de configurar:
   - Build Command: `npm run build`
   - Output Directory: `dist`
6. Click en Deploy

