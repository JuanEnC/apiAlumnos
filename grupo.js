export class Grupo {
    constructor(grado) {
        this.grado = grado;
        this.alumnos = [];
    }

    agregarAlumno(alumno) {
        this.alumnos.push(alumno);
    }

    buscarAlumno(noCuenta) {
        return this.alumnos.find(a => a.noCuenta == noCuenta) || null;
    }

    borrarAlumno(noCuenta) {
        const idx = this.alumnos.findIndex(a => a.noCuenta == noCuenta);
        if (idx === -1) return null;
        return this.alumnos.splice(idx, 1)[0];
    }
}