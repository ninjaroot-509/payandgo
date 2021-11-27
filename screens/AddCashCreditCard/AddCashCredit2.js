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
const {width, height} = Dimensions.get('window');

const AddCashCredit2 = ({ navigation, onPress, setCardInfo, goBack }) => {
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExp, setCardExp] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [billingAddress, setBillingAddress] = useState('');
  const [saveCard, setSaveCard] = useState(false);

  const dataCard = {
    cardName: cardName,
    cardNumber: cardNumber,
    cardExp: cardExp,
    cardCvv: cardCvv,
    billingAddress: billingAddress,
    saveCard: saveCard
  }

  const handleSubmit = () => {
    if (cardName != '' && cardNumber != '' && cardExp != '' && cardCvv != '' && billingAddress != '') {
      setCardInfo(dataCard)
      onPress()
    } else {
      alert("make sure! you complete all fields!")
    }
  }
  
  return (
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onPress={goBack} style={{marginHorizontal: 5}}>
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
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Card holder name'}
                  placeholderTextColor={'white'}
                  onChangeText={(cardName) => setCardName(cardName)}
                  value={cardName}
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Card number'}
                  placeholderTextColor={'white'}
                  onChangeText={(cardNumber) => setCardNumber(cardNumber)}
                  value={cardNumber}
                  style={styles.input}
                  keyboardType = 'numeric'
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center'}}>
                <View style={{flexDirection: 'row'}}>
                    <View style={{alignItems: 'center', padding: 8, alignItems: 'center'}}>
                        <TextInput
                            placeholder={'Exp. date'}
                            placeholderTextColor={'white'}
                            onChangeText={(cardExp) => setCardExp(cardExp)}
                            value={cardExp}
                            style={styles.input2}
                            keyboardType = 'numeric'
                            returnKeyType="next"
                            />
                    </View>
                    <View style={{alignItems: 'center', padding: 8, alignItems: 'center'}}>
                        <TextInput
                            placeholder={'CVV'}
                            placeholderTextColor={'white'}
                            onChangeText={(cardCvv) => setCardCvv(cardCvv)}
                            value={cardCvv}
                            style={styles.input2}
                            keyboardType = 'numeric'
                            returnKeyType="next"
                            />
                    </View>
                </View>
          </View>
            <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Add a billing address'}
                    placeholderTextColor={'white'}
                    onChangeText={(billingAddress) => setBillingAddress(billingAddress)}
                    value={billingAddress}
                    style={styles.input}
                    returnKeyType="next"
                />
            </View>
            <View style={{padding: 5}}>
                <TouchableOpacity onPress={()=> setSaveCard(!saveCard)} style={{flexDirection: 'row'}}>
                  <View style={{paddingRight: 10}}>
                      <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 5, borderColor: '#cacaca', alignItems: 'center', justifyContent: 'center'}}>
                        {(saveCard === true &&
                              <View style={{width: 10, height: 10, backgroundColor: '#FB9DB9', borderRadius: 2}} />
                          )}
                      </View>
                  </View>
                  <View>
                    <Text style={{
                      color: '#ffffff',
                      fontWeight: '700',
                      fontSize: 14,
                    }}>save card</Text>
                  </View>
                </TouchableOpacity>
            </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={handleSubmit} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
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
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010629',
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
  },
  header: {
    justifyContent: 'center',
    height: 76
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
  },
  input2: {
    width: width / 2.33,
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

export default AddCashCredit2;