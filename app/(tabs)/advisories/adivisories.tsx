import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
  FlatList,
  Linking,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './advisoriesStyles';

// ─────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────
type Severity  = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
type Status    = 'new' | 'under_review' | 'patched' | 'dismissed';
type Source    = 'LTI' | 'GTI';
type TimeRange = 'Last 1 Hour' | 'Last 6 Hours' | 'Last 24 Hours' | 'Last 7 Days' | 'Last 30 Days' | 'All Time';

interface Advisory {
  id: string;
  title: string;
  severity: Severity;
  status: Status;
  vendor: string;
  source: Source;
  date: string;
  url: string;
  summary: string;
}

// ─────────────────────────────────────────────────────────────
// CONSTANTS
// ─────────────────────────────────────────────────────────────
const SEVERITY_CONFIG: Record<Severity, { color: string; bg: string }> = {
  Critical: { color: '#FF4C4C', bg: '#2A1010' },
  High:     { color: '#FF8C00', bg: '#2A1A00' },
  Medium:   { color: '#FFD700', bg: '#2A2200' },
  Low:      { color: '#4ADE80', bg: '#0A2010' },
  Info:     { color: '#22D3EE', bg: '#001A2A' },
};

const VENDORS      = ['Fortinet', 'Apache', 'Microsoft', 'Linux', 'VMware', 'Cisco', 'WordPress'];
const TIME_OPTIONS: TimeRange[] = ['Last 1 Hour', 'Last 6 Hours', 'Last 24 Hours', 'Last 7 Days', 'Last 30 Days', 'All Time'];

