import React from "react";
import { ThemeProvider } from "./context/ThemeContext";
import { ThemedButton } from "./components/ThemedComponents";

export default function App() {
  return (
    <ThemeProvider>
      <div>
        <h1>Task 1 - HOC Theme</h1>
        <ThemedButton />
      </div>
    </ThemeProvider>
  );
}
