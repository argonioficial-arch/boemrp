BOE Madrid RP ESP — se guarda en un data.json de GitHub (gratis)

Wasmer no puede escribir archivos, así que el data.json vive en un repositorio
de GitHub y publicar.html lo actualiza desde la propia web.

1. En github.com crea un repositorio PÚBLICO (ej. boe-madrid-rp).
   Sube a él el archivo data.json de esta carpeta (botón Add file > Upload files).
2. Crea un token: GitHub > Settings > Developer settings > Personal access tokens
   > Fine-grained tokens > Generate new token.
   - Repository access: Only select repositories > tu repositorio.
   - Permissions > Repository permissions > Contents: Read and write.
   Copia el token (empieza por github_pat_) y guárdalo: es tu "clave" para publicar.
3. En config.js pon repo:"tuusuario/boe-madrid-rp".
4. Sube esta carpeta a Wasmer como web estática (index.html en la raíz).
5. Abre publicar.html, pega el token y publica. Se guarda en data.json del repositorio
   y la web pública lo muestra en unos minutos (caché de GitHub).

NO pongas el token en ningún archivo ni lo compartas: quien lo tenga puede editar el BOE.
