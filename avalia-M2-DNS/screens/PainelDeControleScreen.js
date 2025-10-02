import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import Interruptor from '../componets/Interruptor';

export default function PainelDeControleScreen() {
  return (
   
      <View>
        <Interruptor />
        <Interruptor />
        <Interruptor />
      </View>
  );
}
