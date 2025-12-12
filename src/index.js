import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';

import { User } from './user.js';

const app = express();
dotenv.config();

const connectDB = () => {
    const {
        MONGO_USERNAME,
        MONGO_PASSWORD,
        MONGO_PORT,
        MONGO_DB,
        MONGO_HOSTNAME
    } = process.env;


    const url = `mongodb://${MONGO_USERNAME}:${MONGO_PASSWORD}@${MONGO_HOSTNAME}:${MONGO_PORT}/${MONGO_DB}?authSource=admin`;

    mongoose.connect(url).then(function(){
        console.log("Conectado a la base de datos, MongoDB is connected");
    }).catch(function(err){
            console.log('Error conectando a MongoDB:', err) // Mensaje de error
        })
}

const port = 3005;

app.use(cors({ origin: '*' })); //cors
app.use(express.json( { limit: '50mb' } ));
app.use(express.urlencoded({ extended: false}));

// metodo patch para actualizar un usuario por id
app.patch('/usuarios/:id', async (req, res) => {
    try {
        const { id } = req.params 
        const data = req.body 

        const updatedUser = await User.findByIdAndUpdate(id, data, { new: true })

        if (!updatedUser) {
             return res.status(404).send({
                success: false,
                message: "Usuario no encontrado",
                outcome: []
            })
        }

        res.status(200).send({
            success: true,
            message: "Usuario actualizado correctamente",
            outcome: [updatedUser]
        })
    } catch (err) {
        console.log("Error actualizando:", err)
        res.status(400).send({
            success: false,
            message: "Error al intentar actualizar el usuario",
            outcome: []
        })
    }
})

app.listen(port, function(){
    connectDB();
    console.log(`Api corriendo en http://localhost:${port}`);
});

app.get('/', (req, res) => {
    console.log("mi primer endpoint");
    res.status(200).send("Hola mundo, La API está funcionando correctamente");
});

app.post('/', async (req, res) => {
    try {
        var data = req.body
        // Creamos una instancia del modelo User con los datos recibidos
        var newUser = new User(data) 
        // Guardamos en la base de datos (es una operación asíncrona, por eso usamos await)
        await newUser.save() 
        
        res.status(200).send({
            success: true,
            message: "Se registró el usuario",
            outcome: []
        })
    } catch (err) {
        console.log(err)
        // Si falla (ej: falta un campo o el password es muy corto), devolvemos error
        res.status(400).send({
            success: false,
            message: "Error al intentar crear el usuario, por favor intente nuevamente",
            outcome: []
        })
    }
})

app.get('/usuarios', async (req, res) => {
    try {
        // Buscamos todos los usuarios en la base de datos
        var usuarios = await User.find().exec()
        
        res.status(200).send({
            success: true,
            message: "Se encontraron los usuarios exitosamente",
            outcome: [usuarios]
        })
    } catch (err) {
        res.status(400).send({
            success: false,
            message: "Error al intentar obtener los usuarios, por favor intente nuevamente",
            outcome: []
        })
    }
})