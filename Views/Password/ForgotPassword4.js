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

const ForgotPassword4 = ({ navigation }) => {

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
          <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 20}}>
            <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                    }}>We have just sent you a 4 digit code by sms, which will allow you to reset your password.</Text>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'xxxxxx'}
                  placeholderTextColor={'white'}
                  keyboardType = 'numeric'
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{paddingHorizontal: 3}}>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{flexDirection: 'row'}}>
                <Text style={{
                  fontWeight: '500',
                  color: '#ffffff',
                  fontSize: 14,
                }}>Didn't receive a text message?</Text>
                <Text style={{
                  fontWeight: '500',
                  color: '#6BC9F1',
                  fontSize: 14,
                  marginHorizontal: 5
                }}>Request a new code</Text>
              </TouchableOpacity>
            </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('NewPassword')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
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
    paddingVertical: 180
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

export default ForgotPassword4;