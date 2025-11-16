import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Text, 
  VStack, 
  HStack, 
  ScrollView, 
  Badge, 
  BadgeText,
  Divider,
  Pressable
} from '@gluestack-ui/themed';
import Header from '../components/Header';
import Footer from '../components/Footer';


const historyData = {
  history: [
    {
      id: "ORD-001",
      serviceName: "Cuci Express",
      price: 25000,
      quantity: 3,
      totalPrice: 75000,
      status: "completed",
      orderDate: "2024-01-15T10:30:00Z",
      completionDate: "2024-01-15T16:45:00Z",
      pickupType: "delivery",
      address: "Jl. Merdeka No. 123, Jakarta",
      items: [
        { name: "Kaos", quantity: 2 },
        { name: "Celana", quantity: 1 }
      ]
    },
    {
      id: "ORD-002",
      serviceName: "Dry Cleaning",
      price: 35000,
      quantity: 2,
      totalPrice: 70000,
      status: "in_progress",
      orderDate: "2024-01-14T14:20:00Z",
      estimatedCompletion: "2024-01-17T18:00:00Z",
      pickupType: "pickup",
      address: "Jl. Sudirman No. 456, Jakarta",
      items: [
        { name: "Jaket Kulit", quantity: 1 },
        { name: "Gaun Pesta", quantity: 1 }
      ]
    },
    {
      id: "ORD-003",
      serviceName: "Cuci Reguler",
      price: 15000,
      quantity: 5,
      totalPrice: 75000,
      status: "pending",
      orderDate: "2024-01-14T09:15:00Z",
      pickupType: "delivery",
      address: "Jl. Thamrin No. 789, Jakarta",
      items: [
        { name: "Kaos", quantity: 3 },
        { name: "Celana", quantity: 2 }
      ]
    },
    {
      id: "ORD-004",
      serviceName: "Setrika Saja",
      price: 10000,
      quantity: 4,
      totalPrice: 40000,
      status: "completed",
      orderDate: "2024-01-13T16:45:00Z",
      completionDate: "2024-01-14T11:30:00Z",
      pickupType: "pickup",
      address: "Jl. Gatot Subroto No. 321, Jakarta",
      items: [
        { name: "Kemeja", quantity: 2 },
        { name: "Celana Formal", quantity: 2 }
      ]
    },
    {
      id: "ORD-005",
      serviceName: "Cuci Karpet",
      price: 50000,
      quantity: 1,
      totalPrice: 50000,
      status: "cancelled",
      orderDate: "2024-01-12T11:00:00Z",
      cancellationDate: "2024-01-12T14:30:00Z",
      pickupType: "delivery",
      address: "Jl. Asia Afrika No. 654, Jakarta",
      cancellationReason: "Pelanggan membatalkan pesanan",
      items: [
        { name: "Karpet Bulu", quantity: 1 }
      ]
    }
  ],
  summary: {
    totalOrders: 5,
    completedOrders: 2,
    pendingOrders: 1,
    inProgressOrders: 1,
    cancelledOrders: 1,
    totalSpent: 310000
  }
};

