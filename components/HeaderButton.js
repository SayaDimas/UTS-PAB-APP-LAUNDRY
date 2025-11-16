import React from 'react';
import { Button, ButtonText } from '@gluestack-ui/themed';
import { router } from 'expo-router';

const HeaderButton = ({ 
  title, 
  onPress, 
  variant = 'solid', 
  size = 'md',
  color = '$blue600'
}) => {
  return (
    <Button
      variant={variant}
      size={size}
      bg={variant === 'solid' ? color : undefined}
      borderColor={color}
      onPress={onPress}
    >
      <ButtonText color={variant === 'solid' ? '$white' : color}>
        {title}
      </ButtonText>
    </Button>
  );
};

export default HeaderButton;