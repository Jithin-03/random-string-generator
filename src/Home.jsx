import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container">
      <h1 className="page-title">🚀 React Mini Projects</h1>
<p className="subtitle">
  Choose a project and explore its features
</p>
      <Link to="/generator">
        <button>Random String Generator</button>
      </Link>

      <br /><br />

      <Link to="/translator">
       <button>🌐 Text Translator</button> 
      </Link>
    </div>
  );
}

export default Home;