import { Box, Text, VStack } from "native-base";


export default function Home() {
  return (
  
      <Box flex={1} bg="axis.background" p={6} safeArea>
        <VStack space={4}>
          <Text fontSize="lg">
            Inter → iii lll WWW 12345
          </Text>

          <Text fontFamily="mono" fontSize="lg">
            JetBrains → iii lll WWW 12345
          </Text>

          <Text color="axis.success" fontSize="lg">
            Tudo lindo 🔥
          </Text>
        </VStack>
      </Box>
  );
}
