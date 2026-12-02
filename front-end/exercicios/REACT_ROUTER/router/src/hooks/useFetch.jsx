import { useCallback, useEffect, useState } from "react";

export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const httpConfig = useCallback(
    async (payload, method) => {
      setLoading(true);
      setError(null);

      try {
        const targetUrl = method === "DELETE" ? `${url}/${payload}` : url;
        const options = { method };

        if (method === "POST") {
          options.headers = { "Content-Type": "application/json" };
          options.body = JSON.stringify(payload);
        } else if (method !== "DELETE") {
          throw new Error("Método HTTP não suportado.");
        }

        const response = await fetch(targetUrl, options);
        if (!response.ok) {
          throw new Error(`A requisição falhou (${response.status}).`);
        }

        setRefreshKey((current) => current + 1);
      } catch (requestError) {
        setError(requestError.message || "Houve um erro na requisição.");
      } finally {
        setLoading(false);
      }
    },
    [url],
  );

  useEffect(() => {
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Não foi possível carregar os dados (${response.status}).`);
        }
        setData(await response.json());
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Houve algum erro ao carregar os dados.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    };

    fetchData();
    return () => controller.abort();
  }, [url, refreshKey]);

  return { data, httpConfig, loading, error };
};
