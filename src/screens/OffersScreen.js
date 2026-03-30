import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { offerCards } from "../services/products";

export default function OffersScreen({ navigation, cartCount }) {
  return (
    <View style={styles.container}>
      <Text style={styles.eyebrow}>Extras</Text>
      <Text style={styles.title}>Ofertas y promos</Text>

      <FlatList
        data={offerCards}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={[styles.offerCard, { backgroundColor: item.color }]}>
            <Text style={styles.offerTitle}>{item.title}</Text>
            <Text style={styles.offerSubtitle}>{item.subtitle}</Text>
            <Text style={styles.offerDescription}>{item.description}</Text>
          </View>
        )}
        contentContainerStyle={styles.listContent}
        ListFooterComponent={
          <View style={styles.footerCard}>
            <Text style={styles.footerTitle}>Tu carrito actual</Text>
            <Text style={styles.footerValue}>{cartCount} productos</Text>

            <TouchableOpacity
              style={styles.primaryButton}
              onPress={() => navigation.navigate("Inicio", { screen: "ProductList" })}
            >
              <Text style={styles.primaryButtonText}>Ver catálogo</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.secondaryButton}
              onPress={() => navigation.navigate("Carrito")}
            >
              <Text style={styles.secondaryButtonText}>Ir al carrito</Text>
            </TouchableOpacity>
          </View>
        }
      />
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
    fontSize: 28,
    fontWeight: "800",
    color: "#0F172A",
    marginTop: 6,
  },
  listContent: {
    paddingTop: 10,
    paddingBottom: 24,
  },
  offerCard: {
    borderRadius: 22,
    padding: 20,
    marginBottom: 14,
  },
  offerTitle: {
    color: "#FFFFFF",
    fontSize: 24,
    fontWeight: "800",
  },
  offerSubtitle: {
    color: "#E2E8F0",
    fontSize: 15,
    fontWeight: "700",
    marginTop: 8,
  },
  offerDescription: {
    color: "#F8FAFC",
    lineHeight: 22,
    marginTop: 10,
  },
  footerCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 20,
    marginTop: 8,
    borderWidth: 1,
    borderColor: "#E2E8F0",
  },
  footerTitle: {
    fontSize: 16,
    color: "#64748B",
    fontWeight: "700",
  },
  footerValue: {
    fontSize: 28,
    color: "#111827",
    fontWeight: "800",
    marginTop: 8,
    marginBottom: 18,
  },
  primaryButton: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  primaryButtonText: {
    color: "#FFFFFF",
    fontWeight: "700",
    fontSize: 15,
  },
  secondaryButton: {
    marginTop: 12,
    borderWidth: 1,
    borderColor: "#CBD5E1",
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#0F172A",
    fontWeight: "700",
    fontSize: 15,
  },
});