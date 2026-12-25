import { createServer, type Server } from "node:http";
import { createSign, generateKeyPairSync } from "node:crypto";

// The stand-in OpenID Connect provider on :9181 (see tests/acceptance/README.md): discovery
// document, keys, and signed tokens with audience `acceptance` and the roles in `roles`.
const ISSUER = "http://localhost:9181";
const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
const b64 = (v: string | Buffer) => Buffer.from(v).toString("base64url");

export function token(...roles: string[]): string {
  const head = b64(JSON.stringify({ alg: "RS256", typ: "JWT", kid: "acc-key" }));
  const now = Math.floor(Date.now() / 1000);
  const body = b64(
    JSON.stringify({
      iss: ISSUER,
      aud: "acceptance",
      sub: "acc-user",
      iat: now,
      exp: now + 3600,
      roles,
    }),
  );
  const sig = createSign("RSA-SHA256").update(`${head}.${body}`).sign(privateKey);
  return `${head}.${body}.${b64(sig)}`;
}

export function startIdp(): Promise<Server> {
  const jwk = { ...publicKey.export({ format: "jwk" }), kid: "acc-key", use: "sig", alg: "RS256" };
  const server = createServer((req, res) => {
    res.setHeader("content-type", "application/json");
    if (req.url?.startsWith("/.well-known/openid-configuration"))
      res.end(
        JSON.stringify({
          issuer: ISSUER,
          jwks_uri: `${ISSUER}/jwks`,
          authorization_endpoint: `${ISSUER}/authorize`,
          token_endpoint: `${ISSUER}/token`,
          response_types_supported: ["code"],
          subject_types_supported: ["public"],
          id_token_signing_alg_values_supported: ["RS256"],
        }),
      );
    else if (req.url?.startsWith("/jwks")) res.end(JSON.stringify({ keys: [jwk] }));
    else {
      res.statusCode = 404;
      res.end("{}");
    }
  });
  return new Promise((resolve) => server.listen(9181, () => resolve(server)));
}
