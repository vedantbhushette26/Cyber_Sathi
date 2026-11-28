import { Difficulty, ScenarioType } from '@prisma/client';

export interface SeedScenario {
  title: string;
  type: ScenarioType;
  difficulty: Difficulty;
  isPhishing: boolean;
  explanation: string;
  content: Record<string, unknown>;
  suspiciousElements: {
    id: string;
    target: string;
    label: string;
    explanation: string;
  }[];
}

export const WHATSAPP_SCENARIOS: SeedScenario[] = [
  {
    title: 'CEO Urgent Gift Card Request',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Business Executive impersonation on WhatsApp uses an unfamiliar phone number with the CEO\'s name and photo, claiming to be stuck in a meeting and asking for untraceable gift cards.',
    content: {
      senderName: 'Vikram Mehta (CEO)',
      senderPhone: '+91 98201 77412 (Unknown Number)',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Hi, I am stuck in a board meeting and cannot take calls right now. Are you at your desk?',
          time: '10:12 AM',
        },
        {
          sender: 'me',
          text: 'Yes sir, I am available.',
          time: '10:13 AM',
        },
        {
          sender: 'them',
          text: 'I need an urgent favor. Please buy 5 Amazon Pay gift cards worth ₹5,000 each and send the codes here in 15 minutes. I will reimburse you by evening. Keep this confidential.',
          time: '10:14 AM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'unknown_num',
        target: '+91 98201 77412 (Unknown Number)',
        label: 'Unverified Personal Number',
        explanation: 'Scammers create WhatsApp accounts with your boss\'s name using a new unknown number.',
      },
      {
        id: 'gift_cards',
        target: '5 Amazon Pay gift cards worth ₹5,000 each',
        label: 'Gift Card Payment Demand',
        explanation: 'Legitimate executives never ask staff to buy gift cards and share redemption codes over WhatsApp.',
      },
      {
        id: 'confidential_urgency',
        target: 'Keep this confidential',
        label: 'Secrecy & 15-Minute Urgency',
        explanation: 'Telling you not to verify with others prevents you from calling the real CEO or finance team.',
      },
    ],
  },
  {
    title: 'Fake SBI KYC Account Suspension',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'State Bank of India never sends APK files or third-party KYC links on WhatsApp. Look closely at the unofficial domain and fear-inducing suspension threat.',
    content: {
      senderName: 'SBI YONO Support Desk',
      senderPhone: '+91 70441 99203',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Dear Valued Customer, your SBI YONO NetBanking will be permanently blocked today at 6 PM due to pending PAN KYC.\n\nUpdate immediately using our official link:\nhttps://sbi-kyc-update-portal.in/verify\n\nDo not ignore or your balance will be frozen.',
          time: '11:05 AM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'fake_sbi_link',
        target: 'https://sbi-kyc-update-portal.in/verify',
        label: 'Fake SBI Domain',
        explanation: 'Official SBI domains end in sbi.co.in or onlinesbi.sbi, never sbi-kyc-update-portal.in.',
      },
      {
        id: 'freeze_threat',
        target: 'permanently blocked today at 6 PM',
        label: 'Same-Day Account Freeze Threat',
        explanation: 'Creates panic so victims enter NetBanking passwords and OTPs on the phishing site.',
      },
      {
        id: 'personal_mobile',
        target: '+91 70441 99203',
        label: '10-Digit Personal Mobile Number',
        explanation: 'Banks do not send KYC notices from random 10-digit personal mobile numbers.',
      },
    ],
  },
  {
    title: 'Part-Time YouTube Like & Earn Task Scam',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Task scams hook victims with small initial payouts for liking YouTube videos, then move them to Telegram and demand "prepaid merchant deposits" that can never be withdrawn.',
    content: {
      senderName: 'Priya HR (Media Partner)',
      senderPhone: '+44 7418 902311',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Hello! We are recruiting part-time reviewers. Simply like 3 YouTube videos from home and earn ₹150 per task (₹3,000–₹8,000 daily)!\n\nNo experience needed. Join our Telegram receptionist now to claim your ₹150 welcome bonus: t.me/yt_task_payout_desk',
          time: '01:20 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'foreign_num',
        target: '+44 7418 902311',
        label: 'Foreign Unverified Number',
        explanation: 'Task scammers frequently message Indian users from foreign VoIP or international numbers.',
      },
      {
        id: 'unrealistic_pay',
        target: '₹3,000–₹8,000 daily',
        label: 'Unrealistic Daily Pay for Liking Videos',
        explanation: 'No legitimate marketing agency pays thousands of rupees daily just for clicking Like on YouTube.',
      },
      {
        id: 'telegram_redirect',
        target: 't.me/yt_task_payout_desk',
        label: 'Telegram Channel Redirect',
        explanation: 'Moving victims to Telegram hides the scam from WhatsApp moderation and leads to prepaid task traps.',
      },
    ],
  },
  {
    title: 'Fake Relative Medical Emergency Request',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Scammers impersonate a relative or friend from a "new number" claiming a sudden medical or travel emergency and asking for money to a stranger\'s UPI ID.',
    content: {
      senderName: 'Rohan Uncle (New Number)',
      senderPhone: '+91 81092 44318',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Beta, my main phone fell and broke so I am messaging from a friend\'s number. I am at City Hospital for an urgent billing issue and my card is not working.',
          time: '03:18 PM',
        },
        {
          sender: 'them',
          text: 'Please transfer ₹18,500 immediately to this hospital staff UPI ID: help.desk88@ybl. Do not call right now, doctor is inside. I will return tonight.',
          time: '03:19 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'broken_phone_excuse',
        target: 'messaging from a friend\'s number',
        label: 'New Number Excuse',
        explanation: 'Attackers always invent a reason why they are not texting from your relative\'s saved contact.',
      },
      {
        id: 'stranger_upi',
        target: 'help.desk88@ybl',
        label: 'Unverified Personal UPI ID',
        explanation: 'Real hospitals issue official receipts and merchant handles, not generic personal @ybl handles.',
      },
      {
        id: 'no_call_rule',
        target: 'Do not call right now',
        label: 'Blocking Voice Verification',
        explanation: 'Always call the relative\'s original saved number before sending any emergency money.',
      },
    ],
  },
  {
    title: 'KBC WhatsApp Lottery ₹25 Lakh Win',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Kaun Banega Crorepati does not run WhatsApp lucky draws. Scammers demand "tax" or "file processing fees" before releasing a non-existent prize.',
    content: {
      senderName: 'KBC Head Office Mumbai',
      senderPhone: '+92 301 5548921',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'CONGRATULATIONS! Your WhatsApp number has won ₹25,00,000 in the KBC All India Sim Card Lucky Draw 2026 (Ticket #KBC-7741).\n\nTo release your lottery cheque, contact Manager Rana Pratap and deposit ₹8,500 refundable RBI clearance tax today.',
          time: '04:40 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'intl_code',
        target: '+92 301 5548921',
        label: 'Non-Indian Country Code (+92)',
        explanation: 'The message claims to be KBC Mumbai Head Office while using a +92 international phone number.',
      },
      {
        id: 'lottery_win',
        target: 'won ₹25,00,000 in the KBC All India Sim Card Lucky Draw',
        label: 'Unsolicited Lottery Claim',
        explanation: 'You cannot win a lottery you never entered; KBC has repeatedly warned against WhatsApp lottery scams.',
      },
      {
        id: 'clearance_tax',
        target: 'deposit ₹8,500 refundable RBI clearance tax',
        label: 'Upfront Fee to Claim Prize',
        explanation: 'Real prizes never require paying upfront "clearance taxes" to personal accounts.',
      },
    ],
  },
  {
    title: 'Fake Infosys HR Direct Offer on WhatsApp',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Major IT companies like Infosys recruit through their official careers portal and corporate email addresses, never via WhatsApp demanding laptop security deposits.',
    content: {
      senderName: 'Infosys Talent Acquisition',
      senderPhone: '+91 93112 66402',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Congratulations! Your resume is shortlisted for Infosys WFH Software Associate (Salary: ₹72,000/month). No technical interview needed.\n\nReply YES and pay ₹2,499 refundable MacBook security deposit to confirm onboarding before 5 PM.',
          time: '02:10 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'no_interview',
        target: 'No technical interview needed',
        label: 'No-Interview Job Offer',
        explanation: 'Reputed IT firms always conduct structured technical and HR interviews.',
      },
      {
        id: 'laptop_deposit',
        target: 'pay ₹2,499 refundable MacBook security deposit',
        label: 'Security Deposit Demand',
        explanation: 'Legitimate employers never charge candidates for company laptops or onboarding.',
      },
    ],
  },
  {
    title: 'Sent Money By Mistake Return Scam',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.HARD,
    isPhishing: true,
    explanation:
      'Fraudsters send a fake SMS or edited WhatsApp screenshot showing ₹15,000 credited to your account, then pressure you to send the money back before you check your actual bank app.',
    content: {
      senderName: 'Suresh Kumar',
      senderPhone: '+91 99104 33812',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Brother, by mistake I just UPI transferred ₹15,000 to your number instead of my brother\'s! Here is the receipt: TXN #40291822 CREDITED ₹15,000.',
          time: '05:01 PM',
        },
        {
          sender: 'them',
          text: 'My mother is in ICU, please send ₹14,500 back right now to +91 99104 33812 and keep ₹500 for your trouble. Hurry please!',
          time: '05:02 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'fake_receipt',
        target: 'TXN #40291822 CREDITED ₹15,000',
        label: 'Unverified Text Receipt',
        explanation: 'Never trust a forwarded text or screenshot—always open your official bank/UPI app and check your actual balance.',
      },
      {
        id: 'keep_500_bait',
        target: 'keep ₹500 for your trouble',
        label: 'Sympathy + Reward Bait',
        explanation: 'Offering a small reward while rushing you with an ICU story is a psychological trick to stop you from checking your bank statement.',
      },
    ],
  },
  {
    title: 'Fake Paytm Helpline Screen-Share Scam',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Impersonating customer support and asking victims to install remote desktop apps (AnyDesk, QuickSupport) lets attackers watch your screen, steal banking PINs, and read OTPs.',
    content: {
      senderName: 'Paytm Official Care ✅',
      senderPhone: '+91 88512 00914',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Hello, regarding your Paytm Wallet KYC freeze: please download "AnyDesk Remote" from Play Store and share the 9-digit screen code with our executive so we can complete verification in 2 minutes.',
          time: '06:15 PM',
        },
      ],
    },
    suspiciousElements: [
      {
        id: 'fake_emoji_tick',
        target: 'Paytm Official Care ✅',
        label: 'Fake Emoji Checkmark in Name',
        explanation: 'Scammers type a green checkmark emoji into their display name to mimic a real WhatsApp Business verified badge.',
      },
      {
        id: 'anydesk_request',
        target: 'download "AnyDesk Remote" from Play Store and share the 9-digit screen code',
        label: 'Remote Screen-Sharing Request',
        explanation: 'Customer support never needs remote access to your phone screen; sharing AnyDesk codes hands full control to scammers.',
      },
    ],
  },
  {
    title: 'Official HDFC Bank Transaction Alert',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a legitimate notification from a verified official bank WhatsApp Business account. It contains no external links, does not ask for OTP or PIN, and advises you to call the official number printed on your card if unauthorized.',
    content: {
      senderName: 'HDFC Bank',
      senderPhone: 'Official Business Account',
      verifiedBadge: true,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'HDFC Bank Alert: INR 650.00 debited from A/c **4821 on 28-Nov-26 via UPI to Metro Rail Corp (Ref 6332194012).\n\nIf not done by you, block your card immediately inside the HDFC MobileBanking App or call 1800-202-6161. HDFC Bank never asks for OTP or PIN.',
          time: '09:30 AM',
        },
      ],
    },
    suspiciousElements: [],
  },
  {
    title: 'Friend Sharing Personal UPI ID for Dinner Split',
    type: ScenarioType.WHATSAPP,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a normal conversation with a saved contact referencing a shared dinner, using a regular personal UPI ID, and without any urgency, threats, or suspicious links.',
    content: {
      senderName: 'Aarav Patel',
      senderPhone: '+91 98111 22334',
      verifiedBadge: false,
      date: 'Today',
      messages: [
        {
          sender: 'them',
          text: 'Hey! Total bill last night at Cafe Spice came to ₹1,800, so ₹600 each.',
          time: '11:40 AM',
        },
        {
          sender: 'me',
          text: 'Cool, send me your UPI ID.',
          time: '11:42 AM',
        },
        {
          sender: 'them',
          text: 'Sure, it is aarav.patel@okicici — pay whenever you get time today!',
          time: '11:43 AM',
        },
      ],
    },
    suspiciousElements: [],
  },
];

