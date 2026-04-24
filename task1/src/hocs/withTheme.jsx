import React from "react";
import { useTheme } from "../context/ThemeContext";

export function withTheme(Component) {
  return function Wrapper(props) {
    const { theme, toggleTheme } = useTheme();
    return <Component {...props} theme={theme} toggleTheme={toggleTheme} />;
  };
}
