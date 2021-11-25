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
const {width, height} = Dimensions.get('window');
import PhoneInput from 'react-native-phone-number-input';

const AddCash3 = ({ navigation }) => {
const phoneInput = useRef(null);

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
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
          <View style={{justifyContent: 'center'}}>
                <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 20,
                        textAlign: 'left'
                    }}>Add cash</Text>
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
                }}>In order to proceed with the transaction, please enter the phone number, email address or account number for your source of funds.</Text>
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
                defaultValue={''}
                defaultCode="HT"
                layout="first"
                // onChangeText={(text) => {
                //   setPhone(text);
                // }}
                // onChangeFormattedText={(text) => {
                //   setFormattedValue(text);
                // }}
                // autoFocus
              />
            </View>            
            <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <View style={{flexDirection: 'row', paddingVertical: 7}}>
                <View style={{justifyContent: 'center'}}>
                    <View style={{width: width / 2.47, height: 1, backgroundColor: '#B09DFB'}}/>
                </View>
                <View style={{paddingHorizontal: 9, justifyContent: 'center'}}>
                    <Text
                    style={{
                        color: '#B09DFB',
                        fontWeight: '700',
                        fontSize: 14,
                    }}>or</Text>
                </View>
                <View style={{justifyContent: 'center'}}>
                    <View style={{width: width / 2.47, height: 1, backgroundColor: '#B09DFB'}}/>
                </View>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Email'}
                  placeholderTextColor={'white'}
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
          </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('AddCash4')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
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
  }
});

export default AddCash3;