import React from "react";
import { Menu, theme } from "antd";
import { useTheme } from "../theme/ThemeContext";
import {
  DashboardOutlined,
  UserOutlined,
  FileTextOutlined,
  SettingOutlined,
} from "@ant-design/icons";
import { Link, useLocation } from "react-router-dom";

const menu = [
{ text: "Dashboard", icon: <DashboardOutlined />, path: "/" },
  { text: "Users", icon: <UserOutlined />, path: "/users" },
  { text: "Reports", icon: <FileTextOutlined />, path: "/reports" },
  { text: "Settings", icon: <SettingOutlined />, path: "/settings" },
];

const Sidebar: React.FC = () => {
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();
  const { token } = theme.useToken();

  return (
    <Menu
      theme={isDark ? "dark" : "light"}
      mode="inline"
      className="dark-theme"
      selectedKeys={[location.pathname]}
      style={{ height: "100%", borderRight: 0, color: "#fff"}}
    >
      {menu.map((item) => (
        <Menu.Item key={item.path} icon={item.icon} style={{ background: token.colorBgContainer}}>
          <Link to={item.path}>{item.text}</Link>
        </Menu.Item>
      ))}
    </Menu>
  );
};

export default Sidebar;