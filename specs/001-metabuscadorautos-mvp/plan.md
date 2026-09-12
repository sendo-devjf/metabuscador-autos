Plan Técnico - MVP Metabuscador de Autos
Especificación asociada: specs/001-metabuscadorautos-mvp/spec.md
Objetivo: Detallar la estructura de módulos, decisiones técnicas justificadas y estrategia de tests para cumplir todos los RF, respetando la constitución.



1. Estructura de Módulos

El proyecto se organiza en capas bien definidas para separar responsabilidades, facilitar el testing y cumplir con el principio de constitución de "Lógica limpia".


src/
├── app/                     # Capa de presentación (Next.js - React)
│   ├── actions.ts           # Funciones servidor (use server) - puente entre UI y lógica
│   └── page.tsx             # UI principal: formulario, tabla, controles
├── lib/                     # Capa de lógica de negocio y servicios
│   ├── adapters/            # Fuentes de datos (MercadoLibre, Kavak, Seminuevos, mock)
│   │   ├── types.ts         # Tipos compartidos: Vehicle, SearchQuery, VehicleAdapter
│   │   ├── kavak.ts
│   │   ├── mercadolibre.ts
│   │   ├── seminuevos.ts
│   │   └ → mockDatabase.ts
│   ├── search.ts            # Orquestador principal: aplica filtros, ejecuta búsqueda, ordena, pagina
│   ├── valuation.ts         # Cálculo de valor de referencia y generación de recomendación
│   ├── filters.ts           # Funciones puras de filtrado (presupuesto, texto, marca, año)
│   ├── sorter.ts            # Lógica de ordenamiento estable y configurable
│   └── paginator.ts         # División de resultados en páginas y navegación
└── utils/                   # Funciones auxiliares reutilizables y puras
    ├── validation.ts        # Validación de entradas (presupuesto, año, texto)
    └── linkSanitizer.ts     # Sanitización y seguridad de enlaces externos


> Nota: Esta estructura evita mezclar lógica de negocio con presentación (cumple con "Lógica limpia" de la constitución) y mantiene las dependencias unidireccionales: UI → actions → lib → adapters.



2. Decisiones Técnicas Justificadas

2.1. Tipo de year en Vehicle: opcional (number | undefined)
- Decisión: Hacer year?: number en la interfaz Vehicle.
- Alternativa descartada: Mantener year: number y usar un valor centinela (ej. 0 o -1) para indicar "no especificado".
- Justificación:
  - Usar undefined es idiomático en TypeScript y claramente indica ausencia de dato.
  - Evita confusiones: un vehículo del año 0 no existe en la realidad.
  - Facilita filtrado: if (vehicle.year && vehicle.year >= minYear) es claro y seguro.
  - Cumple con la spec (RF-04: incluir vehículos sin año cuando el filtro está vacío) y con la constitución ("Spec única") al no requerir interpretar valores centinela no especificados.
  - RF cubiertos: RF-04, RF-13.

2.2. Estrategia de filtrado: AND lógico entre todos los campos especificados
- Decisión: Un vehículo pasa el filtro solo si cumple todos los criterios activos (presupuesto, q, marca, año).
- Alternativa descartada: OR lógico (mostrar si coincide con cualquiera) o priorización arbitraria (ej. marca sobrepesa a q).
- Justificación:
  - El AND refleja la intención del usuario: "quiero autos que sean Toyota AND baratos AND del 2020 en adelante".
  - El OR produciría resultados irrelevantes (ej. mostrar un Honda barato porque coincide con el precio, aunque se pidió Toyota).
  - Es predecible, testeable y alineado con la expectativa del usuario (basado en HU-02 y HU-03).
  - RF cubiertos: RF-02, RF-03, RF-13.

2.3. Valor de referencia: promedio ponderado basado en distancia normalizada (año + kilometraje)
- Decisión:
  Para cada vehículo, calcular su valor de referencia como el promedio ponderado de los precios de otros vehículos similares, donde el peso es inversamente proporcional a la distancia normalizada en año y kilometraje.
  Fórmula resumida:
  peso = 1 / (√[(Δaño/rango_año)² + (Δkm/rango_km)²] + E)
  valor_de_referencia = Σ (precio_i × peso_i) / Σ peso_i
  (con E = 1e-6 para evitar división por cero).
  Se usan únicamente vehículos con year y mileage definidos para ser "comparables".
  Se requiere al menos 3 comparables para calcular un valor fiable; de lo contrario, mostrar "sin referencia".
