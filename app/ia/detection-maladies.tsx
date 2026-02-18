import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { ActivityIndicator, SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const DARK_GREEN = '#064E3B';

export default function DetectionMaladiesScreen() {
  const router = useRouter();
  const [isScanning, setIsScanning] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const startScanIA = () => {
    setIsScanning(true);
    // Simule la performance IA < 3 sec exigée [cite: 54]
    setTimeout(() => {
      setIsScanning(false);
      setAnalysis({ disease: "Rouille du Maïs", treatment: "Utiliser un engrais potassique et aérer la parcelle." });
    }, 2500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}><Ionicons name="arrow-back" size={24} color={DARK_GREEN} /></TouchableOpacity>
        <Text style={styles.headerTitle}>Scan IA AgroConnect</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.cameraFrame}>
        {isScanning ? (
           <View style={styles.loaderBox}>
             <ActivityIndicator size="large" color={DARK_GREEN} />
             <Text style={styles.loaderText}>Analyse IA en cours...</Text>
           </View>
        ) : analysis ? (
           <View style={styles.resultBox}>
             <Ionicons name="alert-circle" size={40} color="#B91C1C" />
             <Text style={styles.resTitle}>{analysis.disease}</Text>
             <Text style={styles.resText}>{analysis.treatment}</Text>
           </View>
        ) : (
          <View style={styles.emptyView}>
            <Ionicons name="camera-outline" size={80} color={DARK_GREEN} />
            <Text style={styles.guideText}>Placez l'objectif sur la zone à analyser</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.actionBtn} onPress={startScanIA}>
        <Text style={styles.btnText}>Lancer le Scan IA</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', justifyContent: 'space-between', padding: 20, alignItems: 'center' },
  headerTitle: { fontSize: 18, fontWeight: '800', color: DARK_GREEN },
  cameraFrame: { flex: 1, margin: 20, borderRadius: 30, backgroundColor: '#F8FAFC', justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#F1F5F9', borderStyle: 'dashed' },
  emptyView: { alignItems: 'center' },
  guideText: { marginTop: 15, color: '#64748B', textAlign: 'center' },
  actionBtn: { backgroundColor: DARK_GREEN, margin: 25, height: 65, borderRadius: 20, justifyContent: 'center', alignItems: 'center' },
  btnText: { color: '#FFF', fontWeight: 'bold', fontSize: 17 },
  loaderBox: { alignItems: 'center' },
  loaderText: { marginTop: 15, fontWeight: '600', color: DARK_GREEN },
  resultBox: { padding: 20, alignItems: 'center' },
  resTitle: { fontSize: 22, fontWeight: 'bold', color: '#B91C1C', marginVertical: 10 },
  resText: { textAlign: 'center', color: '#475569', lineHeight: 22 }
});