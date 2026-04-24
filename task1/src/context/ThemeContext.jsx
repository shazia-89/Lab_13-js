import React, { createContext, useContext, useState } from "react";

const ThemeContext = createContext();

export const lightTheme = {
  name: "light",
  colors: {
    background: "#fff",
    text: "#000",
    primary: "#007bff"
  }
};

export const darkTheme = {
  name: "dark",
  colors: {
    background: "#111",
    text: "#fff",
    primary: "#4dabf7"
  }
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(lightTheme);

  const toggleTheme = () => {
    setTheme(theme.name === "light" ? darkTheme : lightTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
