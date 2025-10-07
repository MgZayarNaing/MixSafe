import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { getDBConnection, createTable, seedDatabase, getAllCombos } from '../database/db';
import FoodCard from '../components/FoodCard';
import SearchBar from '../components/SearchBar';

export default function HomeScreen() {
  const [data, setData] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    async function loadData() {
      const db = await getDBConnection();
      await createTable(db);
      await seedDatabase(db);
      const combos = await getAllCombos(db);
      setData(combos);
    }
    loadData();
  }, []);

  // search filter
  const filteredData = data.filter(item =>
    `${item.food1} ${item.food2}`.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <View style={styles.container}>
      {/* Green header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>FoodDi</Text>
      </View>

      {/* Search bar */}
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Food list */}
      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id?.toString()}
        renderItem={({ item }) => (
          <FoodCard food1={item.food1} food2={item.food2} reason={item.reason} />
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: {
    backgroundColor: '#5cb85c',
    paddingTop: 50,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: 'bold',
  },
});
