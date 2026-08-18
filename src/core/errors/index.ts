/**
 * Error Handling
 * 
 * Define todas as classes de erro customizadas da aplicação.
 */

export class AppError extends Error {
  public readonly code: string;
  public readonly status?: number;

  constructor(message: string, code: string, status?: number) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
  }
}

export class ApiError extends AppError {
  constructor(message: string, status: number) {
    super(message, 'API_ERROR', status);
  }
}

export class ValidationError extends AppError {
  constructor(message: string) {
    super(message, 'VALIDATION_ERROR', 400);
  }
}

export class AuthenticationError extends AppError {
  constructor(message: string = 'Autenticação necessária') {
    super(message, 'AUTHENTICATION_ERROR', 401);
  }
}

export class AuthorizationError extends AppError {
  constructor(message: string = 'Acesso negado') {
    super(message, 'AUTHORIZATION_ERROR', 403);
  }
}

export class NetworkError extends AppError {
  constructor(message: string = 'Erro de conexão') {
    super(message, 'NETWORK_ERROR');
  }
}

export default AppError;
