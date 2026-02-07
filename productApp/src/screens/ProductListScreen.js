import {
  FlatList,
  Text,
  Image,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from "react-native";
import { useQuery } from "@tanstack/react-query";

const fetchProducts = async () => {
  const res = await fetch("https://dummyjson.com/products");
  if (!res.ok) throw new Error("Error fetching products");
  return res.json();
};

export default function ProductListScreen({ navigation }) {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  if (isLoading) {
    return <ActivityIndicator size="large" style={{ marginTop: 40 }} />;
  }

  if (isError) {
    return <Text style={{ textAlign: "center" }}>Failed to load products</Text>;
  }

  return (
    <FlatList
      data={data.products}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      contentContainerStyle={{ padding: 10 }}
      renderItem={({ item }) => (
        <TouchableOpacity
          onPress={() => navigation.navigate("Details", { id: item.id })}
          style={styles.card}
        >
          <Image source={{ uri: item.thumbnail }} style={styles.image} />
          <Text style={styles.title} numberOfLines={1}>
            {item.title}
          </Text>
          <Text style={styles.price}>₹ {item.price}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = {
  card: {
    flex: 1,
    backgroundColor: "#fff",
    margin: 8,
    borderRadius: 12,
    padding: 10,
    elevation: 4, // Android shadow
  },
  image: {
    width: "100%",
    height: 120,
    borderRadius: 10,
    marginBottom: 8,
  },
  title: {
    fontSize: 14,
    fontWeight: "600",
  },
  price: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "bold",
    color: "#2e7d32",
  },
};
