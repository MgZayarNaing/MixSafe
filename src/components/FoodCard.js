import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';

export default function FoodCard({ food1, food2, reason }) {
  return (
    <View style={styles.card}>
      <View style={styles.foodRow}>
        {/* Left food */}
        <View style={styles.foodItem}>
          <Image
            source={{ uri: getFoodImage(food1) }}
            style={styles.foodImage}
          />
          <Text style={styles.foodName}>{food1}</Text>
        </View>

        {/* Center "VS" */}
        <View style={styles.centerSection}>
          <Text style={styles.vsText}>VS</Text>
          <Text style={styles.reason}>{reason}</Text>
        </View>

        {/* Right food */}
        <View style={styles.foodItem}>
          <Image
            source={{ uri: getFoodImage(food2) }}
            style={styles.foodImage}
          />
          <Text style={styles.foodName}>{food2}</Text>
        </View>
      </View>
    </View>
  );
}

// 🧠 Local helper for image placeholder
function getFoodImage(foodName) {
  // You can replace with your local image path if you have assets
  // Example: return require('../assets/milk.png');
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(foodName)}&background=f0f0f0&color=555&size=128`;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 12,
    marginVertical: 10,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 6,
    elevation: 3,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  foodItem: {
    alignItems: 'center',
    flex: 1,
  },
  foodImage: {
    width: 70,
    height: 70,
    borderRadius: 14,
    backgroundColor: '#fafafa',
    marginBottom: 6,
  },
  foodName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#333',
  },
  centerSection: {
    alignItems: 'center',
    flex: 0.8,
  },
  vsText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  reason: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2ecc71',
    marginTop: 4,
  },
});
