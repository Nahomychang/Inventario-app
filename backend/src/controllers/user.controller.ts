import { Request, Response } from "express";
import { AppDataSource } from "../data-source";
import { User } from "../entities/User";

const userRepository = AppDataSource.getRepository(User);

export class UserController {
    // Listar todos los usuarios
    static async getAll(req: Request, res: Response): Promise<void> {
        try {
            const users = await userRepository.find();
            res.json(users);
        } catch (error) {
            res.status(500).json({ message: "Error al obtener los usuarios", error });
        }
    }

    // Obtener usuario por ID
    static async getById(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const user = await userRepository.findOneBy({ id });

            if (!user) {
                res.status(404).json({ message: "Usuario no encontrado" });
                return;
            }

            res.json(user);
        } catch (error) {
            res.status(500).json({ message: "Error al obtener el usuario", error });
        }
    }

    // Crear un usuario
    static async create(req: Request, res: Response): Promise<void> {
        try {
            const { nombre, email, password, estado } = req.body;

            const newUser = userRepository.create({
                nombre,
                email,
                password, // Recuerda aplicar hash a la contraseña en un entorno real
                estado,
            });

            const savedUser = await userRepository.save(newUser);
            res.status(201).json(savedUser);
        } catch (error) {
            res.status(500).json({ message: "Error al crear el usuario", error });
        }
    }

    // Eliminar un usuario
    static async delete(req: Request, res: Response): Promise<void> {
        try {
            const { id } = req.params;
            const user = await userRepository.findOneBy({ id });

            if (!user) {
                res.status(404).json({ message: "Usuario no encontrado" });
                return;
            }

            await userRepository.remove(user);
            res.json({ message: "Usuario eliminado exitosamente" });
        } catch (error) {
            res.status(500).json({ message: "Error al eliminar el usuario", error });
        }
    }
}