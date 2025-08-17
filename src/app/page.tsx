"use client";

import React, { useState } from "react";

import {
  Heading,
  Text,
  Button,
  Icon,
  InlineCode,
  Logo,
  Input,
  Avatar,
  AvatarGroup,
  Textarea,
  PasswordInput,
  SegmentedControl,
  SmartLink,
  Dialog,
  Feedback,
  Line,
  LogoCloud,
  Background,
  Select,
  useToast,
  Card,
  Fade,
  StatusIndicator,
  DateRangePicker,
  DateRange,
  TiltFx,
  HoloFx,
  IconButton,
  TagInput,
  Switch,
  Column,
  Row,
  StyleOverlay,
  GlitchFx,
  LetterFx,
  RevealFx,
  Flex,
} from "@once-ui-system/core";
import Image from "next/image";
import Link from "next/link";

export default function Home() {

  const links = [
    {
      href: "https://once-ui.com/docs/theming",
      title: "Heroes",
      description: "Learn new heroes and their abilities",
    },
    {
      href: "https://once-ui.com/docs/RowComponent",
      title: "Shop",
      description: "Buy new heroes and items",
    },
    {
      href: "https://once-ui.com/docs/typography",
      title: "Profile",
      description: "View your stats and achievements",
    },
  ];

  return (
    <Column fillWidth paddingY="80" paddingX="s" horizontal="center" flex={1}>
      <Fade
        zIndex={3}
        pattern={{
          display: true,
          size: "4",
        }}
        position="fixed"
        top="0"
        left="0"
        to="bottom"
        height={5}
        fillWidth
        blur={0.25}
      />
      <Row position="fixed" top="0" fillWidth horizontal="center" zIndex={3}>
        <Row
          data-border="rounded"
          horizontal="space-between"
          maxWidth="l"
          paddingRight="64"
          paddingLeft="32"
          paddingY="20"
        >
          <Link href="/">
            <Image
              src="/images/logo.png"
              alt="Logo"
              width={100}
              height={50}
            />
          </Link>
          <Row gap="12" hide="s">
            <Button
              href="https://discord.com/"
              prefixIcon="discord"
              size="m"
              label="Discord"
              weight="default"
              variant="tertiary"
            />
            <Button
              href="https://github.com/0xschizokidz"
              prefixIcon="github"
              size="m"
              label="GitHub"
              weight="default"
              variant="tertiary"
            />
            <Row position="fixed" top="20" right="20">
              <StyleOverlay 
                position="fixed" 
                top="8" 
                right="8" 
                style={{ height: "calc(100vh - var(--static-space-16))" }}
              >
                <IconButton icon="settings" aria-label="Open Style Panel" />
              </StyleOverlay>
            </Row>
          </Row>
          <Row gap="16" show="s" horizontal="center" paddingRight="24">
            <IconButton
              href="https://discord.com/"
              icon="discord"
              variant="tertiary"
            />
            <IconButton
              href="https://github.com/0xschizokidz"
              icon="github"
              variant="tertiary"
            />
            <Row position="fixed" top="20" right="20">
              <StyleOverlay 
                position="fixed" 
                top="8" 
                right="8" 
                style={{ height: "calc(100vh - var(--static-space-16))" }}
              >
                <IconButton icon="settings" aria-label="Open Style Panel" />
              </StyleOverlay>
            </Row>
          </Row>
        </Row>
      </Row>
      <Column
        overflow="hidden"
        as="main"
        maxWidth="l"
        position="relative"
        radius="xl"
        horizontal="center"
        border="neutral-alpha-weak"
        fillWidth
      >
        <Column
          fillWidth
          horizontal="center"
          gap="0"
          radius="xl"
          paddingTop="0"
          position="relative"
        >
          <Background
            mask={{
              x: 80,
              y: 0,
              radius: 100,
            }}
            position="absolute"
            gradient={{
              display: true,
              tilt: -35,
              height: 50,
              width: 75,
              x: 100,
              y: 40,
              colorStart: "accent-solid-medium",
              colorEnd: "static-transparent",
            }}
          />
          <Background
            mask={{
              x: 100,
              y: 0,
              radius: 100,
            }}
            position="absolute"
            gradient={{
              display: true,
              opacity: 100,
              tilt: -35,
              height: 20,
              width: 120,
              x: 120,
              y: 35,
              colorStart: "brand-solid-strong",
              colorEnd: "static-transparent",
            }}
          />
          <Column fillWidth horizontal="center" gap="32" padding="32" position="relative">
            
          <GlitchFx fillWidth speed="slow">
            <TiltFx>
            <Heading wrap="balance" variant="display-default-l" align="center" marginBottom="32">
              Unleash Your Heroes, Dominate the Arena!
            </Heading>
            </TiltFx>
          </GlitchFx>
          <TiltFx>

          <Link href="/">
            <Image
              src="/images/LogoBig.png"
              alt="LogoBig"
              width={500}
              height={500}
            />
          </Link>
          </TiltFx>

          

            <Heading marginBottom="12" as="h2" align="center" variant="heading-default-l">
                Battle with powerful heroes, master special abilities,
                <br /> and outplay your opponent in a strategic duel!           
              </Heading>
              
            <Link href={"/game"} passHref>
            <Button
              id="getStarted"
              label="Get Started"
              variant="secondary"
              arrowIcon
            />
            </Link>
            <Column horizontal="center" paddingTop="0" fillWidth gap="24">
              <Line maxWidth={40} marginBottom="16" background="neutral-alpha-medium" />
            </Column>
          </Column>
          <Column fillWidth paddingX="32" gap="12" horizontal="center" position="relative">
            <Heading as="h2" variant="display-default-m">
            Legendary Heroes
            </Heading>
            <Text marginBottom="32" align="center" onBackground="neutral-weak">
              Discover the unique abilities and powers of each hero, and
              choose your champion wisely to lead you to victory!
            </Text>
            <Flex horizontal="center" gap="12" wrap={false}>

          {/* Arcane Sage */}     
          <TiltFx
            border="brand-alpha-weak"
            maxWidth={20}
            aspectRatio={0.75}
            radius="l"
          >
          <Image
            src="/images/arcane_sage.jpg"
            alt="Arcane Sage"
            width={800}
            height={600}
          />
          <Flex
            fillWidth
            position="absolute"
            bottom="0"
            height={10}
            horizontal="center"
            vertical="end"
            paddingBottom="16"
            textVariant="display-default-xs"
          >
              Arcane Sage
            </Flex>
          </TiltFx>

          {/* Assasin Blade */}  
          <TiltFx
            border="brand-alpha-weak"
            maxWidth={20}
            aspectRatio={0.75}
            radius="l"
          >
          <Image
            src="/images/assassin_blade.jpg"
            alt="Assasin Blade"
            width={800}
            height={600}
          />
          <Flex
            fillWidth
            position="absolute"
            bottom="0"
            height={10}
            horizontal="center"
            vertical="end"
            paddingBottom="16"
            textVariant="display-default-xs"
          >
              Assasin Blade
            </Flex>
          </TiltFx>

          {/* Titanus */}
           <TiltFx
            border="brand-alpha-weak"
            maxWidth={20}
            aspectRatio={0.75}
            radius="l"
          >
          <Image
            src="/images/titanus.jpg"
            alt="Titanus"
            width={800}
            height={600}
          />
          <Flex
            fillWidth
            position="absolute"
            bottom="0"
            height={10}
            horizontal="center"
            vertical="end"
            paddingBottom="16"
            textVariant="display-default-xs"
          >
              Titanus
            </Flex>
          </TiltFx>

          </Flex>
          </Column>
          <Line maxWidth={40} marginTop="64" marginBottom="16" background="neutral-alpha-medium" />
        </Column>


        
        <Row
          position="relative"
          fillWidth
          paddingX="32"
          paddingTop="16"
          minHeight={0}
          paddingBottom="16"
          horizontal="center"
          vertical="end"
        >
          <Row position="relative" textVariant="display-default-s" align="center">
            Learn more
          </Row>
        </Row>
        <Row fillWidth overflow="hidden">
          <Row maxWidth="32" borderTop="neutral-alpha-weak" borderBottom="neutral-medium"></Row>
          <Row fillWidth border="neutral-alpha-weak" mobileDirection="column">
            {links.map((link, index) => (
              <SmartLink unstyled fillWidth target="_blank" key={link.href} href={link.href}>
                <Card
                  fillWidth
                  padding="16"
                  gap="8"
                  direction="column"
                  background={undefined}
                  borderRight={index < links.length - 1 ? "neutral-alpha-weak" : undefined}
                  border={undefined}
                  radius={undefined}
                >
                  <Row fillWidth center gap="12">
                    <Text variant="body-strong-m" onBackground="neutral-strong">
                      {link.title}
                    </Text>
                    <Icon size="s" name="arrowUpRight" />
                  </Row>
                  <Text align="center" variant="body-default-s" onBackground="neutral-weak">
                    {link.description}
                  </Text>
                </Card>
              </SmartLink>
            ))}
          </Row>
          <Row maxWidth="32" borderTop="neutral-alpha-weak" borderBottom="neutral-medium"></Row>
        </Row>
        <Row
          position="relative"
          as="footer"
          fillWidth
          paddingX="l"
          paddingTop="32"
          paddingBottom="32"
        >
          
          <Column
            position="relative"
            textVariant="body-default-xs"
            onBackground="neutral-medium"
            horizontal="center"
            align="center"
            fillWidth
            gap="16"
          >
            <Text size="m">
            2025 Folk Battle of Heroes TCG. Created by 0xschizokidz. All rights reserved.
            </Text>
          </Column>
        </Row>
      </Column>
      
    </Column>
  );
}
