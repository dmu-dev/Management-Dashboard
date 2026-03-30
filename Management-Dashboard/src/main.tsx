import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ConfigProvider, theme } from "antd";
import { ThemeProvider, useTheme } from "./theme/ThemeContext";
import { getAntdTheme } from "./theme/antdTheme";
import './index.css'
import App from './App.tsx'

// Apply theme globally
// document.body.className = "dark-theme";

const ThemedApp = () => {
  const { isDark } = useTheme();

  return (
    <ConfigProvider theme={getAntdTheme(isDark)}>
      <App />
    </ConfigProvider>
  );
};

createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <ThemeProvider>
      <ThemedApp />
    </ThemeProvider>
  </StrictMode>,
)
