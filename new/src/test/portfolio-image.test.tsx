import { fireEvent, render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { PortfolioImage } from '../components/atoms/PortfolioImage';

test('toont een toegankelijke placeholder als de afbeelding ontbreekt', (): void => {
  render(<PortfolioImage alt="Mijn kookaburra" aspectRatio="4 / 3" />);
  expect(
    screen.getByRole('img', {
      name: 'Afbeelding niet beschikbaar: Mijn kookaburra',
    }),
  ).toBeInTheDocument();
});

test('behoudt het afbeeldingskader bij een laadfout en herstelt bij een nieuwe bron', (): void => {
  const { rerender } = render(
    <PortfolioImage src="/oud.png" alt="Mijn vogel" aspectRatio="4 / 3" />,
  );
  const image: HTMLElement = screen.getByRole('img', { name: 'Mijn vogel' });
  const frame: HTMLElement | null = image.parentElement;
  expect(frame).toHaveStyle({ aspectRatio: '4 / 3' });
  fireEvent.error(image);
  expect(
    screen.getByRole('img', { name: 'Afbeelding niet beschikbaar: Mijn vogel' })
      .parentElement,
  ).toBe(frame);
  rerender(
    <PortfolioImage src="/nieuw.png" alt="Mijn vogel" aspectRatio="4 / 3" />,
  );
  expect(screen.getByRole('img', { name: 'Mijn vogel' })).toHaveAttribute(
    'src',
    '/nieuw.png',
  );
  rerender(
    <PortfolioImage src="/oud.png" alt="Mijn vogel" aspectRatio="4 / 3" />,
  );
  expect(screen.getByRole('img', { name: 'Mijn vogel' })).toHaveAttribute(
    'src',
    '/oud.png',
  );
});

test('verbergt decoratieve placeholders voor hulptechnologie', (): void => {
  render(<PortfolioImage alt="" aspectRatio="1 / 1" />);
  expect(screen.queryByRole('img')).not.toBeInTheDocument();
});
