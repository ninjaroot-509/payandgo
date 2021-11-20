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
import useAccountInfo from '../../src/state/accountInfo/hooks/useAccountInfo';
const {width, height} = Dimensions.get('window');

const ManageWallet = ({ navigation }) => {
  const [accountInfo, isLoadingA, setAccountInfo] = useAccountInfo();

  useEffect(() => {
    if (!accountInfo.details || accountInfo.details.length === 0) {
      setAccountInfo();
    }
  }, [accountInfo?.details]);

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
  ]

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

  const itemWidth = (width - 15) / 2;
  const carouselRef = useRef(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
        <View style={{justifyContent: 'center'}}>
            <TouchableOpacity onPress={() => navigation.navigate('DrawerNavigationRoutes')} style={{marginHorizontal: 5}}>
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
                    }}>Manage Wallet</Text>
          </View>
          <View style={{width: 20, height: 20}}></View>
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
                              {item.id === 1? 'US$ ' + abbreviateNumber(item.balance) : item.id === 2? 'US$ ' + abbreviateNumber(item.balance_credit) : item.id === 3? 'US$ ' + abbreviateNumber(item.money_hold): ''}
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
                  Account overview
                </Text>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Deposits
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            {accountInfo?.details?.data?.fist_deposit}
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Transfers
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            None
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Funds on hold
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            US$ {accountInfo?.details?.data?.money_hold}
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Amounts spent
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            US$ 500.00
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Visa card balance
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            US$ {accountInfo?.details?.data?.balance}
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Save to buy
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            US$ 50.00
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
              </View>
              <View style={{ padding: 8 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-around'}}>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                      <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Save for later
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            US$ None
                            </Text>
                      </View>
                    </View>
                  </View>
                  <View style={{ alignItems:'center' }}>
                    <View style={{backgroundColor: '#313552', elevation: 4, width: width / 2.25, height: 90, justifyContent: 'center', borderRadius: 20}}>
                        <View style={{paddingHorizontal: 15}}>
                          <Text
                            style={{
                                fontWeight: '500',
                                color: '#A1A3B0',
                                fontSize: 13,
                                textAlign: 'left',
                            }}>
                            Pay & Go coins
                            </Text>
                            <Text
                            style={{
                                fontWeight: '700',
                                color: '#ffffff',
                                fontSize: 19,
                                textAlign: 'left',
                            }}>
                            {accountInfo?.details?.data?.points_collected}
                            </Text>
                        </View>
                    </View>
                  </View>
                </View>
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
    paddingVertical: 40
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
  },
});

export default ManageWallet;