import React, { useState } from 'react';
import { router } from 'expo-router';
import {
  Box,
  VStack,
  Input,
  InputField,
  Text,
  Button,
  ButtonText,
  FormControl,
  Image,
  Center
} from '@gluestack-ui/themed';
import HeaderButton from '../components/HeaderButton';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Validasi sederhana
    if (email && password) {
      // Simulasi login berhasil
      router.replace('/home');
    }
  };

  return (
    <Box flex={1} bg="$white" padding="$5">
      <Box marginTop="$16">
        <HeaderButton
          title="Kembali"
          variant="outline"
          onPress={() => router.back()}
        />
      </Box>

      <Center marginTop="$10">
        <Image
          source={{ uri: 'https://via.placeholder.com/100' }}
          alt="Laundry Logo"
          width={100}
          height={100}
          borderRadius="$full"
        />
        <Text fontSize="$2xl" fontWeight="$bold" marginTop="$4" color="$textDark900">
          Login Laundry
        </Text>
        <Text fontSize="$sm" color="$textDark600" textAlign="center" marginTop="$2">
          Masuk ke akun Anda untuk melanjutkan
        </Text>
      </Center>

      <VStack space="lg" marginTop="$10">
        <FormControl>
          <VStack space="xs">
            <Text fontSize="$sm" fontWeight="$medium" color="$textDark900">
              Email
            </Text>
            <Input>
              <InputField
                placeholder="Masukkan email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </Input>
          </VStack>
        </FormControl>

        <FormControl>
          <VStack space="xs">
            <Text fontSize="$sm" fontWeight="$medium" color="$textDark900">
              Password
            </Text>
            <Input>
              <InputField
                placeholder="Masukkan password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </Input>
          </VStack>
        </FormControl>

        <Button
          size="lg"
          bg="$blue600"
          marginTop="$4"
          onPress={handleLogin}
        >
          <ButtonText>Login</ButtonText>
        </Button>

        <Center marginTop="$4">
          <Text fontSize="$sm" color="$textDark600">
            Belum punya akun?{' '}
            <Text
              color="$blue600"
              fontWeight="$bold"
              onPress={() => router.push('/register')}
            >
              Daftar di sini
            </Text>
          </Text>
        </Center>
      </VStack>
    </Box>
  );
}