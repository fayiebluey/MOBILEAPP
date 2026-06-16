import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView,
  Keyboard,
  StatusBar
} from 'react-native';

interface StaffMember {
  id: string;
  name: string;
  role: string;
  department: string;
}

export default function App(): React.JSX.Element {
  const [name, setName] = useState<string>('');
  const [role, setRole] = useState<string>('');
  const [department, setDepartment] = useState<string>('');
  const [staffList, setStaffList] = useState<StaffMember[]>([]);

  const handleAddStaff = (): void => {
    if (name.trim() === '' || role.trim() === '' || department.trim() === '') {
      alert('Please fill out all fields before submitting.');
      return;
    }
    
    const newStaff: StaffMember = {
      id: Date.now().toString(),
      name: name,
      role: role,
      department: department
    };

    setStaffList([newStaff, ...staffList]);
    
    setName('');
    setRole('');
    setDepartment('');
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />
      
      {/* Header Section */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MKU Staff Directory</Text>
        <Text style={styles.headerSubtitle}>University Management System</Text>
      </View>

      {/* Form Fields Section */}
      <View style={styles.formContainer}>
        <Text style={styles.sectionLabel}>Add New Staff Member Record</Text>
        
        <TextInput
          style={styles.input}
          placeholder="Full Name (e.g., Dr. John Doe)"
          placeholderTextColor="#94A3B8"
          value={name}
          onChangeText={(text) => setName(text)}
        />

        <TextInput
          style={styles.input}
          placeholder="Role / Designation (e.g., Senior Lecturer)"
          placeholderTextColor="#94A3B8"
          value={role}
          onChangeText={(text) => setRole(text)}
        />

        <TextInput
          style={styles.input}
          placeholder="Department (e.g., BIT / Computing)"
          placeholderTextColor="#94A3B8"
          value={department}
          onChangeText={(text) => setDepartment(text)}
        />

        <TouchableOpacity style={styles.submitButton} onPress={handleAddStaff}>
          <Text style={styles.submitButtonText}>Save Staff Record</Text>
        </TouchableOpacity>
      </View>

      {/* Dynamic List Section */}
      <FlatList
        data={staffList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item }) => (
          <View style={styles.staffCard}>
            <View style={styles.cardHeader}>
              <Text style={styles.staffName}>{item.name}</Text>
              <View style={styles.deptBadge}>
                <Text style={styles.deptText}>{item.department.toUpperCase()}</Text>
              </View>
            </View>
            <Text style={styles.staffRole}>💼 {item.role}</Text>
          </View>
        )}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>No registered staff records found.</Text>
            <Text style={styles.emptySubtext}>Fill out the form inputs above to add database logs.</Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  header: { backgroundColor: '#0F172A', paddingVertical: 25, paddingHorizontal: 20, borderBottomLeftRadius: 15, borderBottomRightRadius: 15 },
  headerTitle: { color: '#FFFFFF', fontSize: 24, fontWeight: '800', textAlign: 'center', letterSpacing: 0.5 },
  headerSubtitle: { color: '#38BDF8', fontSize: 13, fontWeight: '500', textAlign: 'center', marginTop: 4, textTransform: 'uppercase' },
  formContainer: { backgroundColor: '#FFFFFF', margin: 16, padding: 20, borderRadius: 12, borderWidth: 1, borderColor: '#E2E8F0', elevation: 2 },
  sectionLabel: { color: '#334155', fontSize: 15, fontWeight: '700', marginBottom: 14 },
  input: { backgroundColor: '#F1F5F9', height: 48, borderRadius: 8, paddingHorizontal: 14, fontSize: 15, marginBottom: 12, color: '#1E293B', borderWidth: 1, borderColor: '#CBD5E1' },
  submitButton: { backgroundColor: '#0EA5E9', height: 48, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginTop: 4 },
  submitButtonText: { color: '#FFFFFF', fontSize: 16, fontWeight: '700' },
  listContainer: { paddingHorizontal: 16, paddingBottom: 24 },
  staffCard: { backgroundColor: '#FFFFFF', padding: 16, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#E2E8F0' },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 },
  staffName: { fontSize: 17, fontWeight: '700', color: '#0F172A', flex: 1, marginRight: 8 },
  staffRole: { fontSize: 14, color: '#64748B', fontWeight: '500' },
  deptBadge: { backgroundColor: '#E0F2FE', paddingVertical: 4, paddingHorizontal: 8, borderRadius: 6 },
  deptText: { color: '#0369A1', fontSize: 11, fontWeight: '700' },
  emptyState: { alignItems: 'center', marginTop: 30, paddingHorizontal: 20 },
  emptyText: { color: '#64748B', fontSize: 15, fontWeight: '600', textAlign: 'center' },
  emptySubtext: { color: '#94A3B8', fontSize: 13, textAlign: 'center', marginTop: 4 }
});