export const UPI_SCENARIOS: SeedScenario[] = [
  {
    title: 'Fake OLX Refund Collect Request',
    type: ScenarioType.UPI,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'On UPI, you NEVER enter your UPI PIN to receive money or a refund. A "Collect Request" deducts money from your bank account when you tap Pay and enter your PIN.',
    content: {
      upiApp: 'GPay',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'OLX Refund Automated Desk',
      upiId: 'olx.refund.credit@okaxis',
      upiAmount: '₹4,500',
      upiNote: 'Refund Credit #OLX-4491 — Enter UPI PIN to receive ₹4,500 into your bank account',
      upiActionLabel: 'Pay & Receive Refund',
      upiWarningBanner: 'Paying this collect request will debit ₹4,500 from your bank.',
    },
    suspiciousElements: [
      {
        id: 'pin_for_refund',
        target: 'Enter UPI PIN to receive ₹4,500',
        label: 'UPI PIN Demanded to Receive Money',
        explanation: 'Entering a UPI PIN ALWAYS sends money out of your account—it is never required to receive a refund.',
      },
      {
        id: 'pay_receive_label',
        target: 'Pay & Receive Refund',
        label: 'Contradictory Collect Action',
        explanation: 'Scammers disguise a debit collect request as a "refund credit".',
      },
    ],
  },
  {
    title: 'Tampered Shop Counter QR Code Scam',
    type: ScenarioType.UPI,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Fraudsters paste their own QR sticker over a real shop\'s QR standee. Always verify that the recipient name displayed in your UPI app matches the store name before entering your PIN.',
    content: {
      upiApp: 'PhonePe',
      upiMode: 'QR_SCAN',
      upiSenderName: 'Raju Kumar (Individual)',
      upiId: 'raju.personal99@ybl',
      upiAmount: '₹850',
      upiNote: 'Scanned at: Sharma Medical Store counter',
      upiActionLabel: 'Proceed to Pay',
      upiWarningBanner: 'Payee name "Raju Kumar (Individual)" does not match "Sharma Medical Store".',
    },
    suspiciousElements: [
      {
        id: 'mismatch_name',
        target: 'Raju Kumar (Individual)',
        label: 'Payee Name Mismatch',
        explanation: 'You scanned a QR at Sharma Medical Store, yet the UPI app shows an unrelated individual\'s name.',
      },
      {
        id: 'personal_ybl',
        target: 'raju.personal99@ybl',
        label: 'Personal Handle Instead of Merchant',
        explanation: 'A pasted sticker QR redirects customer payments to a scammer\'s personal account.',
      },
    ],
  },
  {
    title: 'Cashback Reward Requiring UPI PIN',
    type: ScenarioType.UPI,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Legitimate PhonePe/GPay cashback is credited automatically into your bank or wallet. Any notification asking you to approve a collect request with your UPI PIN to claim cashback is a scam.',
    content: {
      upiApp: 'PhonePe',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'PhonePe Diwali Rewards',
      upiId: 'rewards.claim77@axl',
      upiAmount: '₹1,999',
      upiNote: 'Congratulations! Approve & enter UPI PIN to claim ₹1,999 scratch card reward',
      upiActionLabel: 'Claim ₹1,999',
    },
    suspiciousElements: [
      {
        id: 'pin_for_cashback',
        target: 'Approve & enter UPI PIN to claim ₹1,999 scratch card reward',
        label: 'PIN Asked for Cashback',
        explanation: 'Approving a collect request with your PIN transfers ₹1,999 from you to the scammer.',
      },
      {
        id: 'fake_rewards_upi',
        target: 'rewards.claim77@axl',
        label: 'Unofficial Random UPI Handle',
        explanation: 'PhonePe never sends cashback via random @axl collect handles.',
      },
    ],
  },
  {
    title: 'Fake Electricity Bill Disconnection Collect',
    type: ScenarioType.UPI,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Scammers pose as electricity board officers threatening power disconnection tonight unless you approve an urgent UPI collect request to a personal-looking UPI ID.',
    content: {
      upiApp: 'GPay',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'Electricity Disconnection Officer',
      upiId: 'msedcl.officer24@oksbi',
      upiAmount: '₹2,450',
      upiNote: 'URGENT: Pay ₹2,450 within 30 mins or meter will be disconnected tonight',
      upiActionLabel: 'Pay Now',
    },
    suspiciousElements: [
      {
        id: 'fake_officer_id',
        target: 'msedcl.officer24@oksbi',
        label: 'Personal Officer UPI Handle',
        explanation: 'Official electricity utilities use verified BBPS billers inside your UPI app, never officer handles.',
      },
      {
        id: 'disconnection_threat',
        target: 'meter will be disconnected tonight',
        label: 'Immediate Disconnection Threat',
        explanation: 'Urgent night-time cutoff threats are used to stop victims from checking their official electricity app.',
      },
    ],
  },
  {
    title: '₹1 Bank Verification Test Transaction Scam',
    type: ScenarioType.UPI,
    difficulty: Difficulty.HARD,
    isPhishing: true,
    explanation:
      'Attackers on OLX/Quikr ask sellers to approve a "₹1 test transaction" to verify their bank account, then follow up with a ₹25,000 collect request hoping the victim enters their PIN out of habit.',
    content: {
      upiApp: 'PhonePe',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'Capt. Vikram (OLX Buyer)',
      upiId: 'army.buyer.pay@ybl',
      upiAmount: '₹1',
      upiNote: 'Paying ₹1 test transfer — enter PIN to verify your account before I transfer ₹25,000',
      upiActionLabel: 'Verify & Accept',
    },
    suspiciousElements: [
      {
        id: 'test_pin_trick',
        target: 'enter PIN to verify your account',
        label: '₹1 PIN Verification Trap',
        explanation: 'Buyers never need you to enter your UPI PIN to verify your account before paying you.',
      },
      {
        id: 'army_impersonation',
        target: 'Capt. Vikram (OLX Buyer)',
        label: 'Armed Forces Impersonation',
        explanation: 'A notorious OLX scam pattern impersonates defence personnel to gain instant trust.',
      },
    ],
  },
  {
    title: 'Fake Google Pay Customer Care UPI Handle',
    type: ScenarioType.UPI,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Fraudsters post fake helpline numbers on Google Maps/search. When you call about a failed payment, they send a UPI collect request pretending it is a "reversal ticket".',
    content: {
      upiApp: 'GPay',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'Google Pay Support Care',
      upiId: 'gpay.helpline01@okhdfcbank',
      upiAmount: '₹3,200',
      upiNote: 'Failed payment reversal Ticket #GP-9021 — Enter UPI PIN to reverse ₹3,200',
      upiActionLabel: 'Approve Reversal',
    },
    suspiciousElements: [
      {
        id: 'fake_gpay_upi',
        target: 'gpay.helpline01@okhdfcbank',
        label: 'Fake Customer Care UPI ID',
        explanation: 'Google Pay support never sends UPI payment requests to reverse failed transactions.',
      },
      {
        id: 'pin_reversal',
        target: 'Enter UPI PIN to reverse ₹3,200',
        label: 'Fake Reversal Using PIN',
        explanation: 'Entering your PIN will debit another ₹3,200 instead of refunding your failed payment.',
      },
    ],
  },
  {
    title: 'Fake National Scholarship Disbursement Collect',
    type: ScenarioType.UPI,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Government scholarships (NSP) are transferred directly via DBT (Direct Benefit Transfer) to Aadhaar-linked bank accounts—never through UPI collect requests.',
    content: {
      upiApp: 'PhonePe',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'National Scholarship Cell',
      upiId: 'nsp.grant.release@okicici',
      upiAmount: '₹12,000',
      upiNote: 'PM Student Scholarship ₹12,000 approved — enter UPI PIN to receive disbursement',
      upiActionLabel: 'Receive Grant',
    },
    suspiciousElements: [
      {
        id: 'scholarship_pin',
        target: 'enter UPI PIN to receive disbursement',
        label: 'PIN Asked for Government Grant',
        explanation: 'Government scholarships use bank DBT, never UPI collect requests requiring a PIN.',
      },
      {
        id: 'fake_nsp_handle',
        target: 'nsp.grant.release@okicici',
        label: 'Unofficial Scholarship UPI Handle',
        explanation: 'Private @okicici handles are not used by government scholarship portals.',
      },
    ],
  },
  {
    title: 'Sent Money By Mistake Dispute Request',
    type: ScenarioType.UPI,
    difficulty: Difficulty.HARD,
    isPhishing: true,
    explanation:
      'Scammers claim they sent money to your UPI ID by mistake, show a fake alert, and send a payment/collect request to trick you into sending your own money before verifying your bank passbook.',
    content: {
      upiApp: 'GPay',
      upiMode: 'COLLECT_REQUEST',
      upiSenderName: 'Deepak Verma',
      upiId: 'deepak.refund09@okaxis',
      upiAmount: '₹5,000',
      upiNote: 'Sent ₹5,000 by mistake to you — return immediately or cyber complaint will be filed',
      upiActionLabel: 'Return ₹5,000',
    },
    suspiciousElements: [
      {
        id: 'cyber_complaint_threat',
        target: 'cyber complaint will be filed',
        label: 'Intimidation & Pressure',
        explanation: 'Always check your actual bank balance history first. If money really arrived, ask your bank to handle the dispute.',
      },
      {
        id: 'return_action',
        target: 'Return ₹5,000',
        label: 'Unverified Return Collect Request',
        explanation: 'Do not approve a collect request without confirming an actual credit in your official bank statement.',
      },
    ],
  },
  {
    title: 'Friend Splitting Weekend Movie & Snacks',
    type: ScenarioType.UPI,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a legitimate peer-to-peer UPI payment to a known friend\'s personal handle with a clear amount and normal note—no PIN trick or false refund claim.',
    content: {
      upiApp: 'GPay',
      upiMode: 'SEND_MONEY',
      upiSenderName: 'Neha Kulkarni',
      upiId: 'neha.kulkarni@okhdfcbank',
      upiAmount: '₹380',
      upiNote: 'Movie tickets + popcorn split',
      upiActionLabel: 'Pay ₹380',
    },
    suspiciousElements: [],
  },
  {
    title: 'Verified Swiggy Food Order Checkout',
    type: ScenarioType.UPI,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a legitimate merchant payment initiated from your own Swiggy checkout using Swiggy\'s official merchant UPI ID and matching order reference.',
    content: {
      upiApp: 'PhonePe',
      upiMode: 'SEND_MONEY',
      upiSenderName: 'Swiggy (Bundl Technologies)',
      upiId: 'swiggy@icici',
      upiAmount: '₹349',
      upiNote: 'Order #SWG-994821 — Masala Dosa & Filter Coffee',
      upiActionLabel: 'Pay ₹349',
    },
    suspiciousElements: [],
  },
];

