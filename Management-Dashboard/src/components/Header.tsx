import React from "react";
import { Layout, Typography, Badge, theme } from "antd";
import { BellOutlined } from "@ant-design/icons";
import { useTheme } from "../theme/ThemeContext";

const { Header: AntHeader } = Layout;


const Header = () => {
  const { isDark } = useTheme(); // ✅ get theme state
  const { token } = theme.useToken(); // ✅ get AntD tokens

  return (
  <AntHeader
 
  style={{
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0 24px",
    background: token.colorBgContainer,
    color: token.colorText,
    boxShadow: isDark
    ? "0 2px 8px rgba(0,0,0,0.5)"
    : "0 2px 8px rgba(0,0,0,0.1)",
  }} >
    <Typography.Title level={4} style={{ flex: 1, margin: 0,       color: token.colorText, }}>
      Enterprise Dashboard
    </Typography.Title>
    <Badge count={3} overflowCount={99}>
      <BellOutlined style={{ fontSize: 20, marginRight: 16,       color: token.colorText, }} />
    </Badge>
  </AntHeader>
  
);
}

export default Header;