- Alternativas descartadas:
  - Promedio simple de todos los vehículos: ignora similitud, da valores de referencia poco representativos.
  - Mediana: robusta pero menos sensible a gradientes de precios por año/km.
  - Solo mismos marca/modelo/año: demasiado restrictivo, raro tener 3+ coincidencias.
  - Vecino más cercano (k=1): inestable, muy sensible a outliers.
- Justification:
  - Equilibra especificidad y robustez: considera similitud sin requerir coincidencia exacta.
  - Se adapta dinámicamente al conjunto de resultados obtenidos (no depende de datos externos precargados).
  - Refleja que un auto de 2020 con 50k km es más comparable a otro de 2021 con 55k km que a uno de 2010 con 10k km.
  - Cumple con el principio de constitución: "Spec única" (ahora especificado en RF-05).
  - RF cubiertos: RF-05, RF-06, RF-07.

2.4. Umbrales de recomendación: inclusividad explícita
- Decisión:
  - Excelente Oferta: precio ≤ 85% del valor de reference (≥15% inferior, incluye límite inferior).
  - Buena Oferta: 85% < precio ≤ 110% del valor de reference (> -15% and ≤ +10%).
  - Sobreprecio: precio > 110% del valor de reference (>10% superior, excludes límite inferior).
  - Sin referencia: cuando no hay suficientes datos para calcular valor de reference.
- Alternativa descartada: Usar rangos simétricos (±15%) or hacer que los límites sean excluyentes en ambos lados (ej. > -15% and < +10%).
- Justification:
  - Los umbrales asimétricos reflejan que los compradores son más sensibles a precios altos (sobreprecio) que a bajos (excelente oferta).
  - Hacer el límite superior inclusivo en "Buena Oferta" evita un hueco entre 110.000...% and 110.000...%+E.
  - Es sencillo de explicar, testeable y alineado con la UX de badges.
  - Cumple con la spec y la constitución ("Spec única") al eliminar ambigüedad en los umbrales.
  - RF cubiertos: RF-07.

2.5. Ordenamiento: cadena estática de prioridad (precio → año → kilometraje → título → ID)
- Decisión:
  Ordenar los resultados usando una tupla de claves en este orden exacto:
  1. Precio (asc/desc según selección)
  - 2. Año (descendente: más recientes primero)
  - 3. Kilometraje (ascendente: menos kilómetros primero)
  - 4. Título (alfabético, A-Z)
  - 5. ID (como último recurso para garantizar estabilidad)
- Alternativa descartada:
  - Permitir ordenamiento múltiple simultáneo (ej. por precio y año al mismo tiempo).
  - Usar solo el campo seleccionado y romper empates por orden de aparición (inestable si el orden de llegada varía).
- Justification:
  - La cadena estática garantiza un orden determinista, predecible y reproducible, esencial para testing and UX.
  - Prioriza año más reciente y menor kilometraje as criteria de desempate naturales en el contexto of autos usados.
  - El título y el ID aseguran que nunca haya ambigüedad total.
  - Es simple de implementar and testear.
  - RF cubiertos: RF-11.
  - (Nota: RF-11 requires ordenamiento por "un campo a la vez"; esta solución cumple al permitir que el usuario seleccione el campo primario, while que los siguientes son fijados como desempates.)

2.6. Paginación: activada a partir of 11 resultados, tamaño de página fijo: 10
- Decisión:
  Mostrar results en páginas of 10. Mostrar controles de anterior/siguiente solo si hay more than 10 results.
  Índice of page basado en cero o uno (ej. "Página 1 de 3") según convenga al diseño.
- Alternativa descartada:
  - Paginación dinámica (tamaño variable según altura de ventana).
  - Desplazamiento infinito (scroll para cargar más).
  - Paginación solo bajo petición explícita (botón "Cargar más").
