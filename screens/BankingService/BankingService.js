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
      
  </View>
);

const SecondRoute = ({navigation}) => (
    <View style={{ flex: 1 }}>
        
    </View>
);

const ThreeRoute = ({navigation}) => (
    <View style={{ flex: 1 }}>
        
    </View>
);

const renderScene = SceneMap({
  first: FirstRoute,
  second: SecondRoute,
  three: ThreeRoute,
});

export default function BankingService({navigation}) {
  const layout = useWindowDimensions();

  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'first', title: 'Bank' },
    { key: 'second', title: 'Card' },
    { key: 'three', title: 'Wallet' },
  ]);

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