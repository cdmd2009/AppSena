import { View, Text, StyleSheet } from "react-native";

function TarjetaPadre (){
    return (
        <View style = {styles.contenedor}>
            <Text style = {styles.titulo}>Nombre producto</Text>
            <Text style = {styles.valores}>Valor unitario</Text>
            <Text style = {styles.valores}>Valor total</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    contenedor: {
        //flex: 1, 
        backgroundColor: "#662222",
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