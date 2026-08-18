import OpenAI from "openai";
import { validateBrief } from "../../../lib/brief.js";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 4096;

function failure(message, status) {
  return Response.json({ error: message }, { status });
}

export async function POST(request) {
  const declaredLength = Number(request.headers.get("content-length") || "0");
  if (declaredLength > MAX_BODY_BYTES) {
    return failure("The request is too large.", 413);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return failure("Send a valid JSON request.", 400);
  }

  const brief = validateBrief(body);
  if (!brief.ok) {
    return failure(brief.error, 400);
  }

  if (!process.env.OPENAI_API_KEY) {
    return failure("Generation is not configured on this deployment.", 503);
  }

  const client = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
    maxRetries: 1,
    timeout: 20000,
  });

  const input = [
    "Write one cold outreach direct message using this brief.",
    "Offer: " + brief.value.offer,
    "Audience: " + brief.value.audience,
    "Tone: " + brief.value.tone,
    "Return only the message.",
  ].join("\n");

  try {
    const response = await client.responses.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      instructions:
        "Write a specific, respectful first-contact message under 300 characters. Avoid hype, fake familiarity, invented results, pressure tactics, and unverifiable claims. Include a low-pressure next step.",
      input,
      max_output_tokens: 140,
    });

    const dm = response.output_text?.trim();
    if (!dm) {
      return failure("The model returned an empty draft. Please try again.", 502);
    }

    return Response.json({ dm });
  } catch (error) {
    console.error("DMForge generation failed", {
      name: error?.name,
      status: error?.status,
      requestId: error?.request_id,
    });
    return failure("The draft could not be generated right now. Please try again.", 502);
  }
}
