import express from "express";
import {
  registrarUsuario,
  confirmarCuenta,
  iniciarSesion,
  obtenerPerfil
} from "../controllers/authController.js";
import verificarToken from "../middlewares/authMiddleware.js";
import autorizarRoles from "../middlewares/roleMiddleware.js";

const router = express.Router();

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Registrar un nuevo usuario
 *     description: Registra un usuario y envía un correo de confirmación.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - nombre
 *               - apellido
 *               - direccion
 *               - celular
 *               - correo
 *               - password
 *             properties:
 *               nombre:
 *                 type: string
 *                 example: Ana
 *               apellido:
 *                 type: string
 *                 example: Pérez
 *               direccion:
 *                 type: string
 *                 example: Av. Amazonas
 *               celular:
 *                 type: string
 *                 example: "0991234567"
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: ana@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SmartVet$2026
 *     responses:
 *       201:
 *         description: Usuario registrado correctamente
 *       400:
 *         description: Datos incorrectos o correo registrado
 *       409:
 *         description: El correo ya está registrado
 *       503:
 *         description: Cuenta creada, pero falló el envío del correo de confirmación
 *       500:
 *         description: Error interno del servidor
 */
router.post("/register", registrarUsuario);

/**
 * @swagger
 * /api/auth/login:
 *   post:
 *     summary: Iniciar sesión
 *     description: Autentica al usuario y genera un token JWT.
 *     tags: [Autenticación]
 *     security: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - correo
 *               - password
 *             properties:
 *               correo:
 *                 type: string
 *                 format: email
 *                 example: ana@example.com
 *               password:
 *                 type: string
 *                 format: password
 *                 example: SmartVet$2026
 *     responses:
 *       200:
 *         description: Inicio de sesión exitoso
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: Token JWT de acceso
 *       400:
 *         description: Datos incompletos
 *       401:
 *         description: Credenciales incorrectas
 *       403:
 *         description: Correo electrónico no confirmado
 *       500:
 *         description: Error interno del servidor
 */
router.post("/login", iniciarSesion);

/**
 * @swagger
 * /api/auth/confirm/{token}:
 *   post:
 *     summary: Confirmar cuenta mediante token
 *     description: Activa la cuenta del usuario usando el token recibido
 *     tags: [Autenticación]
 *     security: []
 *     parameters:
 *       - in: path
 *         name: token
 *         required: true
 *         schema:
 *           type: string
 *         description: Token de confirmación enviado al usuario
 *     responses:
 *       200:
 *         description: Cuenta confirmada correctamente
 *       400:
 *         description: Token inválido o expirado
 */
router.post("/confirm/:token", confirmarCuenta);

/**
 * @swagger
 * /api/auth/perfil:
 *   get:
 *     summary: Obtener perfil del usuario autenticado
 *     description: Devuelve los datos del usuario asociado al JWT enviado
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Perfil obtenido correctamente
 *       401:
 *         description: Token faltante o inválido
 */
router.get("/perfil", verificarToken, obtenerPerfil);

/**
 * @swagger
 * /api/auth/admin:
 *   get:
 *     summary: Acceder al área de administración
 *     description: Ruta protegida que exige JWT válido y rol administrador
 *     tags: [Autenticación]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Acceso concedido
 *       401:
 *         description: Token faltante o inválido
 *       403:
 *         description: Rol sin permisos
 */
router.get(
  "/admin",
  verificarToken,
  autorizarRoles("administrador"),
  (req, res) => {
    res.json({
      mensaje: "Bienvenido al área de administración"
    });
  }
);

export default router;
