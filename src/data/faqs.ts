export type FaqItem = readonly [question: string, answer: string]

export const FAQS: Record<"home" | "cost" | "compare" | "start", readonly FaqItem[]> = {
  home: [
  ["Do employees have to do anything?", "There’s nothing for them to copy or paste. In Gmail, you approve an update and their signature changes for them. In Outlook, their signature appears when they start writing."],
  ["Can someone change their signature?", "Nobody can change your company design. As with any email, a person can still edit the text in front of them before they press send, and Gmail lets people open their own settings. You can send out the approved version again whenever you need to."],
  ["Will it work on phones?", "Yes. SignOps signatures are supported in the Outlook and Gmail apps on phones, and every design can be previewed at phone size before it goes out."],
  ["Does our email pass through SignOps?", "No. SignOps runs on your own systems, and your email keeps going straight from your Microsoft or Google account to your customer."],
  ["What does it cost?", "SignOps is free for one company, with no per-person fee. You pay your own provider to run it, and for setup help if you need it."],
  ["Do we need technical help to set it up?", "Yes, for the first setup. Someone comfortable with your company’s email accounts should follow our guide. After that, you can update designs on screen, without any code."],
],
  cost: [
              ["Is there a catch?", "You run SignOps yourself, so there’s a provider to pay and someone needs to keep it up to date. We don’t include a support team. If you want a company to handle all of that, Exclaimer may suit you better."],
              ["Will it stop being free?", "SignOps promises that the version for a single company stays free. Pro will add extras for businesses that want them."],
              ["How much is Pro?", "Pro isn’t on sale yet, so there’s no price to share."],
            ],
  compare: [
    ["Is SignOps a good Exclaimer alternative?", "It can be, if you want one consistent company signature without paying per person and you’re happy to run it yourself. If you need the signature in every email app, not only Outlook and Gmail, or you need security certificates or campaign results today, Exclaimer is the stronger fit."],
    ["Can we switch from Exclaimer?", "Yes. You’d recreate your design in SignOps, bring in your people and try it with a small group before you turn the other service off. There isn’t an automatic way to move designs across."],
    ["Does SignOps do everything Exclaimer does?", "No. SignOps covers the essentials: one locked design, accurate details, different teams and brands, banners and legal wording. Scheduled campaigns and click results are planned for Pro."],
  ],
  start: [
    ["How long does setup take?", "It depends on your provider, how many people you have and how quickly you settle on a design. Starting with five colleagues is the fastest way to see a real result."],
    ["Can I manage this without a technical background?", "You can lead it. Someone technical should do the first setup. After that, designs, banners and wording are changed on screen."],
    ["What happens when somebody joins or leaves?", "SignOps works from your company’s list of people. Add a new person there and their details are ready for your company design. When someone leaves, their email account is still closed by you in the usual way."],
  ],
}
