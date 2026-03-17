/**
 * Interfaz de consola (navegador) para el Sistema de Gestión de Personal.
 *
 * Usa `prompt()` para solicitar datos al usuario y `console.log()` para mostrar
 * resultados. Ideal para estudiantes que no están usando Node.js.
 */
import Sistema from './services/Sistema.js';
import Estudiante from './models/Estudiante.js';
import Empleado from './models/Empleado.js';

// Instancia central del sistema que mantiene la lista de personas.
const sistema = new Sistema();

/**
 * Solicita los datos básicos de una persona usando prompt().
 * @returns {{identificacion: string, nombre: string, edad: number, correo: string, nroCelular: string}}
 */
function solicitarPersonaBasica() {
  const identificacion = prompt('Identificación:');
  const nombre = prompt('Nombre completo:');
  const edad = Number(prompt('Edad:'));
  const correo = prompt('Correo electrónico:');
  const nroCelular = prompt('Número de celular:');
  return { identificacion, nombre, edad, correo, nroCelular };
}

/**
 * Crea una nueva instancia de Estudiante a partir de datos ingresados por consola
 * y la agrega al sistema.
 */
function agregarEstudiante() {
  console.log('\n--- Agregar Estudiante ---');
  const base = solicitarPersonaBasica();
  const programa = prompt('Programa académico:');
  const vlrMatricula = Number(prompt('Valor matrícula:'));

  const estudiante = new Estudiante(
    base.identificacion,
    base.nombre,
    base.edad,
    base.correo,
    base.nroCelular,
    programa,
    vlrMatricula,
  );

  sistema.agregar(estudiante);
}

/**
 * Crea una nueva instancia de Empleado a partir de datos ingresados por consola
 * y la agrega al sistema.
 */
function agregarEmpleado() {
  console.log('\n--- Agregar Empleado ---');
  const base = solicitarPersonaBasica();
  const contrato = prompt('Tipo de contrato (indefinido/temporal):');
  const salario = Number(prompt('Salario mensual:'));

  const empleado = new Empleado(
    base.identificacion,
    base.nombre,
    base.edad,
    base.correo,
    base.nroCelular,
    contrato,
    salario,
  );

  sistema.agregar(empleado);
}

/**
 * Busca una persona por identificación y muestra sus datos en consola.
 */
function buscarPersona() {
  console.log('\n--- Buscar Persona ---');
  const id = prompt('Ingrese la identificación a buscar:');
  const persona = sistema.buscar(id);
  if (!persona) {
    console.log(`No se encontró persona con identificación ${id}.`);
    return;
  }
  persona.ListarDatos();
}

/**
 * Permite editar los datos de una persona existente.
 * Solo se actualizarán los campos que el usuario ingrese (dejando vacío se conserva el valor actual).
 */
function editarPersona() {
  console.log('\n--- Editar Persona ---');
  const id = prompt('Ingrese la identificación a editar:');
  const persona = sistema.buscar(id);
  if (!persona) {
    console.log(`No se encontró persona con identificación ${id}.`);
    return;
  }

  console.log('Deje el dato vacío para mantener el valor actual.');

  const nuevosDatos = {};
  const nombre = prompt(`Nombre (${persona.nombre}):`);
  if (nombre) nuevosDatos.nombre = nombre;

  const edadEntrada = prompt(`Edad (${persona.edad}):`);
  if (edadEntrada) nuevosDatos.edad = Number(edadEntrada);

  const correo = prompt(`Correo (${persona.correo}):`);
  if (correo) nuevosDatos.correo = correo;

  const celular = prompt(`Celular (${persona.nroCelular}):`);
  if (celular) nuevosDatos.nroCelular = celular;

  if (persona instanceof Estudiante) {
    const programa = prompt(`Programa (${persona.programa}):`);
    if (programa) nuevosDatos.programa = programa;

    const vlrMatricula = prompt(`Valor matrícula (${persona.vlrMatricula}):`);
    if (vlrMatricula) nuevosDatos.vlrMatricula = Number(vlrMatricula);
  }

  if (persona instanceof Empleado) {
    const contrato = prompt(`Contrato (${persona.contrato}):`);
    if (contrato) nuevosDatos.contrato = contrato;

    const salario = prompt(`Salario (${persona.salario}):`);
    if (salario) nuevosDatos.salario = Number(salario);
  }

  sistema.editar(id, nuevosDatos);
}

/**
 * Elimina una persona del sistema tras confirmar la acción.
 */
function eliminarPersona() {
  console.log('\n--- Eliminar Persona ---');
  const id = prompt('Ingrese la identificación a eliminar:');
  const confirmado = confirm('¿Está seguro?');
  if (!confirmado) {
    console.log('Operación cancelada.');
    return;
  }
  sistema.eliminar(id);
}

/**
 * Bucle principal de la aplicación que muestra un menú de opciones y ejecuta las acciones
 * seleccionadas por el usuario.
 */
function main() {
  let opcion;
  do {
    const menu = `\n=== Menú Principal ===\n` +
      `1) Agregar Estudiante\n` +
      `2) Agregar Empleado\n` +
      `3) Listar Personas\n` +
      `4) Buscar Persona\n` +
      `5) Editar Persona\n` +
      `6) Eliminar Persona\n` +
      `0) Salir`;

    opcion = prompt(menu + '\n\nSeleccione una opción:');

    switch (opcion && opcion.trim()) {
      case '1':
        agregarEstudiante();
        break;
      case '2':
        agregarEmpleado();
        break;
      case '3':
        sistema.listar();
        break;
      case '4':
        buscarPersona();
        break;
      case '5':
        editarPersona();
        break;
      case '6':
        eliminarPersona();
        break;
      case '0':
        console.log('Saliendo...');
        break;
      default:
        console.log('Opción no válida, intente nuevamente.');
    }
  } while (opcion && opcion.trim() !== '0');
}

// Iniciar la aplicación
main();
