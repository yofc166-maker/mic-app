import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, StyleSheet, Switch, Text, View } from 'react-native';
import Slider from '@react-native-community/slider';

type DialProps = {
  label: string;
  value: number;
  minimumValue?: number;
  maximumValue?: number;
  step?: number;
  onChange: (value: number) => void;
};

function Dial({ label, value, minimumValue = 0, maximumValue = 100, step = 1, onChange }: DialProps) {
  return (
    <View style={styles.block}>
      <Text style={styles.label}>{label}</Text>
      <Text style={styles.value}>{value.toFixed(0)}</Text>
      <Slider
        minimumValue={minimumValue}
        maximumValue={maximumValue}
        step={step}
        value={value}
        onValueChange={onChange}
      />
    </View>
  );
}

export default function App() {
  const [gain, setGain] = useState(50);
  const [bass, setBass] = useState(50);
  const [treble, setTreble] = useState(50);
  const [reverb, setReverb] = useState(20);
  const [retuneSpeed, setRetuneSpeed] = useState(50);
  const [autoTuneEnabled, setAutoTuneEnabled] = useState(true);
  const [recordEnabled, setRecordEnabled] = useState(false);

  const preset = useMemo(() => {
    if (!autoTuneEnabled) return 'Clean Speech';
    if (retuneSpeed > 75) return 'Pop Hard Tune';
    if (reverb > 60) return 'Ballad';
    return 'Balanced Vocal';
  }, [autoTuneEnabled, retuneSpeed, reverb]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Mic Karaoke</Text>
        <Text style={styles.subtitle}>Phone-as-Mic controller (starter UI)</Text>

        <View style={styles.block}>
          <Text style={styles.label}>Auto-Tune</Text>
          <Switch value={autoTuneEnabled} onValueChange={setAutoTuneEnabled} />
        </View>

        <View style={styles.block}>
          <Text style={styles.label}>Record</Text>
          <Switch value={recordEnabled} onValueChange={setRecordEnabled} />
        </View>

        <Dial label="Gain" value={gain} onChange={setGain} />
        <Dial label="Bass" value={bass} onChange={setBass} />
        <Dial label="Treble" value={treble} onChange={setTreble} />
        <Dial label="Reverb" value={reverb} onChange={setReverb} />
        <Dial label="Retune Speed" value={retuneSpeed} onChange={setRetuneSpeed} />

        <View style={styles.block}>
          <Text style={styles.label}>Suggested Preset</Text>
          <Text style={styles.preset}>{preset}</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101218' },
  content: { padding: 18, gap: 14 },
  title: { color: '#fff', fontSize: 28, fontWeight: '700' },
  subtitle: { color: '#b7bfd3', marginBottom: 8 },
  block: {
    backgroundColor: '#1a1f2d',
    borderRadius: 12,
    padding: 12,
  },
  label: { color: '#e8ebf5', fontSize: 16, fontWeight: '600' },
  value: { color: '#8ca0ff', fontSize: 12, marginBottom: 6 },
  preset: { color: '#6fe8b1', marginTop: 4 },
});
