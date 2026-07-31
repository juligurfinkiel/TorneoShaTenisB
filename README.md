# Liga de Tenis Hebraica — Categoría B — deploy en Vercel

Este es un proyecto **separado** del torneo anterior (distinto repo de GitHub,
distinto proyecto de Vercel, distinta base de datos KV) para que los
resultados de ambos torneos no se mezclen.

## Pasos (con GitHub + Vercel, sin terminal)

1. Andá a github.com → "+" → "New repository". Nombre sugerido:
   `liga-tenis-hebraica-categoria-b`. No tildes "Add a README". Creá el repo.

2. En la página del repo, subí **todos** los archivos y carpetas de este
   proyecto (`index.html`, `package.json`, `README.md` y la carpeta `api`
   con `state.js` adentro) usando "Add file" → "Upload files" (arrastrando
   la carpeta) o, si no te deja con la carpeta `api`, creá el archivo
   manualmente con "Add file" → "Create new file" escribiendo como nombre
   `api/state.js` y pegando el contenido.

3. Andá a vercel.com (con la misma cuenta de GitHub) → "Add New..." →
   "Project" → importá `liga-tenis-hebraica-categoria-b" → "Deploy".

4. Cuando termine, andá a la pestaña **Storage** del proyecto → "Create
   Database" → "KV" → creala y conectala a este proyecto (tiene que ser
   una base de datos KV **nueva**, no la que usaste para el otro torneo).

5. Andá a "Deployments" → los tres puntitos del último deploy → "Redeploy",
   para que tome las variables de entorno de la KV recién conectada.

6. Probá el link (`https://liga-tenis-hebraica-categoria-b.vercel.app` o el
   que te haya asignado Vercel) en una ventana de incógnito.

## Para editar textos o nombres más adelante
Editá el archivo directamente en GitHub (lápiz ✏️ arriba a la derecha del
archivo), guardá el "Commit changes", y Vercel redeploya solo en 1-2 minutos.

## Notas
- Las zonas de este torneo tienen 5 jugadores (impar), así que en cada ronda
  un jugador queda libre — el código ya contempla eso automáticamente.
- El plan gratuito ("Hobby") de Vercel KV alcanza de sobra para esto.
