import { useState, useEffect } from "react";

export const useTours = () => {
  const [tours, setTours] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/public/api/tours.json')
      .then(res => res.json())
      .then(data => setTours(data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false));
  }, []);

  return { tours, loading };
};