const SET_MYWALLET = 'myWallet/SET_MYWALLET';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_MYWALLET:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
