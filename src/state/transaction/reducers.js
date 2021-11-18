const SET_TRANSACTION = 'transaction/SET_TRANSACTION';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_TRANSACTION:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
