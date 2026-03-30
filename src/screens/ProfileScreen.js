import { View, Text, Image, StyleSheet } from "react-native";

export default function ProfileScreen({ cartCount }) {
  return (
    <View style={styles.container}>
      <View style={styles.profileCard}>
        <Image
          source={require("../../assets/logo.png")}
          style={styles.image}
        />
        <Text style={styles.name}>Usuario Demo</Text>
        <Text style={styles.email}>usuario@correo.com</Text>
        <Text style={styles.role}>Comprador frecuente</Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Nombre</Text>
          <Text style={styles.infoValue}>Usuario Demo</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Correo</Text>
          <Text style={styles.infoValue}>usuario@correo.com</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Productos en carrito</Text>
          <Text style={styles.infoValue}>{cartCount}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    justifyContent: "center",
    padding: 20,
  },
  profileCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 24,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E2E8F0",
    shadowColor: "#CBD5E0",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.18,
    shadowRadius: 8,
    elevation: 4,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 28,
    marginBottom: 20,
    resizeMode: "contain",
    backgroundColor: "#FFF7ED",
  },
  name: {
    fontSize: 24,
    fontWeight: "800",
    color: "#0F172A",
  },
  email: {
    fontSize: 16,
    color: "#475569",
    marginTop: 8,
  },
  role: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: "700",
    color: "#C2410C",
    backgroundColor: "#FFEDD5",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  infoCard: {
    width: "100%",
    marginTop: 14,
    borderRadius: 16,
    backgroundColor: "#F8FAFC",
    padding: 14,
  },
  infoLabel: {
    fontSize: 12,
    color: "#64748B",
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  infoValue: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
  },
});