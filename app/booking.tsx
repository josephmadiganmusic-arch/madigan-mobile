import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Colors, FontSize, Spacing, BorderRadius } from '@/constants/Colors';
import { submitBooking } from '@/services/api';
import GoldButton from '@/components/GoldButton';
import FormField from '@/components/FormField';

export default function BookingScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: '',
    organization: '',
    email: '',
    phone: '',
    eventType: '',
    eventDate: '',
    cityState: '',
    budget: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const mutation = useMutation({
    mutationFn: submitBooking,
    onSuccess: () => setSubmitted(true),
    onError: () => Alert.alert('Error', 'Failed to submit. Please try again.'),
  });

  const validate = (): boolean => {
    const e: Record<string, string> = {};
    if (form.name.trim().length < 2) e.name = 'Name is required';
    if (form.organization.trim().length < 2) e.organization = 'Organization is required';
    if (!form.email.includes('@')) e.email = 'Valid email required';
    if (form.phone.trim().length < 10) e.phone = 'Valid phone required';
    if (form.eventType.trim().length < 2) e.eventType = 'Event type is required';
    if (form.cityState.trim().length < 2) e.cityState = 'City & State required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = () => {
    if (!validate()) return;
    mutation.mutate({
      ...form,
      eventDate: form.eventDate || undefined,
      budget: form.budget || undefined,
      message: form.message || undefined,
    });
  };

  const updateField = (key: string, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: '' }));
  };

  if (submitted) {
    return (
      <View style={[styles.container, { paddingTop: insets.top }]}>
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={64} color={Colors.gold} />
          </View>
          <Text style={styles.successTitle}>Inquiry Sent!</Text>
          <Text style={styles.successDesc}>
            Thank you for your interest in booking Madigan. We'll review your inquiry and get back
            to you within 48 hours.
          </Text>
          <GoldButton title="Back to Home" onPress={() => router.back()} size="lg" />
        </View>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}
    >
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + Spacing.md }]}>
        <TouchableOpacity onPress={() => router.back()} activeOpacity={0.7}>
          <Ionicons name="close" size={24} color={Colors.text} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Book Madigan</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* Intro */}
        <View style={styles.intro}>
          <View style={styles.introIcon}>
            <Ionicons name="calendar" size={28} color={Colors.gold} />
          </View>
          <Text style={styles.introTitle}>Book a Live Event</Text>
          <Text style={styles.introDesc}>
            Churches, youth events, conferences, festivals, and outreach events. Fill out the form
            below and we'll connect with you.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.formContainer}>
          <View style={styles.row}>
            <View style={styles.halfField}>
              <FormField
                label="Your Name"
                placeholder="John Smith"
                value={form.name}
                onChangeText={(v) => updateField('name', v)}
                error={errors.name}
              />
            </View>
            <View style={styles.halfField}>
              <FormField
                label="Organization"
                placeholder="Church / Org name"
                value={form.organization}
                onChangeText={(v) => updateField('organization', v)}
                error={errors.organization}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <FormField
                label="Email"
                placeholder="you@email.com"
                value={form.email}
                onChangeText={(v) => updateField('email', v)}
                keyboardType="email-address"
                autoCapitalize="none"
                error={errors.email}
              />
            </View>
            <View style={styles.halfField}>
              <FormField
                label="Phone"
                placeholder="(555) 123-4567"
                value={form.phone}
                onChangeText={(v) => updateField('phone', v)}
                keyboardType="phone-pad"
                error={errors.phone}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <FormField
                label="Event Type"
                placeholder="Conference, Youth Night..."
                value={form.eventType}
                onChangeText={(v) => updateField('eventType', v)}
                error={errors.eventType}
              />
            </View>
            <View style={styles.halfField}>
              <FormField
                label="Tentative Date"
                placeholder="MM/DD/YYYY"
                value={form.eventDate}
                onChangeText={(v) => updateField('eventDate', v)}
              />
            </View>
          </View>

          <View style={styles.row}>
            <View style={styles.halfField}>
              <FormField
                label="City & State"
                placeholder="Dallas, TX"
                value={form.cityState}
                onChangeText={(v) => updateField('cityState', v)}
                error={errors.cityState}
              />
            </View>
            <View style={styles.halfField}>
              <FormField
                label="Budget (Optional)"
                placeholder="$500 - $2,000"
                value={form.budget}
                onChangeText={(v) => updateField('budget', v)}
              />
            </View>
          </View>

          <FormField
            label="Additional Details"
            placeholder="Tell us more about your event, audience, and what you're looking for..."
            value={form.message}
            onChangeText={(v) => updateField('message', v)}
            multiline
            numberOfLines={4}
          />

          <GoldButton
            title="Submit Inquiry"
            onPress={handleSubmit}
            loading={mutation.isPending}
            fullWidth
            size="lg"
            icon={<Ionicons name="send" size={18} color={Colors.black} />}
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.black,
  },

  // Header
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  headerTitle: {
    color: Colors.text,
    fontSize: FontSize.md,
    fontFamily: 'Inter_600SemiBold',
  },

  scrollContent: {
    paddingBottom: Spacing['5xl'],
  },

  // Intro
  intro: {
    alignItems: 'center',
    paddingHorizontal: Spacing['3xl'],
    paddingTop: Spacing['3xl'],
    paddingBottom: Spacing.xl,
  },
  introIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: Colors.goldMuted,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.lg,
  },
  introTitle: {
    color: Colors.text,
    fontSize: FontSize.xl,
    fontFamily: 'Cinzel_700Bold',
    marginBottom: Spacing.sm,
  },
  introDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.sm,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 20,
  },

  // Form
  formContainer: {
    paddingHorizontal: Spacing.xl,
  },
  row: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  halfField: {
    flex: 1,
  },

  // Success
  successContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: Spacing['3xl'],
    gap: Spacing.lg,
  },
  successIcon: {
    marginBottom: Spacing.md,
  },
  successTitle: {
    color: Colors.text,
    fontSize: FontSize['2xl'],
    fontFamily: 'Cinzel_700Bold',
  },
  successDesc: {
    color: Colors.textSecondary,
    fontSize: FontSize.base,
    fontFamily: 'Inter_400Regular',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: Spacing.lg,
  },
});
