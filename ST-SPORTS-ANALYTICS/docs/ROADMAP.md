# Hoja de ruta y metodología

## Objetivo del producto
Construir un laboratorio deportivo que mida la calidad de predicciones previas al partido para fútbol y baloncesto, sin apuestas reales.

## Flujo de datos
1. Identificar partido y competición.
2. Recopilar forma reciente, localía, calendario y disponibilidad confirmada.
3. Registrar fuente y fecha de consulta de cada dato.
4. Excluir o marcar como desconocida cualquier variable no verificada.
5. Estimar probabilidades y guardar la predicción antes del inicio.
6. Registrar el resultado final y evaluar el pronóstico.

## Métricas
- Tasa de acierto: aciertos / predicciones evaluadas. No basta por sí sola.
- Brier Score: promedio del error cuadrático entre probabilidad pronosticada y resultado observado. Menor es mejor.
- Calibración: entre eventos pronosticados cerca de 60%, aproximadamente 60% deberían ocurrir en una muestra suficientemente grande.
- Cobertura: proporción de eventos con datos suficientes para generar estimación.

## Reglas de calidad
- No mezclar predicciones pendientes con evaluadas.
- No modificar una predicción después del inicio del evento.
- Registrar cambios como nuevas versiones, nunca sobrescribir silenciosamente.
- Reportar tamaño de muestra y periodo.
- No afirmar ventaja predictiva con muestras pequeñas.
- Comparar contra una referencia sencilla antes de adoptar modelos complejos.

## Fútbol
Variables candidatas: fuerza de equipo, goles a favor/en contra, localía, descanso, calidad de rivales, lesiones/sanciones confirmadas y métricas avanzadas disponibles con licencia.

## Baloncesto
Variables candidatas: rating ofensivo/defensivo, ritmo, eficiencia, localía, descanso, back-to-back, disponibilidad de jugadores y fuerza de rivales.

## Seguridad y privacidad
La versión inicial guarda los registros solo en el navegador del dispositivo. No introducir datos personales sensibles. El capital RD$500 no se almacena ni se utiliza.
