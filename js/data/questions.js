/* ==========================================================================
   OPERATION BLACKOUT — MISSION DATA (CyberQuest)
   Five missions, mixed question formats: mcq, scenario, decode, match.
   Each mission acts as a checkpoint with its own objective and failure message.
   ========================================================================== */

const MISSIONS = [
  {
    id: "m1",
    code: "01",
    title: "Phishing Detection",
    objective: "Identify the phishing email before it compromises the organization.",
    failMessage: "The attacker gained initial access.",
    briefDesc:
      "One click. One mistake. One cyberattack. Spot the spoofed sender addresses, lookalike domains, and social engineering tricks before they compromise our security.",
    topics: ["Phishing Detection", "Email Spoofing", "Social Engineering", "Safe Browsing"],
    questions: [
      {
        type: "scenario",
        prompt: "An email lands in the finance inbox. What's the strongest signal this is a phishing attempt?",
        context:
          "FROM: Apex University Accounts <accounts@apexuni-finance-portal.com>\nSUBJECT: Urgent: Verify your payroll account within 2 hours\nBODY: Your salary account requires immediate verification. Click the secure link below or your payment will be delayed.\n[ Verify Now → apexuni-finance-portal.com/verify ]",
        options: [
          "The email uses the word \"Urgent\" in the subject",
          "The sender domain isn't the institute's real domain, and it manufactures time pressure",
          "The email contains a clickable link",
          "The email is addressed to the finance team"
        ],
        correctIndex: 1,
        explanation: "A lookalike domain plus an artificial deadline is the classic phishing combo — both exist to stop you from checking before you click."
      },
      {
        type: "mcq",
        prompt: "You're about to enter your college portal credentials. Which URL is safe to trust?",
        options: [
          "http://apexuni.edu.in.login-secure.net",
          "https://apexuni.edu.in",
          "https://apexuni-edu-in.verify-access.com",
          "http://192.168.4.12/apexuni-login"
        ],
        correctIndex: 1,
        explanation: "HTTPS on the actual institute domain, with no extra words bolted onto it. Lookalike domains and raw IPs are red flags."
      },
      {
        type: "scenario",
        prompt: "Comparing these two sender addresses, what confirms the second is spoofed?",
        context:
          "Legitimate:  registrar@apexuni.edu.in\nSuspicious:  registrar@apexuni.edu-in.com",
        options: [
          "The suspicious one is longer",
          "The suspicious domain replaces the real .edu.in with a lookalike, edu-in.com — a completely different domain",
          "The suspicious one uses lowercase letters",
          "Both addresses are equally trustworthy"
        ],
        correctIndex: 1,
        explanation: "Everything after the last dot before the path is what matters. edu-in.com is owned by whoever registered it — not the institute."
      },
      {
        type: "mcq",
        prompt: "A caller claiming to be \"IT Support\" asks for your login credentials to \"fix an urgent server issue.\" What's the correct response?",
        options: [
          "Give the password since IT needs it to help",
          "Ask for a ticket number and verify through the official IT helpdesk channel before sharing anything",
          "Give a slightly wrong password to test them",
          "Hang up and ignore it completely with no follow-up"
        ],
        correctIndex: 1,
        explanation: "Real IT support never needs your password. Verify identity through an independent, known channel — never through the contact method the caller provides."
      },
      {
        type: "mcq",
        prompt: "You find a USB flash drive lying on the ground in the college parking lot labeled 'Final Exam Answer Key'. What should you do?",
        options: [
          "Plug it into your personal laptop immediately to see if it is real",
          "Plug it into a library computer to protect your own device",
          "Hand it over to college IT security or staff without plugging it in",
          "Give it to a friend to let them test it first"
        ],
        correctIndex: 2,
        explanation: "This is a classic 'Baiting' attack. Attackers leave malware-infected USB drives in public spaces, hoping curiosity will trick someone into plugging them in, which infects their system."
      }
    ]
  },
  {
    id: "m2",
    code: "02",
    title: "Password Defense",
    objective: "Build the strongest password and identify weak authentication practices.",
    failMessage: "User credentials have been compromised.",
    briefDesc:
      "Weak authentication is an open door for adversaries. Secure our perimeter by using strong passwords, multi-factor authentication, and detecting credential abuse.",
    topics: ["Password Security", "Multi-Factor Authentication", "Credential Abuse"],
    questions: [
      {
        type: "mcq",
        prompt: "Which of the following is generally the most secure password strategy?",
        options: [
          "Using a short, complex password like 'P@ss!1'",
          "Using a long passphrase of multiple random words like 'correct-horse-battery-staple'",
          "Using a common word with your birth year like 'Password1999'",
          "Using the same password across all your personal accounts"
        ],
        correctIndex: 1,
        explanation: "Length is the most critical factor. A long passphrase of random words is extremely hard for computers to crack, yet much easier for humans to remember."
      },
      {
        type: "mcq",
        prompt: "Which combination of practices most effectively reduces the risk of a successful account takeover?",
        options: [
          "A strong unique password only",
          "Multi-factor authentication plus a strong unique password plus regular monitoring for impossible-travel logins",
          "Changing the password every day",
          "Using the same strong password across all accounts for consistency"
        ],
        correctIndex: 1,
        explanation: "Defense in depth: MFA stops stolen passwords from being enough, and monitoring catches what slips through — no single control is sufficient alone."
      },
      {
        type: "decode",
        cipherLabel: "Definition Challenge",
        prompt: "What is the term for a secret word or phrase used to prove your identity when logging in?",
        context: "________ (8 letters)",
        answer: "PASSWORD",
        hint: "Starts with P and ends with D. You should make it long and unique.",
        explanation: "Passwords are the most common way to authenticate your identity online."
      },
      {
        type: "scenario",
        prompt: "This login log excerpt was flagged. Why?",
        context:
          "USER: r.suresh\n02:14:07 IST — LOGIN SUCCESS — Bengaluru, IN\n02:14:52 IST — LOGIN SUCCESS — Warsaw, PL",
        options: [
          "Two successful logins is normal for any user",
          "The same account logged in from two locations 3,000+ km apart within 45 seconds — a physical impossibility",
          "2:14 AM is a common working hour",
          "Bengaluru is not r.suresh's usual city"
        ],
        correctIndex: 1,
        explanation: "This is a classic 'impossible travel' indicator — one of these sessions is not the real user. It usually means the credentials were compromised."
      },
      {
        type: "mcq",
        prompt: "If you receive a notification that your account was logged into from an unrecognized device, what should you do first?",
        options: [
          "Ignore it, as it is likely a system glitch",
          "Immediately change your password and terminate all active sessions",
          "Wait for 24 hours to see if it happens again",
          "Reply to the notification email asking who it is"
        ],
        correctIndex: 1,
        explanation: "Immediate password change and session termination stops further unauthorized access by the attacker who compromised your credentials."
      }
    ]
  },
  {
    id: "m3",
    code: "03",
    title: "Cryptography",
    objective: "Decode encrypted intelligence and retrieve the secure access key.",
    failMessage: "Critical intelligence could not be recovered.",
    briefDesc:
      "Intercepted adversary communications are unreadable without the correct keys. Decode the ciphers and retrieve the secure operational access keys.",
    topics: ["Ciphers", "Morse Code", "Hexadecimal", "Encryption Key Concepts"],
    questions: [
      {
        type: "decode",
        cipherLabel: "Caesar Cipher (shift 1)",
        prompt: "Decode this Caesar cipher, where letters are shifted forward by 1.",
        context: "EBUB",
        answer: "DATA",
        hint: "Shift each letter back by 1 place in the alphabet (e.g., E -> D, B -> A). Think of a 4-letter word for digital information.",
        explanation: "The Caesar cipher shifts letters by a fixed number. Shifting 'EBUB' back by 1 letter gives 'DATA'."
      },
      {
        type: "decode",
        cipherLabel: "Morse Code",
        prompt: "Decode this Morse code message representing a universal call for help.",
        context: "... --- ...",
        answer: "SOS",
        hint: "Three short signals (...), three long signals (---), three short signals (...). S is ... and O is ---.",
        explanation: "... translates to 'S' and --- translates to 'O'. Combined, they spell SOS."
      },
      {
        type: "decode",
        cipherLabel: "Base64 Command",
        prompt: "The attacker's command channel sent this. Decode it.",
        context: "QkxBQ0tPVVQ=",
        answer: "BLACKOUT",
        hint: "Standard Base64 alphabet.",
        explanation: "Base64 is a common encoding method. Decoding QkxBQ0tPVVQ= yields BLACKOUT."
      },
      {
        type: "match",
        prompt: "Match the cryptographic concept to its definition.",
        pairs: [
          { left: "Symmetric Key", right: "Uses a single shared key for both locking and unlocking" },
          { left: "Asymmetric Keys", right: "Uses a public key to encrypt and a private key to decrypt" },
          { left: "Hashing", right: "A one-way function that creates a fixed-size fingerprint of data" },
          { left: "Ciphertext", right: "The encrypted, unreadable output of an encryption algorithm" }
        ],
        explanation: "Symmetric uses one key; asymmetric uses a key pair; hashing is one-way; ciphertext is the encrypted result."
      },
      {
        type: "decode",
        cipherLabel: "Hexadecimal Key",
        prompt: "Convert this Hex key to ASCII to retrieve the decryption code.",
        context: "4B 45 59",
        answer: "KEY",
        hint: "4B is K, 45 is E, 59 is Y. Enter the 3-letter word.",
        explanation: "Hexadecimal numbers are commonly used to represent bytes. '4B 45 59' in ASCII translates to 'KEY'."
      }
    ]
  },
  {
    id: "m4",
    code: "04",
    title: "Malware Containment",
    objective: "Identify and isolate malware before it spreads.",
    failMessage: "The malware successfully infected the network.",
    briefDesc:
      "A local workstation has executed a suspicious download. Detect the malware footprints, locate host anomalies, and isolate the source before it spreads laterally.",
    topics: ["Malware Identification", "Host Isolation", "Process Forensics", "Incident Response"],
    questions: [
      {
        type: "mcq",
        prompt: "In a process list, which entry is most likely a disguised malicious process?",
        options: ["svchost.exe", "explorer.exe", "svch0st.exe", "chrome.exe"],
        correctIndex: 2,
        explanation: "svch0st.exe swaps the letter 'o' for a zero — a lookalike name designed to blend in with the legitimate Windows process svchost.exe."
      },
      {
        type: "scenario",
        prompt: "A browser history export shows this sequence. What's the most concerning entry?",
        context:
          "14:02  apexuni.edu.in/results\n14:05  drive.google.com/shared-report\n14:07  free-pdf-converter-tool.ru/download.exe\n14:09  outlook.office.com",
        options: [
          "Visiting the institute results page",
          "Opening a shared Google Drive report",
          "Downloading an .exe file from an unfamiliar .ru domain disguised as a PDF tool",
          "Checking Outlook webmail"
        ],
        correctIndex: 2,
        explanation: "An executable download from an unrelated, unfamiliar domain — especially one masquerading as a document tool — is a textbook malware delivery pattern."
      },
      {
        type: "scenario",
        prompt: "A ransom note appears on a compromised lab machine demanding payment to restore encrypted files. What should the institute's incident response team do first?",
        options: [
          "Pay the ransom immediately to save time",
          "Disconnect the machine from the network, do not pay, and follow the institute's incident response and reporting plan",
          "Delete all files on the machine to remove the ransomware",
          "Ignore it since it's only one machine"
        ],
        correctIndex: 1,
        explanation: "Paying doesn't guarantee recovery and funds further attacks. Contain, don't destroy evidence, and escalate through the proper incident response chain."
      },
      {
        type: "decode",
        cipherLabel: "Definition Challenge",
        prompt: "What is the short term used for malicious software, such as viruses or spyware?",
        context: "_______ (7 letters)",
        answer: "MALWARE",
        hint: "A 7-letter word starting with M and ending with E. Combining 'malicious' and 'software'.",
        explanation: "Malware is any software intentionally designed to cause disruption, damage, or unauthorized access."
      },
      {
        type: "scenario",
        prompt: "The SOC dashboard shows a spike in outbound traffic on port 4444 to an IP registered in a country with no business relation to the institute, immediately after an employee opened an email attachment. What's the correct first response?",
        options: [
          "Ignore it — spikes happen all the time",
          "Isolate the affected machine from the network immediately, then investigate and preserve logs",
          "Reboot the machine and see if it happens again",
          "Email the employee asking if everything is fine"
        ],
        correctIndex: 1,
        explanation: "Contain first. Isolating the host stops the bleeding — data exfiltration or lateral movement — before root-causing what happened."
      }
    ]
  },
  {
    id: "m5",
    code: "05",
    title: "Network Defense",
    objective: "Secure the network by arranging the correct security architecture.",
    failMessage: "The network perimeter has been breached.",
    briefDesc:
      "Configure the firewalls, inspect the DNS queries, and map out secure protocols to lock down the enterprise infrastructure and repel current intrusions.",
    topics: ["Network Architecture", "Firewalls", "VPN Tunnels", "DNS Security"],
    questions: [
      {
        type: "scenario",
        prompt: "A network firewall detects an unrecognized external computer trying to connect to a college server. How does a firewall protect the network?",
        context: "Incident Alert:\nSource: External IP (Unrecognized)\nDestination: Local Server\nAction: BLOCKED by Firewall Rule #42",
        options: [
          "By blocking unauthorized incoming and outgoing network traffic based on pre-defined security rules",
          "By automatically updating the operating system's software",
          "By shutting down the entire electricity grid of the building",
          "By physically locking the doors to the server room"
        ],
        correctIndex: 0,
        explanation: "A firewall is like a security guard at the network border. It inspects incoming and outgoing traffic and blocks anything that doesn't meet safety rules."
      },
      {
        type: "mcq",
        prompt: "What is the primary purpose of the Domain Name System (DNS)?",
        options: [
          "To translate human-friendly domain names (like google.com) into computer-readable IP addresses",
          "To encrypt passwords when you log into a website",
          "To boost wireless signal strength of Wi-Fi routers",
          "To clean malware from your web browser"
        ],
        correctIndex: 0,
        explanation: "DNS acts like the internet's phonebook. It translates names we remember (like google.com) into the numeric IP addresses computers use to find each other."
      },
      {
        type: "mcq",
        prompt: "What is the key security benefit of HTTPS over HTTP?",
        options: [
          "HTTPS makes websites load much faster",
          "HTTPS encrypts the data sent between your browser and the website, preventing eavesdropping",
          "HTTPS automatically scans downloaded files for viruses",
          "HTTPS does not require an internet connection to view pages"
        ],
        correctIndex: 1,
        explanation: "The 'S' in HTTPS stands for 'Secure'. It uses encryption to protect sensitive data (like passwords and credit cards) from being intercepted on the network."
      },
      {
        type: "mcq",
        prompt: "When connecting to a free public Wi-Fi network at a local coffee shop, which of these is the safest practice?",
        options: [
          "Avoid typing sensitive credentials and use a VPN to encrypt your traffic",
          "Assume the network is fully secure since it requires a password from the barista",
          "Disable your firewall to make the connection load faster",
          "Allow other devices on the network to discover and connect to your device"
        ],
        correctIndex: 0,
        explanation: "Public Wi-Fi networks are often unencrypted and open, allowing attackers to intercept your data. Using a VPN encrypts your traffic, keeping your data safe."
      },
      {
        type: "match",
        prompt: "Match the network protocol/port to its secure equivalent or purpose.",
        pairs: [
          { left: "HTTP (Port 80)", right: "Unencrypted web traffic, should be upgraded to HTTPS" },
          { left: "HTTPS (Port 443)", right: "Encrypted web traffic, secures browsing data" },
          { left: "VPN Tunnel", right: "Encrypts all traffic between client and private network" },
          { left: "Firewall Rule", right: "Filters network traffic based on protocols, IPs, or ports" }
        ],
        explanation: "HTTPS encrypts web traffic on port 443; HTTP is unencrypted on port 80; VPNs tunnel all traffic; firewalls filter traffic."
      }
    ]
  }
];
