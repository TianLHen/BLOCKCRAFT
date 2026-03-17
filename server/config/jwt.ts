export const jwtConfig = {
  secret: process.env.JWT_SECRET || 'blockcraft-secret-key-change-in-production',
  expiresIn: '7d',
  refreshExpiresIn: '30d',
};
