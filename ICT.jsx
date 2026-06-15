import { useState } from "react";

const chapters = [
  {
    id: 1,
    title: "Introduction to Computers & Computing",
    icon: "💻",
    color: "#2563eb",
    topics: [
      {
        heading: "What Is a Computer?",
        content: `A computer is an electronic device that accepts input, processes it, stores it, and produces output. The four basic operations are:
• Input – data entered by the user (keyboard, mouse, etc.)
• Processing – the CPU performs calculations/operations
• Output – results displayed or printed
• Storage – data saved for future use

Data vs. Information: Raw facts are data; processed, meaningful results are information. Example: "85" is data, "you scored 85% on the test" is information.`
      },
      {
        heading: "Classification of Computers",
        content: `Computers are classified by size, power, and use:

1. Embedded Computers – built into devices (microwaves, cars, ATMs). Smallest, dedicated function.
2. Mobile Devices – smartphones, tablets. Portable, touch-based.
3. Personal Computers (PCs) – Desktop and laptops for individuals. Two platforms: PC-compatible (Windows) and Mac (Apple).
4. Servers – provide services/resources to other computers on a network. More powerful than PCs.
5. Mainframe Computers – large, powerful, used by big organizations (banks, airlines) for bulk transaction processing.
6. Supercomputers – fastest, most powerful; used for weather forecasting, scientific research, nuclear simulations.`
      },
      {
        heading: "Elements of a Computer",
        content: `Every computer has these basic elements:
• Hardware – physical components (CPU, RAM, keyboard, monitor)
• Software – programs that tell hardware what to do
  - System Software: OS + utility programs
  - Application Software: word processors, games, browsers
• Data – raw facts the computer processes
• Users – people who operate the computer
• Procedures – rules for how the system is used`
      },
      {
        heading: "Computer Networks & The Internet",
        content: `A network is two or more computers connected to share resources.
• LAN (Local Area Network) – covers a small area (home, school)
• WAN (Wide Area Network) – covers large geographic areas
• The Internet – the world's largest network, connecting billions of devices globally.
• World Wide Web (WWW) – a system of interlinked web pages accessed via the Internet (not the same as the Internet itself!).
• Each computer/device on the Internet has a unique IP address. Domain names (like google.com) are human-readable addresses.`
      },
      {
        heading: "Technology & Society",
        content: `Benefits: faster communication, global access to information, e-commerce, telemedicine, automation.
Risks: privacy concerns, cybercrime, digital divide, health issues (eye strain, sedentary lifestyle), information overload, dependence on technology.
Pervasive computing = computers integrated into almost every aspect of life.`
      }
    ],
    qa: [
      { q: "What are the four basic operations of a computer?", a: "Input, Processing, Output, and Storage." },
      { q: "What is the difference between data and information?", a: "Data is raw, unprocessed facts. Information is data that has been processed into a meaningful and useful form." },
      { q: "List the six types of computers from smallest to largest.", a: "Embedded computers → Mobile devices → Personal computers → Servers → Mainframes → Supercomputers." },
      { q: "What is the difference between the Internet and the World Wide Web?", a: "The Internet is the global network of interconnected computers. The World Wide Web (WWW) is a collection of web pages and resources accessed through the Internet using browsers." },
      { q: "What is pervasive computing?", a: "The trend in which computers are integrated into virtually every aspect of daily life — also called ubiquitous computing." },
      { q: "Give two examples of embedded computers.", a: "Microwave oven controller, car engine management system, ATM, smart TV — any two." }
    ]
  },
  {
    id: 2,
    title: "Basic Computer Architecture & The CPU",
    icon: "⚙️",
    color: "#7c3aed",
    topics: [
      {
        heading: "Data Representation",
        content: `Computers use binary (base-2) — only 0s and 1s — because electronic circuits have two states: off (0) and on (1).

Bit = smallest unit of data (a single 0 or 1)
Byte = 8 bits
Kilobyte (KB) ≈ 1,000 bytes
Megabyte (MB) ≈ 1 million bytes
Gigabyte (GB) ≈ 1 billion bytes
Terabyte (TB) ≈ 1 trillion bytes

Coding Systems for text:
• ASCII (American Standard Code for Information Interchange) – 7-bit code, 128 characters, used for English text. Extended ASCII is 8-bit (256 characters).
• EBCDIC – IBM's 8-bit code for mainframes.
• Unicode – 16-bit+ code supporting all world languages (65,000+ characters).`
      },
      {
        heading: "The Motherboard",
        content: `The motherboard is the main circuit board inside the system unit. Every component connects to it.
It contains: CPU socket, RAM slots, expansion slots, ports, BIOS chip, buses (data pathways), and power connectors.
Think of it as the "backbone" or "highway" of the computer.`
      },
      {
        heading: "The CPU (Central Processing Unit)",
        content: `The CPU is the "brain" of the computer — it performs all processing.
Also called: microprocessor (in PCs).
Key CPU components:
• Control Unit (CU) – directs and coordinates all CPU operations; acts like a traffic controller telling other parts what to do and when.
• Arithmetic/Logic Unit (ALU) – performs math (addition, subtraction, multiplication, division) and logical operations (comparing values: equal, greater than, less than). 
• Floating Point Unit (FPU) – handles decimal arithmetic.
• Registers – tiny, ultra-fast memory inside the CPU that temporarily holds data being processed right now.
• Prefetch Unit – fetches upcoming instructions in advance.
• Decode Unit – translates instructions into a form the CU/ALU can understand.

CPU Speed: measured in MHz (megahertz) or GHz (gigahertz). Higher = faster.
Multi-core CPUs: dual-core (2), quad-core (4), etc. — multiple processing units in one chip.`
      },
      {
        heading: "The Machine Cycle (How CPU Processes Instructions)",
        content: `Every instruction goes through 4 steps — called the Machine Cycle:
1. Fetch – the CPU retrieves the instruction from RAM.
2. Decode – the instruction is translated into a form the CPU understands.
3. Execute – the ALU or FPU carries out the instruction.
4. Store – the result is saved back in a register or RAM.

Simple analogy: Fetch (get the recipe) → Decode (read it) → Execute (cook it) → Store (plate the food).
One machine cycle handles one microcode instruction. A simple command like "2 + 3" may require multiple machine cycles.`
      },
      {
        heading: "Memory Types",
        content: `RAM (Random Access Memory):
• Temporary/volatile — contents lost when power off.
• Stores currently running programs and data.
• More RAM = better multitasking.
• Also called main memory or system memory.

ROM (Read-Only Memory):
• Permanent/non-volatile — data retained even when power is off.
• Cannot be changed by the user.
• Stores firmware/BIOS (boot instructions).

Cache Memory:
• Super-fast memory built into the CPU.
• Stores recently/frequently used data for quick access.
• L1 cache (fastest, smallest), L2, L3 (larger but slightly slower).
• Volatile (lost when power off).

Registers:
• Fastest of all memory — inside the CPU itself.
• Holds data currently being processed.
• Volatile, very small capacity.

Summary: Registers > Cache > RAM > Hard Drive (speed order, fastest to slowest)`
      },
      {
        heading: "Buses, Ports & Expansion",
        content: `Bus – a set of wires on the motherboard that transfer data between components.
• Data Bus – carries actual data.
• Address Bus – carries memory addresses.
• Control Bus – carries control signals.
Bus width (32-bit or 64-bit) affects how much data travels at once.

Ports – connectors on the outside of the system unit for external devices: USB, HDMI, audio jacks, Ethernet.
Expansion Slots – allow adding expansion cards (graphics card, sound card, network card) to the motherboard.`
      }
    ],
    qa: [
      { q: "What is the function of the Control Unit?", a: "The Control Unit directs and coordinates all operations within the CPU — it tells the ALU, FPU, and other components what to do and when, like a traffic controller." },
      { q: "What does the ALU do?", a: "The ALU (Arithmetic/Logic Unit) performs all arithmetic operations (add, subtract, multiply, divide) and logical operations (comparisons like equal to, greater than)." },
      { q: "What are the four steps of the machine cycle?", a: "Fetch, Decode, Execute, Store." },
      { q: "What is the difference between RAM and ROM?", a: "RAM is volatile (temporary) memory that stores currently running data and programs. ROM is non-volatile (permanent) memory that stores permanent instructions like the BIOS and cannot be modified by the user." },
      { q: "What is cache memory and why is it useful?", a: "Cache memory is super-fast memory built into the CPU that stores recently used data so the CPU can access it much faster than going to RAM. It speeds up processing." },
      { q: "What is a bit? A byte?", a: "A bit is the smallest unit of data (a 0 or 1). A byte is a group of 8 bits." },
      { q: "What is the difference between ASCII and Unicode?", a: "ASCII is a 7-bit coding system for English characters (128 characters). Unicode is a 16-bit+ system that supports all world languages (65,000+ characters)." },
      { q: "List memory types from fastest to slowest.", a: "Registers → Cache → RAM → Hard Drive/Storage." }
    ]
  },
  {
    id: 3,
    title: "Storage Media",
    icon: "💾",
    color: "#0891b2",
    topics: [
      {
        heading: "Storage Concepts",
        content: `Storage = permanent (non-volatile) saving of data even when power is off. Different from RAM (temporary).
Key characteristics: capacity (how much data), speed (how fast data is accessed), portability, price.`
      },
      {
        heading: "Hard Drives (HDD & SSD)",
        content: `HDD (Hard Disk Drive):
• Uses magnetic platters that spin rapidly.
• Data read/written by read/write heads.
• Primary internal storage for most computers.
• Large capacity, low cost, but slower than SSD.
• Access time measured in milliseconds.

SSD (Solid State Drive):
• Uses flash memory chips (no moving parts).
• Much faster than HDD, more durable (no spinning parts to break).
• More expensive per gigabyte.
• Used in modern laptops, smartphones.`
      },
      {
        heading: "Optical Discs",
        content: `Use lasers to read/write data.
• CD (Compact Disc) – up to 700 MB. CD-ROM (read-only), CD-R (write once), CD-RW (rewritable).
• DVD (Digital Versatile Disc) – 4.7 GB to 17 GB. DVD-ROM, DVD-R, DVD-RW, DVD+R, etc.
• Blu-ray – 25–50 GB per disc. Used for HD video and large backups.`
      },
      {
        heading: "Flash Memory Storage",
        content: `• USB Flash Drives – plug into USB port, portable, 1 GB to 1 TB+.
• Memory Cards – used in cameras, phones (SD cards, microSD).
• SSDs – covered above.
Flash memory is non-volatile and has no moving parts — very durable.`
      },
      {
        heading: "Other Storage",
        content: `• Cloud Storage – storing data on remote servers accessed via the Internet (Google Drive, iCloud, Dropbox).
• Magnetic Tape – oldest form of storage; used for large-scale backups. Very cheap but slow (sequential access only).
• Network Attached Storage (NAS) – storage device connected to a network for shared access.`
      }
    ],
    qa: [
      { q: "What is the main difference between HDD and SSD?", a: "HDD uses spinning magnetic platters and moving read/write heads (slower, cheaper). SSD uses flash memory chips with no moving parts (faster, more durable, more expensive)." },
      { q: "What does CD-ROM stand for and what does it mean?", a: "Compact Disc Read-Only Memory — data is permanently stored and cannot be changed by the user." },
      { q: "What is cloud storage?", a: "Storing data on remote servers on the Internet, accessible from any device with an internet connection. Examples: Google Drive, iCloud, Dropbox." },
      { q: "What is a USB flash drive?", a: "A portable flash memory storage device that connects via USB port, used to transfer/store data. Ranges from 1 GB to 1 TB+." },
      { q: "Which has the highest storage capacity: CD, DVD, or Blu-ray?", a: "Blu-ray (25–50 GB), followed by DVD (4.7–17 GB), then CD (700 MB)." }
    ]
  },
  {
    id: 4,
    title: "Input & Output Devices",
    icon: "🖨️",
    color: "#059669",
    topics: [
      {
        heading: "Input Devices",
        content: `Input devices let users enter data into the computer.

Keyboards – most common input device; QWERTY layout standard.
Pointing Devices:
• Mouse – moves cursor, click/double-click/right-click.
• Trackpad/Touchpad – on laptops.
• Touchscreen – direct touch input (smartphones, tablets).
• Stylus – pen-like device for precise input.

Scanners & Readers:
• Flatbed Scanner – scans documents/photos into digital form.
• Barcode Reader – reads barcodes (supermarkets, warehouses).
• RFID Reader – reads radio frequency ID tags.
• Biometric Scanner – fingerprint, retina, face recognition.
• OMR (Optical Mark Recognition) – reads filled bubbles (exam sheets).
• OCR (Optical Character Recognition) – converts scanned text into editable text.

Digital Cameras – capture still images and video.
Microphones – audio input (voice, music).
Webcams – video input.`
      },
      {
        heading: "Output Devices",
        content: `Output devices present processed data to the user.

Display Devices (Monitors):
• LCD (Liquid Crystal Display) – flat-panel, energy-efficient. Most common.
• LED – a type of LCD using LED backlighting, better brightness.
• OLED – each pixel produces its own light; vibrant colors, thin.
• Resolution – measured in pixels (e.g., 1920×1080 = Full HD). More pixels = sharper image.
• HD = 1080p, Ultra HD (4K) = 4× more pixels than HD.

Printers:
• Inkjet – sprays ink droplets. Good for color, photos. Slower, ink expensive.
• Laser – uses toner powder + heat. Faster, cheaper per page, better for text.
• 3D Printer – creates physical 3D objects from digital designs (additive manufacturing).
• Thermal – uses heat on special paper (receipts).

Audio Output: Speakers, headphones.
Projectors: Display to large screen (classrooms, presentations).`
      }
    ],
    qa: [
      { q: "What is the difference between an inkjet and a laser printer?", a: "Inkjet sprays liquid ink — good for photos/color, slower, expensive ink. Laser uses powder toner and heat — faster, cheaper per page, better for text." },
      { q: "What is OCR?", a: "Optical Character Recognition — software that converts scanned images of text into editable digital text." },
      { q: "What does resolution mean for a display?", a: "Resolution is the number of pixels on a screen (e.g., 1920×1080). More pixels = sharper, clearer image." },
      { q: "Give three examples of input devices.", a: "Keyboard, mouse, microphone, scanner, webcam, touchscreen — any three." },
      { q: "What is a biometric scanner?", a: "A device that reads unique biological characteristics (fingerprint, retina, face) for identification/authentication." },
      { q: "What is a touchscreen?", a: "A display that detects touch input directly on its surface, acting as both input and output device." }
    ]
  },
  {
    id: 5,
    title: "System Software & Operating Systems",
    icon: "🖥️",
    color: "#d97706",
    topics: [
      {
        heading: "System Software vs. Application Software",
        content: `System Software: programs that control the computer and allow you to use it. Includes the OS and utility programs.
Application Software: programs that let you perform specific tasks (word processing, games, browsers).
The OS is the most critical piece of software — without it, nothing else runs.`
      },
      {
        heading: "The Operating System (OS)",
        content: `The OS is a collection of programs that manages all hardware and software resources.

Main Functions:
1. Booting – loads the OS from storage into RAM when computer starts.
2. User Interface – how users interact with the computer:
   • CLI (Command Line Interface) – type text commands (e.g., old DOS)
   • GUI (Graphical User Interface) – icons, windows, menus, mouse (e.g., Windows, macOS)
3. Memory Management – allocates RAM to programs.
4. File Management – organizes files and folders on storage.
5. Device Management – communicates with hardware via drivers.
6. Multitasking – runs multiple programs at the same time.
7. Security – user accounts, passwords, permissions.

The OS acts as an intermediary between the user and hardware.`
      },
      {
        heading: "Popular Operating Systems",
        content: `Personal Computers:
• Microsoft Windows – most widely used; Windows 10, Windows 11.
• macOS – Apple's OS for Mac computers; known for creative work.
• Linux – open-source, free; used by developers and servers.

Mobile Devices:
• Android (Google) – most widely used mobile OS; open-source; used on Samsung, LG, etc.
• iOS (Apple) – iPhone and iPad; closed, tightly controlled.

Servers & Mainframes: Linux, UNIX, Windows Server.`
      },
      {
        heading: "Utility Programs",
        content: `Utility programs perform support/maintenance tasks for the OS:
• Antivirus/Security software – protects against malware.
• Disk defragmenter – reorganizes fragmented files on HDD for faster access.
• Backup utilities – copies data for protection.
• File compression tools – reduces file size (ZIP files).
• Disk cleanup – removes temporary/unnecessary files.
• Firewall – monitors and controls network traffic.`
      }
    ],
    qa: [
      { q: "What is the main role of an operating system?", a: "The OS manages all hardware and software resources, acting as an intermediary between the user and the computer hardware. It boots the computer, manages memory, files, and devices, and provides a user interface." },
      { q: "What is the difference between a CLI and a GUI?", a: "CLI (Command Line Interface) requires users to type text commands. GUI (Graphical User Interface) uses visual elements like icons, windows, and menus for interaction." },
      { q: "What does multitasking mean in an OS?", a: "The ability to run multiple programs simultaneously by rapidly switching between them." },
      { q: "Name three popular desktop operating systems.", a: "Windows (Microsoft), macOS (Apple), Linux." },
      { q: "What is a device driver?", a: "A program that allows the OS to communicate with a specific hardware device (e.g., a printer driver, graphics card driver)." },
      { q: "What is a utility program? Give an example.", a: "A program that performs maintenance or support tasks for the OS. Examples: antivirus software, disk defragmenter, backup utility." }
    ]
  },
  {
    id: 6,
    title: "Application Software",
    icon: "📱",
    color: "#dc2626",
    topics: [
      {
        heading: "Types of Application Software",
        content: `Application software enables users to perform specific tasks.

1. Word Processing – create and edit text documents (MS Word, Google Docs). Features: formatting, spell check, mail merge.

2. Spreadsheet Software – organize data in rows/columns, perform calculations, create charts (MS Excel, Google Sheets). Key terms: cell, formula, function, chart.

3. Database Software – manage large amounts of structured data; search and retrieve records (MS Access, MySQL).

4. Presentation Graphics – create slideshows (MS PowerPoint, Google Slides). Used for business presentations, lectures.

5. Graphics & Multimedia Software – edit photos (Photoshop), create videos, design graphics (Illustrator, CorelDRAW).

6. Web Browsers – access the internet (Chrome, Firefox, Safari, Edge).

7. Communication Apps – email, messaging, video calls (Outlook, Zoom, Skype).`
      },
      {
        heading: "Software Ownership Rights",
        content: `• Commercial/Proprietary software – must purchase a license to use (e.g., Microsoft Office).
• Freeware – free to use but copyright still held by developer.
• Shareware – try before you buy; limited features or time.
• Open-source software – source code is publicly available; can be modified (e.g., LibreOffice, Linux).
• Public domain – no copyright; anyone can use freely.`
      },
      {
        heading: "Installed vs. Cloud Software",
        content: `Installed software – downloaded and installed on local computer (e.g., MS Office 2019).
Cloud/SaaS (Software as a Service) – accessed via browser, stored on remote servers (e.g., Microsoft 365, Google Workspace). Advantages: accessible anywhere, automatic updates, no local installation needed.
Mobile apps – software designed for smartphones/tablets (iOS App Store, Google Play Store).`
      },
      {
        heading: "User-Designed Application Software",
        content: `Organizations often need custom software built specifically for their business needs. This may be:
• In-house developed – created by the organization's own IT team.
• Outsourced – contracted to a software development company.
Examples: Hospital patient management system, airline reservation system.`
      }
    ],
    qa: [
      { q: "What is word processing software used for?", a: "Creating, editing, formatting, and printing text-based documents like letters, reports, and essays. Example: Microsoft Word." },
      { q: "What is the main purpose of spreadsheet software?", a: "Organizing data in rows and columns, performing calculations using formulas, and creating charts. Example: Microsoft Excel." },
      { q: "What is the difference between freeware and open-source software?", a: "Freeware is free to use but the source code is not available. Open-source software is free AND the source code is publicly available for modification." },
      { q: "What is SaaS?", a: "Software as a Service — cloud-based software accessed via a web browser, hosted on remote servers. Example: Google Docs, Microsoft 365." },
      { q: "Give an example of presentation graphics software.", a: "Microsoft PowerPoint, Google Slides, Apple Keynote." },
      { q: "What is user-designed application software?", a: "Custom software built to meet the specific needs of an individual organization, either developed in-house or outsourced." }
    ]
  },
  {
    id: 7,
    title: "Networks & Communication Systems",
    icon: "🌐",
    color: "#0d9488",
    topics: [
      {
        heading: "What Is a Network?",
        content: `A network is two or more computers/devices connected to share resources (files, printers, internet).
Benefits: resource sharing, communication, centralized data management, cost savings.`
      },
      {
        heading: "Types of Networks",
        content: `• LAN (Local Area Network) – small area (home, office, school). Fast, privately owned.
• WAN (Wide Area Network) – large geographic area (cities, countries). The Internet is the world's largest WAN.
• MAN (Metropolitan Area Network) – city-wide network.
• PAN (Personal Area Network) – very short range (Bluetooth between phone and earbuds).
• WLAN (Wireless LAN) – LAN using Wi-Fi instead of cables.`
      },
      {
        heading: "Network Topology",
        content: `Topology = the physical/logical layout of a network.
• Bus – all devices connected to a single cable. Simple but if the cable fails, whole network fails.
• Star – all devices connect to a central hub/switch. Most common; if one device fails, others still work.
• Ring – devices connected in a circle. Data travels in one direction.
• Mesh – every device connected to every other device. Very reliable but expensive.`
      },
      {
        heading: "Transmission Media",
        content: `Wired:
• Twisted-pair cable (Ethernet/Cat5/Cat6) – most common; used in LANs.
• Coaxial cable – used for cable TV and older networks.
• Fiber-optic cable – uses light; fastest and most expensive; used for long distances and internet backbone.

Wireless:
• Wi-Fi (802.11) – wireless LAN; uses radio waves.
• Bluetooth – short-range wireless (up to ~10 meters); connects devices like headsets, keyboards.
• Cellular (3G/4G/5G) – mobile internet via cell towers.
• Satellite – very long range; used in remote areas.`
      },
      {
        heading: "Protocols & Networking Hardware",
        content: `Protocol = a set of rules for how data is transmitted.
• TCP/IP (Transmission Control Protocol/Internet Protocol) – the foundational protocol of the internet. IP addresses devices; TCP ensures data delivery.
• HTTP/HTTPS – for web pages.
• Ethernet (802.3) – wired LAN standard.

Networking Hardware:
• NIC (Network Interface Card) – connects device to network.
• Hub – connects devices; sends data to ALL devices (old, inefficient).
• Switch – like a hub but sends data only to the intended recipient (smarter, faster).
• Router – connects different networks (e.g., your home LAN to the Internet); directs traffic.
• Modem – converts digital signals to analog and back (for DSL/cable internet).
• Access Point (AP) – provides wireless access to a wired network.`
      }
    ],
    qa: [
      { q: "What is a LAN?", a: "Local Area Network — a network connecting devices in a small geographic area like a home, school, or office." },
      { q: "What is TCP/IP?", a: "Transmission Control Protocol/Internet Protocol — the foundational set of rules (protocols) governing data transmission on the Internet." },
      { q: "What is the difference between a hub and a switch?", a: "A hub sends incoming data to ALL connected devices. A switch is smarter — it sends data only to the specific intended device, making networks more efficient." },
      { q: "What does a router do?", a: "A router connects different networks together (e.g., your home network to the Internet) and directs data packets to their correct destination." },
      { q: "What is Wi-Fi?", a: "Wireless Fidelity — a wireless networking technology (IEEE 802.11 standard) that uses radio waves to connect devices to a network without cables." },
      { q: "What is fiber-optic cable?", a: "A transmission medium that uses light pulses through thin glass/plastic fibers. It's the fastest and most expensive cable type, used for internet backbone and long-distance communication." },
      { q: "What is a network protocol?", a: "A set of rules and standards that govern how data is transmitted between devices on a network." }
    ]
  },
  {
    id: 8,
    title: "The Internet & E-Commerce",
    icon: "🛒",
    color: "#7c3aed",
    topics: [
      {
        heading: "The Internet",
        content: `The Internet is the world's largest computer network, connecting billions of devices globally.
History: started as ARPANET (1969) — a US Defense Department research network.
ISP (Internet Service Provider) – a company that provides internet access (e.g., PTCL, Nayatel).
Connection types: DSL, cable, fiber-optic, satellite, cellular (4G/5G), Wi-Fi.`
      },
      {
        heading: "The World Wide Web",
        content: `WWW = a collection of web pages (HTML documents) linked together via hyperlinks, accessed through the Internet using browsers.
Created by Tim Berners-Lee in 1989.
Key terms:
• URL (Uniform Resource Locator) – web address (e.g., https://www.google.com)
• HTTP/HTTPS – protocol for transferring web pages (S = Secure)
• Browser – software to access the web (Chrome, Firefox, Safari, Edge)
• Search Engine – tool to find web pages (Google, Bing, Yahoo)
• Web Page – a single document on the web
• Website – a collection of related web pages
• Hyperlink – clickable text/image that navigates to another page`
      },
      {
        heading: "Internet Activities",
        content: `Common uses of the Internet:
• Email – electronic messages (Gmail, Outlook). Includes To, CC, BCC, Subject, Attachment.
• Instant Messaging (IM) – real-time text chat (WhatsApp, Messenger).
• Video Calls – audio/video communication (Zoom, Skype, Teams).
• Social Media – networking platforms (Facebook, Instagram, Twitter/X).
• Blogs – online journals/opinion pieces.
• Streaming – watching/listening to media online (YouTube, Netflix, Spotify).
• File Sharing – transferring files via Internet (FTP, cloud services).
• VoIP – voice calls over the internet (Skype, WhatsApp calls).`
      },
      {
        heading: "E-Commerce",
        content: `E-Commerce (Electronic Commerce) = buying and selling goods/services online.

Types:
• B2C (Business-to-Consumer) – online store sells to individuals (Amazon, Daraz).
• B2B (Business-to-Business) – businesses transact with each other.
• C2C (Consumer-to-Consumer) – individuals sell to each other (eBay, OLX).
• B2G (Business-to-Government) – businesses sell to government.

Benefits: 24/7 availability, global reach, lower overhead, convenience, comparison shopping.
Risks: online fraud, credit card theft, identity theft, lack of physical inspection.

Online shopping process: browse → add to cart → checkout → payment → delivery.
Payment methods: credit/debit cards, PayPal, mobile wallets, cash on delivery.`
      }
    ],
    qa: [
      { q: "What is the difference between the Internet and the WWW?", a: "The Internet is the global network infrastructure. The World Wide Web (WWW) is a service that runs on the Internet — a collection of web pages linked via hyperlinks." },
      { q: "Who created the World Wide Web?", a: "Tim Berners-Lee, in 1989." },
      { q: "What does URL stand for?", a: "Uniform Resource Locator — the address of a specific web page (e.g., https://www.google.com)." },
      { q: "What is B2C e-commerce? Give an example.", a: "Business-to-Consumer — a business selling directly to individual customers online. Example: Amazon, Daraz." },
      { q: "What is an ISP?", a: "Internet Service Provider — a company that provides internet access to individuals and organizations (e.g., PTCL, Nayatel)." },
      { q: "What is the difference between HTTP and HTTPS?", a: "HTTP is the standard web protocol. HTTPS (Secure) adds encryption (SSL/TLS) to protect data in transit — important for banking and shopping sites." },
      { q: "List three risks of e-commerce.", a: "Online fraud, credit card theft, identity theft, phishing, lack of ability to physically inspect goods — any three." }
    ]
  },
  {
    id: 9,
    title: "Security & Privacy",
    icon: "🔒",
    color: "#b91c1c",
    topics: [
      {
        heading: "Computer Crimes (Cybercrime)",
        content: `Cybercrime = any illegal act involving a computer.
• Hacking – unauthorized access to computer systems to steal, damage, or disrupt.
• Identity Theft – someone uses another person's personal info to commit fraud.
• Phishing – fake emails/websites trick users into revealing passwords or financial info.
• Spoofing – pretending to be a trusted entity to deceive users.
• Online Fraud – scams conducted over the Internet.
• Cyberbullying – using technology to harass or bully others.
• Cyberterrorism – using the internet to attack critical infrastructure.`
      },
      {
        heading: "Malware (Malicious Software)",
        content: `• Computer Virus – self-replicating program that attaches to files and spreads; can damage/delete data.
• Worm – like a virus but spreads automatically over networks without user action.
• Trojan Horse – appears useful but secretly performs malicious actions.
• Spyware – secretly monitors user activity and sends info to attacker.
• Adware – displays unwanted advertisements.
• Ransomware – encrypts victim's files and demands payment to restore access.
• Rootkit – hides deep in system; gives attacker privileged access.

How malware spreads: email attachments, infected downloads, malicious websites, USB drives.`
      },
      {
        heading: "Security Measures",
        content: `• Antivirus/Anti-malware software – detects and removes malware. Must be kept updated.
• Firewall – monitors and controls incoming/outgoing network traffic; blocks unauthorized access. Can be hardware or software.
• Encryption – scrambles data into unreadable form; only those with the correct key can decrypt it. Used for files, emails, and secure websites (HTTPS).
• Strong Passwords – long, complex passwords with letters, numbers, symbols.
• Two-Factor Authentication (2FA) – requires two forms of verification (password + phone code).
• Backup – regularly copy data to another location to protect against loss.
• Software Updates/Patches – fix security vulnerabilities.
• VPN (Virtual Private Network) – creates an encrypted tunnel for internet traffic.`
      },
      {
        heading: "Privacy Concerns",
        content: `• Database Privacy – organizations store personal data; risks of unauthorized access or misuse.
• Electronic Profiling – companies collect browsing habits, purchases, and location data to build user profiles for targeted advertising.
• Spam – unsolicited bulk email; can be used for phishing.
• Cookies – small files websites store on your computer to track activity.
• Social Media Privacy – oversharing personal info can lead to identity theft or stalking.
• Surveillance – government/employer monitoring of communications.

Tips: read privacy policies, use private browsing, be careful what you share online.`
      },
      {
        heading: "Security Threats to Computer Systems",
        content: `• Physical threats: theft of hardware, natural disasters (fire, flood).
• Unauthorized access: hackers, insiders.
• Data loss/corruption: hardware failure, accidental deletion.
• System failure: power outages.

Computer Networks Face: DoS (Denial of Service) attacks – flooding a server with requests to make it unavailable.
DDoS – Distributed DoS – attack from many computers simultaneously.`
      }
    ],
    qa: [
      { q: "What is a computer virus?", a: "A self-replicating malicious program that attaches itself to files/programs and spreads when those files are shared. Can damage or delete data." },
      { q: "What is the difference between a virus and a worm?", a: "A virus requires a host file and user action to spread. A worm spreads automatically across networks without needing a host file or user action." },
      { q: "What is phishing?", a: "A cyberattack where fraudulent emails or websites impersonate trusted entities to trick users into revealing passwords, credit card numbers, or other sensitive information." },
      { q: "What is a firewall?", a: "A security system (hardware or software) that monitors and controls network traffic based on security rules, blocking unauthorized access." },
      { q: "What is encryption?", a: "The process of converting data into an unreadable coded form. Only someone with the correct decryption key can read it. Used to protect sensitive data during transmission and storage." },
      { q: "What is ransomware?", a: "Malware that encrypts the victim's files and demands payment (ransom) to restore access." },
      { q: "What is identity theft?", a: "When a criminal obtains someone's personal information (name, ID number, credit card) to commit fraud or other crimes while posing as that person." },
      { q: "What is two-factor authentication?", a: "A security method requiring two forms of verification — typically something you know (password) plus something you have (a code sent to your phone)." }
    ]
  },
  {
    id: 10,
    title: "Database Management Systems (DBMS)",
    icon: "🗄️",
    color: "#065f46",
    topics: [
      {
        heading: "What Is a Database?",
        content: `A database is an organized collection of related data stored so that it can be retrieved, updated, and managed efficiently.
DBMS (Database Management System) is software used to create, maintain, and access databases. Examples: MySQL, MS Access, Oracle, SQL Server.`
      },
      {
        heading: "Key Database Terminology",
        content: `• Table – a collection of related records organized in rows and columns.
• Field (Column) – a single category of data (e.g., "Last Name", "Phone Number").
• Record (Row) – a complete set of related fields for one entity (e.g., all info about one student).
• Primary Key – a unique field that identifies each record (e.g., Student ID). No two records can have the same primary key.
• Foreign Key – a field in one table that links to the primary key in another table.
• Query – a request to retrieve specific data from the database (using SQL).
• Form – interface for entering/viewing data.
• Report – formatted output of database data.

Example: Student Table
| StudentID | FirstName | LastName | GPA |
| 001       | Ali       | Khan     | 3.8 |
StudentID is the primary key.`
      },
      {
        heading: "Database Models",
        content: `• Hierarchical – data organized in a tree structure (parent-child). Rigid and outdated.
• Network – data organized as a graph; records can have multiple parent records. Also outdated.
• Relational – most common today. Data stored in tables linked by keys. Uses SQL. (Example: MySQL, Oracle, MS Access)
• Object-Oriented – stores data as objects (used with OOP programming).
• NoSQL – non-relational databases for unstructured/big data (MongoDB, Cassandra).`
      },
      {
        heading: "Advantages & Disadvantages of DBMS",
        content: `Advantages:
• Reduced data redundancy (no duplicate data)
• Data integrity and consistency
• Centralized control
• Easy data sharing among users
• Data security and access control
• Easier data retrieval (queries)

Disadvantages:
• Complex to set up and maintain
• Expensive (software + hardware)
• Requires trained database administrators (DBAs)
• If the DBMS crashes, everyone loses access`
      },
      {
        heading: "Structured Query Language (SQL)",
        content: `SQL is the standard language for interacting with relational databases.
Key commands:
• SELECT – retrieve data
• INSERT – add new records
• UPDATE – modify existing records
• DELETE – remove records
• CREATE TABLE – make a new table

Example: SELECT * FROM Students WHERE GPA > 3.5;
(Retrieves all students with GPA above 3.5)`
      }
    ],
    qa: [
      { q: "What is a DBMS?", a: "Database Management System — software used to create, maintain, organize, and access databases. Examples: MySQL, Oracle, MS Access." },
      { q: "What is a primary key?", a: "A field in a database table that uniquely identifies each record. No two records can have the same primary key value." },
      { q: "What is the difference between a field and a record?", a: "A field (column) holds one category of data (e.g., Last Name). A record (row) is a complete set of related fields for one entity (e.g., all info about one student)." },
      { q: "What database model is most commonly used today?", a: "The Relational Database Model — data is stored in tables linked by keys, and SQL is used to query it." },
      { q: "List three advantages of using a DBMS.", a: "Reduced redundancy, data integrity, centralized control, easier data sharing, better security, easier querying — any three." },
      { q: "What is SQL?", a: "Structured Query Language — the standard programming language used to interact with relational databases (retrieve, insert, update, delete data)." },
      { q: "What is a foreign key?", a: "A field in one table that references the primary key in another table, creating a link between the two tables." }
    ]
  },
  {
    id: 11,
    title: "Artificial Intelligence (Brief Overview)",
    icon: "🤖",
    color: "#4c1d95",
    isOverview: true,
    topics: [
      {
        heading: "What Is Artificial Intelligence?",
        content: `AI = "the science and engineering of making intelligent machines" — coined by John McCarthy in 1956.
Goal: create machines that can think and act like humans.
The Turing Test (1950, Alan Turing): if a machine can convince a human observer that it is human through conversation, it can be considered intelligent.`
      },
      {
        heading: "Types of AI Applications",
        content: `• Expert Systems – software that mimics human expert decision-making in a specific field (e.g., medical diagnosis, tax advice).
• Natural Language Processing (NLP) – enables computers to understand and generate human language (e.g., chatbots, Siri, Google Translate).
• Machine Learning – systems that learn from data and improve without explicit programming.
• Neural Networks – AI systems modeled after the human brain's structure.
• Robotics – intelligent machines that can perform physical tasks (manufacturing robots, self-driving cars).
• Intelligent Agents/Virtual Assistants – programs that perform tasks for users (Siri, Cortana, Alexa, Google Assistant).
• Computer Vision – machines that interpret and understand images (face recognition, medical imaging).`
      },
      {
        heading: "Key Points to Remember",
        content: `• AI is used in: healthcare (diagnosis), finance (fraud detection), transportation (self-driving cars), gaming, customer service (chatbots).
• Deep Blue (IBM) – chess computer that beat world champion in 1997 — a landmark AI achievement.
• AI raises ethical concerns: job displacement, bias in algorithms, privacy, weaponization.
• Your sir covered only the intro/first two slides — focus on: definition of AI, Turing Test, basic examples (expert systems, NLP, robotics, virtual assistants).`
      }
    ],
    qa: [
      { q: "What is Artificial Intelligence?", a: "AI is the science and engineering of making machines that can perform tasks that normally require human intelligence, such as reasoning, learning, and problem-solving." },
      { q: "What is the Turing Test?", a: "A test proposed by Alan Turing: if a machine can convince a human evaluator that it is human through written conversation, the machine can be considered intelligent." },
      { q: "What is an expert system?", a: "An AI program that mimics the decision-making ability of a human expert in a specific field, such as medical diagnosis or tax advice." },
      { q: "What is natural language processing?", a: "A branch of AI that enables computers to understand, interpret, and generate human language. Examples: chatbots, voice assistants, translation software." },
      { q: "Give two real-world applications of AI.", a: "Virtual assistants (Siri, Alexa), self-driving cars, medical diagnosis, fraud detection, spam filters, recommendation systems — any two." }
    ]
  }
];

