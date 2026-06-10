import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View
} from 'react-native';
import { supabase } from '../../lib/supabase';

// ── Types ──────────────────────────────────────────────
type StatCard = {
  label: string;
  value: string;
  sub: string;
  color: string;
};

type ActivityItem = {
  id: string;
  type: 'cve' | 'threat' | 'news' | 'advisory';
  title: string;
  time: string;
  badge: string;
  badgeColor: string;
};

// ── Hardcoded recent activity (replace with API later) ──
const RECENT: ActivityItem[] = [
  { id: '1', type: 'cve',      title: 'CVE-2024-3400 — PAN-OS command injection',       time: '2h ago',  badge: 'CRITICAL', badgeColor: '#da3633' },
  { id: '2', type: 'threat',   title: 'APT29 new phishing campaign targeting India',    time: '4h ago',  badge: 'HIGH',     badgeColor: '#d29922' },
  { id: '3', type: 'news',     title: 'CERT-In issues advisory on ransomware spike',    time: '6h ago',  badge: 'ADVISORY', badgeColor: '#1f6feb' },
  { id: '4', type: 'cve',      title: 'CVE-2024-21762 — Fortinet SSL-VPN RCE',         time: '8h ago',  badge: 'CRITICAL', badgeColor: '#da3633' },
  { id: '5', type: 'news',     title: 'New zero-day in Ivanti Connect Secure disclosed', time: '10h ago', badge: 'NEWS',     badgeColor: '#238636' },
  { id: '6', type: 'threat',   title: 'Lazarus group targeting crypto exchanges',       time: '12h ago', badge: 'HIGH',     badgeColor: '#d29922' },
];

const TYPE_ICON: Record<ActivityItem['type'], string> = {
  cve:      '🔴',
  threat:   '⚠️',
  news:     '📰',
  advisory: '🛡',
};

// ── Component ──────────────────────────────────────────
export default function HomeScreen() {
  const [userName, setUserName] = useState('Analyst');
  const [stats, setStats] = useState<StatCard[]>([
    { label: 'CVEs',        value: '—', sub: 'tracked',      color: '#da3633' },
    { label: 'Threats',     value: '—', sub: 'active',       color: '#d29922' },
    { label: 'News',        value: '—', sub: 'feeds live',   color: '#1f6feb' },
    { label: 'Advisories',  value: '—', sub: 'this week',    color: '#238636' },
  ]);
  const [loading, setLoading]     = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Load user name from Supabase profiles
  const loadUser = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (user) {
      const { data } = await supabase
        .from('profiles')
        .select('name, email')
        .eq('id', user.id)
        .single();
      if (data?.name) setUserName(data.name);
      else if (data?.email) setUserName(data.email.split('@')[0]);
    }
  };

  // Load stats — swap URLs for your real cynews-backend endpoints
  const loadStats = async () => {
    try {
      // Example: const res = await fetch('https://your-backend/api/stats');
      // const data = await res.json();
      // For now using placeholder counts — replace when backend is ready
      setStats([
        { label: 'CVEs',       value: '1,247', sub: 'tracked',    color: '#da3633' },
        { label: 'Threats',    value: '38',    sub: 'active',     color: '#d29922' },
        { label: 'News',       value: '50+',   sub: 'feeds live', color: '#1f6feb' },
        { label: 'Advisories', value: '12',    sub: 'this week',  color: '#238636' },
      ]);
    } catch (e) {
      console.log('Stats fetch error:', e);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadUser();
    loadStats();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadStats();
  };

  const greeting = () => {
    const h = new Date().getHours();
    if (h < 12) return 'Good morning';
    if (h < 17) return 'Good afternoon';
    return 'Good evening';
  };

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#1f6feb"
          />
        }
      >
        {/* ── Header ── */}
        <View style={s.header}>
          <View>
            <Text style={s.greeting}>{greeting()}, {userName} 👋</Text>
            <Text style={s.headerSub}>Here&apos;s your threat summary</Text>
          </View>
          <View style={s.badge}>
            <Text style={s.badgeText}>LIVE</Text>
          </View>
        </View>

        {/* ── Stat Cards ── */}
        <Text style={s.sectionTitle}>OVERVIEW</Text>
        {loading ? (
          <ActivityIndicator color="#1f6feb" style={{ marginVertical: 24 }} />
        ) : (
          <View style={s.cardGrid}>
            {stats.map((card) => (
              <View key={card.label} style={[s.statCard, { borderTopColor: card.color }]}>
                <Text style={[s.statValue, { color: card.color }]}>{card.value}</Text>
                <Text style={s.statLabel}>{card.label}</Text>
                <Text style={s.statSub}>{card.sub}</Text>
              </View>
            ))}
          </View>
        )}

        {/* ── Recent Activity ── */}
        <View style={s.sectionRow}>
          <Text style={s.sectionTitle}>RECENT ACTIVITY</Text>
          <Text style={s.seeAll}>See all</Text>
        </View>

        {RECENT.map((item) => (
          <TouchableOpacity key={item.id} style={s.activityItem} activeOpacity={0.7}>
            <Text style={s.activityIcon}>{TYPE_ICON[item.type]}</Text>
            <View style={s.activityBody}>
              <Text style={s.activityTitle} numberOfLines={2}>{item.title}</Text>
              <Text style={s.activityTime}>{item.time}</Text>
            </View>
            <View style={[s.activityBadge, { backgroundColor: item.badgeColor + '22', borderColor: item.badgeColor + '55' }]}>
              <Text style={[s.activityBadgeText, { color: item.badgeColor }]}>{item.badge}</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={{ height: 32 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

// ── Styles ─────────────────────────────────────────────
const s = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#0D1117',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 8,
  },
  greeting: {
    fontSize: 18,
    color: '#e6edf3',
    fontWeight: 'bold',
  },
  headerSub: {
    fontSize: 12,
    color: '#484f58',
    marginTop: 2,
  },
  badge: {
    backgroundColor: '#da363322',
    borderWidth: 1,
    borderColor: '#da363355',
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  badgeText: {
    color: '#da3633',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 11,
    color: '#484f58',
    letterSpacing: 2,
    marginHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginRight: 20,
  },
  seeAll: {
    color: '#1f6feb',
    fontSize: 12,
    marginTop: 24,
  },
  cardGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 12,
    gap: 10,
  },
  statCard: {
    backgroundColor: '#161b22',
    borderWidth: 1,
    borderColor: '#30363d',
    borderTopWidth: 3,
    borderRadius: 10,
    padding: 16,
    width: '47%',
  },
  statValue: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 13,
    color: '#e6edf3',
    fontWeight: '600',
  },
  statSub: {
    fontSize: 11,
    color: '#484f58',
    marginTop: 2,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161b22',
    marginHorizontal: 20,
    marginBottom: 8,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#30363d',
    padding: 14,
    gap: 12,
  },
  activityIcon: {
    fontSize: 20,
  },
  activityBody: {
    flex: 1,
  },
  activityTitle: {
    color: '#e6edf3',
    fontSize: 13,
    lineHeight: 18,
  },
  activityTime: {
    color: '#484f58',
    fontSize: 11,
    marginTop: 4,
  },
  activityBadge: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 7,
    paddingVertical: 3,
  },
  activityBadgeText: {
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
});
