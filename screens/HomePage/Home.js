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
import { Fontisto } from 'react-native-vector-icons';
import { Menu, MenuItem, MenuDivider } from 'react-native-material-menu';
// or any pure javascript modules available in npm
import { Card } from 'react-native-paper';
import Carousel from 'react-native-snap-carousel';
import useUsers from '../../src/state/user/hooks/useUsers';
import useTransaction from '../../src/state/transaction/hooks/useTransaction';
import useAccountInfo from '../../src/state/accountInfo/hooks/useAccountInfo';
import useAllWallets from '../../src/state/allWallet/hooks/useAllWallets';
import useMyWallets from '../../src/state/myWallet/hooks/useMyWallets';
import Section from '../Transaction/Section'
const {width, height} = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const [allWallet, isLoadingal, setAllWallet] = useAllWallets();
  const [myWallet, isLoadingmW, setMyWallet] = useMyWallets();
  const [temp, setTemp] = useState(1);

  useEffect(() => {
    if (!allWallet.list || allWallet.list.length === 0) {
      setAllWallet();
    }
  }, [allWallet?.list]);

  useEffect(() => {
    setInterval(() => {
      setTemp((prevTemp) => prevTemp + 1);
    }, 9000);
  }, []);

  useEffect(() => {
    if (!myWallet.list || myWallet.list.length === 0) {
      setMyWallet();
    }
  }, [myWallet?.list]);

  const itemWidth = (width - 15) / 2;
  const carouselRef = useRef(null);

  const [user, isLoading, setUsers] = useUsers();

  useEffect(() => {
    if (!user.details || user.details.length === 0) {
      setUsers();
    }
  }, [temp]);

  const [transaction, isLoadingT, setTransaction] = useTransaction();

  useEffect(() => {
    if (!transaction.list || transaction.list.length === 0) {
      setTransaction();
    }
  }, [transaction?.list]);

  const [accountInfo, isLoadingA, setAccountInfo] = useAccountInfo();

  useEffect(() => {
    if (!accountInfo.details || accountInfo.details.length === 0) {
      setAccountInfo();
    }
  }, [temp]);

  const CardSlide = [
    { 
      id: 1, 
      account_numbert: accountInfo?.details?.data?.account_numbert, 
      balance: accountInfo?.details?.data?.balance, 
      balance_bonus: accountInfo?.details?.data?.balance_bonus, 
      money_hold: accountInfo?.details?.data?.money_hold, 
      points_collected: accountInfo?.details?.data?.points_collected,
      balance_credit: accountInfo?.details?.data?.balance_credit,
      balance_card_int: accountInfo?.details?.data?.balance_card_int,
    },
    { 
      id: 2, 
      account_numbert: accountInfo?.details?.data?.account_numbert, 
      balance: accountInfo?.details?.data?.balance, 
      balance_bonus: accountInfo?.details?.data?.balance_bonus, 
      money_hold: accountInfo?.details?.data?.money_hold, 
      points_collected: accountInfo?.details?.data?.points_collected,
      balance_credit: accountInfo?.details?.data?.balance_credit,
      balance_card_int: accountInfo?.details?.data?.balance_card_int,
    },
    { 
      id: 3, 
      account_numbert: accountInfo?.details?.data?.account_numbert, 
      balance: accountInfo?.details?.data?.balance, 
      balance_bonus: accountInfo?.details?.data?.balance_bonus, 
      money_hold: accountInfo?.details?.data?.money_hold, 
      points_collected: accountInfo?.details?.data?.points_collected,
      balance_credit: accountInfo?.details?.data?.balance_credit,
      balance_card_int: accountInfo?.details?.data?.balance_card_int,
    },
  ];


  const [visible, setVisible] = useState(false);

  const hideMenu = () => setVisible(false);

  const showMenu = () => setVisible(true);

  let SI_SYMBOL = ["", "k", "M", "G", "T", "P", "E"];

  const abbreviateNumber = (number) => {

      // what tier? (determines SI symbol)
      let tier = Math.log10(Math.abs(number)) / 3 | 0;

      // if zero, we don't need a suffix
      if(tier == 0) return number;

      // get suffix and determine scale
      let suffix = SI_SYMBOL[tier];
      let scale = Math.pow(10, tier * 3);

      // scale the number
      let scaled = number / scale;

      // format number and add suffix
      return scaled.toFixed(1) + suffix;
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
          <View style={{justifyContent: 'center'}}>
          <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                    }}>Good morning</Text>
              <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>{user?.details?.data?.firstname}</Text>
          </View>
          <View style={{justifyContent: 'center'}}>
            <View style={{flexDirection: 'row', justifyContent: 'center'}}>
              <Menu
              style={{backgroundColor: '#171B3A', borderRadius: 10}}
                visible={visible}
                anchor={
                  <TouchableOpacity onPress={showMenu} style={{marginHorizontal: 5}}>
                    <FontAwesome5
                      name="exchange-alt"
                      size={19}
                      style={{ color: '#ffffff' }}
                    />
                  </TouchableOpacity>}
                onRequestClose={hideMenu}
              >
                <MenuItem textStyle={{color: '#ffffff'}} onPress={hideMenu}>HTG</MenuItem>
                <MenuDivider />
                <MenuItem textStyle={{color: '#cacaca'}} disabled>US</MenuItem>
              </Menu>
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
          <View>
          <Carousel
              layout={'default'} 
              // layoutCardOffset={`8`} 
              // autoplay
              // delay={2000}
              data={CardSlide}
              keyExtractor={({ id }, index) => id}
              ref={carouselRef}
              sliderWidth={width}
              sliderHeight={height}
              itemHeight={height}
              itemWidth={width / 1.17}
              inactiveSlideOpacity={0.5}
              renderItem={({ item }) => {
                return (
                  <View style={{alignItems: 'center'}}>
                    <View style={{backgroundColor: '#04381d', width: width / 1.15, borderRadius: 24, elevation: 1.2}}>
                      <View style={{alignItems: 'center'}}>
                        <Image
                          style={{width: width / 1.15, height: 170, borderRadius: 24, paddingHorizontal: 5}}
                          source={require('../../assets/gradient.png')}
                        />
                      </View>
                      <View style={{position:'absolute', justifyContent: 'center', paddingHorizontal: 8}}>
                        <View style={{justifyContent: 'center', padding: 13}}>
                            <Text
                              style={{
                                fontWeight: '500',
                                color: '#ffffff',
                                fontSize: 16,
                                textAlign: 'left',
                              }}>
                              {item.id === 1? 'Your Balance' : item.id === 2? 'Your Balance card' : item.id === 3? 'Your Money Hold': ''}
                            </Text>
                            <Text
                              style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 32,
                                textAlign: 'left',
                              }}>
                              {item.id === 1? user?.details?.data?.country_users === '5'? 'Gdes ' + abbreviateNumber(item.balance) : 'US$ ' + abbreviateNumber(item.balance) : item.id === 2? user?.details?.data?.country_users === '5'? 'Gdes ' + abbreviateNumber(item.balance_credit) : 'US$ ' + abbreviateNumber(item.balance_credit) : item.id === 3? user?.details?.data?.country_users === '5'? 'Gdes ' + abbreviateNumber(item.money_hold) : 'US$ ' + abbreviateNumber(item.money_hold): ''}
                            </Text>
                          </View>
                        <View style={{justifyContent: 'center', padding: 13}}>
                          <Text
                            style={{
                              fontWeight: '500',
                              color: '#ffffff',
                              fontSize: 14,
                              textAlign: 'left',
                            }}>
                            {item.id === 1? 'Account type' : item.id === 2? 'Account number' : item.id === 3? 'Account number' : ''}
                          </Text>
                          <Text
                            style={{
                              fontWeight: '700',
                              color: '#ffffff',
                              fontSize: 20,
                              textAlign: 'left',
                            }}>
                            {item.id === 1? item.account_numbert : item.id === 2? item.account_numbert : item.id === 3? item.account_numbert : ''}
                          </Text>
                        </View>
                      </View>
                    </View>
                  </View>
                );
              }}
            />
          </View>
          <View style={{paddingVertical: 10}}>
              <View style={{ paddingHorizontal: 14, paddingVertical: 7}}>
                <Text
                  style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 20,
                    textAlign: 'left',
                  }}>
                  Featured
                </Text>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity onPress={() => navigation.navigate('AddCash')} style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <MaterialCommunityIcons
                        name="arrow-collapse-down"
                        size={25}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Add Cash</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity onPress={()=> navigation.navigate('TransferFund')} style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <MaterialCommunityIcons
                        name="arrow-collapse-up"
                        size={25}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>P2P</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <FontAwesome5
                        name="money-bill-wave"
                        size={22}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Pay Bills</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <Fontisto
                        name="ticket"
                        size={25}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Tickets</Text>
                    </View>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around', paddingVertical: 10}}>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <Fontisto
                        name="arrow-expand"
                        size={22}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Top Up</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <MaterialCommunityIcons
                        name="cash-multiple"
                        size={27}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Cash-Out</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <MaterialCommunityIcons
                        name="cash-refund"
                        size={27}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Cash Request</Text>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <TouchableOpacity onPress={()=> navigation.navigate('ManageWallet')} style={{backgroundColor: '#313552', width: 70, height: 70, justifyContent: 'center', alignItems: 'center', borderRadius: 50}}>
                      <MaterialCommunityIcons
                        name="dresser"
                        size={25}
                        style={{ color: '#FB9DB9' }}
                      />
                    </TouchableOpacity>
                    <View style={{alignItems: 'center', justifyContent: 'center', paddingVertical: 3}}>
                      <Text
                      style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 14,
                        textAlign: 'left',
                      }}>Manage wallet</Text>
                    </View>
                  </View>
                </View>
              </View>
          </View>
          <View style={{}}>
              <View style={{ paddingHorizontal: 14}}>
                <Text
                  style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 20,
                    textAlign: 'left',
                  }}>
                  Recent activity
                </Text>
              </View>
              <View style={{}}>
                <FlatList
                  style={{paddingHorizontal: 14}}
                    horizontal={false}
                    data={transaction?.list?.data.slice(0,5)}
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
    backgroundColor: '#010629',
    paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
  },
  header: {
    justifyContent: 'center',
    paddingVertical: 12
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
});

export default HomeScreen;