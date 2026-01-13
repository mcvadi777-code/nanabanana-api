export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Nano-Banana API is running 🍌", { status: 200 });
    }

    try {
      const data = await request.json();

      if (!data.image) {
        return new Response(JSON.stringify({ error: "No image provided" }), {
          status: 400,
          headers: { "Content-Type": "application/json" }
        });
      }

      const hf = await fetch(
        "https://api-inference.huggingface.co/models/nitrosocke/nano-banana",
        {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.HF_TOKEN}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            inputs: {
              image: data.image,
              prompt: "nano banana style, cute, cartoon, high quality"
            }
          })
        }
      );

      const buffer = await hf.arrayBuffer();

      return new Response(buffer, {
        headers: {
          "Content-Type": "image/png"
        }
      });

    } catch (e) {
      return new Response(
        JSON.stringify({ error: e.message }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }
  }
};
