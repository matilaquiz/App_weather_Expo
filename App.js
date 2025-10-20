import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View,Image,Button, Pressable} from 'react-native';
import icon from './assets/icon.png';
import {useClima} from './hooks/fetchClima';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
  },

  button:{
    margin: 20,
    backgroundColor: 'blue',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: 150,
    borderRadius: 10,

  }
});

export default function App() {
  const { clima, error } = useClima("miami");

  const verClima = () => {
    if (error) {
      alert('Error al obtener el clima: ' + error.message);
    } else if (clima) {
      alert(`El clima en ${clima.name} es ${clima.weather[0].description} con una temperatura de ${clima.main.temp}°C`);
    } else {
      alert('Cargando clima...');
    }
  };

  return (
    <View style={styles.container}>
      <Image source={icon} style={{ width: 158, height: 128, marginBottom: 20, resizeMode: 'contain' }} />
      <Text style={{ color: 'white' }}>Vamos que se puede!</Text>
      <Text style={{ color: 'white' }}>Vamos que se puede!</Text>
      <StatusBar style="light" />
      <Button title="Click me"  onPress={() => {alert('Button clicked!')}} />
      <Pressable onPress={() => {verClima()}}  style={({ pressed }) => [styles.button, { opacity: pressed ? 0.5 : 1 }]}>
        <Text style={{ color: 'white'}}>Press me</Text>
      </Pressable>
    </View>
  );
}

