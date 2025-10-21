import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView } from "react-native";

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>👋 Добро пожаловать!</Text>
        <Text style={styles.subtitle}>
          Это современное приложение с навигацией, задачами и новостями.
        </Text>

        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("News")}
          >
            <Text style={styles.btnText}>📰 Новости</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("ToDo")}
          >
            <Text style={styles.btnText}>✅ Задачи</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("Gallery")}
          >
            <Text style={styles.btnText}>🖼️ Галерея</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.btn}
            onPress={() => navigation.navigate("Profile")}
          >
            <Text style={styles.btnText}>👤 Профиль</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    textAlign: "center",
    color: "#1c1c1e",
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 17,
    textAlign: "center",
    color: "#555",
    marginBottom: 30,
  },
  buttons: {
    gap: 15,
  },
  btn: {
    backgroundColor: "#fff",
    paddingVertical: 14,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
    alignItems: "center",
  },
  btnText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#007AFF",
  },
});
