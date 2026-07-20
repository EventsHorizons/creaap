import { useMemo, useState } from 'react';
import { ScrollView, Text, StyleSheet, Alert, View } from 'react-native';
import { LEGAL_DOCUMENTS, FAQ_ITEMS } from '@features/settings/presentation/components/settingsConfig';
import { SettingsGroup, SettingsEmptyState } from '@features/settings/presentation/components/SettingsList';
import { ThemeSelector } from '@design-system/components/ThemeSelector';
import { Chip } from '@design-system/components/Chip';
import { Input } from '@design-system/components/Input';
import { Button } from '@design-system/components/Button';
import { useSettingsPreferencesStore } from '@features/settings/infrastructure/state/settingsPreferencesStore';
import { useTheme } from '@design-system/theme/ThemeContext';
import { useReport } from '@features/trust/infrastructure/queries/useTrust';
import { useAuthStore } from '@features/authentication/infrastructure/state/authStore';
import { typography, fonts, layout } from '@design-system/theme';
import type { ColorPalette } from '@design-system/theme/palettes';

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
    <ScrollView contentContainerStyle={{ paddingBottom: layout.space['2xl'] }}>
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
          variant="primary"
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
    <ScrollView contentContainerStyle={{ paddingBottom: layout.space['2xl'] }}>
      <SettingsGroup>
        <View style={{ padding: layout.space.lg }}>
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
    scroll: { padding: layout.space.xl, paddingBottom: layout.space['2xl'] },
    body: { ...typography.body, color: colors.text.secondary, lineHeight: 24 },
  });
}

function createFaqStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { padding: layout.space.xl, gap: layout.space.lg, paddingBottom: layout.space['2xl'] },
    item: { gap: layout.space.xs },
    question: { ...typography.body, fontFamily: fonts.sansMedium, color: colors.text.primary },
    answer: { ...typography.body, color: colors.text.secondary, lineHeight: 22 },
  });
}

function createReportStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: layout.space['2xl'] },
    intro: {
      ...typography.body,
      color: colors.text.secondary,
      paddingHorizontal: layout.space.xl,
      marginBottom: layout.space.md,
    },
    form: { paddingHorizontal: layout.space.xl, gap: layout.space.md },
  });
}

function createLangStyles(colors: ColorPalette) {
  return StyleSheet.create({
    scroll: { paddingBottom: layout.space['2xl'] },
    chips: { flexDirection: 'row', flexWrap: 'wrap', gap: layout.space.sm, padding: layout.space.lg },
    note: { ...typography.caption, color: colors.text.muted, paddingHorizontal: layout.space.xl },
  });
}
