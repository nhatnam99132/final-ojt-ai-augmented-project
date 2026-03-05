import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import { Provider } from 'react-redux';
import store from '../../../redux/store';
import Header from '../../../components/common/Header';
import { logRoles } from '@testing-library/react';
import { waitFor } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LoginForm from '../../../components/forms/LoginForm';


test('renders logout and handles form submission', async () => {
  const { container } = render(
    <Provider store={store}>
        <MemoryRouter>
            <Header />
            <LoginForm />
      </MemoryRouter>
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

  // expect(navigate).toHaveBeenCalledWith('/');
  await waitFor(() => expect(window.location.href).toBe('http://localhost/'))

  logRoles(container);

  const logoutButton = screen.getByRole('button', { name: /logout/i });
  fireEvent.click(logoutButton);

  // expect(navigate).toHaveBeenCalledWith('/');
  await waitFor(() => expect(window.location.href).toBe('http://localhost/'))

});
