import userReducer from './user/reducers';

export default ({ user }, action) => ({
  user: userReducer(user, action),
});
