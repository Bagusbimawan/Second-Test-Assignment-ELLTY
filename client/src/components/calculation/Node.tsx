import React, { useState } from 'react';
import type { CalculationNode, OperationType } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../api/client';
import '../../App.css';

interface NodeProps {
    node: CalculationNode;
    onUpdate: () => void;
}

export const Node: React.FC<NodeProps> = ({ node, onUpdate }) => {
    const { isAuthenticated } = useAuth();
    const [showReply, setShowReply] = useState(false);
    const [operator, setOperator] = useState<OperationType>('+');
    const [operand, setOperand] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            if (!operand) return;
            await api.post(`/calculations/${node.id}/operation`, {
                operator,
                operand: Number(operand),
            });
            setShowReply(false);
            setOperand('');
            onUpdate();
        } catch (err: any) {
            setError(err.response?.data?.error || 'Failed to add operation');
        }
    };

    const isRoot = node.type === 'ROOT';

    return (
        <div className={isRoot ? '' : 'tree-node'}>
            <div className="tree-node-content">
                <div className="node-value">
                    {isRoot ? node.value : `${node.operator} ${node.operand} = ${node.value}`}
                </div>
                <div className="node-meta">
                    by <span style={{ fontWeight: 500 }}>{node.authorName}</span>
                </div>

                {isAuthenticated && (
                    <div className="node-actions">
                        <button
                            onClick={() => setShowReply(!showReply)}
                            style={{
                                padding: '0.3rem 0.6rem',
                                fontSize: '0.8rem',
                                background: showReply ? '#eee' : 'transparent',
                                color: showReply ? '#333' : 'var(--primary)',
                                border: '1px solid ' + (showReply ? '#ddd' : 'transparent')
                            }}
                        >
                            {showReply ? 'Cancel' : 'Reply'}
                        </button>
                    </div>
                )}
            </div>

            {showReply && (
                <div className="reply-form" style={{ marginLeft: isRoot ? 0 : '2rem' }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', width: '100%' }}>
                        {error && <div style={{ color: 'red', fontSize: '0.8rem' }}>{error}</div>}
                        <select
                            value={operator}
                            onChange={e => setOperator(e.target.value as OperationType)}
                            style={{ padding: '0.5rem', borderRadius: '4px', border: '1px solid #ddd' }}
                        >
                            <option value="+">+</option>
                            <option value="-">-</option>
                            <option value="*">*</option>
                            <option value="/">/</option>
                        </select>
                        <input
                            type="number"
                            value={operand}
                            onChange={e => setOperand(e.target.value)}
                            placeholder="Number"
                            style={{ width: '100px', padding: '0.5rem' }}
                            required
                        />
                        <button type="submit" style={{ padding: '0.5rem 1rem' }}>Calculate</button>
                    </form>
                </div>
            )}

            {node.children && node.children.length > 0 && (
                <div className="children">
                    {node.children.map(child => (
                        <Node key={child.id} node={child} onUpdate={onUpdate} />
                    ))}
                </div>
            )}
        </div>
    );
};
