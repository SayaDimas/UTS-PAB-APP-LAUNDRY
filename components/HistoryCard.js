import React from 'react';
import { 
  Box, 
  HStack, 
  VStack, 
  Text, 
  Image, 
  Badge, 
  BadgeText,
  Pressable 
} from '@gluestack-ui/themed';
import { router } from 'expo-router';

const HistoryCard = ({ order }) => {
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

  const handleOrderPress = (orderId) => {
    // Navigate to order detail page
    router.push(`/order-detail/${orderId}`);
  };

  return (
    <Pressable onPress={() => handleOrderPress(order.id)}>
      {({ pressed }) => (
        <Box
          bg="$white"
          borderWidth={1}
          borderColor="$coolGray200"
          borderRadius="$lg"
          padding="$4"
          opacity={pressed ? 0.9 : 1}
          transform={[{ scale: pressed ? 0.98 : 1 }]}
          shadowColor="$coolGray800"
          shadowOffset={{ width: 0, height: 1 }}
          shadowOpacity={0.1}
          shadowRadius={3}
        >
          <HStack space="md" alignItems="center">
            {/* Service Image */}
            <Box>
              <Image
                source={order.serviceImage}
                alt={order.serviceName}
                width={60}
                height={60}
                borderRadius="$md"
                resizeMode="cover"
              />
            </Box>
            
            {/* Order Details */}
            <VStack flex={1} space="xs">
              <HStack justifyContent="space-between" alignItems="flex-start">
                <VStack flex={1} space="xs">
                  <Text fontSize="$lg" fontWeight="$bold" color="$textDark900">
                    {order.serviceName}
                  </Text>
                  <Text fontSize="$sm" color="$coolGray600">
                    {formatDate(order.orderDate)}
                  </Text>
                </VStack>
                
                <Badge bg={getStatusColor(order.status)}>
                  <BadgeText>{getStatusText(order.status)}</BadgeText>
                </Badge>
              </HStack>
              
              <HStack justifyContent="space-between" alignItems="center">
                <VStack>
                  <Text fontSize="$sm" color="$coolGray600">
                    {order.quantity} item • {order.pickupType === 'delivery' ? 'Delivery' : 'Pickup'}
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
          </HStack>
        </Box>
      )}
    </Pressable>
  );
};

export default HistoryCard;