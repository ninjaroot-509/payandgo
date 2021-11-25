import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_MYBANK = 'myBank/SET_MYBANK';

const useMyBanks = () => {
  const [{ myBank }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getMyBankData(token)

    if (response) {
      dispatch({
        type: SET_MYBANK,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_MYBANK,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [myBank, isLoading, request];
};

export default useMyBanks;
