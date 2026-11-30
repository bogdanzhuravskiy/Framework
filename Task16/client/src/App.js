import { useEffect, useState } from "react";

function App() {
  const [backendData, setBackendData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Request failed");
        }
        return response.json();
      })
      .then((data) => setBackendData(data))
      .catch(() => setError(true));
  }, []);

  if (error) {
    return <p>Сервер недоступний</p>;
  }

  if (backendData === null) {
    return <p>Loading...</p>;
  }

  if (!backendData.users || backendData.users.length === 0) {
    return <p>Дані відсутні</p>;
  }

  return (
    <ul>
      {backendData.users.map((user, i) => (
        <li key={i}>{user}</li>
      ))}
    </ul>
  );
}

export default App;
