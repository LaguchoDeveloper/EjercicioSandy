import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function ProductosScreen({ route, navigation }) {
  const categoria = route.params?.categoria ?? 'General';

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Productos</Text>
      <Text style={{ marginBottom: 12 }}>Categoría recibida: {categoria}</Text>

      <Button title="Contactar soporte" onPress={() => navigation.navigate('Contacto', { asunto: 'Consulta sobre ' + categoria })} />
      <View style={{ height: 12 }} />
      <Button title="Volver al Inicio" onPress={() => navigation.navigate('Inicio')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:22, fontWeight:'bold', marginBottom:10 }
});