// ─────────────────────────────────────────────────────────────
// MOCK DATA
// ─────────────────────────────────────────────────────────────
const ADVISORIES: Advisory[] = [
  {
    id: 'ADV-2025-0041',
    title: 'Fortinet FortiOS Authentication Bypass Vulnerability',
    severity: 'Critical', status: 'new', vendor: 'Fortinet', source: 'GTI',
    date: '2025-08-14',
    url: 'https://www.fortiguard.com/psirt',
    summary: 'A critical authentication bypass in Fortinet FortiOS allows unauthenticated remote attackers to gain super-admin privileges via crafted requests.',
  },
  {
    id: 'ADV-2025-0040',
    title: 'Apache HTTP Server Remote Code Execution',
    severity: 'Critical', status: 'under_review', vendor: 'Apache', source: 'GTI',
    date: '2025-08-12',
    url: 'https://httpd.apache.org/security/',
    summary: 'A remote code execution vulnerability in Apache HTTP Server allows attackers to execute arbitrary code via specially crafted HTTP requests.',
  },
  {
    id: 'ADV-2025-0039',
    title: 'Microsoft Windows Kernel Privilege Escalation',
    severity: 'High', status: 'new', vendor: 'Microsoft', source: 'LTI',
    date: '2025-08-10',
    url: 'https://msrc.microsoft.com',
    summary: 'A privilege escalation vulnerability in the Windows kernel allows local attackers to gain SYSTEM-level access via a race condition in memory management.',
  },
  {
    id: 'ADV-2025-0038',
    title: 'Cisco IOS XE Web UI Command Injection',
    severity: 'Critical', status: 'patched', vendor: 'Cisco', source: 'GTI',
    date: '2025-08-08',
    url: 'https://sec.cloudapps.cisco.com/security/center',
    summary: 'A command injection vulnerability in Cisco IOS XE Web UI allows remote unauthenticated attackers to execute arbitrary commands with root privileges.',
  },
  {
    id: 'ADV-2025-0037',
    title: 'VMware vCenter Server Heap Overflow',
    severity: 'High', status: 'new', vendor: 'VMware', source: 'GTI',
    date: '2025-08-06',
    url: 'https://www.vmware.com/security/advisories.html',
    summary: 'A heap overflow vulnerability in VMware vCenter Server allows attackers with network access to execute code with elevated privileges.',
  },
  {
    id: 'ADV-2025-0036',
    title: 'WordPress Plugin SQL Injection',
    severity: 'Medium', status: 'patched', vendor: 'WordPress', source: 'LTI',
    date: '2025-08-04',
    url: 'https://wordpress.org/news/category/security/',
    summary: 'An SQL injection vulnerability in a popular WordPress plugin allows authenticated attackers to extract sensitive database contents.',
  },
  {
    id: 'ADV-2025-0035',
    title: 'Linux Kernel Use-After-Free in Netfilter',
    severity: 'High', status: 'under_review', vendor: 'Linux', source: 'GTI',
    date: '2025-08-02',
    url: 'https://www.kernel.org/category/security.html',
    summary: 'A use-after-free vulnerability in the Linux kernel Netfilter subsystem allows local attackers to escalate privileges or cause denial of service.',
  },
  {
    id: 'ADV-2025-0034',
    title: 'Microsoft Exchange Server SSRF Vulnerability',
    severity: 'High', status: 'dismissed', vendor: 'Microsoft', source: 'LTI',
    date: '2025-07-28',
    url: 'https://msrc.microsoft.com',
    summary: 'A server-side request forgery vulnerability in Microsoft Exchange Server could allow attackers to relay NTLM credentials and escalate privileges.',
  },
  {
    id: 'ADV-2025-0033',
    title: 'Apache Log4j Remote Code Execution Variant',
    severity: 'Critical', status: 'new', vendor: 'Apache', source: 'GTI',
    date: '2025-07-22',
    url: 'https://logging.apache.org/log4j/2.x/security.html',
    summary: 'A new variant of Log4j RCE affecting older versions allows attackers to execute arbitrary code via JNDI injection in log messages.',
  },
  {
    id: 'ADV-2025-0032',
    title: 'Fortinet FortiWeb OS Command Injection',
    severity: 'High', status: 'patched', vendor: 'Fortinet', source: 'LTI',
    date: '2025-07-15',
    url: 'https://www.fortiguard.com/psirt',
    summary: 'An OS command injection vulnerability in Fortinet FortiWeb allows authenticated remote attackers to execute unauthorized commands via the management interface.',
  },
  {
    id: 'ADV-2025-0031',
    title: 'VMware Workspace ONE Access IDOR',
    severity: 'Medium', status: 'under_review', vendor: 'VMware', source: 'GTI',
    date: '2025-07-10',
    url: 'https://www.vmware.com/security/advisories.html',
    summary: 'An insecure direct object reference vulnerability in VMware Workspace ONE Access allows authenticated users to access other users data without authorization.',
  },
  {
    id: 'ADV-2025-0030',
    title: 'Cisco ASA SSL VPN Denial of Service',
    severity: 'Low', status: 'patched', vendor: 'Cisco', source: 'LTI',
    date: '2025-07-05',
    url: 'https://sec.cloudapps.cisco.com/security/center',
    summary: 'A vulnerability in Cisco ASA SSL VPN allows unauthenticated remote attackers to cause a reload of the affected system, resulting in denial of service.',
  },
];

// ─────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────
function filterByTime(advisories: Advisory[], range: TimeRange): Advisory[] {
  if (range === 'All Time') return advisories;
  const hoursMap: Record<TimeRange, number> = {
    'Last 1 Hour': 1,
    'Last 6 Hours': 6,
    'Last 24 Hours': 24,
    'Last 7 Days': 24 * 7,
    'Last 30 Days': 24 * 30,
    'All Time': Infinity,
  };
  const cutoff = new Date(Date.now() - hoursMap[range] * 60 * 60 * 1000);
  return advisories.filter((a) => new Date(a.date) >= cutoff);
}

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

