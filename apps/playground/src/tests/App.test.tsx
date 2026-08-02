import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from '../App';

describe('App - Playground', () => {
  it('renders the playground with default values', () => {
    render(<App />);
    
    // Check header
    expect(screen.getByText('GitProfileX Playground')).toBeInTheDocument();
    
    // Check default inputs
    const usernameInput = screen.getByLabelText('GitHub Username');
    expect(usernameInput).toHaveValue('github');
    
    // Check initial image src
    const image = screen.getByAltText('GitProfileX Preview');
    expect(image).toHaveAttribute('src', 'http://localhost:4000/api/v1/stats?username=github&width=450');
  });

  it('updates the preview URL when username is changed', () => {
    render(<App />);
    
    const usernameInput = screen.getByLabelText('GitHub Username');
    fireEvent.change(usernameInput, { target: { value: 'torvalds' } });
    
    const image = screen.getByAltText('GitProfileX Preview');
    expect(image).toHaveAttribute('src', 'http://localhost:4000/api/v1/stats?username=torvalds&width=450');
  });

  it('updates the preview URL when toggles are clicked', () => {
    render(<App />);
    
    const hideBorderToggle = screen.getByLabelText('Hide Border');
    fireEvent.click(hideBorderToggle);
    
    const image = screen.getByAltText('GitProfileX Preview');
    expect(image).toHaveAttribute('src', 'http://localhost:4000/api/v1/stats?username=github&width=450&hide_border=true');
  });

  it('updates the preview URL when theme is changed', () => {
    render(<App />);
    
    const themeSelect = screen.getByLabelText('Theme');
    fireEvent.change(themeSelect, { target: { value: 'dracula' } });
    
    const image = screen.getByAltText('GitProfileX Preview');
    expect(image).toHaveAttribute('src', 'http://localhost:4000/api/v1/stats?username=github&theme=dracula&width=450');
  });
});
