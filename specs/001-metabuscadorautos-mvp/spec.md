# Especificación Funcional y de No Funcionalidad para el MVP del Metabuscador de Autos

## Contexto y Objetivo
Crear una aplicación web que permita a los usuarios buscar vehículos usados y seminuevos en México, unificando ofertas de múltiples plataformas en una sola interfaz, con filtrado por presupuesto y atributos clave, y presentar resultados con una evaluación de valor para facilitar la toma de decisión de compra.

## Usuarios
- **Comprador Particular (Presupuesto Definado)**: Persona que busca optimizar su dinero y requiere encontrar las mejores ofertas disponibles dentro de un tope presupuestal estricto sin perder tiempo navegando en múltiples sitios web.
- **Cazador de Ofertas / Re-vendedor de Autos**: Usuario avanzado que busca oportunidades de mercado donde el precio publicado esté sensiblemente por debajo del valor de libro/referencia para compra rápida.

## Historias de Usuario
- **HU-01 (Búsqueda por Presupuesto)**: Como comprador, quiero ingresar mi presupuesto máximo para ver únicamente los vehículos que puedo costear de forma inmediata.
- **HU-02 (Búsqueda por Texto Libre)**: Como usuario, quiero buscar por marca, modelo o palabra clave (ej. "tsuru", "camioneta") para encontrar vehículos específicos.
- **HU-03 (Filtro de Año Opcional)**: Como usuario, puedo especificar un año mínimo de fabricación para ver únicamente vehículos desde ese año hasta el actual.
- **HU-04 (Metabúsqueda Unificada)**: Como comprador, quiero que el sistema consulte ofertas de plataformas integradas en una sola consulta para evitar abrir múltiples pestañas.
- **HU-05 (Evaluación de Valor / Recomendación)**: Como usuario, quiero ver una etiqueta de recomendación que indique si el precio está por debajo, por encima o alineado con el valor de referencia del mercado.
- **HU-06 (Tabla Comparativa Interactiva)**: Como usuario, quiero visualizar los resultados en una tabla con detalles clave (marca, modelo, año, kilometraje, precio, ubicación) y enlaces directos a la fuente original.
- **HU-07 (Ordenamiento por Campo)**: Como usuario, quiero ordenar la lista de resultados por un campo a la vez (precio, año, kilometraje, etc.) para priorizar lo que más me importa.
- **HU-08 (Paginación de Resultados)**: Como usuario, cuando haya más de 10 resultados, quiero verlos paginados para facilitar la navegación sin sobrecargar la interfaz.

## Requisitos Funcionales (RF-x) con Criterios de Aceptación en Notación EARS (español)

**RF-01:** EL SISTEMA DEBE requerir un presupuesto máximo como campo obligatorio para iniciar cualquier búsqueda.  
**RF-02:** EL SISTEMA DEBE aceptar como filtros opcionales: texto libre (q), marca y año mínimo.  
**RF-03:** CUANDO el filtro de año mínimo esté especificado, EL SISTEMA DEBE incluir únicamente vehículos cuyo año sea mayor o igual al indicado y menor o igual al año actual.  
**RF-04:** CUANDO el filtro de año mínimo esté vacío o no especificado, EL SISTEMA DEBE incluir vehículos sin año especificado en los resultados.  
**RF-05:** EL SISTEMA DEBE calcular el valor de referencia de cada vehículo utilizando el promedio ponderado de los precios de los vehículos obtenidos en la misma búsqueda, ponderado por la inversa de la distancia en año y kilometraje respecto al vehículo objetivo.  
**RF-06:** CUANDO no haya suficientes datos para calcular un valor de referencia fiable (menos de 3 vehículos comparables), EL SISTEMA DEBE mostrar "sin referencia" en lugar de una recomendación numérica.  
**RF-07:** EL SISTEMA DEBE mostrar una recomendación visual basada en la desviación porcentual entre el precio publicado y el valor de referencia:  
       - Si el precio es ≥15% inferior al valor de referencia → insignia "Excelente Oferta" (verde).  
       - Si el precio está entre -15% y +10% del valor de referencia → insignia "Buena Oferta" (azul).  
       - Si el precio es >10% superior al valor de referencia → insignia "Sobreprecio" (rojo).  
       - Si no hay valor de referencia disponible → insignia "Sin Referencia" (gris).  
**RF-08:** EL SISTEMA DEBE ejecutar la búsqueda consultando todas las plataformas integradas en paralelo y combinar los resultados exitosos.  
**RF-09:** CUANDO una plataforma falle o no responda dentro de su tiempo límite (5 segundos), EL SISTEMA DEBE omitir dicha fuente temporalmente, mostrar los resultados disponibles y alertar al usuario de forma no intrusiva (ej. toast o banner suave) indicando que alcune fuentes no contribuyeron.  
**RF-10:** EL SISTEMA DEBE presentar los resultados en una tabla interactiva con las siguientes columnas: Auto (título + enlace directo), Año, Precio (MXN), Ubicación y Recomendación.  
**RF-11:** EL SISTEMA DEBE ordenar los resultados por un solo campo a la vez, seleccionable por el usuario (precio, año, kilometraje, etc.), y aplicar el ordenamiento de forma consistente en toda la lista.  
**RF-12:** CUANDO el número de resultados exceda 10, EL SISTEMA DEBE dividir la lista en páginas de 10 resultados cada una, con controles de navegación (anterior/siguiente) y indicador de página actual.  
**RF-13:** EL SISTEMA DEBE permitir al usuario modificar cualquiera de los filtros (presupuesto, texto, marca, año) y volver a ejecutar la búsqueda con los nuevos valores sin recargar la página.  
**RF-14:** EL SISTEMA DEBE no incluir funcionalidad para compartir resultados en redes sociales ni cualquier forma de exportación externa de datos.

