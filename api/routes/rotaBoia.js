import { onMessage, STATUS_BOIA } from "../services/mqttClient";

let statusBoia = "";

onMessage(STATUS_BOIA, (message) => {
    statusBoia = message;
});

class RotaBoia {
    static lerStatus(req, res) {
        try {
            res.status(200).json({ statusBoia });
        } catch (error) {
            res.status(500).json({ message: 'Erro interno ao ler status da boia' });
        }
    }
}

export default RotaBoia;