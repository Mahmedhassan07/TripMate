import { useState, useEffect } from "react";
import axios from "axios";

function useFetch(url, minLoadTime = 1500) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const fetchData = () => {
    setLoading(true);
    setError(false);

    const startTime = Date.now();

    axios
      .get(url)
      .then((res) => {
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(minLoadTime - elapsed, 0);

        setTimeout(() => {
          setData(res.data);
          setLoading(false);
        }, remaining);
      })
      .catch((err) => {
        console.log(err);
        const elapsed = Date.now() - startTime;
        const remaining = Math.max(minLoadTime - elapsed, 0);

        setTimeout(() => {
          setError(true);
          setLoading(false);
        }, remaining);
      });
  };

  useEffect(() => {
    fetchData();
  }, [url]);

  return { data, loading, error, refetch: fetchData };
}

export default useFetch;