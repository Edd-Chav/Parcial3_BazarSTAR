import { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import ProductListScreen from "../screens/ProductListScreen";
import ProductDetailScreen from "../screens/ProductDetailScreen";
import CartScreen from "../screens/CartScreen";
import OffersScreen from "../screens/OffersScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function HomeStack({ cart, onAddToCart }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          backgroundColor: "#FFF7ED",
        },
        headerTintColor: "#111827",
        headerTitleStyle: {
          fontWeight: "700",
        },
        contentStyle: {
          backgroundColor: "#F8FAFC",
        },
      }}
    >
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ title: "Inicio" }}
      />
      <Stack.Screen
        name="ProductList"
        component={ProductListScreen}
        options={{ title: "Productos" }}
      />
      <Stack.Screen
        name="ProductDetail"
        options={{ title: "Detalle del producto" }}
      >
        {(props) => (
          <ProductDetailScreen
            {...props}
            cart={cart}
            setCart={onAddToCart}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}

export default function AppNavigator() {
  const [cart, setCart] = useState([]);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product) => {
    setCart((currentCart) => {
      const existingProduct = currentCart.find((item) => item.id === product.id);

      if (existingProduct) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const handleRemoveFromCart = (productId) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ color, size }) => {
            let iconName;

            if (route.name === "Inicio") {
              iconName = "home";
            } else if (route.name === "Ofertas") {
              iconName = "pricetags";
            } else if (route.name === "Carrito") {
              iconName = "cart";
            } else if (route.name === "Perfil") {
              iconName = "person";
            }

            return <Ionicons name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#111827",
          tabBarInactiveTintColor: "#64748B",
          tabBarStyle: {
            backgroundColor: "#FFFFFF",
            borderTopWidth: 0,
            height: 70,
            paddingBottom: 8,
            paddingTop: 8,
          },
          tabBarLabelStyle: {
            fontWeight: "700",
            fontSize: 12,
          },
          headerStyle: {
            backgroundColor: "#FFF7ED",
          },
          headerTintColor: "#111827",
          headerTitleStyle: {
            fontWeight: "700",
          },
        })}
      >
        <Tab.Screen name="Inicio" options={{ headerShown: false }}>
          {() => <HomeStack cart={cart} onAddToCart={handleAddToCart} />}
        </Tab.Screen>
        <Tab.Screen name="Ofertas">
          {(props) => <OffersScreen {...props} cartCount={cartCount} />}
        </Tab.Screen>
        <Tab.Screen
          name="Carrito"
          options={{ tabBarBadge: cartCount > 0 ? cartCount : undefined }}
        >
          {(props) => (
            <CartScreen
              {...props}
              cart={cart}
              onRemoveItem={handleRemoveFromCart}
              onClearCart={handleClearCart}
            />
          )}
        </Tab.Screen>
        <Tab.Screen name="Perfil">
          {(props) => <ProfileScreen {...props} cartCount={cartCount} />}
        </Tab.Screen>
      </Tab.Navigator>
    </NavigationContainer>
  );
}