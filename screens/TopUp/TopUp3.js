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

const TopUp3 = ({ navigation }) => {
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
                    }}>Summary</Text>
                  </View>
          <View style={{width: 20, height: 20}}></View>
          </View>
        </View>
          <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 8, borderBottomWidth: 1, borderColor: '#313552'}}>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Sending to</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>33 00 00 11</Text>
                </View>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Country</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>Haiti</Text>
                </View>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Operator</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>Natcom</Text>
                </View>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Receiver gets</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>$5 Silver Plan</Text>
                </View>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Cost</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>549.99 HTG</Text>
                </View>
                <View style={{paddingVertical: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                    }}>Transaction fee</Text>
                    <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 16,
                    }}>50.00 HTG</Text>
                </View>
            </View>
            <View style={{paddingVertical: 20}}>
                <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                  }}>Total</Text>
                <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 16,
                  }}>599.99 HTG</Text>
            </View>
          </View>
          <View style={{alignItems: 'center', paddingTop: 50, paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('CashOut')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>Proceed to payment</Text>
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

export default TopUp3;