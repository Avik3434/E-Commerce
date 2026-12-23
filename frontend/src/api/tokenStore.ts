let accessToken: string | null = null;
let onExpired: (() => void) | null = null;

export const getToken = () => accessToken;
export const setToken = (token: string | null) => {accessToken = token};
export const clearToken = () => accessToken = null;
export const setOnExpired = (fn: (() => void) | null) => { onExpired = fn; };
export const expireSession = () => { clearToken(); onExpired?.(); };
