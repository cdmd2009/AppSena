
import { View, StyleSheet, Text, ScrollView } from "react-native";
import { useState } from "react";
import TarjetaPadre from "@/components/TarjetaPadre";

const Inicio = () => {

    const [productos, setProductos] = useState([
        {
            id: 1,
            nombre: "Teclado",
            precio: 50000,
            cantidad: 0
        }
    ]);

    // Aumentar cantidad
    const aumentar = (id) => {
        setProductos(productos.map(producto =>
            producto.id === id
                ? { ...producto, cantidad: producto.cantidad + 1 }
                : producto
        ));
    };

    // Disminuir cantidad
    const disminuir = (id) => {
        setProductos(productos.map(producto =>
            producto.id === id && producto.cantidad > 0
                ? { ...producto, cantidad: producto.cantidad - 1 }
                : producto
        ));
    };

    // Calcular total del pedido
    const total = productos.reduce(
        (acumulado, producto) =>
            acumulado + (producto.precio * producto.cantidad),
        0
    );

    return (
        <ScrollView contentContainerStyle={styles.contenedor}>

            <Text style={styles.titulo}>
                App Sena - Pedidos
            </Text>

            {productos.map(producto => (
                <TarjetaPadre
                    key={producto.id}
                    nombre={producto.nombre}
                    precio={producto.precio}
                    cantidad={producto.cantidad}
                    onAumentar={() => aumentar(producto.id)}
                    onDisminuir={() => disminuir(producto.id)}
                />
            ))}

            <View style={styles.resumen}>
                <Text style={styles.total}>
                    Total del pedido:
                </Text>

                <Text style={styles.precioTotal}>
                    ${total}
                </Text>
            </View>

        </ScrollView>
    );
};

export default Inicio;

const styles = StyleSheet.create({
    contenedor: {
        alignItems: "center",
        paddingVertical: 30
    },
    titulo: {
        fontSize: 28,
        color: "#fd0909",
        fontWeight: "bold",
        marginBottom: 20
    },
    resumen: {
        backgroundColor: "#333333",
        padding: 20,
        borderRadius: 10,
        width: "90%",
        alignItems: "center",
        marginTop: 15
    },
    total: {
        color: "#FFFFFF",
        fontSize: 22
    },
    precioTotal: {
        color: "#53df53",
        fontSize: 28,
        fontWeight: "bold"
    }
});
