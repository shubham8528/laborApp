import React from "react";
import {
  Text,
  View,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";

export default function Index() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>I am a...</Text>
      <TouchableOpacity style={[styles.card, styles.labourCard]}>
        <Text style={styles.cardTitle}>Labour</Text>
        <Text style={styles.cardSubtitle}>Looking for daily work</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.card, styles.builderCard]}>
        <Text style={styles.cardTitle}>Builder/Contractor</Text>
        <Text style={styles.cardSubtitle}>Need workers for projects</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f5f0",
    justifyContent: "center",
    alignItems: "center",
    padding: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 32,
  },
  card: {
    width: "100%",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  labourCard: {
    backgroundColor: "#ffe5d1",
  },
  builderCard: {
    backgroundColor: "#d1eaff",
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: "#555",
  },
});
