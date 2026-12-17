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
  expect(screen.getByRole('heading', { name: /India Transport Delays/i })).toBeInTheDocument();
  const downloads = screen.getAllByRole('link', { name: /download resume/i });
  downloads.forEach((a) => expect(a).toHaveAttribute('href', profile.resumePdf));
});

test('has the two featured pipeline projects and every project has a sticker', () => {
  expect(projects.filter((p) => p.featured)).toHaveLength(2);
  projects.forEach((p) => expect(p.sticker).toBeDefined());
});

test('placeholder repo links are not rendered as links', () => {
  render(<App />);
  expect(document.querySelector('a[href^="TODO"]')).toBeNull();
});
