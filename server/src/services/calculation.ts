import { v4 as uuidv4 } from 'uuid';
import { store } from './store.js';
import { CalculationNode, CalculationTree, OperationType } from '../types/index.js';

export class CalculationService {
    async getTrees(): Promise<CalculationTree[]> {
        const allNodes = await store.getNodes();
        const nodeMap = new Map<string, CalculationTree>();

        // First pass: create tree nodes with empty children
        allNodes.forEach(node => {
            nodeMap.set(node.id, { ...node, children: [] });
        });

        const roots: CalculationTree[] = [];

        // Second pass: link children to parents
        allNodes.forEach(node => {
            const treeNode = nodeMap.get(node.id)!;
            if (node.parentId) {
                const parent = nodeMap.get(node.parentId);
                if (parent) {
                    parent.children.push(treeNode);
                }
            } else {
                roots.push(treeNode);
            }
        });

        // Sort roots by creation time (newest first)
        return roots.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }

    async createRoot(value: number, authorId: string, authorName: string): Promise<CalculationNode> {
        const node: CalculationNode = {
            id: uuidv4(),
            type: 'ROOT',
            value,
            authorId,
            authorName,
            parentId: null,
            createdAt: new Date().toISOString(),
            children: [] // Initial empty children for consistency if reused
        };
        return store.createNode(node);
    }

    async addOperation(
        parentId: string,
        operator: OperationType,
        operand: number,
        authorId: string,
        authorName: string
    ): Promise<CalculationNode> {
        const parent = await store.getNodeById(parentId);
        if (!parent) {
            throw new Error('Parent node not found');
        }

        const result = this.calculate(parent.value, operator, operand);

        const node: CalculationNode = {
            id: uuidv4(),
            type: 'OPERATION',
            value: result,
            authorId,
            authorName,
            parentId,
            operator,
            operand,
            createdAt: new Date().toISOString(),
            children: []
        };

        return store.createNode(node);
    }

    private calculate(left: number, operator: OperationType, right: number): number {
        switch (operator) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/':
                if (right === 0) throw new Error('Division by zero');
                return left / right;
            default: throw new Error('Invalid operator');
        }
    }
}

export const calculationService = new CalculationService();
