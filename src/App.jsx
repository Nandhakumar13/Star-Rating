import { useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa6";
import "./App.css";

function App() {
  const countArr = Array(5).fill(0);
  const [starVal, setStarVal] = useState(0);
  const [starHoverVal, setStarHoverVal] = useState(0);



  return (
    <>
      {countArr &&
        countArr.map((elem, index) => (
          <FaStar
            className={
              starVal > index || starHoverVal > index
                ? "star-elem star-active"
                : "star-elem"
            }
            onClick={(e) => setStarVal(index + 1)}
            onMouseEnter={(e) => setStarHoverVal(index + 1)}
            onMouseLeave={(e) => setStarHoverVal(0)}
            key={index}
            role="button"
            aria-label={`Rate ${index + 1} star`}
          />
        ))}
    </>
  );
}

export default App;
