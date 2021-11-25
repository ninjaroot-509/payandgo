import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_ALLBANK = 'allBank/SET_ALLBANK';

const useAllBanks = () => {
  const [{ allBank }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getAllbank(token)

    if (response) {
      dispatch({
        type: SET_ALLBANK,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_ALLBANK,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [allBank, isLoading, request];
};

export default useAllBanks;
