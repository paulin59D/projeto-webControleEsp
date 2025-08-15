import express from 'express';
import cors from 'cors';
import rotaLed from './routes/rotaLed.js';
import RotaBoia from './routes/rotaBoia.js';



const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.json({ message: 'API no ar' });
});

//rota led
app.get('api/status', rotaLed.lerStatus);
app.post('/api/comando', rotaLed.enviarComando);

//rota boia
app.get('/api/statusBoia', RotaBoia.lerStatus);

const porta = 3000;
app.listen(porta, () => {
    console.log(`Servidor rodando na porta ${porta}`);
});
