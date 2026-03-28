import express from "express";
import cors from "cors";
import { Alumno } from "./alumnos.js";
import { Grupo } from "./grupo.js";

const app = express();
app.use(cors());
app.use(express.json());

let alumnoNuevo = new Alumno(20215311, "Juan");
let grupoNuevo = new Grupo("4I");
grupoNuevo.agregarAlumno(alumnoNuevo);

app.get("/", (req, res) => {
    res.json({ message: "Api Funcionando" });
});

app.get("/alumnos", (req, res) => {
    res.json(grupoNuevo);
});

app.get("/alumnos/:noCuenta", (req, res) => {
    let respuesta = grupoNuevo.buscarAlumno(req.params.noCuenta);
    if (!respuesta) {
        return res.status(404).json({ mensaje: "Alumno no encontrado" });
    }
    res.json(respuesta);
});

app.post("/alumnos", (req, res) => {
    const { noCuenta, nombre } = req.body;

    if (!noCuenta || !nombre) {
        return res.status(400).json({ mensaje: "noCuenta y nombre son requeridos" });
    }

    if (grupoNuevo.buscarAlumno(noCuenta)) {
        return res.status(409).json({ mensaje: "Ya existe un alumno con ese número de cuenta" });
    }

    const nuevoAlumno = new Alumno(noCuenta, nombre);
    grupoNuevo.agregarAlumno(nuevoAlumno);

    res.status(201).json({ mensaje: "Alumno agregado", alumno: nuevoAlumno });
});

app.delete("/alumnos/:noCuenta", (req, res) => {
    let alumnoBorrado = grupoNuevo.borrarAlumno(req.params.noCuenta);
    if (!alumnoBorrado) {
        return res.status(404).json({ mensaje: "Alumno no encontrado" });
    }
    res.json({ mensaje: "Alumno eliminado", alumno: alumnoBorrado });
});

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
});