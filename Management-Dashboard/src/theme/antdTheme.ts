import { theme as antdTheme } from "antd";
import { lightTokens, darkTokens } from "./token";

export const getAntdTheme = (isDark: boolean) => ({
  algorithm: isDark
    ? antdTheme.darkAlgorithm
    : antdTheme.defaultAlgorithm,
  token: isDark ? darkTokens : lightTokens,

  components: {
    Menu: {
      itemSelectedBg: isDark ? "#9f41ff" : "#e6f4ff",
      itemSelectedColor: isDark ? "#fff" : "#000",
    },
  },
});