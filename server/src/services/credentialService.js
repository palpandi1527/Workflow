import { encryptSecret } from "../utils/encryption.js";

export function encryptCredentialPair({ accessToken, refreshToken }) {
  return {
    encryptedAccessToken: accessToken ? encryptSecret(accessToken) : undefined,
    encryptedRefreshToken: refreshToken ? encryptSecret(refreshToken) : undefined
  };
}
