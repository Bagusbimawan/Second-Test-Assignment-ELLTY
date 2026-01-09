"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculationController = void 0;
const calculation_1 = require("../services/calculation");
class CalculationController {
    async getTrees(req, res) {
        try {
            const trees = await calculation_1.calculationService.getTrees();
            res.json(trees);
        }
        catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
    async createRoot(req, res) {
        try {
            const { value } = req.body;
            if (typeof value !== 'number') {
                return res.status(400).json({ error: 'Value must be a number' });
            }
            const user = req.user;
            const node = await calculation_1.calculationService.createRoot(value, user.id, user.username);
            res.status(201).json(node);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
    async addOperation(req, res) {
        try {
            const { nodeId } = req.params;
            const { operator, operand } = req.body;
            if (!['+', '-', '*', '/'].includes(operator)) {
                return res.status(400).json({ error: 'Invalid operator' });
            }
            if (typeof operand !== 'number') {
                return res.status(400).json({ error: 'Operand must be a number' });
            }
            const user = req.user;
            const node = await calculation_1.calculationService.addOperation(nodeId, operator, operand, user.id, user.username);
            res.status(201).json(node);
        }
        catch (error) {
            res.status(400).json({ error: error.message });
        }
    }
}
exports.CalculationController = CalculationController;