export const JOB_OFFER_SCENARIOS: SeedScenario[] = [
  {
    title: 'Work From Home Data Entry Registration Fee Scam',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Work-from-home typing/data-entry ads promising high salaries for basic copy-paste work and charging a "registration fee" are classic advance-fee job scams.',
    content: {
      jobPlatform: 'Naukri',
      jobTitle: 'Work From Home Data Entry Operator (No Target)',
      jobCompany: 'Apex Digital Solutions',
      jobLocation: 'Remote (All India)',
      jobSalary: '₹45,000 - ₹55,000 / month',
      jobPosted: 'Posted 1 hour ago',
      jobContactEmail: 'hr.apexdata2026@gmail.com',
      jobFeeNote: 'Mandatory ₹1,500 refundable portal registration fee required before project allocation.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Earn ₹45,000+ monthly typing simple PDF pages from your mobile or laptop. Flexible 2 hours/day schedule. Immediate joining without any interview.',
      jobRequirements: [
        'Basic smartphone or laptop',
        'Pay ₹1,500 registration fee via UPI to activate login ID',
      ],
    },
    suspiciousElements: [
      {
        id: 'reg_fee',
        target: 'Mandatory ₹1,500 refundable portal registration fee',
        label: 'Upfront Registration Fee',
        explanation: 'Genuine employers pay employees—they never charge a registration fee to start working.',
      },
      {
        id: 'gmail_hr',
        target: 'hr.apexdata2026@gmail.com',
        label: 'Free Gmail Address for Recruiter',
        explanation: 'Companies use official domain emails, not @gmail.com addresses.',
      },
      {
        id: 'easy_high_pay',
        target: '₹45,000 - ₹55,000 / month',
        label: 'Unrealistic Salary for Simple Typing',
        explanation: 'Paying ₹50,000/month for 2 hours/day of copy-paste typing is an unrealistic bait.',
      },
    ],
  },
  {
    title: 'Fake MNC Offer Demanding Aadhaar & Bank Passbook Upfront',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Identity thieves pose as top MNC recruiters using @outlook.com emails to harvest Aadhaar, PAN, and bank details upfront before any real interview or verification.',
    content: {
      jobPlatform: 'LinkedIn',
      jobTitle: 'Junior Systems Executive (Direct Offer)',
      jobCompany: 'Wipro Talent Onboarding',
      jobLocation: 'Bengaluru / Hybrid',
      jobSalary: '₹8.5 LPA',
      jobPosted: 'Posted 3 hours ago',
      jobContactEmail: 'wipro-onboarding-desk@outlook.com',
      jobFeeNote: 'Submit Aadhaar front/back, PAN card, and bank passbook photo within 24 hours to lock interview slot.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Direct hiring for 2026 graduates. Send your KYC documents immediately to generate your provisional offer letter.',
      jobRequirements: [
        'Any graduate (2024–2026)',
        'Upload Aadhaar, PAN, and cancelled cheque/bank passbook before interview',
      ],
    },
    suspiciousElements: [
      {
        id: 'outlook_spoof',
        target: 'wipro-onboarding-desk@outlook.com',
        label: 'Personal Outlook Email Impersonating MNC',
        explanation: 'Wipro sends recruitment emails from @wipro.com, never @outlook.com.',
      },
      {
        id: 'kyc_before_interview',
        target: 'Upload Aadhaar, PAN, and cancelled cheque/bank passbook before interview',
        label: 'Sensitive KYC Demanded Before Interview',
        explanation: 'Sharing Aadhaar, PAN, and bank details upfront risks identity theft and mule bank accounts.',
      },
    ],
  },
  {
    title: 'Fake Railway Government Job Processing Fee',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Indian Railways (RRB) only recruits through official .gov.in portals and competitive exams—never via direct selection job ads with private domain emails.',
    content: {
      jobPlatform: 'Naukri',
      jobTitle: 'Railway Ticket Clerk — Direct Recruitment (No Exam)',
      jobCompany: 'Indian Railway Recruitment Cell',
      jobLocation: 'Pan India',
      jobSalary: '₹38,400 / month + Govt Quarters',
      jobPosted: 'Posted 4 hours ago',
      jobContactEmail: 'selection@rrb-govtjobs-india.co',
      jobFeeNote: 'Pay ₹2,200 application & admit card processing fee to confirm seat.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Direct appointment under special 2026 quota. Limited seats remaining. Apply now before quota closes tonight.',
      jobRequirements: [
        '12th Pass or Graduate',
        '₹2,200 processing fee payable via QR code',
      ],
    },
    suspiciousElements: [
      {
        id: 'no_exam_govt',
        target: 'Direct Recruitment (No Exam)',
        label: 'Impossible "No-Exam" Government Job',
        explanation: 'Government jobs strictly follow official exams/notifications and never offer backdoor direct seats.',
      },
      {
        id: 'fake_gov_domain',
        target: 'selection@rrb-govtjobs-india.co',
        label: 'Non-.gov.in Domain',
        explanation: 'Official Indian government portals end in .gov.in or .nic.in, never .co.',
      },
      {
        id: 'qr_fee',
        target: '₹2,200 processing fee payable via QR code',
        label: 'Processing Fee via QR Code',
        explanation: 'Government exam fees are paid only through official .gov.in payment gateways.',
      },
    ],
  },
  {
    title: 'Paid Internship Asking Training Kit Fee',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Fake startup internships lure college students with high stipends, then demand ₹3,999 for a mandatory "training kit" or certificate before onboarding.',
    content: {
      jobPlatform: 'LinkedIn',
      jobTitle: 'Full Stack Web Developer Intern (Guaranteed PPO)',
      jobCompany: 'TechSpark Innovations',
      jobLocation: 'Remote',
      jobSalary: '₹25,000 / month Stipend',
      jobPosted: 'Posted 5 hours ago',
      jobContactEmail: 'internships@techspark-hire.xyz',
      jobFeeNote: 'Selected interns must purchase the ₹3,999 mandatory training kit before Day 1.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Work on live AI projects and earn ₹25,000/month stipend plus guaranteed ₹12 LPA full-time placement.',
      jobRequirements: [
        'Basic HTML/CSS knowledge',
        'Purchase ₹3,999 onboarding training kit to receive offer letter',
      ],
    },
    suspiciousElements: [
      {
        id: 'kit_fee',
        target: 'Purchase ₹3,999 onboarding training kit',
        label: 'Mandatory Training Kit Payment',
        explanation: 'Real paid internships do not ask students to buy a "training kit" to get hired.',
      },
      {
        id: 'xyz_domain',
        target: 'internships@techspark-hire.xyz',
        label: 'Suspicious .xyz Domain',
        explanation: 'Scammers register cheap .xyz domains that disappear once victims pay.',
      },
    ],
  },
  {
    title: 'US Company Offering ₹5 Lakh/Month to Freshers',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Offering ₹5,00,000/month to freshers with zero experience and demanding an "international payroll setup fee" is an advance-fee scam.',
    content: {
      jobPlatform: 'LinkedIn',
      jobTitle: 'Remote Junior AI Assistant (Freshers Welcome)',
      jobCompany: 'Silicon Valley Cloud Corp',
      jobLocation: 'Remote (Work for USA)',
      jobSalary: '₹5,00,000 / month ($6,000 USD)',
      jobPosted: 'Posted 30 mins ago',
      jobContactEmail: 'payroll@siliconvalley-hire.top',
      jobFeeNote: '₹4,500 international dollar-account setup fee required to activate salary payouts.',
      jobVerifiedEmployer: false,
      jobDescription:
        'No coding or prior experience needed! Just monitor AI prompts for 3 hours daily and earn US tech salaries from home.',
      jobRequirements: [
        '0 years experience (any stream)',
        '₹4,500 payroll setup fee before first paycheck',
      ],
    },
    suspiciousElements: [
      {
        id: 'five_lakh_fresher',
        target: '₹5,00,000 / month ($6,000 USD)',
        label: 'Unrealistically High Fresher Salary',
        explanation: 'A ₹5L/month salary for an unskilled 3-hour remote role is a classic scam hook.',
      },
      {
        id: 'payroll_setup_fee',
        target: '₹4,500 international dollar-account setup fee',
        label: 'Advance Payroll Setup Fee',
        explanation: 'Employers handle payroll setup internally and never charge candidates for it.',
      },
      {
        id: 'top_domain',
        target: 'payroll@siliconvalley-hire.top',
        label: 'Suspicious .top Domain',
        explanation: 'Unverified .top domains combined with US company claims are strong scam indicators.',
      },
    ],
  },
  {
    title: 'Fake HR Asking Document Verification Fee',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Even when a job title sounds realistic, any recruiter asking you to pay for background checks or document verification via a personal email is running a fraud.',
    content: {
      jobPlatform: 'Naukri',
      jobTitle: 'Business Analyst — Campus Hiring Drive',
      jobCompany: 'Accenture India (Partner Desk)',
      jobLocation: 'Hyderabad / Pune',
      jobSalary: '₹6.5 LPA',
      jobPosted: 'Posted 6 hours ago',
      jobContactEmail: 'hr.accenture.bgv@gmail.com',
      jobFeeNote: 'Candidates must pay ₹1,800 third-party document verification fee (reimbursed in first salary).',
      jobVerifiedEmployer: false,
      jobDescription:
        'You have cleared initial screening. Complete your BGV payment today to receive your joining date.',
      jobRequirements: [
        'B.Tech / MBA / B.Com graduates',
        'Pay ₹1,800 background verification fee via UPI',
      ],
    },
    suspiciousElements: [
      {
        id: 'bgv_fee',
        target: 'pay ₹1,800 third-party document verification fee',
        label: 'Background Verification Fee Demand',
        explanation: 'Legitimate companies absorb all background verification (BGV) costs themselves.',
      },
      {
        id: 'gmail_accenture',
        target: 'hr.accenture.bgv@gmail.com',
        label: 'Gmail Address Used for MNC BGV',
        explanation: 'Real MNC HR teams never write from @gmail.com accounts.',
      },
    ],
  },
  {
    title: 'Fake Freelancing Membership Fee Hub',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Fraudulent freelancing portals promise high per-article pay and force writers to buy a "Gold Membership" before unlocking supposedly guaranteed projects.',
    content: {
      jobPlatform: 'Naukri',
      jobTitle: 'Freelance Content Writer — Guaranteed Projects',
      jobCompany: 'Global Writers Payout Hub',
      jobLocation: 'Remote',
      jobSalary: '₹3,000 per 500-word article',
      jobPosted: 'Posted 1 day ago',
      jobContactEmail: 'membership@freelance-payouts.in',
      jobFeeNote: 'Purchase ₹2,999 Gold Freelancer Membership to unlock client dashboard.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Write 2 short articles a day and withdraw ₹6,000 daily via UPI. Instant approval for all applicants.',
      jobRequirements: [
        'Good English typing',
        '₹2,999 Gold Membership activation fee',
      ],
    },
    suspiciousElements: [
      {
        id: 'membership_fee',
        target: 'Purchase ₹2,999 Gold Freelancer Membership',
        label: 'Pay-to-Work Membership Fee',
        explanation: 'Paying upfront to unlock guaranteed freelance work is a common employment scam.',
      },
      {
        id: 'per_article_bait',
        target: '₹3,000 per 500-word article',
        label: 'Inflated Per-Article Rate',
        explanation: 'Guaranteeing ₹6,000/day to anyone who pays a membership fee is designed to hook desperate job seekers.',
      },
    ],
  },
  {
    title: 'Fake Overseas Dubai Job With Visa Fee Scam',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.HARD,
    isPhishing: true,
    explanation:
      'Overseas job scams target aspirants with tax-free salaries and free accommodation, then disappear after collecting "visa stamping" or "flight booking" fees.',
    content: {
      jobPlatform: 'Naukri',
      jobTitle: 'Hospitality Supervisor — Dubai 5-Star Hotel',
      jobCompany: 'Emirates Royal Hospitality HR',
      jobLocation: 'Dubai, UAE',
      jobSalary: '₹2,40,000 / month + Free Accommodation & Flight',
      jobPosted: 'Posted 8 hours ago',
      jobContactEmail: 'visa.desk@dubaihospitality-hr.com',
      jobFeeNote: 'Send passport scan and ₹18,000 visa processing advance within 48 hours.',
      jobVerifiedEmployer: false,
      jobDescription:
        'Urgent openings for Indian candidates. Direct telephonic selection with immediate UAE work visa.',
      jobRequirements: [
        'Valid Passport',
        '₹18,000 advance fee for UAE work visa stamping',
      ],
    },
    suspiciousElements: [
      {
        id: 'visa_advance',
        target: '₹18,000 advance fee for UAE work visa stamping',
        label: 'Upfront Overseas Visa Fee',
        explanation: 'Under UAE labour law, employers bear recruitment and visa costs—charging workers upfront visa fees is illegal and a classic scam.',
      },
      {
        id: 'telephonic_selection',
        target: 'Direct telephonic selection',
        label: 'Rushed Selection Without Verified Agency',
        explanation: 'Always verify overseas recruiters on the MEA eMigrate portal before sharing passport copies or money.',
      },
    ],
  },
  {
    title: 'Official Campus Placement Drive Notification',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a legitimate campus placement posting from a verified employer using an official corporate domain, realistic fresher compensation, transparent interview rounds, and zero fees.',
    content: {
      jobPlatform: 'LinkedIn',
      jobTitle: 'Associate Software Engineer (2026 Campus Drive)',
      jobCompany: 'Tata Consultancy Services (TCS)',
      jobLocation: 'Pune / Chennai / Bengaluru',
      jobSalary: '₹4.2 - ₹7.0 LPA (As per NQT tier)',
      jobPosted: 'Posted 1 day ago',
      jobContactEmail: 'campus.careers@tcs.com',
      jobFeeNote: 'Zero registration or processing fees at any stage of hiring.',
      jobVerifiedEmployer: true,
      jobDescription:
        'Applications open for final-year B.E./B.Tech students through your Training & Placement Cell. Selection includes Online Aptitude Test, Technical Interview, and HR Interview.',
      jobRequirements: [
        'B.E./B.Tech (2026 batch) with minimum 60% aggregate',
        'Apply via official TCS NextStep portal',
      ],
    },
    suspiciousElements: [],
  },
  {
    title: 'Verified Software Developer Posting at Zoho',
    type: ScenarioType.JOB_OFFER,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a legitimate job listing from a verified employer (`@zohocorp.com`), offering realistic market compensation, multi-round technical evaluation, and no upfront fees or KYC document demands.',
    content: {
      jobPlatform: 'LinkedIn',
      jobTitle: 'Member Technical Staff — Backend (Java / PostgreSQL)',
      jobCompany: 'Zoho Corporation',
      jobLocation: 'Chennai (On-site)',
      jobSalary: '₹7.0 - ₹9.5 LPA',
      jobPosted: 'Posted 2 days ago',
      jobContactEmail: 'careers@zohocorp.com',
      jobFeeNote: 'Apply only through zoho.com/careers. No fees charged.',
      jobVerifiedEmployer: true,
      jobDescription:
        'Join our core product engineering team. Hiring process consists of written coding round, system design discussion, and final technical interview.',
      jobRequirements: [
        '0–2 years experience in Java, Data Structures, and SQL',
        'Strong problem-solving skills',
      ],
    },
    suspiciousElements: [],
  },
];