export default function MyLaundry() {
  const [history, setHistory] = useState([]);
  const [summary, setSummary] = useState({});
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState('all');

  useEffect(() => {
    // Simulate loading data
    const timer = setTimeout(() => {
      setHistory(historyData.history);
      setSummary(historyData.summary);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return '$success500';
      case 'in_progress': return '$warning500';
      case 'pending': return '$info500';
      case 'cancelled': return '$error500';
      default: return '$coolGray500';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'completed': return 'Selesai';
      case 'in_progress': return 'Diproses';
      case 'pending': return 'Menunggu';
      case 'cancelled': return 'Dibatalkan';
      default: return status;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  };

  const filteredHistory = activeFilter === 'all' 
    ? history 
    : history.filter(order => order.status === activeFilter);

  const FilterButton = ({ filter, label, isActive }) => (
    <Pressable
      onPress={() => setActiveFilter(filter)}
      bg={isActive ? "$blue500" : "$white"}
      paddingHorizontal="$4"
      paddingVertical="$2"
      borderRadius="$full"
      borderWidth={1}
      borderColor={isActive ? "$blue500" : "$coolGray300"}
    >
      <Text color={isActive ? "$white" : "$coolGray600"} fontSize="$sm" fontWeight="$medium">
        {label}
      </Text>
    </Pressable>
  );

  const HistoryCard = ({ order }) => (
    <Pressable>
      {({ pressed }) => (
        <Box
          bg="$white"
          borderWidth={1}
          borderColor="$coolGray200"
          borderRadius="$lg"
          padding="$4"
          opacity={pressed ? 0.9 : 1}
          shadowColor="$coolGray800"
          shadowOffset={{ width: 0, height: 1 }}
          shadowOpacity={0.1}
          shadowRadius={3}
          marginBottom="$2"
        >
          <VStack space="xs">
            <HStack justifyContent="space-between" alignItems="flex-start">
              <VStack flex={1} space="xs">
                <Text fontSize="$lg" fontWeight="$bold" color="$textDark900">
                  {order.serviceName}
                </Text>
                <Text fontSize="$sm" color="$coolGray600">
                  {formatDate(order.orderDate)} • {order.pickupType === 'delivery' ? 'Delivery' : 'Pickup'}
                </Text>
              </VStack>
              
              <Badge bg={getStatusColor(order.status)}>
                <BadgeText>{getStatusText(order.status)}</BadgeText>
              </Badge>
            </HStack>
            
            <HStack justifyContent="space-between" alignItems="center">
              <VStack>
                <Text fontSize="$sm" color="$coolGray600">
                  {order.quantity} item
                </Text>
                {order.address && (
                  <Text fontSize="$xs" color="$coolGray500" numberOfLines={1}>
                    {order.address}
                  </Text>
                )}
              </VStack>
              
              <Text fontSize="$lg" fontWeight="$bold" color="$blue600">
                Rp {order.totalPrice.toLocaleString()}
              </Text>
            </HStack>

            {/* Items List */}
            {order.items && (
              <HStack flexWrap="wrap" marginTop="$1">
                {order.items.map((item, index) => (
                  <Text key={index} fontSize="$xs" color="$coolGray500" marginRight="$2">
                    {item.quantity}x {item.name}
                  </Text>
                ))}
              </HStack>
            )}
          </VStack>
        </Box>
      )}
    </Pressable>
  );

  if (loading) {
    return (
      <Box flex={1} bg="$white">
        <Header 
          user={{ name: 'Dimas Rifki' }}
          logoType="icon"
        />
        <Box flex={1} justifyContent="center" alignItems="center">
          <Text>Memuat data history...</Text>
        </Box>
        <Footer />
      </Box>
    );
  }

  return (
    <Box flex={1} bg="$white">
      <Header 
        user={{ name: 'Dimas Rifki' }}
        logoType="icon"
      />
      
      <ScrollView flex={1} bg="$coolGray50">
        <VStack space="lg" padding="$5">
          {/* Header Section */}
          <Box>
            <Text fontSize="$2xl" fontWeight="$bold" color="$textDark900">
              Riwayat Laundry
            </Text>
            <Text fontSize="$sm" color="$textDark600">
              Lihat semua pesanan laundry Anda
            </Text>
          </Box>

          {/* Summary Stats */}
          <Box
            bg="$white"
            borderRadius="$lg"
            padding="$4"
            shadowColor="$coolGray800"
            shadowOffset={{ width: 0, height: 1 }}
            shadowOpacity={0.1}
            shadowRadius={3}
          >
            <HStack justifyContent="space-between" alignItems="center" marginBottom="$3">
              <Text fontSize="$lg" fontWeight="$bold">Ringkasan</Text>
              <Text fontSize="$sm" color="$coolGray600">Total: {summary.totalOrders} pesanan</Text>
            </HStack>
            
            <HStack justifyContent="space-around">
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$success500">
                  {summary.completedOrders}
                </Text>
                <Text fontSize="$xs" color="$coolGray600">Selesai</Text>
              </VStack>
              
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$warning500">
                  {summary.inProgressOrders}
                </Text>
                <Text fontSize="$xs" color="$coolGray600">Diproses</Text>
              </VStack>
              
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$info500">
                  {summary.pendingOrders}
                </Text>
                <Text fontSize="$xs" color="$coolGray600">Menunggu</Text>
              </VStack>
              
              <VStack alignItems="center">
                <Text fontSize="$xl" fontWeight="$bold" color="$error500">
                  {summary.cancelledOrders}
                </Text>
                <Text fontSize="$xs" color="$coolGray600">Dibatalkan</Text>
              </VStack>
            </HStack>
            
            <Divider marginTop="$3" marginBottom="$3" />
            
            <HStack justifyContent="space-between" alignItems="center">
              <Text fontSize="$sm" color="$coolGray600">Total Pengeluaran</Text>
              <Text fontSize="$lg" fontWeight="$bold" color="$blue600">
                Rp {summary.totalSpent?.toLocaleString()}
              </Text>
            </HStack>
          </Box>

          {/* Filter Tabs */}
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <HStack space="sm" paddingVertical="$2">
              <FilterButton 
                filter="all" 
                label="Semua" 
                isActive={activeFilter === 'all'} 
              />
              <FilterButton 
                filter="completed" 
                label="Selesai" 
                isActive={activeFilter === 'completed'} 
              />
              <FilterButton 
                filter="in_progress" 
                label="Diproses" 
                isActive={activeFilter === 'in_progress'} 
              />
              <FilterButton 
                filter="pending" 
                label="Menunggu" 
                isActive={activeFilter === 'pending'} 
              />
              <FilterButton 
                filter="cancelled" 
                label="Dibatalkan" 
                isActive={activeFilter === 'cancelled'} 
              />
            </HStack>
          </ScrollView>

          {/* History List */}
          <VStack space="sm">
            <HStack justifyContent="space-between" alignItems="center">
              <Text fontSize="$lg" fontWeight="$bold" color="$textDark900">
                Daftar Pesanan
              </Text>
              <Text fontSize="$sm" color="$coolGray600">
                {filteredHistory.length} pesanan
              </Text>
            </HStack>
            
            {filteredHistory.length === 0 ? (
              <Box
                bg="$white"
                borderRadius="$lg"
                padding="$8"
                alignItems="center"
              >
                <Text color="$coolGray500" textAlign="center">
                  Tidak ada pesanan dengan status ini
                </Text>
              </Box>
            ) : (
              <VStack space="sm">
                {filteredHistory
                  .sort((a, b) => new Date(b.orderDate) - new Date(a.orderDate))
                  .map((order) => (
                    <HistoryCard key={order.id} order={order} />
                  ))
                }
              </VStack>
            )}
          </VStack>
        </VStack>
      </ScrollView>

      <Footer />
    </Box>
  );
}