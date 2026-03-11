import { HStack, Link as ChakraLink, Text, Icon, Button, VStack, Image as ChakraImage } from "@chakra-ui/react";
import NextLink from "next/link";
import { LuCar } from "react-icons/lu";
import NextImage from "next/image";

export default function Home() {
  return (
    <>
      <HStack as="header" position="fixed" left={0} right={0} top={0} zIndex={50}  >
        <HStack as="nav" w="full" justify="space-between" px={6} py={4} >
          <ChakraLink alignItems="center" gap={2} asChild>
            <NextLink href="/">
              <Icon w={7} h={7}>
                <LuCar />
              </Icon >
              <Text fontSize="xl" fontWeight="bold"> Auto Shine</Text>
            </NextLink>
          </ChakraLink>

          <HStack alignItems="center" gap={6}>
            <ChakraLink asChild>
              <NextLink href="/">
                Início
              </NextLink>
            </ChakraLink>

            <ChakraLink asChild>
              <NextLink href="#servicos">
                Serviços
              </NextLink>
            </ChakraLink>

            <ChakraLink asChild>
              <NextLink href="/agendar">
                Agendar
              </NextLink>
            </ChakraLink>

            <Button variant="outline" rounded="lg">Acessar</Button>
          </HStack>
        </HStack>
      </HStack>

      <VStack as="main" gap={0}>
        <VStack as="section" w="full">
          <ChakraImage w="100vw" asChild w ="100vh">
            <NextImage src={"/hero.jpg"} alt="Lavagem automotiva" width={1920} height={800} priority />
          </ChakraImage>
        </VStack>
      </VStack>
    </>
  );
}