# ST SPORTS ANALYTICS

Panel web educativo para análisis y simulación de predicciones de fútbol y baloncesto.

## Estado
- Versión: 0.1 (prototipo inicial)
- Interfaz: HTML, CSS y JavaScript sin dependencias externas.
- Diseño adaptable a móvil y escritorio.
- Almacenamiento: localStorage del navegador.
- Datos: introducción manual; no existe todavía conexión a proveedores deportivos.
- Modo: simulación gratuita, sin depósitos, apuestas, pagos ni ejecución de operaciones.

## Ejecutar
Abre `index.html` en un navegador moderno o publícalo como sitio estático. No requiere compilación.

## Funciones
- Registrar deporte, evento, predicción, probabilidad estimada y justificación.
- Marcar cada predicción como pendiente, acertada o fallida.
- Filtrar por fútbol y baloncesto.
- Ver métricas de acierto solo sobre predicciones evaluadas.
- Guardar el historial localmente en el dispositivo.

## Limitaciones conocidas
- El historial no se sincroniza entre dispositivos ni tiene copia de seguridad.
- Las estadísticas y predicciones no se obtienen automáticamente.
- Las métricas dependen de la calidad y honestidad de los datos introducidos.
- No calcula rentabilidad ni recomienda apostar.
- No usar porcentajes de acierto como evidencia con muestras pequeñas.

## Próximas fases
1. Validación de interfaz y accesibilidad.
2. Pruebas automatizadas de registro, filtros y evaluación.
3. Modelo estadístico documentado y calibración de probabilidades.
4. Integración futura de fuentes deportivas autorizadas, con atribución y límites de uso.
5. Persistencia segura y sincronización opcional.

## Principios
- Proteger el capital del usuario: RD$500 no se conecta al sistema.
- Separar hechos, estimaciones y datos faltantes.
- No inventar lesiones, alineaciones, cuotas ni resultados.
- Mantener el producto como herramienta de análisis, no como casa de apuestas.
