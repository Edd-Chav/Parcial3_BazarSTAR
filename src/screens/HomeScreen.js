import { View, Text, Image, ScrollView, TouchableOpacity, StyleSheet } from "react-native";
import logo from "../../assets/logo.png";
import banner1 from "../../assets/jeanchrome.jpeg";
import banner2 from "../../assets/chaquetademezclilla.jpg";
import { featuredProducts } from "../services/products";

export default function HomeScreen({ navigation }) {
    return (
        <ScrollView style={styles.container}>
            <View style={styles.heroSection}>
                <Image source={logo} style={styles.logo} />

                <Text style={styles.brandName}>BazarSTAR</Text>
                <Text style={styles.heroText}>
                    Moda urbana con piezas destacadas, promos activas y una experiencia de compra mas clara.
                </Text>
            </View>

            <Image source={banner1} style={styles.banner} />

            <Text style={styles.sectionTitle}>Productos destacados</Text>

            <View style={styles.productsPreview}>
                {featuredProducts.map((product) => (
                    <TouchableOpacity
                        key={product.id}
                        style={styles.productCard}
                        activeOpacity={0.9}
                        onPress={() => navigation.navigate("ProductDetail", product)}
                    >
                        <Image source={product.image} style={styles.featuredImage} />
                        <Text style={styles.productText}>{product.name}</Text>
                        <Text style={styles.productPrice}>${product.price}</Text>
                    </TouchableOpacity>
                ))}
            </View>

            <Image source={banner2} style={styles.banner} />

            <View style={styles.calloutCard}>
                <Text style={styles.calloutTitle}>Lleva tu estilo un paso mas alla</Text>
                <Text style={styles.calloutBody}>
                    Explora el catalogo completo o revisa las ofertas de la semana desde las tabs.
                </Text>
            </View>

            <TouchableOpacity
                style={styles.button}
                onPress={() => navigation.navigate("ProductList")}
            >
                <Text style={styles.buttonText}>Ver catálogo</Text>
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.secondaryButton}
                onPress={() => navigation.navigate("Carrito")}
            >
                <Text style={styles.secondaryButtonText}>Ir al carrito</Text>
            </TouchableOpacity>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#F8FAFC",
    },
    heroSection: {
        paddingHorizontal: 20,
        paddingTop: 12,
    },
    logo: {
        width: 120,
        height: 120,
        alignSelf: "center",
        marginTop: 10,
        resizeMode: "contain",
    },
    brandName: {
        fontSize: 30,
        fontWeight: "800",
        color: "#111827",
        alignSelf: "center",
        marginTop: 6,
        marginBottom: 4,
        letterSpacing: 1.2,
    },
    heroText: {
        fontSize: 15,
        color: "#475569",
        textAlign: "center",
        lineHeight: 22,
        marginTop: 10,
    },
    banner: {
        width: "90%",
        height: 180,
        alignSelf: "center",
        borderRadius: 18,
        marginTop: 20,
    },
    sectionTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "#0F172A",
        marginLeft: 20,
        marginTop: 30,
        letterSpacing: 0.3,
    },
    productsPreview: {
        flexDirection: "row",
        justifyContent: "space-around",
        marginTop: 20,
        paddingHorizontal: 10,
    },
    productCard: {
        width: "47%",
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        justifyContent: "flex-start",
        alignItems: "center",
        elevation: 2,
        shadowColor: "#CBD5E0",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        borderWidth: 1,
        borderColor: "#EDF2F7",
        paddingBottom: 10,
        overflow: "hidden",
    },
    featuredImage: {
        width: "100%",
        height: 110,
        resizeMode: "cover",
    },
    productText: {
        fontSize: 14,
        fontWeight: "700",
        color: "#334155",
        textAlign: "center",
        marginTop: 8,
        paddingHorizontal: 6,
    },
    productPrice: {
        marginTop: 4,
        fontSize: 14,
        fontWeight: "700",
        color: "#0F766E",
    },
    calloutCard: {
        marginHorizontal: 20,
        marginTop: 22,
        padding: 18,
        borderRadius: 18,
        backgroundColor: "#FFF7ED",
        borderWidth: 1,
        borderColor: "#FED7AA",
    },
    calloutTitle: {
        fontSize: 18,
        fontWeight: "700",
        color: "#9A3412",
    },
    calloutBody: {
        marginTop: 8,
        color: "#7C2D12",
        lineHeight: 21,
    },
    button: {
        backgroundColor: "#111827",
        marginHorizontal: 20,
        marginTop: 30,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 14,
        alignItems: "center",
    },
    buttonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#FFFFFF",
        letterSpacing: 0.5,
    },
    secondaryButton: {
        backgroundColor: "#FFFFFF",
        marginHorizontal: 20,
        marginTop: 14,
        marginBottom: 40,
        paddingVertical: 14,
        paddingHorizontal: 24,
        borderRadius: 14,
        alignItems: "center",
        borderWidth: 1,
        borderColor: "#CBD5E1",
    },
    secondaryButtonText: {
        fontSize: 16,
        fontWeight: "600",
        color: "#0F172A",
        letterSpacing: 0.5,
    },
});