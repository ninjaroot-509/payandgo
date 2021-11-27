import React, { useState, useEffect, useRef } from 'react';
import {
  SafeAreaView,
  View,
  StatusBar,
  StyleSheet,
  ActivityIndicator,
  Animated,
  Dimensions,
  FlatList,
  TouchableWithoutFeedback,
  TouchableOpacity,
  Image,
  TextInput,
  AsyncImage,
  Text,
  SearchBar,
  Platform,
  ImageBackground
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useScrollToTop } from '@react-navigation/native';
import { FontAwesome } from 'react-native-vector-icons';
import { MaterialCommunityIcons } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import Constants from 'expo-constants';
import { FontAwesome5 } from 'react-native-vector-icons';
import { Ionicons } from 'react-native-vector-icons';
import { Entypo } from 'react-native-vector-icons';
// or any pure javascript modules available in npm
import { Card } from 'react-native-paper';
import httpRequest from '../../Components/Common/HttpRequests';
import { getToken } from '../../Components/Common/Auth/Sessions';
import Modal from 'react-native-modal';
import useAccountInfo from '../../src/state/accountInfo/hooks/useAccountInfo';
import useTransaction from '../../src/state/transaction/hooks/useTransaction';
const {width, height} = Dimensions.get('window');

const AddCash5 = ({ navigation, amount, note, beneficiaire, onPress }) => {
  const [accountInfo, isLoadingA, setAccountInfo] = useAccountInfo();
  const [transaction, isLoadingT, setTransaction] = useTransaction();
    const [load, setLoad] = useState(false);
    const [pin, setPin] = useState('')
    const [errorr, setErrorr] = useState('')
    const [openModal, setOpenModal] = useState(false);
    const [openModalResultSucc, setOpenModalResultSucc] = useState(false);
    const [openModalResultErr, setOpenModalResultErr] = useState(false);
    

    const handleSubmit = async () => {
        if (amount != '' && note != '' && beneficiaire != '' && pin != '') {
          if (load === false) {
            setLoad(true);
            const token = await getToken()
            httpRequest.postProcessPeerToPeer(token, note, amount, beneficiaire.id, pin).then((res)=> {
                setLoad(false);
                setOpenModal(true)
                if (res.success === true) {
                    setOpenModalResultSucc(true)
                    setErrorr(res.message)
                }
                if (res.success === false) {
                    setOpenModalResultErr(true)
                    setErrorr(res.message)
                }
                setAccountInfo()
                setTransaction()
            }).catch((err)=> {
                setLoad(false);
                alert(err)
                setAccountInfo()
                setTransaction()
            })
          }
        } else {
          alert('complete all fields!');
          setOpenModal(false)
        }
      };

  return (
    <View style={styles.container}>
        <Modal
          isVisible={openModal}
          onRequestClose={() => {
            setOpenModal(false);
          }}
          onBackButtonPress={() => {
            setOpenModal(false);
          }}>
          <View
            style={{
              backgroundColor: '#313552',
              height: 230,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
            <View style={{ paddingVertical: 15, alignItems: 'center', width: width / 1.4 }}>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '500',
                  color: '#ffffff',
                }}>
                Are you sure you want to make that {amount}HTG deposit to your account?
              </Text>
            </View>
            <View style={{}}>  
                <View
                style={{
                }}>
                <TouchableOpacity
                onPress={handleSubmit}
                    style={{
                    margin: 5,
                    backgroundColor: load? '#cacaca' : '#FB9DB9',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#010629', fontWeight: '700', fontSize: 16 }}>Yes, proceed</Text>
                </TouchableOpacity>
                </View>
                <View
                style={{
                }}>
                <TouchableOpacity
                onPress={()=> load? null : setOpenModal(false)}
                    style={{
                    margin: 5,
                    borderColor: '#FB9DB9',
                    borderWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#FB9DB9', fontWeight: '700', fontSize: 16 }}>No, i'm not sure</Text>
                </TouchableOpacity>
                </View>
            </View>
          </View>
        </Modal>
        <Modal
          isVisible={openModalResultSucc}
          onRequestClose={() => {
            setOpenModalResultSucc(false);
          }}
          onBackButtonPress={() => {
            setOpenModalResultSucc(false);
          }}>
          <View
            style={{
              backgroundColor: '#313552',
              height: 230,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
                <View style={{paddingVertical: 8}}>
                    <Image style={{
                        width: 100,
                        height: 80,
                    }} 
                    source={require('../../assets/addmoney2.png')}/>
                </View>
            <View style={{ paddingVertical: 10, alignItems: 'center', width: width / 1.4 }}>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '500',
                  color: '#ffffff',
                }}>
                {errorr}
              </Text>
            </View>
            <View style={{}}>  
                <View
                style={{
                }}>
                <TouchableOpacity
                onPress={()=> navigation.navigate('SplashScreen')}
                    style={{
                    margin: 5,
                    backgroundColor: load? '#cacaca' : '#6BF1B9',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#010629', fontWeight: '700', fontSize: 16 }}>Okay, I got it</Text>
                </TouchableOpacity>
                </View>
            </View>
          </View>
        </Modal>
        <Modal
          isVisible={openModalResultErr}
          onRequestClose={() => {
            setOpenModalResultErr(false);
          }}
          onBackButtonPress={() => {
            setOpenModalResultErr(false);
          }}>
          <View
            style={{
              backgroundColor: '#313552',
              height: 230,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
                <View style={{paddingVertical: 8}}>
                    <Image style={{
                        width: 100,
                        height: 80,
                    }} 
                    source={require('../../assets/addmoney2.png')}/>
                </View>
            <View style={{ paddingVertical: 10, alignItems: 'center', width: width / 1.4 }}>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '500',
                  color: '#ffffff',
                }}>
                {errorr}
              </Text>
            </View>
            <View style={{}}>  
                <View
                style={{
                }}>
                <TouchableOpacity
                onPress={()=> navigation.navigate('TransferFund')}
                    style={{
                    margin: 5,
                    backgroundColor: load? '#cacaca' : '#F16B6B',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#010629', fontWeight: '700', fontSize: 16 }}>Okay, I got it</Text>
                </TouchableOpacity>
                </View>
            </View>
          </View>
        </Modal>
    <View style={styles.header}>
    <View style={styles.headertitle}>
        <View style={{justifyContent: 'center'}}>
        <TouchableOpacity onPress={onPress} style={{marginHorizontal: 5}}>
            <AntDesign
                name="left"
                size={19}
                style={{ color: '#ffffff' }}
            />
            </TouchableOpacity>
        </View>
        </View>
    </View>
        <View style={{paddingHorizontal: 17, paddingVertical: 50}}>
        <View style={{paddingVertical: 20}}>
            <Text style={{
                fontWeight: '500',
                color: '#ffffff',
                fontSize: 16,
                }}>In order to confirm the transaction the transaction, please enter your PIN code</Text>
        </View>
        <View style={{alignItems: 'center', padding: 8}}>
            <TextInput
                placeholder={'6 digits pin code'}
                placeholderTextColor={'white'}
                onChangeText={(pin) => setPin(pin)}
                value={pin}
                keyboardType = 'numeric'
                style={styles.input}
                returnKeyType="next"
            />
        </View>
        <View style={{alignItems: 'center', paddingTop: 45, paddingHorizontal: 17}}>
            <View style={{padding: 7}}>
                <TouchableOpacity onPress={()=> {
                    if (pin !== '') {
                        setOpenModal(true)
                    } else {
                        alert('Enter your pin')
                    }
                }} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: load? '#cacaca' : '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                }}>Continue</Text>
                </TouchableOpacity>
            </View>
            
            </View>
        </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
    backgroundColor: '#010629'
  },
  header: {
    justifyContent: 'center',
    height: 70
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
  },
  input: {
    width: width / 1.1,
    height: 50,
    padding: 12,
    borderRadius: 7,
    backgroundColor: '#313552',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,

    elevation: 3,
    color: 'white'
  }
});

export default AddCash5;