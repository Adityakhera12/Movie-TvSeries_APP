import React from 'react';
import ReactDOM from 'react-dom';
import './index.css';
import App from './App';
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import { createMuiTheme, ThemeProvider } from '@material-ui/core/styles';
import CssBaseline from '@material-ui/core/CssBaseline'; 


const theme = createMuiTheme({
  palette: {
    type: 'dark', 
    background: {
      default: '#121212', 
      paper: '#1e1e1e',
    },
    primary: {
      main: '#ff4081', 
    },
  },
});

ReactDOM.render(
  <ThemeProvider theme={theme}>
    <CssBaseline /> {}
    <App />
  </ThemeProvider>,
  document.getElementById('root')
);

serviceWorkerRegistration.register();
