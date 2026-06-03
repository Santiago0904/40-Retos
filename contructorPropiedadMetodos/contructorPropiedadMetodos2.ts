class Estudiante {

    // Propiedades
    readonly codigo: string;
    public nombre: string;
    private notas: number[];

    // Constructor
    constructor(codigo: string, nombre: string) {
        this.codigo = codigo;
        this.nombre = nombre;
        this.notas = [];
    }

    // Agregar una nota
    agregarNota(nota: number): void {
        this.notas.push(nota);
    }

    // Calcular el promedio
    promedio(): number {

        const suma = this.notas.reduce(
            (acumulador, nota) => acumulador + nota,
            0
        );

        return suma / this.notas.length;
    }

    // Verificar si aprobó
    aprobado(): boolean {
        return this.promedio() >= 3.0;
    }
}

// ===============================
// PRUEBA DE LA CLASE
// ===============================

const estudiante1 = new Estudiante(
    "2026001",
    "Alejandro Garzón"
);

// Agregar cinco notas
estudiante1.agregarNota(4.0);
estudiante1.agregarNota(3.5);
estudiante1.agregarNota(4.2);
estudiante1.agregarNota(2.8);
estudiante1.agregarNota(3.9);

// Mostrar información
console.log("Código:", estudiante1.codigo);
console.log("Nombre:", estudiante1.nombre);
console.log("Promedio:", estudiante1.promedio().toFixed(2));
console.log("¿Aprobó?:", estudiante1.aprobado());