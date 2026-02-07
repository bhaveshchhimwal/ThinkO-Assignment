import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import { useQuery } from "@tanstack/react-query";
import useCartStore from "../store/cartStore";

const fetchProduct = async (id) => {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) throw new Error("Error fetching product");
  return res.json();
};

export default function ProductDetailScreen({ route }) {
  const { id } = route.params;
  const addToCart = useCartStore((state) => state.addToCart);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => fetchProduct(id),
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  }

  if (isError) {
    return <Text>Error loading product</Text>;
  }

  return (
    <View style={styles.container}>
      <Image source={{ uri: data.thumbnail }} style={styles.image} />

      <Text style={styles.title}>{data.title}</Text>
      <Text style={styles.description}>{data.description}</Text>

      <View style={styles.footer}>
        <Text style={styles.price}>₹ {data.price}</Text>
        <TouchableOpacity
          style={styles.button}
          onPress={() => addToCart(data)}
        >
          <Text style={styles.buttonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = {
  container: {
    padding: 16,
    backgroundColor: "#fff",
    flex: 1,
  },
  image: {
    width: "100%",
    height: 250,
    borderRadius: 12,
    marginBottom: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    color: "#555",
    marginBottom: 20,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#2e7d32",
  },
  button: {
    backgroundColor: "#000",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
};
