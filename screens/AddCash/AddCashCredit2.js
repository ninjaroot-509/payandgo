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

const AddCashCredit2 = ({ navigation }) => {

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
        <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onpress={()=> navigation.goBack()} style={{marginHorizontal: 5}}>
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
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Card number'}
                  placeholderTextColor={'white'}
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center'}}>
                <View style={{flexDirection: 'row'}}>
                    <View style={{alignItems: 'center', padding: 8, alignItems: 'center'}}>
                        <TextInput
                            placeholder={'Exp. date'}
                            placeholderTextColor={'white'}
                            style={styles.input2}
                            returnKeyType="next"
                            />
                    </View>
                    <View style={{alignItems: 'center', padding: 8, alignItems: 'center'}}>
                        <TextInput
                            placeholder={'CVV'}
                            placeholderTextColor={'white'}
                            style={styles.input2}
                            returnKeyType="next"
                            />
                    </View>
                </View>
          </View>
            <View style={{alignItems: 'center', padding: 8}}>
                <TextInput
                    placeholder={'Add a billing address'}
                    placeholderTextColor={'white'}
                    style={styles.input}
                    returnKeyType="next"
                />
            </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('AddBill')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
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
    paddingVertical: 50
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
  }
});

export default AddCashCredit2;