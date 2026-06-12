import { Platform, StatusBar, StyleSheet } from 'react-native';

export const styles = StyleSheet.create({

  // ─── Layout ───────────────────────────────────────────────
  container: {
    flex: 1,
    backgroundColor: '#0D1117',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight ?? 32 : 0,
  },

  // ─── Header ───────────────────────────────────────────────
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerIconRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  headerIconBg: {
    width: 42,
    height: 42,
    borderRadius: 10,
    backgroundColor: '#0E3D4A',
    borderWidth: 1,
    borderColor: '#14B8A6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  headerIconText: {
    fontSize: 20,
  },
  headerTitle: {
    color: '#E6EDF3',
    fontSize: 22,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  headerSubtitle: {
    color: '#8B949E',
    fontSize: 13,
    lineHeight: 18,
    marginTop: 4,
  },

  // ─── LTI/GTI Toggle Row ───────────────────────────────────
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 14,
    marginBottom: 10,
    gap: 10,
  },
  toggleGroup: {
    flexDirection: 'row',
    backgroundColor: '#161B22',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#21262D',
    padding: 3,
  },
  toggleBtn: {
    paddingHorizontal: 18,
    paddingVertical: 7,
    borderRadius: 20,
  },
  toggleBtnActive: {
    backgroundColor: '#14B8A6',
  },
  toggleBtnText: {
    color: '#8B949E',
    fontSize: 13,
    fontWeight: '600',
  },
  toggleBtnTextActive: {
    color: '#fff',
    fontWeight: '700',
  },
  exportSelectedBtn: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#161B22',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  exportSelectedText: {
    color: '#8B949E',
    fontSize: 12,
    fontWeight: '500',
  },

  // ─── Export + Time Row ────────────────────────────────────
  actionRowWrapper: {
    position: 'relative',
    zIndex: 100,
    marginBottom: 12,
  },
  actionRow: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    gap: 10,
  },
  exportAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingHorizontal: 14,
    paddingVertical: 8,
    gap: 6,
  },
  exportAllText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '500',
  },
  timeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#161B22',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  timeBtnText: {
    color: '#C9D1D9',
    fontSize: 12,
    fontWeight: '500',
  },

  // ─── Time Dropdown ────────────────────────────────────────
  timeDropdown: {
    position: 'absolute',
    top: '100%',
    left: 16,
    right: 16,
    marginTop: 6,
    backgroundColor: '#161B22',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#21262D',
    overflow: 'hidden',
    zIndex: 1000,
    elevation: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
  },
  timeDropdownItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  timeDropdownItemBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#21262D',
  },
  timeDropdownItemActive: {
    backgroundColor: '#0E3D4A',
  },
  timeDropdownText: {
    color: '#C9D1D9',
    fontSize: 13,
  },
  timeDropdownTextActive: {
    color: '#14B8A6',
    fontWeight: '600',
  },

  // ─── Filter Wrapper (for overlay) ─────────────────────────
  filterWrapper: {
    position: 'relative',
    zIndex: 50,
    marginBottom: 12,
  },

  // ─── Filter Button Row ────────────────────────────────────
  filterBtnRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    gap: 12,
  },
  filterBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#14B8A6',
    borderRadius: 10,
    paddingHorizontal: 18,
    paddingVertical: 10,
    gap: 8,
  },
  filterBtnText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  clearFiltersBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
  },
  clearFiltersText: {
    color: '#8B949E',
    fontSize: 13,
    fontWeight: '500',
  },

  // ─── Filter Panel (overlay) ───────────────────────────────
  filterPanel: {
    position: 'absolute',
    top: '100%',
    left: 16,
    right: 16,
    marginTop: 8,
    backgroundColor: '#161B22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262D',
    padding: 16,
    maxHeight: 460,
    zIndex: 999,
    elevation: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.5,
    shadowRadius: 10,
  },
  collapseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  collapseText: {
    color: '#C9D1D9',
    fontSize: 14,
    fontWeight: '500',
  },

  // ─── Filter Section Label + Selected Count ────────────────
  filterLabelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 10,
    marginTop: 4,
  },
  filterSectionLabel: {
    color: '#8B949E',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  selectedCount: {
    color: '#14B8A6',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },

  // ─── Filter Chips ─────────────────────────────────────────
  filterChipsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#30363D',
    backgroundColor: '#0D1117',
    gap: 6,
  },
  chipActiveTeal: {
    borderColor: '#14B8A6',
    backgroundColor: '#0E3D4A',
  },
  chipDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  chipText: {
    color: '#C9D1D9',
    fontSize: 13,
  },
  chipTextActiveTeal: {
    color: '#fff',
    fontWeight: '600',
  },

  // ─── Active Tag Pills ─────────────────────────────────────
  activeTagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: '#21262D',
    marginTop: 4,
  },
  activeTag: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#0E2A33',
    borderWidth: 1,
    borderColor: '#14B8A655',
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  activeTagText: {
    color: '#14B8A6',
    fontSize: 12,
    fontWeight: '500',
  },
  activeTagX: {
    color: '#14B8A6',
    fontSize: 13,
    fontWeight: '700',
  },

  // ─── Card Wrapper ─────────────────────────────────────────
  cardWrapper: {
    paddingHorizontal: 16,
    marginBottom: 10,
  },

  // ─── Advisory Card ────────────────────────────────────────
  card: {
    backgroundColor: '#161B22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262D',
    borderLeftWidth: 4,
    padding: 14,
  },
  cardTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  cardBadgeRow: {
    flexDirection: 'row',
    gap: 6,
    alignItems: 'center',
  },
  cardSeverityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    gap: 5,
  },
  cardSeverityText: {
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  cardStatusBadge: {
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
    backgroundColor: '#21262D',
  },
  cardStatusText: {
    color: '#8B949E',
    fontSize: 10,
    fontWeight: '600',
    letterSpacing: 0.4,
  },
  cardDate: {
    color: '#8B949E',
    fontSize: 11,
  },
  cardId: {
    color: '#14B8A6',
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
  cardMetaRow: {
    flexDirection: 'row',
    gap: 14,
    flexWrap: 'wrap',
  },
  cardMetaItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardMetaLabel: {
    color: '#8B949E',
    fontSize: 11,
  },
  cardMetaValue: {
    color: '#C9D1D9',
    fontSize: 11,
    fontWeight: '500',
  },
  tapHint: {
    color: '#4A5568',
    fontSize: 10,
    textAlign: 'right',
    marginTop: 8,
  },
  expandedSection: {
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#21262D',
  },
  summaryText: {
    color: '#8B949E',
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 10,
  },
  viewBtn: {
    alignSelf: 'flex-start',
    backgroundColor: '#0E3D4A',
    borderWidth: 1,
    borderColor: '#14B8A644',
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  viewBtnText: {
    color: '#14B8A6',
    fontSize: 12,
    fontWeight: '600',
  },

  // ─── Empty State ──────────────────────────────────────────
  emptyCard: {
    marginHorizontal: 16,
    marginTop: 8,
    backgroundColor: '#161B22',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#21262D',
    paddingVertical: 60,
    paddingHorizontal: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyTitle: {
    color: '#E6EDF3',
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  emptySubText: {
    color: '#8B949E',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  emptyClearLink: {
    color: '#14B8A6',
    fontSize: 14,
    fontWeight: '600',
  },
});
