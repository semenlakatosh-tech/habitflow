import { describe, expect, it, vi } from 'vitest';
import { request } from './request.js';
import { jsonResponse } from '../test/utils.jsx';

describe('request', () => {
  it('повертає дані з сервера', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValue(jsonResponse([{ id: '1' }]));

    const data = await request('/users');

    expect(data).toEqual([{ id: '1' }]);
    expect(fetchMock.mock.calls[0][0]).toMatch(/\/users$/);
  });

  it('передає метод і тіло запиту', async () => {
    const fetchMock = vi
      .spyOn(globalThis, 'fetch')
      .mockReturnValue(jsonResponse({}));

    await request('/users', { method: 'POST', body: '{"a":1}' });

    expect(fetchMock.mock.calls[0][1]).toMatchObject({
      method: 'POST',
      body: '{"a":1}',
    });
  });

  it('кидає помилку, якщо сервер відповів з помилкою', async () => {
    vi.spyOn(globalThis, 'fetch').mockReturnValue(jsonResponse({}, false));

    await expect(request('/users')).rejects.toThrow('Помилка сервера');
  });

  it('кидає помилку, якщо сервер недоступний', async () => {
    vi.spyOn(globalThis, 'fetch').mockRejectedValue(new TypeError('fail'));

    await expect(request('/users')).rejects.toThrow('Сервер недоступний');
  });
});
