type Task<T> = () => Promise<T>;

export async function processQueue<T>(
  tasks: Task<T>[],
  delayMs: number = 300
): Promise<T[]> {
  const results: T[] = [];

  for (const task of tasks) {
    const result = await task();
    results.push(result);
    if (delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  return results;
}

export async function processQueueBatched<T>(
  tasks: Task<T>[],
  batchSize: number = 5,
  delayMs: number = 300
): Promise<T[]> {
  const results: T[] = [];

  for (let i = 0; i < tasks.length; i += batchSize) {
    const batch = tasks.slice(i, i + batchSize);
    const batchResults = await Promise.all(batch.map((t) => t()));
    results.push(...batchResults);

    if (i + batchSize < tasks.length && delayMs > 0) {
      await new Promise((r) => setTimeout(r, delayMs));
    }
  }

  return results;
}
