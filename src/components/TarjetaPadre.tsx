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
            <Text style = {styles.valores}>Valor unitario ${precio}</Text>
            <Text style = {styles.valores}>Cantidad: {cantidad}</Text>
            <Text style = {styles.valores}>Subtotal: ${subtotal}</Text>
            <View style = {styles.botones}>
                <Boton
                titulo="Aumentar + "
                onPress={onAumentar}
                color="#25791a"/>      
                <Boton
                titulo="Disminuir - "
                onPress={onDisminuir}
                color="#8d3030"/>
            </View>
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
    },
    botones: {
        flexDirection: "row",
        justifyContent: "center"

    }
})