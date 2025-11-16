import React from 'react';
import { HStack, Box, Text, VStack, Pressable } from '@gluestack-ui/themed';
import { router, usePathname } from 'expo-router';

const FooterStyled = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      id: 1,
      name: 'Home',
      icon: '🏠',
      activeIcon: '🏠',
      route: '/home',
    },
    {
      id: 2,
      name: 'My Laundry',
      icon: '🧺',
      activeIcon: '🧺',
      route: '/my-laundry',
    },
    {
      id: 3,
      name: 'Profile',
      icon: '👤',
      activeIcon: '👤',
      route: '/profile',
    },
  ];

  const handleNavigation = (route) => {
    router.push(route);
  };

  const isActive = (route) => {
    return pathname === route;
  };

  return (
    <Box 
      bg="$white" 
      borderTopWidth={1} 
      borderTopColor="$coolGray300"
      paddingVertical="$4"
      safeAreaBottom
      shadowColor="$coolGray800"
      shadowOffset={{ width: 0, height: -2 }}
      shadowOpacity={0.1}
      shadowRadius={3}
      elevation={5}
    >
      <HStack justifyContent="space-around" alignItems="center">
        {menuItems.map((item) => {
          const active = isActive(item.route);
          return (
            <Pressable
              key={item.id}
              onPress={() => handleNavigation(item.route)}
              flex={1}
              alignItems="center"
            >
              {({ pressed }) => (
                <VStack 
                  alignItems="center" 
                  space="xs"
                  opacity={active ? 1 : 0.7}
                  transform={[{ scale: pressed ? 0.9 : 1 }]}
                >
                  <Box
                    bg={active ? "$blue50" : "transparent"}
                    padding="$2"
                    borderRadius="$lg"
                    borderWidth={active ? 2 : 0}
                    borderColor="$blue200"
                  >
                    <Text fontSize="$xl" opacity={active ? 1 : 0.8}>
                      {active ? item.activeIcon : item.icon}
                    </Text>
                  </Box>
                  <Text 
                    fontSize="$xs" 
                    fontWeight={active ? "$bold" : "$normal"}
                    color={active ? "$blue600" : "$coolGray600"}
                  >
                    {item.name}
                  </Text>
                </VStack>
              )}
            </Pressable>
          );
        })}
      </HStack>
    </Box>
  );
};

export default FooterStyled;