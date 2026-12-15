import { renderToString } from 'react-dom/server';
import App, { type AppProps } from './App';

export function render(url: string, data: Omit<AppProps, 'initialPath'> = {}): string {
  const cleanPath = url.split('?')[0] || '/';
  return renderToString(<App initialPath={cleanPath} {...data} />);
}
