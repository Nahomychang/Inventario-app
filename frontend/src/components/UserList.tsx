import React, { useEffect, useState } from 'react';
import { getUsers, createUser, deleteUser } from '../api/userApi';
import { User } from '../types/user.types';

export const UserList: React.FC = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [nombre, setNombre] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {
        try {
            const data = await getUsers();
            setUsers(data);
        } catch (error) {
            console.error("Error al cargar usuarios", error);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await createUser({ nombre, email, password });
            setNombre('');
            setEmail('');
            setPassword('');
            loadUsers();
        } catch (error) {
            console.error("Error al crear usuario", error);
        }
    };

    const handleDelete = async (id: string) => {
        try {
            await deleteUser(id);
            loadUsers();
        } catch (error) {
            console.error("Error al eliminar usuario", error);
        }
    };

    return (
        <div className="p-6 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Gestión de Usuarios</h2>

            {/* Formulario de registro */}
            <form onSubmit={handleSubmit} className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <input
                    type="text"
                    placeholder="Nombre"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="email"
                    placeholder="Correo electrónico"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <input
                    type="password"
                    placeholder="Contraseña"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="border p-2 rounded"
                    required
                />
                <button type="submit" className="bg-blue-600 text-white p-2 rounded col-span-full">
                    Crear Usuario
                </button>
            </form>

            {/* Tabla de usuarios */}
            <table className="w-full border-collapse border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="border p-2">Nombre</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Estado</th>
                        <th className="border p-2">Acciones</th>
                    </tr>
                </thead>
                <tbody>0
                    
                    {users.map((user) => (
                        <tr key={user.id}>
                            <td className="border p-2">{user.nombre}</td>
                            <td className="border p-2">{user.email}</td>
                            <td className="border p-2">{user.estado}</td>
                            <td className="border p-2 text-center">
                                <button
                                    onClick={() => handleDelete(user.id)}
                                    className="bg-red-500 text-white px-3 py-1 rounded text-sm">
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};