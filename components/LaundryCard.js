import React from 'react';
import { Box, HStack, VStack, Text, Image, Button, ButtonText } from '@gluestack-ui/themed';

const getImage = (filename) => {
  switch (filename) {
    case 'wash-foto.png':
      return require('../assets/images/laundry-service/wash-foto.png');

    case 'dry-cleaning.png':
      return require('../assets/images/laundry-service/dry-cleaning.png');

    case 'iron.png':
      return require('../assets/images/laundry-service/iron.png');

    case 'power-washing.png':
      return require('../assets/images/laundry-service/power-washing.png');

    case 'poolish.png':
      return require('../assets/images/laundry-service/polish.png');

    default:
      return require('../assets/images/laundry-service/wash-foto.png'); // fallback
  }
};

const LaundryCard = ({ service, onOrder }) => {
  return (
    <Box
      bg="$white"
      borderWidth={1}
      borderColor="$coolGray200"
      borderRadius="$lg"
      padding="$4"
      shadowColor="$coolGray800"
      shadowOffset={{ width: 0, height: 1 }}
      shadowOpacity={0.1}
      shadowRadius={3}
    >
      <HStack space="md" alignItems="center">
        
        {/* Image */}
        <Box>
          <Image
            source={getImage(service.image)}
            alt={service.name}
            width={80}
            height={80}
            borderRadius="$md"
            resizeMode="cover"
          />
        </Box>

        {/* Content */}
        <VStack flex={1} space="xs">
          <Text fontSize="$lg" fontWeight="$bold" color="$textDark900">
            {service.name}
          </Text>

          <Text fontSize="$sm" color="$textDark600" numberOfLines={2}>
            {service.description}
          </Text>

          <HStack justifyContent="space-between" alignItems="center">
            <VStack>
              <Text fontSize="$lg" fontWeight="$bold" color="$blue600">
                Rp {service.price.toLocaleString()}
              </Text>
              <Text fontSize="$xs" color="$textDark500">
                {service.duration}
              </Text>
            </VStack>

            <Button size="sm" bg="$blue600" onPress={() => onOrder(service.id)}>
              <ButtonText>Pesan</ButtonText>
            </Button>
          </HStack>
        </VStack>

      </HStack>
    </Box>
  );
};

export default LaundryCard;
