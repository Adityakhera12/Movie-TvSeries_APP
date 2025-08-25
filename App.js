import { BrowserRouter, Route, Switch } from "react-router-dom";
import "./App.css";
import Header from "./components/Header/Header";
import SimpleBottomNavigation from "./components/MainNav";
import Movies from "./Pages/Movies/Movies";
import Series from "./Pages/Series/Series";
import Trending from "./Pages/Trending/Trending";
import Search from "./Pages/Search/Search";
import { Container } from "@material-ui/core";
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles((theme) => ({
  container: {
    backgroundColor: theme.palette.background.paper, // Uses theme background
    padding: theme.spacing(2),
    borderRadius: theme.shape.borderRadius,
    animation: 'slideInContainer 0.8s ease-out', // Slide-in animation for content
    transition: 'opacity 0.5s ease', // Smooth opacity for route changes
  },
  '@keyframes slideInContainer': {
    from: { transform: 'translateX(-30px)', opacity: 0 },
    to: { transform: 'translateX(0)', opacity: 1 },
  },
}));

function App() {
  const classes = useStyles();
  return (
    <BrowserRouter>
      <Header />
      <div className="app">
        <Container className={classes.container}>
          <Switch>
            <Route path="/" component={Trending} exact />
            <Route path="/movies" component={Movies} />
            <Route path="/series" component={Series} />
            <Route path="/search" component={Search} />
          </Switch>
        </Container>
      </div>
      <SimpleBottomNavigation />
    </BrowserRouter>
  );
}

export default App;