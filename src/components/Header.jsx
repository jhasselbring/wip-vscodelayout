import React from 'react';
import styled from 'styled-components';
import { FiFolder, FiSettings } from 'react-icons/fi';

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #1e1e2f;
  padding: 0.75rem 1.5rem;
  color: #ffffff;
  border-bottom: 1px solid #333;
`;

const Title = styled.h1`
  font-size: 1.25rem;
  font-weight: 600;
  margin: 0;
`;

const ActionGroup = styled.div`
  display: flex;
  gap: 1rem;
  align-items: center;
`;

const IconButton = styled.button`
  background: transparent;
  border: none;
  color: inherit;
  cursor: pointer;
  padding: 0.25rem;
  font-size: 1.25rem;

  &:hover {
    color: #7dd3fc;
  }
`;

const Header = ({ title = 'Dataset Manager', onOpenProject, onSettings }) => {
  return (
    <HeaderContainer>
      <Title>{title}</Title>
      <ActionGroup>
        <IconButton onClick={onOpenProject} title="Open Project">
          <FiFolder />
        </IconButton>
        <IconButton onClick={onSettings} title="Settings">
          <FiSettings />
        </IconButton>
      </ActionGroup>
    </HeaderContainer>
  );
};

export default Header;
