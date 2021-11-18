import React from 'react';
import AppStart from './src/AppStart';
import { StateProvider } from './src/state';
import { INITIAL_STATE as USER_INITIAL_STATE } from './src/state/user/reducers';
import { INITIAL_STATE as BENEFICIARY_INITIAL_STATE } from './src/state/beneficiary/reducers';
import { INITIAL_STATE as TRANSACTION_INITIAL_STATE } from './src/state/transaction/reducers';
import { INITIAL_STATE as ACCOUNTINFO_INITIAL_STATE } from './src/state/accountInfo/reducers';
import reducers from './src/state/reducers';

const App = (props) => {
  const initialState = {
    user: USER_INITIAL_STATE,
    beneficiary: BENEFICIARY_INITIAL_STATE,
    transaction: TRANSACTION_INITIAL_STATE,
    accountInfo: ACCOUNTINFO_INITIAL_STATE,
  };

  return (
    <StateProvider initialState={initialState} reducer={reducers}>
      <AppStart />
    </StateProvider>
  );
};
export default App;
