import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect } from 'vitest';
import CreateAccountForm from './CreateAccountForm';

describe('CreateAccountForm', () => {
  it('renders the account creation fields and submit button', () => {
    render(<CreateAccountForm />);

    expect(screen.getByLabelText(/name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(
      screen.getByLabelText('Password', { exact: true })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /create account/i })
    ).toBeInTheDocument();
  });

  it('toggles password visibility when the eye button is clicked', async () => {
    const user = userEvent.setup();

    render(<CreateAccountForm />);

    const passwordInput = screen.getByLabelText('Password', { exact: true });
    const toggleButton = screen.getByRole('button', { name: /show password/i });

    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'text');
    expect(toggleButton).toHaveAttribute('aria-label', 'Hide password');

    await user.click(toggleButton);

    expect(passwordInput).toHaveAttribute('type', 'password');
  });

  it('updates the password character counter as the user types', async () => {
    const user = userEvent.setup();

    render(<CreateAccountForm />);

    const passwordInput = screen.getByLabelText('Password', { exact: true });

    expect(screen.getByText('0/24')).toBeInTheDocument();

    await user.type(passwordInput, 'password');

    expect(screen.getByText('8/24')).toBeInTheDocument();
  });

  it('displays validation errors when the required fields are empty', async () => {
    const user = userEvent.setup();

    render(<CreateAccountForm />);

    await user.click(screen.getByRole('button', { name: /create account/i }));

    expect(screen.getByText('Please enter your name')).toBeInTheDocument();
    expect(screen.getByText('Please enter your email address')).toBeInTheDocument();
    expect(screen.getByText('Please enter a password')).toBeInTheDocument();
  });
});