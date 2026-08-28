# Especificación Técnica y Requerimientos de Producto (PRD)

## 1. Contexto del Proyecto
**Nombre del Proyecto:** Buscador de Autos México  
**Descripción:** Aplicación web centralizada que actúa como metabuscador inteligente de vehículos usados y seminuevos en México. Simplifica el proceso de compra unificando ofertas de múltiples plataformas (iniciando con la API oficial de MercadoLibre) dentro de una interfaz moderna y accesible. El sistema elimina la fricción de búsqueda manual repetitiva mediante la filtración automatizada por presupuesto y la inclusión de métricas de valor (comparativa de precio vs. libro azul/mercado, recomendación de oferta, tiempo publicado y kilometraje).

---

## 2. Usuarios Objetivo y Personas
* **Comprador Particular (Presupuesto Definido):** Persona que busca optimizar su dinero y requiere encontrar las mejores ofertas disponibles dentro de un tope presupuestal estricto sin perder tiempo navegando en múltiples sitios web.
* **Cazador de Ofertas / Re-vendedor de Autos:** Usuario avanzado que busca oportunidades de mercado donde el precio publicado esté sensiblemente por debajo del valor de libro/referencia para compra rápida.

---

## 3. Historias de Usuario (User Stories)

* **HU-01 (Búsqueda por Presupuesto):** Como comprador, quiero ingresar mi presupuesto máximo para ver únicamente los vehículos que puedo costear de forma inmediata.
* **HU-02 (Metabúsqueda Unificada):** Como comprador, quiero que el sistema consulte ofertas de plataformas integradas (ej. MercadoLibre API) en una sola consulta para evitar abrir múltiples pestañas.
* **HU-03 (Evaluación de Valor / Recomendación):** Como usuario, quiero ver una etiqueta de recomendación (ej. *Excelente Precio*, *Precio de Mercado*, *Sobreprecio*) comparada contra valores de referencia (Libro Azul / Mercado) para tomar una decisión informada.
* **HU-04 (Tabla Comparativa Interactiva):** Como usuario, quiero visualizar los resultados en una tabla interactiva con detalles clave (kilometraje, antigüedad de la publicación, ubicación, precio) y enlaces directos a la fuente original.
* **HU-05 (Filtros Secundarios Rápido):** Como usuario, quiero aplicar filtros adicionales de kilometraje, marca, modelo y estado/ubicación sobre la lista de resultados de manera fluida.

---

## 4. Requisitos Funcionales en Notación EARS

### Requisitos General del Sistema (Ubiquitous Requirements)
* **RF-01:** EL SISTEMA DEBE proporcionar una interfaz web responsive basada en estándares de diseño 2026 (Glassmorphism / UI Limpia con modo claro y oscuro).
* **RF-02:** EL SISTEMA DEBE mostrar en cada tarjeta o renglón de resultado: foto principal, título, marca, modelo, año, kilometraje, precio publicado, tiempo de publicación, diferencial vs. valor de referencia y enlace directo a la oferta original.

### Requisitos de Eventos (Event-Driven Requirements)
* **RF-03:** CUANDO el usuario ingrese un presupuesto máximo y ejecute la búsqueda, EL SISTEMA DEBE consultar la API de MercadoLibre México y filtrar únicamente los vehículos cuyo precio sea menor o igual al presupuesto indicado.
* **RF-04:** CUANDO el usuario aplique o cambie un filtro secundario (marca, año mínimo, kilometraje máximo, ubicación), EL SISTEMA DEBE actualizar la tabla de resultados de manera interactiva sin recargar la página.
* **RF-05:** CUANDO el usuario haga clic sobre el enlace de una oferta, EL SISTEMA DEBE abrir la página original de la publicación en una pestaña nueva del navegador.

### Requisitos Opcionales / Condicionales (Optional / State-Triggered Requirements)
* **RF-06:** MIENTRAS el sistema obtenga la información del vehículo, SI existe un valor de referencia (Libro Azul / Promedio de Mercado), EL SISTEMA DEBE calcular la desviación porcentual entre el precio publicado y la referencia.
* **RF-07:** SI el precio publicado es al menos 10% inferior al valor de referencia del libro/mercado, EL SISTEMA DEBE destacar la publicación con una insignia visual de "Buena Oferta".
* **RF-08:** SI la API de una fuente externa falla o no responde dentro del tiempo límite (timeout de 5s), EL SISTEMA DEBE omitir dicha fuente temporalmente y desplegar los resultados disponibles alertando al usuario de forma no intrusiva.

---

## 5. Casos Límite y Manejo de Excepciones
* **Sin Resultados por Presupuesto Muy Bajo:** Si el presupuesto ingresado es inferior al auto más barato registrado, el sistema debe desplegar un mensaje amigable sugiriendo ajustar el rango de presupuesto.
* **Datos Incompletos en la API:** Si una publicación carece de kilometraje o año especificado, el sistema mostrará "No especificado" en la tabla sin interrumpir el despliegue del resto de la lista.
* **Superación de Rate Limit de la API:** En caso de alcanzar el límite de peticiones de la API de MercadoLibre u otras APIs integradas, el sistema debe implementar caching temporal (Streamlit `@st.cache_data` o equivalente) para servir resultados en caché.
* **Publicaciones Inactivas o Eliminadas:** Los enlaces directos deben contar con la marca de tiempo de la consulta para evitar frustración si el vendedor retira la oferta.

---

## 6. Fuera de Alcance (Out of Scope - Versión Actual / MVP)
* Procesamiento de pagos, reservas o transacciones financieras dentro de la plataforma.
* Sistema de autenticación de usuarios, perfiles o guardado de favoritos en base de datos persistente (se considera para versiones futuras).
* Chat o mensajería directa entre comprador y vendedor dentro del sitio.
* Web Scraping no oficial que violes términos de servicio (solo se integran APIs oficiales o datasets estructurados de referencia).

---

## 7. Criterios de Finalización (Definition of Done)
1. **Archivo de Código Principal:** Proyecto ejecutable mediante Streamlit / Python o framework web seleccionado con estructura modular limpia.
2. **Integración de API Operativa:** Conexión exitosa y funcional con la API de MercadoLibre México (MCO/MLM) filtrando correctamente por presupuesto.
3. **Módulo de Valuación Integrado:** Algoritmo/Mapeo de precio vs. libro de referencia funcionando para etiquetar el valor de la oferta.
4. **UI/UX Moderna 2026:** Renderizado correcto en entorno web/mobile con tabla interactiva, filtros responsivos y enlaces salientes funcionales.
5. **Documentación:** Archivo `proyecto.md` y `README.md` listos en la raíz del repositorio para despliegue y consumo por agentes CLI (Gemini / Codex).

---

## 8. Dudas Abiertas y Próximos Pasos
1. **Origen de Datos del Libro Azul:** ¿Se utilizará una API pagada de Libro Azul, una tabla de referencia interna estática en JSON/CSV para los modelos más comunes, o un algoritmo estimado del promedio de precios del mercado?
2. **Plataformas Secundarias a Integrar:** Tras la integración de MercadoLibre API en el MVP, ¿cuál será la siguiente fuente prioritaria (ej. Kavak u otras plataformas con API pública)?