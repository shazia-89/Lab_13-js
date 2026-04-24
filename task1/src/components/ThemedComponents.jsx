import React from "react";
import { withTheme } from "../hocs/withTheme";

function Button({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      style={{
        background: theme.colors.primary,
        color: "#fff",
        padding: "10px"
      }}
    >
      Toggle Theme
    </button>
  );
}

export const ThemedButton = withTheme(Button);
