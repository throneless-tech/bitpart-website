"use client";
import { Trans, useLingui } from "@lingui/react/macro";

// base imports
import React from "react";

// fonts
import { funnel, geistMono } from "@/app/fonts";

// chakra ui imports
import {
  Box,
  ClientOnly,
  Container,
  Flex,
  Heading,
  Link,
  List,
  Text,
} from "@chakra-ui/react";

// components
import Art from "@/app/_components/art";
import { Button } from "@/app/_components/ui/button";
import Footer from "@/app/_components/footer";
import Header, { useDashboardUrl } from "@/app/_components/header";
import { useColorModeValue } from "@/app/_components/ui/color-mode";

export default function Home() {
  const dashboard = useDashboardUrl();
  const { i18n } = useLingui();

  // color mode
  const color = useColorModeValue("black", "white");
  const iconColor = useColorModeValue("purple.600", "purple.400");

  return (
    <Box paddingBottom={12}>
      <Container py={6}>
        <Header />
      </Container>
      <Container maxWidth="6xl">
        <Flex
          direction={["column", "column", "row"]}
          gap={4}
          marginTop={[4, 4, 10]}
        >
          <Art />
          <Container marginBottom={6} maxW="2xl">
            <Heading
              as="h1"
              className={funnel.className}
              marginTop={[2, 4, 0]}
              size="6xl"
            >
              <Trans>welcome to bitpart.</Trans>
            </Heading>
            <Text marginTop={4}>
              <Trans>
                Bitpart is a one-to-many messaging tool that plugs into Signal.
                It was designed with rights defenders, activists and journalists
                operating in risky or repressive environments, and is intended
                for anyone needing to communicate with a large network safely
                over Signal.
              </Trans>
            </Text>
            <Text marginTop={2}>
              <Trans>
                It enables you to send secure, automated messages to a
                particular community over Signal by creating your own bot. The
                bot can be used for five different purposes, depending on your
                needs, all while protecting the privacy of both the senders and
                recipients of messages.
              </Trans>
            </Text>
            <Text marginTop={8}>
              <Trans>These formats include:</Trans>
            </Text>
            <List.Root listStyle="none" marginTop={4}>
              <List.Item>
                <Text
                  as="span"
                  borderRight={`1px solid ${color}`}
                  className={geistMono.className}
                  textTransform="uppercase"
                >
                  <Trans>Broadcast channel </Trans>
                </Text>
                <Text as="span" paddingInlineStart={3}>
                  <Trans>
                    Send alerts and other information to many recipients at once
                  </Trans>
                </Text>
              </List.Item>
              <List.Item marginTop={4}>
                <Text
                  as="span"
                  borderRight={`1px solid ${color}`}
                  className={geistMono.className}
                  textTransform="uppercase"
                >
                  <Trans>Tipline </Trans>
                </Text>
                <Text as="span" paddingInlineStart={3}>
                  <Trans>
                    Set up a channel to receive tips from anonymous senders
                  </Trans>
                </Text>
              </List.Item>
              <List.Item marginTop={4}>
                <Text
                  as="span"
                  borderRight={`1px solid ${color}`}
                  className={geistMono.className}
                  textTransform="uppercase"
                >
                  <Trans>Helpdesk </Trans>
                </Text>
                <Text as="span" paddingInlineStart={3}>
                  <Trans>
                    Set up a channel to receive questions and respond to them
                  </Trans>
                </Text>
              </List.Item>
              <List.Item marginTop={4}>
                <Text
                  as="span"
                  borderRight={`1px solid ${color}`}
                  className={geistMono.className}
                  textTransform="uppercase"
                >
                  <Trans>eSim distribution </Trans>
                </Text>
                <Text as="span" paddingInlineStart={3}>
                  <Trans>Distribute eSIMs to members of your community</Trans>
                </Text>
              </List.Item>
              <List.Item marginTop={4}>
                <Text
                  as="span"
                  borderRight={`1px solid ${color}`}
                  className={geistMono.className}
                  textTransform="uppercase"
                >
                  <Trans>VPN distribution </Trans>
                </Text>
                <Text as="span" paddingInlineStart={3}>
                  <Trans>
                    Distribute VPN codes to members of your community
                  </Trans>
                </Text>
              </List.Item>
            </List.Root>
            <Box marginTop={10} textAlign="center">
              <Text marginBottom={4}>
                <Trans>Ready to go?</Trans>
              </Text>
              <Button
                as="a"
                colorPalette="purple"
                href={
                  dashboard ? `${dashboard}/signup?lang=${i18n.locale}` : "#"
                }
                marginTop={4}
              >
                <Trans>Get started</Trans>
              </Button>
              <Text marginTop={8} fontStyle="italic" textStyle="sm">
                <Trans>Email us if you have questions:</Trans>{" "}
                <ClientOnly>
                  <Link color={iconColor} href="mailto:contact@bitp.art">
                    <Trans>contact [at] bitp.art</Trans>
                  </Link>
                </ClientOnly>
              </Text>
            </Box>
          </Container>
        </Flex>
      </Container>
      <Footer color={iconColor} />
    </Box>
  );
}
