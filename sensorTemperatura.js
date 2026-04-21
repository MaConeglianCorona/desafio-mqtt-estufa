import mqtt from "mqtt";

const brokerUrl = "mqtt://localhost:1883";
const topicoDados = "estufa/temp/ambiente";
const topicoStatus = "estufa/status/temperatura";

const client = mqtt.connect(brokerUrl, {
  clientId: "sensor-temperatura",
  will: {
    topic: topicoStatus,
    payload: JSON.stringify({
      sensor: "temperatura",
      status: "offline",
      timestamp: new Date().toISOString()
    }),
    qos: 1,
    retain: true
  }
});

let contador = 0;

client.on("connect", () => {
  console.log("Sensor de temperatura conectado ao broker.");

  client.publish(
    topicoStatus,
    JSON.stringify({
      sensor: "temperatura",
      status: "online",
      timestamp: new Date().toISOString()
    }),
    { qos: 1, retain: true }
  );

  setInterval(() => {
    const temperatura = (20 + Math.random() * 10).toFixed(1);

    const mensagem = JSON.stringify({
      sensor: "temperatura",
      valor: Number(temperatura),
      unidade: "C",
      sequencia: contador,
      qos: 0,
      timestamp: new Date().toISOString()
    });

    client.publish(topicoDados, mensagem, { qos: 0, retain: true }, (erro) => {
      if (erro) {
        console.error("Erro ao publicar temperatura:", erro.message);
      } else {
        console.log(`Temperatura enviada: ${mensagem}`);
      }
    });

    contador++;
  }, 5000);
});

client.on("error", (erro) => {
  console.error("Erro na conexão MQTT:", erro.message);
});