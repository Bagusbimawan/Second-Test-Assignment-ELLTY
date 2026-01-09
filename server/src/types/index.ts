export interface User {
    id: string;
    username: string;
    passwordHash: string;
}

export type OperationType = '+' | '-' | '*' | '/';

export interface CalculationNode {
    id: string;
    type: 'ROOT' | 'OPERATION';
    value: number;
    authorId: string;
    authorName: string; // Denormalized for ease
    parentId: string | null;
    // For Operations
    operator?: OperationType;
    operand?: number;
    createdAt: string;
    children?: CalculationNode[];
}

// Helper to represent the full tree structure for API responses
export interface CalculationTree extends CalculationNode {
    children: CalculationTree[];
}
