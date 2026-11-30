import { View, StyleSheet, Text } from "react-native";
import TarjetaPadre from "@/components/TarjetaPadre"
import { useState } from "react";

const [productos, setProductos] = useState([
  {
        id: 1,
        nombre: "Teclado",
        precio: 50000,
        cantidad: 0
    },
    {
        id: 2,
        nombre: "Mouse",
        precio: 30000,
        cantidad: 0
    },
    {
        id: 3,
        nombre: "Monitor",
        precio: 450000,
        cantidad: 0
    }
])
const aumentar = (id) => {
    setProductos(productos.map(producto =>
        producto.id === id
            ? { ...producto, cantidad: producto.cantidad + 1 }
            : producto
    ));
};

const disminuir = (id) => {
    setProductos(productos.map(producto =>
        producto.id === id && producto.cantidad > 0
            ? { ...producto, cantidad: producto.cantidad - 1 }
            : producto
    ));
};

const total = productos.reduce(
    (acumulado, producto) =>
        acumulado + (producto.precio * producto.cantidad),
    0
);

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