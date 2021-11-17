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

const CashRequestDetail = ({ navigation }) => {

  return (
    <ImageBackground
    //   source={require('../../assets/logo.png')}//changement du background image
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
          </View>
        </View>
          <View style={{paddingHorizontal: 17}}>
              <View style={{alignItems: 'center', justifyContent: 'center'}}>
                  <View style={{width: 80, height: 80, borderRadius: 50, backgroundColor: '#313552'}}></View>
                  <View style={{alignItems: 'center', paddingVertical: 5}}>
                    <Text style={{
                            color: '#ffffff',
                            fontWeight: '700',
                            fontSize: 20,
                        }}>Username</Text>
                        <Text style={{
                            color: '#A1A3B0',
                            fontWeight: '500',
                            fontSize: 16,
                        }}>Randomemail@gmail.com</Text>
                  </View>
              </View>
              <View style={{paddingTop: 20}}>
                <View style={{borderTopWidth: 0.5, borderBottomWidth: 0.5, borderColor: '#707070', paddingVertical: 30}}>
                    <View style={{alignItems: 'center', justifyContent: 'center'}}>
                        <Text style={{
                            color: '#ffffff',
                            fontWeight: '500',
                            fontSize: 16,
                        }}>Request</Text>
                        <Text style={{
                            color: '#B09DFB',
                            fontWeight: '700',
                            fontSize: 56,
                        }}>US$ 20.00</Text>
                    </View>
                </View>
              </View>
              <View style={{paddingVertical: 10}}>
                  <View>
                    <Text style={{
                        color: '#ffffff',
                        fontWeight: '500',
                        fontSize: 16,
                    }}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Bibendum est ultricies integer quis. Iaculis urna id volutpat lacus laoreet. Mauris vitae ultricies leo integer malesuada. Ac odio tempor orci dapibus ultrices</Text>
                  </View>
              </View>
              <View style={{alignItems: 'center', paddingVertical: 25, paddingHorizontal: 17}}>
                <View style={{padding: 7}}>
                    <TouchableOpacity activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                    }}>Send money</Text>
                    </TouchableOpacity>
                </View> 
                <View style={{padding: 7}}>
                    <TouchableOpacity onPress={() => navigation.navigate('ManageWallet')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FDDEE7', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                    }}>Reject the request</Text>
                    </TouchableOpacity>
                </View> 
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

export default CashRequestDetail;