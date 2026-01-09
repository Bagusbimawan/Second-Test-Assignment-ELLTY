export interface User {
    id: string;
    username: string;
}

export type OperationType = '+' | '-' | '*' | '/';

export interface CalculationNode {
    id: string;
    type: 'ROOT' | 'OPERATION';
    value: number;
    authorId: string;
    authorName: string;
    parentId: string | null;
    operator?: OperationType;
    operand?: number;
    children: CalculationNode[];
    createdAt: string;
}
