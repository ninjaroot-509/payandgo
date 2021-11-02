import React from 'react';
import AppStart from './src/AppStart';
import { StateProvider } from './src/state';
import { INITIAL_STATE as USER_INITIAL_STATE } from './src/state/user/reducers';
import reducers from './src/state/reducers';

const App = (props) => {
  const initialState = {
    user: USER_INITIAL_STATE,
  };

  return (
    <StateProvider initialState={initialState} reducer={reducers}>
      <AppStart />
    </StateProvider>
  );
};
export default App;
