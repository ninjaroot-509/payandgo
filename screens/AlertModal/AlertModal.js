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

const AlertModal = ({ navigation }) => {
    const [alertModal, setAlertModal] = useState(true);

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
          </View>
        </View>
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
                Are you sure you want to make that $30 deposit to your account?
              </Text>
            </View>
            <View style={{}}>  
                <View
                style={{
                }}>
                <TouchableOpacity
                onPress={() => navigation.navigate('ChangePin')}
                    style={{
                    margin: 5,
                    backgroundColor: '#FB9DB9',
                    justifyContent: 'center',
                    alignItems: 'center',
                    borderRadius: 8,
                    height: 45,
                    width: width / 1.3,
                    }}>
                    <Text style={{ color: '#010629', fontWeight: '700', fontSize: 16 }}>Yes, proceed</Text>
                </TouchableOpacity>
                </View>
                <View
                style={{
                }}>
                <TouchableOpacity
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
                    <Text style={{ color: '#FB9DB9', fontWeight: '700', fontSize: 16 }}>No, i'm not sure</Text>
                </TouchableOpacity>
                </View>
            </View>
          </View>
        </Modal>
        
          <View style={{paddingHorizontal: 17, paddingVertical: 50}}>
            <View style={{paddingVertical: 20}}>
                <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 16,
                  }}>In order to confirm the transaction the transaction, please enter your PIN code</Text>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'6 digits pin code'}
                  placeholderTextColor={'white'}
                  keyboardType = 'numeric'
                  style={styles.input}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center', paddingTop: 45, paddingHorizontal: 17}}>
                <View style={{padding: 7}}>
                    <TouchableOpacity activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                    <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                    }}>Continue</Text>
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

export default AlertModal;