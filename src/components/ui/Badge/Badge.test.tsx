import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Badge } from './Badge';

describe('Badge', () => {
  it('should render dark variant by default with caption typography', () => {
    render(<Badge>NestJS</Badge>);
    const badge = screen.getByText('NestJS');
    expect(badge.className).toMatch(/bg-surface-card/);
    expect(badge.className).toMatch(/text-caption/);
  });

  it('should render yellow uppercase variant for emphasis labels', () => {
    render(
      <Badge variant="yellow" uppercase>
        New
      </Badge>
    );
    const badge = screen.getByText('New');
    expect(badge.className).toMatch(/bg-primary/);
    expect(badge.className).toMatch(/text-caption-uppercase/);
    expect(badge.className).toMatch(/uppercase/);
  });
});
