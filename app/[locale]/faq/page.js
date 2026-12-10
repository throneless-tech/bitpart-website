"use client";
import { Trans, useLingui } from "@lingui/react/macro";

// base imports
import React from "react";

// chakra ui imports
import {
  Box,
  ClientOnly,
  Container,
  Heading,
  Image,
  Link,
  List,
  Table,
  Text,
} from "@chakra-ui/react";

// components imports
import Footer from "@/app/_components/footer";
import Header, { useDashboardUrl } from "@/app/_components/header";
import { useColorModeValue } from "@/app/_components/ui/color-mode";

// fonts
import { funnel, geistMono } from "@/app/fonts";

export default function FAQ() {
  const { i18n } = useLingui();
  const dashboard = useDashboardUrl();

  // color mode
  const color = useColorModeValue("purple.600", "purple.400");
  const borderColor = useColorModeValue("black", "white");

  return (
    <Box paddingBottom={8}>
      <Container py={6}>
        <Header />
      </Container>
      <Container marginBottom={20} marginTop={8} maxW="3xl">
        <Heading as="h1" className={funnel.className} size="4xl">
          <Trans>Frequently Asked Questions</Trans>
        </Heading>
        {/* DEFINITIONS */}
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="basics"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Definitions</Trans>
          </Heading>
        </ClientOnly>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Bot:
            </Text>{" "}
            A bot is the communications service you create when using the
            Bitpart messaging tool. The bot can incorporate automated messages,
            and is tailored to five different purposes currently available on
            the Bitpart platform: broadcast channel, tipline, helpdesk, eSIM
            distribution, and VPN distribution.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Text as="em" fontWeight={700}>
            <Trans>Bot Creator:</Trans>
          </Text>{" "}
          <Trans>An individual who has an account on</Trans>{" "}
          <ClientOnly>
            <Link color={color} href="https://bitp.art" variant="underline">
              <Trans>bitp.art</Trans>
            </Link>{" "}
          </ClientOnly>
          <Trans>and can create, edit, and delete bots.</Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Admin:
            </Text>{" "}
            An individual who has been given a bot passcode by a Bot Creator to
            manage the bot. An Admin is able to send out broadcast messages
            (broadcast bot) using their own Signal Account, or receive tips
            reported to a tipline or human support requests sent to a helpdesk,
            VPN or eSIM distribution, which are forwarded by the bot to the
            Admin’s Signal account.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Bot Users:
            </Text>{" "}
            The people who engage with a bot created by a Bitpart Bot Creator or
            run by an Admin (for instance, they join a broadcast channel, seek
            help from a helpdesk, report a tip to a tipline, or seek to download
            the eSIMs or VPNs a Bot Creator is distributing). Your Bot Users may
            not be aware that you are using Bitpart as a tool to provide them
            these services, though they may be able to recognize that they are
            interacting with a bot.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Broadcast channel:
            </Text>{" "}
            A Bitpart bot that enables a Bot Creator or an Admin to send
            broadcast messages to many Signal accounts at once. The Bot Creator
            and Admin can do so anonymously from their own Signal accounts, with
            only the bot's Signal account (which relays the broadcast messages)
            visible to recipients.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Helpdesk:
            </Text>{" "}
            A Bitpart bot that interacts via Signal with a Bot User seeking
            support, through a series of automated responses that the Bot
            Creator curates. A Bot Creator or an Admin can also send
            personalized messages directly to the member when the support they
            need is beyond the scope of the automated responses available.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              Tipline:
            </Text>{" "}
            A Bitpart bot that allows anyone with a Signal account to report a
            tip. The tip is received in the form of a Signal message sent to the
            Signal account that was used to create the bot, with the option for
            tips to be forwarded to Bot Creators and Admins.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              eSIM Distribution:
            </Text>{" "}
            A Bitpart bot that distributes eSIMs to Bot Users. A Bot Creator or
            an Admin can also send personalized messages directly to the member
            when the support they need is beyond the scope of the automated
            responses available.
          </Trans>
        </Text>
        <Text marginTop={2} fontStyle="italic">
          <Trans>
            <Text as="em" fontWeight={700}>
              VPN Distribtuion:
            </Text>{" "}
            Bitpart bot that distributes VPN codes to Bot Users. A Bot Creator
            or an Admin can also send personalized messages directly to the
            member when the support they need is beyond the scope of the
            automated responses available.
          </Trans>
        </Text>
        {/* TOC */}
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={10}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#basics">
              <Trans>The basics</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#what-is-bitpart">
                <Trans>What is Bitpart?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#do-i-need-signal">
                <Trans>
                  Do I need a Signal account to create and manage a Bitpart bot?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#other-platforms">
                <Trans>
                  Can I make a Bitpart bot for other messaging platforms besides
                  Signal?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-does-bitpart-work">
                <Trans>How does Bitpart work?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#multiple-admins">
                <Trans>
                  Can a Bitpart bot be managed by multiple members of my team?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-does-bitpart-connect-to-signal">
                <Trans>How does Bitpart connect to Signal?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#what-can-i-use-bitpart-for">
                <Trans>What can I use a Bitpart bot for?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#is-separate-software-needed">
                <Trans>
                  Do I need to download software or an app to use Bitpart?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#what-languages-available">
                <Trans>What languages are available for Bitpart?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#what-is-cost">
                <Trans>What does it cost to use Bitpart?</Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#security">
              <Trans>Security</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#is-bitpart-safe">
                <Trans>Is Bitpart safe to use?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#is-bitpart-encrypted">
                <Trans>Is Bitpart encrypted?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#can-bitpart-be-used-maliciously">
                <Trans>Can Bitpart be used by malicious actors?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#is-bitpart-open-source">
                <Trans>Is Bitpart open source?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#can-bitpart-see-my-messages">
                <Trans>Can Bitpart see my messages?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#where-does-bitpart-store-data">
                <Trans>Where does Bitpart store my data?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-do-i-know-i-can-trust-bitpart">
                <Trans>How do I know I can trust Bitpart?</Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#using-bitpart">
              <Trans>Using Bitpart</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#why-shouldnt-i-use-my-personal-number">
                <Trans>
                  Why shouldn’t I use my personal number/personal Signal account
                  for the bot?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-do-i-set-up-new-signal-account">
                <Trans>How do I set up a new Signal account?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#multiple-admins-2">
                <Trans>Can a Bitpart bot be managed by multiple Admins?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#forwarding-and-passcodes">
                <Trans>
                  How can I set up forwarding? How do I use the passcode?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-delete-conversations">
                <Trans>How can I delete conversations?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-edit-text">
                <Trans>How can I edit the text in my bot?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-change-bot-name">
                <Trans>How can I change the bot name?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#my-bot-is-getting-spammed">
                <Trans>My bot is getting spammed. What can I do?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#can-i-use-my-device">
                <Trans>Can I use my own device to run a Bitpart bot?</Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#broacast-channel">
              <Trans>Running a broadcast channel</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#broadcast-channel-contacts">
                <Trans>
                  Do I need to upload a list of contacts to create my broadcast
                  channel?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#broadcast-channel-who-is-using-it">
                <Trans>
                  How can I see who is using my bot? How can I see who
                  subscribed to my broadcast channel?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#broadcast-channel-remove">
                <Trans>
                  How can I remove someone who has signed up to receive messages
                  from my broadcast channel?
                </Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#troubleshooting">
              <Trans>Troubleshooting</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#why-do-i-get-an-error-message">
                <Trans>
                  Why do I get an error message when I try to connect my bot to
                  the Signal account?
                </Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#can-i-reset-password">
                <Trans>Can I reset my password?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-contact-you">
                <Trans>
                  I have another issue or question, how can I contact you?
                </Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#deleting-closing">
              <Trans>Deleting / Closing a bot</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#can-i-turn-bot-off-on">
                <Trans>Can I turn my bot off & on?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-delete-bot">
                <Trans>How can I delete my bot?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#can-i-reuse-bot">
                <Trans>
                  Can I build a new bot on a Signal account I had previously
                  used for a bot?
                </Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <Text
          className={geistMono.className}
          fontSize="xl"
          marginTop={4}
          textDecoration="underline"
          textTransform="
        uppercase"
        >
          <ClientOnly>
            <Link color={color} href="#collaboration">
              <Trans>Collaboration</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <List.Root as="ol" marginInlineStart={4}>
          <ClientOnly>
            <List.Item>
              <Link color={color} href="#can-we-collaborate">
                <Trans>Can we collaborate on building Bitpart?</Trans>
              </Link>
            </List.Item>
            <List.Item>
              <Link color={color} href="#how-can-i-contact-you-code">
                <Trans>
                  I’ve reviewed Bitpart’s code and have an idea / a report / a
                  question. How can I contact you?
                </Trans>
              </Link>
            </List.Item>
          </ClientOnly>
        </List.Root>
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="basics"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>The basics</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="what-is-bitpart"
          marginTop={8}
          size="2xl"
        >
          <Trans>What is Bitpart?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Bitpart is a one-to-many messaging tool that plugs into Signal. It
            was designed with rights defenders, activists and journalists
            operating in risky or repressive environments, and is intended for
            anyone needing to communicate with a large network safely over
            Signal.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Bitpart can be used by individuals and organizations to set up a
            broadcast channel, a helpdesk or a tipline, or to distribute VPNs or
            eSIMs to members of their network.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="do-i-need-signal"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Do I need a Signal account to create and manage a Bitpart bot?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Yes. You will be asked to link a Signal account when creating a
            Bitpart bot. The Signal account with which you create your bot will
            be the same number you use to interact with your Bot Users on your
            Signal app.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="other-platforms"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Can I make a Bitpart bot for other messaging platforms besides
            Signal?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>No. For now, Bitpart operates only through Signal.</Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-does-bitpart-work"
          marginTop={8}
          size="2xl"
        >
          <Trans>How does Bitpart work?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Bitpart is a tool for building and running bots on Signal messenger.
            Bitpart has five purposes. It offers the ability to:
          </Trans>
        </Text>
        <List.Root as="ol" marginInlineStart={4} marginTop={4}>
          <List.Item>
            <Trans>
              Send messages to many Signal accounts at once, in the form of a
              broadcast channel
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              Set up automated responses to individual Signal accounts, in the
              form of a helpdesk
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              Receive tips and reports from Signal accounts in the form of a
              tipline
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>Distribute eSIMs to Signal accounts</Trans>
          </List.Item>
          <List.Item>
            <Trans>Distribute VPN codes to Signal accounts</Trans>
          </List.Item>
        </List.Root>
        <Text marginTop={4}>
          <Trans>Each bot is set up by creating an account on</Trans>{" "}
          <ClientOnly>
            <Link color={color} href="https://bitp.art" variant="underline">
              <Trans>bitp.art</Trans>
            </Link>
          </ClientOnly>
          <Trans>
            . Once the bot is set up, all interactions take place over Signal.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="multiple-admins"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Can a Bitpart bot be managed by multiple members of my team?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Accounts on the Bitpart platform are intended for individuals. There
            is currently no way to connect accounts and share bots across a team
            (though this is something we are considering for the future).
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Bitpart offers the ability for Admins to help manage bots, using
            passcodes. Admins do not need access to your Bot Creator account on
            this platform. Bitpart generates a unique passcode for each bot at
            the end of the “Create your bot" process. Bot Creators can share
            this passcode with members of their team. Messaging the bot one time
            with the passcode means that the sender is recognized by Bitpart as
            an Admin. An Admin will be able to send messages to the channel
            (broadcast bot) or receive select messages that Bitpart forwards,
            such as tips (tipline bot) or requests for human support (helpdesk,
            VPN, eSIM).
          </Trans>{" "}
          <ClientOnly>
            <Link color={color} href="#multiple-admins-2" variant="underline">
              <Trans>Please see more about multiple Admins here.</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>
            Soon you will be able to change passcodes for greater security.
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={6}
          size="md"
        >
          <Trans>Broadcast channel:</Trans>
        </Heading>
        <Text>
          <Trans>
            For a message to be broadcast out, Bot Creators (and anyone they
            wish to designate as an Admin) must send a "passcode" to their bot's
            Signal account just once. The bot will then recognize those 'Admin'
            Signal accounts as broadcasters, and forward their message to
            everyone who has signed up to the broadcast channel. This means that
            messages are sent without revealing the Signal account of the Admins
            or Bot Creator sending the broadcasts. It also means that the device
            and Signal account used to run the Bitpart bot can be left in a safe
            place (during a protest, for instance), while Admins use their own
            devices to broadcast messages.
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={6}
          size="md"
        >
          <Trans>Tipline:</Trans>
        </Heading>
        <Text>
          <Trans>
            A Bot Creator can set up forwarding so that the tips received by a
            tipline bot are forwarded to Admins' Signal accounts. A Bot Creator
            shares a passcode to the team member they want to make an Admin, who
            in turn sends the passcode over Signal to the tipline bot Signal
            account. The tipline bot then recognizes that team member as an
            Admin. All Admins receive incoming tips directly to their own Signal
            account. If a tip sender opts in to be contacted, their contact
            information will be forwarded too.
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={6}
          size="md"
        >
          <Trans>Helpdesk, VPN, eSIM:</Trans>
        </Heading>
        <Text>
          <Trans>
            For these bots, a Bot Creator can set up message forwarding to
            receive alerts when someone using the bot needs additional support.
            Sending a passcode via Signal to the bot allows for Bitpartit to
            recognize those Signal aAccounts as Admins. Bitpart will then
            immediately forward any requests for human support to Admins. This
            'flags' support requests which might otherwise get lost in the
            conversations, especially if there are many people engaging with
            your bot or if the bot's Signal account is not closely monitored.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <ClientOnly>
            <Link
              color={color}
              href="#forwarding-and-passcodes"
              variant="underline"
            >
              <Trans>See below for more information on passcodes.</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-does-bitpart-connect-to-signal"
          marginTop={8}
          size="2xl"
        >
          <Trans>How does Bitpart connect to Signal?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            When setting up a bot using your Bitpart dashboard, you will be
            requested to add a Signal account as a linked device. You'll
            therefore be able to see all bot conversations on the device you
            used to set up your bot, and any other linked devices.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Once Bitpart is connected, the bot replies to all messages received
            by the Signal account you’ve added. This is why we don't recommend
            using your personal Signal account.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="what-can-i-use-bitpart-for"
          marginTop={8}
          size="2xl"
        >
          <Trans>What can I use a Bitpart bot for?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Bitpart currently offers 5 different bots: broadcast channel,
            helpdesk, tipline, VPN distribution, and eSIM distribution. These
            are tailored to specific uses, and offer the following features:
          </Trans>
        </Text>
        <Table.Root
          interactive
          marginTop={4}
          size="md"
          showColumnBorder
          variant="outline"
        >
          <Table.Header>
            <Table.Row>
              <Table.ColumnHeader>
                <Trans>Type of bot</Trans>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Trans>How it works</Trans>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Trans>Direction of messages</Trans>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Trans>Human in the loop?</Trans>
              </Table.ColumnHeader>
              <Table.ColumnHeader>
                <Trans>
                  Information a Bot Creator needs to provide to make a bot
                </Trans>
              </Table.ColumnHeader>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.Cell>
                <Trans>Broadcast channel</Trans>
              </Table.Cell>
              <Table.Cell>
                <Text>
                  <Trans>
                    People opt in to receive messages. Broadcast messages are
                    sent from the Bot Creator or Admin's phone.
                  </Trans>
                </Text>
                <Text marginTop={4}>
                  <Trans>
                    Recipients cannot see the identities of other recipients nor
                    of those sending out broadcast messages.
                  </Trans>
                </Text>
              </Table.Cell>
              <Table.Cell>
                <Trans>1- way communication only</Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  No. However the Bot Creator should specify a contact (i.e. a
                  Signal username or email) should people need support.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Text>
                  <Trans>
                    Public name for the bot; info about the channel; a contact
                    if people need extra support.
                  </Trans>
                </Text>
                <Text marginTop={4}>
                  <Trans>OPTIONAL: Safety tips, FAQs</Trans>
                </Text>
              </Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <Trans>Tipline</Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Offers a way for people in your network to share information
                  with the Bot Creator / Admin. They can also specify if they
                  want to be contacted for follow up or not.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  2-way communication, but its role is mostly to receive
                  information from your Bot Users Users
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Yes. Tips can be forwarded to members of your team (Admins).
                  An Admin or Bot Creator can also follow up with the person who
                  sent the tip, if they opted in to be contacted.{" "}
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>Name; Data rights policy</Trans>
              </Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <Trans>Helpdesk</Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Offers approximately up to 4 or 5 issues and automated
                  replies.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  2-way communication, automated responses to frequently asked
                  questions
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Yes, a person using your helpdesk can opt to speak directly
                  with an Admin, should they have a question that is beyond the
                  scope of the helpdesk’s automated responses. The Bot Creator
                  can set up Admins to whom messages are forwarded for these
                  requests.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Helpdesk name; Referral/ emergency contact; About; Response
                  time; Data retention policy; Data rights policy; Frequently
                  asked questions and responses
                </Trans>
              </Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <Trans>VPN distribution</Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  People are sent VPN codes (up to a maximum number set by the
                  Bot Creator).
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Mostly 1-way communication (delivery of codes), although your
                  Bot Users receiving the codes are able to interact
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Yes, if a Bot User needs additional help, they can opt to
                  speak to a human (the Bot Creator or an Admin). The Bot
                  Creator can set up Admins to whom messages are forwarded for
                  these requests.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Public name, About, Maximum number of downloads; Response
                  time; CSV file with VPN codes
                </Trans>
              </Table.Cell>
            </Table.Row>
            <Table.Row>
              <Table.Cell>
                <Trans>eSIM distribution</Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Bot Users are sent an eSIM code after verifying that their
                  device is eSIM compatible and that they are in an area covered
                  by the eSIM.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Mostly 1-way communication (delivery of codes), although Bot
                  Users receiving the eSIMs are able to interact
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Trans>
                  Yes, if a Bot User needs additional\ help, they can opt to
                  speak to a human (the Bot Creator or an Admin). The Bot
                  Creator can set up Admins to whom messages are forwarded for
                  these requests.
                </Trans>
              </Table.Cell>
              <Table.Cell>
                <Text>
                  <Trans>
                    Public name; About; Data rights; Activation instructions;
                    CSV file with eSIM codes.
                  </Trans>
                </Text>
                <Text marginTop={4}>
                  <Trans>Optional: FAQs</Trans>
                </Text>
              </Table.Cell>
            </Table.Row>
          </Table.Body>
        </Table.Root>
        <Text marginTop={4}>
          <Trans>
            For all bot types, Bot Users have to message the bot first. A bot
            cannot initiate a conversation.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            If you are not sure which bot type to use, we recommend thinking
            about if you mostly want to be sharing information out (broadcast
            channel), receiving information (tipline), or answering questions
            (helpdesk).
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="is-separate-software-needed"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Do I need to download software or an app to use Bitpart?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            No. A Bitpart bot operates via the messenging platform, Signal, and
            does not require users to download any additional software.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="what-languages-available"
          marginTop={8}
          size="2xl"
        >
          <Trans>What languages does Bitpart come in?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Currently Bitpart is only in English. Adding more languages is a
            priority.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            If there's a language in which you would like to build your bot,
            please email us, as we will prioritize languages based on need. (
          </Trans>
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>
          )
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="what-is-cost"
          marginTop={8}
          size="2xl"
        >
          <Trans>What does it cost to use Bitpart?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>Bitpart is free to use.</Trans>{" "}
          <ClientOnly>
            <Trans>
              <Link
                color={color}
                href="https://www.paypal.com/donate/?hosted_button_id=757LCPWH64A6N"
                variant="underline"
              >
                We appreciate your support
              </Link>{" "}
              to help us run Bitpart.
            </Trans>
          </ClientOnly>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Please note that you need a separate Signal account to run Bitpart,
            and this will likely have costs (such as the cost of a phone number
            and device).
          </Trans>
        </Text>
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="security"
            marginBottom={2}
            marginTop={12}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Security</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="is-bitpart-safe"
          marginTop={8}
          size="2xl"
        >
          <Trans>Is Bitpart safe to use?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Bitpart is hosted on a secure platform to which only Bitpart’s
            three-person development team has administrative access. The
            platform is continuously updated with the latest security measures.
            Any security-related components of the configuration (including API
            keys and encryption keys) are stored in encrypted fashion. As
            Bitpart’s development team, we employ a security observability and
            enforcement framework on the platform that continually monitors it
            for security threats or unusual behavior. Bitpart was also
            independently audited by a third-party security consultant for any
            potential vulnerabilities before release.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="is-bitpart-encrypted"
          marginTop={8}
          size="2xl"
        >
          <Trans>Is Bitpart encrypted?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            <Text as="span" fontWeight={700}>
              The Bitpart server acts as an “end” in Signal’s end-to-end
              encryption.
            </Text>{" "}
            Messages are encrypted between your bot and anyone who messages it
            (as all Signal messages are). In order for Bitpart to work, the bot
            connects to your Signal account as a linked device.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            In the moment that the encrypted message is received by the server,
            the content is briefly stored to allow for the transmission of
            information. The messages are deleted almost instantly and are not
            ever saved in the database. We (Throneless Tech, the team that runs
            Bitpart) cannot access or read any of your messages, but you should
            be aware that they do briefly pass through Bitpart's servers in
            order for automation or broadcasting functionality.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Data that is stored on the server is encrypted at rest in the
            database using AES256 encryption from the SQLCipher Project.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            We’re taking all precautions, but there are some inherent risks.
            Depending on your privacy needs, context, and technological
            capacity, you may want to consider setting up your own instance of
            Bitpart using
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://github.com/throneless-tech/bitpart"
              target="_blank"
              variant="underline"
            >
              <Trans>open source code available on Github</Trans>
            </Link>
          </ClientOnly>
          <Trans>
            , which would allow you to host data on your own servers.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-bitpart-be-used-maliciously"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can Bitpart be used by malicious actors?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Just like any publicly available privacy-orientated messaging tool,
            there is the risk that Bitpart be used by those with malicious
            intent. However, we have taken a number of measures to prevent this,
            such as:
          </Trans>
        </Text>
        <List.Root marginInlineStart={4} marginTop={2}>
          <List.Item>
            <Trans>
              intentionally researching the needs of our community and designing
              bots with formats that directly respond to the needs of our
              community.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              setting limitations in each bot type's design of what can be
              changed within them.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              limiting how many accounts can be created from the same network in
              a short period of time.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              designing the bots in such a way that they cannot initiate
              conversations.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              ensuring recipients of bot messages consent to interact with a
              bot, and can withdraw that consent at any time by deleting the
              conversation (i.e. sending "Delete"), or by blocking the Signal
              account that the bot uses.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              monitoring for unusual activity on the Bitpart dashboard.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              undergoing a Threat Modeling & Risk Assessment from a trusted
              third-party organization.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              undergoing a Security Audit from a trusted third-party
              organization.
            </Trans>
          </List.Item>
        </List.Root>
        <Text marginTop={4}>
          <Trans>
            We have tried our best to balance potential abuse without
            compromising user privacy.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Bitpart’s repository is open source, and like all open source
            projects, we cannot guarantee that it won’t be used by bad actors.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            If you have any concerns of suspicious activity, please notify us:
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="where-does-bitpart-store-data"
          marginTop={8}
          size="2xl"
        >
          <Trans>Is Bitpart open source?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>The code for Bitpart is open source and</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://github.com/throneless-tech/bitpart"
              target="_blank"
              variant="underline"
            >
              <Trans>can be found on Github</Trans>
            </Link>
          </ClientOnly>
          <Trans>. Bot Creators can host data on their own servers.</Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-bitpart-see-my-messages"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can Bitpart see my messages?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            In order for Bitpart to work, the bot connects to your Signal
            account as a linked device. The Bitpart server acts as an “end” in
            Signal’s end-to-end encryption. In the moment that the encrypted
            message is received by the server, the content of the message is
            briefly stored to allow for the transmission of information. Once
            the information has been transmitted, the messages are deleted
            almost instantly, and are not ever saved in the database. Bitpart’s
            developers cannot access or read any of your messages, but you
            should be aware that they briefly pass through Bitpart's servers in
            order for automation or broadcasting functionality.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="where-does-bitpart-store-data"
          marginTop={8}
          size="2xl"
        >
          <Trans>Where does Bitpart store my data?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Data for Bitpart is hosted on a secure server in a European country
            and is therefore in a jurisdiction under the General Data Protection
            Regulation (GDPR). For more information on what data is stored and
            where, please see our
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href={`/${i18n.locale}/tou-and-privacy/`}
              variant="underline"
            >
              <Trans>Privacy Policy</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-do-i-know-i-can-trust-bitpart"
          marginTop={8}
          size="2xl"
        >
          <Trans>How do I know I can trust Bitpart?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            We understand that using Bitpart requires trust - especially this
            hosted platform.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            One of the reasons why Bitpart is built on Signal is because it is a
            messaging platform that focuses on privacy. Many activists, human
            rights defenders and journalists already use Signal for this reason.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>The team behind Bitpart,</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://throneless.tech"
              variant="underline"
            >
              <Trans>Throneless Tech</Trans>
            </Link>
          </ClientOnly>
          <Trans>
            , is a technology worker-cooperative specialized in building
            technology and providing digital security trainings for social
            justice oriented community organizations, activist groups, and
            non-profits.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>In building Bitpart, we have taken safety measures</Trans>{" "}
          <ClientOnly>
            <Link color={color} href="#is-bitpart-safe" variant="underline">
              <Trans>we have taken safety measures</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>and</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="#can-bitpart-be-used-maliciously"
              variant="underline"
            >
              <Trans>measures to prevent malicious use</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Text marginTop={4}>
          <Trans>The code for Bitpart is also</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://github.com/throneless-tech/bitpart"
              target="_blank"
              variant="underline"
            >
              <Trans>available on Github</Trans>
            </Link>
          </ClientOnly>
          <Trans>, for those who wish to examine it.</Trans>
        </Text>
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="using-bitpart"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Using Bitpart</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="why-shouldnt-i-use-my-personal-number"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Why shouldn’t I use my personal number/personal Signal account for
            the bot?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Once a bot is connected to a Signal account, any messages received
            by that account will trigger the bot. Therefore, if you use your
            personal number or account, anyone messaging you will receive
            messages from the bot.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-do-i-set-up-new-signal-account"
          marginTop={8}
          size="2xl"
        >
          <Trans>How do I set up a new Signal account?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            There are two ways to set up a new Signal account to use for your
            bot:
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>Option 1: SIM card and mobile phone.</Trans>
        </Heading>
        <Text>
          <Trans>
            We recommend getting a new phone number by purchasing a physical SIM
            card or eSIM which can receive SMS messages. The Signal app only
            works with one phone number at a time, so you will need a mobile
            device to run the Signal app on.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <ClientOnly>
            <Link
              color={color}
              href="https://support.signal.org/hc/en-us/articles/360007318691-Register-a-phone-number"
              target="_blank"
              variant="underline"
            >
              <Trans>Follow Signal's instructions</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>
            to register your new phone number and create a new Signal account.
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>
            Option 2: Commandline interface (CLI) and a phone number.
          </Trans>
        </Heading>
        <Text>
          <Trans>
            With this method, you can use a virtual (VoIP) number, so long as it
            receives SMS or calls. Setting up the CLI does require some
            technical capacity and familiarity with the terminal. The
            commandline interface and documentation are
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://github.com/AsamK/signal-cli"
              target="_blank"
              variant="underline"
            >
              <Trans>available on Github</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Text marginTop={4}>
          <Trans>
            Option 1 is straightforward and relatively easy to set up. Because
            some countries require sim SIM cards to be registered with an
            identity document, it depends on your context and threat model if
            this is suitable for you.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Option 2 requires more technical know-how. If you do not have the
            technical capacity to set up a new Signal account using the CLI but
            Option 1, using a physical SIM card, would place you at great risk,
            please get in touch with our team at
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>to see if we're able to help.</Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="multiple-admins-2"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can a Bitpart bot be managed by multiple Admins?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Yes. At the end of the “Create your bot” process, the last step
            ("Use your Bot") gives you a passcode. A Bot Creator can share the
            passcode with those members of their team that would be
            administering the bot, referred to here as "Admins."
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            <Text as="span" fontWeight={700}>
              For Broadcast channel bots:
            </Text>{" "}
            The passcode you receive at the end of the Bot creation process must
            be used by whoever will be sending the broadcast messages in order
            for the bot to work.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            <Text as="span" fontWeight={700}>
              For Tipline, helpdesk, VPN, and eSIM bots:
            </Text>{" "}
            The passcode is optional to use. It allows for messages from Bot
            Users to be forwarded to another number (such as tips received via a
            tipline bot; or requests for extra support via the helpdesk, VPN, or
            eSIM bots). Forwarding may be particularly useful if you have
            multiple team members or if your bot has many people using it.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="forwarding-and-passcodes"
          marginTop={8}
          size="2xl"
        >
          <Trans>How can I set up forwarding? How do I use the passcode?</Trans>
        </Heading>
        <List.Root as="ol" marginInlineStart={4} marginTop={4}>
          <List.Item marginTop={2}>
            <Trans>Find the passcode by navigating to</Trans>{" "}
            <ClientOnly>
              <Link
                color={color}
                href={`${dashboard}/my-bots?lang=${i18n.locale}`}
                variant="underline"
              >
                <Trans>your dashboard</Trans>
              </Link>
            </ClientOnly>{" "}
            <Trans>and identifying your bot.</Trans>
            <Image marginTop={2} src="/screenshot-1.png" />
          </List.Item>
          <List.Item marginTop={4}>
            <Trans>
              Send a message over Signal to the Bot, with just the password.
            </Trans>
            <Image marginTop={2} src="/screenshot-2.png" />
          </List.Item>
          <List.Item marginTop={4}>
            <Trans>You should receive a confirmation from the bot.</Trans>
          </List.Item>
        </List.Root>
        <Text marginTop={4}>
          <Trans>
            Note that whichever Signal account you used to send the passcode to
            the bot is now identified by the Bitpart system as an Admin. This
            means that:
          </Trans>
        </Text>
        <List.Root marginInlineStart={4} marginTop={2}>
          <List.Item>
            <Trans>
              for a broadcast bot, any messages that the Signal account
              (connected by passcode) sends to the bot will be forwarded on to
              everyone who has signed up to the broadcast bot.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              for a tipline bot, any tips that are received will be forwarded to
              the Signal account (connected by passcode).
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              for a helpdesk, VPN, or eSIM bot, any requests to connect to human
              support or for help beyond the frequently asked questions will be
              forwarded to the Signal account.
            </Trans>
          </List.Item>
        </List.Root>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>How to remove forwarding / passcode:</Trans>
        </Heading>
        <List.Root as="ol" marginInlineStart={4}>
          <List.Item marginTop={2}>
            <Trans>
              From a Signal account that previously sent a passcode to the bot,
              send a message to the bot saying "Help".
            </Trans>
            <Image marginTop={2} src="/screenshot-3.png" />
          </List.Item>
          <List.Item marginTop={4}>
            <Trans>
              Follow instructions to Delete the conversation with the bot.
            </Trans>
          </List.Item>
          <List.Item marginTop={4}>
            <Trans>
              Deleting the conversation history deletes the passcode and
              Bitpart's recognition of this Signal account as an Admin.
            </Trans>
          </List.Item>
        </List.Root>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>How many accounts can use the passcode?</Trans>
        </Heading>
        <Text>
          <Trans>
            There are no limits to how many times a passcode can be used.
            Depending on your risk model, you may want multiple people to use
            the passcode (for instance, if you have a broadcast bot that you are
            using for an action and you anticipate that organizers may be
            detained).
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>How can I change the passcode?</Trans>
        </Heading>
        <Text>
          <Trans>
            Unfortunately, at this time you cannot reset or change a passcode,
            though this feature will be available soon. Remember, the passcode
            gives someone access to send out messages (broadcast bot) or receive
            messages (tipline, helpdesk, VPN & eSIM bots) from people using your
            bot.{" "}
            <Text as="span" fontWeight={700}>
              Please keep your passcode safe and private
            </Text>
            .
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          marginTop={8}
          size="md"
        >
          <Trans>How can I tell who has the passcode?</Trans>
        </Heading>
        <Text>
          <Trans>
            Unfortunately, at this time you cannot tell who has the passcode,
            beyond who you know you as a Bot Creator have distributed it to. We
            recommend erring on the side of caution and understanding the risks
            for your specific situation before sharing the passcode. Consider
            linking devices
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="#alternatives-to-passcode"
              variant="underline"
            >
              <Trans>(see below)</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>
            rather than using the passcode, as this will allow you to see which
            devices are linked through the Signal account.
          </Trans>
        </Text>
        <Heading
          as="h4"
          className={geistMono.className}
          id="alternatives-to-passcode"
          marginTop={8}
          size="md"
        >
          <Trans>Alternatives to passcode: linking devices</Trans>
        </Heading>
        <Text>
          <Trans>
            Alternatively, if you want multiple people on a team to view bot
            messages but don't necessarily want messages forwarded, you may want
            to consider linking a desktop or iPad version of Signal instead of
            using the passcode. This would involve using the linked device to
            see the messages that are being sent and received by the bot. You
            will then be able to see which devices are linked to the primary
            device in the Signal account settings, giving greater overview.
            Guidance on how to link a device can be found in Signal's support
            pages:
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://support.signal.org/hc/en-us/articles/360007320551-Linked-Devices"
              target="_blank"
              variant="underline"
            >
              <Trans>
                support.signal.org/hc/en-us/articles/360007320551-Linked-Devices
              </Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-delete-conversations"
          marginTop={8}
          size="2xl"
        >
          <Trans>How can I delete conversations?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            A person receiving messages from a Bitpart bot can delete
            conversations from Bitpart by entering "Delete" at any time and
            following the instructions (typically, they will simply be asked to
            confirm and enter "Delete" again). This deletes the record of there
            being a conversation from Bitpart's servers, but does not delete any
            data from either the bot's Signal account or the recipient's Signal
            account.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            To completely delete all records of the conversation, a recipient
            and a Bot Creator will both need to delete messages within their
            Signal accounts. If you're not sure how to do this,
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://support.signal.org/hc/en-us/articles/360007320491-Delete-messages-alerts-or-chats"
              target="_blank"
              variant="underline"
            >
              <Trans>Signal has instructions here</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>on how to Delete messages or chats.</Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-edit-text"
          marginTop={8}
          size="2xl"
        >
          <Trans>How can I edit the text in my bot?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Navigate to your Dashboard/My bots page. There you will see a list
            of the bots you have created. Click the "Edit" button on the bot
            your wish to edit. You will see the information you previously
            entered when creating the bot. Change the information you would like
            to edit, then confirm by pressing "Edit."
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-change-bot-name"
          marginTop={8}
          size="2xl"
        >
          <Trans>How can I change the bot name?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>Follow</Trans>{" "}
          <ClientOnly>
            <Link color={color} href="#how-can-i-edit-text" variant="underline">
              <Trans>the instructions above</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>on how to edit my bot to edit the name of your bot.</Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Remember that the profile name and profile picture on the Signal
            account that you use for you bot will be visible to everyone who
            interacts with it. Within the Signal app itself,
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="https://support.signal.org/hc/en-us/articles/360007059952-Edit-my-Profile"
              target="_blank"
              variant="underline"
            >
              <Trans>you can edit your profile</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-edit-text"
          marginTop={8}
          size="2xl"
        >
          <Trans>My bot is getting spammed. What can I do?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Just as you would if someone is spamming a Signal account, take
            actions within the Signal account that is connected to your bot. For
            instance, you may want to block the account that is spamming your
            bot, or block and report it.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            If you are concerned about any suspicious activity, please contact
            Bitpart’s support team at
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-i-use-my-device"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Can I use my own device to run a Bitpart bot that has been set up on
            a different device?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Yes. Your Bitpart bot will continue to work even if the device that
            the Signal account your bot is connected to is turned off. We
            recommend turning on your device at least once every 30 days to make
            sure that the Signal account running your bot is working. For better
            responsiveness and management, you may also wish to frequently check
            the Signal account your bot is connected to.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            After connecting the Signal account to your bot when creating your
            bot, you will use passcodes to send out broadcast messages from your
            own Signal account (in the case of a broadcast bot) or receive tips
            and support requests that Bitpart will forward to your own Signal
            account.
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="#forwarding-and-passcodes"
              variant="underline"
            >
              <Trans>(Please see how to use passcodes.)</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <Text marginTop={4}>
          <Trans>
            This means that during a protest or other action, the device with
            the Signal account that the bot is connected to can be left in a
            safe place - you do not need to take it with you.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Using the Signal account and device to which your bot is connected
            may be important for a number of reasons:
          </Trans>
        </Text>
        <List.Root marginInlineStart={4} marginTop={2}>
          <List.Item>
            <Trans>
              it is the only complete way to see who is engaging with your bot
              (such as who has opted in to receive your broadcasts, for
              example).
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              it is the only way to manage your Signal account's settings, such
              as profile and disappearing messages.
            </Trans>
          </List.Item>
          <List.Item>
            <Trans>
              it is how you can delete conversations and block users.
            </Trans>
          </List.Item>
        </List.Root>
        {/* RUNNING A BROADCAST CHANNEL */}
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="broacast-channel"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Running a broadcast channel</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="broadcast-channel-contacts"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Do I need to upload a list of contacts to create my broadcast
            channel?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            You cannot upload a list of contacts to the broadcast bot. Instead,
            you will have to share the Signal username or phone number to which
            your bot is connected, and individuals must actively opt in to your
            broadcast channel. Bitpart is designed this way to better protect
            your privacy, and that of your channel subscribers.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            You cannot see who is subscribed to your broadcast channel in the
            form of a 'list,' and Bitpart does not collect or store this data.
            You are able to see all conversations on the primary device (where
            you set up the Signal account you use for your bot) and any other
            linked devices.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="broadcast-channel-who-is-using-it"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            How can I see who is using my bot? How can I see who subscribed to
            my broadcast channel?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            You are able to see all bot conversations on the primary device
            (where you set up the Signal account you use for your bot) and any
            other linked devices. The conversations are not visible on the
            Bitpart site. There is no list of users (as Bitpart does not collect
            or store this information). The best way to see who has interacted
            with your bot is by checking the Signal account your bot uses on the
            primary device (i.e. a phone) or any other linked devices.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="broadcast-channel-remove"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            How can I remove someone who has signed up to receive messages from
            my broadcast channel?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            The only way to do this currently would be to use functionalities
            within Signal, such as blocking an account you do not want to
            receive messages from you.
          </Trans>
        </Text>
        {/* TROUBLESHOOTING */}
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="troubleshooting"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Troubleshooting</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="why-do-i-get-an-error-message"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Why do I get an error message when I try to connect my bot to the
            Signal account?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            This error can occur if the Signal account you are using is already
            connected to a bot. You can only use a Signal account for one bot at
            a time. Go to your dashboard to view your existing bots.
            Alternatively you can check the Signal account you are trying to use
            by messaging it.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Check the number of linked devices to the Signal account you want to
            use for the bot, to ensure you haven't reached the maximum.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-i-reset-password"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can I reset my password?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Yes, if your account has an email address. Use the{" "}
            <Link
              color={color}
              href={`${dashboard}/forgot-password?lang=${i18n.locale}`}
              variant="underline"
            >
              Forgot your password?
            </Link>{" "}
            link on the login page and we'll email you a link to choose a new
            password. Once you've confirmed an email address, reset links are
            only sent to that confirmed address. You can add or change your
            email address from your Settings page while logged in.
          </Trans>
        </Text>
        <Text marginTop={4}>
          <Trans>
            If your account doesn't have an email address, we can't reset your
            password. Please email us at
          </Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>{" "}
          <Trans>if you need help.</Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-contact-you"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            I have another issue or question, how can I contact you?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>Please email us at</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>
          <Trans>
            . We will respond within 48 hours on weekdays and aim to respond
            faster.
          </Trans>
        </Text>
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="deleting-closing"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Deleting / Closing a bot</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-i-turn-bot-off-on"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can I turn my bot off & on?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Currently you cannot turn your bot off and on. This feature has been
            requested in testing and is on our list to develop for future
            releases of Bitpart.
          </Trans>
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-delete-bot"
          marginTop={8}
          size="2xl"
        >
          <Trans>How can I delete my bot?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>First, navigate to</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href={`${dashboard}/my-bots?lang=${i18n.locale}`}
              variant="underline"
            >
              <Trans>"My Bots."</Trans>
            </Link>
          </ClientOnly>
        </Text>
        <Text marginTop={4}>
          <Trans>
            Then go to the Signal profile on the device which your bot was
            linked to. Navigate to "Settings", then "linked devices" and click
            on the bot and "unlink device". See detailed instructions on how to
            do this from Signal:
          </Trans>
          <ClientOnly>
            <Link
              color={color}
              href="https://support.signal.org/hc/en-us/articles/360007321111-Unlinking-devices"
              target="_blank"
              variant="underline"
            >
              <Trans>
                support.signal.org/hc/en-us/articles/360007321111-Unlinking-devices
              </Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-i-reuse-bot"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            Can I build a new bot on a Signal account I had previously used for
            a bot?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            You can delete a bot, and set up a new bot which uses the same
            number and Signal username. Please be mindful of who you might have
            already shared the number and Signal username with previously.
            Please note that when you delete a bot, it deletes all past
            conversations on the Bitpart server but not on the Signal account
            and device, unless you do this manually.
          </Trans>
        </Text>
        <ClientOnly>
          <Heading
            as="h2"
            borderBottom={`1px solid ${borderColor}`}
            className={geistMono.className}
            id="collaboration"
            marginBottom={2}
            marginTop={8}
            paddingBottom={2}
            size="2xl"
            textTransform="uppercase"
          >
            <Trans>Collaboration</Trans>
          </Heading>
        </ClientOnly>
        <Heading
          as="h3"
          className={geistMono.className}
          id="can-we-collaborate"
          marginTop={8}
          size="2xl"
        >
          <Trans>Can we collaborate on building Bitpart?</Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>
            Bitpart is an open source project and we welcome contributions. You
            can find
          </Trans>
          <ClientOnly>
            <Link
              color={color}
              href="https://github.com/throneless-tech/bitpart"
              target="_blank"
              variant="underline"
            >
              <Trans>Bitpart on Github</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
        <Heading
          as="h3"
          className={geistMono.className}
          id="how-can-i-contact-you-code"
          marginTop={8}
          size="2xl"
        >
          <Trans>
            I’ve reviewed Bitpart’s code and have an idea / a report / a
            question. How can I contact you?
          </Trans>
        </Heading>
        <Text marginTop={4}>
          <Trans>Please email us at</Trans>{" "}
          <ClientOnly>
            <Link
              color={color}
              href="mailto:contact@bitp.art"
              variant="underline"
            >
              <Trans>contact@bitp.art</Trans>
            </Link>
          </ClientOnly>
          .
        </Text>
      </Container>
      <Footer color={color} />
    </Box>
  );
}
