import axios from 'axios';
import {
  getToken,
  // removeUserSession
} from './Auth/Sessions';

const url = 'https://cool.com/api/';
const config = { headers: { 'Content-Type': 'application/json' } };

const getProfile = (pk) =>
  axios.get(`${url}profile/?pk=${pk}`, config).then((res) => res.data);
//parti POST
const postInfo = (pk, last_name, first_name) =>
  axios
    .post(
      `${url}info-user/?pk=${pk}`,
      JSON.stringify({
        last_name: last_name,
        first_name: first_name,
      }),
      config
    )
    .then((res) => res.data);

export default {
  postInfo,
  getProfile,
};
