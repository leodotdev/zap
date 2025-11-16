import { StyleSheet, View, Pressable, Modal } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { Icon } from '@/components/ui/icon';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { useTheme } from '@/contexts/theme-context';

interface ThemeSelectorProps {
  visible: boolean;
  onClose: () => void;
}

type ThemeOption = {
  mode: 'system' | 'light' | 'dark';
  label: string;
  description: string;
};

const themeOptions: ThemeOption[] = [
  {
    mode: 'system',
    label: 'System',
    description: 'Follows device settings',
  },
  {
    mode: 'light',
    label: 'Light',
    description: 'Always use light theme',
  },
  {
    mode: 'dark',
    label: 'Dark',
    description: 'Always use dark theme',
  },
];

export function ThemeSelector({ visible, onClose }: ThemeSelectorProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'dark'];
  const { themeMode, setThemeMode } = useTheme();

  const handleSelectTheme = (mode: 'system' | 'light' | 'dark') => {
    setThemeMode(mode);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={styles.overlay} onPress={onClose}>
        <Pressable style={[styles.modal, { backgroundColor: colorScheme === 'dark' ? '#1c1c1e' : '#fff' }]}>
          <View style={styles.header}>
            <ThemedText type="title">Choose Theme</ThemedText>
            <Pressable onPress={onClose} style={styles.closeButton}>
              <Icon name="x" size={24} color={colors.icon} />
            </Pressable>
          </View>

          <View style={styles.options}>
            {themeOptions.map((option, index) => (
              <Pressable
                key={option.mode}
                style={[
                  styles.option,
                  index < themeOptions.length - 1 && {
                    borderBottomWidth: StyleSheet.hairlineWidth,
                    borderBottomColor: colors.border
                  },
                ]}
                onPress={() => handleSelectTheme(option.mode)}
              >
                <View style={styles.optionContent}>
                  <View style={styles.optionText}>
                    <ThemedText type="defaultSemiBold" style={styles.optionLabel}>
                      {option.label}
                    </ThemedText>
                    <ThemedText style={[styles.optionDescription, { color: colors.icon }]}>
                      {option.description}
                    </ThemedText>
                  </View>
                  {themeMode === option.mode && (
                    <Icon name="checkmark" size={24} color={colors.tint} />
                  )}
                </View>
              </Pressable>
            ))}
          </View>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  modal: {
    width: '100%',
    maxWidth: 400,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#e0e0e0',
  },
  closeButton: {
    padding: 4,
  },
  options: {
    padding: 8,
  },
  option: {
    paddingVertical: 4,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 12,
  },
  optionText: {
    flex: 1,
  },
  optionLabel: {
    fontSize: 17,
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    opacity: 0.7,
  },
});
