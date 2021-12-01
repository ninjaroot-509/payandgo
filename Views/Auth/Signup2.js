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
import PhoneInput from 'react-native-phone-number-input';
import Signup3 from './Signup3.1'
const {width, height} = Dimensions.get('window');

const Signup2 = ({ navigation, email, password }) => {
    const phoneInput = useRef(null);
    const [phone, setPhone] = useState('');
    const [formattedValue, setFormattedValue] = useState('');
    const [referalCode, setReferalCode] = useState('');
    const [step, setStep] = useState(false);

    const handleNext = () => {
      if (phone != '' && formattedValue != '' ) {
        setStep(true)
      } else {
        alert('all fields is require')
      }
    }

    if (step === false) {
      return (
        <ImageBackground
          // source={require('../assets/logo.png')}//changement du background image
          style={styles.backgroundImage}>
            <View style={styles.container}>
              <View style={{paddingVertical: 90, paddingHorizontal: 17}}>
                <View style={{alignItems: 'center', paddingBottom: 100}}>
                  <View style={{width: width / 1.8, height: 3.5, backgroundColor: '#313552', justifyContent: 'center'}}>
                    <View style={{width: width / 5, height: 3.5, backgroundColor: '#B09DFB'}} />
                  </View>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <PhoneInput
                    containerStyle={{
                      width: width / 1.1,
                      height: 50,// J'ai changé pour quon que le +33 sois bien visible 
                      backgroundColor: '#313552',
                      borderRadius: 7
                    }}
                    textContainerStyle={{ backgroundColor: '#313552', color: 'white', borderRadius: 7 }}
                    textInputStyle={{ color: 'white' }}
                    codeTextStyle={{ color: 'white' }}
                    flagButtonStyle={{ color: 'white' }}
                    ref={phoneInput}
                    defaultValue={phone}
                    defaultCode="HT"
                    layout="first"
                    onChangeText={(phone) => {
                      setPhone(phone);
                    }}
                    onChangeFormattedText={(text) => {
                      setFormattedValue(text);
                    }}
                    // autoFocus
                  />
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                  <TextInput
                      placeholder={'Referal code'}
                      placeholderTextColor={'white'}
                      onChangeText={(referalCode) => setReferalCode(referalCode)}
                      value={referalCode}
                      style={styles.input}
                      returnKeyType="next"
                    />
                </View>
              </View>
              <View style={{alignItems: 'center', paddingHorizontal: 17}}>
                  <View style={{padding: 7}}>
                    <TouchableOpacity onPress={handleNext} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                      <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                      }}>Next</Text>
                    </TouchableOpacity>
                  </View>
                </View>
            </View>
          </ImageBackground>
      );
    } else {
      return (
        <Signup3 onPress={()=> setStep(false)} email={email} password={password} phone={phone} formattedValue={formattedValue} referalCode={referalCode} />
      )
    }
};

const styles = StyleSheet.create({
  backgroundImage: {
    flex: 1,
    width: width,
    height: height + height / 1.5,
    resizeMode: 'contain',
    opacity: 1,
    backgroundColor: '#010629'
  },
  container: {
    flex: 1,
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

export default Signup2;