// src/controllers/payment.controller.js
import * as paymentService from "../services/payment.service.js";

// Crear pago de garantía
export async function crearPagoGarantiaController(req, res, next) {
  try {
    const { userId } = req.params;
    const pago = await paymentService.crearPagoGarantia(userId, req.body);
    res.status(201).json(pago);
  } catch (error) {
    next(error);
  }
}

// Validar pago
export async function validarPagoController(req, res, next) {
  try {
    const { userId, idPago } = req.params;
    const pago = await paymentService.validarPago(userId, idPago);
    res.json(pago);
  } catch (error) {
    next(error);
  }
}

// Obtener pagos pendientes
export async function obtenerPagosPendientesController(req, res, next) {
  try {
    const { userId } = req.params;
    const pagos = await paymentService.obtenerPagosPendientes(userId);
    res.json(pagos);
  } catch (error) {
    next(error);
  }
}
