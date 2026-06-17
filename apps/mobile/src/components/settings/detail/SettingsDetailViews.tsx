import { useMemo, useState } from 'react';
import { ScrollView, Text, StyleSheet, Alert, View } from 'react-native';
import { LEGAL_DOCUMENTS, FAQ_ITEMS } from '@/components/settings/settingsConfig';
import { SettingsGroup, SettingsEmptyState } from '@/components/settings/SettingsList';
import { ThemeSelector } from '@/components/ui/ThemeSelector';
import { Chip } from '@/components/ui/Chip';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useSettingsPreferencesStore } from '@/stores/settingsPreferencesStore';
import { useTheme } from '@/theme/ThemeContext';
import { useReport } from '@/hooks/useTrust';
import { useAuthStore } from '@/stores/authStore';
import { spacing, typography, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

export function LegalDocumentDetail({ docId }: { docId: string }) {
  const doc = LEGAL_DOCUMENTS[docId];
  const { colors } = useTheme();
  const styles = useMemo(() => createDocStyles(colors), [colors]);

  if (!doc) return null;

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <Text style={styles.body}>{doc.body}</Text>
    </ScrollView>
  );
}

export function FaqDetail() {
  const { colors } = useTheme();
  const styles = useMemo(() => createFaqStyles(colors), [colors]);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      {FAQ_ITEMS.map((item) => (
        <View key={item.q} style={styles.item}>
          <Text style={styles.question}>{item.q}</Text>
          <Text style={styles.answer}>{item.a}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

export function HelpCenterDetail() {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: spacing['2xl'] }}>
      <SettingsEmptyState
        title="Centro de ayuda"
        description="Explora guías sobre perfil, colaboraciones, privacidad y más. Contenido ampliado próximamente."
      />
    </ScrollView>
  );
}

export function ReportProblemDetail() {
  const { colors } = useTheme();
  const styles = useMemo(() => createReportStyles(colors), [colors]);
  const [details, setDetails] = useState('');
  const report = useReport();
  const userId = useAuthStore((s) => s.user?.id);

  return (
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <Text style={styles.intro}>Cuéntanos qué ocurre. Revisaremos tu reporte lo antes posible.</Text>
      <View style={styles.form}>
        <Input
          label="Describe el problema"
          placeholder="Qué pasó, cuándo y en qué pantalla…"
          multiline
          value={details}
          onChangeText={setDetails}
        />
        <Button
          title="Enviar reporte"
          variant="dark"
          loading={report.isPending}
          onPress={() => {
            const body = details.trim();
            if (body.length < 10) {
              Alert.alert('Más detalle', 'Escribe al menos 10 caracteres para ayudarnos a revisar.');
              return;
            }
            report.mutate({
              targetType: 'SUPPORT',
              targetId: userId ?? 'app',
              reason: 'OTHER',
              details: body,
            });
          }}
        />
      </View>
    </ScrollView>
  );
}

export function ThemeDetail() {
  return (
    <ScrollView contentContainerStyle={{ paddingBottom: spacing['2xl'] }}>
      <SettingsGroup>
        <View style={{ padding: spacing.lg }}>
          <ThemeSelector />
        </View>
      </SettingsGroup>
    </ScrollView>
  );
}

export function LanguageDetail() {
  const { colors } = useTheme();
  const styles = useMemo(() => createLangStyles(colors), [colors]);

  return (
    <ScrollView contentContainerStyle={styles.scroll}>
      <SettingsGroup>
        <View style={styles.chips}>
          <Chip label="Español" selected onPress={() => undefined} />
        </View>
      </SettingsGroup>
      <Text style={styles.note}>Creaap está disponible en español. Más idiomas próximamente.</Text>
    </ScrollView>
  );
}

export function EmptyListDetail({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}>
      <SettingsEmptyState title={title} description={description} />
    </ScrollView>
  );
}

function createDocStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { padding: spacing.xl, paddingBottom: spacing['2xl'] },
    body: { ...typography.body, color: colors.text.secondary, lineHeight: 24 },
  });
}

function createFaqStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { padding: spacing.xl, gap: spacing.lg, paddingBottom: spacing['2xl'] },
    item: { gap: spacing.xs },
    question: { ...typography.body, fontFamily: fonts.medium, color: colors.text.primary },
    answer: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
  });
}

function createReportStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: spacing['2xl'] },
    intro: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: spacing.xl,
      marginBottom: spacing.md,
    },
    form: { paddingHorizontal: spacing.xl, gap: spacing.md },
  });
}

function createLangStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: spacing['2xl'] },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm, padding: spacing.lg },
    note: { ...typography.caption, color: colors.text.muted, paddingHorizontal: spacing.xl },
  });
}
