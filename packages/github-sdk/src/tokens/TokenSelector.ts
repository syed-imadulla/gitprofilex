export class TokenSelector {
  private currentIndex = 0;
  constructor(private tokens: string[]) {}
  
  next(): string {
    if (this.tokens.length === 0) throw new Error('No tokens available');
    const token = this.tokens[this.currentIndex];
    this.currentIndex = (this.currentIndex + 1) % this.tokens.length;
    return token;
  }
}
