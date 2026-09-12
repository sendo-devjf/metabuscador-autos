⏳ Still waiting for the other Hermes process on this session (270s)...
Tareas de Implementación - MVP Metabuscador de Autos
Especificación base: specs/001-metabuscadorautos-mvp/spec.md
Plan técnico: specs/001-metabuscadorautos-mvp/plan.md

Cada tarea está diseñada para completarse en 20-30 minutos máximo.
Las tareas están ordenadas por dependencia: completar una habilita la siguiente.
Marcar con x cuando se cumpla la condición "Hecho cuando:".

- [x] Tarea 1: Actualizar tipo Vehicle para hacer year opcional
  - RFs: RF-04, RF-13
  - Hecho cuando: el tipo Vehicle en src/lib/adapters/types.ts tiene year?: number y el proyecto compila sin errores de tipo.

- [x] Tarea 2: Actualizar tipo SearchQuery para mantener year? como opcional (confirmar que ya lo es)
  - RFs: RF-02, RF-04, RF-13
  - Hecho cuando: el tipo SearchQuery en src/lib/adapters/types.ts tiene year?: number y no hay errores de tipo al compilar.

- [x] Tarea 3: Corregir lógica de filtrado por año para excluir vehículos sin año cuando el filtro está especificado
  - RFs: RF-03
  - Hecho cuando: la función filterPorAno en src/lib/filters.ts devuelve únicamente vehículos con year >= anoMinimo && year <= anoActual cuando anoMinimo está especificado y es válido, excluyendo explícitamente vehículos con year === undefined.

- [x] Tarea 4: Escribir pruebas unitarias para filterPorAno que verifiquen el manejo correcto de year undefined
  - RFs: RF-03, RF-04, RF-13
  - Hecho cuando: existen pruebas que verifican:
    - Cuando anoMinimo está especificado, los vehículos con year === undefined son excluidos.
    - Cuando anoMinimo no está especificado (undefined), los vehículos con year === undefined son incluidos.
    - Cuando anoMinimo está especificado pero es inválido (<1900 o >anoActual), se comporta como si no estuviese especificado (incluye todos).
    - La función no muta el arreglo de entrada.

- [x] Tarea 5: Escribir pruebas unitarias para filterByPresupuesto, filterByTexto y filterPorMarca
  - RFs: RF-02, RF-13
  - Hecho cuando: existen pruebas que verifican:
    - filterByPresupuesto devuelve vacío si presupuesto ≤ 0.
    - filterByPresupuesto filtra correctamente por price <= presupuesto cuando es válido.
    - filterByTexto devuelve todos los resultados si q.trim() === ''.
    - filterByTexto filtra por coincidencia insensible a mayúsculas/minúsculas en title y model cuando q no está vacío.
    - filterPorMarca devuelve todos los resultados si marca está vacía o no se especifica.
    - filterPorMarca filtra por coincidencia insensible a mayúsculas/minúsculas en brand cuando se especifica.
    - Todas las funciones son puras y no mutan el arreglo de entrada.

- [x] Tarea 6: Escribir pruebas unitarias para validarPresupuesto y validarAnoMinimo
  - RFs: RF-01, RF-03
  - Hecho cuando: las pruebas verifican:
    - validarPresupuesto(0) → { esValido: false, mensaje: "El presupuesto debe ser un número mayor que cero." }
    - validarPresupuesto(-50) → error equivalente.
    - validarPresupuesto(1000) → { esValido: true }
    - validarAnoMinimo(1899, 2026) → { esValido: false, mensaje: "Ingrese un año válido entre 1900 y 2026." }
    - validarAnoMinimo(2026, 2026) → { esValido: true }
    - validarAnoMinimo(2027, 2026) → { esValido: false, mensaje: "Ingrese un año válido entre 1900 y 2026." }
    - validarAnoMinimo("abc", 2026) → error equivalente.
    - validarAnoMinimo("", 2026) → error equivalente.

