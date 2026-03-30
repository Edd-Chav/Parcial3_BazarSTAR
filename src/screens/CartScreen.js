import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from "react-native";

export default function CartScreen({ cart, onRemoveItem, onClearCart }) {
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalProducts = cart.reduce((sum, item) => sum + item.quantity, 0);

    return (
        <View style={styles.container}>
            <Text style={styles.eyebrow}>Resumen</Text>
            <Text style={styles.title}>Mi carrito</Text>
            <View style={styles.summaryCard}>
                <View>
                    <Text style={styles.summaryLabel}>Productos</Text>
                    <Text style={styles.summaryValue}>{totalProducts}</Text>
                </View>
                <View>
                    <Text style={styles.summaryLabel}>Total</Text>
                    <Text style={styles.summaryValue}>${total}</Text>
                </View>
            </View>

            <FlatList
                data={cart}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => {
                    const imageSource = typeof item.image === "string" ? { uri: item.image } : item.image;

                    return (
                        <View style={styles.card}>
                            <Image source={imageSource} style={styles.image} />

                            <View style={styles.info}>
                                <Text style={styles.name}>{item.name}</Text>
                                <Text style={styles.price}>${item.price}</Text>
                                <Text style={styles.quantity}>Cantidad: {item.quantity}</Text>
                            </View>

                            <TouchableOpacity style={styles.removeButton} onPress={() => onRemoveItem(item.id)}>
                                <Text style={styles.removeButtonText}>Eliminar</Text>
                            </TouchableOpacity>
                        </View>
                    );
                }}
                ListEmptyComponent={<Text style={styles.emptyText}>Tu carrito esta vacio</Text>}
                contentContainerStyle={styles.listContainer}
            />

            <TouchableOpacity style={[styles.button, cart.length === 0 && styles.buttonDisabled]} onPress={onClearCart} disabled={cart.length === 0}>
                <Text style={styles.buttonText}>Vaciar carrito</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
        padding: 16,
    },
    eyebrow: {
        fontSize: 13,
        fontWeight: "700",
        color: "#64748B",
        textTransform: "uppercase",
        letterSpacing: 1.2,
    },
    title: {
        fontSize: 26,
        fontWeight: "800",
        color: "#0F172A",
        marginBottom: 16,
        marginTop: 4,
    },
    summaryCard: {
        backgroundColor: "#FFF7ED",
        borderRadius: 18,
        padding: 18,
        marginBottom: 16,
        flexDirection: "row",
        justifyContent: "space-between",
        borderWidth: 1,
        borderColor: "#FED7AA",
    },
    summaryLabel: {
        fontSize: 13,
        color: "#9A3412",
        textTransform: "uppercase",
        letterSpacing: 1,
    },
    summaryValue: {
        marginTop: 8,
        fontSize: 24,
        fontWeight: "800",
        color: "#7C2D12",
    },
    listContainer: {
        paddingBottom: 20,
        flexGrow: 1,
    },
    card: {
        flexDirection: "row",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        marginBottom: 12,
        overflow: "hidden",
        elevation: 3,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        alignItems: "center",
    },
    image: {
        width: 90,
        height: 90,
    },
    info: {
        padding: 12,
        justifyContent: "center",
        flex: 1,
    },
    name: {
        fontSize: 16,
        fontWeight: "600",
        color: "#111111",
    },
    price: {
        fontSize: 15,
        color: "#2ECC71",
        marginTop: 6,
        fontWeight: "600",
    },
    quantity: {
        marginTop: 4,
        fontSize: 13,
        color: "#475569",
        fontWeight: "600",
    },
    removeButton: {
        marginRight: 12,
        backgroundColor: "#FEE2E2",
        paddingHorizontal: 12,
        paddingVertical: 10,
        borderRadius: 10,
    },
    removeButtonText: {
        color: "#B91C1C",
        fontWeight: "700",
        fontSize: 13,
    },
    emptyText: {
        fontSize: 16,
        color: "#777777",
        textAlign: "center",
        marginTop: 40,
    },
    button: {
        backgroundColor: "#000000",
        padding: 15,
        borderRadius: 10,
        alignItems: "center",
    },
    buttonDisabled: {
        opacity: 0.45,
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
});