import { render, screen } from '@testing-library/react';
import { App } from './App';

describe('App', () => {
  it('should render scaffold heading', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
  });
});
