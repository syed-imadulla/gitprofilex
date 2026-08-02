export interface RequestContext {
  id: string;
  url: string;
  method: string;
  headers: Record<string, string>;
  body?: string;
  token?: string;
  startTime: number;
  attempt: number;
}
