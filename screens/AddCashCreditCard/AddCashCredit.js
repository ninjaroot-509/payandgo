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
  ImageBackground,
  Platform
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
import AddCashCredit2 from './AddCashCredit2';
import BottomSheet from "react-native-gesture-bottom-sheet";
import Comfirm from './Comfirm'
const {width, height} = Dimensions.get('window');

const AddCashCredit = ({ navigation }) => {
  const bottomSheet = useRef();
  const [step, setStep] = useState('amount');
  const [stepTwo, setStepTwo] = useState(false);
  const [amount, setAmount] = useState('');
  const [cardInfo, setCardInfo] = useState([]);

  const handleOpen = () => {
    bottomSheet.current.show()
  }

  const CardSlide = [
    { 
      id: 1, 
      cardNumber: 473932920992992, 
      name: 'Jonh Doe',
    },
    { 
      id: 2, 
      cardNumber: 473892383992992, 
      name: 'Jonh Doe 2',
    },
    { 
      id: 3, 
      cardNumber: 479372832992992, 
      name: 'Jonh Doe 3',
    },
  ]
  

  if (step === 'amount') {
    return (
      <View style={styles.container}>
        <BottomSheet hasDraggableIcon ref={bottomSheet} height={255} sheetBackgroundColor={'#171B3A'} radius={20}>
          <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 20}}>
            <FlatList
                // style={{paddingHorizontal: 14}}
                  horizontal={false}
                  data={CardSlide.slice(0,2)}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={({ id }, index) => id}
                  renderItem={({ item }) => {
                    return (
                        <View style={{alignItems: 'center', justifyContent: 'center'}}>
                          <TouchableOpacity onPress={() => {
                            setCardInfo(item)
                            setStep('comfirm')
                          }} activeOpacity={0.8} style={{width: width / 1, borderBottomWidth: 0.7, borderTopWidth: 0.7, borderColor: '#B09DFB40', justifyContent: 'center', padding: 10}}>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                <View style={{justifyContent: 'center'}}>
                                  <View style={{flexDirection: 'row'}}>
                                    <View style={{justifyContent: 'center'}}>
                                      <AntDesign name="creditcard" size={30} style={{ color: '#B09DFB' }} />
                                    </View>
                                    <View style={{justifyContent: 'center', paddingHorizontal: 12}}>
                                      <Text style={{
                                          color: '#B09DFB',
                                          fontWeight: '700',
                                          fontSize: 18,
                                      }}>{item.name}</Text>
                                      <Text style={{
                                          color: '#B09DFB',
                                          fontWeight: '700',
                                          fontSize: 14,
                                      }}>{String(item?.cardNumber).substr(0, 4)}********</Text>
                                    </View>
                                  </View>
                                </View>
                                <View style={{justifyContent: 'center'}}>
                                  <AntDesign name="plus" size={18} style={{ color: '#B09DFB' }} />
                                </View>
                            </View>
                          </TouchableOpacity>
                        </View>
                    );
                  }}
              />
            
            
          </View>
          <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 5}}>
              <TouchableOpacity onPress={() => setStep('addcard')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                      <View>
                        <Text style={{
                            color: '#010629',
                            fontWeight: '700',
                            fontSize: 14,
                        }}>Add card</Text>
                      </View>
                      <View>
                        <AntDesign name="plus" size={18} style={{ color: '#010629' }} />
                      </View>
                  </View>
              </TouchableOpacity>
          </View>
        </BottomSheet>
      <View style={styles.header}>
      <View style={styles.headertitle}>
        <View style={{justifyContent: 'center'}}>
          <TouchableOpacity onPress={()=> navigation.goBack()} style={{marginHorizontal: 5}}>
              <AntDesign
                name="left"
                size={19}
                style={{ color: '#ffffff' }}
              />
            </TouchableOpacity>
        </View>
        </View>
      </View>
        <View style={{paddingHorizontal: 17}}>
          <View style={{paddingVertical: 20}}>
              <Text style={{
                  fontWeight: '700',
                  color: '#ffffff',
                  fontSize: 20,
                }}>Add Cash per credit or debit card</Text>
              <Text style={{
                fontWeight: '500',
                color: '#ffffff',
                fontSize: 16,
              }}>Please fill out the form to add funds on in your pay & go account.</Text>
          </View>
          <View style={{alignItems: 'center', padding: 8}}>
            <TextInput
                placeholder={'Enter the amount'}
                placeholderTextColor={'white'}
                onChangeText={(amount) => setAmount(amount)}
                value={amount}
                style={styles.input}
                keyboardType = 'numeric'
                returnKeyType="next"
              />
          </View>
        </View>
        <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
            <View style={{padding: 7}}>
              <TouchableOpacity onPress={() => {
                    if (amount != '') {
                      handleOpen()
                    } else {
                      alert("Enter your amount!")
                    }
                  }} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                <Text style={{
                  color: '#010629',
                  fontWeight: '700',
                  fontSize: 14,
                }}>Continue</Text>
              </TouchableOpacity>
            </View>
            
          </View>
      </View>
    );
  } else if (step === 'addcard') {
    return (
      <AddCashCredit2 onPress={()=> setStep('comfirm')} goBack={()=> setStep('amount')} setCardInfo={setCardInfo} />
    )
  } else if (step === 'comfirm') {
    return (
        <Comfirm amount={amount} onPress={()=> setStep('amount')} cardInfo={cardInfo} />
    )
  }
}

export default AddCashCredit;


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010629',
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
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

