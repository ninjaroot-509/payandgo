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

const Signup3 = ({ navigation }) => {

  return (
    <ImageBackground
    //   source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
          <View style={{paddingVertical: 80, paddingHorizontal: 17}}>
            <View style={{alignItems: 'center', paddingBottom: 100}}>
              <View style={{width: width / 1.8, height: 3.5, backgroundColor: '#313552', justifyContent: 'center'}}>
                <View style={{width: width / 3, height: 3.5, backgroundColor: '#B09DFB'}} />
              </View>
            </View> 
            <View style={{paddingVertical: 5, alignItems: 'center'}}>
                <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Submit documents</Text>
                  <View style={{alignItems: 'center', paddingHorizontal: 10, paddingVertical: 5}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'center'
                    }}>We need to verify your informations. Please submit the documents below to process your application</Text>
                  </View>
            </View>
            <View style={{paddingVertical: 30}}>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5}}>
                            <View style={{justifyContent: 'center'}}>
                                <FontAwesome5 name="file-alt" size={40} style={{ color: '#B09DFB' }} />
                            </View>
                            <View style={{paddingHorizontal: 15}}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 14,
                                }}>Step 1</Text>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 20,
                                }}>An identity document</Text>
                            </View>
                        </View>
                        </TouchableOpacity>
                    </View>
                    <View style={{alignItems: 'center', padding: 8}}>
                        <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 15, padding: 15}}>
                            <View style={{flexDirection: 'row', padding: 5}}>
                                <View style={{justifyContent: 'center'}}>
                                    <FontAwesome5 name="id-card" size={40} style={{ color: '#B09DFB' }} />
                                </View>
                                <View style={{paddingHorizontal: 15}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 14,
                                    }}>Step 2</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 20,
                                    }}>Take a selfie</Text>
                                </View>
                            </View>
                        </TouchableOpacity>
                </View>
            </View>
          </View>
          <View style={{alignItems: 'center', paddingHorizontal: 17}}>
              <View style={{padding: 7}}>
                <TouchableOpacity onPress={() => navigation.navigate('Signup4')} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>next step</Text>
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

export default Signup3;