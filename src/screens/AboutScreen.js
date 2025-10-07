import React from 'react';
import { View, Text, Linking, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function AboutScreen() {
  const handleEmail = () => {
    Linking.openURL('mailto:yourname@example.com?subject=MixSafe App Feedback');
  };

  const handleGitHub = () => {
    Linking.openURL('https://github.com/yourusername');
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>ℹ️ MixSafe အကြောင်း</Text>

      <Text style={styles.paragraph}>
        MixSafe ဟာ offline အလုပ်လုပ်နိုင်တဲ့ app ဖြစ်ပြီး  
        "တွဲမစားသင့်သောအစားအစာများ" ကို သိမ်းဆည်းပြသပေးပါတယ်။  
        အားလုံးအတွက် အစာအာဟာရသိပ္ပံအပေါ် အခြေခံပြီး  
        အစားအစာတွဲခြင်းအမှားများကိုရှောင်ရှားနိုင်အောင် လုပ်ပေးပါတယ်။
      </Text>

      <Text style={styles.sectionTitle}>📱 အသုံးပြုပုံ</Text>
      <Text style={styles.paragraph}>
        1️⃣ Home စာမျက်နှာတွင် အစားအစာတွဲဖက်များကြည့်ပါ။{'\n'}
        2️⃣ Search စာမျက်နှာတွင် အစားအစာအမည်ဖြင့် ရှာနိုင်ပါသည်။{'\n'}
        3️⃣ Offline ဖြစ်သောကြောင့် Internet မလိုအပ်ပါ။
      </Text>

      <Text style={styles.sectionTitle}>👨‍💻 Developer Info</Text>
      <Text style={styles.paragraph}>Developer: [သင့်နာမည်]</Text>

      <TouchableOpacity onPress={handleEmail}>
        <Text style={styles.link}>📧 yourname@example.com</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={handleGitHub}>
        <Text style={styles.link}>🌐 GitHub Profile</Text>
      </TouchableOpacity>

      <Text style={[styles.paragraph, { marginTop: 20, fontSize: 12, color: '#888' }]}>
        Version 1.0.0 • MixSafe © {new Date().getFullYear()}
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  sectionTitle: { fontSize: 18, fontWeight: '600', marginTop: 20, marginBottom: 8 },
  paragraph: { fontSize: 16, lineHeight: 24, color: '#333' },
  link: { fontSize: 16, color: '#007AFF', marginTop: 5 },
});
