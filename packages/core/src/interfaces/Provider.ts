export interface Provider<T> {
  // TODO: Add generic provider methods for fetching data
  fetchData(params: any): Promise<T>;
}
