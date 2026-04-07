import React, { Component } from 'react';
import {
  StyleSheet, Text, View, TextInput,
  TouchableOpacity, Image, Alert
} from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import KartuProfil from "./components/KartuProfil";

export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      kodeKelas: '',
      isHadir: false,
      waktuAbsen: '',
      jamRealtime: 'Memuat jam...'
    };

    this.studentData = {
      nama: 'Syafa Fadila',
      nim: '0020240003',
      prodi: 'TRPL - Politeknik Astra',
    };
  }

  componentDidMount() {
    this.intervalJam = setInterval(() => {
      const waktu = new Date().toLocaleTimeString('id-ID', {
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      this.setState({ jamRealtime: waktu });
    }, 1000);
  }

  componentDidUpdate(prevProps, prevState) {
    if (this.state.isHadir === true && prevState.isHadir === false) {
      console.log(`[UPDATING] Sukses presensi pada pukul: ${this.state.waktuAbsen}`);
    }
  }

  componentWillUnmount() {
    clearInterval(this.intervalJam);
  }

  handleAbsen = () => {
    if (this.state.kodeKelas.trim() === '') {
      Alert.alert('Peringatan', 'Masukkan kode kelas terlebih dahulu!');
      return;
    }
    this.setState({
      isHadir: true,
      waktuAbsen: this.state.jamRealtime
    });
  };

  render() {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Sistem Presensi</Text>
            <Text style={styles.clockText}>{this.state.jamRealtime}</Text>
          </View>

          {/* Pastikan KartuProfil dipanggil seperti ini */}
          <View style={{ marginTop: 10 }}>
            <KartuProfil student={this.studentData} />
          </View>

          <View style={styles.actionSection}>
            {/* TERNARY OPERATOR YANG DIRAPATKAN (PENTING UNTUK ANDROID) */}
            {this.state.isHadir ? (
              <View style={styles.successCard}>
                <Image
                  source={{ uri: 'https://cdn-icons-png.flaticon.com/512/190/190411.png' }}
                  style={styles.successIcon}
                />
                <Text style={styles.successText}>Presensi Berhasil!</Text>
                <Text style={styles.timeText}>Tercatat pada: {this.state.waktuAbsen} WIB</Text>
                <Text style={styles.codeText}>Kode Terverifikasi: {this.state.kodeKelas}</Text>
              </View>
            ) : (
              <View style={styles.inputCard}>
                <Text style={styles.instructionText}>Masukkan Kode Kelas:</Text>
                <Text style={styles.noteText}>(Simulasi dari hasil Scan QR Kamera)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Contoh: TRPL-03"
                  value={this.state.kodeKelas}
                  onChangeText={(text) => this.setState({ kodeKelas: text })}
                  autoCapitalize="characters"
                />
                <TouchableOpacity style={styles.buttonSubmit} onPress={this.handleAbsen}>
                  <Text style={styles.buttonText}>Konfirmasi Kehadiran</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F6F9' },
  header: {
    backgroundColor: '#0056AB', paddingVertical: 30, alignItems: 'center',
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20, marginBottom: 20,
  },
  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },
  clockText: { color: '#D1E8FF', fontSize: 16, marginTop: 5 },
  actionSection: { marginTop: 20, marginHorizontal: 20 },
  inputCard: { backgroundColor: '#fff', padding: 20, borderRadius: 12, elevation: 2 },
  instructionText: { fontSize: 16, fontWeight: '600', color: '#333', marginBottom: 5 },
  noteText: { fontSize: 12, color: '#888', marginBottom: 15, fontStyle: 'italic' },
  input: {
    borderWidth: 1, borderColor: '#ddd', borderRadius: 8, padding: 12,
    fontSize: 16, backgroundColor: '#FAFAFA', marginBottom: 20, color: '#333',
  },
  buttonSubmit: { backgroundColor: '#0056AB', padding: 15, borderRadius: 8, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
  successCard: {
    backgroundColor: '#EBF5E9', padding: 30, borderRadius: 12,
    alignItems: 'center', borderWidth: 1, borderColor: '#C8E6C9',
  },
  successIcon: { width: 80, height: 80, marginBottom: 15 },
  successText: { fontSize: 22, fontWeight: 'bold', color: '#2E7D32', marginBottom: 10 },
  timeText: { fontSize: 16, color: '#388E3C', marginBottom: 5 },
  codeText: { fontSize: 14, color: '#666', marginTop: 10, fontFamily: 'monospace' },
});