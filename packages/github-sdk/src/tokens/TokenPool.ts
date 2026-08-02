export interface TokenPool {
  getToken(): Promise<string>;
  reportExhaustion(token: string, resetTime: number): void;
}
