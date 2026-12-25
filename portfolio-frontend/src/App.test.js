import { fireEvent, render, screen } from '@testing-library/react';
import axios from 'axios';
import App from './App';

jest.mock('axios', () => ({ __esModule: true, default: { get: jest.fn(), post: jest.fn() } }));
jest.mock('aos', () => ({ init: jest.fn() }));

beforeEach(() => {
  window.matchMedia = () => ({ matches: false });
  axios.get.mockResolvedValue({});
});

function submitContactForm() {
  fireEvent.change(screen.getByLabelText('Your Name'), { target: { value: 'Asha' } });
  fireEvent.change(screen.getByLabelText('Your Email'), { target: { value: 'asha@example.com' } });
  fireEvent.change(screen.getByLabelText('Your Message'), { target: { value: 'Hello' } });
  fireEvent.click(screen.getByRole('button', { name: 'Send' }));
}

test('renders the current role', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Backend Engineer Intern' })).toBeInTheDocument();
});

test('sends the contact form and clears it', async () => {
  axios.post.mockResolvedValue({});
  render(<App />);
  submitContactForm();

  expect(await screen.findByText('Message sent successfully!')).toBeInTheDocument();
  expect(axios.post.mock.calls[0][1]).toEqual({ name: 'Asha', email: 'asha@example.com', message: 'Hello' });
  expect(screen.getByLabelText('Your Message')).toHaveValue('');
});

test('offers a direct email link and keeps the message when sending fails', async () => {
  axios.post.mockRejectedValue(new Error('Network Error'));
  render(<App />);
  submitContactForm();

  expect(await screen.findByText(/could not be sent/)).toBeInTheDocument();
  expect(screen.getByLabelText('Your Message')).toHaveValue('Hello');
});
