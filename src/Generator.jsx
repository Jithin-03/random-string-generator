import { useState, useEffect, useCallback } from "react";

function Generator() {
  const [randomString, setRandomString] = useState("");

  const generateString = useCallback(() => {
    const characters =
      "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

    let result = "";

    for (let i = 0; i < 10; i++) {
      result += characters.charAt(
        Math.floor(Math.random() * characters.length)
      );
    }

    setRandomString(result);
  }, []);

  useEffect(() => {
    generateString();
  }, [generateString]);

 return (
  <div className="container">
    <h1 className="page-title">🔐 Random String Generator</h1>
<p className="subtitle">
  Generate secure random strings with one click
</p>
    <h2 className="random-text">{randomString}</h2>

    <button onClick={generateString}>
      Generate New String
    </button>
  </div>
);
}

export default Generator;