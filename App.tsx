import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, SafeAreaView, SafeAreaViewBase, FlatList, TouchableOpacity, Image } from 'react-native';

import { selecoes, Selecao } from './src/data/selecoes';



export default function App() {
  return (
   <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>
          Copa do Mundo 2026
      </Text>
      <FlatList<Selecao> //tipo da FlatList (segurança)
        data={selecoes} //objetos que vou renderizar
        keyExtractor={(item) => item.id} //identificador unico para cada elemento do vetor
        renderItem={({item}) => (
          <TouchableOpacity onPress={() => alert(`Seleção clicada: ${item.nome}`)} activeOpacity={0.5}>
            <View style={styles.card}>
              <Image source={{uri: item.bandeira}} style={styles.bandeira}/> 
              <View style={styles.texto}>
              <Text style={styles.nome}> País: {item.nome} </Text>
              <Text style={styles.continente}> Continente: {item.continente} </Text>
              </View>
            </View>
          </TouchableOpacity>
        )} //como vou renderizar
      />


   </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10, 
  },

  titulo: {
    fontSize: 30, 
    fontWeight: 'bold', 
    textAlign: 'center', 
    color: '#00009c', 
    marginBottom: 20, 
  },

  card: {
    flexDirection: 'row', 
    alignItems: 'center', 
    backgroundColor: '#8ee8f8',
    padding: 10, 
    marginHorizontal: 15, 
    marginBottom: 10, 
    borderRadius: 10, 
    elevation: 3, 
  },

  bandeira: {
    width: 60,
    height: 40, 
    borderRadius: 10, 
    marginRight: 15, 
  },

  nome: {
    fontSize: 20, 
    fontWeight: 'bold',
    color: 'black',  
  }, 

  continente: {
    fontSize: 18, 
    fontWeight: 'bold',
    color: 'gray',
  },

  texto:{
    flexDirection: 'column',
  }

});
