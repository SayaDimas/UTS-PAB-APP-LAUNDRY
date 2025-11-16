import React, { useState } from 'react';
import { 
  Box, 
  Text, 
  VStack, 
  HStack, 
  ScrollView, 
  Avatar,
  AvatarFallbackText,
  AvatarImage,
  Button,
  ButtonText,
  Divider,
  Pressable,
  Badge,
  BadgeText,
  Input,
  InputField,
  FormControl,
  FormControlLabel,
  FormControlLabelText
} from '@gluestack-ui/themed';
import { router } from 'expo-router';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Import gambar
import hackerAvatar from '../assets/images/avatar/hacker.png';

export default function Profile() {
  const [user, setUser] = useState({
    name: 'Dimas Rifki',
    email: 'john.doe@example.com',
    phone: '+62 812-3456-7890',
    joinDate: '15 Januari 2024',
    membership: 'Premium',
    avatar: hackerAvatar
  });

  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone
  });

  const stats = {
    totalOrders: 12,
    completedOrders: 8,
    pendingOrders: 1,
    totalSpent: 450000,
    favoriteService: 'Cuci Express'
  };

  const settings = [
    {
      id: 1,
      icon: '🔔',
      title: 'Notifikasi',
      subtitle: 'Kelola notifikasi pesanan',
      type: 'toggle'
    },
    {
      id: 2,
      icon: '📍',
      title: 'Alamat Saya',
      subtitle: 'Kelamat alamat pengantaran',
      type: 'navigation'
    },
    {
      id: 3,
      icon: '💳',
      title: 'Metode Pembayaran',
      subtitle: 'Kartu kredit, e-wallet',
      type: 'navigation'
    },
    {
      id: 4,
      icon: '❓',
      title: 'Bantuan & Dukungan',
      subtitle: 'Pusat bantuan dan FAQ',
      type: 'navigation'
    },
    {
      id: 5,
      icon: '📝',
      title: 'Syarat & Ketentuan',
      subtitle: 'Kebijakan privasi dan ketentuan',
      type: 'navigation'
    }
  ];

  const handleEdit = () => {
    if (isEditing) {
      // Save changes
      setUser({
        ...user,
        ...editForm
      });
    }
    setIsEditing(!isEditing);
  };

  const handleCancelEdit = () => {
    setEditForm({
      name: user.name,
      email: user.email,
      phone: user.phone
    });
    setIsEditing(false);
  };

  const handleLogout = () => {
    router.replace('/');
  };

  const SettingItem = ({ item }) => (
    <Pressable
      onPress={() => {
        if (item.type === 'navigation') {
          alert(`Navigasi ke: ${item.title}`);
        }
      }}
    >
      {({ pressed }) => (
        <Box
          bg="$white"
          padding="$4"
          borderBottomWidth={1}
          borderBottomColor="$coolGray200"
          opacity={pressed ? 0.8 : 1}
        >
          <HStack alignItems="center" space="md">
            <Text fontSize="$xl">{item.icon}</Text>
            <VStack flex={1}>
              <Text fontSize="$md" fontWeight="$medium">
                {item.title}
              </Text>
              <Text fontSize="$sm" color="$coolGray600">
                {item.subtitle}
              </Text>
            </VStack>
            <Text fontSize="$lg" color="$coolGray400">›</Text>
          </HStack>
        </Box>
      )}
    </Pressable>
  );

  return (
    <Box flex={1} bg="$white">
      <Header 
        user={user}
        logoType="icon"
      />
      
      <ScrollView flex={1} bg="$coolGray50">
        <VStack space="lg" padding="$5">
          {/* Profile Header */}
          <Box
            bg="$white"
            borderRadius="$lg"
            padding="$6"
            alignItems="center"
            shadowColor="$coolGray800"
            shadowOffset={{ width: 0, height: 1 }}
            shadowOpacity={0.1}
            shadowRadius={3}
          >
            <VStack alignItems="center" space="md">
              <Avatar size="xl" bg="$blue600">
                <AvatarFallbackText>{user.name}</AvatarFallbackText>
                <AvatarImage 
                  source={user.avatar} 
                  alt={user.name}
                />
              </Avatar>
              
              {!isEditing ? (
                <VStack alignItems="center" space="xs">
                  <Text fontSize="$2xl" fontWeight="$bold" textAlign="center">
                    {user.name}
                  </Text>
                  <Badge bg="$blue500" borderRadius="$full">
                    <BadgeText>{user.membership}</BadgeText>
                  </Badge>
                  <Text fontSize="$sm" color="$coolGray600">
                    Bergabung {user.joinDate}
                  </Text>
                </VStack>
              ) : (
                <VStack space="sm" width="$full">
                  <FormControl>
                    <FormControlLabel>
                      <FormControlLabelText>Nama</FormControlLabelText>
                    </FormControlLabel>
                    <Input>
                      <InputField
                        value={editForm.name}
                        onChangeText={(text) => setEditForm({...editForm, name: text})}
                        placeholder="Masukkan nama"
                      />
                    </Input>
                  </FormControl>
                  
                  <FormControl>
                    <FormControlLabel>
                      <FormControlLabelText>Email</FormControlLabelText>
                    </FormControlLabel>
                    <Input>
                      <InputField
                        value={editForm.email}
                        onChangeText={(text) => setEditForm({...editForm, email: text})}
                        placeholder="Masukkan email"
                        keyboardType="email-address"
                      />
                    </Input>
                  </FormControl>
                  
                  <FormControl>
                    <FormControlLabel>
                      <FormControlLabelText>Telepon</FormControlLabelText>
                    </FormControlLabel>
                    <Input>
                      <InputField
                        value={editForm.phone}
                        onChangeText={(text) => setEditForm({...editForm, phone: text})}
                        placeholder="Masukkan nomor telepon"
                        keyboardType="phone-pad"
                      />
                    </Input>
                  </FormControl>
                </VStack>
              )}
              
              <HStack space="sm" marginTop="$2">
                {isEditing ? (
                  <>
                    <Button
                      variant="outline"
                      size="sm"
                      onPress={handleCancelEdit}
                    >
                      <ButtonText>Batal</ButtonText>
                    </Button>
                    <Button
                      size="sm"
                      bg="$blue600"
                      onPress={handleEdit}
                    >
                      <ButtonText>Simpan</ButtonText>
                    </Button>
                  </>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onPress={handleEdit}
                  >
                    <ButtonText>Edit Profil</ButtonText>
                  </Button>
                )}
              </HStack>
            </VStack>
          </Box>

          {/* Stats Section */}
          <Box
            bg="$white"
            borderRadius="$lg"
            padding="$4"
            shadowColor="$coolGray800"
            shadowOffset={{ width: 0, height: 1 }}
            shadowOpacity={0.1}
            shadowRadius={3}
          >
            <Text fontSize="$lg" fontWeight="$bold" marginBottom="$3">
              Statistik Laundry
            </Text>
            
            <HStack justifyContent="space-between" flexWrap="wrap">
              <VStack alignItems="center" width="50%" marginBottom="$4">
                <Text fontSize="$2xl" fontWeight="$bold" color="$blue600">
                  {stats.totalOrders}
                </Text>
                <Text fontSize="$sm" color="$coolGray600" textAlign="center">
                  Total Pesanan
                </Text>
              </VStack>
              
              <VStack alignItems="center" width="50%" marginBottom="$4">
                <Text fontSize="$2xl" fontWeight="$bold" color="$success500">
                  {stats.completedOrders}
                </Text>
                <Text fontSize="$sm" color="$coolGray600" textAlign="center">
                  Selesai
                </Text>
              </VStack>
              
              <VStack alignItems="center" width="50%">
                <Text fontSize="$2xl" fontWeight="$bold" color="$warning500">
                  {stats.pendingOrders}
                </Text>
                <Text fontSize="$sm" color="$coolGray600" textAlign="center">
                  Dalam Proses
                </Text>
              </VStack>
              
              <VStack alignItems="center" width="50%">
                <Text fontSize="$2xl" fontWeight="$bold" color="$green600">
                  Rp {stats.totalSpent.toLocaleString()}
                </Text>
                <Text fontSize="$sm" color="$coolGray600" textAlign="center">
                  Total Pengeluaran
                </Text>
              </VStack>
            </HStack>
            
            <Divider marginVertical="$3" />
            
            <HStack alignItems="center" space="sm">
              <Text fontSize="$sm" color="$coolGray600">
                Layanan favorit:
              </Text>
              <Text fontSize="$sm" fontWeight="$bold" color="$blue600">
                {stats.favoriteService}
              </Text>
            </HStack>
          </Box>

          {/* Settings Section */}
          <Box
            bg="$white"
            borderRadius="$lg"
            shadowColor="$coolGray800"
            shadowOffset={{ width: 0, height: 1 }}
            shadowOpacity={0.1}
            shadowRadius={3}
          >
            <Text fontSize="$lg" fontWeight="$bold" padding="$4" paddingBottom="$2">
              Pengaturan
            </Text>
            
            <VStack>
              {settings.map((item, index) => (
                <SettingItem key={item.id} item={item} />
              ))}
            </VStack>
          </Box>

          {/* Logout Button */}
          <Button
            variant="outline"
            borderColor="$error500"
            onPress={handleLogout}
            marginTop="$2"
          >
            <ButtonText color="$error500">Keluar</ButtonText>
          </Button>
        </VStack>
      </ScrollView>

      <Footer />
    </Box>
  );
}