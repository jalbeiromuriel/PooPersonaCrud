import Persona from './Persona.js';

/**
 * Clase Empleado.
 * Subclase de Persona que representa a un empleado en el sistema.
 * Agrega atributos específicos como tipo de contrato y salario.
 */
class Empleado extends Persona {
    #contrato;
    #salario;

    /**
     * Constructor de la clase Empleado.
     * @param {string|number} identificacion - Identificación única del empleado.
     * @param {string} nombre - Nombre completo del empleado.
     * @param {number} edad - Edad del empleado.
     * @param {string} correo - Correo electrónico del empleado.
     * @param {string} nroCelular - Número de celular del empleado.
     * @param {string} contrato - Tipo de contrato laboral (ej. indefinido, temporal).
     * @param {number} salario - Salario mensual del empleado.
     */
    constructor(identificacion, nombre, edad, correo, nroCelular, contrato, salario) {
        // Llamar al constructor de la superclase
        super(identificacion, nombre, edad, correo, nroCelular);
        this.#contrato = contrato;
        this.#salario = salario;
    }

    // Getters para los atributos propios
    get contrato() { return this.#contrato; }
    get salario() { return this.#salario; }

    // Setters para los atributos propios
    set contrato(value) { this.#contrato = value; }
    set salario(value) { this.#salario = value; }

    /**
     * Método polimórfico para listar los datos del empleado.
     * Sobrescribe el método de Persona para incluir atributos específicos.
     */
    ListarDatos() {
        // Llamar al método de la superclase para listar datos comunes
        super.ListarDatos();
        // Agregar atributos específicos del empleado
        console.log(`Contrato-----> ${this.#contrato}`);
        console.log(`Salario------> ${this.#salario}`);
    }
}

// Exportar la clase para usarla en otros archivos
export default Empleado;
