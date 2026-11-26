import { useEffect, useState } from "react";

export function useFetch<T>(url: string, retries = 0) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;
    const load = async () => {
      const maxAttempts = retries + 1;
      try {
        for (let attempt = 0; attempt < maxAttempts; attempt++) {
          if (ignore) {
            return;
          }
          try {
            const response = await fetch(url);

            if (!response.ok) {
              throw new Error("ошибка ответа сервера");
            }
            const result = (await response.json()) as T;
            if (!ignore) {
              setData(result);
            }
            return;
          } catch {
            const isLastAttempt = attempt === maxAttempts - 1;
            if (isLastAttempt && !ignore) {
              setError("данные не пришли");
            }
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    };
    load();
    return () => {
      ignore = true;
    };
  }, [url, retries]);

  return { data, setData, error, loading };
}
