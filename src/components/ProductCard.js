import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";

export default function ProductCard({ id, name, price, image, description, category, accent, navigation }) {
  const imageSource = typeof image === "string" ? { uri: image } : image;

  return (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.85}
      onPress={() =>
        navigation.navigate("ProductDetail", {
          id,
          name,
          price,
          image,
          description,
          category,
          accent,
        })
      }
    >
      <View style={styles.imageContainer}>
        <Image
          source={imageSource}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoContainer}>
        <View style={[styles.badge, accent ? { backgroundColor: accent } : null]}>
          <Text style={styles.badgeText}>{category || "Coleccion"}</Text>
        </View>
        <Text style={styles.productName}>{name}</Text>
        <Text style={styles.productPrice}>${price}</Text>
      </View>

    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 16,
    overflow: "hidden",
    marginBottom: 18,
    borderWidth: 1,
    borderColor: "#E2E8F0",
    elevation: 2,
    shadowColor: "#CBD5E0",
    shadowOpacity: 0.18,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  imageContainer: {
    width: "100%",
    height: 220,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  infoContainer: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 16,
  },
  badge: {
    alignSelf: "flex-start",
    backgroundColor: "#111827",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    marginBottom: 10,
  },
  badgeText: {
    color: "#FFFFFF",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.4,
    textTransform: "uppercase",
  },
  productName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#2D3748",
  },
  productPrice: {
    fontSize: 16,
    color: "#4A5568",
    marginTop: 6,
    fontWeight: "600",
  },
});

