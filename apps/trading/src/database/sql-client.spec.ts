import { createPool } from 'mysql2/promise';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { MysqlStore } from './mysql.store.js';
import { SqlClient } from './sql-client.js';
import { sql } from './sql-tag.js';

const { execute, end } = vi.hoisted(() => ({
  execute: vi.fn(),
  end: vi.fn(),
}));

vi.mock('mysql2/promise', () => ({
  createPool: vi.fn(() => ({ execute, end })),
}));

describe('SqlClient', () => {
  const store = new MysqlStore();
  const open = vi.spyOn(store, 'open');
  let client: SqlClient;

  beforeEach(() => {
    vi.resetAllMocks();
    open.mockResolvedValue({
      host: '127.0.0.1',
      port: 0,
      username: 'test',
      password: '',
      database: 'test',
    });
    end.mockResolvedValue(undefined);
    client = new SqlClient(store);
  });

  it('passes ordered bindings and exact decimal strings to the prepared statement', async () => {
    const price = '9007199254740993.01';
    const query = sql`SELECT ${'BTC-USD'}, ${null}, ${price}`;
    const rows = [{ price }];
    execute.mockResolvedValue([rows, []]);

    await expect(client.execute(query.text, query.values)).resolves.toEqual(
      rows,
    );
    expect(execute).toHaveBeenCalledExactlyOnceWith('SELECT ?, ?, ?', [
      'BTC-USD',
      null,
      price,
    ]);
    expect(createPool).toHaveBeenCalledWith(
      expect.objectContaining({
        supportBigNumbers: true,
        bigNumberStrings: true,
        decimalNumbers: false,
      }),
    );
  });

  it.each([undefined, { price: '1.23' }, 1.23])(
    'rejects an unsupported binding (%s) before opening the pool',
    async (value) => {
      execute.mockResolvedValue([[], []]);
      // @ts-expect-error The runtime guard also protects untyped callers.
      await expect(client.execute('SELECT ?', [value])).rejects.toThrow(
        TypeError,
      );
      expect(open).not.toHaveBeenCalled();
      expect(execute).not.toHaveBeenCalled();
    },
  );

  it('returns empty results and closes the reused pool on shutdown', async () => {
    execute.mockResolvedValue([[], []]);

    await expect(client.execute('SELECT 1 WHERE FALSE', [])).resolves.toEqual(
      [],
    );
    await client.execute('SELECT 1 WHERE FALSE', []);
    await client.beforeApplicationShutdown();

    expect(execute).toHaveBeenCalledWith('SELECT 1 WHERE FALSE', []);
    expect(open).toHaveBeenCalledOnce();
    expect(end).toHaveBeenCalledOnce();
  });
});
