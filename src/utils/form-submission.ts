type SubmissionPayload = Record<string, string | number | boolean | string[]>;

const FORMSUBMIT_ENDPOINT = "https://formsubmit.co/ajax";

export async function sendFormToEmail({
  recipient,
  subject,
  payload,
}: {
  recipient: string;
  subject: string;
  payload: SubmissionPayload;
}) {
  const body = new FormData();

  body.append("_subject", subject);
  body.append("_template", "table");
  body.append("_captcha", "false");

  Object.entries(payload).forEach(([key, value]) => {
    body.append(key, Array.isArray(value) ? value.join(", ") : String(value));
  });

  const response = await fetch(`${FORMSUBMIT_ENDPOINT}/${recipient}`, {
    method: "POST",
    headers: {
      Accept: "application/json",
    },
    body,
  });

  if (!response.ok) {
    throw new Error("Your message could not be sent right now. Please try again.");
  }
}
