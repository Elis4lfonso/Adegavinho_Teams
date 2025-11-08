import React from 'react';
import { View, Text, Image, ScrollView } from 'react-native';
import estilos from './estilos';

export default function TelaCatalogo() {
  const vinhos = [
    {
      nome: 'Vinho Branco',
      descricao: 'Leve e refrescante, ideal para massas e carnes brancas.',
      imagem: require('../../assets/vinho-branco.jpg'),
    },
    {
      nome: 'Vinho Rosé',
      descricao: 'Intenso e suave, perfeito com saladas e aperitivos.',
      imagem: require('../../assets/vinho-rose.jpg'),
    },
    {
      nome: 'Vinho Tinto',
      descricao: 'Encorpado e frutado, ideal para carnes e queijos.',
      imagem: require('../../assets/vinho-tinto.jpg'),
    },
    {
      nome: 'Vinho Seco',
      descricao: 'Equilibrado, ótimo para acompanhar pratos mais robustos.',
      imagem: require('../../assets/vinho-seco.jpg'),
    },
  ];

  return (
    <ScrollView style={estilos.container}>
      <Text style={estilos.titulo}>Nossos vinhos</Text>
      <Text style={estilos.descricao}>
        Trabalhamos com o melhor vinho dos seguintes tipos: branco, rosé, tinto e seco.
      </Text>

      {vinhos.map((vinho, index) => (
        <View key={index} style={estilos.card}>
          <Image source={vinho.imagem} style={estilos.imagem} />
          <View style={estilos.textoContainer}>
            <Text style={estilos.nome}>{vinho.nome}</Text>
            <Text style={estilos.texto}>{vinho.descricao}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}
