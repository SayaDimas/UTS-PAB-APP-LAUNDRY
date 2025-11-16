import React from 'react';
import {
  Box,
  HStack,
  VStack,
  Text,
  Avatar,
  AvatarFallbackText,
  Image,
} from '@gluestack-ui/themed';
import HeaderButton from './HeaderButton';

const HeaderWithLogo = ({ 
  user = { name: 'User' }, 
  onLogout,
  logoType = "icon" 
}) => {
  const renderLogo = () => {
    switch (logoType) {
      case "icon":
        return (
          <Box
            justifyContent="center"
            alignItems="center"
          >
            <Image
              source={require('../assets/images/logo.png')}
              alt="Laundry App Logo"
              width={40}  
              height={40}
              borderRadius="$md"
            />
          </Box>
        );
      case "text":
        return (
          <VStack>
            <Text color="$white" fontSize="$lg" fontWeight="$bold">
              LaundryApp
            </Text>
            <Text color="$blue200" fontSize="$xs">
              Fresh & Clean
            </Text>
          </VStack>
        );
      case "both":
      default:
        return (
          <HStack alignItems="center" space="sm">
            <Box
              justifyContent="center"
              alignItems="center"
            >
              <Image
                source={require('../assets/images/logo.png')}
                alt="Laundry App Logo"
                width={32}  // Lebih kecil untuk mode "both"
                height={32}
                borderRadius="$md"
              />
            </Box>
            <VStack>
              <Text color="$white" fontSize="$lg" fontWeight="$bold">
                LaundryApp
              </Text>
              <Text color="$blue200" fontSize="$xs">
                Fresh & Clean
              </Text>
            </VStack>
          </HStack>
        );
    }
  };

  return (
    <Box bg="$blue600" padding="$5" paddingTop="$16">
      <HStack justifyContent="space-between" alignItems="center">
        <HStack alignItems="center" space="md">
          {renderLogo()}
          <VStack>
            <Text color="$white" fontSize="$sm">
              Selamat Datang,
            </Text>
            <Text color="$white" fontSize="$xl" fontWeight="$bold">
              {user.name}
            </Text>
          </VStack>
        </HStack>
        
        <HStack space="sm" alignItems="center">
          <HeaderButton
            title="Logout"
            variant="outline"
            color="$white"
            onPress={onLogout}
          />
        </HStack>
      </HStack>
    </Box>
  );
};

export default HeaderWithLogo;