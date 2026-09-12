# Flujo de Trabajo Paso a Paso: Spec-Driven Development (SDD) Autónomo

Este documento detalla el procedimiento secuencial que ejecuta la arquitectura híbrida de desarrollo autónomo en la VPS.

---

## Fase 1: Especificación y Confirmación (Interacción Humano-Agente)

1. **Redacción SDD**
   * El usuario solicita una característica o modificación en la sesión interactiva de Hermes (`hermes chat`).
   * Hermes Agent (`nvidia/nemotron-3-super-120b-a12b:free` vía OpenRouter) procesa la solicitud y redacta la especificación funcional en formato Spec-Driven Development (SDD), detallando entradas, salidas, componentes y criterios de aceptación.

2. **Aprobación del Desarrollador**
   * Hermes pausa el flujo y solicita confirmación explícita al usuario.
   * El usuario revisa la especificación y responde `"Aprobado"` para activar la Fase 2.

---

## Fase 2: Orquestación Autónoma (Ejecución vía `SKILL.md`)

3. **Gestión de Rama e Issue en GitHub**
   * Hermes verifica el repositorio local y crea la rama de trabajo aislada:
     ```bash
     git checkout -b feature/sdd-auto-impl
     ```
   * Hermes registra la tarea en GitHub mediante la CLI oficial y obtiene el ID del Issue:
     ```bash
     gh issue create --title "Feat: Implementación SDD" --body "<Especificación_SDD>"
     ```

4. **Generación de Tests Unitarios (Ollama Qwen)**
   * Hermes invoca al modelo local especializado en código para estructurar las pruebas unitarias en TypeScript/Jest segun la especificación aprobada:
     ```bash
     ollama run qwen2.5-coder:14b "Escribe los tests unitarios para la especificación SDD..." > test_sdd.spec.ts
     ```

5. **Auditoría de Cobertura y Casos Borde (Ollama Llama)**
   * Hermes pasa el archivo de pruebas generado por el modelo de validación local para asegurar la inclusión de casos límite (respuestas 500, datos nulos, arreglos vacíos):
     ```bash
     ollama run llama3.1:8b "Analiza este test y agrega aserciones para casos borde..." > test_sdd.spec.ts
     ```

6. **Implementación Autónoma TDD (Aider CLI + Qwen)**
   * Hermes lanza Aider CLI en segundo plano vinculado al motor local de código.
   * Aider modifica los archivos fuente del proyecto Next.js de manera iterativa hasta que el comando de pruebas ejecute en verde:
     ```bash
     aider --model ollama/qwen2.5-coder:14b --auto-test "npm test" --yes --message "Implementa el código para pasar test_sdd.spec.ts"
     ```
   * Al lograr pasar las pruebas, se envían los cambios a la rama remota:
     ```bash
     git push origin feature/sdd-auto-impl
     ```

7. **Apertura de Pull Request**
   * Hermes vincula la rama con el Issue principal y abre el PR automáticamente:
     ```bash
     gh pr create --title "Feat: Implementación SDD Autónoma" --body "Autogenerado vía Hermes SDD Pipeline."
     ```

8. **Auditoría Automática y Merge (PR-Agent)**
   * El bot **PR-Agent (Gemini Flash)** detecta el evento de apertura del Pull Request en GitHub.
   * Analiza la calidad del código, aprueba la contribución y ejecuta la fusión (*merge*) automática hacia la rama principal (`main`).

9. **Despliegue Continuo (Vercel)**
   * Vercel detecta el nuevo compromiso en la rama principal (`main`).
   * Compila el proyecto Next.js y despliega los cambios automáticamente a producción.

10. **Notificación Final**
    * Hermes confirma el cierre del flujo en la terminal con los enlaces correspondientes al Pull Request y al despliegue en Vercel.