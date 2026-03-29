# Mejoras del proyecto aplicadas tomando como referencia el PDF

Este archivo resume cómo se tradujo el enfoque del PDF al proyecto del taller.

## 1. Limpieza y normalización
Se reforzó el saneamiento del formulario:
- teléfono y kilometraje solo numéricos
- combustible canonizado a valores consistentes
- entradas con espacios extra normalizadas

## 2. Detección de incoherencias
Se agregó una validación blanda:
- si el modelo no coincide con las sugerencias conocidas para la marca, el sistema no bloquea el flujo, pero avisa que debe revisarse la compatibilidad

## 3. Procedencia y trazabilidad
Cada recomendación puede incluir:
- `traceId`: identificador corto para seguimiento interno
- `vehicleFingerprint`: huella estable del vehículo sin exponer PII directamente

## 4. Privacidad y seguridad
Al guardar en Cosmos:
- nombre, teléfono y patente se almacenan redactados
- se agregan banderas PII (`hasName`, `hasPhone`, `hasPlate`)
- se evita persistir datos sensibles completos cuando no es necesario

## 5. Política técnica segura
Se corrigió un caso importante:
- para vehículos eléctricos, el sistema deja de sugerir cambio de aceite de motor y entrega una orientación coherente con ese tipo de vehículo

## 6. QA y pruebas
Se reforzó la documentación de pruebas para cubrir:
- validación y advertencias
- trazabilidad
- privacidad
- respuesta especial para eléctricos

## Siguiente mejora lógica
La siguiente iteración ideal es conectar una base real de compatibilidades por:
- patente
- VIN
- marca + modelo + motor + año

Eso permitiría pasar de una recomendación conservadora a una recomendación mucho más precisa y auditable.
