import { useState, useEffect } from "react";

interface Props {
  url: string;
  method: string;
}

const useFetch = ({ url, method }: Props) => {
  const [data, setData] = useState<unknown[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);

        const response = await fetch(url, {
          method,
        });
        if (!response.ok) throw new Error("Error!");
        const data = await response.json();
        setData(data);
      } catch (error: Error | unknown) {
        setError(error as Error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, [method, url]);

  return {
    data,
    loading,
    error,
  };
};

export default useFetch;