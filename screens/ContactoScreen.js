import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ContactoScreen({ route, navigation }) {
  const mensaje = route.params?.mensaje ?? route.params?.asunto ?? 'Sin asunto';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contacto</Text>
      <Text style={{ marginBottom: 20 }}>Mensaje / Asunto recibido: {mensaje}</Text>

      <Button title="Volver al Inicio" onPress={() => navigation.navigate('Inicio')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:22, fontWeight:'bold', marginBottom:10 }
});
