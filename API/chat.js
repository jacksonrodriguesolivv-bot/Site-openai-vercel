export default async function (requisicao, resposta) {

  if (requisicao.method !== "POST") {
    return resposta.status(405).json({ erro: "Método não permitido" });
  }

  const { message } = requisicao.body;

  const retorno = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
    },
    body: JSON.stringify({
      model: "gpt-4.1-mini",
      input: message
    })
  });

  const dados = await retorno.json();

  resposta.status(200).json({
    reply: dados.output[0].content[0].text
  });
    }
