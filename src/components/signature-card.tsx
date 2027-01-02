import type { SignatureExample } from "@/data/signatures"

type Client = "outlook" | "gmail" | "mobile"

const CLIENT_LABEL: Record<Client, string> = {
  outlook: "Outlook · New message",
  gmail: "Gmail · Compose",
  mobile: "Mobile mail",
}

const SIGNATURE_WIDTH = 480

function ContactRow({
  icon,
  children,
}: {
  icon: string
  children: string
}) {
  return (
    <tr>
      <td width={22} style={{ width: 22, padding: "3px 8px 3px 0", verticalAlign: "middle" }}>
        <img src={icon} width={16} height={16} alt="" style={{ display: "block", border: 0, width: 16, height: 16 }} />
      </td>
      <td style={{ padding: "2px 0", verticalAlign: "middle", fontSize: 12, lineHeight: "16px", color: "#3E4A45" }}>
        {children}
      </td>
    </tr>
  )
}

export function SignatureHtml({
  sig,
  compact = false,
}: {
  sig: SignatureExample
  compact?: boolean
}) {
  const photo = compact ? 52 : 68
  const nameSize = compact ? 15 : 18
  return (
    <table
      className="sig-table"
      cellPadding={0}
      cellSpacing={0}
      role="presentation"
      width="100%"
      style={{
        borderCollapse: "collapse",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#1B2420",
        width: "100%",
        maxWidth: compact ? 280 : SIGNATURE_WIDTH,
      }}
    >
      <tbody>
        <tr>
          <td style={{ padding: "0 0 12px" }}>
            <img
              src={sig.logo}
              alt=""
              width={compact ? 132 : 168}
              style={{ display: "block", border: 0, width: compact ? 132 : 168, maxWidth: "100%", height: "auto" }}
            />
          </td>
        </tr>
        <tr>
          <td>
            <table cellPadding={0} cellSpacing={0} role="presentation" width="100%" style={{ borderCollapse: "collapse", width: "100%" }}>
              <tbody>
                <tr>
                  <td width={photo} style={{ width: photo, padding: "0 12px 0 0", verticalAlign: "top" }}>
                    <img
                      src={sig.photo}
                      width={photo}
                      height={photo}
                      alt={`Fictional portrait of ${sig.person}`}
                      style={{ display: "block", border: 0, borderRadius: "50%", width: photo, height: photo }}
                    />
                  </td>
                  <td style={{ verticalAlign: "top", borderLeft: `2px solid ${sig.brand}`, paddingLeft: 12 }}>
                    <div style={{ fontSize: nameSize, lineHeight: 1.2, fontWeight: 700, color: sig.brand }}>{sig.person}</div>
                    <div style={{ fontSize: compact ? 12 : 13, lineHeight: 1.35, paddingTop: 3, color: "#1B2420" }}>{sig.title}</div>
                    <div style={{ fontSize: 12, lineHeight: 1.35, paddingTop: 1, color: "#5C6662" }}>{sig.company}</div>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td style={{ paddingTop: 12 }}>
            <table cellPadding={0} cellSpacing={0} role="presentation" width="100%" style={{ borderCollapse: "collapse", width: "100%" }}>
              <tbody>
                <tr>
                  <td style={{ borderTop: `2px solid ${sig.brand}`, fontSize: 0, lineHeight: 0, height: 2 }}>&nbsp;</td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td style={{ paddingTop: 10 }}>
            <table cellPadding={0} cellSpacing={0} role="presentation" style={{ borderCollapse: "collapse" }}>
              <tbody>
                <ContactRow icon="/assets/signatures/icon-mail.png">{sig.email}</ContactRow>
                <ContactRow icon="/assets/signatures/icon-phone.png">{sig.phone}</ContactRow>
                <ContactRow icon="/assets/signatures/icon-web.png">{sig.website}</ContactRow>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td style={{ paddingTop: 10 }}>
            <img src="/assets/signatures/icon-in.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block", marginRight: 6 }} />
            <img src="/assets/signatures/icon-x.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block", marginRight: 6 }} />
            <img src="/assets/signatures/icon-web.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block" }} />
          </td>
        </tr>
        <tr>
          <td style={{ paddingTop: 12 }}>
            <img
              src={sig.banner}
              width={compact ? 280 : SIGNATURE_WIDTH}
              alt={sig.bannerAlt}
              style={{ display: "block", border: 0, width: "100%", maxWidth: "100%", height: "auto", borderRadius: 8 }}
            />
          </td>
        </tr>
        {sig.legal ? (
          <tr>
            <td style={{ paddingTop: 10, fontSize: 11, color: "#5d6b64", lineHeight: 1.45 }}>{sig.legal}</td>
          </tr>
        ) : null}
      </tbody>
    </table>
  )
}

export function ClientFrame({
  sig,
  client,
}: {
  sig: SignatureExample
  client: Client
}) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-border bg-white">
      <div className="flex items-center gap-2 border-b border-border bg-mist px-3 py-2">
        <span className="size-2 rounded-full bg-[#d9d6cf]" />
        <span className="size-2 rounded-full bg-[#d9d6cf]" />
        <span className="size-2 rounded-full bg-[#d9d6cf]" />
        <span className="ml-1 text-xs text-slate">{CLIENT_LABEL[client]}</span>
      </div>
      <div className="border-b border-border px-4 py-3">
        <p className="text-sm font-medium text-ink">Notes from today</p>
        <p className="mt-1 text-xs text-slate">From {sig.person}</p>
      </div>
      <div className="bg-white px-4 py-3 text-sm leading-6 text-slate">Thanks for the time today. I’ll send the notes after standup.</div>
      <div className="overflow-x-auto bg-white px-4 pb-4">
        <SignatureHtml sig={sig} compact={client === "mobile"} />
      </div>
    </div>
  )
}
