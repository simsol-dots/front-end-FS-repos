import { DatabaseSync } from "node:sqlite";
import { betterAuth } from "better-auth";

const googleIsConfigured = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
);
const githubIsConfigured = Boolean(
  process.env.GITHUB_CLIENT_ID && process.env.GITHUB_CLIENT_SECRET,
);
const isProduction = process.env.NODE_ENV === "production";

export const auth = betterAuth({
  database: new DatabaseSync("auth.sqlite"),
  emailAndPassword: {
    enabled: true,
  },
  baseURL:
    process.env.BETTER_AUTH_URL ??
    (isProduction ? undefined : "http://localhost:3000"),
  secret:
    process.env.BETTER_AUTH_SECRET ??
    (isProduction
      ? undefined
      : "local-development-only-secret-change-before-deploying"),
  socialProviders: {
    ...(googleIsConfigured
      ? {
          google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
          },
        }
      : {}),
    ...(githubIsConfigured
      ? {
          github: {
            clientId: process.env.GITHUB_CLIENT_ID!,
            clientSecret: process.env.GITHUB_CLIENT_SECRET!,
          },
        }
      : {}),
  },
});
