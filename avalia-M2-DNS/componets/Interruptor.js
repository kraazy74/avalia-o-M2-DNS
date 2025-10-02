import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, Text, View,Button } from 'react-native';

export default function Interruptor() {

    // Estado para armazenar se está ligado ou desligado
  const [ligado, setLigado] = useState(false);

  // Função para alternar o estado
  const alternar = () => {
    setLigado(!ligado);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Interruptor</Text>

      {/* Mostra se está ligado ou desligado */}
      <Text style={styles.status}>
        {ligado ? "💡 Ligado" : "🌑 Desligado"}
      </Text>

      {/* Botão para mudar o estado */}
      <Button 
        title={ligado ? "Desligar" : "Ligar"} 
        onPress={alternar} 
      />
    </View>
  );

}

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f5f5f5"
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20
  },
  status: {
    fontSize: 20,
    marginBottom: 20
  }
});