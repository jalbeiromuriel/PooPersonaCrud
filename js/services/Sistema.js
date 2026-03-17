import Estudiante from '../models/Estudiante.js';
import Empleado from '../models/Empleado.js';

/**
 * Clase Sistema.
 *
 * Implementa una estructura de agregación donde mantiene una colección de objetos Persona
 * (Estudiante y Empleado). Esta clase actúa como punto central de gestión, ofreciendo
 * métodos CRUD para manipular la lista sin exponer su representación interna.
 *
 * La lista es privada (#listaPersonas), lo que evita que el código externo modifique
 * directamente la colección y obliga a usar los métodos públicos.
 */
class Sistema {
    // Lista privada que almacena instancias de Estudiante y Empleado.
    // Este campo no es accesible desde fuera de la clase.
    #listaPersonas = [];

    /**
     * Agrega una nueva persona (Estudiante o Empleado) a la lista.
     * @param {Persona} persona - Instancia de Estudiante o Empleado a agregar.
     */
    agregar(persona) {
        this.#listaPersonas.push(persona);
        console.log(`Persona ${persona.nombre} agregada al sistema.`);
    }

    /**
     * Busca una persona por su identificación.
     * @param {string|number} identificacion - Identificación de la persona a buscar.
     * @returns {Persona|null} La persona encontrada o null si no existe.
     */
    buscar(identificacion) {
        return this.#listaPersonas.find(persona => persona.identificacion == identificacion) || null;
    }

    /**
     * Lista todas las personas registradas, mostrando sus datos.
     */
    listar() {
        // Si la lista está vacía, no hay nada que mostrar
        if (this.#listaPersonas.length === 0) {
            console.log("No hay personas registradas en el sistema.");
            return;
        }

        console.log("=== Lista de Personas Registradas ===");
        this.#listaPersonas.forEach((persona, index) => {
            console.log(`\n--- Persona ${index + 1} ---`);
            // Usa polimorfismo: cada tipo sabe cómo imprimir sus datos.
            persona.ListarDatos();
        });
        console.log("\n=== Fin de la Lista ===");
    }

    /**
     * Edita los datos de una persona por su identificación.
     * @param {string|number} identificacion - Identificación de la persona a editar.
     * @param {object} nuevosDatos - Objeto con los nuevos valores (ej. {nombre: 'Nuevo', edad: 25}).
     * @returns {boolean} true si se editó, false si no se encontró.
     */
    editar(identificacion, nuevosDatos) {
        const persona = this.buscar(identificacion);
        if (!persona) {
            console.log(`Error: Persona con identificación ${identificacion} no encontrada.`);
            return false;
        }

        // Actualizar atributos comunes (solo si se proveen en nuevosDatos)
        // Esto permite editar solo los campos deseados sin sobreescribir valores existentes.
        if (nuevosDatos.nombre !== undefined) persona.nombre = nuevosDatos.nombre;
        if (nuevosDatos.edad !== undefined) persona.edad = nuevosDatos.edad;
        if (nuevosDatos.correo !== undefined) persona.correo = nuevosDatos.correo;
        if (nuevosDatos.nroCelular !== undefined) persona.nroCelular = nuevosDatos.nroCelular;

        // Actualizar atributos específicos según el tipo
        if (persona instanceof Estudiante) {
            if (nuevosDatos.programa !== undefined) persona.programa = nuevosDatos.programa;
            if (nuevosDatos.vlrMatricula !== undefined) persona.vlrMatricula = nuevosDatos.vlrMatricula;
        } else if (persona instanceof Empleado) {
            if (nuevosDatos.contrato !== undefined) persona.contrato = nuevosDatos.contrato;
            if (nuevosDatos.salario !== undefined) persona.salario = nuevosDatos.salario;
        }

        console.log(`Persona con identificación ${identificacion} actualizada correctamente.`);
        return true;
    }

    /**
     * Elimina una persona por su identificación.
     * @param {string|number} identificacion - Identificación de la persona a eliminar.
     * @returns {boolean} true si se eliminó, false si no se encontró.
     */
    eliminar(identificacion) {
        const index = this.#listaPersonas.findIndex(persona => persona.identificacion == identificacion);
        if (index === -1) {
            console.log(`Error: Persona con identificación ${identificacion} no encontrada.`);
            return false;
        }
        const personaEliminada = this.#listaPersonas.splice(index, 1)[0];
        console.log(`Persona ${personaEliminada.nombre} (ID: ${identificacion}) eliminada del sistema.`);
        return true;
    }
}

// Exportar la clase para usarla en otros archivos
export default Sistema;
