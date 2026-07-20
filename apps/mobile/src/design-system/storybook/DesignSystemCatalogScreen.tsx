import React, { useState } from 'react';
import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@design-system/components/Button';
import { IconButton } from '@design-system/components/IconButton';
import { Input } from '@design-system/components/Input';
import { Avatar } from '@design-system/components/Avatar';
import { Badge } from '@design-system/components/Badge';
import { Chip } from '@design-system/components/Chip';
import { EmptyState } from '@design-system/components/EmptyState';
import { LoadingSkeleton } from '@design-system/components/LoadingSkeleton';
import { AppIcon, TabIcons } from '@design-system/icons';
import { AuthorRow } from '@design-system/patterns/author-row';
import { MatchReasonHint } from '@design-system/patterns/match-reason-hint';
import { useTheme } from '@design-system/theme/ThemeContext';
import { layout, typography, fonts } from '@design-system/theme';
import { ThemeModeToolbar } from './ThemeModeToolbar';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  const { colors } = useTheme();
  return (
    <View style={sectionStyles(colors).section}>
      <Text style={sectionStyles(colors).title}>{title}</Text>
      {children}
    </View>
  );
}

function sectionStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    section: {
      gap: layout.space.md,
      paddingBottom: layout.space.xl,
    },
    title: {
      ...typography.label,
      fontFamily: fonts.monoMedium,
      color: colors.text.muted,
      textTransform: 'uppercase',
      letterSpacing: 0.8,
    },
  });
}

/** On-device design system catalog — dev /storybook route */
export function DesignSystemCatalogScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const [chipOn, setChipOn] = useState(true);
  const styles = createStyles(colors);

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Text style={styles.brand}>Studio Silence</Text>
        <Text style={styles.sub}>Design System Catalog</Text>
      </View>
      <ThemeModeToolbar />

      <ScrollView
        contentContainerStyle={[styles.scroll, { paddingBottom: insets.bottom + layout.space.xl }]}
        showsVerticalScrollIndicator={false}
      >
        <Section title="Button">
          <Button title="Primary" onPress={() => undefined} variant="primary" />
          <Button title="Secondary" onPress={() => undefined} variant="secondary" />
          <Button title="Outline" onPress={() => undefined} variant="outline" />
          <Button title="Ghost" onPress={() => undefined} variant="ghost" />
          <Button title="Loading" onPress={() => undefined} loading />
          <Button title="Disabled" onPress={() => undefined} disabled />
          <Button title="Small" onPress={() => undefined} size="sm" />
        </Section>

        <Section title="IconButton">
          <View style={styles.row}>
            <IconButton accessibilityLabel="Buscar">
              <AppIcon name={TabIcons.search} size={18} color={colors.text.primary} />
            </IconButton>
            <IconButton variant="secondary" accessibilityLabel="Notificaciones">
              <AppIcon name="bell" size={18} color={colors.text.primary} />
            </IconButton>
            <IconButton size="premium" variant="secondary" accessibilityLabel="Premium">
              <AppIcon name={TabIcons.sparkles} size={20} color={colors.text.primary} />
            </IconButton>
          </View>
        </Section>

        <Section title="Input">
          <Input label="Email" placeholder="tu@email.com" />
          <Input label="Con error" placeholder="..." error="Campo requerido" />
          <Input label="Con hint" placeholder="..." hint="Texto de ayuda" />
        </Section>

        <Section title="Avatar">
          <View style={styles.row}>
            <Avatar name="Ana Ruiz" size="sm" />
            <Avatar name="Bruno Vega" size="md" active />
            <Avatar name="Creaap Studio" size="lg" />
            <Avatar name="Demo User" size="xl" />
          </View>
        </Section>

        <Section title="Badge">
          <View style={styles.wrapRow}>
            <Badge label="Default" />
            <Badge label="Accent" variant="accent" />
            <Badge label="Success" variant="success" />
            <Badge label="Warning" variant="warning" />
            <Badge label="Error" variant="error" />
          </View>
        </Section>

        <Section title="Chip">
          <View style={styles.wrapRow}>
            <Chip label="Todos" selected={chipOn} onPress={() => setChipOn(true)} />
            <Chip label="Diseño" selected={!chipOn} onPress={() => setChipOn(false)} />
            <Chip label="Foto" />
          </View>
        </Section>

        <Section title="Patterns">
          <AuthorRow displayName="Maya Chen" meta="fotografía" onPress={() => undefined} />
          <MatchReasonHint reasons={[{ key: 'dna-seed', label: 'CreativeDNA alineado', strength: 'primary' }]} />
          <MatchReasonHint
            reasons={[{ key: 'discipline', label: 'Misma disciplina', strength: 'secondary' }]}
            inverted
          />
        </Section>

        <Section title="Feedback">
          <LoadingSkeleton variant="list" />
          <EmptyState
            iconName={TabIcons.discover}
            title="Sin resultados"
            description="Prueba otro filtro"
            actionLabel="Explorar"
            onAction={() => undefined}
          />
        </Section>
      </ScrollView>
    </View>
  );
}

function createStyles(colors: ReturnType<typeof useTheme>['colors']) {
  return StyleSheet.create({
    screen: {
      flex: 1,
      backgroundColor: colors.bg.primary,
    },
    header: {
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.md,
      paddingBottom: layout.space.sm,
      gap: 2,
    },
    brand: {
      ...typography.h2,
      color: colors.text.primary,
    },
    sub: {
      ...typography.caption,
      color: colors.text.secondary,
    },
    scroll: {
      paddingHorizontal: layout.space.lg,
      paddingTop: layout.space.lg,
      gap: layout.space['2xl'],
    },
    row: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: layout.space.md,
    },
    wrapRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: layout.space.sm,
    },
  });
}
