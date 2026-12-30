import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

jest.mock('./services/articleService', () => ({
  __esModule: true,
  default: {
    subscribe: () => () => {},
    start: jest.fn(),
    stop: jest.fn()
  }
}));

jest.mock('./services/dynamoDbService', () => ({
  fetchNextArticle: jest.fn(),
  fetchCurrentCycleArticles: jest.fn()
}));

test('renders the simulation and lets users show and hide API diagnostics', () => {
  render(<App />);

  expect(screen.getByRole('main')).toHaveTextContent('Loading latest news...');
  expect(screen.getByRole('contentinfo')).toHaveTextContent('Business Wire Simulation');
  expect(screen.queryByRole('button', { name: 'Test API' })).not.toBeInTheDocument();

  const debug = screen.getByRole('button', { name: 'Debug' });
  fireEvent.click(debug);
  expect(screen.getByRole('button', { name: 'Test API' })).toBeInTheDocument();

  fireEvent.click(debug);
  expect(screen.queryByRole('button', { name: 'Test API' })).not.toBeInTheDocument();
});
