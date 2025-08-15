import mqtt from "mqtt";

// Configurações do broker
const MQTT_BROKER_HOST = '9d19cc700cc44018b16cc529b323fc9d.s1.eu.hivemq.cloud';
const MQTT_BROKER_PORT = 8883;
const MQTT_USERNAME = 'ricardodias';
const MQTT_PASSWORD = 'TesteSenai1';

// Tópicos MQTT
const TOPICO_STATUS = 'aulaLed/28/status';
const TOPICO_COMANDO_LED = 'aulaLed/28/estadoLed';
const STATUS_BOIA = 'projeto/28/statusBoia';

let mqttClient;
let subscriptions = {};

// Opções de conexão
const mqttOptions = {
    port: MQTT_BROKER_PORT,
    username: MQTT_USERNAME,
    password: MQTT_PASSWORD,
    protocol: 'mqtts',
    reconnectPeriod: 1000,
};

// Conectar ao MQTT
function conectarMqtt() {
    console.log('Tentando conectar ao broker MQTT...');
    mqttClient = mqtt.connect(`mqtts://${MQTT_BROKER_HOST}`, mqttOptions);

    mqttClient.on('connect', () => {
        console.log('Conectado com sucesso!');

        mqttClient.subscribe([TOPICO_STATUS, TOPICO_COMANDO_LED], (err) => {
            if (!err) {
                console.log(`Inscrito nos tópicos: ${TOPICO_STATUS}, ${TOPICO_COMANDO_LED}`);
            } else {
                console.error('Erro ao se inscrever nos tópicos:', err);
            }
        });
        mqttClient.subscribe(STATUS_BOIA, (err) => {
            if (!err) {
                console.log(`Inscrito no tópico: ${STATUS_BOIA}`);
            } else {
                console.error('Erro ao se inscrever no tópico:', err);
        }
            
        })
    });

    mqttClient.on('message', (topic, message) => {
        if (subscriptions[topic]) {
            subscriptions[topic](message.toString());
        }
    });

    mqttClient.on('error', (error) => {
        console.error('Erro ao se conectar ao broker MQTT:', error);
    });

    mqttClient.on('close', () => {
        console.log('Conexão ao broker MQTT fechada.');
    });
}

// Registrar callback para um tópico
function onMessage(topic, callback) {
    subscriptions[topic] = callback;
}

// Publicar mensagem
function publicar(topic, message) {
    if (mqttClient && mqttClient.connected) {
        mqttClient.publish(topic, message, { retain: true });
        console.log(`Mensagem publicada no tópico ${topic}: ${message}`);
    } else {
        console.error('MQTT client não está conectado. Não foi possível publicar a mensagem.');
    }
}

// Conectar automaticamente ao iniciar
conectarMqtt();

export { onMessage, publicar, TOPICO_STATUS, TOPICO_COMANDO_LED };
