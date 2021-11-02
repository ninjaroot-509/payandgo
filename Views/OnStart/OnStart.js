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

const OnStart = ({ navigation }) => {

  return (
    <ImageBackground
      source={require('../../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
          <View style={{paddingVertical: 35, paddingHorizontal: 17}}>
            <View style={{}}>
              <Text style={{
                fontWeight: '500',
                color: '#ffffff',
                fontSize: 14,
              }}>A wallet you can trust</Text>
              <Text style={{
                fontWeight: 'bold',
                color: '#ffffff',
                fontSize: 32,
                paddingVertical: 5
              }}>Why go cashless with Pay&Go?</Text>
              <Text style={{
                fontWeight: '500',
                color: '#ffffff',
                fontSize: 14,
              }}>Pay&Go is fully regulated everywhere we operate. The security and availability of your money and information is our top priority.</Text>
              <View style={{ alignItems: 'center', paddingTop: 15}}>
                <View style={{padding: 7}}>
                  <TouchableOpacity onPress={() => navigation.replace('Signup')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                      color: '#010629',
                      fontWeight: 'bold',
                      fontSize: 14,
                    }}>get started</Text>
                  </TouchableOpacity>
                </View>
                <View style={{padding: 7}}>
                  <TouchableOpacity onPress={() => navigation.replace('Auth')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FDDEE7', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                      color: '#010629',
                      fontWeight: 'bold',
                      fontSize: 14,
                    }}>Sign In</Text>
                  </TouchableOpacity>
                </View>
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
    justifyContent: 'flex-end',
  }
});

export default OnStart;