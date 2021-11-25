import userReducer from './user/reducers';
import beneficiaryReducer from './beneficiary/reducers';
import transactionReducer from './transaction/reducers';
import accountInfoReducer from './accountInfo/reducers';
import allWalletReducer from './allWallet/reducers';
import allBankReducer from './allBank/reducers';
import myWalletReducer from './myWallet/reducers';
import myBankReducer from './myBank/reducers';

export default ({ user, beneficiary, transaction, accountInfo, allWallet, allBank, myWallet, myBank }, action) => ({
  user: userReducer(user, action),
  beneficiary: beneficiaryReducer(beneficiary, action),
  transaction: transactionReducer(transaction, action),
  accountInfo: accountInfoReducer(accountInfo, action),
  allWallet: allWalletReducer(allWallet, action),
  allBank: allBankReducer(allBank, action),
  myWallet: myWalletReducer(myWallet, action),
  myBank: myBankReducer(myBank, action),
});
