# Activar datos deportivos reales (sin apuestas)

## Proveedor inicial: SportAPI
La documentación oficial consultada ofrece una cuenta gratuita con 1.000 solicitudes al día y 7.000 al mes. La misma clave sirve para fútbol y baloncesto. Los datos incluyen calendarios, resultados y estadísticas; el proveedor declara que no ofrece cuotas de apuestas ni expected goals. Los límites y condiciones pueden cambiar: revisa el panel y los términos antes de uso.

- Web y registro: https://sportapi.ai/
- Documentación: https://sportapi.ai/docs
- Endpoint base: https://sportapi.ai/api
- Autenticación: cabecera `X-Api-Key`

## Crear la clave
1. Regístrate directamente en SportAPI.
2. Abre el panel de API keys y genera una clave.
3. No la pegues en el código del navegador, en GitHub, ni en mensajes públicos.
4. En Vercel, abre el proyecto que alojará ST SPORTS ANALYTICS.
5. En Settings → Environment Variables, crea `SPORTAPI_API_KEY` con la clave.
6. Selecciona los entornos que se utilizarán y vuelve a desplegar.
7. Abre `/operational.html`, selecciona deporte y fecha, y pulsa Consultar partidos.

## Endpoints utilizados
- Fútbol: `GET /api/fixtures/date/{YYYY-MM-DD}`
- Baloncesto: `GET /api/basketball/games/date/{YYYY-MM-DD}?tz=America/Santo_Domingo`

La función `api/sports.js` mantiene la clave en el servidor, valida los parámetros, limita los métodos a GET y aplica caché breve.

## Límites y comportamiento
- La versión gratuita documentada: 1.000 llamadas/día y 7.000/mes (UTC).
- Se cachean respuestas durante 60 segundos en la capa de despliegue.
- Un error 401 suele indicar clave ausente o inválida; 429 indica límite alcanzado.
- No todos los torneos tienen el mismo detalle estadístico.
- El calendario puede estar vacío en días sin partidos.
- Horas y estados deben verificarse; el proveedor indica que sus calendarios de fútbol usan UTC en kickoff_utc y CET/CEST en date/datetime. Baloncesto permite zona horaria IANA.
- La integración actual carga calendarios/resultados; no calcula automáticamente una predicción ni consulta cuotas.

## Seguridad
No subir `.env` ni claves. El archivo `.env.example` solo documenta el nombre de la variable, nunca el valor real. Rota inmediatamente cualquier clave que se haya publicado por error.

## Alcance
ST SPORTS ANALYTICS es un laboratorio de análisis y simulación. No recibe depósitos, no se conecta a casas de apuestas y no ejecuta apuestas. El capital personal de RD$500 no forma parte de la aplicación.
