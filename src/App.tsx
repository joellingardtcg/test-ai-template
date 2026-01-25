import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Counter from './components/Counter';

const App: React.FC = () => {
  return (
    <Router>
      <Switch>
        <Route exact path="/" component={Counter} />
      </Switch>
    </Router>
  );
};

export default App;