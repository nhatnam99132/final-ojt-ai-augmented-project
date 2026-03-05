import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import store from '../../../redux/store';
import LoginForm from '../../../components/forms/LoginForm';
import Header from '../../../components/common/Header';
import { logRoles } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';


describe('Authentication Flow', () => {
  beforeEach(() => {
  });

  test('renders LoginForm and handles form submission', async () => {
    const { container } = render(
      <Provider store={store}>
          <LoginForm />
      </Provider>
    );
    logRoles(container);

    const usernameInput = screen.getByLabelText(/username/i);
    const passwordInput = screen.getByLabelText(/password/i);
    const loginButton = screen.getByRole('button', { name: /login/i });

    expect(usernameInput).toBeInTheDocument();
    expect(passwordInput).toBeInTheDocument();
    expect(loginButton).toBeInTheDocument();

    fireEvent.change(usernameInput, { target: { value: 'admin' } });
    fireEvent.change(passwordInput, { target: { value: 'admin' } });

    fireEvent.click(loginButton);

    await waitFor(() => expect(window.location.href).toBe('http://localhost/'));
  });

  test('renders Header and handles logout', async () => {
    const { container } = render(
      <Provider store={store}>
        <MemoryRouter>
          <Header />
        </MemoryRouter>
      </Provider>
    );
    logRoles(container);

    const logoutButton = screen.getByRole('button', { name: /logout/i });
    fireEvent.click(logoutButton);

    await waitFor(() => expect(window.location.href).toBe('http://localhost/'));
  });
});