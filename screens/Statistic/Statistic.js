import * as React from 'react';
import {
  Text,
  View,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Image,
  FlatList,
  TextInput,
  Alert,
} from 'react-native';
import Constants from 'expo-constants';
import { Card } from 'react-native-paper';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome } from 'react-native-vector-icons';
import { FontAwesome5 } from 'react-native-vector-icons';
import { AntDesign } from 'react-native-vector-icons';
import { getUser, removeUserSession } from '../../Components/Common/Auth/Sessions';
import { Dimensions } from "react-native";
const {width, height} = Dimensions.get('window');

export default function Statistic({ navigation }) {

  return (
    <View style={styles.container}>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: Constants.statusBarHeight,
    padding: 0,
    backgroundColor: '#EFF7FE',
  },
});