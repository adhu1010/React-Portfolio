import React from "react";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Img,
  Row,
  Column,
  Link,
} from "@react-email/components";

import { selfData } from "@/constant";

interface EmailTemplateProps {
  userName: string;
  contactReason: string;
  userMessage: string;
}

export function EmailTemplate({
  userName,
  contactReason,
  userMessage,
}: EmailTemplateProps) {
  const socials = [
    {
      name: "GitHub",
      url: `https://github.com/${selfData.socials_username.github}`,
      icon: "https://cdn-icons-png.flaticon.com/512/733/733553.png",
    },
    {
      name: "LinkedIn",
      url: `https://linkedin.com/in/${selfData.socials_username.linkedin}`,
      icon: "https://cdn-icons-png.flaticon.com/512/145/145807.png",
    },
    {
      name: "LeetCode",
      url: `https://leetcode.com/${selfData.socials_username.leetcode}`,
      icon: "https://cdn.iconscout.com/icon/free/png-256/leetcode-3521542-2944960.png",
    },
    {
      name: "X",
      url: `https://x.com/${selfData.socials_username.twitter}`,
      icon: "https://cdn-icons-png.flaticon.com/512/5968/5968830.png",
    },
  ];

  return (
    <Html>
      <Head />
      <Body style={main}>
        <Container style={container}>
          <Section style={header}>
            <Row>
              <Column style={{ width: "44px" }}>
                <Img
                  src="https://adhwaith.vercel.app/images/logo.png"
                  alt="Adhwaith K P Logo"
                  width="36"
                  height="36"
                />
              </Column>
              <Column>
                <Text style={brandText}>{selfData.name}</Text>
                <Text style={brandSub}>{selfData.jobTitle}</Text>
              </Column>
            </Row>
          </Section>

          <Section style={card}>
            <Text style={heading}>Hi {userName},</Text>
            <Text style={text}>
              Thanks for reaching out through my portfolio. I&apos;ve received
              your message and will get back to you as soon as possible.
            </Text>

            <Text style={label}>Reason</Text>
            <Text style={value}>{contactReason}</Text>

            <Text style={label}>Your Message</Text>
            <pre style={codeBlock}>{userMessage}</pre>

            <Text style={text}>
              Best regards,
              <br />
              <strong>{selfData.name}</strong>
              <br />
              {selfData.email}
            </Text>
          </Section>

          <Section style={socialSection}>
            <table style={socialTable}>
              <tbody>
                <tr>
                  {socials.map((social) => (
                    <td key={social.name} style={socialIconCol}>
                      <Link href={social.url}>
                        <Img
                          src={social.icon}
                          alt={social.name}
                          width="22"
                          height="22"
                        />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
            <Text style={footerText}>
              You received this confirmation because you submitted the contact
              form at adhwaith.vercel.app.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const main: React.CSSProperties = {
  backgroundColor: "#0a0a0a",
  padding: "36px 16px",
  fontFamily: "'Inter', 'Helvetica Neue', Helvetica, Arial, sans-serif",
  color: "#e2e8f0",
  lineHeight: "1.6",
};

const container: React.CSSProperties = {
  maxWidth: "560px",
  margin: "0 auto",
};

const header: React.CSSProperties = {
  marginBottom: "24px",
};

const brandText: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "bold",
  color: "#f8fafc",
  margin: "0",
};

const brandSub: React.CSSProperties = {
  fontSize: "12px",
  color: "#d4d4d4",
  margin: "2px 0 0 0",
};

const card: React.CSSProperties = {
  backgroundColor: "#141414",
  border: "1px solid #262626",
  borderRadius: "14px",
  padding: "28px",
};

const heading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: "bold",
  color: "#f8fafc",
  margin: "0 0 12px 0",
};

const text: React.CSSProperties = {
  fontSize: "14px",
  color: "#cbd5e1",
  margin: "0 0 16px 0",
};

const label: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "bold",
  textTransform: "uppercase",
  letterSpacing: "0.08em",
  color: "#d4d4d4",
  margin: "16px 0 4px 0",
};

const value: React.CSSProperties = {
  fontSize: "14px",
  color: "#f1f5f9",
  margin: "0 0 8px 0",
};

const codeBlock: React.CSSProperties = {
  backgroundColor: "#0a0a0a",
  border: "1px solid #262626",
  padding: "14px",
  borderRadius: "8px",
  fontFamily: "monospace",
  fontSize: "13px",
  whiteSpace: "pre-wrap",
  lineHeight: "1.5",
  color: "#e2e8f0",
  margin: "4px 0 20px 0",
};

const socialSection: React.CSSProperties = {
  marginTop: "24px",
  textAlign: "center",
};

const socialTable: React.CSSProperties = {
  margin: "0 auto",
  borderSpacing: "10px",
  borderCollapse: "separate",
};

const socialIconCol: React.CSSProperties = {
  backgroundColor: "#141414",
  border: "1px solid #262626",
  padding: "8px",
  borderRadius: "8px",
};

const footerText: React.CSSProperties = {
  fontSize: "12px",
  marginTop: "12px",
  color: "#64748b",
};
