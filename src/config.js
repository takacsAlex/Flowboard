import { useEffect } from 'react';

export function useText() {
    useEffect(() => {
    fetch('/locales/en/auth.json')
      .then((res) => res.json())
      .then((data) => {
        return data
      });
  }, []);
}