import { StyleSheet, Platform, StatusBar } from 'react-native';

export const styles = StyleSheet.create({
  // ─── Layout ───────────────────────────────────────────────
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 32 : 0,
  },

  // ─── Header ───────────────────────────────────────────────
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#161B22',
  },
  headerTitle: {
    color: '#E6EDF3',
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  headerSub: {
    color: '#8B949E',
    fontSize: 11,
    marginTop: 2,
  },
  headerBadge: {
    backgroundColor: '#00FF8822',
    borderWidth: 1,
    borderColor: '#00FF88',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  headerBadgeText: {
    color: '#00FF88',
    fontSize: 14,
    fontWeight: '700',
  },

  // ─── Search ───────────────────────────────────────────────
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginTop: 12,
    backgroundColor: '#161B22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  searchIcon: {
    fontSize: 14,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    color: '#E6EDF3',
    fontSize: 14,
    paddingVertical: 0,
  },
  clearBtn: {
    color: '#8B949E',
    fontSize: 14,
    paddingLeft: 8,
  },

  // ─── Filter Chips ─────────────────────────────────────────
  filterRow: {
    marginTop: 10,
  },
  filterRowContent: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
  },
  filterChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#21262D',
    backgroundColor: '#161B22',
    marginRight: 8,
  },
  filterChipActive: {
    backgroundColor: '#00FF8822',
    borderColor: '#00FF88',
  },
  filterChipText: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: '#00FF88',
  },

  // ─── Severity Chips ───────────────────────────────────────
  severityChip: {
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#21262D',
    backgroundColor: '#161B22',
    marginRight: 8,
  },
  severityChipText: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '500',
  },

  // ─── Stats Bar ────────────────────────────────────────────
  statsBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 4,
    backgroundColor: '#161B22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingVertical: 10,
  },
  statItem: {
    alignItems: 'center',
  },
  statCount: {
    fontSize: 22,
    fontWeight: '800',
  },
  statLabel: {
    color: '#8B949E',
    fontSize: 10,
    marginTop: 2,
  },

  // ─── Advisory Card ────────────────────────────────────────
  listContent: {
    padding: 16,
    paddingBottom: 32,
  },
  card: {
    backgroundColor: '#161B22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#21262D',
    borderLeftWidth: 4,
    padding: 14,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  severityBadge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  severityText: {
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  cardDate: {
    color: '#8B949E',
    fontSize: 11,
  },
  cardId: {
    color: '#00FF88',
    fontSize: 11,
    fontWeight: '600',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  cardTitle: {
    color: '#E6EDF3',
    fontSize: 14,
    fontWeight: '600',
    lineHeight: 20,
    marginBottom: 8,
  },
  affectedRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  affectedLabel: {
    color: '#8B949E',
    fontSize: 12,
  },
  affectedValue: {
    color: '#C9D1D9',
    fontSize: 12,
    flex: 1,
  },
  expandedSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#21262D',
  },
  summaryText: {
    color: '#8B949E',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  viewAdvisoryBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#00FF8815',
    borderWidth: 1,
    borderColor: '#00FF8844',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewAdvisoryText: {
    color: '#00FF88',
    fontSize: 12,
    fontWeight: '600',
  },
  tapHint: {
    color: '#4A5568',
    fontSize: 10,
    textAlign: 'right',
    marginTop: 8,
  },

  // ─── Empty State ──────────────────────────────────────────
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    color: '#E6EDF3',
    fontSize: 16,
    fontWeight: '600',
  },
  emptySubText: {
    color: '#8B949E',
    fontSize: 13,
    marginTop: 6,
  },
});