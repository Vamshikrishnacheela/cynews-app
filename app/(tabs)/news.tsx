import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Linking,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const BASE_URL = 'http://172.18.18.175:3000'; // Android emulator → localhost
// If testing on real phone, replace with your PC's IP:
// const BASE_URL = 'http://192.168.x.x:3000';

type NewsItem = {
  id: string;
  title: string;
  source: string;
  description: string;
  date: string;
  url: string;
  category: string;
};

export default function NewsScreen() {
  const [news, setNews]           = useState<NewsItem[]>([]);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]         = useState('');

  const loadNews = async () => {
    try {
      setError('');
      const res  = await fetch(`${BASE_URL}/api/news`);
      const data = await res.json();
      setNews(data.news || []);
    } catch (e) {
      setError('Failed to load news. Is the backend running?');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { loadNews(); }, []);

  const onRefresh = () => { setRefreshing(true); loadNews(); };

  const renderItem = ({ item }: { item: NewsItem }) => (
    <TouchableOpacity
      style={s.card}
      activeOpacity={0.7}
      onPress={() => Linking.openURL(item.url)}
    >
      <View style={s.cardTop}>
        <View style={s.sourcePill}>
          <Text style={s.sourceText}>{item.source}</Text>
        </View>
        <Text style={s.date}>{item.date}</Text>
      </View>
      <Text style={s.title} numberOfLines={3}>{item.title}</Text>
      <Text style={s.desc} numberOfLines={2}>{item.description}</Text>
      <Text style={s.readMore}>Read more →</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>CYBER NEWS</Text>
        <View style={s.liveBadge}>
          <Text style={s.liveText}>LIVE</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator color="#1f6feb" style={{ marginTop: 60 }} />
      ) : error ? (
        <View style={s.errorWrap}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={loadNews}>
            <Text style={s.retryText}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={news}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#1f6feb" />
          }
          ListHeaderComponent={
            <Text style={s.count}>{news.length} advisories loaded</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:        { flex: 1, backgroundColor: '#0D1117' },
  header:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  headerTitle: { fontSize: 11, color: '#484f58', letterSpacing: 2, fontWeight: '600' },
  liveBadge:   { backgroundColor: '#1f6feb22', borderWidth: 1, borderColor: '#1f6feb55', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  liveText:    { color: '#1f6feb', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  count:       { fontSize: 11, color: '#484f58', marginHorizontal: 20, marginBottom: 8 },
  list:        { paddingHorizontal: 20, paddingBottom: 32 },
  card:        { backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTop:     { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  sourcePill:  { backgroundColor: '#1f6feb22', borderWidth: 1, borderColor: '#1f6feb44', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3 },
  sourceText:  { color: '#1f6feb', fontSize: 10, fontWeight: 'bold' },
  date:        { color: '#484f58', fontSize: 11 },
  title:       { color: '#e6edf3', fontSize: 14, fontWeight: '600', lineHeight: 20, marginBottom: 8 },
  desc:        { color: '#8b949e', fontSize: 12, lineHeight: 18, marginBottom: 10 },
  readMore:    { color: '#1f6feb', fontSize: 12 },
  errorWrap:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  errorText:   { color: '#da3633', textAlign: 'center', marginBottom: 16, fontSize: 14 },
  retryBtn:    { backgroundColor: '#1f6feb', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 10 },
  retryText:   { color: 'white', fontWeight: 'bold' },
});
