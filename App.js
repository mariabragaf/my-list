import { useState } from "react";
import { 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet, 
  Text } from 'react-native';

export default function App() {
  const [ novaTarefa, setNovaTarefa ] = useState('');
  const [ listaTarefas, setListaTarefas ] = useState([]);

  const adicionarTarefa = () => {
    if (novaTarefa === "") return;

    const tarefaObjeto = {
      id: String(Date.now()),
      texto: novaTarefa
    };

    setListaTarefas([...listaTarefas, tarefaObjeto]);
    setNovaTarefa("");

    };

    const removerTarefa = (idParaRemover) => {
      const listaFiltrada = listaTarefas.filter(
        (item) => item.id !== idParaRemover
      );

      setListaTarefas(listaFiltrada);
    };

    return (
      <View style={styles.container}>
      <Text style={styles.titulo}>Minhas Tarefas 📋✨</Text>

      <View style={styles.inputContainer}>
      <TextInput
      style={styles.input}
      placeholder="O que vamos fazer hoje? 🤩"
      value={novaTarefa}
      onChangeText={setNovaTarefa}></TextInput>

      <TouchableOpacity style={styles.botaoAdicionar} onPress={adicionarTarefa}>

      <Text style={styles.textoBotaoAdicionar}>+</Text>
      </TouchableOpacity>
      </View>

       <FlatList
        data={listaTarefas}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.itemLista}>
            <Text style={styles.textoItem}>{item.texto}</Text>

            <TouchableOpacity
              style={styles.botaoRemover}
              onPress={() => removerTarefa(item.id)}
            >
              <Text style={styles.textoBotaoRemover}>X</Text>
            </TouchableOpacity>
          </View>
        )}

        ListEmptyComponent={() => (
          <Text style={styles.textoVazio}>
            Nenhuma tarefa por aqui. Você está livre! 🏖️
          </Text>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    paddingTop: 60,
    paddingHorizontal: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 20,
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },

  input: {
    flex: 1,
    height: 50,
    backgroundColor: '#FFF',
    borderRadius: 8,
    paddingHorizontal: 15,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#DDD',
  },

  botaoAdicionar: {
    width: 50,
    height: 50,
    backgroundColor: '#df4d9d',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
  },

  textoBotaoAdicionar: {
    color: '#FFF',
    fontSize: 24,
    fontWeight: 'bold',
  },

  itemLista: {
    flexDirection: 'row',
    backgroundColor: '#FFF',
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  textoItem: {
    fontSize: 16,
  },

  botaoRemover: {
    backgroundColor: '#df4d9d',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 6,
  },

  textoBotaoRemover: {
    color: '#FFF',
    fontWeight: 'bold',
  },

   textoVazio: {
    textAlign: 'center',
    marginTop: 20,
    color: '#999',
  }

});