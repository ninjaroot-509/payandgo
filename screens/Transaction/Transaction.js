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
import Carousel from 'react-native-snap-carousel';
import Section from './Section'
import useTransaction from '../../src/state/transaction/hooks/useTransaction';
const {width, height} = Dimensions.get('window');

const Transaction = ({ navigation }) => {

  const [transaction, isLoading, setTransaction] = useTransaction();

  useEffect(() => {
    if (!transaction.list || transaction.list.length === 0) {
      setTransaction();
    }
  }, [transaction?.list]);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
              <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Transactions</Text>
          </View>
          <View style={{justifyContent: 'center'}}>
            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
              <TouchableOpacity style={{marginHorizontal: 5}}>
                <FontAwesome5
                  name="exchange-alt"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
              <TouchableOpacity style={{marginHorizontal: 5}}
              onPress={() => navigation.navigate('Notification')}>
                <Ionicons
                  name="notifications-outline"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
        </View>
        <ScrollView style={{flex: 1}}>
          <View style={{}}>
              <View style={{}}>
                <FlatList
                  style={{paddingHorizontal: 14}}
                    horizontal={false}
                    data={transaction?.list?.data}
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={({ id }, index) => id}
                    renderItem={({ item }) => {
                      return (
                        <Section onPress={() => navigation.navigate('TransactionDetail')} transac={item}/>
                      );
                    }}
                />
              </View>
          </View>
        </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
    backgroundColor: '#010629'
  },
  header: {
    justifyContent: 'center',
    paddingTop: 40,
    paddingBottom: 10,
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
});

export default Transaction;