
export const sanitizeString = (input: string): string => {
  return input
    .trim()
    .replace(/[<>]/g, "") // Remove potential HTML tags
    .substring(0, 1000); // Limit length
};

export const sanitizeMessage = (content: string): string => {
  return sanitizeString(content)
    .replace(/javascript:/gi, "") // Remove javascript: protocols
    .replace(/data:/gi, ""); // Remove data: protocols
};
