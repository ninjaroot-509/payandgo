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
  ImageBackground,
  Platform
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
import Pin from './Pin'
const {width, height} = Dimensions.get('window');

const Comfirm = ({ navigation, amount, note, cardInfo, onPress }) => {
    const [step, setStep] = useState(false);

    if (step === false) {
        return (
            <View style={styles.container}>
            <View style={styles.header}>
            <View style={styles.headertitle}>
                <View style={{justifyContent: 'center'}}>
                <TouchableOpacity onPress={onPress} style={{marginHorizontal: 5}}>
                    <AntDesign
                        name="left"
                        size={19}
                        style={{ color: '#ffffff' }}
                    />
                    </TouchableOpacity>
                </View>
                </View>
            </View>
            <View style={{ padding: 15 }}>
                    <Text
                    style={{
                        fontWeight: '700',
                        color: '#ffffff',
                        fontSize: 20,
                    }}>
                    Confirm your funds deposit
                    </Text>
                </View>
                <View style={{paddingHorizontal: 17}}>
                <View style={{paddingVertical: 8, borderBottomWidth: 1, borderTopWidth: 1, borderColor: '#313552'}}>
                    <View style={{paddingVertical: 8}}>
                        <Text style={{
                            fontWeight: '500',
                            color: '#ffffff',
                            fontSize: 14,
                        }}>Card number</Text>
                        <Text style={{
                            fontWeight: '700',
                            color: '#ffffff',
                            fontSize: 16,
                        }}>{String(cardInfo?.cardNumber).substr(0, 4)}**********</Text>
                    </View>
                    <View style={{paddingVertical: 8}}>
                        <Text style={{
                            fontWeight: '500',
                            color: '#ffffff',
                            fontSize: 14,
                        }}>Name of the card holder</Text>
                        <Text style={{
                            fontWeight: '700',
                            color: '#ffffff',
                            fontSize: 16,
                        }}>{cardInfo.name}</Text>
                    </View>
                    
                    <View style={{paddingVertical: 8}}>
                        <Text style={{
                            fontWeight: '500',
                            color: '#ffffff',
                            fontSize: 14,
                        }}>Amount to add</Text>
                        <Text style={{
                            fontWeight: '700',
                            color: '#ffffff',
                            fontSize: 16,
                        }}>{amount}</Text>
                    </View>
                    {/* <View style={{paddingVertical: 8}}>
                        <Text style={{
                            fontWeight: '500',
                            color: '#ffffff',
                            fontSize: 14,
                        }}>Currency</Text>
                        <Text style={{
                            fontWeight: '700',
                            color: '#ffffff',
                            fontSize: 16,
                        }}>US Dollar</Text>
                    </View> */}
                    <View style={{paddingVertical: 8}}>
                        <Text style={{
                            fontWeight: '500',
                            color: '#ffffff',
                            fontSize: 14,
                        }}>New Balance</Text>
                        <Text style={{
                            fontWeight: '700',
                            color: '#ffffff',
                            fontSize: 16,
                        }}>{amount}</Text>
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
                        }}>{amount}</Text>
                </View>
                </View>
                <View style={{alignItems: 'center', paddingTop: 50, paddingHorizontal: 17}}>
                    <View style={{padding: 7}}>
                    <TouchableOpacity onPress={() => setStep(true)} activeOpacity={0.8} style={{width: width / 1.1, backgroundColor: '#FB9DB9', alignItems: 'center', justifyContent: 'center', borderRadius: 10, padding: 15}}>
                        <Text style={{
                        color: '#010629',
                        fontWeight: '700',
                        fontSize: 14,
                        }}>Continue</Text>
                    </TouchableOpacity>
                    </View>
                    
                </View>
            </View>
        );
    } else {
        return (
            <Pin amount={amount} note={note} cardInfo={cardInfo} navigation={navigation} onPress={()=> setStep(false)} />
        )
    }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
    backgroundColor: '#010629'
  },
  header: {
    justifyContent: 'center',
    height: 80
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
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

export default Comfirm;