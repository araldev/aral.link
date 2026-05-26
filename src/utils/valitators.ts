import z from "zod";

export const urlSchema = z.url()

// quiero que además no pueda usar palabras reservadas como "admin", "login", "signup", "user", "users", "api", "health", "status", "dashboard", "settings", "profile", "account", "support", "help", "contact", "about", "terms", "privacy" y "security"
export const reservedWords = [
  "admin",
  "login",
  "signup",
  "user",
  "users",
  "api",
  "health",
  "status",
  "dashboard",
  "settings",
  "profile",
  "account",
  "support",
  "help",
  "contact",
  "about",
  "terms",
  "privacy",
  "security"
]

export const urlCustomCodeSchema = z.string().regex(/^[a-zA-Z0-9_-]+$/, 'Custom code can only contain letters, numbers, underscores, and hyphens').min(3).max(20).refine(code => !reservedWords.includes(code.toLowerCase()), {
  message: 'Custom code cannot be a reserved word'
})