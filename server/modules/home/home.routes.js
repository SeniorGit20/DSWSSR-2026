import express from "express";
// Importando la accion que quiero enrutar
import renderHome from "./home.controller.js";

// Creando un enrutador de express
const router = express.Router();

// Enrutando action methods del controlador home
// GET "/"
router.get("/", renderHome);

export default router;