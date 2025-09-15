// src/routes/payment.routes.js
import { Router } from "express";
import {
  crearPagoGarantiaController,
  validarPagoController,
  obtenerPagosPendientesController,
} from "../controllers/payment.controller.js";

const router = Router();

// Crear un nuevo pago de garantía
router.post("/payment/:userId", crearPagoGarantiaController);

// Validar un pago
router.patch("/payment/:userId/:idPago/validate", validarPagoController);

// Obtener pagos pendientes de un usuario
router.get("/payment/:userId/pending", obtenerPagosPendientesController);

export default router;