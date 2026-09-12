# Constitución del Proyecto

1. **Spec única**: Ningún comportamiento se implementa si no está en la spec activa y aprobada.
2. **Decisiones explícitas**: Ante cualquier ambigüedad o decisión faltante, se detiene el trabajo y se consulta.
3. **Tests verdes**: Cada tarea se considera completa solo cuando sus tests pasan; prohibido avanzar con rojo.
4. **Lógica limpia**: Separa estrictamente la lógica de negocio de la interfaz de usuario; ninguna contiene ambas.
5. **Datos con intención**: Persiste estado solo en almacenes diseñados para ello; evita estado en memoria para lo que debe durar.
6. **Idioma dividido**: Código e identificadores en inglés; mensajes al usuario y documentación en español.
