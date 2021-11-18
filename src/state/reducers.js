import userReducer from './user/reducers';
import beneficiaryReducer from './beneficiary/reducers';
import transactionReducer from './transaction/reducers';
import accountInfoReducer from './accountInfo/reducers';

export default ({ user, beneficiary, transaction, accountInfo }, action) => ({
  user: userReducer(user, action),
  beneficiary: beneficiaryReducer(beneficiary, action),
  transaction: transactionReducer(transaction, action),
  accountInfo: accountInfoReducer(accountInfo, action),
});
