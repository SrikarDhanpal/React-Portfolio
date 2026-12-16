import { render, screen } from '@testing-library/react';
import App from './App';
import { profile, projects } from './data/portfolio';

beforeAll(() => {
  window.matchMedia = window.matchMedia || (() => ({ matches: true, addListener() {}, removeListener() {} }));
});

test('renders the hero, featured Airflow project and resume download', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(profile.name);
  expect(screen.getByRole('heading', { name: /RAG Knowledge Base Ingestion Pipeline/i })).toBeInTheDocument();
  const downloads = screen.getAllByRole('link', { name: /download resume/i });
  downloads.forEach((a) => expect(a).toHaveAttribute('href', profile.resumePdf));
});

test('shows 7–8 main projects with exactly one featured', () => {
  expect(projects.length).toBeGreaterThanOrEqual(7);
  expect(projects.length).toBeLessThanOrEqual(8);
  expect(projects.filter((p) => p.featured)).toHaveLength(1);
});

test('placeholder repo links are not rendered as links', () => {
  render(<App />);
  expect(document.querySelector('a[href^="TODO"]')).toBeNull();
});
