export const priorities = ["Low", "Medium", "High"];
export const statuses = ["Pending", "In Progress", "Completed"];

const allowedFields = new Set(["title", "description", "subject", "priority", "status", "dueDate"]);

function isValidCalendarDate(value) {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!dateOnly) return false;

  const [, year, month, day] = dateOnly.map(Number);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day;
}

function isValidDueDate(value) {
  if (value === null || value === "") return true;
  if (typeof value !== "string") return false;

  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) return isValidCalendarDate(value);

  const dateTime = /^(\d{4}-\d{2}-\d{2})T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/.exec(value);
  return Boolean(dateTime && isValidCalendarDate(dateTime[1]) && !Number.isNaN(Date.parse(value)));
}

export function validateTask(body, partial = false) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return ["Request body must be a JSON object."];
  }

  const errors = [];
  const fields = Object.keys(body);
  const unknownFields = fields.filter((field) => !allowedFields.has(field));
  if (unknownFields.length) errors.push(`Unsupported field: ${unknownFields[0]}.`);
  if (partial && fields.length === 0) errors.push("At least one task field must be provided.");

  if (!partial || body.title !== undefined) {
    if (typeof body.title !== "string" || !body.title.trim()) errors.push("Title is required.");
    else if (body.title.trim().length > 100) errors.push("Title must be 100 characters or fewer.");
  }
  if (body.description !== undefined) {
    if (typeof body.description !== "string") errors.push("Description must be a string.");
    else if (body.description.length > 500) errors.push("Description must be 500 characters or fewer.");
  }
  if (body.subject !== undefined) {
    if (typeof body.subject !== "string") errors.push("Subject must be a string.");
    else if (body.subject.length > 60) errors.push("Subject must be 60 characters or fewer.");
  }
  if (body.priority !== undefined && !priorities.includes(body.priority)) errors.push("Priority must be Low, Medium or High.");
  if (body.status !== undefined && !statuses.includes(body.status)) errors.push("Status must be Pending, In Progress or Completed.");
  if (body.dueDate !== undefined && !isValidDueDate(body.dueDate)) errors.push("Due date must be a valid ISO date or date-time.");

  return errors;
}
