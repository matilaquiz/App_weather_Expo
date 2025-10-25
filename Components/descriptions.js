import { StyleSheet, Text, ImageBackground } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { Card } from 'react-native-paper';
import React from 'react';
import { ScrollView, Animated } from 'react-native';
import Gif from '../assets/gif.gif';
import {ClimaContext} from './ClimaContext.js';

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
    boxShadow: '5px 5px 15px rgb(0, 0, 0)',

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
export default function Descriptions() {
    const { climaContext } = React.useContext(ClimaContext);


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
     

    return (
      <ImageBackground
            source={Gif}
            style={styles.background}
            resizeMode="cover"
      >
            <ScrollView style={{ flex: 1 }} contentContainerStyle={{ alignItems: 'center', paddingVertical: 80 }}>
              <StatusBar style="light" />
                <Text style={{ color: "#ffffffff", marginBottom: 50, fontSize: 24, fontWeight: "bold" }}>Mas información:</Text>
                <AnimatedCard style={[styles.card, { backgroundColor: colorInterpolado }]}>
                  <Card.Content style={{ alignItems: 'flex-start', paddingLeft: 20 }}>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Humedad: ${climaContext.main.humidity} %` : "Humedad: --"}</Text>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Velocidad del viento: ${climaContext.wind.speed} m/s` : "Velocidad del viento: --"}</Text>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Sensación térmica: ${climaContext.main.feels_like} °C` : "Sensación térmica: --"
                    }</Text>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Presión: ${climaContext.main.pressure} hPa` : "Presión: --"
                    }</Text>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Temp. minima: ${climaContext.main.temp_min} °C` : "Temp. minima: --"
                    }</Text>
                    <Text style={{ color: 'black', fontSize: 20, fontWeight: "600" }}>{
                      climaContext ? `Temp. maxima: ${climaContext.main.temp_max} °C` : "Temp. maxima: --"
                    }</Text>
                  
                  </Card.Content>
                </AnimatedCard>
                        </ScrollView>
            </ImageBackground>
    )
}
