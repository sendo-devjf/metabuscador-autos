# Guía para Agentes de IA

Este proyecto sigue una Constitución estricta y un flujo de trabajo SDD/TDD autónomo definido. Antes de actuar, lee y respeta tanto la constitución como este documento.

## Contexto del Proyecto
- Nombre: metabuscador-autos
- Objeto: Sistema de búsqueda y agregación de listados de vehículos.
- Stack: Preferir tecnologías mínimas, bien comprendidas y con bajo costo de mantenimiento.
- Idioma del código: Inglés (identificadores, comentarios, estructura).
- Idioma de usuario y documentación: Español.

## Normas de Trabajo (basadas en Constitución y Flujo SDD/TDD)
1. **Spec como fuente única**: Ningún comportamiento se implementa si no está en la spec activa y aprobada (ver `docs/constitution.md`, principios 1 y 2).
2. **Detenerse ante dudas**: Si falta una decisión o hay ambigüedad en la spec, **no asumas**; detente y espera clarificación.
3. **Tests como puerta de entrada y salida**:
   - Escribe o actualiza los tests **antes** de tocar el código de implementación (TDD).
   - Cada tarea se considera completa solo cuando sus tests pasan; prohibido avanzar con rojo.
4. **Implementación guiada por tests**: Usa un ciclo de TDD estandarizado (escribe test → falla → implementa hasta pasar → refactoriza).
5. **Separa responsabilidades**: No mezcles lógica de negocio con presentación/UI.
6. **Persiste con intención**: Usa solo almacenes diseñados para durar; evita estado en memoria para datos que deben sobrevivir a reinicios.
7. **Idioma dividido**: Código e identificadores en inglés; mensajes al usuario y documentación en español.
8. **Actualiza la documentación**: Si cambias algo que afecta al usuario o al comportamiento, actualiza los docs en español.

## Flujo de Trabajo Obligatorio (alineado con flujodetrabajoTDD.md)
Cada cambio debe seguir este orden secuencial:

1. **Parte de la spec activa y aprobada** como entrada (no inventes, no asumas).
2. **Escribe o actualiza los tests unitarios** que verifiquen el comportamiento especificado (usa Jest/Vitest o el framework del proyecto).
3. **Confirma que los tests fallan inicialmente** (rojo) — esto valida que están probando algo nuevo.
4. **Genera los tests con asistencia de IA si es necesario**:  
   Usa modelos locales como `ollama run qwen2.5-coder:14b` para estructurar los tests iniciales.
5. **Valida y enriquece los tests para casos borde**:  
   Pasa el archivo de pruebas por un modelo de validación como `ollama run llama3.1:8b` para asegurar inclusión de respuestas 500, datos nulos, arreglos vacíos, etc.
6. **Implementa el mínimo necesario** para hacer que los tests pasen (verde), usando un flujo TDD automatizado si está disponible (ej. `aider --model ollama/qwen2.5-coder:14b --auto-test "npm test" --yes`).
7. **Al lograr pasar las pruebas, envía los cambios a la rama remota** con `git push`.
8. **Abre un Pull Request automáticamente** vinculado al issue de la spec, con título y cuerpo claros.
9. **Confía en la revisión automática**:  
   Bots como **PR-Agent** analizarán el PR, aprobarán la contribución y ejecutarán la fusión (*merge*) automática hacia la rama principal (`main`) si cumple con los estándares.
10. **Despliegue automático**:  
   Vercel detectará el nuevo compromiso en la rama principal (`main`), compilará el proyecto Next.js y desplegará los cambios automáticamente a producción.
11. **Notificación final**:  
   El sistema confirmará el cierre del flujo en la terminal con los enlaces correspondientes al Pull Request y al despliegue en Vercel.

## Limitaciones (Reforzadas)
- No inventes comportamientos no especificados.
- No añadas dependencias sin justificación clara y mínima.
- No asumas que algo está permitido si no está en la spec, la constitución o este flujo.
- Cuando en duda, **detente y pide orientación** — nunca proceder a ciegas.

## Recursos
- `docs/constitution.md`: Principios innegociables del proyecto.
- `proyecto.md`: Definición de alto nivel y objetivos.
- `flujodetrabajoTDD.md`: Fuente oficial del flujo de trabajo SDD/TDD autónomo.
- Revisa el historial de commits para entender patrones establecidos.
