import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import ProductListScreen from "./src/screens/ProductListScreen";
import ProductDetailScreen from "./src/screens/ProductDetailScreen";
import useCartStore from "./src/store/cartStore";

const Stack = createNativeStackNavigator();
const queryClient = new QueryClient();

export default function App() {
  const cartCount = useCartStore((state) => state.cart.length);

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen
            name="Products"
            component={ProductListScreen}
            options={{
              title: `Products 🛒 ${cartCount}`,
            }}
          />
          <Stack.Screen
            name="Details"
            component={ProductDetailScreen}
            options={{ title: "Product Details" }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </QueryClientProvider>
  );
}
