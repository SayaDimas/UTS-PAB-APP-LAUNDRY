import React from 'react';
import { router } from 'expo-router';
import {
  Box,
  VStack,
  Text,
  Button,
  ButtonText,
  Image,
  Center
} from '@gluestack-ui/themed';

export default function Welcome() {
  return (
    <Box flex={1} bg="$white" padding="$5">
      <Center flex={1}>
        <Image
          source={require('../assets/images/logo.png')} // Path yang benar
          alt="Laundry App Logo"
          width={150}
          height={150}
          borderRadius="$full"
          marginBottom="$8"
        />
        
        <Text fontSize="$3xl" fontWeight="$bold" textAlign="center" color="$textDark900">
          Laundry Express
        </Text>
        
        <Text fontSize="$md" textAlign="center" color="$textDark600" marginTop="$2">
          Layanan laundry terpercaya dengan harga terjangkau
        </Text>

        <VStack space="md" width="$full" marginTop="$16">
          <Button
            size="lg"
            bg="$blue600"
            onPress={() => router.push('/login')}
          >
            <ButtonText>Login</ButtonText>
          </Button>

          <Button
            size="lg"
            variant="outline"
            borderColor="$blue600"
            onPress={() => router.push('/register')}
          >
            <ButtonText color="$blue600">Daftar</ButtonText>
          </Button>
        </VStack>

        {/* Info tambahan */}
        <VStack space="sm" marginTop="$8" alignItems="center">
          <Text fontSize="$sm" color="$textDark500" textAlign="center">
            ✓ Layanan Cepat
          </Text>
          <Text fontSize="$sm" color="$textDark500" textAlign="center">
            ✓ Harga Terjangkau
          </Text>
          <Text fontSize="$sm" color="$textDark500" textAlign="center">
            ✓ Hasil Berkualitas
          </Text>
        </VStack>
      </Center>
    </Box>
  );
}