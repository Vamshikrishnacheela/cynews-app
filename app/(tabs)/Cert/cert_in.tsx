import React, { useState } from 'react';
import {
    FlatList,
    Linking,
    SafeAreaView,
    ScrollView,
    StatusBar,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

import { styles } from './cert-Style.styles';

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type Timeframe = '7d' | '30d' | '90d' | 'all';

interface Advisory {
  id: string;
  title: string;
  severity: Severity;
  date: string;
  affectedSystems: string;
  url: string;
  summary: string;
}

// ─────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────
const SEVERITY_CONFIG: Record<Severity, { color: string; bg: string; label: string }> = {
  Critical: { color: '#FF4C4C', bg: '#2A1010', label: '● CRITICAL' },
  High:     { color: '#FF8C00', bg: '#2A1A00', label: '● HIGH' },
  Medium:   { color: '#FFD700', bg: '#2A2200', label: '● MEDIUM' },
  Low:      { color: '#00BFFF', bg: '#00182A', label: '● LOW' },
};

const TIMEFRAME_OPTIONS: { label: string; value: Timeframe }[] = [
  { label: '7 Days',   value: '7d' },
  { label: '30 Days',  value: '30d' },
  { label: '90 Days',  value: '90d' },
  { label: 'All Time', value: 'all' },
];

// ─────────────────────────────────────────────────────────────
// MOCK DATA  ← replace with Supabase fetch later
// ─────────────────────────────────────────────────────────────
const ADVISORIES: Advisory[] = [
  {
    id: 'CIAD-2025-0027',
    title: 'Multiple Vulnerabilities in Microsoft Products',
    severity: 'Critical',
    date: '2025-08-14',
    affectedSystems: 'Microsoft Windows, Office, Azure',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0027',
    summary: 'Multiple vulnerabilities reported in Microsoft products that could allow remote code execution, privilege escalation, and information disclosure.',
  },
  {
    id: 'CIAD-2025-0026',
    title: 'Vulnerabilities in Google Chrome Browser',
    severity: 'High',
    date: '2025-08-10',
    affectedSystems: 'Google Chrome (Windows, macOS, Linux)',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0026',
    summary: 'Multiple vulnerabilities in Google Chrome that could allow remote attackers to execute arbitrary code or cause denial of service.',
  },
  {
    id: 'CIAD-2025-0025',
    title: 'Security Vulnerabilities in Apple iOS and macOS',
    severity: 'Critical',
    date: '2025-08-06',
    affectedSystems: 'Apple iOS 18.x, macOS Sequoia',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0025',
    summary: 'Critical vulnerabilities identified in Apple operating systems allowing kernel exploitation and sandbox bypass via malicious applications.',
  },
  {
    id: 'CIAD-2025-0024',
    title: 'Vulnerability in Adobe Acrobat and Reader',
    severity: 'High',
    date: '2025-07-28',
    affectedSystems: 'Adobe Acrobat, Adobe Reader',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0024',
    summary: 'Adobe Acrobat and Reader contain a critical vulnerability that could allow arbitrary code execution when a specially crafted PDF is opened.',
  },
  {
    id: 'CIAD-2025-0023',
    title: 'Multiple Vulnerabilities in Linux Kernel',
    severity: 'High',
    date: '2025-07-22',
    affectedSystems: 'Linux Kernel 5.x, 6.x',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0023',
    summary: 'Multiple vulnerabilities in Linux kernel that could lead to privilege escalation and denial of service conditions.',
  },
  {
    id: 'CIAD-2025-0022',
    title: 'Vulnerabilities in Cisco IOS XE Software',
    severity: 'Critical',
    date: '2025-07-15',
    affectedSystems: 'Cisco IOS XE, Catalyst Switches',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0022',
    summary: 'Critical vulnerabilities in Cisco IOS XE that could allow unauthenticated remote attackers to execute arbitrary code with root privileges.',
  },
  {
    id: 'CIAD-2025-0021',
    title: 'Security Vulnerabilities in Mozilla Firefox',
    severity: 'High',
    date: '2025-07-10',
    affectedSystems: 'Mozilla Firefox, Firefox ESR',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0021',
    summary: 'Multiple memory safety bugs and use-after-free vulnerabilities discovered in Firefox that can lead to exploitable crashes.',
  },
  {
    id: 'CIAD-2025-0020',
    title: 'Vulnerabilities in Oracle Java SE',
    severity: 'Medium',
    date: '2025-06-30',
    affectedSystems: 'Oracle Java SE 8, 11, 17, 21',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0020',
    summary: 'Oracle Java SE vulnerabilities that could allow unauthenticated network access to compromise Java SE.',
  },
  {
    id: 'CIAD-2025-0019',
    title: 'Multiple Vulnerabilities in SAP Products',
    severity: 'High',
    date: '2025-05-10',
    affectedSystems: 'SAP NetWeaver, SAP BusinessObjects',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0019',
    summary: 'SAP products affected by multiple vulnerabilities including path traversal, SQL injection, and authorization bypass.',
  },
  {
    id: 'CIAD-2025-0018',
    title: 'Vulnerabilities in Android OS',
    severity: 'High',
    date: '2025-05-10',
    affectedSystems: 'Android 12, 13, 14, 15',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0018',
    summary: 'Multiple vulnerabilities in Android OS components allowing privilege escalation and remote code execution.',
  },
  {
    id: 'CIAD-2025-0010',
    title: 'Vulnerability in WordPress Core',
    severity: 'Medium',
    date: '2025-03-18',
    affectedSystems: 'WordPress < 6.5',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0010',
    summary: 'WordPress core and popular plugins contain XSS and CSRF vulnerabilities exploitable by authenticated users.',
  },
  {
    id: 'CIAD-2025-0004',
    title: 'Vulnerabilities in Fortinet FortiOS',
    severity: 'Critical',
    date: '2025-01-25',
    affectedSystems: 'Fortinet FortiOS, FortiProxy',
    url: 'https://cert-in.org.in/s2cMainServlet?pageid=PUBVLNOTES02&VLCODE=CIAD-2025-0004',
    summary: 'Critical authentication bypass vulnerability in Fortinet FortiOS that enables remote attackers to gain super-admin privileges.',
  },
];

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function filterByTimeframe(advisories: Advisory[], timeframe: Timeframe): Advisory[] {
  if (timeframe === 'all') return advisories;
  const days = timeframe === '7d' ? 7 : timeframe === '30d' ? 30 : 90;
  const cutoff = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  return advisories.filter((a) => new Date(a.date) >= cutoff);
}

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

// ─────────────────────────────────────────────────────────────
// SUB-COMPONENTS
// ─────────────────────────────────────────────────────────────

/** Stats summary row */
function StatsBar({ advisories }: { advisories: Advisory[] }) {
  const counts = advisories.reduce(
    (acc, a) => { acc[a.severity] = (acc[a.severity] || 0) + 1; return acc; },
    {} as Record<Severity, number>
  );
  return (
    <View style={styles.statsBar}>
      {(['Critical', 'High', 'Medium', 'Low'] as Severity[]).map((s) => (
        <View key={s} style={styles.statItem}>
          <Text style={[styles.statCount, { color: SEVERITY_CONFIG[s].color }]}>
            {counts[s] || 0}
          </Text>
          <Text style={styles.statLabel}>{s}</Text>
        </View>
      ))}
    </View>
  );
}

/** Single expandable advisory card */
function AdvisoryCard({ item }: { item: Advisory }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = SEVERITY_CONFIG[item.severity];

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: cfg.color }]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.85}
    >
      <View style={styles.cardHeader}>
        <View style={[styles.severityBadge, { backgroundColor: cfg.bg }]}>
          <Text style={[styles.severityText, { color: cfg.color }]}>{cfg.label}</Text>
        </View>
        <Text style={styles.cardDate}>{formatDate(item.date)}</Text>
      </View>

      <Text style={styles.cardId}>{item.id}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>

      <View style={styles.affectedRow}>
        <Text style={styles.affectedLabel}>Affected: </Text>
        <Text style={styles.affectedValue} numberOfLines={1}>{item.affectedSystems}</Text>
      </View>

      {expanded && (
        <View style={styles.expandedSection}>
          <Text style={styles.summaryText}>{item.summary}</Text>
          <TouchableOpacity
            style={styles.viewAdvisoryBtn}
            onPress={() => Linking.openURL(item.url)}
          >
            <Text style={styles.viewAdvisoryText}>View on CERT-In ↗</Text>
          </TouchableOpacity>
        </View>
      )}

      <Text style={styles.tapHint}>{expanded ? '▲ Collapse' : '▼ Details'}</Text>
    </TouchableOpacity>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN SCREEN
