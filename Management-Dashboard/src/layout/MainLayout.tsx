import React from "react";
import { Layout, theme } from "antd";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "antd/dist/reset.css"; // Import Ant Design styles
import { useTheme } from "../theme/ThemeContext";

const { Sider, Header: AntHeader, Content } = Layout;

const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => 
  {
    const { isDark, toggleTheme } = useTheme();
    const { token } = theme.useToken();
   return (
  <Layout style={{ minHeight: "100vh", minWidth:"100vw" }}>
    <Sider style={{ background: token.colorBgContainer}}>
      <Sidebar  />
    </Sider>
    <Layout>
      <AntHeader style={{ padding: 0 }}>
        <Header />
      </AntHeader>
      <Content style={{padding: 24}}>
        {children}
      </Content>
    </Layout>
  </Layout>
);
  }

export default MainLayout;