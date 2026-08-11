// Cliente HTTP centralizado.
export const api = {
  baseURL: 'http://localhost:3000',
  get: async (path: string) => {
    return { path };
  },
  post: async (path: string, payload: unknown) => {
    return { path, payload };
  },
};
