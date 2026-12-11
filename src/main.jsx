

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

function Root() {
  const [coins, setCoins] = React.useState(1000);

  return (
    <App
      coins={coins}
      setCoins={setCoins}
      bet={50}
    />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
);
