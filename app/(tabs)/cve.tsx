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

const BASE_URL = 'http://172.18.18.175:3000';
// Real phone: const BASE_URL = 'http://192.168.x.x:3000';

type CVEItem = {
  id: string;
  description: string;
  severity: string;
  score: string;
  published: string;
  url: string;
};

const SEVERITY_COLOR: Record<string, string> = {
  CRITICAL: '#da3633',
  HIGH:     '#d29922',
  MEDIUM:   '#1f6feb',
  LOW:      '#238636',
  UNKNOWN:  '#484f58',
};

export default function CVEScreen() {
  const [cves, setCves]             = useState<CVEItem[]>([]);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState('');

  const loadCVEs = async () => {
    try {
      setError('');
      const res  = await fetch(`${BASE_URL}/api/cve`);
      const data = await res.json();
      setCves(data.cves || []);
    } catch (e) {
      setError('Failed to load CVEs. Is the backend running?');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { loadCVEs(); }, []);

  const onRefresh = () => { setRefreshing(true); loadCVEs(); };

  const renderItem = ({ item }: { item: CVEItem }) => {
    const color = SEVERITY_COLOR[item.severity?.toUpperCase()] || SEVERITY_COLOR.UNKNOWN;
    return (
      <TouchableOpacity
        style={s.card}
        activeOpacity={0.7}
        onPress={() => Linking.openURL(item.url)}
      >
        <View style={s.cardTop}>
          <Text style={s.cveId}>{item.id}</Text>
          <View style={[s.scoreBadge, { backgroundColor: color + '22', borderColor: color + '55' }]}>
            <Text style={[s.scoreText, { color }]}>
              {item.score !== 'N/A' ? `${item.score} ` : ''}{item.severity}
            </Text>
          </View>
        </View>
        <Text style={s.desc} numberOfLines={3}>{item.description}</Text>
        <View style={s.cardBottom}>
          <Text style={s.published}>Published: {item.published}</Text>
          <Text style={s.nvd}>NVD →</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>CVE TRACKER</Text>
        <View style={s.nvdBadge}>
          <Text style={s.nvdBadgeText}>NVD</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator color="#da3633" style={{ marginTop: 60 }} />
      ) : error ? (
        <View style={s.errorWrap}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={loadCVEs}>
            <Text style={s.retryTxt}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cves}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#da3633" />
          }
          ListHeaderComponent={
            <Text style={s.count}>{cves.length} CVEs loaded · tap to view on NVD</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#0D1117' },
  header:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 12 },
  headerTitle:  { fontSize: 11, color: '#484f58', letterSpacing: 2, fontWeight: '600' },
  nvdBadge:     { backgroundColor: '#da363322', borderWidth: 1, borderColor: '#da363355', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  nvdBadgeText: { color: '#da3633', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  count:        { fontSize: 11, color: '#484f58', marginHorizontal: 20, marginBottom: 8 },
  list:         { paddingHorizontal: 20, paddingBottom: 32 },
  card:         { backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTop:      { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  cveId:        { color: '#1f6feb', fontSize: 13, fontWeight: 'bold', fontFamily: 'monospace' },
  scoreBadge:   { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  scoreText:    { fontSize: 11, fontWeight: 'bold', letterSpacing: 0.5 },
  desc:         { color: '#8b949e', fontSize: 12, lineHeight: 18, marginBottom: 12 },
  cardBottom:   { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  published:    { color: '#484f58', fontSize: 11 },
  nvd:          { color: '#1f6feb', fontSize: 11 },
  errorWrap:    { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  errorText:    { color: '#da3633', textAlign: 'center', marginBottom: 16, fontSize: 14 },
  retryBtn:     { backgroundColor: '#da3633', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 10 },
  retryTxt:     { color: 'white', fontWeight: 'bold' },
});
