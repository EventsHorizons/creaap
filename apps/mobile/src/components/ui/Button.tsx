import React from 'react';

import { StyleProp, ViewStyle } from 'react-native';

import {

  PremiumButton,

  type PremiumButtonVariant,

} from './PremiumButton';



export type ButtonVariant = PremiumButtonVariant;



/** @deprecated Use primary | secondary | outline | ghost */

export type LegacyButtonVariant = ButtonVariant | 'dark';



export interface ButtonProps {

  title: string;

  onPress: () => void;

  variant?: LegacyButtonVariant;

  loading?: boolean;

  disabled?: boolean;

  style?: StyleProp<ViewStyle>;

  fullWidth?: boolean;

  size?: 'sm' | 'md' | 'lg';

  /** Cursor-style trailing arrow on secondary / outline CTAs */

  showArrow?: boolean;

}



function resolveVariant(variant: LegacyButtonVariant): PremiumButtonVariant {

  if (variant === 'dark') return 'primary';

  return variant;

}



/** Cursor-grade button — thin wrapper over PremiumButton */

export function Button({

  title,

  onPress,

  variant = 'primary',

  loading,

  disabled,

  style,

  fullWidth = true,

  size = 'md',

  showArrow,

}: ButtonProps) {

  const resolved = resolveVariant(variant);



  return (

    <PremiumButton

      title={title}

      onPress={onPress}

      variant={resolved}

      loading={loading}

      disabled={disabled}

      style={style}

      fullWidth={fullWidth}

      size={size}

      showArrow={showArrow}

    />

  );

}

