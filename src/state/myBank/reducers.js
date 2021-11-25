const SET_MYBANK = 'myBank/SET_MYBANK';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_MYBANK:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
