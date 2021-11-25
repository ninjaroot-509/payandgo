const SET_ALLWALLET = 'allWallet/SET_ALLWALLET';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_ALLWALLET:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
