import React, { useEffect, useState } from 'react';
import { api } from '../api/client';
import type { CalculationNode } from '../types';
import { Node } from '../components/calculation/Node';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import '../App.css';

export const Dashboard: React.FC = () => {
    const [trees, setTrees] = useState<CalculationNode[]>([]);
    const { user, isAuthenticated, logout } = useAuth();
    const [newNumber, setNewNumber] = useState('');
    const [refresh, setRefresh] = useState(0);

    const fetchTrees = async () => {
        try {
            const res = await api.get('/calculations');
            setTrees(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchTrees();
    }, [refresh]);

    const handleCreateRoot = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newNumber) return;
        try {
            await api.post('/calculations', { value: Number(newNumber) });
            setNewNumber('');
            setRefresh(prev => prev + 1);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="container">
            <header className="header">
                <h1>Numerical Discussion</h1>
                <div className="nav-links">
                    {isAuthenticated ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <span>Welcome, <strong>{user?.username}</strong></span>
                            <button onClick={logout}>Logout</button>
                        </div>
                    ) : (
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <Link to="/login"><button>Login</button></Link>
                            <Link to="/register"><button style={{ background: 'transparent', color: 'var(--primary)', border: '1px solid var(--primary)' }}>Register</button></Link>
                        </div>
                    )}
                </div>
            </header>

            {isAuthenticated && (
                <div className="create-calculation">
                    <h3>Start a new Calculation</h3>
                    <form onSubmit={handleCreateRoot} style={{ display: 'flex', gap: '1rem', flexGrow: 1 }}>
                        <input
                            type="number"
                            value={newNumber}
                            onChange={e => setNewNumber(e.target.value)}
                            placeholder="Enter a starting number..."
                            style={{ flexGrow: 1 }}
                            required
                        />
                        <button type="submit">Post Number</button>
                    </form>
                </div>
            )}

            <div className="trees">
                <h2 style={{ marginBottom: '1.5rem' }}>Active Calculations</h2>
                {trees.length === 0 ? <p style={{ color: 'var(--text-secondary)', fontStyle: 'italic' }}>No calculations started yet.</p> : (
                    trees.map(tree => (
                        <div key={tree.id} className="card" style={{ marginBottom: '2rem' }}>
                            <Node node={tree} onUpdate={() => setRefresh(prev => prev + 1)} />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};
