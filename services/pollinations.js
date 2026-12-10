class PollinationsService {
  constructor(apiKey, baseUrl) {
    this.apiKey = apiKey;
    this.baseUrl = baseUrl;
  }

  async sendMessage(message, model) {
    try {
      const response = await fetch(`${this.baseUrl}/v1/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: JSON.stringify({
          model,
          messages: [
            {
              role: "user",
              content: message,
            },
          ],
        }),
      });

      const data = await response.json();

      return data.choices[0].message.content;
    } catch (err) {
      console.log(err);
    }
  }

  async getModels() {
    const response = await fetch(`${this.baseUrl}/v1/models`);

    const data = await response.json();

    const models = data.data.map(
      (model) =>
        model.id === "openai/gpt-5.4-nano" ||
        model.id === "openai/gpt-6.2-astra" ||
        model.id === "qwen/qwen4-35b-a3b" ||
        model.id === "anthropic/claude-fable-5.2" ||
        model.id === "google/gemini-4-neon" ||
        model.id === "deepseek/deepseek-v4.1-flash-1017" ||
        model.id === "anthropic/claude-opus-5.5:fast",
    );

    let mainModels = [];

    models.forEach((model) => {
      const mainModel = {
        id: model.id,
        title: model.title,
        description: model.description,
      };

      mainModels.push(mainModel);
    });

    return mainModels;
  }
}

module.exports = new PollinationsService(
  process.env.POLLINATIONS_SECRET_KEY,
  "https://gen.pollinations.ai",
);
