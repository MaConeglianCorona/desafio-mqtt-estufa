import mqtt from "mqtt";

const brokerUrl = "mqtt://localhost:1883";

const client = mqtt.connect(brokerUrl, {
  clientId: "monitor-estufa",
});

const topicos = [
  "estufa/temp/ambiente",
  "estufa/agua/nivel",
  "estufa/alerta/incendio",
  "estufa/status/temperatura",
  "estufa/status/agua",
  "estufa/status/incendio",
];

client.on("connect", () => {
  console.log("Monitor conectado ao broker MQTT.");

  topicos.forEach((topico) => {
    client.subscribe(topico, (erro) => {
      if (erro) {
        console.error(`Erro ao se inscrever no tópico ${topico}:`, erro.message);
      } else {
        console.log(`Inscrito no tópico: ${topico}`);
      }
    });
  });
});

client.on("message", (topico, mensagem, packet) => {
  const origem = packet.retain ? "RETAIN" : "TEMPO_REAL";
  console.log(`[${origem}] Tópico: ${topico} | Conteúdo: ${mensagem.toString()}`);
});

client.on("error", (erro) => {
  console.error("Erro na conexão MQTT:", erro.message);
});