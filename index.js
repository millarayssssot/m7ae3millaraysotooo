import express from 'express';
import { insertActor, updateActorBirthdate, deleteActorById } from './db.js';

const app = express();
const PORT = 3000;

app.use(express.json()); // Middleware para leer JSON

// 1. Endpoint para INSERTAR un actor
app.post('/actors', async (req, res) => {
    try {
        const { name, birthdate, nationality } = req.body; //

        if (!name || !birthdate || !nationality) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios.' });
        }

        const newActor = await insertActor(name, birthdate, nationality);
        res.status(201).json({
            message: 'Actor insertado con éxito',
            data: newActor
        });
    } catch (error) {
        console.error('Error en POST /actors:', error.message);
        res.status(500).json({ error: `Fallo en la Base de Datos: ${error.message}` });
    }
});

// 2. Endpoint para ACTUALIZAR birthdate
app.put('/actors/:id', async (req, res) => {
    try {
        const { id } = req.params; 
        const { birthdate } = req.body; 

        if (!birthdate) {
            return res.status(400).json({ error: 'El campo birthdate es obligatorio.' });
        }

        const updatedActor = await updateActorBirthdate(id, birthdate);

        if (!updatedActor) {
            return res.status(404).json({ error: `No se encontró actor con ID ${id}` });
        }

        res.status(200).json({
            message: 'Actor actualizado con éxito',
            data: updatedActor
        });
    } catch (error) {
        console.error('Error en PUT /actors:', error.message);
        res.status(500).json({ error: `Fallo en la Base de Datos: ${error.message}` });
    }
});

// 3. Endpoint para ELIMINAR un actor
app.delete('/actors/:id', async (req, res) => {
    try {
        const { id } = req.params; 
        const deletedActor = await deleteActorById(id);

        if (!deletedActor) {
            return res.status(404).json({ error: `No se encontró actor con ID ${id}` });
        }

        res.status(200).json({
            message: 'Actor eliminado con éxito',
            data: deletedActor
        });
    } catch (error) {
        console.error('Error en DELETE /actors:', error.message);
        res.status(500).json({ error: `Fallo en la Base de Datos: ${error.message}` });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor de Millaray corriendo en http://localhost:${PORT}`);
});