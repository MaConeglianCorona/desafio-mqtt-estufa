import mqtt from "mqtt";

const brokerUrl = "mqtt://localhost:1883";
const topicoAlerta = "estufa/alerta/incendio";
const topicoStatus = "estufa/status/incendio";

const client = mqtt.connect(brokerUrl, {
  clientId: "sensor-incendio",
  will: {
    topic: topicoStatus,
    payload: JSON.stringify({
      sensor: "incendio",
      status: "offline",
      timestamp: new Date().toISOString()
    }),
    qos: 1,
    retain: true
  }
});

let contador = 0;

client.on("connect", () => {
  console.log("Sensor de incêndio conectado ao broker.");
  console.log("Digite ENTER para simular um alerta de incêndio.");

  client.publish(
    topicoStatus,
    JSON.stringify({
      sensor: "incendio",
      status: "online",
      timestamp: new Date().toISOString()
    }),
    { qos: 1, retain: true }
  );
});

process.stdin.resume();
process.stdin.setEncoding("utf8");

process.stdin.on("data", () => {
  const mensagem = JSON.stringify({
    sensor: "incendio",
    alerta: "FUMACA_DETECTADA",
    nivel: "CRITICO",
    sequencia: contador,
    qos: 2,
    timestamp: new Date().toISOString()
  });

  client.publish(topicoAlerta, mensagem, { qos: 2, retain: false }, (erro) => {
    if (erro) {
      console.error("Erro ao publicar alerta de incêndio:", erro.message);
    } else {
      console.log(`Alerta de incêndio enviado: ${mensagem}`);
    }
  });

  contador++;
});

client.on("error", (erro) => {
  console.error("Erro na conexão MQTT:", erro.message);
});