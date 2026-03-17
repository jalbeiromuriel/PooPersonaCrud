# Sistema de Gestión de Personal — POO con JavaScript
Implementación práctica de los cuatro pilares de la Programación Orientada a Objetos (POO) usando JavaScript moderno (ES6+). El sistema permite registrar, buscar y listar perfiles de Estudiantes y Empleados a través de una interfaz de consola sencilla.

Este proyecto es una implementación práctica de los pilares de la **Programación Orientada a Objetos (POO)** utilizando JavaScript moderno (ES6+). El sistema permite gestionar perfiles de **Estudiantes** y **Empleados** mediante una estructura jerárquica y una clase controladora de agregación.

---
## Objetivos del Proyecto
- Implementar una jerarquía de clases en JS que demuestre herencia y polimorfismo.
- Crear un sistema de gestión básico que permita agregar, listar, editar y eliminar perfiles de estudiantes y empleados.
- Desarrollar una interfaz de consola simple para interactuar con el sistema.
- Validar datos de entrada y manejar errores básicos.
- Extender el proyecto con al menos 5 estudiantes y 3 empleados de ejemplo para pruebas.

## Estructura del Proyecto

Para mantener el código limpio y escalable, utilizaremos la siguiente arquitectura de carpetas:

/proyecto-poo-js
+-- /js
¦   +-- /models
¦   ¦   +-- Persona.js      # SuperClase
¦   ¦   +-- Estudiante.js   # SubClase (Herencia)
¦   ¦   +-- Empleado.js     # SubClase (Herencia)
¦   +-- /services
¦   ¦   +-- Sistema.js      # Clase Gestora (Agregación + Lista)
¦   +-- main.js             # Lógica de interfaz por consola
+-- index.html
+-- README.md

## Conceptos de POO Aplicados
1. Herencia y Polimorfismo
Las clases Estudiante y Empleado extienden de Persona. El método listarDatos() se aplica de forma polimórfica: cada tipo de objeto sabe cómo mostrar su propia información específica.

2. Agregación mediante Listas
La clase Sistema (ubicada en /services) contiene una lista (Array) privada llamada listaPersonas.

Relación: El Sistema tiene Personas.

Independencia: Si el objeto Sistema se destruye, los datos de las personas pueden persistir o ser exportados, cumpliendo el concepto de agregación.

3. Métodos del Sistema (CRUD)
Agregar(): Empuja una nueva instancia de Estudiante o Empleado al array.

ListarDatos(): Recorre el array y ejecuta el método listarDatos() de cada objeto.

Editar(): Busca por identificacion dentro de la lista y actualiza el objeto.

Eliminar(): Filtra la lista para remover un registro específico.

### Requisitos Funcionales
- **Registro**: Permitir crear estudiantes (con programa y matrícula) o empleados (con contrato y salario).
- **Búsqueda**: Buscar por identificación y mostrar detalles.
- **Listado**: Mostrar todos los perfiles con formato legible.
- **Edición**: Modificar datos existentes (ej. cambiar salario de un empleado).
- **Eliminación**: Remover un perfil por ID, con confirmación.
- **Validaciones**: Rechazar entradas inválidas (ej. edad negativa, email sin @).

## Justificación de la Agregación
Se utiliza Agregación porque la existencia de un Estudiante o Empleado no depende exclusivamente del ciclo de vida de la clase Sistema. Los datos (objetos) son independientes; el sistema solo actúa como un contenedor que facilita su gestión, búsqueda y visualización mediante una lista dinámica.

Descripción de archivos
js/models/Persona.js
Superclase base. Define los atributos comunes (#identicacion, #nombre, #edad,  #correo, #nroCelular) . Incluye el método ListarPersonas() que las subclases pueden sobrescribir (poliformismos).

js/models/Estudiante.js
Subclase de Persona. Agrega los atributos propios (#programa, #vlrMatricula). Usa super() en el constructor para inicializar los atributos heredados.
Incluye el método ListarPersonas() que las subclases pueden sobrescribir (poliformismos).


js/models/Empleado.js
Subclase de Persona. Agrega atributos laborales (#contrato, #salario,).
Incluye el método ListarPersonas() que las subclases pueden sobrescribir (poliformismos).


js/services/Sistema.js
Clase controladora (agregación). Contiene colecciones internas de Estudiante[] y Empleado[]. Expone métodos CRUD: agregar(), buscar(), listar() y eliminar(). Las instancias de estudiantes y empleados pueden existir de forma independiente al sistema.
js/main.js

## Roadmap de Desarrollo (Paso a Paso)
1. **Fase 1: Diseño de Clases Base** - Definir la superclase Persona con atributos y métodos básicos. (Duración estimada: 1-2 días)
2. **Fase 2: Implementación de Subclases** - Crear Estudiante y Empleado, aplicando herencia y polimorfismo. (Duración: 2-3 días)
3. **Fase 3: Clase Sistema (Agregación)** - Desarrollar la lógica de gestión con listas y métodos CRUD. (Duración: 3-4 días)
4. **Fase 4: Interfaz de Consola** - Integrar main.js para entrada/salida por consola. (Duración: 2 días)
5. **Fase 5: Pruebas y Validaciones** - Agregar validaciones de datos y casos de prueba. (Duración: 1-2 días)
6. **Fase 6: Extensiones Futuras** - Ideas como persistencia en archivos JSON o interfaz web. (Opcional)

        +-------------+
        ¦   Persona   ¦  ? Superclase
        +-------------+
       extends ¦  extends
    +---------------------+
    ?                     ?
+------------+     +------------+
¦ Estudiante ¦     ¦  Empleado  ¦  ? Subclases
+------------+     +------------+
       ?                 ?
       +-----------------+
                ?
      +------------------+
      ¦  GestionSistema  ¦  ? Agregación
      +------------------+

Lenguaje de programación JavaScript (se ejecuta en el navegador).

## Cómo Ejecutar el Proyecto
1. Abre `index.html` en tu navegador (doble clic o arrástralo a la ventana del navegador).
2. Abre la consola del navegador (F12 / Ctrl+Shift+I) para ver los resultados y mensajes.
3. Interactúa con el sistema usando los cuadros de diálogo `prompt()` y `confirm()`.

> Nota: Actualmente, los datos no se persisten entre recargas; al recargar la página se pierde el estado.
