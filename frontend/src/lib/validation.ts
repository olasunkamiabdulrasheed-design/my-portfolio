export interface InquiryFields {
  name: string;
  email: string;
  company: string;
  projectType: string;
  timeline: string;
  message: string;
  consent: boolean;
}

export type InquiryErrors = Partial<Record<keyof InquiryFields, string>>;

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiry(fields: InquiryFields): InquiryErrors {
  const errors: InquiryErrors = {};

  if (!fields.name.trim()) {
    errors.name = "Tell me who you are.";
  }

  if (!fields.email.trim()) {
    errors.email = "An email address is required.";
  } else if (!emailPattern.test(fields.email.trim())) {
    errors.email = "Enter a valid email address.";
  }

  if (!fields.projectType.trim()) {
    errors.projectType = "Choose a project type.";
  }

  if (!fields.message.trim()) {
    errors.message = "Add a short note about the work.";
  } else if (fields.message.trim().length < 20) {
    errors.message = "A little more detail helps — at least 20 characters.";
  }

  if (!fields.consent) {
    errors.consent = "Confirm that I can reply to this inquiry.";
  }

  return errors;
}

export function buildInquiryMailto(
  fields: InquiryFields,
  recipient: string,
  projectTitle?: string,
) {
  const subject = projectTitle
    ? `Project inquiry — ${projectTitle}`
    : `Project inquiry — ${fields.projectType}`;

  const body = [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    fields.company ? `Company: ${fields.company}` : null,
    `Project type: ${fields.projectType}`,
    fields.timeline ? `Timeline: ${fields.timeline}` : null,
    projectTitle ? `Reference project: ${projectTitle}` : null,
    "",
    fields.message,
    "",
    "Sent from the Eddie Mich portfolio inquiry form.",
  ]
    .filter((line): line is string => line !== null)
    .join("\n");

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
