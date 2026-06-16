import { InferenceClient } from "@huggingface/inference";

const client = new InferenceClient(
  process.env.HUGGINGFACE_API_KEY
);

export async function POST(req: Request) {
  try {
    const { query } = await req.json();

    console.log("QUERY:", query);

    const response = await client.chatCompletion({
      model: "meta-llama/Llama-3.1-8B-Instruct",
      messages: [
        {
          role: "system",
          content: `
You are NayePankh Foundation's AI Career Advisor.

Format your answer in Markdown.

Use headings, bullet points, and bold text.

Provide:

## Recommended Career Path

## Skills to Learn

## Career Roadmap

## Future Opportunities

Keep answers practical and beginner-friendly.
          `,
        },
        {
          role: "user",
          content: query,
        },
      ],
      max_tokens: 500,
    });

    return Response.json({
      answer: response.choices[0].message.content,
    });

  } catch (error: any) {
  console.error(
    "FULL ERROR:",
    JSON.stringify(error, null, 2)
  );

  return Response.json(
    { answer: "Error occurred" },
    { status: 500 }
  );
}
}
