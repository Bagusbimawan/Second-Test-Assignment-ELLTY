import { Request, Response } from 'express';
import { calculationService } from '../services/calculation.js';

export class CalculationController {
    async getTrees(req: Request, res: Response) {
        try {
            const trees = await calculationService.getTrees();
            res.json(trees);
        } catch (error: any) {
            res.status(500).json({ error: error.message });
        }
    }

    async createRoot(req: Request, res: Response) {
        try {
            const { value } = req.body;
            if (typeof value !== 'number') {
                return res.status(400).json({ error: 'Value must be a number' });
            }

            const user = req.user!;
            const node = await calculationService.createRoot(value, user.id, user.username);
            res.status(201).json(node);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }

    async addOperation(req: Request, res: Response) {
        try {
            const { nodeId } = req.params;
            const { operator, operand } = req.body;

            if (!['+', '-', '*', '/'].includes(operator)) {
                return res.status(400).json({ error: 'Invalid operator' });
            }
            if (typeof operand !== 'number') {
                return res.status(400).json({ error: 'Operand must be a number' });
            }

            const user = req.user!;
            const node = await calculationService.addOperation(
                nodeId,
                operator,
                operand,
                user.id,
                user.username
            );
            res.status(201).json(node);
        } catch (error: any) {
            res.status(400).json({ error: error.message });
        }
    }
}
