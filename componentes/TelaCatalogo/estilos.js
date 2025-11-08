import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 15,
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  descricao: {
    fontSize: 15,
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#d3a89c',
    flexDirection: 'row',
    borderRadius: 10,
    padding: 10,
    marginBottom: 10,
    alignItems: 'center',
  },
  imagem: {
    width: 60,
    height: 150,
    resizeMode: 'contain',
    marginRight: 10,
  },
  textoContainer: {
    flex: 1,
  },
  nome: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  texto: {
    fontSize: 14,
  },
});
