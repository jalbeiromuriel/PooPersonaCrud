/**
 * Clase base Persona.
 * Representa a una persona en el sistema de gestión, con atributos comunes como identificación, nombre, etc.
 * Esta clase es la superclase para Estudiante y Empleado, permitiendo herencia y polimorfismo.
 * En JavaScript moderno, el símbolo # delante de un nombre de campo (como #identificacion) indica que es un campo privado de la clase.

¿Qué significa eso?
Solo se puede acceder desde dentro de la misma clase (métodos de Sistema).
No puede leerse ni modificarse desde fuera, ni siquiera desde una instancia:
Esto refuerza la encapsulación, porque obliga a usar los métodos públicos 
 */
class Persona {
    #identificacion;
    #nombre;
    #edad;
    #correo;
    #nroCelular;

    /**
     * Constructor de la clase Persona.
     * Inicializa los atributos privados de la persona.
     * @param {string|number} identificacion - Identificación única de la persona.
     * @param {string} nombre - Nombre completo de la persona.
     * @param {number} edad - Edad de la persona en años.
     * @param {string} correo - Correo electrónico de la persona.
     * @param {string} nroCelular - Número de celular de la persona.
     */
    constructor(identificacion, nombre, edad, correo, nroCelular) {
        this.#identificacion = identificacion;
        this.#nombre = nombre;
        this.#edad = edad;
        this.#correo = correo;
        this.#nroCelular = nroCelular;
    }

    /**
     * Getters para acceder a los atributos privados.
     * Los getters permiten leer los valores de los atributos encapsulados sin modificarlos directamente.
     */

    // Getters para acceder a los atributos privados
    // Los getters son métodos especiales que permiten acceder a los atributos privados de la clase
    // desde fuera de ella, sin exponer directamente las propiedades. Se usan como propiedades,
    // por ejemplo: persona.nombre (sin paréntesis).
    get identificacion() { return this.#identificacion; }
    get nombre() { return this.#nombre; }
    get edad() { return this.#edad; }
    get correo() { return this.#correo; }
    get nroCelular() { return this.#nroCelular; }

    // Setters para modificar los atributos privados (útil para edición)
    set identificacion(value) { this.#identificacion = value; }
    set nombre(value) { this.#nombre = value; }
    set edad(value) { this.#edad = value; }
    set correo(value) { this.#correo = value; }
    set nroCelular(value) { this.#nroCelular = value; }

    /**
     * Método polimórfico para listar los datos de la persona.
     * Imprime en consola los atributos básicos de la persona.
     * Las subclases pueden sobrescribir este método para incluir atributos adicionales.
     */
    ListarDatos() {
        console.log(`Identificción-> ${this.#identificacion}`);
        console.log(`Nombre--------> ${this.#nombre}`);
        console.log(`Edad----------> ${this.#edad}`);
        console.log(`Correo--------> ${this.#correo}`);
        console.log(`Celular-------> ${this.#nroCelular}`);
    }
}

// Exportar la clase para usarla en otros archivos
export default Persona;
