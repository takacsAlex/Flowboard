import { useEffect } from 'react';

useEffect(() => {
  fetch('/locales/en/auth.json')
    .then((res) => res.json())
    .then((data) => console.log(data.login.title));
}, []);