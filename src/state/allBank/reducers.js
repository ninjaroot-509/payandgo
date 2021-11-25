const SET_ALLBANK = 'allBank/SET_ALLBANK';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_ALLBANK:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