// ─────────────────────────────────────────────────────────────
export default function CertInScreen() {
  const [timeframe, setTimeframe]           = useState<Timeframe>('all');
  const [search, setSearch]                 = useState('');
  const [severityFilter, setSeverityFilter] = useState<Severity | 'All'>('All');

  const filtered = filterByTimeframe(ADVISORIES, timeframe)
    .filter((a) => severityFilter === 'All' || a.severity === severityFilter)
    .filter((a) =>
      search.trim() === '' ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.id.toLowerCase().includes(search.toLowerCase()) ||
      a.affectedSystems.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />

      {/* ── Header ── */}
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>CERT-In Advisories</Text>
          <Text style={styles.headerSub}>Indian Computer Emergency Response Team</Text>
        </View>
        <View style={styles.headerBadge}>
          <Text style={styles.headerBadgeText}>{filtered.length}</Text>
        </View>
      </View>

      {/* ── Search Bar ── */}
      <View style={styles.searchContainer}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="Search advisories, IDs, systems..."
          placeholderTextColor="#4A5568"
          value={search}
          onChangeText={setSearch}
        />
        {search.length > 0 && (
          <TouchableOpacity onPress={() => setSearch('')}>
            <Text style={styles.clearBtn}>✕</Text>
          </TouchableOpacity>
        )}
      </View>

      {/* ── Timeframe Filter ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterRowContent}
      >
        {TIMEFRAME_OPTIONS.map((opt) => (
          <TouchableOpacity
            key={opt.value}
            style={[styles.filterChip, timeframe === opt.value && styles.filterChipActive]}
            onPress={() => setTimeframe(opt.value)}
          >
            <Text style={[styles.filterChipText, timeframe === opt.value && styles.filterChipTextActive]}>
              {opt.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* ── Severity Filter ── */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterRow}
        contentContainerStyle={styles.filterRowContent}
      >
        {(['All', 'Critical', 'High', 'Medium', 'Low'] as const).map((s) => {
          const active = severityFilter === s;
          const color  = s === 'All' ? '#00FF88' : SEVERITY_CONFIG[s].color;
          return (
            <TouchableOpacity
              key={s}
              style={[styles.severityChip, active && { backgroundColor: color + '22', borderColor: color }]}
              onPress={() => setSeverityFilter(s)}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                {s !== 'All' && (
                  <Text style={{ color: SEVERITY_CONFIG[s].color, fontSize: 8, marginRight: 4 }}>●</Text>
                )}
                <Text style={[styles.severityChipText, active && { color }]}>{s}</Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* ── Stats Bar ── */}
      <StatsBar advisories={filtered} />

      {/* ── Advisory List ── */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <AdvisoryCard item={item} />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🛡️</Text>
            <Text style={styles.emptyText}>No advisories found</Text>
            <Text style={styles.emptySubText}>Try adjusting your filters or search query</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
