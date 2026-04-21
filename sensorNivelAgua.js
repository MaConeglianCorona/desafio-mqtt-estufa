import mqtt from "mqtt";

const brokerUrl = "mqtt://localhost:1883";
const topicoDados = "estufa/agua/nivel";
const topicoStatus = "estufa/status/agua";

const client = mqtt.connect(brokerUrl, {
  clientId: "sensor-nivel-agua",
  will: {
    topic: topicoStatus,
    payload: JSON.stringify({
      sensor: "nivel_agua",
      status: "offline",
      timestamp: new Date().toISOString()
    }),
    qos: 1,
    retain: true
  }
});

let contador = 0;

client.on("connect", () => {
  console.log("Sensor de nível de água conectado ao broker.");

  client.publish(
    topicoStatus,
    JSON.stringify({
      sensor: "nivel_agua",
      status: "online",
      timestamp: new Date().toISOString()
    }),
    { qos: 1, retain: true }
  );

  setInterval(() => {
    const nivel = (40 + Math.random() * 60).toFixed(1);

    const mensagem = JSON.stringify({
      sensor: "nivel_agua",
      valor: Number(nivel),
      unidade: "%",
      sequencia: contador,
      qos: 1,
      timestamp: new Date().toISOString()
    });

    client.publish(topicoDados, mensagem, { qos: 1, retain: true }, (erro) => {
      if (erro) {
        console.error("Erro ao publicar nível de água:", erro.message);
      } else {
        console.log(`Nível de água enviado: ${mensagem}`);
      }
    });

    contador++;
  }, 30000);
});

client.on("error", (erro) => {
  console.error("Erro na conexão MQTT:", erro.message);
});