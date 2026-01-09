"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_1 = require("./controllers/auth");
const calculation_1 = require("./controllers/calculation");
const auth_2 = require("./middleware/auth");
const router = (0, express_1.Router)();
const authController = new auth_1.AuthController();
const calculationController = new calculation_1.CalculationController();
// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);
// Calculations
router.get('/calculations', calculationController.getTrees);
router.post('/calculations', auth_2.authenticateToken, calculationController.createRoot);
router.post('/calculations/:nodeId/operation', auth_2.authenticateToken, calculationController.addOperation);
exports.default = router;
