import React from 'react';
import AppStart from './src/AppStart';
import { StateProvider } from './src/state';
import { INITIAL_STATE as USER_INITIAL_STATE } from './src/state/user/reducers';
import { INITIAL_STATE as BENEFICIARY_INITIAL_STATE } from './src/state/beneficiary/reducers';
import { INITIAL_STATE as TRANSACTION_INITIAL_STATE } from './src/state/transaction/reducers';
import { INITIAL_STATE as ACCOUNTINFO_INITIAL_STATE } from './src/state/accountInfo/reducers';
import { INITIAL_STATE as ALLWALLET_INITIAL_STATE } from './src/state/allWallet/reducers';
import { INITIAL_STATE as ALLBANK_INITIAL_STATE } from './src/state/allBank/reducers';
import { INITIAL_STATE as MYWALLET_INITIAL_STATE } from './src/state/myWallet/reducers';
import { INITIAL_STATE as MYBANK_INITIAL_STATE } from './src/state/myBank/reducers';
import reducers from './src/state/reducers';

const App = (props) => {
  const initialState = {
    user: USER_INITIAL_STATE,
    beneficiary: BENEFICIARY_INITIAL_STATE,
    transaction: TRANSACTION_INITIAL_STATE,
    accountInfo: ACCOUNTINFO_INITIAL_STATE,
    allWallet: ALLWALLET_INITIAL_STATE,
    allBank: ALLBANK_INITIAL_STATE,
    myWallet: MYWALLET_INITIAL_STATE,
    myBank: MYBANK_INITIAL_STATE,
  };

  return (
    <StateProvider initialState={initialState} reducer={reducers}>
      <AppStart />
    </StateProvider>
  );
};
export default App;
