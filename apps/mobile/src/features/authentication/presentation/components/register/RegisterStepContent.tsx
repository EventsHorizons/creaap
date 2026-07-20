import React from 'react';
import { View, Text, Pressable, Image } from 'react-native';
import { Input } from '@design-system/components/Input';
import { ChipGrid } from '@design-system/components/Chip';
import { AccountTypePicker } from './AccountTypePicker';
import { SocialAuthButtons } from './SocialAuthButtons';
import { UsageGoalPicker } from './UsageGoalPicker';
import { FormatPicker } from './FormatPicker';
import { RegisterConfirmSummary } from './RegisterConfirmSummary';
import {
  ACCOUNT_TYPES,
  PRIMARY_DISCIPLINES,
  CREATIVE_STYLES,
  USAGE_PREFERENCES,
  CONTENT_FORMATS,
  type AccountTypeId,
} from './registerConstants';
import { toggleItem, buildContentPreview } from './registerFlowUtils';
import type { RegisterFlowStyles } from './registerFlowStyles';
import type { RegisterDraft } from '@features/authentication/infrastructure/state/registerDraftStorage';

export interface RegisterStepContentProps {
  step: number;
  styles: RegisterFlowStyles;
  draft: RegisterDraft;
  password: string;
  onPasswordChange: (value: string) => void;
  showOptionalDetails: boolean;
  onToggleOptionalDetails: () => void;
  onPickAvatar: () => void;
  onGoToStep: (step: number) => void;
  patch: (data: Partial<RegisterDraft>) => void;
}

export function RegisterStepContent({
  step,
  styles,
  draft,
  password,
  onPasswordChange,
  showOptionalDetails,
  onToggleOptionalDetails,
  onPickAvatar,
  onGoToStep,
  patch,
}: RegisterStepContentProps) {
  const accountTypeLabel = ACCOUNT_TYPES.find((t) => t.id === draft.accountType)?.title ?? '—';

  const goalLabels = draft.goals
    .map((id) => USAGE_PREFERENCES.find((g) => g.id === id)?.label)
    .filter(Boolean) as string[];

  const formatLabels = draft.formats
    .map((id) => CONTENT_FORMATS.find((f) => f.id === id)?.label)
    .filter(Boolean) as string[];

  switch (step) {
    case 0:
      return (
        <AccountTypePicker
          value={draft.accountType}
          onChange={(id: AccountTypeId) => patch({ accountType: id })}
        />
      );

    case 1:
      return (
        <>
          <Input
            label="Email"
            value={draft.email}
            onChangeText={(email) => patch({ email })}
            autoCapitalize="none"
            keyboardType="email-address"
            placeholder="tu@email.com"
          />
          <Input
            label="Contraseña"
            value={password}
            onChangeText={onPasswordChange}
            secureTextEntry
            placeholder="Mínimo 8 caracteres"
          />
          <SocialAuthButtons />
        </>
      );

    case 2:
      return (
        <>
          <Pressable
            style={styles.avatarWrap}
            onPress={onPickAvatar}
            accessibilityRole="button"
            accessibilityLabel="Elegir foto de perfil"
          >
            {draft.avatarUri ? (
              <Image source={{ uri: draft.avatarUri }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarIcon}>+</Text>
                <Text style={styles.avatarHint}>Añadir foto</Text>
              </View>
            )}
          </Pressable>
          <Text style={styles.optionalNote}>Opcional — puedes saltarlo</Text>

          <Input
            label="Nombre"
            value={draft.displayName}
            onChangeText={(displayName) => patch({ displayName })}
            placeholder="Cómo te llaman"
          />
          <Input
            label="Usuario"
            value={draft.username}
            onChangeText={(username) => patch({ username: username.toLowerCase() })}
            autoCapitalize="none"
            placeholder="tu_nombre"
          />

          <Text style={styles.sectionLabel}>Disciplina principal</Text>
          <ChipGrid
            items={PRIMARY_DISCIPLINES}
            selected={draft.primaryDiscipline ? [draft.primaryDiscipline] : []}
            onToggle={(d) => patch({ primaryDiscipline: draft.primaryDiscipline === d ? '' : d })}
            max={1}
          />

          <Pressable
            onPress={onToggleOptionalDetails}
            style={styles.optionalToggle}
            accessibilityRole="button"
          >
            <Text style={styles.optionalToggleText}>
              {showOptionalDetails ? 'Ocultar detalles opcionales' : 'Añadir ubicación y bio (opcional)'}
            </Text>
          </Pressable>

          {showOptionalDetails ? (
            <>
              <Input
                label="Ubicación"
                value={draft.location}
                onChangeText={(location) => patch({ location })}
                placeholder="Ciudad o país"
              />
              <Input
                label="Bio"
                value={draft.bio}
                onChangeText={(bio) => patch({ bio })}
                placeholder="Una línea sobre ti y tu trabajo"
                multiline
              />
            </>
          ) : null}
        </>
      );

    case 3:
      return (
        <>
          <Text style={styles.sectionLabel}>Disciplinas</Text>
          <Text style={styles.sectionHint}>Elige hasta 5 que te representen</Text>
          <ChipGrid
            items={PRIMARY_DISCIPLINES}
            selected={draft.disciplines}
            onToggle={(d) => patch({ disciplines: toggleItem(draft.disciplines, d, 5) })}
            max={5}
          />
          <Text style={[styles.sectionLabel, styles.sectionSpacedMd]}>Estilos creativos</Text>
          <Text style={styles.sectionHint}>Marca los que resuenen contigo</Text>
          <ChipGrid
            items={CREATIVE_STYLES}
            selected={draft.styles}
            onToggle={(s) => patch({ styles: toggleItem(draft.styles, s) })}
          />
        </>
      );

    case 4:
      return (
        <>
          <UsageGoalPicker selected={draft.goals} onChange={(goals) => patch({ goals })} />
          <Text style={[styles.sectionLabel, styles.sectionSpacedLg]}>Formatos</Text>
          <Text style={styles.sectionHint}>Qué tipo de contenido quieres ver y crear</Text>
          <FormatPicker selected={draft.formats} onChange={(formats) => patch({ formats })} />
        </>
      );

    case 5:
      return (
        <RegisterConfirmSummary
          avatarUri={draft.avatarUri}
          displayName={draft.displayName}
          username={draft.username}
          accountTypeLabel={accountTypeLabel}
          contentPreview={buildContentPreview(draft.accountType, draft.goals, draft.formats)}
          items={[
            {
              label: 'Disciplinas',
              value:
                [...new Set([draft.primaryDiscipline, ...draft.disciplines].filter(Boolean))].join(', ') ||
                '—',
              onEdit: () => onGoToStep(3),
            },
            { label: 'Estilos', value: draft.styles.join(', ') || '—', onEdit: () => onGoToStep(3) },
            {
              label: 'Objetivos y formatos',
              value: `${goalLabels.join(' · ') || '—'} · ${formatLabels.join(', ') || '—'}`,
              onEdit: () => onGoToStep(4),
            },
            ...(draft.bio ? [{ label: 'Bio', value: draft.bio, onEdit: () => onGoToStep(2) }] : []),
            ...(draft.location
              ? [{ label: 'Ubicación', value: draft.location, onEdit: () => onGoToStep(2) }]
              : []),
          ]}
        />
      );

    default:
      return null;
  }
}