- [x] Tarea 7: Escribir pruebas unitarias para normalizarYValidarTexto
  - RFs: RF-02, RF-13
  - Hecho cuando: las pruebas verifican que:
    - "" → ""
    - "   " → ""
    - " honda " → "honda"
    - "BMW X5" → "BMW X5"
    - Se usa esta función antes de aplicar filterByTexto.

- [ ] Tarea 8: Escribir pruebas unitarias para calcularValorReferencia
  - RFs: RF-05, RF-06
  - Hecho cuando: las pruebas verifican que:
    - Con menos de 3 vehículos con year y mileage definidos, devuelve null.
    - Con 3 o más vehículos similares, devuelve un número entre el min y max de precios de esos vehículos.
    - El peso es mayor para vehículos más cercanos en año y kilometraje (verificado con casos de control).
    - Maneja correctamente el caso donde rangoAno o rangoKm es 0 (evita división por cero).
    - La función es pura.

- [ ] Tarea 9: Escribir pruebas unitarias para generarRecomendacion con umbrales y inclusividad definida según spec
  - RFs: RF-07
  - Hecho cuando: la función:
    - Devuelve 'none' si valorReferencia es null.
    - Devuelve 'excellent' si precio <= valorReferencia * 0.85 (incluyendo límite inferior).
    - Devuelve 'good' si valorReferencia * 0.85 < precio <= valorReferencia * 1.10 (límite superior inclusivo para buena oferta).
    - Devuelve 'overpriced' si precio > valorReferencia * 1.10.
    - Usa comparaciones directas (sin redondeo intermedio) para evitar ambigüedad en límites.

- [ ] Tarea 10: Corregir generarRecomendacion para devolver 'none' cuando no hay referencia y asegurar que la UI lo muestre como "Sin Referencia"
  - RFs: RF-06, RF-07
  - Hecho cuando:
    - generarRecomendacion devuelve 'none' cuando valorReferencia es null.
    - En search.ts, cuando se establece vehicle.recommendation, se usa directamente el resultado de generarRecomendacion (sin fallback a v.recommendation).
    - En page.tsx, la función getRecommendationBadge muestra "Sin Referencia" (gris) cuando la recomendación es 'none'.

- [ ] Tarea 11: Escribir pruebas unitarias para sorter.ts: ordenamiento estable por cadena de prioridad
  - RFs: RF-11
  - Hecho cuando: las pruebas verifican que:
    - Ordena correctamente por cualquier campo de Vehicle (precio, año, kilometraje, title, etc.).
    - Usa como desempates: año (descendente), kilometraje (ascendente), título (ascendente), ID (ascendente).
    - Mantiene el orden relativo de entrada cuando todos los campos de ordenamiento son iguales (estable).
    - No muta el arreglo de entrada.
    - Maneja correctamente campos undefined (year, mileage) usando 0 como valor por defecto para comparación, con el entendimiento de que esto los posiciona apropiadamente (year undefined como año 0 → final en orden descendente de año).

- [ ] Tarea 12: Escribir pruebas unitarias para paginator.ts: división y cálculo de páginas
  - RFs: RF-12
  - Hecho cuando: las pruebas verifican que:
    - Con 0 resultados → 0 páginas, contenido vacío.
    - Con 1-10 resultados → 1 página, contenido completo.
    - Con 11 resultados → 2 páginas: primera con 10, segunda con 1.
    - Los índices de página son correctos (basados en 0 internamente, pero la interfaz usa base 1 para mostrar).
    - No muta el arreglo de entrada.

- [ ] Tarea 13: Escribir pruebas unitarias para linkSanitizer.ts
  - RFs: RF-10
  - Hecho cuando: las pruebas verifican que:
    - Entradas null, undefined, "" → devuelven "#".
    - Entradas "http://example.com" → devuelven el mismo.
    - Entradas "https://example.com" → devuelven el mismo.
    - Entradas "ftp://example.com" → devuelven "#".
    - Entradas "example.com" → devuelven "#".
    - Entradas "http://" o "https://" → devuelven "#" (no son URLs válidas).
    - Nunca devuelve null o undefined.
    - Siempre usa rel="noreferrer noopener" en el enlace renderizado (verificado en page.tsx).

