// Arquivo de apoio para o cliente HTTP.
export type ApiClient = {
  baseURL: string;
  get: (path: string) => Promise<unknown>;
  post: (path: string, payload: unknown) => Promise<unknown>;
};