// ─────────────────────────────────────────────────────────────
// ADVISORY CARD
// ─────────────────────────────────────────────────────────────
function AdvisoryCard({ item }: { item: Advisory }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = SEVERITY_CONFIG[item.severity];

  return (
    <TouchableOpacity
      style={[styles.card, { borderLeftColor: cfg.color }]}
      onPress={() => setExpanded(!expanded)}
      activeOpacity={0.85}
    >
      <View style={styles.cardTopRow}>
        <View style={styles.cardBadgeRow}>
          <View style={[styles.cardSeverityBadge, { backgroundColor: cfg.bg }]}>
            <View style={[styles.chipDot, { backgroundColor: cfg.color }]} />
            <Text style={[styles.cardSeverityText, { color: cfg.color }]}>
              {item.severity.toUpperCase()}
            </Text>
          </View>
          <View style={styles.cardStatusBadge}>
            <Text style={styles.cardStatusText}>{item.status}</Text>
          </View>
        </View>
        <Text style={styles.cardDate}>{formatDate(item.date)}</Text>
      </View>

      <Text style={styles.cardId}>{item.id}</Text>
      <Text style={styles.cardTitle}>{item.title}</Text>

      <View style={styles.cardMetaRow}>
        <View style={styles.cardMetaItem}>
          <Text style={styles.cardMetaLabel}>Vendor: </Text>
          <Text style={styles.cardMetaValue}>{item.vendor}</Text>
        </View>
        <View style={styles.cardMetaItem}>
          <Text style={styles.cardMetaLabel}>Source: </Text>
          <Text style={styles.cardMetaValue}>{item.source}</Text>
        </View>
      </View>

      {expanded && (
        <View style={styles.expandedSection}>
          <Text style={styles.summaryText}>{item.summary}</Text>
          <TouchableOpacity style={styles.viewBtn} onPress={() => Linking.openURL(item.url)}>
            <Text style={styles.viewBtnText}>View Advisory ↗</Text>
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
export default function AdvisoriesScreen() {
  const [source, setSource]                     = useState<Source>('GTI');
  const [timeRange, setTimeRange]               = useState<TimeRange>('All Time');
  const [showTimeMenu, setShowTimeMenu]         = useState(false);
  const [filtersOpen, setFiltersOpen]           = useState(false);
  const [activeSeverities, setActiveSeverities] = useState<Severity[]>([]);
  const [activeStatuses, setActiveStatuses]     = useState<Status[]>([]);
  const [activeVendors, setActiveVendors]       = useState<string[]>([]);

  // ── Toggle helpers ──
  function toggleSeverity(s: Severity) {
    setActiveSeverities((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);
  }
  function toggleStatus(s: Status) {
    setActiveStatuses((p) => p.includes(s) ? p.filter((x) => x !== s) : [...p, s]);
  }
  function toggleVendor(v: string) {
    setActiveVendors((p) => p.includes(v) ? p.filter((x) => x !== v) : [...p, v]);
  }

  // ── Clear all filters ──
  function clearAllFilters() {
    setActiveSeverities([]);
    setActiveStatuses([]);
    setActiveVendors([]);
  }

  const hasActiveFilters =
    activeSeverities.length > 0 || activeStatuses.length > 0 || activeVendors.length > 0;

  // ── Active tag pills (shown below filter panel) ──
  const activeTags: { label: string; onRemove: () => void }[] = [
    ...activeSeverities.map((s) => ({
      label: s.toLowerCase(),
      onRemove: () => toggleSeverity(s),
    })),
    ...activeStatuses.map((s) => ({
      label: s,
      onRemove: () => toggleStatus(s),
    })),
    ...activeVendors.map((v) => ({
      label: v,
      onRemove: () => toggleVendor(v),
    })),
  ];

  // ── Apply all filters ──
  const filtered = filterByTime(ADVISORIES, timeRange)
    .filter((a) => a.source === source)
    .filter((a) => activeSeverities.length === 0 || activeSeverities.includes(a.severity))
    .filter((a) => activeStatuses.length === 0    || activeStatuses.includes(a.status))
    .filter((a) => activeVendors.length === 0     || activeVendors.includes(a.vendor));

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1117" />

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}

        ListHeaderComponent={
          <>
            {/* ── Header ── */}
            <View style={styles.header}>
              <View style={styles.headerIconRow}>
                <View style={styles.headerIconBg}>
                  <Text style={styles.headerIconText}>🛡️</Text>
                </View>
                <Text style={styles.headerTitle}>Security Advisories</Text>
              </View>
              <Text style={styles.headerSubtitle}>
                Track and manage CVEs, patches, and vulnerabilities.
              </Text>
            </View>

            {/* ── LTI / GTI + Export Selected ── */}
            <View style={styles.toggleRow}>
              <View style={styles.toggleGroup}>
                {(['LTI', 'GTI'] as Source[]).map((s) => (
                  <TouchableOpacity
                    key={s}
                    style={[styles.toggleBtn, source === s && styles.toggleBtnActive]}
                    onPress={() => setSource(s)}
                  >
                    <Text style={[styles.toggleBtnText, source === s && styles.toggleBtnTextActive]}>
                      {s}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
              <TouchableOpacity style={styles.exportSelectedBtn}>
                <Text style={styles.exportSelectedText}>⬇  Export Selected (0)  ▾</Text>
              </TouchableOpacity>
            </View>

            {/* ── Export All + Time (with dropdown overlay) ── */}
            <View style={styles.actionRowWrapper}>
              <View style={styles.actionRow}>
                <TouchableOpacity style={styles.exportAllBtn}>
                  <Text style={styles.exportAllText}>⬇  Export All (24h)</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.timeBtn}
                  onPress={() => { setShowTimeMenu(!showTimeMenu); setFiltersOpen(false); }}
                >
                  <Text style={styles.timeBtnText}>🕐  {timeRange}  ▾</Text>
                </TouchableOpacity>
              </View>

              {/* ── Time Dropdown (overlays content below) ── */}
              {showTimeMenu && (
                <View style={styles.timeDropdown}>
                  {TIME_OPTIONS.map((opt) => (
                    <TouchableOpacity
                      key={opt}
                      style={[
                        styles.timeDropdownItem,
                        opt !== 'All Time' && styles.timeDropdownItemBorder,
                        timeRange === opt && styles.timeDropdownItemActive,
                      ]}
                      onPress={() => { setTimeRange(opt); setShowTimeMenu(false); }}
                    >
                      <Text style={[
                        styles.timeDropdownText,
                        timeRange === opt && styles.timeDropdownTextActive,
                      ]}>
                        {opt}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            </View>

            {/* ── Filters Button + Clear Filters (with overlay panel) ── */}
            <View style={styles.filterWrapper}>
              <View style={styles.filterBtnRow}>
                <TouchableOpacity
                  style={styles.filterBtn}
                  onPress={() => { setFiltersOpen(!filtersOpen); setShowTimeMenu(false); }}
                >
                  <Ionicons name="options-outline" size={16} color="#fff" />
                  <Text style={styles.filterBtnText}>Filters</Text>
                </TouchableOpacity>

                {hasActiveFilters && (
                  <TouchableOpacity style={styles.clearFiltersBtn} onPress={clearAllFilters}>
                    <Text style={styles.clearFiltersText}>✕  Clear filters</Text>
                  </TouchableOpacity>
                )}
              </View>

              {/* ── Filter Panel (overlay) ── */}
              {filtersOpen && (
                <View style={styles.filterPanel}>
                <ScrollView nestedScrollEnabled showsVerticalScrollIndicator={false}>

                {/* Collapse row */}
                <TouchableOpacity
                  style={styles.collapseRow}
                  onPress={() => setFiltersOpen(false)}
                >
                  <Text style={{ color: '#14B8A6', fontSize: 14 }}>▲</Text>
                  <Text style={styles.collapseText}>Collapse filter options</Text>
                </TouchableOpacity>

                {/* SEVERITY */}
                <View style={styles.filterLabelRow}>
                  <Text style={styles.filterSectionLabel}>SEVERITY</Text>
                  {activeSeverities.length > 0 && (
                    <Text style={styles.selectedCount}>
                      ({activeSeverities.length} SELECTED)
                    </Text>
                  )}
                </View>
                <View style={styles.filterChipsWrap}>
                  {(['Critical', 'High', 'Medium', 'Low', 'Info'] as Severity[]).map((s) => {
                    const active = activeSeverities.includes(s);
                    const cfg    = SEVERITY_CONFIG[s];
                    return (
                      <TouchableOpacity
                        key={s}
                        style={[styles.chip, active && { borderColor: cfg.color, backgroundColor: cfg.bg }]}
                        onPress={() => toggleSeverity(s)}
                      >
                        <View style={[styles.chipDot, { backgroundColor: cfg.color }]} />
                        <Text style={[styles.chipText, active && { color: '#fff', fontWeight: '600' }]}>
                          {s}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* STATUS */}
                <View style={styles.filterLabelRow}>
                  <Text style={styles.filterSectionLabel}>STATUS</Text>
                  {activeStatuses.length > 0 && (
                    <Text style={styles.selectedCount}>
                      ({activeStatuses.length} SELECTED)
                    </Text>
                  )}
                </View>
                <View style={styles.filterChipsWrap}>
                  {(['new', 'under_review', 'patched', 'dismissed'] as Status[]).map((s) => {
                    const active = activeStatuses.includes(s);
                    return (
                      <TouchableOpacity
                        key={s}
                        style={[styles.chip, active && styles.chipActiveTeal]}
                        onPress={() => toggleStatus(s)}
                      >
                        <Text style={[styles.chipText, active && styles.chipTextActiveTeal]}>
                          {s}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* VENDOR */}
                <View style={styles.filterLabelRow}>
                  <Text style={styles.filterSectionLabel}>VENDOR</Text>
                  {activeVendors.length > 0 && (
                    <Text style={styles.selectedCount}>
                      ({activeVendors.length} SELECTED)
                    </Text>
                  )}
                </View>
                <View style={styles.filterChipsWrap}>
                  {VENDORS.map((v) => {
                    const active = activeVendors.includes(v);
                    return (
                      <TouchableOpacity
                        key={v}
                        style={[styles.chip, active && styles.chipActiveTeal]}
                        onPress={() => toggleVendor(v)}
                      >
                        <Text style={[styles.chipText, active && styles.chipTextActiveTeal]}>
                          {v}
                        </Text>
                      </TouchableOpacity>
                    );
                  })}
                </View>

                {/* ── Active Tag Pills ── */}
                {activeTags.length > 0 && (
                  <View style={styles.activeTagsRow}>
                    {activeTags.map((tag) => (
                      <TouchableOpacity
                        key={tag.label}
                        style={styles.activeTag}
                        onPress={tag.onRemove}
                      >
                        <Text style={styles.activeTagText}>{tag.label}</Text>
                        <Text style={styles.activeTagX}>  ×</Text>
                      </TouchableOpacity>
                    ))}
                  </View>
                )}

                </ScrollView>
              </View>
              )}
            </View>
          </>
        }

        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <AdvisoryCard item={item} />
          </View>
        )}

        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No advisories found</Text>
            <Text style={styles.emptySubText}>
              No items match the selected filters. Try adjusting your filters.
            </Text>
            {hasActiveFilters && (
              <TouchableOpacity onPress={clearAllFilters} style={{ marginTop: 16 }}>
                <Text style={styles.emptyClearLink}>Clear filters</Text>
              </TouchableOpacity>
            )}
          </View>
        }
      />
    </SafeAreaView>
  );
}
