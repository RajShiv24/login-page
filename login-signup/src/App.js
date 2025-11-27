import { Routes, Route } from "react-router-dom";
import LoginSignup from "./components/loginsignup/LoginSignup";
import { Quiz } from "./components/quiz/Quiz";


function App() {
  return (
      <Routes>
        <Route path="/" element={<LoginSignup />} />
        <Route path="/quiz" element={<Quiz />} />
      </Routes>
    
  );
}

export default App;
