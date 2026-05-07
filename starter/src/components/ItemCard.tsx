import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Item } from '../types';
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../theme';

interface ItemCardProps {
  item: Item;
  onPress: (item: Item) => void;
}

/**
 * Tarjeta para mostrar el personal de seguridad.
 */
export function ItemCard({ item, onPress }: ItemCardProps): React.JSX.Element {
  
  // Función auxiliar para determinar el color del badge según el estado
  const getStatusColor = () => {
    switch (item.status) {
      case 'active': return COLORS.success;
      case 'emergency': return COLORS.error;
      case 'on-break': return COLORS.warning;
      default: return COLORS.textMuted;
    }
  };

  return (
    <Pressable
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
      onPress={() => onPress(item)}
      accessibilityRole="button"
      accessibilityLabel={`Guardia: ${item.name}`}
    >
      <View style={styles.headerRow}>
        <View style={styles.infoContainer}>
          {/* Nombre principal */}
          <Text style={styles.itemName}>{item.name}</Text>
          
          {/* Campos del dominio de seguridad */}
          <Text style={styles.fieldText}> {item.rank}</Text>
          <Text style={styles.fieldText}> {item.assignedTo}</Text>
          <Text style={styles.fieldText}> Canal: {item.radioChannel}</Text>
        </View>

        {/* Badge de estado dinámico */}
        <View style={[styles.badge, { borderColor: getStatusColor() }]}>
          <Text style={[styles.badgeText, { color: getStatusColor() }]}>
            {item.status.replace('-', ' ')}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.surface,
    borderRadius: RADIUS.md,
    padding: SPACING.base,
    marginHorizontal: SPACING.base,
    marginVertical: SPACING.xs,
    borderWidth: 1,
    borderColor: COLORS.border,
    // Sombra ligera para elevación
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  cardPressed: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.accent,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  infoContainer: {
    flex: 1,
  },
  itemName: {
    fontSize: TYPOGRAPHY.size.md,
    fontWeight: TYPOGRAPHY.weight.bold,
    color: COLORS.textPrimary,
    marginBottom: SPACING.xs,
  },
  fieldText: {
    fontSize: TYPOGRAPHY.size.sm,
    color: COLORS.textSecondary,
    marginBottom: 2,
  },
  badge: {
    paddingHorizontal: SPACING.sm,
    paddingVertical: 2,
    borderRadius: RADIUS.sm,
    borderWidth: 1,
    backgroundColor: 'transparent',
  },
  badgeText: {
    fontSize: TYPOGRAPHY.size.xs,
    fontWeight: TYPOGRAPHY.weight.bold,
    textTransform: 'uppercase',
  },
});