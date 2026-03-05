export interface AuthData {
    username: string;
    token: string;
  }
  
export interface AuthState {
    auth: AuthData | null;
  }