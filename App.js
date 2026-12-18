import { useState } from 'react';
import { FlatList, Image, StyleSheet, Text, View } from 'react-native';
import BotaoCopo from './src/components/BotaoCopo';
import ItemRegistro from './src/components/ItemRegistro';
import Linha from './src/components/Linha';
import ListaVazia from './src/components/ListaVazia';
import ProgressoMeta from './src/components/ProgressoMeta';
import Tela from './src/components/Tela';
import { horaAgora } from './src/hora';
import { cores } from './src/tema';

const META_DIARIA = 2000;

export default function App() {
  const [registros, setRegistros] = useState([]);
  const total = registros.reduce((soma, registro) => soma + registro.ml, 0);

  function adicionarCopo(ml) {
    const novo = { id: Date.now(), ml, hora: horaAgora() };
    setRegistros((atuais) => [novo, ...atuais]);
  }

  function removerRegistro(id) {
    setRegistros((atuais) => atuais.filter((registro) => registro.id !== id));
  }

  return (
    <Tela>
      <View style={estilos.topo}>
        <Image source={require('./assets/gota.png')} style={estilos.gota} />
        <Text style={estilos.titulo}>Gota</Text>
        <Text style={estilos.saudacao}>Olá, Angelo Rafael! Bora beber água hoje?</Text>
      </View>

      <ProgressoMeta total={total} meta={META_DIARIA} />

      <Linha>
        <BotaoCopo ml={200} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={300} aoAdicionar={adicionarCopo} />
        <BotaoCopo ml={500} aoAdicionar={adicionarCopo} />
      </Linha>

      <Text style={estilos.secao}>Registros de hoje</Text>
      <FlatList
        style={estilos.lista}
        data={registros}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <ItemRegistro
            ml={item.ml}
            hora={item.hora}
            aoRemover={() => removerRegistro(item.id)}
          />
        )}
        ListEmptyComponent={<ListaVazia texto="Nenhum copo registrado hoje" />}
      />
    </Tela>
  );
}

const estilos = StyleSheet.create({
  topo: {
    alignItems: 'flex-start',
    gap: 4,
  },
  gota: {
    width: 48,
    height: 48,
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: cores.titulo,
  },
  saudacao: {
    fontSize: 16,
    color: cores.textoFraco,
  },
  secao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.texto,
  },
  lista: {
    flex: 1,
  },
});
