import { useState } from "react";
import axios from "axios";
import "./App.css";

function Translator() {
  const [text, setText] = useState("");
  const [language, setLanguage] = useState("ml");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);

  const handleTranslate = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const response = await axios.post(
        "https://deep-translate1.p.rapidapi.com/language/translate/v2",
        {
          q: text,
          source: "en",
          target: language,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "x-rapidapi-key": "b671905d93msh10a609e0bbeeb83p12defdjsn9328eb267b43",
            "x-rapidapi-host": "deep-translate1.p.rapidapi.com",
          },
        }
      );
      setTranslatedText(response.data.data.translations.translatedText);
    } catch (err) {
      setTranslatedText("Error! Please try again.");
    }
    setLoading(false);
  };

 return (
  <div className="container">
   <h1 className="page-title">🌐 Text Translator</h1>
<p className="subtitle">
  Translate text into different languages instantly
</p>
    <textarea
      placeholder="Enter English text..."
      value={text}
      onChange={(e) => setText(e.target.value)}
    />

    <br />

    <select
      value={language}
      onChange={(e) => setLanguage(e.target.value)}
    >
      <option value="ml">Malayalam</option>
      <option value="hi">Hindi</option>
      <option value="ta">Tamil</option>
      <option value="fr">French</option>
      <option value="es">Spanish</option>
      <option value="de">German</option>
      <option value="ja">Japanese</option>
    </select>

    <br /><br />

    <button
  className="translate-btn"
  onClick={handleTranslate}
  disabled={loading}
>
  {loading ? "Translating..." : "Translate"}
</button>

    {translatedText && (
      <div className="output-box">
        <h3>Output</h3>
        <p>{translatedText}</p>
      </div>
    )}
  </div>
);
}

export default Translator;