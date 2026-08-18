/**
 * Storage Service
 * 
 * Gerencia persistência de dados locais do aplicativo.
 */

export interface StorageService {
  setToken(token: string): Promise<void>;
  getToken(): Promise<string | null>;
  removeToken(): Promise<void>;
  
  setUser(user: any): Promise<void>;
  getUser(): Promise<any | null>;
  removeUser(): Promise<void>;
  
  setItem(key: string, value: any): Promise<void>;
  getItem<T = any>(key: string): Promise<T | null>;
  removeItem(key: string): Promise<void>;
  
  clear(): Promise<void>;
}

class StorageServiceImpl implements StorageService {
  async setToken(token: string): Promise<void> {
    console.log('[Storage] setToken');
  }

  async getToken(): Promise<string | null> {
    return null;
  }

  async removeToken(): Promise<void> {
    // Implementar
  }

  async setUser(user: any): Promise<void> {
    // Implementar
  }

  async getUser(): Promise<any | null> {
    return null;
  }

  async removeUser(): Promise<void> {
    // Implementar
  }

  async setItem(key: string, value: any): Promise<void> {
    // Implementar
  }

  async getItem<T = any>(key: string): Promise<T | null> {
    return null;
  }

  async removeItem(key: string): Promise<void> {
    // Implementar
  }

  async clear(): Promise<void> {
    // Implementar
  }
}

export const storage = new StorageServiceImpl();

export default storage;
