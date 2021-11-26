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
import ChooseRecipient from '../Recipient/ChooseRecipient'
const {width, height} = Dimensions.get('window');

const TransferFund = ({ navigation }) => {
  const [step, setStep] = useState(false);
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');

  

  if (step === false) {
    return (
      <ImageBackground
        // source={require('../assets/logo.png')}//changement du background image
        style={styles.backgroundImage}>
          <View style={styles.container}>
          <View style={styles.header}>
          <View style={styles.headertitle}>
            <View style={{justifyContent: 'center'}}>
              <TouchableOpacity style={{marginHorizontal: 5}}>
                  <AntDesign
                    name="left"
                    size={19}
                    style={{ color: '#ffffff' }}
                  />
                </TouchableOpacity>
            </View>
            <View style={{justifyContent: 'center'}}>
                  <Text style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 20,
                          textAlign: 'left'
                      }}>Transfer funds</Text>
                    </View>
            <View style={{width: 20, height: 20}}></View>
            </View>
          </View>
            <View style={{paddingHorizontal: 17}}>
              <View style={{paddingVertical: 20}}>
                  <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                  }}>Please fill out the form to transfer your funds.</Text>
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
              <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Add notes..'}
                    placeholderTextColor={'white'}
                    onChangeText={(note) => setNote(note)}
                    value={note}
                    multiline={true}
                    numberOfLines={10}
                    style={{
                      width: width / 1.1,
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
                      height: 145, 
                      textAlignVertical: 'top',
                      color: 'white'
                    }}
                    returnKeyType="next"
                  />
              </View>
              <View style={{}}>
                  <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                  }}>Pay&Go Transaction Limit is $USD 500</Text>
              </View>
            </View>
            <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
                <View style={{padding: 7}}>
                  <TouchableOpacity onPress={() => {
                      if (amount != '' && note != '') {
                        setStep(true)
                      } else {
                        alert("complete all fields")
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
        </ImageBackground>
    );
  } else {
    return (
      <ChooseRecipient amount={amount} note={note} />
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
    flex: 1
  },
  header: {
    justifyContent: 'center',
    paddingVertical: 40
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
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

export default TransferFund;