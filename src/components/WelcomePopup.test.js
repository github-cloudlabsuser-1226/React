import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import WelcomePopup from './WelcomePopup';

test('renders WelcomePopup component', () => {
    render(<WelcomePopup />);
    const welcomeMessage = screen.getByText(/welcome/i);
    expect(welcomeMessage).toBeInTheDocument();
});

test('renders all static texts', () => {
    render(<WelcomePopup />);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
    expect(screen.getByText(/to/i)).toBeInTheDocument();
    expect(screen.getByText(/the devsecops day 2 hackathon!/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /get started/i })).toBeInTheDocument();
});

test('closes modal when Get Started button is clicked', () => {
    render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(button);
    expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
});

test('modal is visible by default', () => {
    render(<WelcomePopup />);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
});

test('modal is not rendered after closing', () => {
    render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(button);
    expect(screen.queryByText(/the devsecops day 2 hackathon!/i)).not.toBeInTheDocument();
});

test('modal does not render after closeModal is called', () => {
    render(<WelcomePopup />);
    fireEvent.click(screen.getByRole('button', { name: /get started/i }));
    expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
});

test('modal has correct class names', () => {
    render(<WelcomePopup />);
    const modalContent = document.querySelector('.modal-content');
    expect(modalContent).toBeInTheDocument();
    expect(modalContent).toHaveClass('modal-content');
});

test('button has correct class names', () => {
    render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    expect(button).toHaveClass('btn');
    expect(button).toHaveClass('close');
});

test('modal remains visible if button is not clicked', () => {
    render(<WelcomePopup />);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
    expect(screen.getByText(/the devsecops day 2 hackathon!/i)).toBeInTheDocument();
});

test('modal disappears after multiple clicks on Get Started', () => {
    render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(button);
    fireEvent.click(button);
    expect(screen.queryByText(/welcome/i)).not.toBeInTheDocument();
});

test('modal unmounts cleanly after closing', () => {
    const { unmount } = render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    fireEvent.click(button);
    unmount();
    expect(true).toBe(true); // No error should occur
});

test('modal does not close if background is clicked (outside click handler is commented out)', () => {
    render(<WelcomePopup />);
    fireEvent.mouseDown(document.body);
    expect(screen.getByText(/welcome/i)).toBeInTheDocument();
});

test('modal renders with correct structure', () => {
    render(<WelcomePopup />);
    expect(document.querySelector('.modal')).toBeInTheDocument();
    expect(document.querySelector('.modal-content')).toBeInTheDocument();
    expect(document.querySelector('.container.text-center.devsecops')).toBeInTheDocument();
});

test('Get Started button is focusable', () => {
    render(<WelcomePopup />);
    const button = screen.getByRole('button', { name: /get started/i });
    button.focus();
    expect(button).toHaveFocus();
});