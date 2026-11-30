import { StyleSheet, Text, TouchableOpacity } from "react-native";

export default function Boton({ titulo, onPress, color }) {
    return (
        <TouchableOpacity
            style={[styles.boton, { backgroundColor: color }]}
            onPress={onPress}
        >
            <Text style={styles.texto}>
                {titulo}
            </Text>
        </TouchableOpacity>
    );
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
});