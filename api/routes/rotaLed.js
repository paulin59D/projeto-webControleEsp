import {  publicar,onMessage,TOPICO_COMANDO_LED,TOPICO_STATUS } from "../services/mqttClient.js";

let ultimoStatus = 'Desconhecido';
let ultimoEstadoLed = 'Desconhecido';

onMessage(TOPICO_STATUS, (message) => {
    ultimoStatus = message;
    console.log(`mensagem recebida no tópico ${TOPICO_STATUS}: ${ultimoStatus}`);

});
onMessage(TOPICO_COMANDO_LED, (message) => {
    ultimoEstadoLed = message;
    console.log(`mensagem recebida no tópico ${TOPICO_COMANDO_LED}: ${ultimoEstadoLed}`);
});

class rotaLed {
    static lerStatus(req, res) {
        try{
            console.log(`Status: ${ultimoStatus}`);
            res.status(200).json({ status: ultimoStatus, estadoLed: ultimoEstadoLed });

        }catch (error) {
      console.error('Erro ao ler status:', error);
            res.status(500).json({message: 'Erro ao ler status' });
        }
}
static enviarComando(req, res) {
  const { comando } = req.body;
  try {
      publicar(TOPICO_COMANDO_LED, comando);
      const estadoLed = comando === 'ligar' ? '1' : '0';
      publicar(TOPICO_STATUS, estadoLed);
      res.status(200).json({ message: `Comando ${comando} enviado com sucesso!` });
  }catch (error) {
    res.status(500).json({ message: 'Erro ao enviar comando' });
     
  }    
}

}    
export default rotaLed;