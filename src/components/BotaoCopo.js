import { Pressable, StyleSheet, Text } from 'react-native';
import { cores } from '../tema';

export default function BotaoCopo({ ml, aoAdicionar }) {
  return (
    <Pressable style={estilos.botao} onPress={() => aoAdicionar(ml)}>
      <Text style={estilos.texto}>+{ml} ml</Text>
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: cores.agua,
    borderRadius: 12,
    padding: 12,
  },
  texto: {
    color: cores.textoNoAzul,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
