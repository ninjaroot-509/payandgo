import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_ALLWALLET = 'allWallet/SET_ALLWALLET';

const useAllWallets = () => {
  const [{ allWallet }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getAllwallet(token)

    if (response) {
      dispatch({
        type: SET_ALLWALLET,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_ALLWALLET,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [allWallet, isLoading, request];
};

export default useAllWallets;
