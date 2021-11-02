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
const {width, height} = Dimensions.get('window');

const HomeScreen = ({ navigation }) => {
  const SlideHome = [
    { id: 1, picture: 'https://i.pravatar.cc/309', title: 'lorem' },
    { id: 2, picture: 'https://i.pravatar.cc/306', title: 'Test' },
    { id: 3, picture: 'https://i.pravatar.cc/303', title: 'lorem' },
    { id: 4, picture: 'https://i.pravatar.cc/304', title: 'lorem' },
    { id: 5, picture: 'https://i.pravatar.cc/305', title: 'lorem' },
    { id: 6, picture: 'https://i.pravatar.cc/306', title: 'lorem' },
    { id: 7, picture: 'https://i.pravatar.cc/307', title: 'lorem' },
    { id: 8, picture: 'https://i.pravatar.cc/308', title: 'lorem' },
  ];

  const itemWidth = (width - 15) / 2;
  const carouselRef = useRef(null);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headertitle}>
          <View>
          <Text style={{
                    fontWeight: '500',
                    color: '#ffffff',
                    fontSize: 14,
                    }}>Good morning</Text>
              <Text style={{
                    fontWeight: '700',
                    color: '#ffffff',
                    fontSize: 24,
                  }}>Username</Text>
          </View>
          <View style={{flexDirection: 'row'}}>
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
        <View>
        <Carousel
            layout={'default'} 
            // layoutCardOffset={`8`} 
            // autoplay
            // delay={2000}
            data={SlideHome}
            keyExtractor={({ id }, index) => id}
            ref={carouselRef}
            sliderWidth={width}
            sliderHeight={height}
            itemHeight={height}
            itemWidth={width}
            inactiveSlideOpacity={0.5}
            renderItem={({ item }) => {
              return (
                <View style={{alignItems: 'center', paddingVertical: 20}}>
                  <View style={{backgroundColor: '#04381d', width: width / 1.15, borderRadius: 10, flexDirection: 'row', padding: 10, elevation: 1.2}}>
                    <View style={{justifyContent: 'center', alignItems: 'center'}}>
                      <Image
                        style={{width: 70, height: 70, borderRadius: 50, paddingHorizontal: 5}}
                        source={{
                          uri: item.picture,
                        }}
                      />
                    </View>
                    <View style={{justifyContent: 'center', alignItems: 'center', paddingHorizontal: 20}}>
                      <Text
                        style={{
                          fontWeight: '700',
                          color: '#ffffff',
                          fontSize: 16,
                          textAlign: 'left',
                        }}>
                        Votre compte
                      </Text>
                      <Text
                        style={{
                          fontWeight: '500',
                          color: '#ffffff',
                          fontSize: 17,
                          textAlign: 'left',
                        }}>
                        15'000 HTG
                      </Text>
                    </View>
                  </View>
                </View>
              );
            }}
          />
        </View>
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
    height: 150,
    justifyContent: 'center',
  },
  headertitle: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    margin: 15,
    top: 4
  },
});

export default HomeScreen;