- Justification:
  - Tamaño fijo of 10 is simple, predecible and evita cálculos de layout complejos.
  - Evita la complejidad and the risk of double carga o state perdido del desplazamiento infinito.
  - Es standard, accessible and easy to testear.
  - Cumple with RF-12 sin ambigüedad.
  - RF cubiertos: RF-12.

2.7. Manejo de enlaces: sanitización y seguro por defecto
- Decisión:
  Antes de renderizar un link:
  - Si no comienza con http:// or https://, mostrar "#" and registrar en consola (solo en desarrollo) that el enlace es inválido.
  - Siempre usar rel="noreferrer noopener" in enlaces externos para evitar vulnerabilidades de security.
  - No bloquear el despliegue del vehicle por un enlace inválido.
- Alternativa descartada:
  - Bloquear el vehicle completo si el enlace no es válido.
  - Usar una lista de permitidos (allowlist) of dominios conocidos (demasiado restrictivo for a metabuscador).
- Justificación:
  - Garantiza security sin sacrificing disponibilidad de datos.
  - Permite que el user vea el vehicle even if el enlace está mal formado (puede copiar el título y buscarlo manualmente).
  - El registro en consola helps los developers a mejorar la quality of los adapters sin afectar al usuario.
  - Cumple con el principle of constitución: "Spec única" (ahora specified implícitamente in el manejo de datos incompletos, respeta el flujo de datos sin agregar comportamiento no especificado).
  - RF cubiertos: RF-10 (indirectamente, al asegurar que la tabla se renderice sin errores).

2.8. Validación de entradas: presupuesto, año, texto
- Decisión:
  - Presupuesto: debe ser number > 0. Si ≤ 0 → error: "El presupuesto debe ser un número mayor que cero."
  - Año: si se especifica, debe ser entero entre 1900 y año actual. Si no → error: "Ingrese un año válido entre 1900 y [año actual]."
  - Texto (q): se trima; si queda vacío → se ignora (no se busca por cadena vacía).
- Alternativa descartada:
  - Permitir presupuesto cero o negativo (sin sentido económico).
  - Permitir cualquier año (ej. -5000, 9999) sin validar contra año actual.
  - Trimar pero no ignorar q vacío (buscar literalmente espacios o cadena vacía).
- Justificación:
  - Evita búsquedas sin sentido o that consumen recursos inútilmente.
  - Alinea la validación con las expectativas del usuario y la realidad del domain (autos no existen antes de 1900 ni en the future lejano).
  - Evita consultas inútiles or confusiones in the UI (ej. buscar por "" podría devolver todo or nothing, depending on the adapter).
  - Cumple with RF-01 (presupuesto obligatorio y válido) and respeta el principle of constitución: "Detenerse ante dudas" — aquí, no hay duda: la entrada es inválida and se detiene con mensaje claro.
  - RF cubiertos: RF-01, RF-13.



3. Estrategia de Tests

El objetivo es alcanzar ≥80% de cobertura de pruebas unitarias en los módulos críticos de lógica de negocio, respetando el principle of constitución: "Tests verdes": Cada tarea se considera complete solo cuando sus tests pasan; prohibido avanzar con rojo.

3.1. Módulos a priorizar (objetivo: ≥80% de coverage cada uno)
- src/lib/search.ts
- src/lib/filters.ts
- src/lib/valuation.ts
- src/lib/sorter.ts
- src/lib/paginator.ts
- src/lib/utils/validation.ts
- src/lib/utils/linkSanitizer.ts

3.2. Tipos de pruebas
- Pruebas unitarias de funciones puras:
  - Filtrado (por presupuesto, texto, marca, año): casos de borde, combinaciones, values nulos.
  - Ordenamiento: estabilidad, cadena de prioridad, manejo de fields undefined.
  - Paginación: división correcta, indicadores de page, comportamiento en límites (10, 11, 20 results).
  - Valor de reference: cálculo of promedio ponderado, manejo de less than 3 comparables, vehículos sin año/km.
  - Recomendación: aplicación correcta de umbrales with inclusividad definida.
  - Validación: presupuesto, año, texto (trimming, rangos, messages de error).
  - Sanitización de enlaces: detección of protocolo faltante, uso seguro of rel, manejo of URLs mal formadas.

