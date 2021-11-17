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

const CashRequest = ({ navigation }) => {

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
          <View style={{justifyContent: 'center'}}>
                <Text style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 20,
                        textAlign: 'left'
                    }}>Cash requests</Text>
                  </View>
          <View style={{width: 20, height: 20}}></View>
          </View>
        </View>
          <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 5}}>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => navigation.navigate('CashRequestDetail')} style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 5}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 35, height: 35, borderRadius: 40, backgroundColor: '#313552', alignItems: 'center', justifyContent: 'center'}}>
                                    <Ionicons
                                        name="person"
                                        size={15}
                                        style={{ color: '#ffffff' }}
                                    />
                                </View>
                            </View>
                            <View style={{ width: 240, paddingHorizontal: 8 }}>
                                <View style={{ justifyContent: 'center' }}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Random Name</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 16,
                                    }}>sent you a cash request</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 5}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 35, height: 35, borderRadius: 40, backgroundColor: '#313552', alignItems: 'center', justifyContent: 'center'}}>
                                    <Ionicons
                                        name="person"
                                        size={15}
                                        style={{ color: '#ffffff' }}
                                    />
                                </View>
                            </View>
                            <View style={{ width: 240, paddingHorizontal: 8 }}>
                                <View style={{ justifyContent: 'center' }}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Random Name</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 16,
                                    }}>sent you a cash request</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, backgroundColor: '#171B3A', justifyContent: 'center', borderRadius: 12, padding: 5}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 35, height: 35, borderRadius: 40, backgroundColor: '#313552', alignItems: 'center', justifyContent: 'center'}}>
                                    <Ionicons
                                        name="person"
                                        size={15}
                                        style={{ color: '#ffffff' }}
                                    />
                                </View>
                            </View>
                            <View style={{ width: 240, paddingHorizontal: 8 }}>
                                <View style={{ justifyContent: 'center' }}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 16,
                                    }}>Random Name</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 16,
                                    }}>sent you a cash request</Text>
                                </View>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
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

export default CashRequest;