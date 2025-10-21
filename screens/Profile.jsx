import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Profile({ navigation }) {
  const [name, setName] = useState("");

  useEffect(() => {
    loadName();
  }, []);

  const loadName = async () => {
    try {
      const saved = await AsyncStorage.getItem("userName");
      if (saved) setName(saved);
    } catch (e) {
      console.log("Ошибка загрузки:", e);
    }
  };

  const saveName = async () => {
    try {
      await AsyncStorage.setItem("userName", name);
      Alert.alert("✅ Успешно", `Имя сохранено: ${name}`);
    } catch (e) {
      console.log("Ошибка сохранения:", e);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <Text style={styles.title}>Профиль</Text>

      <TextInput
        style={styles.input}
        placeholder="Введите имя"
        value={name}
        onChangeText={setName}
      />

      <TouchableOpacity style={styles.button} onPress={saveName}>
        <Text style={styles.buttonText}>Сохранить</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#8E8E93" }]}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>← Назад</Text>
      </TouchableOpacity>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 16, color: "#111" },
  input: {
    width: "90%",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 12,
    padding: 10,
    marginBottom: 15,
    fontSize: 16,
  },
  button: {
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    marginVertical: 5,
    width: "80%",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: 16 },
});
