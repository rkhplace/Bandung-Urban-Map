export const mockDelay = <T>(data: T, delay = 450): Promise<T> =>
  new Promise((resolve) => {
    window.setTimeout(() => resolve(data), delay);
  });
