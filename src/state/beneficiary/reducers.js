const SET_BENEFICIARY = 'beneficiary/SET_BENEFICIARY';

export const INITIAL_STATE = {
  list: null,
};

export default (state = INITIAL_STATE, action) => {
  switch (action.type) {
    case SET_BENEFICIARY:
      return {
        ...state,
        list: action.payload,
      };
    default:
      return state;
  }
};
