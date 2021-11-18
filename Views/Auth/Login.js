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
import { setUserSession } from '../../Components/Common/Auth/Sessions';
import axios from 'axios'
const {width, height} = Dimensions.get('window');

const Login = ({ navigation }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [load, setLoad] = useState(false);

  const handleLoginSubmit = () => {
    if (email != '' && password != '') {
      if (load === false) {
        setLoad(true);
        const config = { headers: { 'Content-Type': 'application/json' } };
        const body = JSON.stringify({ email: email, password: password });
        axios
          .post('https://mypayandgo.com/api/postLogin/', body, config)
          .then((res) => {
            setUserSession(res.data.access_token, res.data.userData).then((res) => {
              navigation.replace('SplashScreen');
            }); // LOGIN OK redirect
            setLoad(false);
          })
          .catch((err) => {
            alert(err);
            setLoad(false);
          });
      }
    } else {
      alert('vous devez remplir tout les champs!');
    }
  };

  return (
    <ImageBackground
      // source={require('../assets/logo.png')}//changement du background image
      style={styles.backgroundImage}>
        <View style={styles.container}>
          <View style={{paddingVertical: height / 4.5, paddingHorizontal: 17}}>
            <View style={{paddingVertical: 20}}>
                <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>It's Good to see you again</Text>
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Phone number or email'}
                  placeholderTextColor={'white'}
                  style={styles.input}
                  onChangeText={(email) => setEmail(email)}
                  value={email}
                  returnKeyType="next"
                />
            </View>
            <View style={{alignItems: 'center', padding: 8}}>
              <TextInput
                  placeholder={'Your password'}
                  placeholderTextColor={'white'}
                  secureTextEntry={true}
                  style={styles.input}
                  onChangeText={(password) => setPassword(password)}
                  value={password}
                  returnKeyType="next"
                />
            </View>
          </View>
          <View style={{alignItems: 'center', paddingVertical: 40, paddingHorizontal: 17}}>
              <View style={{alignItems: 'center'}}>
                <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                  }}>By continuing, you agree to the Pay & Go</Text>
                  <View style={{flexDirection: 'row'}}>
                  <Text style={{
                    fontWeight: '500',
                    color: '#6BC9F1',
                    fontSize: 14,}}>Terms and Conditions</Text>
                    <Text style={{
                      fontWeight: '500',
                      color: '#ffffff',
                      marginHorizontal: 5,
                      fontSize: 14,}}>and</Text>
                    <Text style={{
                      fontWeight: '500',
                      color: '#6BC9F1',
                      fontSize: 14,}}>Privacy Policy</Text>
                  </View>
              </View>
              <View style={{padding: 7}}>
              {load === false ?
                <TouchableOpacity onPress={handleLoginSubmit} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>Sign In</Text>
                </TouchableOpacity>
                :
                <TouchableOpacity activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#cacaca', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                  <Text style={{
                    color: '#010629',
                    fontWeight: '700',
                    fontSize: 14,
                  }}>Sign In</Text>
                </TouchableOpacity>
              }
              </View>
              <TouchableOpacity onPress={() => navigation.navigate('Signup')} style={{flexDirection: 'row'}}>
                <Text style={{
                  fontWeight: '500',
                  color: '#ffffff',
                  fontSize: 14,
                }}>Don't have an account yet?</Text>
                <Text style={{
                  fontWeight: '500',
                  color: '#FB9DB9',
                  fontSize: 14,
                  marginHorizontal: 5
                }}>Get started</Text>
              </TouchableOpacity>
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
    color: '#ffffff',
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

export default Login;