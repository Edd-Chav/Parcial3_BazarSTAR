import { Alert, View, Text, Image, StyleSheet, ScrollView, TouchableOpacity } from "react-native";

export default function ProductDetailScreen({ route, cart, setCart }) {
    const { id, name, price, image, description, category, accent } = route.params;
    const imageSource = typeof image === "string" ? { uri: image } : image;
    const cartItem = cart.find((item) => item.id === id);

    const handleAddToCart = () => {
        const newProduct = { id, name, price, image };
        setCart(newProduct);
        Alert.alert(
            "Carrito actualizado",
            cartItem
                ? "Se aumento la cantidad de este producto en tu carrito."
                : "El producto se agrego al carrito."
        );
    };

    return (
        <ScrollView style={styles.container}>
            <View style={styles.heroCard}>
                <Image
                    source={imageSource}
                    style={styles.image}
                    resizeMode="contain"
                />
            </View>

            <View style={styles.infoContainer}>
                <Text style={styles.eyebrow}>BazarSTAR</Text>
                <View style={[styles.badge, accent ? { backgroundColor: accent } : null]}>
                    <Text style={styles.badgeText}>{category || "Coleccion"}</Text>
                </View>
                <Text style={styles.name}>{name}</Text>

                <Text style={styles.price}>${price}</Text>

                <Text style={styles.helperText}>
                    {cartItem ? `Ya tienes ${cartItem.quantity} en el carrito.` : "Disponible para entrega inmediata."}
                </Text>

                <Text style={styles.description}>{description}</Text>

                <TouchableOpacity style={styles.button} onPress={handleAddToCart}>
                    <Text style={styles.buttonText}>{cartItem ? "Agregar uno mas" : "Agregar al carrito"}</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F9FAFB",
    },
    heroCard: {
        marginTop: 18,
        marginHorizontal: 16,
        height: 300,
        backgroundColor: "#FFFFFF",
        borderRadius: 20,
        borderWidth: 1,
        borderColor: "#E2E8F0",
        padding: 18,
        elevation: 2,
        shadowColor: "#CBD5E0",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.18,
        shadowRadius: 4,
    },
    image: {
        width: "100%",
        height: "100%",
    },
    infoContainer: {
        padding: 20,
        paddingTop: 18,
    },
    eyebrow: {
        fontSize: 13,
        fontWeight: "700",
        color: "#718096",
        letterSpacing: 1.4,
        textTransform: "uppercase",
    },
    badge: {
        alignSelf: "flex-start",
        backgroundColor: "#111827",
        paddingHorizontal: 10,
        paddingVertical: 5,
        borderRadius: 999,
        marginTop: 10,
    },
    badgeText: {
        color: "#FFFFFF",
        fontSize: 11,
        fontWeight: "700",
        textTransform: "uppercase",
        letterSpacing: 0.4,
    },
    name: {
        fontSize: 26,
        fontWeight: "bold",
        color: "#2D3748",
        marginTop: 8,
    },
    price: {
        fontSize: 22,
        color: "#1A202C",
        marginTop: 10,
        fontWeight: "600",
    },
    helperText: {
        marginTop: 10,
        fontSize: 14,
        color: "#0F766E",
        fontWeight: "600",
    },
    description: {
        marginTop: 20,
        fontSize: 16,
        color: "#4A5568",
        lineHeight: 24,
        backgroundColor: "#FFFFFF",
        borderWidth: 1,
        borderColor: "#E2E8F0",
        borderRadius: 16,
        padding: 16,
    },
    button: {
        backgroundColor: "#111827",
        padding: 15,
        borderRadius: 10,
        marginTop: 20,
        alignItems: "center",
    },
    buttonText: {
        color: "#FFFFFF",
        fontSize: 16,
        fontWeight: "600",
    },
});