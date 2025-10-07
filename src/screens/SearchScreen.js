import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, FlatList, StyleSheet } from 'react-native';
import { getDBConnection, getAllCombos } from '../database/db';

export default function SearchScreen() {
  const [data, setData] = useState([]);       // all items from db
  const [search, setSearch] = useState('');   // search input
  const [filtered, setFiltered] = useState([]); // filtered results

  useEffect(() => {
    async function loadData() {
      const db = await getDBConnection();
      const combos = await getAllCombos(db);
      setData(combos);
      setFiltered(combos);
    }
    loadData();
  }, []);

  useEffect(() => {
    const result = data.filter(
      (item) =>
        item.food1.toLowerCase().includes(search.toLowerCase()) ||
        item.food2.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🔍 ရှာဖွေခြင်း</Text>
      <TextInput
        placeholder="အစားအစာနာမည် ရိုက်ပါ (ဥပမာ - နို့)"
        value={search}
        onChangeText={setSearch}
        style={styles.input}
      />
      {filtered.length === 0 ? (
        <Text style={{ marginTop: 20 }}>မတွေ့ပါ။</Text>
      ) : (
        <FlatList
          data={filtered}
          keyExtractor={(item) => item.id?.toString()}
          renderItem={({ item }) => (
            <Text style={styles.item}>
              🍎 {item.food1} + {item.food2} → {item.reason}
            </Text>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 10 },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 8,
    marginBottom: 15,
  },
  item: { marginBottom: 6, fontSize: 16 },
});