- [ ] Tarea 14: Refactorizar search.ts para usar claramente el orden de aplicación de filtros como AND y manejar fallos de adapters con timeout explícito de 5 segundos
  - RFs: RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RF-12, RF-13
  - Hecho cuando:
    - La función searchAll aplica filtros en el orden: presupuesto → texto → marca → año (como AND).
    - Cada llamada a adapter.search tiene un timeout explícito de 5000ms (usando Promise.race o similar).
    - Los adaptadores que timeouten son considerados fallidos y se registran en fallaAdapters.
    - La lógica de enriquecimiento con valor de referencia y recomendación es clara y no muta vehículos originales innecesariamente.
    - La función no tiene efectos de lado salvo logs de desarrollo en español.

- [ ] Tarea 15: Corregir search.ts para asegurar que vehicle.recommendation se establezca únicamente basado en generarRecomendacion y que referencePrice y priceDiffPercentage se calculen correctamente
  - RFs: RF-05, RF-06, RF-07
  - Hecho cuando:
    - Cada vehículo en el resultado tiene referencePrice establecida al valor calculado (o null).
    - Cada vehículo tiene priceDiffPercentage establecida al ((price - referencePrice) / referencePrice) * 100 si referencePrice no es null, sino null.
    - Cada vehículo tiene recommendation establecida exactamente al resultado de generarRecomendacion(price, referencePrice).
    - No se usa v.recommendation como fallback.

- [ ] Tarea 16: Actualizar actions.ts para asegurar que solo lanza errores de validación y que fallaAdapters se registre en desarrollo
  - RFs: RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RF-12, RF-13
  - Hecho cuando:
    - performSearch lanza error únicamente cuando la validación de entrada falla (presupuesto, año, etc.).
    - Cuando searchAll devuelve fallaAdapters no vacío, se registra en console.error en desarrollo (en español) pero no se lanza al usuario.
    - Devuelve el arreglo de vehículos de la página actual tal cual.

- [ ] Tarea 17: Refactorizar page.tsx para separar lógica de negocio de presentación (cumplir con lógica limpia)
  - RFs: RF-10, RF-11, RF-12, RF-13 (indirectamente, al asegurar que la lógica esté en lib/)
  - Hecho cuando:
    - El ordenamiento de resultados se delega a una función pura en lib/ (por ejemplo, se crea una función ordenarYRecomendarVehiculos o se usa sorter.ts y se aplica recomendación en lib/).
    - La paginación se delega a una función pura en lib/ (o se usa paginator.ts directamente).
    - El componente page.tsx solo maneja estado de UI y llama a funciones puras de lib/ para transformar datos.
    - No hay lógica de ordenamiento, paginación o cálculo de recomendación duplicada en el componente.
    - El estado todosLosResultados se mantiene, pero su transformación a resultadosOrdenados y resultadosPaginados se hace mediante llamadas a lib/.

- [ ] Tarea 18: Actualizar page.tsx para usar las funciones de ordenamiento y paginación de lib/ en lugar de lógica duplicada
  - RFs: RF-10, RF-11, RF-12
  - Hecho cuando:
    - Se importa una función de lib/ (por ejemplo, prepararResultadosParaUI) que toma los resultados brutos, el campo de ordenamiento, dirección y página, y devuelve los vehículos listos para renderizar.
    - O bien, se usan sorter.ts y paginator.ts directamente en secuencia: ordenar → luego paginar.
    - La lógica compleja de ordenamiento con desempates y de paginación con cálculo de índices no está en page.tsx.

- [ ] Tarea 19: Asegurar que todos los mensajes de error y alertas mostrados al usuario estén en español y sean amigables (según RNF-03)
  - RFs: RNF-03
  - Hecho cuando:
    - Todos los mensajes de error lanzados por performSearch (de validación) están en español.
    - El mensaje "No se encuentran vehículos con los criterios de búsqueda. Vuelve a intentar con nuevos criterios de búsqueda." está presente y es el mostrado cuando resultados vacíos.
    - El mensaje de falla de adaptadores "Algunas fuentes no pudieron consultarse. Se muestran resultados disponibles." está presente y es el mostrado cuando fallaAdapters no está vacío.
    - No hay mensajes de error o alertas en inglés mostrados al usuario.
    - Los console.error en desarrollo (como los de falla de adaptadores) están en español.