## Requisitos No Funcionales

**RNF-01:** El sistema debe responder con los resultados iniciales en menos de 3 segundos bajo condiciones normales de red y API.  
**RNF-02:** La interfaz debe ser usable y legible en dispositivos móviles y de escritorio sin requerir zoom horizontal.  
**RNF-03:** Todos los mensajes de error o alertas deben estar en español y ser amigables, evitando jerga técnica.  
**RNF-04:** El sistema debe registrar en consola (para desarrollo) los fallos de los adaptadores con suficiente detalle para depuración, sin exponer datos sensibles.  
**RNF-05:** El uso de recursos (memoria, CPU) debe mantenerse estable incluso bajo búsquedas repetidas o con múltiples filtros activos.

## Casos Límite

- **Presupuesto demasiado bajo**: Si no hay vehículos cuyo precio sea ≤ al presupuesto ingresado, mostrar mensaje: "No se encuentran vehículos con los criterios de búsqueda. Vuelve a intentar con nuevos criterios de búsqueda."
- **Presupuesto extremadamente alto**: Si el presupuesto es muy alto (ej. 10 millones de MXN), el sistema debe seguir funcionando normalmente, mostrando todos los resultados disponibles dentro de los otros filtros.
- **Filtro de marca inexistente**: Si se especifica una marca que no tiene coincidencias en ninguna plataforma, aplicar el mismo comportamiento que en caso de resultados vacíos.
- **Año mínimo mayor que el actual**: Si se ingresa un año mayor al año actual (ej. 2030), mostrar mensaje de validación: "El año mínimo no puede ser mayor al año actual."
- **Año mínimo en formato no numérico**: Si se ingresa texto o símbolos en lugar de un número, mostrar mensaje: "Ingrese un año válido (número entero)."
- **Datos incompletos en los vehículos**: Si un vehículo carece de campos como `imageUrl`, `link` o `location`, mostrar valores por defecto (ej. imagen genérica, "#" como enlace, "No especificado") sin bloquear el despliegue del resto.
- **Empate en ordenamiento**: Si dos vehículos tienen el mismo valor en el campo de ordenamiento (ej. mismo precio), mantener el orden relativo de aparición en la lista original (estable).
- **Resultado único**: Si solo hay un vehículo que cumple con los criterios, mostrarlo normalmente en la tabla (sin paginación).
- **Resultados exactamente en 10**: Si hay exactamente 10 resultados, no mostrar paginación (solo se activa al superar 10).

## Fuera de Alcance (Explicitamente para este MVP)

- Procesamiento de pagos, reservas o transacciones financieras dentro de la plataforma.  
- Sistema de autenticación de usuarios, perfiles o guardado de favoritos en base de datos persistente.  
- Chat o mensajería directa entre comprador y vendedor dentro del sitio.  
- Web scraping no oficial que viole términos de servicio (solo se integran APIs oficiales o datasets estructurados de referencia).  
- Análisis de tendencias históricos, alertas de precio o notificaciones por correo/push.  
- Integración con plataformas que requieran autenticación compleja (OAuth, claves API privadas, etc.) sin intermediario seguro.  
- Funcionalidad de "guardar para más tarde", historial de búsquedas o recomendaciones personalizadas.  
- Modo oscuro/claro basado en preferencias del sistema o configuración persistente.  
- Animaciones avanzadas o transiciones de UI que no aporten valor funcional inmediato.

## Criterios de Finalización (Definition of Done)

1. **Búsqueda Funcional**: El sistema acepta presupuesto obligatorio y filtros opcionales (texto, marca, año), ejecuta la búsqueda y muestra resultados en menos de 3 segundos bajo condiciones normales.  
2. **Filtrado por Año**: El filtro de año mínimo interpreta correctamente el rango [año indicado, año actual] y incluye vehículos sin año solo cuando el filtro está vacío.  
3. **Valor de Referencia de Mercado**: El algoritmo de mercado calcula un valor de referencia fiable usando promedio ponderado cuando hay al menos 3 vehículos comparables; muestra "sin referencia" en caso contrario.  
4. **Recomendación de Valor**: Las insignias de recomendación se aplican correctamente según las desviaciones porcentuales definidas.  
5. **Manejo de Errores de Adaptadores**: Cuando uno o más adaptadores fallan, el sistema muestra los resultados disponibles y alerta de forma no intrusiva sobre la falta de contribución de algunas fuentes.  
6. **Presentación de Resultados**: Los resultados se muestran en una tabla con enlace directo al vehículo, precio formateado, ubicación y insignia de recomendación.  
7. **Ordenamiento y Paginación**: El usuario puede ordenar por un campo a la vez; se activa paginación automática al superar 10 resultados, con navegación funcional.  
8. **Estado de la Interfaz**: La aplicación permanece responsive, sin recargas innecesarias, y todos los mensajes están en español y son amigables.  
9. **Pruebas Unitarias**: Al menos el 80% de la lógica de búsqueda, filtrado, valoración y ordenamiento está cubierta por tests unitarios que pasan consistentemente.  
10. **Documentación de Uso**: El archivo `README.md` en la raíz del repositorio explica cómo ejecutar el proyecto y realizar una búsqueda básica.  
