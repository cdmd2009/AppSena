import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Boton (){
    return (
        <TouchableOpacity style = {styles.Boton}>
            <Text>Aumentar</Text>
        </TouchableOpacity>
    )
}

const styles = StyleSheet.create({
    boton: {
        padding: 10,
        borderRadius: 6,
        margin: 5,
        alignItems: "center"
    },
    texto: {
        color: "#FFFFFF",
        fontWeight: "bold"
    }
})


