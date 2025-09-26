import { useState } from "react";
import Display from "./Components/Display";
import styles from "./App.module.css";
import ButtonsContainer from "./Components/ButtonsContainer";
import { evaluate } from "mathjs";

const App = () => {
  let [calVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      try {
        const result = evaluate(calVal);
        setCalVal(result.toString());
      } catch {
        setCalVal("Error");
      }
    } else if (buttonText === "←") {
      setCalVal(calVal.slice(0, -1)); // Backspace support
    } else {
      const newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };

  return (
    <div className={styles.calculator}>
      <h2 className={styles.heading}>Calculator</h2>
      <Display displayValue={calVal} />
      <ButtonsContainer onButtonClick={onButtonClick} />
    </div>
  );
};

export default App;
