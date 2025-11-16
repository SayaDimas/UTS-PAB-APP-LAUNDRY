import React, { useState, useEffect } from 'react';
import { router } from 'expo-router';
import {
  Box,
  VStack,
  Text,
  ScrollView,
  Button,
  ButtonText
} from '@gluestack-ui/themed';
import Header from '../components/Header';
import LaundryCard from '../components/LaundryCard';
import Footer from '../components/Footer';

// Import data dari file JSON
import laundryData from '../data/laundry.json';

export default function Home() {
  const [user, setUser] = useState({ name: 'User' });
  const [services, setServices] = useState([]);
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data dari JSON
    loadLaundryData();
    setUser({ name: 'Dimas Rifki' });
  }, []);

  const loadLaundryData = () => {
    try {
      setServices(laundryData.laundryServices);
      setPromotions(laundryData.promotions || []);
      setLoading(false);
    } catch (error) {
      console.error('Error loading laundry data:', error);
      setLoading(false);
    }
  };

  const handleOrder = (serviceId) => {
    const selectedService = services.find(s => s.id === serviceId);
    if (selectedService) {
      alert(`Memesan layanan: ${selectedService.name}\nHarga: Rp ${selectedService.price.toLocaleString()}`);
      // Di sini bisa ditambahkan logika untuk menambah pesanan
    }
  };

  const handleLogout = () => {
    router.replace('/');
  };

  if (loading) {
    return (
      <Box flex={1} bg="$white" justifyContent="center" alignItems="center">
        <Text>Memuat data...</Text>
      </Box>
    );
  }

  return (
    <Box flex={1} bg="$white">
      {/* Header */}
      <Header 
        user={user}
        onLogout={handleLogout}
        logoType="icon"
      />

      {/* Content Area */}
      <Box flex={1}>
        <ScrollView flex={1} padding="$5">
          <VStack space="lg" flex={1}>
            <Box>
              <Text fontSize="$2xl" fontWeight="$bold" color="$textDark900">
                Layanan Laundry
              </Text>
              <Text fontSize="$sm" color="$textDark600">
                Pilih layanan laundry yang Anda butuhkan
              </Text>
            </Box>

            {/* Services List */}
            <VStack space="sm">
              {services.map((service) => (
                <LaundryCard
                  key={service.id}
                  service={service}
                  onOrder={handleOrder}
                />
              ))}
            </VStack>

            {/* Promo Section */}
            {promotions.length > 0 && (
              <VStack space="sm">
                {promotions.map((promo, index) => (
                  <Box
                    key={promo.id}
                    bg="$blue50"
                    padding="$4"
                    borderRadius="$lg"
                    borderLeftWidth={4}
                    borderLeftColor="$blue500"
                  >
                  <Text fontSize="$lg" fontWeight="$bold" color="$blue900">
                      {promo.title}
                    </Text>
                    <Text fontSize="$sm" color="$blue700">
                      {promo.description}
                    </Text>
                    {promo.validUntil && (
                      <Text fontSize="$xs" color="$blue600" marginTop="$1">
                        Berlaku hingga: {promo.validUntil}
                      </Text>
                    )}
                  </Box>
                ))}
              </VStack>
            )}

            {/* Spacer untuk memberi ruang footer */}
            <Box height="$5" />
          </VStack>
        </ScrollView>
      </Box>

      {/* Footer Navigation */}
      <Footer />
    </Box>
  );
}