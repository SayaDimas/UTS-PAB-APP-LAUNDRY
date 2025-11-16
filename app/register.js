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

export default function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = () => {
    // Validasi sederhana
    if (name && email && password && confirmPassword) {
      if (password === confirmPassword) {
        // Simulasi registrasi berhasil
        router.replace('/login');
      } else {
        alert('Password dan konfirmasi password tidak cocok!');
      }
    } else {
      alert('Harap isi semua field!');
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
          Daftar Akun
        </Text>
        <Text fontSize="$sm" color="$textDark600" textAlign="center" marginTop="$2">
          Buat akun baru untuk memulai
        </Text>
      </Center>

      <VStack space="lg" marginTop="$10">
        <FormControl>
          <VStack space="xs">
            <Text fontSize="$sm" fontWeight="$medium" color="$textDark900">
              Nama Lengkap
            </Text>
            <Input>
              <InputField
                placeholder="Masukkan nama lengkap"
                value={name}
                onChangeText={setName}
              />
            </Input>
          </VStack>
        </FormControl>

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

        <FormControl>
          <VStack space="xs">
            <Text fontSize="$sm" fontWeight="$medium" color="$textDark900">
              Konfirmasi Password
            </Text>
            <Input>
              <InputField
                placeholder="Konfirmasi password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
              />
            </Input>
          </VStack>
        </FormControl>

        <Button
          size="lg"
          bg="$green600"
          marginTop="$4"
          onPress={handleRegister}
        >
          <ButtonText>Daftar</ButtonText>
        </Button>

        <Center marginTop="$4">
          <Text fontSize="$sm" color="$textDark600">
            Sudah punya akun?{' '}
            <Text
              color="$blue600"
              fontWeight="$bold"
              onPress={() => router.push('/login')}
            >
              Login di sini
            </Text>
          </Text>
        </Center>
      </VStack>
    </Box>
  );
}