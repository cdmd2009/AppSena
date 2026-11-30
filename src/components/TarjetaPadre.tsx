import { View, Text, StyleSheet } from "react-native";
import Boton from "./Boton"
export default function TarjetaPadre ({
    nombre,
    precio,
    cantidad,
    onAumentar,
    onDisminuir
}){
    const subtotal = precio * cantidad;

    return (
        <View style = {styles.contenedor}>
            <Text style = {styles.titulo}>{nombre}</Text>
            <Text style = {styles.valores}>Valor unitario</Text>
            <Text style = {styles.valores}>Valor total</Text>
            <Boton></Boton>
            <Boton></Boton>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        //flex: 1, 
        backgroundColor: "#968d8d",
        borderRadius: 6,
        justifyContent: "center",
        alignItems: "center"

    },
    valores: {
        color: "#1854c5",
        fontSize: 20
    },
    titulo: {
        color: "#25791a",
        fontSize: 30
    }
})