export const SMS_EXTENSION_SCENARIOS: SeedScenario[] = [
  {
    title: 'Fake SBI Account Block PAN Update SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'SBI warns customers never to click SMS links to update PAN or KYC. The URL points to a lookalike phishing domain.',
    content: {
      senderPhone: 'AD-SBIKYC',
      recipientPhone: '+91-9876543210',
      message:
        'Dear SBI User, your YONO account will be suspended today due to incomplete PAN KYC. Update immediately at http://sbi-pan-kyc.in to avoid account block.',
      date: '10:05 AM',
    },
    suspiciousElements: [
      {
        id: 'fake_sbi_url',
        target: 'http://sbi-pan-kyc.in',
        label: 'Fraudulent HTTP Phishing Link',
        explanation: 'SBI never asks for PAN updates via unencrypted http:// third-party links.',
      },
      {
        id: 'suspended_today',
        target: 'suspended today',
        label: 'Urgent Suspension Threat',
        explanation: 'Pressures customers to enter NetBanking credentials and OTP quickly.',
      },
    ],
  },
  {
    title: 'Fake Income Tax Refund SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'The Income Tax Department credits refunds directly to your pre-validated bank account and never sends SMS links asking you to claim a refund.',
    content: {
      senderPhone: 'JX-ITRREF',
      recipientPhone: '+91-9876543210',
      message:
        'Income Tax Dept: You are eligible for an ITR refund of ₹14,820. Submit bank verification within 24 hrs at http://incometax-refund-gov.in or refund will lapse.',
      date: '11:30 AM',
    },
    suspiciousElements: [
      {
        id: 'fake_itr_domain',
        target: 'http://incometax-refund-gov.in',
        label: 'Lookalike "-gov.in" Domain',
        explanation: 'Official Indian government sites use ".gov.in" (dot before gov), not "-gov.in" (hyphen).',
      },
      {
        id: 'refund_lapse',
        target: 'refund will lapse',
        label: 'Artificial Deadline',
        explanation: 'Tax refunds never expire in 24 hours; check incometax.gov.in directly.',
      },
    ],
  },
  {
    title: 'Fake Aadhaar Expiry Verification SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Aadhaar cards do not expire after 24 hours, and UIDAI never sends third-party links via SMS to reactivate Aadhaar.',
    content: {
      senderPhone: 'VK-UIDKYC',
      recipientPhone: '+91-9876543210',
      message:
        'UIDAI Alert: Your Aadhaar biometric KYC has expired. Update details at http://uidai-update-portal.com within 24 hrs or bank & SIM services will stop.',
      date: '12:45 PM',
    },
    suspiciousElements: [
      {
        id: 'fake_uidai_url',
        target: 'http://uidai-update-portal.com',
        label: 'Unofficial .com UIDAI Link',
        explanation: 'Official UIDAI website is uidai.gov.in, never a .com address.',
      },
      {
        id: 'aadhaar_expired',
        target: 'Aadhaar biometric KYC has expired',
        label: 'False Expiration Claim',
        explanation: 'Aadhaar numbers do not expire; attackers invent expiry notices to steal personal identity data.',
      },
    ],
  },
  {
    title: 'Fake Jio SIM Deactivation SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Telecom operators do not ask you to call personal mobile numbers or click shortened bit.ly links to prevent SIM deactivation within 2 hours.',
    content: {
      senderPhone: 'JM-JIOINF',
      recipientPhone: '+91-9876543210',
      message:
        'Dear Jio Customer, your SIM card will be deactivated in 2 hours due to pending e-KYC. Call executive +91-9876501234 or visit bit.ly/jio-kyc-now immediately.',
      date: '01:50 PM',
    },
    suspiciousElements: [
      {
        id: 'short_link',
        target: 'bit.ly/jio-kyc-now',
        label: 'Shortened Phishing URL',
        explanation: 'Shortened links hide the real destination website; Jio uses jio.com and the MyJio app.',
      },
      {
        id: 'personal_exec_num',
        target: '+91-9876501234',
        label: 'Personal Mobile Number for Support',
        explanation: 'Calling fake support numbers often leads to screen-sharing or UPI PIN scams.',
      },
    ],
  },
  {
    title: 'Fake India Post Courier Delivery Failure SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'Smishing (SMS phishing) courier scams claim a parcel failed due to an incomplete address and ask for a small ₹25 card payment to harvest your full debit/credit card details.',
    content: {
      senderPhone: 'AD-INDPST',
      recipientPhone: '+91-9876543210',
      message:
        'India Post: Your parcel IN449201 could not be delivered (incomplete address). Update address and pay ₹25 redelivery fee within 12 hrs: http://indiapost-track-fee.in',
      date: '03:10 PM',
    },
    suspiciousElements: [
      {
        id: 'fake_post_url',
        target: 'http://indiapost-track-fee.in',
        label: 'Fake India Post Domain',
        explanation: 'India Post\'s official domain is indiapost.gov.in and it never charges ₹25 redelivery fees online.',
      },
      {
        id: 'small_fee_card',
        target: 'pay ₹25 redelivery fee',
        label: 'Micro-Fee Card Harvesting Trick',
        explanation: 'Asking for just ₹25 lowers suspicion so victims enter their credit/debit card number and OTP.',
      },
    ],
  },
  {
    title: 'Fake TRAI SIM Disconnection Notice SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'TRAI (Telecom Regulatory Authority of India) does not send individual SIM disconnection threats or collect KYC verification online.',
    content: {
      senderPhone: 'BP-TRAIGV',
      recipientPhone: '+91-9876543210',
      message:
        'TRAI Urgent Notice: Your mobile number is flagged for illegal calls and will be blocked in 2 hours. Verify identity at http://trai-verify-sim.in immediately.',
      date: '04:05 PM',
    },
    suspiciousElements: [
      {
        id: 'fake_trai_url',
        target: 'http://trai-verify-sim.in',
        label: 'Fake TRAI Verification URL',
        explanation: 'TRAI never disconnects individual numbers via SMS links; official site is trai.gov.in.',
      },
      {
        id: 'illegal_calls_scare',
        target: 'flagged for illegal calls and will be blocked in 2 hours',
        label: 'Legal Intimidation Tactic',
        explanation: 'Scaring victims with police/illegal call accusations is a classic digital-arrest / TRAI scam opener.',
      },
    ],
  },
  {
    title: 'Fake IRCTC Ticket Refund SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.MEDIUM,
    isPhishing: true,
    explanation:
      'IRCTC automatically refunds cancelled train tickets to the original payment method—never via external ".co" links requiring bank verification.',
    content: {
      senderPhone: 'VM-IRCREF',
      recipientPhone: '+91-9876543210',
      message:
        'IRCTC Alert: Ticket refund of ₹1,840 is on hold. Complete bank verification within 12 hrs at http://irctc-refund-desk.co to avoid cancellation.',
      date: '05:25 PM',
    },
    suspiciousElements: [
      {
        id: 'fake_irctc_url',
        target: 'http://irctc-refund-desk.co',
        label: 'Fake .co IRCTC Domain',
        explanation: 'Official IRCTC domain is irctc.co.in, never irctc-refund-desk.co.',
      },
      {
        id: 'bank_verif_refund',
        target: 'Complete bank verification',
        label: 'Unnecessary Bank Verification',
        explanation: 'IRCTC refunds go automatically to the original card/UPI used during booking.',
      },
    ],
  },
  {
    title: 'KBC Lucky Draw Lottery Winner SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: true,
    explanation:
      'Unsolicited lottery messages sent from a regular 10-digit mobile number asking you to WhatsApp a stranger to claim ₹25 Lakh are always scams.',
    content: {
      senderPhone: '+91-9012345678',
      recipientPhone: '+91-9876543210',
      message:
        'CONGRATULATIONS!! Your Jio/Airtel number won ₹25,00,000 in KBC Lucky Draw 2026. WhatsApp your ticket code KBC992 to +91-9012345678 to claim prize today.',
      date: '06:40 PM',
    },
    suspiciousElements: [
      {
        id: 'personal_sender',
        target: '+91-9012345678',
        label: 'Personal Mobile Number Sender',
        explanation: 'Legitimate organizations use registered DLT alphanumeric sender IDs, not 10-digit personal numbers.',
      },
      {
        id: 'kbc_prize',
        target: 'won ₹25,00,000 in KBC Lucky Draw 2026',
        label: 'Fake Lottery Prize',
        explanation: 'Classic advance-fee lottery scam designed to collect fake tax/processing charges.',
      },
    ],
  },
  {
    title: 'Legitimate HDFC Bank Transaction OTP SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a genuine OTP SMS from HDFC Bank\'s registered DLT header (AD-HDFCBK). It contains no clickable links, specifies the exact amount and merchant, and explicitly warns never to share the OTP.',
    content: {
      senderPhone: 'AD-HDFCBK',
      recipientPhone: '+91-9876543210',
      message:
        '184920 is your OTP for a transaction of INR 1,250.00 at Amazon Pay using HDFC Bank Card XX4821. Valid for 5 mins. NEVER share this OTP with anyone, even bank officials.',
      date: '07:15 PM',
    },
    suspiciousElements: [],
  },
  {
    title: 'Legitimate Swiggy Order Confirmation SMS',
    type: ScenarioType.SMS,
    difficulty: Difficulty.EASY,
    isPhishing: false,
    explanation:
      'This is a genuine transactional SMS from Swiggy\'s registered sender ID (VM-SWIGGY). It includes your real order number and directs you to track inside the official Swiggy app without asking for payments or personal info.',
    content: {
      senderPhone: 'VM-SWIGGY',
      recipientPhone: '+91-9876543210',
      message:
        'Your Swiggy order #SWG-883412 from The Bowl Company is confirmed! Delivery partner Arjun will arrive in ~28 mins. Track live inside the Swiggy app.',
      date: '08:02 PM',
    },
    suspiciousElements: [],
  },
];
