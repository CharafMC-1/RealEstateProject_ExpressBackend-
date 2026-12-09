import { randomBytes, createHash } from 'node:crypto';

//to generate refresh token hash
export const generateRefreshToken = (): string => {
    return randomBytes(32).toString('hex');
};
// to generate the hash of hte refresh token
export const hashRefreshToken = (token: string): string => {
    return createHash('sha256').update(token).digest('hex');
};