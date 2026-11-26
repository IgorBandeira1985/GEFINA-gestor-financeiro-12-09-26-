import ReactDOM from 'react-dom/client';

import App from './App.tsx'

const container = document.querySelector('div');

if (container) {
    const root = ReactDOM.createRoot(container);

    root.render(<App />)
};
