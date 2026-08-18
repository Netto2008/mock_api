/**
 * Shared Types
 * 
 * Define tipos TypeScript compartilhados entre features.
 */

export interface User {
  id: number;
  email: string;
  funcionarioId: number;
  ativo: boolean;
  criadoEm: string;
}

export interface Funcionario {
  id: number;
  nome: string;
  matricula: string;
  cargo: string;
  setor: string;
}

export interface Perfil {
  id: number;
  nome: string;
  descricao: string;
}

export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

export type RequestStatus = 'idle' | 'loading' | 'success' | 'error';
export type Id = number | string;

export default {};
