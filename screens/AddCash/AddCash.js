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
import Modal from 'react-native-modal';
const {width, height} = Dimensions.get('window');

const AddCash = ({ navigation }) => {
  const [alertModal, setAlertModal] = useState(false);

  return (
    <ImageBackground
    //   source={require('../../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
        <Modal
          isVisible={alertModal}
          onRequestClose={() => {
            setAlertModal(false);
          }}
          onBackButtonPress={() => {
            setAlertModal(false);
          }}>
          <View
            style={{
              backgroundColor: '#313552',
              height: 235,
              borderRadius: 15,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
            <View style={{ paddingVertical: 20, alignItems: 'center', width: width / 1.4 }}>
              <Text
                style={{
                  textAlign: 'center',
                  fontWeight: '500',
                  color: '#ffffff',
                }}>
                Choose type of add money wallet
              </Text>
            </View>
            <View style={{}}>  
                <View
                style={{
                }}>
                <TouchableOpacity
                  onPress={() => navigation.navigate('')}
                    style={{
                    margin: 5,
                    backgroundColor: '#FB9DB9',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#010629', fontWeight: '700', fontSize: 16 }}>Direct Deposit</Text>
                </TouchableOpacity>
                </View>
                <View
                style={{
                }}>
                <TouchableOpacity
                  onPress={() => {
                    setAlertModal(false);
                    navigation.navigate('AddCash2')
                  }}
                    style={{
                    margin: 5,
                    borderColor: '#FB9DB9',
                    borderWidth: 1,
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#FB9DB9', fontWeight: '700', fontSize: 16 }}>Wallet To Wallet</Text>
                </TouchableOpacity>
                </View>
            </View>
          </View>
        </Modal>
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
            <View style={{paddingVertical: 5, alignItems: 'center'}}>
                <View style={{padding: 10}}>
                    <Image style={{
                        width: 205,
                        height: 170,
                    }} 
                    source={require('../../assets/addmoney.png')}/>
                </View>
                  <View style={{paddingVertical: 5}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'left'
                    }}>To add money to your Pay & Go wallet, please select one of the following options</Text>
                  </View>
            </View>
            <View style={{paddingVertical: 30}}>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => setAlertModal(!alertModal)} style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12, padding: 15}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{}}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 20,
                                }}>Wallet</Text>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 14,
                                }}>Add money from any other wallet</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                            </View>
                        </View>
                        </TouchableOpacity>
                    </View>
                    <View style={{alignItems: 'center', padding: 8}}>
                        <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 15, padding: 15}}>
                            <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                                <View style={{}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 20,
                                    }}>Card</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 14,
                                    }}>Add money from your credit card</Text>
                                </View>
                                <View style={{justifyContent: 'center'}}>
                                    <AntDesign name="right" size={20} style={{ color: '#B09DFB' }} />
                                </View>
                            </View>
                        </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                        <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 15, padding: 15}}>
                            <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                                <View style={{}}>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '700',
                                        fontSize: 20,
                                    }}>Bank</Text>
                                    <Text style={{
                                        color: '#ffffff',
                                        fontWeight: '500',
                                        fontSize: 14,
                                    }}>Connect to your bank to fund your wallet</Text>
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

export default AddCash;