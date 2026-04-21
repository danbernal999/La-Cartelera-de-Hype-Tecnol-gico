#  Decisiones Técnicas

## Enfoque general

Dividí el proyecto en dos partes independientes: un backend en NestJS que actúa como "colador" de datos y un frontend en React que los consume y visualiza.

## Decisiones técnicas principales

**Backend:**
- Usé un `Service` para encapsular toda la lógica de negocio (cálculo de Hype y transformación de fechas), manteniendo el `Controller` limpio y enfocado solo en recibir y responder peticiones.
- La detección de comentarios desactivados se hace verificando si la propiedad `commentCount` existe en el objeto, no si es cero, ya que un video puede tener 0 comentarios habilitados.
- Para las fechas usé JavaScript nativo con diferencia de timestamps, sin librerías externas, tal como lo pedía la prueba.

**Frontend:**
- Manejé tres estados: carga, error y datos, para cubrir todos los escenarios posibles.
- La "Joya de la Corona" se determina por posición (index === 0) ya que el backend ya devuelve los videos ordenados de mayor a menor Hype.
- Agregué un `onError` en las imágenes para manejar el fallo de `via.placeholder.com` usando `placehold.co` como fallback.

## Organización del proyecto

Monorepo simple con dos carpetas independientes (`backend/` y `frontend/`), cada una con su propio `package.json`. No usé nx ni turborepo para mantener la simplicidad.

## Supuestos realizados

- Si `viewCount` es 0, el Hype es 0 para evitar división por cero.
- "Comentarios desactivados" se interpreta como la ausencia de la propiedad `commentCount` en el JSON, no como valor 0.

## Problemas encontrados

- Las URLs de imágenes del mock apuntan a `via.placeholder.com`, que está caído. Lo resolví con un fallback a `placehold.co` mediante el evento `onError` de React.

## Uso de IA

Utilicé Claude (Anthropic) como apoyo durante el desarrollo para entender la estructura base de NestJS, que era nueva para mí. La lógica de negocio, la estructura del proyecto y las decisiones técnicas fueron propias. El uso de IA me permitió avanzar más rápido sin perder comprensión del código.