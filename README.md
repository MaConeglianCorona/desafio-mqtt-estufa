# Desafio MQTT - Estufa
## Last Will and Testament (LWT) e Retain Flag

## Objetivo

Este projeto tem como objetivo demonstrar, na prática, o funcionamento de dois recursos importantes do protocolo MQTT:

- **Last Will and Testament (LWT)**
- **Retain Flag**

Além da demonstração prática, o projeto também apresenta:

- quando usar cada um;
- os impactos desses recursos em um sistema IoT real.

---

## Contexto do projeto

O sistema simula uma **estufa agrícola monitorada por sensores**, com os seguintes componentes:

- **Sensor de temperatura**
- **Sensor de nível de água**
- **Sensor de incêndio**
- **Monitor MQTT**, responsável por assinar os tópicos e exibir as mensagens recebidas

Cada sensor publica informações em tópicos específicos, enquanto o monitor acompanha o estado geral do sistema.

---

## Estrutura do projeto

- `temperatura.js` → publica dados de temperatura
- `agua.js` → publica dados de nível de água
- `incendio.js` → publica alertas de incêndio
- `monitor.js` → monitora os tópicos e exibe as mensagens recebidas
- `README.md` → documentação do trabalho

---

## O que é Last Will and Testament (LWT)

O **Last Will and Testament (LWT)** é uma mensagem configurada no momento da conexão de um cliente MQTT com o broker.

Se esse cliente se desconectar de forma inesperada, o broker publica automaticamente a mensagem definida no LWT em um tópico específico.

### Como o LWT foi aplicado neste projeto

Cada sensor possui um tópico de status:

- `estufa/status/temperatura`
- `estufa/status/agua`
- `estufa/status/incendio`

Quando o sensor conecta normalmente, ele publica a mensagem:

- `online`

Se o sensor cair inesperadamente, o broker publica automaticamente:

- `offline`

Dessa forma, o sistema consegue detectar que o sensor ficou indisponível, mesmo que ele não consiga avisar por conta própria.

---

## Quando usar LWT

O LWT deve ser usado quando é importante saber se um dispositivo ficou offline de forma inesperada.

### Exemplos de uso real
- sensores alimentados por bateria;
- dispositivos em locais remotos;
- equipamentos sujeitos a falhas de energia;
- sistemas industriais;
- monitoramento agrícola;
- sistemas de segurança;
- monitoramento de equipamentos críticos.

---

## Impactos do LWT em sistemas IoT reais

O uso de LWT gera benefícios importantes:

- melhora a confiabilidade do monitoramento;
- permite detectar falhas rapidamente;
- ajuda a identificar dispositivos offline em tempo real;
- facilita a criação de alertas automáticos;
- reduz a dependência de verificação manual.

### Impacto prático
Sem LWT, o sistema pode continuar considerando um dispositivo como ativo mesmo depois de ele ter falhado.  
Com LWT, o broker atualiza automaticamente o estado do dispositivo para `offline`.

---

## O que é Retain Flag

A **Retain Flag** faz com que o broker armazene a última mensagem publicada em um tópico.

Quando um novo subscriber se conecta e se inscreve nesse tópico, ele recebe imediatamente a última mensagem retida, sem precisar esperar uma nova publicação.

---

## Como a Retain Flag foi aplicada neste projeto

O retain foi usado em tópicos que representam **estado atual** do sistema, como:

- status dos sensores;
- última temperatura medida;
- último nível de água medido.

Isso permite que, ao iniciar o monitor depois dos sensores, ele já receba imediatamente as últimas informações disponíveis.

### Exemplo prático
Se o monitor for iniciado depois de alguns segundos, ele ainda assim recebe:

- o último status de cada sensor;
- a última leitura de temperatura;
- a última leitura de nível de água.

---

## Quando usar Retain Flag

A Retain Flag deve ser usada quando o tópico representa uma informação de **estado atual**.

### Exemplos de uso real
- status online/offline de um dispositivo;
- última temperatura medida;
- nível atual de um reservatório;
- estado atual de uma bomba;
- posição atual de uma válvula;
- estado ligado/desligado de um ventilador.

---

## Quando não usar Retain Flag

O retain **não é indicado** para eventos pontuais que podem ficar desatualizados rapidamente.

### Exemplo neste projeto
No caso do **alerta de incêndio**, o ideal é **não usar retain**, porque um novo monitor poderia interpretar uma mensagem antiga como se o incêndio ainda estivesse acontecendo naquele momento.

---

## Impactos da Retain Flag em sistemas IoT reais

O uso correto do retain traz vantagens como:

- entrega imediata do último estado conhecido;
- melhor contexto para novos subscribers;
- redução do tempo de espera por uma nova leitura;
- melhor visibilidade do sistema logo após a conexão.

### Risco do uso incorreto
Se o retain for usado em tópicos inadequados, o sistema pode exibir informações antigas como se fossem atuais.

---

## Tópicos utilizados no projeto

### Tópicos de dados
- `estufa/temp/ambiente`
- `estufa/agua/nivel`
- `estufa/alerta/incendio`

### Tópicos de status
- `estufa/status/temperatura`
- `estufa/status/agua`
- `estufa/status/incendio`

---

## QoS utilizados no projeto

O projeto utiliza diferentes níveis de QoS conforme a criticidade dos dados:

- **Temperatura** → QoS 0
- **Nível de água** → QoS 1
- **Incêndio** → QoS 2

### Justificativa
- temperatura é uma leitura frequente e menos crítica;
- nível de água exige mais garantia de entrega;
- incêndio representa um evento crítico.

---

## Como executar o projeto

Com um broker MQTT ativo, execute os arquivos em terminais separados.

### Iniciar o monitor
```bash
npm run monitor
