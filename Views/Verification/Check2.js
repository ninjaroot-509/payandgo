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

const Check2 = ({ navigation }) => {

  return (
    <ImageBackground
    //   source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
            <View style={{alignItems: 'center', paddingTop: 70}}>
              <View style={{width: width / 1.8, height: 3.5, backgroundColor: '#313552', justifyContent: 'center'}}>
                <View style={{width: width / 5, height: 3.5, backgroundColor: '#B09DFB'}} />
              </View>
            </View> 
          <View style={{paddingVertical: 90, paddingHorizontal: 17}}>
              <View style={{alignItems: 'center', padding: 40}}>
                <Image style={{
                        width: 120,
                        height: 133,
                        borderRadius: 50 
                    }} 
                    source={require('../../assets/check2.png')}/>
              </View>
            <View style={{alignItems: 'center'}}>
                <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Processing Verification</Text>
                  <View style={{alignItems: 'center', paddingHorizontal: 5, paddingVertical: 5}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'center'
                    }}>Your identity is being verified. You will receive a verification code once the verification is complete. Choose a verification method to continue</Text>
                  </View>
            </View>
          </View>
          <View style={{alignItems: 'center', paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('EmailSent')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>Send via email</Text>
                </TouchableOpacity>
              </View>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('EmailSent')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FDDEE7', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>Send via sms</Text>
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

export default Check2;