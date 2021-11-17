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
const {width, height} = Dimensions.get('window');
const FirstRoute = () => (
  <View style={{ flex: 1 }}>
      <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 15}}>
                <View style={{padding: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'left'
                    }}>Please choose an amount to continue</Text>
                  </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>Receiver gets</Text>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 24,
                                }}>500.00 HTG</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca'}}/>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12, padding: 10}}>
                        <View style={{flexDirection: 'row', padding: 5, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center' }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>Receiver gets</Text>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 24,
                                }}>700.00 HTG</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca'}}/>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
  </View>
);

const SecondRoute = ({navigation}) => (
    <View style={{ flex: 1 }}>
        <View style={{paddingHorizontal: 17}}>
            <View style={{paddingVertical: 15}}>
                <View style={{padding: 8}}>
                    <Text style={{
                        fontWeight: '500',
                        color: '#ffffff',
                        fontSize: 16,
                        textAlign: 'left'
                    }}>Please choose a plan to continue</Text>
                  </View>
                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity onPress={() => navigation.navigate('TopUp3')} style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12}}>
                        <View style={{borderBottomWidth: 1, borderColor: '#B09DFB', padding: 15}}>
                            <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 24,
                                }}>$5 Silver Plan (549.99 HTG)</Text>
                        </View>
                        <View style={{flexDirection: 'row', padding: 15, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center', width: width / 1.35 }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>Valid for 7</Text>
                                <Text style={{
                                    color: '#A1A3B0',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>days Unlimited data & on-net calls (5GB highspeed DATA)</Text>
                                <Text style={{
                                    color: '#A1A3B0',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>+ 20 minutes to call US/CAN/Digicel</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca'}}/>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>

                <View style={{alignItems: 'center', padding: 8}}>
                    <TouchableOpacity style={{width: width / 1.1, borderWidth: 1, borderColor: '#B09DFB', justifyContent: 'center', borderRadius: 12}}>
                        <View style={{borderBottomWidth: 1, borderColor: '#B09DFB', padding: 15}}>
                            <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '700',
                                    fontSize: 24,
                                }}>$5 Silver Plan (549.99 HTG)</Text>
                        </View>
                        <View style={{flexDirection: 'row', padding: 15, justifyContent: 'space-between'}}>
                            <View style={{ justifyContent: 'center', width: width / 1.35 }}>
                                <Text style={{
                                    color: '#ffffff',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>Valid for 7</Text>
                                <Text style={{
                                    color: '#A1A3B0',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>days Unlimited data & on-net calls (5GB highspeed DATA)</Text>
                                <Text style={{
                                    color: '#A1A3B0',
                                    fontWeight: '500',
                                    fontSize: 16,
                                }}>+ 20 minutes to call US/CAN/Digicel</Text>
                            </View>
                            <View style={{justifyContent: 'center'}}>
                                <View style={{width: 18, height: 18, borderWidth: 2, borderRadius: 50, borderColor: '#cacaca'}}/>
                            </View>
                        </View>
                    </TouchableOpacity>
                </View>

            </View>
        </View>
    </View>
);

const renderScene = SceneMap({
  first: FirstRoute,
  second: SecondRoute,
});

export default function TopUp2({navigation}) {
  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: 'Top-up' },
    { key: 'second', title: 'Data' },
  ]);

  return (
      <View style={styles.container}>
          <View style={{justifyContent: 'center', padding: 12,}}>
            <TouchableOpacity onPress={() => navigation.navigate('TopUp3')} style={{marginHorizontal: 5}}>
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