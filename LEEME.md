# Invitación Urdimbre

Contenido de la carpeta:
- `index.html`: la invitación completa (todo va incrustado, funciona abriéndolo directo).
- `apps-script/Code.gs`: código para guardar las confirmaciones en Google Sheets.
- `assets/`: hero, logos de patrocinadores e íconos recortados del PDF, por si los quieres usar aparte.

## Conectar la invitación con Google Sheets

1. Entra a Google Drive → **Nuevo → Hojas de cálculo de Google** y ponle de nombre "Urdimbre invitados".
2. Dentro de la hoja: **Extensiones → Apps Script**. Borra lo que haya y pega todo `apps-script/Code.gs`. Guarda.
3. **Implementar → Nueva implementación → Tipo: Aplicación web**.
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier persona**
   - Pulsa **Implementar** y autoriza los permisos (Google avisa que la app no está verificada: "Avanzado → Ir a ... (no seguro)", es tu propio script).
4. Copia la **URL de la aplicación web** (termina en `/exec`).
5. Abre `index.html` con un editor de texto, busca `var SCRIPT_URL='';` y pega la URL entre las comillas.
6. Sube la carpeta a un hosting (Netlify Drop, GitHub Pages o Vercel) y comparte ese link.

## Qué se guarda
Se crean solas tres pestañas: `Respuestas` (todo), `Asistirán` y `No asistirán`, con fecha, nombre(s) y asistencia.

## Notas
- Si cambias el código de Apps Script, haz **Implementar → Administrar implementaciones → Editar → Nueva versión** para que se actualice la misma URL.
- Si alguien confirma dos veces, se agregan dos filas (no se sobrescribe).
- Mientras `SCRIPT_URL` esté vacío, la invitación funciona en modo prueba y no guarda nada.
