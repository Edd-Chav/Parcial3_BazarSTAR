import { View, Text, StyleSheet, FlatList } from "react-native";
import ProductCard from "../components/ProductCard";
import { products } from "../services/products";

export default function ProductListScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>BazarSTAR</Text>
      <Text style={styles.title}>Catálogo de productos</Text>
      <Text style={styles.subtitle}>Explora prendas destacadas, revisa su categoria y toca una tarjeta para ver el detalle.</Text>
      <FlatList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            id={item.id}
            name={item.name}
            price={item.price}
            image={item.image}
            description={item.description}
            category={item.category}
            accent={item.accent}
            navigation={navigation}
          />
        )}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    paddingHorizontal: 16,
    paddingTop: 18,
  },
  eyebrow: {
    fontSize: 13,
    fontWeight: "700",
    color: "#718096",
    letterSpacing: 1.4,
    textTransform: "uppercase",
  },
  title: {
    fontSize: 26,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 18,
  },
  listContainer: {
    paddingBottom: 24,
  },
});