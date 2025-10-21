import { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, ActivityIndicator } from "react-native";
import { getRandomUser } from "./api/userApi";

export default function Profile({ route, navigation }) {
  const { count } = route.params;
  const [user, setUser] = useState(null);

  useEffect(() => {
    (async () => {
      const data = await getRandomUser();
      setUser(data);
    })();
  }, []);

  return (
    <View style={styles.container}>
      {!user ? (
        <ActivityIndicator size="large" color="#FFD700" />
      ) : (
        <>
          <Image source={{ uri: user.picture.large }} style={styles.avatar} />
          <Text style={styles.name}>
            {user.name.first} {user.name.last}
          </Text>
          <Text style={styles.email}>{user.email}</Text>
        </>
      )}

      <Text style={styles.points}>Очки: {count}</Text>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#00BFFF" }]}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.buttonText}>⬅ Назад</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#111",
  },
  avatar: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: 20,
  },
  name: {
    fontSize: 26,
    color: "#fff",
    fontWeight: "bold",
  },
  email: {
    color: "#aaa",
    marginBottom: 30,
  },
  points: {
    fontSize: 20,
    color: "#FFD700",
    marginBottom: 40,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
  },
});
