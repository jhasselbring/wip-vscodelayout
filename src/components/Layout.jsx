import React from 'react';
import { Outlet } from 'react-router-dom';
import styled from 'styled-components';
const headerHeight = 56;
const footerHeight = 31;
const mainHeight = `calc(100vh - ${headerHeight}px - ${footerHeight}px)`;
const marginZero = `margin: 0`;
const StyledHeader = styled.header`
  background-color: #252a38;
  color: white;
  height: ${headerHeight}px;
  ${marginZero}
`;
const StyledMain = styled.main`
  background-color: #171b26;
  color: white;
  height: ${mainHeight};
   ${marginZero}
`;
const StyledFooter = styled.footer`
  background-color: #353b4b;
  color: white;
  height: ${headerHeight}px;
   ${marginZero}
`;
function Layout() {
  return (
    <div className="app-container">
      <StyledHeader className="app-header">
        Header Content
      </StyledHeader>
      <StyledMain className="app-main">
        <nav className="app-nav">
          Navigation
        </nav>
        <aside className="app-aside-left">
          Left Aside
        </aside>
        <div className="main-content-area">
          <div id="editor_area" className="editor-area">
            Editor Area
            <Outlet /> {/* Child routes will render here */}
          </div>
          <div id="console_area" className="console-area">
            Console Area
          </div>
        </div>
        <aside className="app-aside-right">
          Right Aside
        </aside>
      </StyledMain>
      <StyledFooter className="app-footer">
        Footer Content
      </StyledFooter>
    </div>
  );
}

export default Layout;