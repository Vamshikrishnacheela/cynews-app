import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  SafeAreaView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const BASE_URL = 'http://172.18.18.175:3000';
// Real phone: const BASE_URL = 'http://192.168.x.x:3000';

type Threat = {
  id: string;
  name: string;
  cve: string;
  vendor: string;
  product: string;
  severity: string;
  dateAdded: string;
  dueDate: string;
  description: string;
  ransomware: boolean;
};

const SEVERITY_COLOR: Record<string, string> = {
  CRITICAL: '#da3633',
  HIGH:     '#d29922',
  MEDIUM:   '#1f6feb',
  LOW:      '#238636',
  UNKNOWN:  '#484f58',
};

export default function ThreatsScreen() {
  const [threats, setThreats]       = useState<Threat[]>([]);
  const [loading, setLoading]       = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError]           = useState('');

  const loadThreats = async () => {
    try {
      setError('');
      const res  = await fetch(`${BASE_URL}/api/threats`);
      const data = await res.json();
      setThreats(data.threats || []);
    } catch (e) {
      setError('Failed to load threats. Is the backend running?');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => { loadThreats(); }, []);

  const onRefresh = () => { setRefreshing(true); loadThreats(); };

  const renderItem = ({ item }: { item: Threat }) => {
    const color = SEVERITY_COLOR[item.severity] || SEVERITY_COLOR.UNKNOWN;
    return (
      <View style={[s.card, { borderLeftColor: color, borderLeftWidth: 3 }]}>
        <View style={s.cardTop}>
          <View style={[s.badge, { backgroundColor: color + '22', borderColor: color + '55' }]}>
            <Text style={[s.badgeText, { color }]}>{item.severity}</Text>
          </View>
          {item.ransomware && (
            <View style={s.ransomBadge}>
              <Text style={s.ransomText}>⚠ RANSOMWARE</Text>
            </View>
          )}
          <Text style={s.date}>{item.dateAdded}</Text>
        </View>
        <Text style={s.name} numberOfLines={2}>{item.name}</Text>
        <Text style={s.cve}>{item.cve}</Text>
        <View style={s.row}>
          <Text style={s.vendor}>{item.vendor}</Text>
          <Text style={s.dot}>·</Text>
          <Text style={s.product} numberOfLines={1}>{item.product}</Text>
        </View>
        {item.description ? (
          <Text style={s.desc} numberOfLines={2}>{item.description}</Text>
        ) : null}
        <Text style={s.due}>Due: {item.dueDate}</Text>
      </View>
    );
  };

  return (
    <SafeAreaView style={s.safe}>
      <View style={s.header}>
        <Text style={s.headerTitle}>ACTIVE THREATS</Text>
        <View style={s.alertBadge}>
          <Text style={s.alertText}>CISA KEV</Text>
        </View>
      </View>

      {loading ? (
        <ActivityIndicator color="#d29922" style={{ marginTop: 60 }} />
      ) : error ? (
        <View style={s.errorWrap}>
          <Text style={s.errorText}>{error}</Text>
          <TouchableOpacity style={s.retryBtn} onPress={loadThreats}>
            <Text style={s.retryTxt}>Retry</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={threats}
          keyExtractor={item => item.id}
          renderItem={renderItem}
          contentContainerStyle={s.list}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#d29922" />
          }
          ListHeaderComponent={
            <Text style={s.count}>{threats.length} active threats</Text>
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
  alertBadge:  { backgroundColor: '#d2992222', borderWidth: 1, borderColor: '#d2992255', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  alertText:   { color: '#d29922', fontSize: 10, fontWeight: 'bold', letterSpacing: 1 },
  count:       { fontSize: 11, color: '#484f58', marginHorizontal: 20, marginBottom: 8 },
  list:        { paddingHorizontal: 20, paddingBottom: 32 },
  card:        { backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 12, padding: 16, marginBottom: 12 },
  cardTop:     { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 10, flexWrap: 'wrap' },
  badge:       { borderWidth: 1, borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  badgeText:   { fontSize: 10, fontWeight: 'bold', letterSpacing: 0.5 },
  ransomBadge: { backgroundColor: '#da363322', borderWidth: 1, borderColor: '#da363355', borderRadius: 6, paddingHorizontal: 8, paddingVertical: 3 },
  ransomText:  { color: '#da3633', fontSize: 10, fontWeight: 'bold' },
  date:        { color: '#484f58', fontSize: 11, marginLeft: 'auto' },
  name:        { color: '#e6edf3', fontSize: 14, fontWeight: '600', lineHeight: 20, marginBottom: 4 },
  cve:         { color: '#1f6feb', fontSize: 12, marginBottom: 6 },
  row:         { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 8 },
  vendor:      { color: '#8b949e', fontSize: 12 },
  dot:         { color: '#484f58', fontSize: 12 },
  product:     { color: '#8b949e', fontSize: 12, flex: 1 },
  desc:        { color: '#8b949e', fontSize: 12, lineHeight: 18, marginBottom: 8 },
  due:         { color: '#484f58', fontSize: 11 },
  errorWrap:   { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 },
  errorText:   { color: '#da3633', textAlign: 'center', marginBottom: 16, fontSize: 14 },
  retryBtn:    { backgroundColor: '#d29922', borderRadius: 8, paddingHorizontal: 24, paddingVertical: 10 },
  retryTxt:    { color: 'white', fontWeight: 'bold' },
});
