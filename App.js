import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

export default function App() {
  const [pokemon, setPokemon] = useState('');
  const [dadosPokemon, setDadosPokemon] = useState(null);
  const [loading, setLoading] = useState(false);

  async function buscarPokemon() {
    // Validação básica
    if (!pokemon.trim()) {
      Alert.alert('Erro', 'Digite o nome de um Pokémon.');
      return;
    }

    setDadosPokemon(null);
    setLoading(true);

    try {
      const resposta = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${pokemon.toLowerCase()}`
      );

      if (!resposta.ok) {
        Alert.alert('Pokémon não encontrado');
        return;
      }

      const dados = await resposta.json();

      setDadosPokemon(dados);
    } catch (erro) {
      Alert.alert(
        'Erro',
        'Não foi possível conectar. Verifique sua internet.'
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Buscar Pokémon</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite o nome do Pokémon"
        value={pokemon}
        onChangeText={setPokemon}
      />

      <TouchableOpacity style={styles.botao} onPress={buscarPokemon}>
        <Text style={styles.botaoTexto}>Buscar</Text>
      </TouchableOpacity>

      {loading && <ActivityIndicator size="large" color="#0000ff" />}

      {dadosPokemon && (
        <View style={styles.card}>
          <Image
            source={{ uri: dadosPokemon.sprites.front_default }}
            style={styles.imagem}
          />

          <Text style={styles.nome}>
            {dadosPokemon.name.toUpperCase()}
          </Text>

          <Text>ID: {dadosPokemon.id}</Text>
          <Text>Altura: {dadosPokemon.height}</Text>
          <Text>Peso: {dadosPokemon.weight}</Text>

          <Text>
            Tipo:{' '}
            {dadosPokemon.types
              .map((t) => t.type.name)
              .join(', ')}
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
    backgroundColor: '#fff',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginBottom: 10,
  },
  botao: {
    backgroundColor: '#ff0000',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  botaoTexto: {
    color: '#fff',
    fontWeight: 'bold',
  },
  card: {
    alignItems: 'center',
    padding: 20,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 10,
  },
  imagem: {
    width: 120,
    height: 120,
  },
  nome: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 10,
  },
});