import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import mongoose from 'mongoose';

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

app.listen(port, function(){
    connectDB();
    console.log(`Api corriendo en http://localhost:${port}`);
});

app.get('/', (req, res) => {
    console.log("mi primer endpoint");
    res.status(200).send("Hola mundo, La API está funcionando correctamente");
});