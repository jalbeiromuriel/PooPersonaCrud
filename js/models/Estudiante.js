import Persona from './Persona.js';

/**
 * Clase Estudiante.
 * Subclase de Persona que representa a un estudiante en el sistema.
 * Agrega atributos específicos como programa y valor de matrícula.
 */
class Estudiante extends Persona {
    #programa;
    #vlrMatricula;

    /**
     * Constructor de la clase Estudiante.
     * @param {string|number} identificacion - Identificación única del estudiante.
     * @param {string} nombre - Nombre completo del estudiante.
     * @param {number} edad - Edad del estudiante.
     * @param {string} correo - Correo electrónico del estudiante.
     * @param {string} nroCelular - Número de celular del estudiante.
     * @param {string} programa - Programa académico en el que está inscrito.
     * @param {number} vlrMatricula - Valor de la matrícula.
     */
    constructor(identificacion, nombre, edad, correo, nroCelular, programa, vlrMatricula) {
        // Llamar al constructor de la superclase
        super(identificacion, nombre, edad, correo, nroCelular);
        this.#programa = programa;
        this.#vlrMatricula = vlrMatricula;
    }

    // Getters para los atributos propios
    get programa() { return this.#programa; }
    get vlrMatricula() { return this.#vlrMatricula; }

    // Setters para los atributos propios
    set programa(value) { this.#programa = value; }
    set vlrMatricula(value) { this.#vlrMatricula = value; }

    /**
     * Método polimórfico para listar los datos del estudiante.
     * Sobrescribe el método de Persona para incluir atributos específicos.
     */
    ListarDatos() {
        // Llamar al método de la superclase para listar datos comunes
        super.ListarDatos();
        // Agregar atributos específicos del estudiante
        console.log(`Programa-----> ${this.#programa}`);
        console.log(`Valor Matrícula> ${this.#vlrMatricula}`);
    }
}

// Exportar la clase para usarla en otros archivos
export default Estudiante;
