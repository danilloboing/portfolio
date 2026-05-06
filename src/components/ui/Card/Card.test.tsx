import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Card } from './Card';

describe('Card', () => {
  it('should render dark variant by default', () => {
    render(<Card data-testid="card">content</Card>);
    expect(screen.getByTestId('card').className).toMatch(/bg-surface-card/);
  });

  it('should render yellow variant with on-yellow text', () => {
    render(
      <Card variant="yellow" data-testid="card">
        content
      </Card>
    );
    const card = screen.getByTestId('card');
    expect(card.className).toMatch(/bg-primary/);
    expect(card.className).toMatch(/text-on-yellow/);
  });

  it('should render code-window variant with mono font', () => {
    render(
      <Card variant="code-window" data-testid="card">
        code
      </Card>
    );
    expect(screen.getByTestId('card').className).toMatch(/font-mono/);
  });

  it('should default to xl padding', () => {
    render(<Card data-testid="card">content</Card>);
    expect(screen.getByTestId('card').className).toMatch(/p-xl/);
  });
});
