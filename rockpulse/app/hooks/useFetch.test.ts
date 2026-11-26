import { renderHook, waitFor } from "@testing-library/react";
import { useFetch } from "./useFetch";

const originalFetch = global.fetch;
afterEach(() => {
  global.fetch = originalFetch;
});

test("если сервер не ответил, показывает ошибку", async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error("сеть")) as typeof fetch;

  const { result } = renderHook(() => useFetch<string>("/api/machines", 0));

  await waitFor(() => {
    expect(result.current.error).toBe("данные не пришли");
  });
  expect(result.current.loading).toBe(false);
  expect(result.current.data).toBeNull();
  expect(global.fetch).toHaveBeenCalledTimes(1);
});

test("кладёт ответ сервера в data", async () => {
  global.fetch = jest.fn().mockResolvedValue({
    ok: true,
    json: async () => "готово",
  } as Response) as typeof fetch;

  const { result } = renderHook(() => useFetch<string>("/api/machines"));

  await waitFor(() => {
    expect(result.current.data).toBe("готово");
  });
  expect(result.current.error).toBeNull();
  expect(result.current.loading).toBe(false);
});

test("после временных сбоев кладёт ответ в data", async () => {
  global.fetch = jest
    .fn()
    .mockRejectedValueOnce(new Error("сеть"))
    .mockRejectedValueOnce(new Error("сеть"))
    .mockResolvedValue({
      ok: true,
      json: async () => "готово",
    } as Response) as typeof fetch;

  const { result } = renderHook(() => useFetch<string>("/api/machines", 2));

  await waitFor(() => {
    expect(result.current.data).toBe("готово");
  });
  expect(result.current.error).toBeNull();
  expect(result.current.loading).toBe(false);
  expect(global.fetch).toHaveBeenCalledTimes(3);
});

test("если все попытки упали, показывает ошибку", async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error("сеть")) as typeof fetch;

  const { result } = renderHook(() => useFetch<string>("/api/machines", 2));

  await waitFor(() => {
    expect(result.current.error).toBe("данные не пришли");
  });
  expect(result.current.loading).toBe(false);
  expect(result.current.data).toBeNull();
  expect(global.fetch).toHaveBeenCalledTimes(3);
});
