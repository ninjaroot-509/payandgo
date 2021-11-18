import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_TRANSACTION = 'transaction/SET_TRANSACTION';

const useBeneficiaries = () => {
  const [{ transaction }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getMytransactions(token)

    if (response) {
      dispatch({
        type: SET_TRANSACTION,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_TRANSACTION,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [transaction, isLoading, request];
};

export default useBeneficiaries;
