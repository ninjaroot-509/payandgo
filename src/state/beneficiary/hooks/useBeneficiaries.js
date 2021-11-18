import { useState } from 'react';
import { useStateValue } from '../../index';
import httpRequest from '../../../../Components/Common/HttpRequests';
import { getToken } from '../../../../Components/Common/Auth/Sessions';

const SET_BENEFICIARY = 'beneficiary/SET_BENEFICIARY';

const useBeneficiaries = () => {
  const [{ beneficiary }, dispatch] = useStateValue();
  const [isLoading, setIsLoading] = useState(false);

  const request = async () => {
    setIsLoading(true);

    const token = await getToken()
    const response = await httpRequest.getMyBeneficiaries(token)

    if (response) {
      dispatch({
        type: SET_BENEFICIARY,
        payload: response,
      });
    } else {
      const err = [];
      dispatch({
        type: SET_BENEFICIARY,
        payload: err,
      });
    }
    setIsLoading(false);
  };

  return [beneficiary, isLoading, request];
};

export default useBeneficiaries;
