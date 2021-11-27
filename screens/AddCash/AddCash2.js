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
import DropDownPicker from 'react-native-dropdown-picker';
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
import useAllWallets from '../../src/state/allWallet/hooks/useAllWallets';
import useMyWallets from '../../src/state/myWallet/hooks/useMyWallets';
import SelectDropdown from 'react-native-select-dropdown'
const {width, height} = Dimensions.get('window');

const AddCash2 = ({ navigation }) => {
  const [allWallet, isLoading, setAllWallet] = useAllWallets();
  const [myWallet, isLoadingmW, setMyWallet] = useMyWallets();

  useEffect(() => {
    if (!allWallet.list || allWallet.list.length === 0) {
      setAllWallet();
    }
  }, [allWallet?.list]);

  useEffect(() => {
    if (!myWallet.list || myWallet.list.length === 0) {
      setMyWallet();
    }
  }, [myWallet?.list]);

  if (allWallet?.list?.length !== 0) {
    return (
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
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Add Cash per wallet</Text>
                <Text style={{
                  fontWeight: '500',
                  color: '#ffffff',
                  fontSize: 14,
                }}>Please fill out the form to add funds on in your pay & go account.</Text>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
            <View >
              {(!isLoading &&
                <SelectDropdown
                defaultButtonText="Source of funds"
                buttonStyle={styles.input}
                dropdownStyle={{backgroundColor: '#313552', borderRadius: 12, elevation: 4}}
                rowTextStyle={{color: 'white'}}
                buttonTextStyle={{color: '#cacaca'}}
                data={allWallet?.list?.data}
                onSelect={(selectedItem, index) => {
                  console.log(selectedItem, index)
                }}
                buttonTextAfterSelection={(selectedItem, index) => {
                  // text represented after item is selected
                  // if data array is an array of objects then return selectedItem.property to render after item is selected
                  return selectedItem.name_wallet
                }}
                rowTextForSelection={(item, index) => {
                  // text represented for each item in dropdown
                  // if data array is an array of objects then return item.property to represent item in dropdown
                  return item.name_wallet
                }}
              />
              )}
              </View>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <View style={styles.input}>
              {(!isLoading &&
                <SelectDropdown
                defaultButtonText="Select the Account"
                buttonStyle={styles.input}
                dropdownStyle={{backgroundColor: '#313552', borderRadius: 12, elevation: 4}}
                rowTextStyle={{color: 'white'}}
                buttonTextStyle={{color: '#cacaca'}}
                data={allWallet?.list?.data}
                onSelect={(selectedItem, index) => {
                  console.log(selectedItem, index)
                }}
                buttonTextAfterSelection={(selectedItem, index) => {
                  // text represented after item is selected
                  // if data array is an array of objects then return selectedItem.property to render after item is selected
                  return selectedItem.name_wallet
                }}
                rowTextForSelection={(item, index) => {
                  // text represented for each item in dropdown
                  // if data array is an array of objects then return item.property to represent item in dropdown
                  return item.name_wallet
                }}
              />
              )}
              </View>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Enter the amount'}
                  placeholderTextColor={'white'}
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('AddCash3')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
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
  } else {
    return (
      <ActivityIndicator size="large" color="ffffff" />
    )
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#010629',
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
  },
  header: {
    justifyContent: 'center',
    height: 60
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
  }
});


const pickerSelectStyles = StyleSheet.create({
  inputIOS: {
    fontSize: 16,
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 4,
    color: 'white',
    paddingRight: 30, // to ensure the text is never behind the icon
  },
  inputAndroid: {
    fontSize: 16,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: '#ffffff',
    borderRadius: 8,
    color: 'white',
    paddingRight: 30, // to ensure the text is never behind the icon
  },
});

export default AddCash2;