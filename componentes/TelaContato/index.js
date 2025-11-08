import React from 'react';
import { View, Text } from 'react-native';
import { FontAwesome, Entypo, MaterialIcons } from '@expo/vector-icons';
import estilos from './estilos';

export default function TelaContato() {
  return (
    <View style={estilos.container}>
      <Text style={estilos.titulo}>
        Entre em contato conosco para comprar nossos produtos
      </Text>

      <View style={estilos.card}>
        <FontAwesome name="phone" size={24} color="#400303" />
        <Text style={estilos.label}>Telefone:</Text>
        <Text style={estilos.texto}>+55 21 000000000</Text>
      </View>

      <View style={estilos.card}>
        <Entypo name="location-pin" size={24} color="#400303" />
        <Text style={estilos.label}>Endereço:</Text>
        <Text style={estilos.texto}>Av. 123, 222 - Rio de Janeiro RJ</Text>
      </View>

      <View style={estilos.card}>
        <MaterialIcons name="email" size={24} color="#400303" />
        <Text style={estilos.label}>Email:</Text>
        <Text style={estilos.texto}>preferida@adega.com.br</Text>
      </View>

      <View style={estilos.card}>
        <FontAwesome name="instagram" size={24} color="#400303" />
        <Text style={estilos.label}>Instagram:</Text>
        <Text style={estilos.texto}>@adegapreferida</Text>
      </View>
    </View>
  );
}
