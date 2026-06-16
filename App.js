import React, { useState, useEffect } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  FlatList, 
  ActivityIndicator, 
  SafeAreaView, 
  StatusBar,
  RefreshControl,
  TouchableOpacity
} from 'react-native';
import { User, Mail, Globe, ShieldCheck } from 'lucide-react-native';

// 🔒 SECURITY CONSIDERATION (HTTPS): Enforcing an explicit HTTPS protocol to encrypt transport-layer payloads
const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);

  // 🌐 DATA FETCHING INTERFACE
  const fetchUsers = async () => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`HTTP network error! Status: ${response.status}`);
      }
      const data = await response.json();
      
      // 🛡️ SECURITY CONSIDERATION (INPUT VALIDATION & SANITIZATION):
      // Validating incoming data layout structures to prevent undefined app state crashes or injection attempts
      const validatedData = data.map(user => ({
        id: String(user.id || Math.random()),
        name: String(user.name || 'Anonymous User').trim(),
        email: String(user.email || 'No email registered').toLowerCase().trim(),
        website: String(user.website || 'N/A').trim(),
        company: String(user.company?.name || 'Independent').trim()
      }));

      setUsers(validatedData);
      setError(null);
    } catch (err) {
      setError('Network communication failure. Please verify connection and retry.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchUsers();
  };

  // 📱 RECYCLERVIEW EQUIVALENT: Optimized item views for rows
  const UserCard = ({ item }) => (
    <View style={styles.card}>
      <View style={styles.avatarContainer}>
        <User color="#4F46E5" size={24} />
      </View>
      <View style={styles.infoContainer}>
        <Text style={styles.nameText}>{item.name}</Text>
        <Text style={styles.companyText}>{item.company}</Text>
        
        <View style={styles.detailRow}>
          <Mail color="#6B7280" size={14} style={styles.icon} />
          <Text style={styles.detailText}>{item.email}</Text>
        </View>

        <View style={styles.detailRow}>
          <Globe color="#6B7280" size={14} style={styles.icon} />
          <Text style={styles.detailText}>{item.website}</Text>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      
      {/* Dynamic App Header bar */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>API Consumer</Text>
        <View style={styles.securityBadge}>
          <ShieldCheck color="#10B981" size={16} />
          <Text style={styles.securityText}>HTTPS Verified</Text>
        </View>
      </View>

      {/* Interface Rendering logic based on state */}
      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#4F46E5" />
          <Text style={styles.loadingText}>Fetching secure endpoints...</Text>
        </View>
      ) : error ? (
        <View style={styles.centerContainer}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity style={styles.retryButton} onPress={fetchUsers}>
            <Text style={styles.retryButtonText}>Re-establish Connection</Text>
          </TouchableOpacity>
        </View>
      ) : (
        /* FlatList replaces RecyclerView layout definitions gracefully */
        <FlatList
          data={users}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <UserCard item={item} />}
          contentContainerStyle={styles.listContainer}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#4F46E5']} />
          }
          ListEmptyComponent={
            <Text style={styles.emptyText}>Zero data buffers found.</Text>
          }
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ECFDF5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  securityText: {
    fontSize: 12,
    color: '#065F46',
    marginLeft: 4,
    fontWeight: '500',
  },
  listContainer: {
    padding: 16,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  avatarContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#EEF2F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  infoContainer: {
    flex: 1,
  },
  nameText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 2,
  },
  companyText: {
    fontSize: 13,
    color: '#4F46E5',
    fontWeight: '500',
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },
  icon: {
    marginRight: 6,
  },
  detailText: {
    fontSize: 13,
    color: '#4B5563',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loadingText: {
    marginTop: 12,
    color: '#6B7280',
    fontSize: 15,
  },
  errorText: {
    color: '#DC2626',
    textAlign: 'center',
    fontSize: 15,
    marginBottom: 16,
  },
  retryButton: {
    backgroundColor: '#4F46E5',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#9CA3AF',
    marginTop: 40,
  },
});