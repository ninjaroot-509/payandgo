import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_ACCOUNTINFO = 'accountInfo/SET_ACCOUNTINFO';

const useAccountInfo = () => {
  const [{ accountInfo }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getAccountInfo(token)

    if (response) {
      dispatch({
        type: SET_ACCOUNTINFO,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_ACCOUNTINFO,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [accountInfo, isLoading, request];
};

export default useAccountInfo;
