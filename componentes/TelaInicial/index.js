import React from 'react';
import { View, Text, ImageBackground } from 'react-native';
import estilos from './estilos';

export default function TelaInicial() {
  return (
    <ImageBackground
      source={require('../../assets/capa.jpg')}
      style={estilos.background}
      blurRadius={3}
    >
      <View style={estilos.overlay}>
        <Text style={estilos.titulo}>Adega Preferida</Text>
        <Text style={estilos.subtitulo}>
          Aqui você encontra os melhores e mais saborosos vinhos.
        </Text>
      </View>
    </ImageBackground>
  );
}
