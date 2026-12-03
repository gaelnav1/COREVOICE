# COREVOICE Checker v1.1

Interfaz web estática con API serverless Node.js para Vercel. Usa Google Sheets como base actual. Sin dependencias npm.

## Despliegue

1. En Google Cloud, habilita Google Sheets API y crea una cuenta de servicio exclusiva. Si las políticas lo permiten, genera una clave JSON. Nunca la subas a GitHub.
2. Comparte el documento de operación con el client_email de la cuenta de servicio como editor. Esa identidad tendrá permisos sobre todo el documento; para producción, es preferible aislar la captura en otro documento o usar PostgreSQL con roles restringidos.
3. Importa el repositorio en Vercel (Framework Preset: Other; Output Directory: public; sin Build Command).
4. Configura las variables de entorno SPREADSHEET_ID (ID del documento), GOOGLE_SERVICE_ACCOUNT_JSON (JSON completo) y AGENT_PASSWORD (secreto aleatorio de al menos 16 caracteres). No incluyas ninguna en el código público.
5. Deploy. Usuario de acceso: agente3. Usa HTTPS. Comprueba una lectura y un guardado de prueba antes de operar.

## Horarios y barras
- LOTS: 09:00–11:00 (propuesto)
- DIGITAL IMPLEMENT: 11:00–14:00 (propuesto)
- CALL CENTER: 14:00–17:00 (propuesto)
- DATABASE: 17:00–18:00 (inicio propuesto, cierre oficial a las 18:00)

Reloj de Ciudad de México; barras de tiempo restante con cambio de color y estado vencido. El progreso representa checks guardados y validados, no volumen de trabajo. Las obligaciones se leen de la hoja AGENTE_3_DIARIO, columnas A:L. Solo se permite editar la fecha actual. HECHO requiere evidencia, hora y PASS; SIN NOVEDAD requiere justificación, hora y PASS; BLOQUEADO requiere nota.

## Límites
No hay alertas fuera del navegador, generación automática de fechas ni sincronización directa con el registro general DATABASE. No ordenar la hoja mientras se escribe: no existe bloqueo transaccional. El último guardado prevalece. Antes de producción multiusuario, incorporar autenticación individual, permisos por rol, rate limiting, auditoría y backups. Preferir credenciales de corta duración para Google. La conexión real debe verificarse con credenciales propias. El repositorio no contiene claves ni el identificador de la base.

## Pruebas
Ejecutar npm test y node --check public/app.js. Para pruebas locales con credenciales, usar npx vercel dev.
