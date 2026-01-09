"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.calculationService = exports.CalculationService = void 0;
const uuid_1 = require("uuid");
const store_1 = require("./store");
class CalculationService {
    async getTrees() {
        const allNodes = await store_1.store.getNodes();
        const nodeMap = new Map();
        // First pass: create tree nodes with empty children
        allNodes.forEach(node => {
            nodeMap.set(node.id, { ...node, children: [] });
        });
        const roots = [];
        // Second pass: link children to parents
        allNodes.forEach(node => {
            const treeNode = nodeMap.get(node.id);
            if (node.parentId) {
                const parent = nodeMap.get(node.parentId);
                if (parent) {
                    parent.children.push(treeNode);
                }
            }
            else {
                roots.push(treeNode);
            }
        });
        // Sort roots by creation time (newest first)
        return roots.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }
    async createRoot(value, authorId, authorName) {
        const node = {
            id: (0, uuid_1.v4)(),
            type: 'ROOT',
            value,
            authorId,
            authorName,
            parentId: null,
            createdAt: new Date().toISOString(),
            children: [] // Initial empty children for consistency if reused
        };
        return store_1.store.createNode(node);
    }
    async addOperation(parentId, operator, operand, authorId, authorName) {
        const parent = await store_1.store.getNodeById(parentId);
        if (!parent) {
            throw new Error('Parent node not found');
        }
        const result = this.calculate(parent.value, operator, operand);
        const node = {
            id: (0, uuid_1.v4)(),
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
        return store_1.store.createNode(node);
    }
    calculate(left, operator, right) {
        switch (operator) {
            case '+': return left + right;
            case '-': return left - right;
            case '*': return left * right;
            case '/':
                if (right === 0)
                    throw new Error('Division by zero');
                return left / right;
            default: throw new Error('Invalid operator');
        }
    }
}
exports.CalculationService = CalculationService;
exports.calculationService = new CalculationService();
