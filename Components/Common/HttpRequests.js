import axios from 'axios';
import {
  getToken,
  // removeUserSession
} from './Auth/Sessions';

const url = 'https://mypayandgo.com/api/';
const config = { headers: { 'Content-Type': 'application/json' } };
  // const token = getToken()

  // if (token) config.headers['Authorization'] = `Bearer ${token}`

//parti GET
const getMyWallet = (token) =>
  axios.get(`${url}v1/myWallet`, 
  {
    headers: {
        'authorization': `Bearer ${token}`,
        'Accept' : 'application/json',
        'Content-Type': 'application/json'
    }
  }).then((res) => res.data);

const getMytransactions = (token) => axios.get(`${url}v1/mytransactions`, 
  {
    headers: {
        'authorization': `Bearer ${token}`,
        'Accept' : 'application/json',
        'Content-Type': 'application/json'
    }
  }).then((res) => res.data);

const getMyBeneficiaries = (token) => axios.get(`${url}v1/myBeneficiaries`,
{
  headers: {
      'authorization': `Bearer ${token}`,
      'Accept' : 'application/json',
      'Content-Type': 'application/json'
  }
}).then((res) => res.data);

const getMyBankData = (token) => axios.get(`${url}v1/myBankData`, 
{
  headers: {
      'authorization': `Bearer ${token}`,
      'Accept' : 'application/json',
      'Content-Type': 'application/json'
  }
}).then((res) => res.data);

const getAccountInfo = (token) =>
  axios.get(`${url}v1/accountInfo`, 
  {
    headers: {
        'authorization': `Bearer ${token}`,
        'Accept' : 'application/json',
        'Content-Type': 'application/json'
    }
  }).then((res) => res.data);

const getAllbank = (token) => axios.get(`${url}v1/allbank`, 
{
  headers: {
      'authorization': `Bearer ${token}`,
      'Accept' : 'application/json',
      'Content-Type': 'application/json'
  }
}).then((res) => res.data);

const getAllwallet = (token) => axios.get(`${url}v1/allwallet`, 
{
  headers: {
      'authorization': `Bearer ${token}`,
      'Accept' : 'application/json',
      'Content-Type': 'application/json'
  }
}).then((res) => res.data);

const getProfilUser = (token) => axios.get(`${url}v1/profilUser`, 
{
  headers: {
      'authorization': `Bearer ${token}`,
      'Accept' : 'application/json',
      'Content-Type': 'application/json'
  }
}).then((res) => res.data);
//parti POST
const postRegistration = (email, country_users, firstname, phone_numbert, lastname, account_numbert_wallet, gender_users, password, password_confirmation) => 
  axios.post(`${url}saveRegistration`,
      JSON.stringify({
        email: email,
        country_users: country_users,
        firstname: firstname,
        phone_numbert: phone_numbert,
        lastname: lastname,
        account_numbert_wallet: account_numbert_wallet,
        gender_users: gender_users,
        password: password,
        password_confirmation: password_confirmation
      }),
      config
    ).then((res) => res.data);

const postLogin = (email, password) => 
    axios.post(`${url}v1/savePin`,
        JSON.stringify({
          email: email,
          password: password,
        }),
        config
      ).then((res) => res.data);

const postSavePin = (pin_account) => 
      axios.post(`${url}saveRegistration`,
          JSON.stringify({
            pin_account: pin_account
          }),
          config
        ).then((res) => res.data);

const postProcessPeerToPeer = (token, note, amount, beneficiaire, pin) => 
        axios.post(`${url}v1/processpeertopeer`,
            JSON.stringify({
              code: 'TP2',
              beneficiaire: beneficiaire,
              amount: amount,
              note: note,
              pin: pin
            }),
            {
              headers: {
                  'authorization': `Bearer ${token}`,
                  'Accept' : 'application/json',
                  'Content-Type': 'application/json'
              }
            }).then((res) => res.data);

const postSaveBeneficiaires = (name_beneficiaires, prenom_beneficaires, phone_numbert, relations_existant) => 
          axios.post(`${url}v1/saveBeneficiaires`,
              JSON.stringify({
                name_beneficiaires: name_beneficiaires,
                prenom_beneficaires: prenom_beneficaires,
                phone_numbert: phone_numbert,
                relations_existant: relations_existant,
              }),
              config
            ).then((res) => res.data);

const postAddAccountBeneficiares = (beneficiaire_id, name, wallet_type, account_number, account_type, phone_number, bank_type, bank_id, bank_number, currency_id) => 
            axios.post(`${url}v1/addAccountBeneficiares`,
                JSON.stringify({
                  beneficiaire_id: beneficiaire_id,
                  name: name,
                  wallet_type: wallet_type,
                  account_number: account_number,
                  account_type: account_type,
                  phone_number: phone_number,
                  bank_type: bank_type,
                  bank_id: bank_id,
                  bank_number: bank_number,
                  currency_id: currency_id
                }),
                config
              ).then((res) => res.data);

const postRemoveAccountBeneficiares = (account_id, beneficiaire_id) => 
              axios.post(`${url}v1/removeAccountBeneficiares`,
                  JSON.stringify({
                    account_id: account_id,
                    beneficiaire_id: beneficiaire_id,
                  }),
                  config
                ).then((res) => res.data);

const postSaveKontBank = (name_compte_connected, prenom_compte_connected, numero_compte_clients, compte_gourdes, bank_type, bank_id) => 
                axios.post(`${url}v1/saveKontBank`,
                    JSON.stringify({
                      name_compte_connected: name_compte_connected,
                      prenom_compte_connected: prenom_compte_connected,
                      numero_compte_clients: numero_compte_clients,
                      compte_gourdes: compte_gourdes,
                      bank_type: bank_type,
                      bank_id: bank_id,
                    }),
                    config
                  ).then((res) => res.data);

const postSaveKontWallet = (name, phone_number, wallet_type) => 
                  axios.post(`${url}v1/saveKontWallet`,
                      JSON.stringify({
                        name: name,
                        phone_number: phone_number,
                        wallet_type: wallet_type,
                      }),
                      config
                    ).then((res) => res.data);

        
export default {
  getMytransactions,
  getMyBeneficiaries,
  getMyBankData,
  getAccountInfo,
  getAllbank,
  getAllwallet,
  getProfilUser,
  getMyWallet,
  postRegistration,
  postLogin,
  postSavePin,
  postProcessPeerToPeer,
  postSaveBeneficiaires,
  postAddAccountBeneficiares,
  postRemoveAccountBeneficiares,
  postSaveKontBank,
  postSaveKontWallet
};
