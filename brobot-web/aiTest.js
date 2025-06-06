brobot-test.js
const fetch = require('node-fetch'); // make sure this is installed (see below)

const sendMessageToBroBot = async (userMessage) => {
  const response = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer YOUR_OPENAI_API_KEY_HERE`
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "You are BroBot, a warm, emotionally supportive friend." },
        { role: "user", content: userMessage }
      ]
    })
  });

  const data = await response.json();
  console.log("\n🧠 BroBot says:", data.choices[0].message.content, "\n");
};

sendMessageToBroBot("Hey BroBot, are you still connected?");



