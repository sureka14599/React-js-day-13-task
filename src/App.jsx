import React, { useState } from "react";
import "./App.css";
import useCounter from "./hooks/useCounter.jsx";
import useToggle from "./hooks/useToggle.jsx";
import useLocalStorage from "./hooks/useLocalStorage.jsx";
import useFetch from "./hooks/useFetch.jsx";
import useInput from "./hooks/useInput.jsx";
import useDebounce from "./hooks/useDebounce.jsx";
import usePrevious from "./hooks/usePrevious.jsx";
import useHover from "./hooks/useHover.jsx";
import useTitle from "./hooks/useTitle.jsx";
import useTimeout from "./hooks/useTimeout.jsx";
import useClipboard from "./hooks/useClipboard.jsx";
import useMediaQuery from "./hooks/useMediaQuery.jsx";
import useOnlineStatus from "./hooks/useOnlineStatus.jsx";
import useGeolocation from "./hooks/useGeolocation.jsx";
import useTheme from "./hooks/useTheme.jsx";

const URL = "https://jsonplaceholder.typicode.com/todos/1";

export default function App() {
  const { count, increment, decrement, reset } = useCounter(0);
  const [isOpen, toggleOpen] = useToggle(false);
  const [storedTheme, setStoredTheme] = useLocalStorage("theme", "dark");
  const { data, loading, error } = useFetch(URL);
  const nameInput = useInput("");
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);
  const prevSearch = usePrevious(search);
  const [isHovered, hoverRef] = useHover();
  useTitle("Task 13");
  useTimeout(() => {
    console.log("Timeout finished!");
  }, 3000);
  const { copy, copied } = useClipboard();
  const isMobile = useMediaQuery("(max-width: 768px)");
  const isOnline = useOnlineStatus();
  const { latitude, longitude, geoError } = useGeolocation();
  const { theme, toggleTheme } = useTheme();

  const appStyle =
    theme === "dark"
      ? { background: "#222", color: "#f5f5f5" }
      : { background: "#f5f5f5", color: "#222" };

  const hoverBoxStyle = {
    background: isHovered ? "tomato" : "gray",
  };

  return (
    <div className="app-root" style={appStyle}>
      <div
        style={{
          fontFamily: "sans-serif",
          padding: "1rem",
          background: theme === "dark" ? "#222" : "#f5f5f5",
          color: theme === "dark" ? "#f5f5f5" : "#222",
          minHeight: "100vh",
        }}
      >
        <h1>Custom Hooks</h1>

        <section>
          <h2>useCounter</h2>
          <p>Count: {count}</p>
          <button onClick={increment}>Increment</button>
          <button onClick={decrement} style={{ marginLeft: "0.5rem" }}>
            Decrement
          </button>
          <button onClick={reset} style={{ marginLeft: "0.5rem" }}>
            Reset
          </button>
        </section>

        <hr />

        <section>
          <h2>useToggle</h2>
          <p>isOpen: {isOpen ? "true" : "false"}</p>
          <button onClick={toggleOpen}>Toggle</button>
        </section>

        <hr />

        <section>
          <h2>useLocalStorage</h2>
          <p>Stored theme in localStorage: {storedTheme}</p>
          <button onClick={() => setStoredTheme("light")}>Set Light</button>
          <button
            onClick={() => setStoredTheme("dark")}
            style={{ marginLeft: "0.5rem" }}
          >
            Set Dark
          </button>
        </section>

        <hr />

        <section>
          <h2>useFetch</h2>
          {loading && <p>Loading...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
        </section>

        <hr />

        <section>
          <h2>useInput</h2>
          <input
            type="text"
            placeholder="Your name"
            {...nameInput}
            style={{ padding: "0.25rem" }}
          />
          <p>Value: {nameInput.value}</p>
        </section>

        <hr />

        <section>
          <h2>useDebounce + usePrevious</h2>
          <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ padding: "0.25rem" }}
          />
          <p>Immediate: {search}</p>
          <p>Debounced (500ms): {debouncedSearch}</p>
          <p>Previous search: {prevSearch ?? "none"}</p>
        </section>

        <hr />

        <section>
          <h2>useHover</h2>
          <div ref={hoverRef} className="app-hover-box" 
          style={{
            width: "150px",
            height: "80px",
            background: isHovered ? "tomato" : "gray",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
          >
            {isHovered ? "Hovered" : "Hover me"}
          </div>
        </section>

        <hr />

        <section>
          <h2>useClipboard</h2>
          <button onClick={() => copy("Copied from custom hook!")}>
            Copy text
          </button>
          {copied && <span style={{ marginLeft: "0.5rem" }}>Copied!</span>}
        </section>

        <hr />

        <section>
          <h2>useMediaQuery</h2>
          <p>
            Is mobile:{" "}
            <span
              className={`badge ${isMobile ? "badge-success" : "badge-danger"}`}
            >
              {isMobile ? "Yes" : "No"}
            </span>
          </p>
        </section>
        <hr />

        <section>
          <h2>useOnlineStatus</h2>
          <p>
            Status:{" "}
            <span
              className={`badge ${isOnline ? "badge-success" : "badge-danger"}`}
            >
              {isOnline ? "Online" : "Offline"}
            </span>
          </p>
        </section>
        <hr />

        <section>
          <h2>useGeolocation</h2>
          {geoError && <p style={{ color: "red" }}>{geoError}</p>}
          {!geoError && (
            <p>
              Lat: {latitude ?? "N/A"}, Lng: {longitude ?? "N/A"}
            </p>
          )}
        </section>

        <hr />

        <section>
          <h2>useTheme (with useLocalStorage)</h2>
          <p>Theme: {theme}</p>
          <button onClick={toggleTheme}>Toggle Theme</button>
        </section>
      </div>
    </div>
  );
}
