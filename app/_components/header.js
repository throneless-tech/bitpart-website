"use client";

import React, { useEffect, useState } from "react";

import { geistMono } from "@/app/fonts";

import {
  Box,
  ClientOnly,
  Flex,
  IconButton,
  Link,
  Menu,
  Portal,
  VisuallyHidden,
} from "@chakra-ui/react";

import { Button } from "@/app/_components/ui/button";
import {
  ColorModeButton,
  useColorModeValue,
} from "@/app/_components/ui/color-mode";
import { dashboardUrl } from "@/app/_lib/dashboardUrl";
import { Trans, useLingui } from "@lingui/react/macro";
import LanguageSwitcher from "@/app/_components/languageSwitcher";

import LogoWordmark from "@/app/_icons/logo-wordmark";
import MenuIcon from "@/app/_icons/menu";

export const DONATE_URL =
  "https://www.paypal.com/donate/?hosted_button_id=757LCPWH64A6N";

export const useDashboardUrl = () => {
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(dashboardUrl());
  }, []);

  return url;
};

export default function Header() {
  const { i18n, t } = useLingui();
  const locale = i18n.locale;
  const PAGES = [
    [`/${locale}/about/`, t`About Us`],
    [`/${locale}/faq/`, t`FAQ`],
    [`/${locale}/tou-and-privacy/`, t`Terms of Use and Privacy`],
  ];
  const color = useColorModeValue("black", "white");
  const textColor = useColorModeValue("purple.600", "purple.400");
  const dashboard = useDashboardUrl();
  const loginUrl = dashboard ? `${dashboard}/login?lang=${locale}` : "#";

  return (
    <Box
      className={geistMono.className}
      fontWeight={600}
      textTransform="uppercase"
    >
      <nav>
        <ClientOnly>
          <Flex gap={8} justify="space-between" width="100%">
            <Box>
              <Link as="a" href={`/${locale}/`} width={200}>
                <VisuallyHidden>
                  <Trans>Bitpart</Trans>
                </VisuallyHidden>
                <LogoWordmark color={color} />
              </Link>
            </Box>
            <Flex gap={1}>
              <LanguageSwitcher />
              <ColorModeButton />
              <Flex hideFrom="md">
                <Menu.Root>
                  <Menu.Trigger asChild>
                    <IconButton aria-label={t`Menu`} variant="none">
                      <MenuIcon color={color} />
                    </IconButton>
                  </Menu.Trigger>
                  <Portal>
                    <Menu.Positioner>
                      <Menu.Content
                        className={geistMono.className}
                        fontWeight={600}
                        textTransform="uppercase"
                      >
                        <Menu.Item paddingY={2} value="login">
                          <Link
                            color={textColor}
                            href={loginUrl}
                            variant="plain"
                          >
                            {t`Login`}
                          </Link>
                        </Menu.Item>
                        {PAGES.map(([href, label]) => (
                          <Menu.Item key={href} paddingY={2} value={href}>
                            <Link color={textColor} href={href} variant="plain">
                              {label}
                            </Link>
                          </Menu.Item>
                        ))}
                        <Menu.Item value="donate">
                          <Link
                            color={textColor}
                            href={DONATE_URL}
                            target="_blank"
                            variant="plain"
                          >
                            {t`Donate`}
                          </Link>
                        </Menu.Item>
                      </Menu.Content>
                    </Menu.Positioner>
                  </Portal>
                </Menu.Root>
              </Flex>
            </Flex>
          </Flex>
          <Box hideBelow="md" marginTop={2}>
            <Flex justifyContent="space-between">
              <Flex gap={4}>
                {PAGES.map(([href, label]) => (
                  <Link
                    color={textColor}
                    href={href}
                    key={href}
                    variant="plain"
                  >
                    {label}
                  </Link>
                ))}
              </Flex>
              <Flex gap={4}>
                <Button
                  as="a"
                  colorPalette="purple"
                  href={DONATE_URL}
                  target="_blank"
                >
                  {t`Donate`}
                </Button>
                <Link color={textColor} href={loginUrl} variant="plain">
                  {t`Login`}
                </Link>
              </Flex>
            </Flex>
          </Box>
        </ClientOnly>
      </nav>
    </Box>
  );
}
