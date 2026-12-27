import { render } from 'preact';
import 'fiui/theme.css';
import './styles/global.css';
import { App } from './App';

const root = document.getElementById('app');
if (!root) {
  throw new Error('Missing #app mount node');
}

render(<App />, root);
