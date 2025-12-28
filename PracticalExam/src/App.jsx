import { useState, useEffect } from "react";
import './App.css';

function App() {
  const fullText = "Practical Exam – To Do List";
  const [displayedText, setDisplayedText] = useState("");
  const [phase, setPhase] = useState("typing"); // typing, pause, deleting

  useEffect(() => {
    let timeout;

    if (phase === "typing") {
      // Type next character
      if (displayedText.length < fullText.length) {
        timeout = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length + 1));
        }, 100); // typing speed
      } else {
        // Finished typing, go to pause
        timeout = setTimeout(() => setPhase("pause"), 100);
      }
    }

    if (phase === "pause") {
      // Keep full text visible for 5 seconds
      timeout = setTimeout(() => setPhase("deleting"), 5000);
    }

    if (phase === "deleting") {
      if (displayedText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayedText(fullText.slice(0, displayedText.length - 1));
        }, 50); // deletion speed
      } else {
        // Start typing again
        timeout = setTimeout(() => setPhase("typing"), 500);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayedText, phase]);

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="typing">{displayedText}</h1>
      </header>
      <a
        href="https://1react-to-do.netlify.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="project-btn"
      >
        Go to Project
      </a>

      <section className="section">
        <h2>Abdulhamid Ahmadov</h2>
        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
        <p>
          I am a Computer Science student at Riga Nordric University. This webpage presents my React mini project created for the practical examination.
        </p>
      </section>

      {/* PROJECT OVERVIEW */}
      <section className="section sec2">
        <h2>Project Overview</h2>

        <h3>To Do List</h3>
        <p>Program helps users to make daily plan, schedule their tasks efficiently.</p>

        <h3>Technologies Used</h3>
        <ul>
          <li>React</li>
          <li>JavaScript</li>
          <li>CSS</li>
        </ul>

        <h3>Description</h3>
        <p>
          This project is a React-based application that demonstrates state management using hooks, and user interaction.
        </p>

        <h3>What I Learned</h3>
        <p>
          Through this project, I improved my understanding of React hooks,
          event handling, and dynamic UI updates.
        </p>
      </section>

      {/* SCREENSHOTS */}
      <section className="section sec3">
          <h2>To Do List project</h2>
          <p>
            Visit and use anytime here: 
            <a href="https://1react-to-do.netlify.app/" target="_blank" rel="noopener noreferrer">
               ToDoList React 
            </a>
          </p>

          <div className="slides-container">
            {/* Slide 1 */}
            <div className="slide">
              <img src="/images/todo1.jpg" alt="Screenshot 1" />
              <div className="slide-text">
                <h3>First visit</h3>
                <p>user faces this card with empty list, add section in it at first visiting</p>
              </div>
            </div>

            {/* Slide 2 */}
            <div className="slide reverse">
              <div className="slide-text">
                <h3>Main Feature</h3>
                <ul>
                  <li>server uses local storage, secured from any refreshments of browser, keeping your plans intact throughout the day</li>
                  <li>user can make daily plan by adding, setting schedules</li>
                  <li>can manage schedule status, done, not yet</li>
                  <li>can edit anytime, and delete if needed</li>
                  <li>the card shows how many tasks owner has</li>
                  <li> when alll done, users can delete all in once by clicking the button CLEAR ALL</li>
                </ul>
              </div>
              <img src="/images/todo4.jpg" alt="Screenshot 2" />
            </div>

            {/* Slide 3 */}
            <div className="slide">
              <img src="/images/todo3.jpg" alt="Screenshot 3" />
              <div className="slide-text">
                <h3>Editing process</h3>
                <p>when clicking button of a task to edit, browser keeps clicked items text, not empty new input, so that user will not be confused</p>
              </div>
            </div>
          </div>
        </section>
    </div>
  );
}

export default App;
