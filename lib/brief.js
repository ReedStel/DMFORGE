export const TONES = ["warm", "direct", "confident", "curious"];

const LIMITS = {
  offer: 240,
  audience: 240,
};

function cleanField(value, name) {
  if (typeof value !== "string") {
    return { ok: false, error: "Please provide " + name + "." };
  }

  const normalized = value.replace(/\s+/g, " ").trim();
  if (!normalized) {
    return { ok: false, error: "Please provide " + name + "." };
  }

  if (normalized.length > LIMITS[name]) {
    return {
      ok: false,
      error: name[0].toUpperCase() + name.slice(1) + " must be " + LIMITS[name] + " characters or fewer.",
    };
  }

  return { ok: true, value: normalized };
}

export function validateBrief(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { ok: false, error: "The request body must be a JSON object." };
  }

  const offer = cleanField(input.offer, "offer");
  if (!offer.ok) return offer;

  const audience = cleanField(input.audience, "audience");
  if (!audience.ok) return audience;

  if (typeof input.tone !== "string" || !TONES.includes(input.tone)) {
    return { ok: false, error: "Choose one of the available tones." };
  }

  return {
    ok: true,
    value: {
      offer: offer.value,
      audience: audience.value,
      tone: input.tone,
    },
  };
}
