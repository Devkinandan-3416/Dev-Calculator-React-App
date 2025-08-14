import Button from './Components/Button';
import Display from './Components/Display';
import styles from './App.module.css'
import './App.css'
import { useState } from 'react';

function App() {
  const [calVal, setcalVal] = useState("0");
  const buttons = ["AC", "(", ")", "^", "7", "8", "9", "/", "4", "5", "6", "*", "1", "2", "3", "-", "0", ".", "=", "+"];

  const HandleClick = (btnName) => {
    if(btnName === "AC") {
      setcalVal("0");
    } else if(btnName === "=") {
      try {
        let exp = calVal.replace(/\^/g, "**");
        let res = eval(exp);
        setcalVal(res);
      } catch (err) {
        setcalVal("ERROR");
      }
    } else {
      let exp = calVal === "0" ? btnName : calVal + btnName;
      setcalVal(exp);
    }
  }

  return (
    <>
      <div className={styles.body}>
        <Display dispVal={calVal}></Display>
        <h2>Dev Calculator</h2>
        <Button btns={buttons} OnBtnClick={HandleClick}></Button>
      </div>
    </>
  )
}

export default App