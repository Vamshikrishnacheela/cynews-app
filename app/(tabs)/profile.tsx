import { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Alert,

    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { supabase } from '../../lib/supabase';

type Profile = {
  name: string;
  email: string;
  role: string;
  photo_url: string;
};

export default function ProfileScreen() {
  const [profile, setProfile]       = useState<Profile>({ name: '', email: '', role: '', photo_url: '' });
  const [loading, setLoading]       = useState(true);
  const [saving, setSaving]         = useState(false);
  const [editMode, setEditMode]     = useState(false);

  // Change password fields
  const [showPwForm, setShowPwForm] = useState(false);
  const [newPw, setNewPw]           = useState('');
  const [confirmPw, setConfirmPw]   = useState('');
  const [pwLoading, setPwLoading]   = useState(false);

  // ── Load profile ──────────────────────────────────
  const loadProfile = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { data } = await supabase
      .from('profiles')
      .select('name, email, role, photo_url')
      .eq('id', user.id)
      .single();

    if (data) {
      setProfile({
        name:      data.name      || '',
        email:     data.email     || user.email || '',
        role:      data.role      || 'analyst',
        photo_url: data.photo_url || '',
      });
    }
    setLoading(false);
  };

  useEffect(() => { loadProfile(); }, []);

  // ── Save profile ──────────────────────────────────
  const handleSave = async () => {
    if (!profile.name.trim()) {
      Alert.alert('Error', 'Name cannot be empty');
      return;
    }
    setSaving(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    const { error } = await supabase
      .from('profiles')
      .update({
        name:      profile.name.trim(),
        role:      profile.role.trim(),
        photo_url: profile.photo_url.trim(),
      })
      .eq('id', user.id);

    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Saved', 'Profile updated successfully');
      setEditMode(false);
    }
    setSaving(false);
  };

  // ── Change password ───────────────────────────────
  const handleChangePassword = async () => {
    if (!newPw || !confirmPw) {
      Alert.alert('Error', 'Please fill in both fields');
      return;
    }
    if (newPw !== confirmPw) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (newPw.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setPwLoading(true);
    const { error } = await supabase.auth.updateUser({ password: newPw });
    if (error) {
      Alert.alert('Error', error.message);
    } else {
      Alert.alert('Success', 'Password changed successfully');
      setNewPw('');
      setConfirmPw('');
      setShowPwForm(false);
    }
    setPwLoading(false);
  };

  // ── Logout ────────────────────────────────────────
  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            await supabase.auth.signOut();
            // _layout.tsx onAuthStateChange handles navigation to /login
          },
        },
      ]
    );
  };

  // ── Avatar initials ───────────────────────────────
  const initials = profile.name
    ? profile.name.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2)
    : profile.email?.[0]?.toUpperCase() || '?';

  if (loading) {
    return (
      <SafeAreaView style={s.safe}>
        <ActivityIndicator color="#1f6feb" style={{ marginTop: 60 }} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={s.safe}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Header ── */}
        <View style={s.header}>
          <Text style={s.headerTitle}>PROFILE</Text>
          <TouchableOpacity
            style={[s.editBtn, editMode && s.editBtnActive]}
            onPress={() => {
              if (editMode) {
                handleSave();
              } else {
                setEditMode(true);
              }
            }}
            disabled={saving}
          >
            {saving
              ? <ActivityIndicator size="small" color="#1f6feb" />
              : <Text style={[s.editBtnText, editMode && s.editBtnTextActive]}>
                  {editMode ? 'SAVE' : 'EDIT'}
                </Text>
            }
          </TouchableOpacity>
        </View>

        {/* ── Avatar ── */}
        <View style={s.avatarSection}>
          <View style={s.avatar}>
            <Text style={s.avatarText}>{initials}</Text>
          </View>
          <Text style={s.avatarName}>{profile.name || 'No name set'}</Text>
          <View style={s.rolePill}>
            <Text style={s.rolePillText}>{profile.role.toUpperCase()}</Text>
          </View>
        </View>

        {/* ── Info Fields ── */}
        <Text style={s.sectionLabel}>ACCOUNT INFO</Text>
        <View style={s.card}>

          <Text style={s.fieldLabel}>NAME</Text>
          {editMode ? (
            <TextInput
              style={s.input}
              value={profile.name}
              onChangeText={v => setProfile(p => ({ ...p, name: v }))}
              placeholder="Your full name"
              placeholderTextColor="#484f58"
            />
          ) : (
            <Text style={s.fieldValue}>{profile.name || '—'}</Text>
          )}

          <View style={s.divider} />

          <Text style={s.fieldLabel}>EMAIL</Text>
          <Text style={[s.fieldValue, s.fieldDisabled]}>{profile.email}</Text>
          <Text style={s.fieldHint}>Email cannot be changed</Text>

          <View style={s.divider} />

          <Text style={s.fieldLabel}>ROLE</Text>
          {editMode ? (
            <TextInput
              style={s.input}
              value={profile.role}
              onChangeText={v => setProfile(p => ({ ...p, role: v }))}
              placeholder="e.g. analyst, admin, manager"
              placeholderTextColor="#484f58"
              autoCapitalize="none"
            />
          ) : (
            <Text style={s.fieldValue}>{profile.role || '—'}</Text>
          )}

        </View>

        {/* ── Change Password ── */}
        <Text style={s.sectionLabel}>SECURITY</Text>
        <View style={s.card}>
          <TouchableOpacity
            style={s.actionRow}
            onPress={() => setShowPwForm(!showPwForm)}
          >
            <Text style={s.actionRowText}>Change Password</Text>
            <Text style={s.actionRowChevron}>{showPwForm ? '▲' : '▶'}</Text>
          </TouchableOpacity>

          {showPwForm && (
            <View style={s.pwForm}>
              <View style={s.divider} />
              <Text style={s.fieldLabel}>NEW PASSWORD</Text>
              <TextInput
                style={s.input}
                value={newPw}
                onChangeText={setNewPw}
                placeholder="Min. 6 characters"
                placeholderTextColor="#484f58"
                secureTextEntry
              />
              <Text style={[s.fieldLabel, { marginTop: 12 }]}>CONFIRM PASSWORD</Text>
              <TextInput
                style={s.input}
                value={confirmPw}
                onChangeText={setConfirmPw}
                placeholder="Repeat new password"
                placeholderTextColor="#484f58"
                secureTextEntry
              />
              <TouchableOpacity
                style={s.pwBtn}
                onPress={handleChangePassword}
                disabled={pwLoading}
              >
                {pwLoading
                  ? <ActivityIndicator color="white" size="small" />
                  : <Text style={s.pwBtnText}>UPDATE PASSWORD</Text>
                }
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* ── Logout ── */}
        <Text style={s.sectionLabel}>SESSION</Text>
        <View style={s.card}>
          <TouchableOpacity style={s.logoutRow} onPress={handleLogout}>
            <Text style={s.logoutText}>Logout</Text>
            <Text style={s.logoutChevron}>→</Text>
          </TouchableOpacity>
        </View>

        {/* ── App Version ── */}
        <Text style={s.version}>CyberHub v1.0.0 · Threat Intelligence Platform</Text>

        <View style={{ height: 40 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const s = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: '#0D1117' },
  header:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingTop: 20, paddingBottom: 8 },
  headerTitle:     { fontSize: 11, color: '#484f58', letterSpacing: 2, fontWeight: '600' },
  editBtn:         { borderWidth: 1, borderColor: '#30363d', borderRadius: 6, paddingHorizontal: 14, paddingVertical: 6 },
  editBtnActive:   { borderColor: '#1f6feb', backgroundColor: '#1f6feb22' },
  editBtnText:     { fontSize: 11, color: '#484f58', fontWeight: 'bold', letterSpacing: 1 },
  editBtnTextActive: { color: '#1f6feb' },

  avatarSection:   { alignItems: 'center', paddingVertical: 28 },
  avatar:          { width: 80, height: 80, borderRadius: 40, backgroundColor: '#1f6feb22', borderWidth: 2, borderColor: '#1f6feb', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText:      { fontSize: 28, color: '#1f6feb', fontWeight: 'bold' },
  avatarName:      { fontSize: 18, color: '#e6edf3', fontWeight: 'bold', marginBottom: 8 },
  rolePill:        { backgroundColor: '#238636' + '22', borderWidth: 1, borderColor: '#238636' + '55', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  rolePillText:    { color: '#238636', fontSize: 11, fontWeight: 'bold', letterSpacing: 1 },

  sectionLabel:    { fontSize: 11, color: '#484f58', letterSpacing: 2, marginHorizontal: 20, marginTop: 24, marginBottom: 8 },
  card:            { backgroundColor: '#161b22', borderWidth: 1, borderColor: '#30363d', borderRadius: 12, marginHorizontal: 20, padding: 16 },
  divider:         { height: 1, backgroundColor: '#30363d', marginVertical: 14 },

  fieldLabel:      { fontSize: 10, color: '#484f58', letterSpacing: 2, marginBottom: 6 },
  fieldValue:      { fontSize: 15, color: '#e6edf3' },
  fieldDisabled:   { color: '#484f58' },
  fieldHint:       { fontSize: 11, color: '#30363d', marginTop: 4 },
  input:           { backgroundColor: '#0D1117', borderWidth: 1, borderColor: '#30363d', borderRadius: 8, padding: 12, color: '#e6edf3', fontSize: 15 },

  actionRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  actionRowText:   { fontSize: 15, color: '#e6edf3' },
  actionRowChevron:{ color: '#484f58', fontSize: 12 },

  pwForm:          { marginTop: 4 },
  pwBtn:           { backgroundColor: '#1f6feb', borderRadius: 8, padding: 13, alignItems: 'center', marginTop: 16 },
  pwBtnText:       { color: 'white', fontWeight: 'bold', letterSpacing: 1, fontSize: 13 },

  logoutRow:       { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  logoutText:      { fontSize: 15, color: '#da3633', fontWeight: '600' },
  logoutChevron:   { color: '#da3633', fontSize: 16 },

  version:         { textAlign: 'center', color: '#30363d', fontSize: 11, letterSpacing: 1, marginTop: 28 },
});
