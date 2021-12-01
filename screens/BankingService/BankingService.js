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
  useWindowDimensions
} from 'react-native';
import { ScrollView } from 'react-native-gesture-handler';
import { useScrollToTop } from '@react-navigation/native';
import { FontAwesome } from 'react-native-vector-icons';
import { MaterialCommunityIcons } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import { FontAwesome5 } from 'react-native-vector-icons';
import { Ionicons } from 'react-native-vector-icons';
import { Entypo } from 'react-native-vector-icons';
import { TabView, SceneMap, TabBar } from 'react-native-tab-view';
import Constants from 'expo-constants';
import useMyWallets from '../../src/state/myWallet/hooks/useMyWallets';
import useMyBanks from '../../src/state/myBank/hooks/useMyBanks';
const {width, height} = Dimensions.get('window');



const CardSlide = [
  { 
    id: 1, 
    cardNumber: 473932920992992, 
    name: 'Master Card',
  }, 
  { 
    id: 2, 
    cardNumber: 473892383992992, 
    name: 'Visa Card',
  },
  { 
    id: 3, 
    cardNumber: 479372832992992, 
    name: 'PayPal Card',
  },
]


const FirstRoute = ({BankSlide}) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
    <View style={{alignItems: 'center', justifyContent: 'center'}}>
            <FlatList
                // style={{paddingHorizontal: 14}}
                  horizontal={false}
                  data={BankSlide}
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={({ id }, index) => id}
                  renderItem={({ item }) => {
                    return (
                        <View style={{alignItems: 'center', justifyContent: 'center'}}>
                          <TouchableOpacity onPress={() => null} activeOpacity={0.8} style={{width: width / 1, borderBottomWidth: 0.7, borderColor: '#B09DFB40', justifyContent: 'center', padding: 10}}>
                            <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                <View style={{justifyContent: 'center'}}>
                                  <View style={{flexDirection: 'row'}}>
                                    <View style={{justifyContent: 'center'}}>
                                      <Entypo name="suitcase" size={30} style={{ color: '#B09DFB' }} />
                                    </View>
                                    <View style={{justifyContent: 'center', paddingLeft: 20}}>
                                      <Text style={{
                                          color: '#B09DFB',
                                          fontWeight: '700',
                                          fontSize: 18,
                                      }}>{item.prenom_compte_connected}</Text>
                                      <Text style={{
                                          color: '#B09DFB',
                                          fontWeight: '700',
                                          fontSize: 14,
                                      }}>{String(item?.numero_compte_clients).substr(0, 5)}********</Text>
                                    </View>
                                  </View>
                                </View>
                                
                            </View>
                          </TouchableOpacity>
                        </View>
                    );
                  }}
              />
            
            
          </View>
      
  </View>
);

const SecondRoute = ({navigation}) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
  <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <FlatList
              // style={{paddingHorizontal: 14}}
                horizontal={false}
                data={CardSlide}
                showsHorizontalScrollIndicator={false}
                keyExtractor={({ id }, index) => id}
                renderItem={({ item }) => {
                  return (
                      <View style={{alignItems: 'center', justifyContent: 'center'}}>
                        <TouchableOpacity onPress={() => null} activeOpacity={0.8} style={{width: width / 1, borderBottomWidth: 0.7, borderColor: '#B09DFB40', justifyContent: 'center', padding: 10}}>
                          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                              <View style={{justifyContent: 'center'}}>
                                <View style={{flexDirection: 'row'}}>
                                  <View style={{justifyContent: 'center'}}>
                                    <AntDesign name="creditcard" size={30} style={{ color: '#B09DFB' }} />
                                  </View>
                                  <View style={{justifyContent: 'center', paddingLeft: 20}}>
                                    <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '700',
                                        fontSize: 18,
                                    }}>{item.name}</Text>
                                    <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '700',
                                        fontSize: 14,
                                    }}>{String(item?.cardNumber).substr(0, 5)}********</Text>
                                  </View>
                                </View>
                              </View>
                              
                          </View>
                        </TouchableOpacity>
                      </View>
                  );
                }}
            />
          
          
        </View>
    
</View>
);

const ThreeRoute = ({navigation, WalletSlide}) => (
  <View style={{ flex: 1, alignItems: 'center' }}>
  <View style={{alignItems: 'center', justifyContent: 'center'}}>
          <FlatList
              // style={{paddingHorizontal: 14}}
                horizontal={false}
                data={WalletSlide}
                showsHorizontalScrollIndicator={false}
                keyExtractor={({ id }, index) => id}
                renderItem={({ item }) => {
                  return (
                      <View style={{alignItems: 'center', justifyContent: 'center'}}>
                        <TouchableOpacity onPress={() => null} activeOpacity={0.8} style={{width: width / 1, borderBottomWidth: 0.7, borderColor: '#B09DFB40', justifyContent: 'center', padding: 10}}>
                          <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                              <View style={{justifyContent: 'center'}}>
                                <View style={{flexDirection: 'row'}}>
                                  <View style={{justifyContent: 'center'}}>
                                    <AntDesign name="wallet" size={30} style={{ color: '#B09DFB' }} />
                                  </View>
                                  <View style={{justifyContent: 'center', paddingLeft: 20}}>
                                    <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '700',
                                        fontSize: 18,
                                    }}>{item.name_sur_compte}</Text>
                                    <Text style={{
                                        color: '#B09DFB',
                                        fontWeight: '700',
                                        fontSize: 14,
                                    }}>{String(item?.numero_account).substr(0, 4)}****</Text>
                                  </View>
                                </View>
                              </View>
                              
                          </View>
                        </TouchableOpacity>
                      </View>
                  );
                }}
            />
          
          
        </View>
    
</View>
);



export default function BankingService({navigation}) {
  const [myWallet, isLoadingmW, setMyWallet] = useMyWallets();
  const [myBank, isLoadingmB, setMyBank] = useMyBanks();
  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: 'Bank' },
    { key: 'second', title: 'Card' },
    { key: 'three', title: 'Wallet' },
  ]);

  useEffect(() => {
    if (!myWallet.list || myWallet.list.length === 0) {
      setMyWallet();
    }
  }, [myWallet?.list]);

  useEffect(() => {
    if (!myBank.list || myBank.list.length === 0) {
      setMyBank();
    }
  }, [myBank?.list]);

  const renderScene = ({ route }) => {
      switch (route.key) {
        case 'first':
          return <FirstRoute BankSlide={myBank?.list?.data} />;
        case 'second':
          return <SecondRoute />;
        case 'three':
          return <ThreeRoute WalletSlide={myWallet?.list?.data} />;
        default:
          return null;
    }
  }

  return (
      <View style={styles.container}>
          <View style={{justifyContent: 'center', padding: 12,}}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{marginHorizontal: 5}}>
                <AntDesign
                  name="left"
                  size={19}
                  style={{ color: '#ffffff' }}
                />
              </TouchableOpacity>
          </View>
            <TabView
                navigationState={{ index, routes }}
                renderTabBar={(props) => (
                <TabBar
                    {...props}
                    renderLabel={({ route, color }) => (
                    <Text style={{ color: '#A1A3B0', margin: 8 }}>
                        {route.title}
                    </Text>
                    )}
                    style={{ backgroundColor: '#010629' }}
                />
                )}
                renderScene={renderScene}
                onIndexChange={setIndex}
                initialLayout={{ width: layout.width }}
                navigation={navigation}
            />
      </View>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: Platform.OS === "ios" ? 0 : Constants.statusBarHeight,
        backgroundColor: '#010629'
    },

})