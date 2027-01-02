import type { SignatureExample } from "@/data/signatures"

type Client = "outlook" | "gmail" | "mobile"

const CLIENT_LABEL: Record<Client, string> = {
  outlook: "Outlook · New message",
  gmail: "Gmail · Compose",
  mobile: "Mobile mail",
}

export function SignatureHtml({
  sig,
  compact = false,
}: {
  sig: SignatureExample
  compact?: boolean
}) {
  const photo = compact ? 44 : 64
  const logoW = compact ? 132 : 168
  return (
    <table
      className="sig-table"
      cellPadding={0}
      cellSpacing={0}
      role="presentation"
      style={{
        borderCollapse: "collapse",
        fontFamily: "Arial, Helvetica, sans-serif",
        color: "#1B2420",
        width: compact ? "100%" : undefined,
        maxWidth: "100%",
      }}
    >
      <tbody>
        <tr>
          <td style={{ padding: "0 0 10px" }}>
            <img src={sig.logo} width={logoW} alt="" style={{ display: "block", border: 0, maxWidth: "100%", height: "auto" }} />
          </td>
        </tr>
        <tr>
          <td>
            <table cellPadding={0} cellSpacing={0} role="presentation" style={{ borderCollapse: "collapse" }}>
              <tbody>
                <tr>
                  <td width={photo} style={{ width: photo, padding: "0 12px 0 0", verticalAlign: "top" }}>
                    <img
                      src={sig.photo}
                      width={photo}
                      height={photo}
                      alt={`Fictional portrait of ${sig.person}`}
                      style={{ display: "block", border: 0, borderRadius: "50%" }}
                    />
                  </td>
                  <td style={{ verticalAlign: "top", borderLeft: `3px solid ${sig.brand}`, paddingLeft: 12 }}>
                    <div style={{ fontSize: compact ? 15 : 17, fontWeight: 700, color: sig.brand }}>{sig.person}</div>
                    <div style={{ fontSize: 13, paddingTop: 2 }}>
                      {sig.title} · {sig.company}
                    </div>
                    <div style={{ fontSize: 12, paddingTop: 6, wordBreak: "break-word" }}>
                      {sig.email}
                      <br />
                      {sig.phone}
                    </div>
                    <div style={{ paddingTop: 8 }}>
                      <img src="/assets/signatures/icon-web.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block", marginRight: 4 }} />
                      <img src="/assets/signatures/icon-in.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block", marginRight: 4 }} />
                      <img src="/assets/signatures/icon-x.png" width={22} height={22} alt="" style={{ border: 0, display: "inline-block" }} />
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </td>
        </tr>
        <tr>
          <td style={{ paddingTop: 12 }}>
            <img src={sig.banner} width={compact ? 220 : 420} alt={sig.bannerAlt} style={{ display: "block", border: 0, maxWidth: "100%", height: "auto" }} />
          </td>
        </tr>
        {sig.legal ? (
          <tr>
            <td style={{ paddingTop: 10, fontSize: 11, color: "#5d6b64", lineHeight: 1.4 }}>{sig.legal}</td>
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
      <div className="border-b border-border bg-mist px-3 py-2 text-xs text-slate">{CLIENT_LABEL[client]}</div>
      <div className="bg-[#f7f6f3] px-3 py-3 text-sm text-slate">Thanks for the time today. I’ll send the notes after standup.</div>
      <div className="overflow-x-auto bg-white p-4">
        <SignatureHtml sig={sig} compact={client === "mobile"} />
      </div>
    </div>
  )
}
