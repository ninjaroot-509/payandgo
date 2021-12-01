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
import SelectDropdown from 'react-native-select-dropdown'
import Signup4 from './Signup4'
const {width, height} = Dimensions.get('window');
 
const Signup = ({ navigation, email, password, phone, formattedValue, referalCode }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [genre, setGenre] = useState('');
  const [step, setStep] = useState(false);

  const handleNext = () => {
    if (firstName != '' && lastName != '' && genre != '' ) {
        setStep(true)
    } else {
      alert('all fields is require')
    }
  }
  const genres = ["male", "female"]

  if (step === false) {
    return (
      <ImageBackground
        // source={require('../assets/logo.png')}//changement du background image
        style={styles.backgroundImage}>
          <View style={styles.container}>
            <View style={{paddingVertical: 90, paddingHorizontal: 17}}>
              <View style={{alignItems: 'center', padding: 25}}>
                <View style={{width: width / 1.8, height: 3.5, backgroundColor: '#313552', justifyContent: 'center'}}>
                  <View style={{width: width / 3, height: 3.5, backgroundColor: '#B09DFB'}} />
                </View>
              </View>
              <View style={{paddingVertical: 20}}>
                  <Text style={{
                      fontWeight: '700',
                      color: '#ffffff',
                      fontSize: 24,
                    }}>Infos Personnel</Text>
              </View>
              <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Your firstname'}
                    placeholderTextColor={'white'}
                    onChangeText={(firstName) => setFirstName(firstName)}
                    value={firstName}
                    style={styles.input}
                    returnKeyType="next"
                  />
              </View>
              <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Your lastname'}
                    placeholderTextColor={'white'}
                    onChangeText={(lastName) => setLastName(lastName)}
                    value={lastName}
                    style={styles.input}
                    returnKeyType="next"
                  />
              </View>
              <View style={{alignItems: 'center', padding: 8}}>
            <View>
                <SelectDropdown
                defaultButtonText="Select your genre"
                buttonStyle={styles.input}
                dropdownStyle={{backgroundColor: '#313552', borderRadius: 12, elevation: 4}}
                rowTextStyle={{color: 'white'}}
                buttonTextStyle={{color: '#cacaca'}}
                data={genres}
                onSelect={(selectedItem, index) => {
                    setGenre(selectedItem)
                }}
                buttonTextAfterSelection={(selectedItem, index) => {
                  // text represented after item is selected
                  // if data array is an array of objects then return selectedItem.property to render after item is selected
                  return selectedItem
                }}
                rowTextForSelection={(item, index) => {
                  // text represented for each item in dropdown
                  // if data array is an array of objects then return item.property to represent item in dropdown
                  return item
                }}
              />
              </View>
            </View>
            </View>
            <View style={{alignItems: 'center', paddingVertical: 10, paddingHorizontal: 17}}>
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
      <Signup4 onPress={()=> setStep(false)} email={email} password={password} />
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

export default Signup;