- [ ] Tarea 20: Escribir pruebas de integración ligera para el flujo completo en search.ts (con adapters mockeados)
  - RFs: RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RF-12, RF-13
  - Hecho cuando: existen pruebas que:
    - Simulan un caso exitoso: todos los adapters responden, se aplican filtros, se calcula valor de referencia, se ordena y pagina correctamente.
    - Simulan un adapter que falla (rechaza promesa o timeout de 5s): se omite, se continúa con los otros, y se registra en fallaAdapters.
    - Simulan resultados vacíos: se devuelve página vacía y se muestra mensaje de "no se encuentran vehículos".
    - Simulan menos de 3 vehículos comparables: se devuelve "sin referencia" en recomendación (verificado en UI).
    - Verifican que el orden y la paginación son correctos en el resultado final.
    - Verifican que los mensajes de error de validación se lanzan correctamente.

- [ ] Tarea 21: Actualizar README.md con instrucciones básicas de ejecución y uso (verificar que esté completo)
  - RFs: (indirectamente, respeta principle of constitución de documentación en español)
  - Hecho cuando: el archivo README.md en la raíz del repositorio contiene:
    - Cómo instalar dependencias (npm install).
    - Cómo ejecutar en desarrollo (npm run dev).
    - Una breve descripción de qué hace el proyecto.
    - Instrucciones para realizar una búsqueda: ingresar presupuesto, opcionalmente texto, marca y año, y hacer clic en "Buscar".

- [ ] Tarea 22: Verificar que el proyecto compila y arranca sin errores de tipo o de tiempo de ejecución en modo desarrollo
  - RFs: (todos, indirectamente)
  - Hecho cuando: npm run dev arranca correctamente, no muestra errores de tipo en consola, y permite realizar una búsqueda completa sin fallos en tiempo de ejecución.

- [ ] Tarea 23: Corregir el tipo de recommendation en Vehicle para usar los valores exactos de la spec: 'excellent' | 'good' | 'overpriced' | 'none'
  - RFs: RF-07
  - Hecho cuando: el tipo Vehicle en src/lib/adapters/types.ts tiene recommendation: 'excellent' | 'good' | 'overpriced' | 'none'; (reemplazando 'market' y cualquier otro valor no especificado).

- [ ] Tarea 24: Actualizar search.ts y page.tsx para usar los nuevos valores de recommendation y asegurar que la UI muestre las etiquetas correctas
  - RFs: RF-07
  - Hecho cuando:
    - search.ts establece vehicle.recommendation únicamente con los valores 'excellent', 'good', 'overpriced', 'none'.
    - page.tsx en getRecommendationBadge mapea:
        - 'excellent' → "Excelente Oferta" (verde)
        - 'good' → "Buena Oferta" (azul)
        - 'overpriced' → "Sobreprecio" (rojo)
        - 'none' → "Sin Referencia" (gris)
    - No aparece "Precio Mercado" ni ningún otro texto no especificado en la spec.

- [ ] Tarea 25: Asegurar que los mensajes de console.error en desarrollo estén en español
  - RFs: RNF-03 (interpretado para logs de desarrollo)
  - Hecho cuando: cualquier console.error en search.ts (u otros módulos de lib/) que reporte fallos de adapters u otros problemas esté en español, por ejemplo: "El adapter [nombre] falló: [razón]".

Nota: Las tareas están diseñadas para seguir el flujo TDD: para cada unidad de lógica, primero se escriben tests (que inicialmente fallan), luego se implementa o corrige hasta que pasan. Algunas tareas combinan ambos pasos cuando el enfoque es verificar un comportamiento existente o hacer una corrección sencilla.

El orden de dependencia respeta que primero se aseguren las funciones puras (validación, filtrado, valoración, ordenamiento, paginación), luego el orquestador (search), luego la capa de acciones, y finalmente la presentación con su refactorización para lógica limpia.