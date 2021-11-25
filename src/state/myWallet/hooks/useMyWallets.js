import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_MYWALLET = 'myWallet/SET_MYWALLET';

const useBeneficiaries = () => {
  const [{ myWallet }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getMyWallet(token)

    if (response) {
      dispatch({
        type: SET_MYWALLET,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_MYWALLET,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [myWallet, isLoading, request];
};

export default useBeneficiaries;
