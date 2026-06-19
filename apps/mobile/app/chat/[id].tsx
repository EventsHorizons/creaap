import { useMemo, useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen, ScreenHeader } from '@/components/ui/ScreenHeader';
import { LoadingSkeleton } from '@/components/ui/LoadingSkeleton';
import { SendButton } from '@/components/ui/SendButton';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { useMessages, useMarkConversationRead } from '@/hooks/useConnect';
import { useAuthStore } from '@/stores/authStore';
import { joinConversation, sendSocketMessage, subscribeToNewMessages } from '@/services/socket';
import type { Message } from '@creaap/types';
import { useTheme } from '@/theme/ThemeContext';
import { spacing, typography, radius, fonts } from '@/theme';
import type { ColorPalette } from '@/theme/palettes';

function ChatContent() {
  const { id, title } = useLocalSearchParams<{ id: string; title?: string }>();
  const { colors } = useTheme();
  const styles = useMemo(() => createStyles(colors), [colors]);
  const user = useAuthStore((s) => s.user);
  const [socketReady, setSocketReady] = useState(false);
  const { data: initialMessages, isLoading, refetch } = useMessages(id ?? '', !socketReady);
  const markRead = useMarkConversationRead();
  const [messages, setMessages] = useState<Message[]>([]);
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (initialMessages) setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    if (!id) return;
    markRead.mutate(id);
  }, [id]);

  useEffect(() => {
    if (!id) return;
    let unsub: (() => void) | undefined;

    (async () => {
      try {
        await joinConversation(id);
        setSocketReady(true);
        unsub = await subscribeToNewMessages((msg) => {
          if (msg.conversationId === id) {
            setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
          }
        });
      } catch {
        setSocketReady(false);
      }
    })();

    return () => {
      setSocketReady(false);
      unsub?.();
    };
  }, [id]);

  const send = useCallback(async () => {
    if (!text.trim() || !id) return;
    const draft = text.trim();
    setSending(true);
    try {
      const msg = await sendSocketMessage(id, draft);
      setMessages((prev) => (prev.some((m) => m.id === msg.id) ? prev : [...prev, msg]));
      setText('');
      refetch();
    } catch {
      Alert.alert('Error', 'No se pudo enviar el mensaje');
    } finally {
      setSending(false);
    }
  }, [text, id, refetch]);

  return (
    <Screen edges={['top', 'bottom']}>
      <ScreenHeader
        title={typeof title === 'string' && title.trim() ? title : 'Chat'}
        showBack
        backFallback="/(tabs)/connect"
      />

      {isLoading ? (
        <LoadingSkeleton variant="list" />
      ) : messages.length === 0 ? (
        <View style={styles.emptyChat}>
          <Text style={styles.emptyChatTitle}>Sin mensajes aún</Text>
          <Text style={styles.emptyChatBody}>Escribe el primer mensaje para iniciar la conversación.</Text>
        </View>
      ) : (
        <FlatList
          data={messages}
          keyExtractor={(m) => m.id}
          contentContainerStyle={styles.messages}
          renderItem={({ item }) => {
            const isMine = item.senderId === user?.id;
            return (
              <View style={[styles.bubble, isMine ? styles.bubbleMine : styles.bubbleTheirs]}>
                <Text style={[styles.bubbleText, isMine && styles.bubbleTextMine]}>{item.body}</Text>
              </View>
            );
          }}
        />
      )}

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.inputRow}>
          <TextInput
            style={styles.input}
            value={text}
            onChangeText={setText}
            placeholder="Escribe un mensaje..."
            placeholderTextColor={colors.text.tertiary}
            multiline
          />
          <SendButton onPress={send} disabled={sending || !text.trim()} />
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

export default function ChatScreen() {
  return (
    <RequireAuth>
      <ChatContent />
    </RequireAuth>
  );
}

function createStyles(colors: ColorPalette) {
  return StyleSheet.create({
    messages: { padding: spacing.xl, gap: spacing.sm, flexGrow: 1 },
    emptyChat: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: spacing.xl,
      gap: spacing.sm,
    },
    emptyChatTitle: { ...typography.h3, color: colors.text.primary },
    emptyChatBody: { ...typography.body, color: colors.text.secondary, textAlign: 'center' },
    bubble: {
      maxWidth: '80%',
      paddingHorizontal: spacing.lg,
      paddingVertical: spacing.md,
      borderRadius: radius.xl,
      marginBottom: spacing.sm,
    },
    bubbleMine: {
      alignSelf: 'flex-end',
      backgroundColor: colors.bg.inverse,
      borderBottomRightRadius: radius.sm,
    },
    bubbleTheirs: {
      alignSelf: 'flex-start',
      backgroundColor: colors.bg.elevated,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      borderBottomLeftRadius: radius.sm,
    },
    bubbleText: { ...typography.body, fontSize: 15, color: colors.text.primary },
    bubbleTextMine: { color: colors.text.inverse, fontFamily: fonts.regular },
    inputRow: {
      flexDirection: 'row',
      alignItems: 'flex-end',
      padding: spacing.lg,
      gap: spacing.sm,
      borderTopWidth: 1,
      borderTopColor: colors.border.subtle,
    },
    input: {
      flex: 1,
      ...typography.body,
      backgroundColor: colors.bg.elevated,
      borderRadius: radius.lg,
      paddingHorizontal: spacing.lg,
      paddingVertical: 12,
      maxHeight: 100,
      color: colors.text.primary,
      borderWidth: 1,
      borderColor: colors.border.subtle,
      fontFamily: fonts.regular,
    },
  });
}
