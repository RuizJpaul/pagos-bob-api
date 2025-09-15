// src/services/payment.service.js
import prisma from "../prisma/client.js";

// Crear un nuevo pago de garantía
export async function crearPagoGarantia(userId, data) {
  return await prisma.pago.create({
    data: {
      userId: Number(userId),
      monto: data.monto,
      estado: "PENDIENTE",
    },
  });
}

// Validar un pago (cambia estado a VALIDADO)
export async function validarPago(userId, idPago) {
  return await prisma.pago.updateMany({
    where: { id: Number(idPago), userId: Number(userId), estado: "PENDIENTE" },
    data: { estado: "VALIDADO" },
  });
}

// Obtener pagos pendientes de un usuario
export async function obtenerPagosPendientes(userId) {
  return await prisma.pago.findMany({
    where: { userId: Number(userId), estado: "PENDIENTE" },
  });
}