- Pruebas de integración ligera:
  - Flujo completo en search.ts: entrada (SearchQuery) → filtrado → búsqueda de adapters (mockeados) → valoración → ordenamiento → paginación → salida.
  - Simular fallos parciales de adapters (uno falla, otros responden) para validar RF-09.
  - Simular resultados vacíos: se devuelve página vacía y mensaje de "no se encuentran vehículos".
  - Simular menos de 3 vehículos comparables: se devuelve "sin referencia" en recomendación.
  - Verifican que el orden y la paginación son correctos in el resultado final.

- Pruebas de snapshots (opcional, para UI):
  - Renderizado de page.tsx con props de results variados (vacío, uno, muchos, con errores en enlaces, etc.).
  - No se requiere alta coverage aquí si la logic está bien separada y testeada in lib/.

3.3. Herramientas y enfoque
- Framework: Vitest (por compatibilidad con Vite/Next.js y velocity).
- Mockeo:
  - Adapters: usar implementaciones falsas que resuelvan con datos controlados o simulen fallos.
  - fetch: mockear con msw o vi.mock para simular responses exitosas, timeouts o errors 500.
- Ejecución:
  - Tests unitarios: correr en cada change (pre-commit or en watch mode).
  - Tests de integración: correr en pipeline de CI antes de permitir merge.
- Cobertura:
  - Usar vitest run --coverage para generar reporte.
  - Umbral de fallo si cobertura global < 80% or si alguno de los módulos críticos < 80%.

3.4. Cumplimiento con la constitución
- "Tests verdes": Se aplica estrictamente: ningún change se considera complete si los tests de la unidad modificada no pasan.
- "Spec única": Los tests se escriben contra la spec (RF-x) y la constitución, no contra suposiciones o comportamiento implícito.
- "Lógica limpia": Al testear módulos de lib/ en aislamiento, se verifica que la lógica de business no depende del estado de the UI ni de efectos de lado.



4. Resumen de Cobertura de RFs por Parte del Sistema

Componente / Módulo: app/actions.ts
RFs Cubiertos: RF-13 (orquesta llamada a búsqueda tras cambio de filtros)
────────────────────────────────────────
Componente / Módulo: app/page.tsx
RFs Cubiertos: RF-10 (presenta resultados en tabla), RF-11 (ordena por selección), RF-12 (paginación), RF-13 (recibe filtros y dispara
  búsqueda)
────────────────────────────────────────
Componente / Módulo: lib/search.ts
RFs Cubiertos: RF-02, RF-03, RF-04, RF-05, RF-06, RF-07, RF-08, RF-09, RF-10, RF-11, RF-12, RF-13
────────────────────────────────────────
Componente / Módulo: lib/filters.ts
RFs Cubiertos: RF-02, RF-03, RF-04, RF-13
────────────────────────────────────────
Componente / Módulo: lib/valuation.ts
RFs Cubiertos: RF-05, RF-06, RF-07
────────────────────────────────────────
Componente / Módulo: lib/sorter.ts
RFs Cubiertos: RF-11
────────────────────────────────────────
Componente / Módulo: lib/paginator.ts
RFs Cubiertos: RF-12
────────────────────────────────────────
Componente / Módulo: lib/utils/validation.ts
RFs Cubiertos: RF-01, RF-13
────────────────────────────────────────
Componente / Módulo: lib/utils/linkSanitizer.t
RFs Cubiertos: RF-10 (indirectamente, al asegurar renderizado seguro)

> Nota: Todos los RF están cubiertos por al menos un componente. Ningún RF queda sin implementación clara.



✅ Conclusión

Este plan:
- Define una estructura de módulos clara, escalable y testeable.
- Justifica cada decisión técnica con alternativas descartadas y razonamiento basado en simplicidad, predecibility, testability y alineation con the spec and the constitution.
- Establece una estrategia de tests rigurosa para alcanzar ≥80% de coverage in lógica crítica, cumpliendo con el principle of constitución of "Tests verdes".
- Garantiza that cada RF-x tiene una o more partes del system responsables de su cumplimiento.
- No introduce comportamiento no especificado, ambiguedades ni contradicciones.
- Respeta en todo momento la separación de responsabilidades y el flujo de datos unidireccional.

Este plan está listo para ser usado como base para la Fase 2: Ejecución Autónoma o para guiar la implementación manual o asistida por IA.

