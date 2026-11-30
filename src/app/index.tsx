import { View, StyleSheet, Text } from "react-native";
import TarjetaPadre from "@/components/TarjetaPadre"
const inicio = () =>{
  return(
  <View style={styles.contenedor}>
    <Text style={styles.titulo} >
      App Sena
      </Text>

      <TarjetaPadre></TarjetaPadre>
  </View>)
}

export default inicio

const styles = StyleSheet.create({
  titulo:{
    fontSize:30,
    color: '#fd0909'
  },
  contenedor:{
    flex: 1,
    alignItems:"center",
    justifyContent:"center"
  }
})