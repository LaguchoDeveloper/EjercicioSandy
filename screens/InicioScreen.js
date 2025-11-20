import React from 'react';
import { View, Text, Button, StyleSheet } from 'react-native';

export default function InicioScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Inicio</Text>

      <Button
        title="Ver Productos (envía categoría)"
        onPress={() => navigation.navigate('Productos', { categoria: 'Ropa' })}
      />

      <View style={{ height: 12 }} />

      <Button
        title="Ir a Contacto (envía mensaje)"
        onPress={() => navigation.navigate('Contacto', { mensaje: 'Hola desde Inicio' })}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:'center', alignItems:'center', padding:20 },
  title: { fontSize:24, fontWeight:'bold', marginBottom:20 }
});
