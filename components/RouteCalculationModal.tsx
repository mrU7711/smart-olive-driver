import React, { useEffect, useState } from 'react';
import { StyleSheet, View, Modal, ActivityIndicator, Animated } from 'react-native';
import { ThemedText } from '@/components/themed-text';
import { Colors } from '@/constants/theme';
import { Ionicons } from '@expo/vector-icons';

interface RouteCalculationModalProps {
  visible: boolean;
  onComplete: () => void;
}

export default function RouteCalculationModal({ visible, onComplete }: RouteCalculationModalProps) {
  const [step, setStep] = useState(0);
  const [progress] = useState(new Animated.Value(0));

  const STEPS = [
    "Analyzing road conditions...",
    "Checking traffic density...",
    "Optimizing for oil stability...",
    "Route Found: A1 Highway (98% Smoothness)"
  ];

  useEffect(() => {
    if (visible) {
      setStep(0);
      progress.setValue(0);
      
      // Animate progress bar
      Animated.timing(progress, {
        toValue: 100,
        duration: 4000,
        useNativeDriver: false,
      }).start();

      // Cycle through steps
      const interval = setInterval(() => {
        setStep(prev => {
          if (prev < STEPS.length - 1) return prev + 1;
          return prev;
        });
      }, 1000);

      // Complete after 4.5 seconds
      const timeout = setTimeout(() => {
        onComplete();
      }, 4500);

      return () => {
        clearInterval(interval);
        clearTimeout(timeout);
      };
    }
  }, [visible]);

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <Ionicons name="analytics-outline" size={48} color={Colors.dark.primary} />
          </View>
          
          <ThemedText type="subtitle" style={styles.title}>AI Route Optimization</ThemedText>
          
          <View style={styles.progressContainer}>
            <Animated.View 
              style={[
                styles.progressBar, 
                { 
                  width: progress.interpolate({
                    inputRange: [0, 100],
                    outputRange: ['0%', '100%']
                  }) 
                }
              ]} 
            />
          </View>

          <ThemedText style={styles.stepText}>{STEPS[step]}</ThemedText>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  content: {
    backgroundColor: Colors.dark.surface,
    padding: 30,
    borderRadius: 20,
    width: '100%',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.dark.border,
  },
  iconContainer: {
    marginBottom: 20,
    padding: 20,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 50,
  },
  title: {
    marginBottom: 30,
    textAlign: 'center',
  },
  progressContainer: {
    width: '100%',
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 3,
    marginBottom: 20,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.dark.primary,
  },
  stepText: {
    color: Colors.dark.textSecondary,
    fontSize: 16,
    textAlign: 'center',
    minHeight: 24,
  },
});
