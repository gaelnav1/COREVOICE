# COREVOICE OS / Puente central v1

Una sola instancia HTTPS en Vercel concentra la conexión a Sheets. Las interfaces web se alojan bajo el mismo origen (por ejemplo /checker, /reportes, /control). Comparten la cookie de sesión HttpOnly; no necesitan contraseña ni credenciales de Google propias. La aplicación actual permanece en /.

## Configuración única del servidor
- SPREADSHEET_ID
- GOOGLE_SERVICE_ACCOUNT_JSON (cuenta de servicio; compartir la hoja como editor)
- COREVOICE_SESSION_SECRET (aleatorio, mínimo 32 caracteres)
- COREVOICE_PASSWORD (mínimo 16 caracteres, acceso inicial AG3) o COREVOICE_USERS_JSON para usuarios múltiples. No publicar secretos.
- Opcional COREVOICE_SERVICES_JSON: objeto cuyas claves son identificadores de servicios y valores son {token_hash,scopes}. Los hashes son SHA-256 hexadecimal de tokens aleatorios de 32 bytes. No usar estos tokens en navegador.

COREVOICE_USERS_JSON: objeto por identificador; cada entrada tiene salt (hex aleatorio de 16 bytes), password_hash (scrypt hexadecimal de 64 bytes), scopes (lista). Generar con Node crypto.scryptSync(password, Buffer.from(salt,'hex'),64).toString('hex'). Configurar acceso de AG3 con scopes catalog:read, checker:ag3:read, checker:ag3:write. No asignar permisos a otros empleados sin autorización. Las sesiones duran ocho horas y se verifican con permisos vigentes de la configuración.

## Contrato
GET /api/session — identidad de sesión.
POST /api/session — login {user,password} o logout {action:"logout"}.
GET /api/catalog — catálogo central de procesos/subprocesos (catalog:read).
GET /api/checker?date=YYYY-MM-DD — jornada AG3 (checker:ag3:read).
POST /api/checker — {date,tasks} (checker:ag3:write); escritura limitada a actividades autorizadas y jornada actual.
Cliente JS compartido: /corevoice.js.
Programas externos de servidor: Authorization: Bearer IDENTIFICADOR.TOKEN; mismos permisos por endpoint, sin cookies ni CORS abierto. No se permite acceso arbitrario a hojas o rangos.
Para módulos web de otros dominios, implementar SSO estándar OIDC (no compartir cookies ni secretos entre aplicaciones). Esta versión no es un proveedor OIDC.
No hay rate limiting distribuido ni auditoría completa: aplicar protección de login en infraestructura antes de producción. La conexión real depende de configurar credenciales en Vercel y comprobar el acceso. No se han desplegado ni probado credenciales reales desde ChatGPT.
