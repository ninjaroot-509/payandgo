const SET_ACCOUNTINFO = 'accountInfo/SET_ACCOUNTINFO';

export const INITIAL_STATE = {
  details: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_ACCOUNTINFO:
      return {
        ...state,
        details: action.payload,
      };
    default:
      return state;
  }
};
