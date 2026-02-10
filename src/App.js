import "./App.css";
import { useEffect, useState } from "react";

import HomePage from "./screens/HomePage/HomePage";
import Welcome from "./screens/Welcome/Welcome";
import JapanTrip from "./screens/JapanTrip/JapanTrip";
import Closure from "./screens/Closure/Closure";
import Wait from "./screens/Wait/Wait";
import IntroEnding from "./screens/IntroEnding/IntroEnding";
import Ending from "./screens/Ending/Ending";
import Error from "./screens/Error/Error";
import Success from "./screens/Success/Success";

export default function App() {
  const [screen, setScreen] = useState("home");

  useEffect(() => {
    document.body.style.overflow = screen === "trip" ? "auto" : "hidden";
    return () => {
      document.body.style.overflow = "hidden";
    };
  }, [screen]);

  return (
    <div className="App">
      {screen === "home" && <HomePage onSuccess={() => setScreen("welcome")} />}
      {screen === "welcome" && <Welcome onNext={() => setScreen("trip")} />}
      {screen === "trip" && <JapanTrip onNext={() => setScreen("closure")} />}
      {screen === "closure" && <Closure onNext={() => setScreen("wait")} />}
      {screen === "wait" && <Wait onNext={() => setScreen("intro")} />}
      {screen === "intro" && <IntroEnding onNext={() => setScreen("ending")} />}
      {screen === "ending" && (
        <Ending onYes={() => setScreen("success")} onNo={() => setScreen("error")} />
      )}
      {screen === "error" && <Error onNext={() => setScreen("ending")} />}
      {screen === "success" && <Success onRestart={() => setScreen("home")} />}
    </div>
  );
}