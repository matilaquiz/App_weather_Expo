import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, Button, Pressable, ImageBackground } from 'react-native';
import mapa from '../assets/mapa.jpg';
import { useClima } from '../hooks/fetchClima.js';
import { TextInput, Card } from 'react-native-paper';
import React from 'react';
import { ScrollView, Animated } from 'react-native';
import Gif from '../assets/gif.gif';





const styles = StyleSheet.create({
  container: {

    backgroundColor: '#222831',
    alignItems: 'center',
    justifyContent: 'center',
  },

  card: {
    //backgroundColor: 'rgba(103, 102, 141, 0.6)',
    width: 300,
    height: 300,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#FFFFFF',
    borderRadius: 10,

  },

  button: {
    margin: 20,
    backgroundColor: 'rgba(70, 140, 172, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    height: 50,
    width: 200,
    borderRadius: 10,
    elevation: 5,

  },
  background: {
    // Es clave para que ocupe todo el espacio y esté detrás
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: '100%',
    height: '100%',
  },

});




export default function home() {

  const [ciudad, setCiudad] = React.useState("");
  const [send, setSend] = React.useState("");
  const { clima, error, Cargando } = useClima(send);
  const colorAnimado = React.useRef(new Animated.Value(0)).current;
  

 const iniciarAnimacion = () => {
    Animated.loop(
        Animated.sequence([
            // 1. IDA (Color A -> Color B): de 0 a 1
            Animated.timing(colorAnimado, {
                toValue: 1,
                duration: 10000, // 10 segundos de A a B
                useNativeDriver: false,
            }),
            // 2. VUELTA (Color B -> Color A): de 1 a 0
            Animated.timing(colorAnimado, {
                toValue: 0, // Vuelve al valor inicial
                duration: 10000, // 10 segundos de B a A
                useNativeDriver: false,
            }),
        ])
    ).start();
};

  const AnimatedCard = Animated.createAnimatedComponent(Card);

  React.useEffect(() => {
    iniciarAnimacion();
  }, []);

  // Interpolar (Mapear) el valor de 0 a 1 a una gama de colores
  const colorInterpolado = colorAnimado.interpolate({
    inputRange: [0, 1],
    outputRange: [
      'rgba(103, 102, 141, 0.8)', // Color base (morado)
      'rgba(50, 100, 150, 0.8)'  // Color final (un azul profundo)
    ],
  });


  const verClima = () => {
    setSend(ciudad);
    /*if (error) {
      alert('Error al obtener el clima: ' + error.message);
    } else if (clima) {
      alert(`El clima en ${clima.name} es ${clima.weather[0].description} con una temperatura de ${clima.main.temp}°C`);
    } else if (Cargando) {
      alert('Cargando clima...');
    }else {
      alert('Ingresa una ciudad válida');
    }*/
  };

  return (
    
    <ImageBackground
      source={Gif}
      style={styles.background}
      resizeMode="cover"

    >
      <ScrollView style={{ flex: 1 }} contentContainerStyle={{ alignItems: 'center', paddingVertical: 20 }}>
        <StatusBar style="light" />
        <Text style={{ color: 'white', marginBottom: 40,marginTop: 50, fontSize: 30, fontWeight: "bold",textShadow: "5px 5px 10px rgb(226, 211, 211)" }}>Busca el clima de tu ciudad</Text>
         <TextInput placeholder='Ingresa la ciudad' value={ciudad} onChangeText={setCiudad} style={{ backgroundColor: 'white', marginBottom: 20, width: 250, height: 50, textAlign: "center" }} />
        <Pressable onPress={() => { verClima() }} style={({ pressed }) => [styles.button, { opacity: pressed ? 0.8 : 1, boxShadow: pressed ? 'none' : '3px 3px 5px rgb(0, 0, 0)'  }]}>
          <Text style={{ color: 'white' }}>SEARCH</Text>
        </Pressable>
        <AnimatedCard style={[styles.card, { backgroundColor: colorInterpolado }]}>

          <Card.Content style={{ alignItems: 'center' }}>
            <Image source={clima ? { uri: `https://openweathermap.org/img/wn/${clima?.weather?.[0]?.icon}@2x.png` } : mapa} style={{ width: 158, height: 158, resizeMode: 'cover', borderRadius: 79 }} />
            {clima ?
              (<Text style={{ color: 'black', fontSize: 20, fontWeight: "600", textAlign: 'center' }}>El clima en {clima.name} , {clima.sys.country}  es de {clima.main.temp}°C con un cielo con {clima.weather[0].description}</Text>) : (<Text style={{ color: 'black', fontSize: 20, fontWeight: "600", textAlign: 'center' }}>{error}</Text>)}
          </Card.Content>

        </AnimatedCard>
             </ScrollView>
    </ImageBackground>
   
  );
}