const allQuestions = chapters.flatMap(ch =>
  ch.qa.map(q => ({ ...q, chapter: ch.title, chapterId: ch.id }))
);

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function App() {
  const [view, setView] = useState("home");
  const [activeChapter, setActiveChapter] = useState(null);
  const [activeTab, setActiveTab] = useState("summary");
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizIndex, setQuizIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizMode, setQuizMode] = useState("all"); // "all" or chapterId

  const startQuiz = (mode = "all") => {
    const pool = mode === "all" ? allQuestions : allQuestions.filter(q => q.chapterId === mode);
    setQuizQuestions(shuffle(pool).slice(0, Math.min(15, pool.length)));
    setQuizIndex(0);
    setShowAnswer(false);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizMode(mode);
    setView("quiz");
  };

  const handleAnswer = (correct) => {
    if (correct) setQuizScore(s => s + 1);
    if (quizIndex + 1 >= quizQuestions.length) {
      setQuizFinished(true);
    } else {
      setQuizIndex(i => i + 1);
      setShowAnswer(false);
    }
  };

  const openChapter = (ch) => {
    setActiveChapter(ch);
    setActiveTab("summary");
    setExpandedTopic(null);
    setView("chapter");
  };

  if (view === "quiz") {
    if (quizFinished) {
      const pct = Math.round((quizScore / quizQuestions.length) * 100);
      return (
        <div style={styles.container}>
          <div style={styles.quizCard}>
            <div style={{ fontSize: 64, textAlign: "center" }}>{pct >= 70 ? "🎉" : "📚"}</div>
            <h2 style={{ textAlign: "center", color: "#1e293b", marginBottom: 8 }}>Quiz Complete!</h2>
            <div style={{ textAlign: "center", fontSize: 48, fontWeight: 800, color: pct >= 70 ? "#059669" : "#dc2626" }}>{pct}%</div>
            <p style={{ textAlign: "center", color: "#64748b" }}>{quizScore} / {quizQuestions.length} correct</p>
            <p style={{ textAlign: "center", color: "#64748b", fontSize: 14 }}>
              {pct >= 80 ? "Excellent! You're ready for the exam! 🌟" : pct >= 60 ? "Good job! Review the topics you missed." : "Keep studying — you've got this! 💪"}
            </p>
            <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 24 }}>
              <button onClick={() => startQuiz(quizMode)} style={styles.btnPrimary}>Retry Quiz</button>
              <button onClick={() => setView("home")} style={styles.btnSecondary}>Back to Home</button>
            </div>
          </div>
        </div>
      );
    }
    const q = quizQuestions[quizIndex];
    return (
      <div style={styles.container}>
        <div style={styles.quizCard}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
            <button onClick={() => setView("home")} style={styles.backBtn}>← Back</button>
            <span style={{ color: "#64748b", fontSize: 14, fontWeight: 600 }}>Q {quizIndex + 1} / {quizQuestions.length}</span>
            <span style={{ color: "#059669", fontSize: 14, fontWeight: 600 }}>Score: {quizScore}</span>
          </div>
          <div style={styles.progressBar}>
            <div style={{ ...styles.progressFill, width: `${((quizIndex) / quizQuestions.length) * 100}%` }} />
          </div>
          <div style={{ background: "#f1f5f9", borderRadius: 12, padding: 20, marginBottom: 20 }}>
            <p style={{ fontSize: 11, color: "#94a3b8", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>{q.chapter}</p>
            <p style={{ fontSize: 18, fontWeight: 600, color: "#1e293b", lineHeight: 1.5, margin: 0 }}>{q.q}</p>
          </div>
          {!showAnswer ? (
            <button onClick={() => setShowAnswer(true)} style={{ ...styles.btnPrimary, width: "100%" }}>
              Show Answer
            </button>
          ) : (
            <>
              <div style={{ background: "#ecfdf5", border: "1px solid #6ee7b7", borderRadius: 12, padding: 20, marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: "#065f46", fontWeight: 700, marginBottom: 6 }}>ANSWER:</p>
                <p style={{ color: "#065f46", lineHeight: 1.6, margin: 0 }}>{q.a}</p>
              </div>
              <p style={{ textAlign: "center", color: "#64748b", fontSize: 14, marginBottom: 12 }}>Did you get it right?</p>
              <div style={{ display: "flex", gap: 12 }}>
                <button onClick={() => handleAnswer(true)} style={{ ...styles.btnPrimary, flex: 1, background: "#059669" }}>✓ Got it!</button>
                <button onClick={() => handleAnswer(false)} style={{ ...styles.btnPrimary, flex: 1, background: "#dc2626" }}>✗ Missed it</button>
              </div>
            </>
          )}
        </div>
      </div>
    );
  }

  if (view === "chapter" && activeChapter) {
    return (
      <div style={styles.container}>
        <div style={{ maxWidth: 800, margin: "0 auto", padding: "0 16px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 24 }}>
            <button onClick={() => setView("home")} style={styles.backBtn}>← Back</button>
            <div style={{ ...styles.chapterBadge, background: activeChapter.color }}>Ch {activeChapter.id}</div>
            <div>
              <p style={{ margin: 0, fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1 }}>
                {activeChapter.isOverview ? "Overview Only" : "Full Chapter"}
              </p>
              <h2 style={{ margin: 0, fontSize: 20, color: "#1e293b", fontWeight: 700 }}>{activeChapter.icon} {activeChapter.title}</h2>
            </div>
          </div>

          <div style={styles.tabRow}>
            {["summary", "qa"].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                style={{ ...styles.tab, ...(activeTab === tab ? { ...styles.tabActive, borderBottomColor: activeChapter.color, color: activeChapter.color } : {}) }}>
                {tab === "summary" ? "📖 Study Notes" : "❓ Practice Q&A"}
              </button>
            ))}
          </div>

          {activeTab === "summary" && (
            <div>
              {activeChapter.topics.map((topic, i) => (
                <div key={i} style={styles.accordion}>
                  <button onClick={() => setExpandedTopic(expandedTopic === i ? null : i)}
                    style={{ ...styles.accordionHeader, borderLeft: `4px solid ${activeChapter.color}` }}>
                    <span style={{ fontWeight: 700, color: "#1e293b" }}>{topic.heading}</span>
                    <span style={{ color: activeChapter.color, fontSize: 20 }}>{expandedTopic === i ? "−" : "+"}</span>
                  </button>
                  {expandedTopic === i && (
                    <div style={styles.accordionBody}>
                      {topic.content.split('\n').map((line, j) => (
                        <p key={j} style={{ margin: "4px 0", lineHeight: 1.7, color: "#374151" }}>{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <button onClick={() => startQuiz(activeChapter.id)}
                style={{ ...styles.btnPrimary, background: activeChapter.color, width: "100%", marginTop: 16 }}>
                Practice Questions for This Chapter →
              </button>
            </div>
          )}

          {activeTab === "qa" && (
            <div>
              {activeChapter.qa.map((item, i) => (
                <div key={i} style={styles.qaCard}>
                  <p style={{ fontWeight: 700, color: "#1e293b", marginBottom: 10 }}>Q{i + 1}: {item.q}</p>
                  <div style={{ background: "#f0fdf4", borderRadius: 8, padding: 12, borderLeft: `3px solid ${activeChapter.color}` }}>
                    <p style={{ color: "#166534", margin: 0, lineHeight: 1.6 }}><strong>A:</strong> {item.a}</p>
                  </div>
                </div>
              ))}
              <button onClick={() => startQuiz(activeChapter.id)}
                style={{ ...styles.btnPrimary, background: activeChapter.color, width: "100%", marginTop: 8 }}>
                🎯 Quiz This Chapter
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={{ maxWidth: 900, margin: "0 auto", padding: "0 16px" }}>
        <div style={styles.hero}>
          <p style={{ margin: 0, fontSize: 12, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 2 }}>ICT Exam Prep · 2 Days Left</p>
          <h1 style={{ margin: "8px 0 4px", fontSize: 32, fontWeight: 800, color: "#1e293b" }}>📚 ICT Study Guide</h1>
          <p style={{ margin: 0, color: "#64748b" }}>Understanding Computers — Morley & Parker, 16th Ed. · 10 Chapters + AI Overview</p>
          <div style={{ display: "flex", gap: 12, marginTop: 20, flexWrap: "wrap" }}>
            <button onClick={() => startQuiz("all")} style={styles.btnPrimary}>
              🎯 Full Exam Quiz (All Chapters)
            </button>
          </div>
        </div>

        <div style={styles.grid}>
          {chapters.map(ch => (
            <button key={ch.id} onClick={() => openChapter(ch)} style={styles.chapterCard}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 12 }}>
                <div style={{ ...styles.chapterBadge, background: ch.color, flexShrink: 0 }}>
                  {ch.isOverview ? "✨" : `${ch.id}`}
                </div>
                <div style={{ textAlign: "left" }}>
                  <div style={{ fontSize: 20, marginBottom: 4 }}>{ch.icon}</div>
                  <h3 style={{ margin: 0, fontSize: 15, fontWeight: 700, color: "#1e293b", lineHeight: 1.3 }}>{ch.title}</h3>
                  {ch.isOverview && <span style={{ fontSize: 11, color: "#94a3b8", background: "#f1f5f9", padding: "2px 8px", borderRadius: 20, display: "inline-block", marginTop: 4 }}>Overview only</span>}
                  <p style={{ margin: "6px 0 0", fontSize: 12, color: "#94a3b8" }}>
                    {ch.topics.length} topics · {ch.qa.length} practice Q&A
                  </p>
                </div>
              </div>
              <div style={{ marginTop: 12, height: 3, borderRadius: 2, background: ch.color, opacity: 0.3 }} />
            </button>
          ))}
        </div>

        <div style={{ textAlign: "center", marginTop: 32, padding: 20, background: "#fffbeb", borderRadius: 16, border: "1px solid #fde68a" }}>
          <p style={{ margin: 0, color: "#92400e", fontWeight: 600 }}>💡 Exam Strategy</p>
          <p style={{ margin: "8px 0 0", color: "#92400e", fontSize: 14 }}>
            Focus on: definitions, differences (RAM vs ROM, virus vs worm, LAN vs WAN), processes (machine cycle), and examples. Review all Q&A sections!
          </p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: { minHeight: "100vh", background: "#f8fafc", padding: "24px 0 40px", fontFamily: "system-ui, -apple-system, sans-serif" },
  hero: { background: "linear-gradient(135deg, #1e293b 0%, #334155 100%)", borderRadius: 20, padding: "32px 32px 28px", marginBottom: 28, color: "white" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 },
  chapterCard: { background: "white", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20, cursor: "pointer", textAlign: "left", transition: "all 0.2s", boxShadow: "0 1px 3px rgba(0,0,0,0.05)", width: "100%" },
  chapterBadge: { width: 36, height: 36, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontWeight: 800, fontSize: 15, flexShrink: 0 },
  btnPrimary: { background: "#2563eb", color: "white", border: "none", borderRadius: 10, padding: "12px 24px", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  btnSecondary: { background: "#f1f5f9", color: "#1e293b", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 24px", fontSize: 15, fontWeight: 700, cursor: "pointer" },
  backBtn: { background: "#f1f5f9", color: "#475569", border: "none", borderRadius: 8, padding: "8px 16px", fontSize: 14, cursor: "pointer", fontWeight: 600 },
  tabRow: { display: "flex", borderBottom: "2px solid #e2e8f0", marginBottom: 20 },
  tab: { padding: "10px 20px", background: "none", border: "none", borderBottom: "2px solid transparent", cursor: "pointer", fontSize: 15, fontWeight: 600, color: "#94a3b8", marginBottom: -2 },
  tabActive: { color: "#2563eb", borderBottomColor: "#2563eb" },
  accordion: { marginBottom: 8, borderRadius: 12, overflow: "hidden", border: "1px solid #e2e8f0" },
  accordionHeader: { width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "white", border: "none", cursor: "pointer", textAlign: "left" },
  accordionBody: { padding: "12px 20px 20px", background: "#f8fafc", borderTop: "1px solid #e2e8f0" },
  qaCard: { background: "white", border: "1px solid #e2e8f0", borderRadius: 12, padding: 20, marginBottom: 12 },
  quizCard: { maxWidth: 600, margin: "0 auto", background: "white", borderRadius: 20, padding: 32, boxShadow: "0 4px 24px rgba(0,0,0,0.08)" },
  progressBar: { height: 6, background: "#e2e8f0", borderRadius: 3, marginBottom: 24, overflow: "hidden" },
  progressFill: { height: "100%", background: "linear-gradient(90deg, #2563eb, #7c3aed)", borderRadius: 3, transition: "width 0.3s" },
};
