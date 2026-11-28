# Topic 7 — Electronics, Semiconductors and Computer Technology — High-Yield Tables

## Table 1: Computer Generations Summary Matrix

| Generation | Era | Primary Hardware Switching Logic | Primary Memory / Storage | Programming Languages | Representative Systems |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **I** | 1940–1956 | **Vacuum Tubes (Thermionic Valves)** | Magnetic Drums, Mercury Delay Lines | Machine Language, Binary code | ENIAC, EDVAC, EDSAC, UNIVAC-I |
| **II** | 1956–1963 | **Discrete Transistors** | Magnetic Core Memory, Magnetic Tapes | Early High-Level: FORTRAN, COBOL | IBM 1620, IBM 7094, UNIVAC 1107 |
| **III** | 1964–1971 | **Integrated Circuits (SSI & MSI ICs)**| Semiconductor Memory, Magnetic Disks | Operating Systems, BASIC, Pascal | IBM System/360, PDP-8 Minicomputer |
| **IV** | 1971–Present | **Microprocessors (LSI & VLSI Chips)** | Semiconductor RAM/ROM, Hard Disks | High-Level, C, C++, SQL, GUI OS | Personal Computers (PCs), Apple Macintosh |
| **V** | Present & Beyond | **ULSI, Parallel Processing, Quantum Chips**| Optical Storage, High-Speed SSDs, Cloud | AI Languages, Python, Java, Prolog | Supercomputers, Notebooks, AI Systems |

---

## Table 2: Programming Language Generations

| Generation | Taxonomy Category | Operational Characteristics | High-Yield Must-Score Examples |
| :--- | :--- | :--- | :--- |
| **1GL** | Machine Language | Directly executed by CPU; pure binary strings ($0$s and $1$s); architecture-dependent | Native machine code |
| **2GL** | Assembly Language | Low-level symbolic code using human-readable mnemonics; translated by an Assembler | Assembly Language (x86, ARM) |
| **3GL** | High-Level Languages | English-like procedural / object-oriented syntax; translated by Compilers or Interpreters | FORTRAN, COBOL, BASIC, C, C++, Java, Python |
| **4GL** | Non-Procedural Languages | Declarative syntax stating "what" result is desired rather than "how" to compute it | SQL, Report Generators, QBE |
| **5GL** | AI / Logic Programming | Constraint- and logic-based rule programming used for artificial intelligence | **Prolog, OPS5, Mercury** |

---

## Table 3: Digital Memory Conversion Ladder

| Storage Unit | Equivalent in Bits / Bytes | Exact Calculation | Common Applications |
| :--- | :--- | :--- | :--- |
| **Bit (b)** | $0$ or $1$ | Single binary digit | Elementary unit of data |
| **Nibble** | $4\text{ bits}$ | Half a Byte | BCD representation |
| **Byte (B)** | $8\text{ bits}$ | $1\text{ Byte}$ | Base memory addressing unit |
| **Kilobyte (KB)** | $1,024\text{ Bytes}$ | $2^{10}\text{ Bytes} = 8,192\text{ bits}$ | Small text documents |
| **Megabyte (MB)** | $1,024\text{ KB}$ | $2^{20}\text{ Bytes} = \mathbf{1,048,576\text{ Bytes}}$ | MP3 audio files ($\sim 5\text{ MB}$) |
| **Gigabyte (GB)** | $1,024\text{ MB}$ | $2^{30}\text{ Bytes} \approx 1.07 \times 10^9\text{ Bytes}$| System RAM, High-Def movies |
| **Terabyte (TB)** | $1,024\text{ GB}$ | $2^{40}\text{ Bytes} \approx 1.10 \times 10^{12}\text{ Bytes}$| Secondary Hard Drives (HDDs/SSDs) |
| **Petabyte (PB)** | $1,024\text{ TB}$ | $2^{50}\text{ Bytes}$ | Enterprise Data Centres, Cloud Storage |
| **Exabyte (EB)** | $1,024\text{ PB}$ | $2^{60}\text{ Bytes}$ | Global Internet monthly traffic |
| **Zettabyte (ZB)** | $1,024\text{ EB}$ | $2^{70}\text{ Bytes}$ | Worldwide aggregate digital data |
| **Yottabyte (YB)** | $1,024\text{ ZB}$ | $2^{80}\text{ Bytes}$ | Global data projections |

---

## Table 4: OSI 7-Layer Reference Model vs TCP/IP

| Layer # | OSI Layer Name | Primary Function | Data Unit | Protocols & Hardware Devices |
| :---: | :--- | :--- | :---: | :--- |
| **7** | **Application** | User-facing network services & interfaces | Data | HTTP, HTTPS, FTP, SMTP, DNS, Telnet |
| **6** | **Presentation**| Data formatting, encryption, and compression | Data | SSL/TLS, JPEG, MPEG, ASCII |
| **5** | **Session** | Establishes, manages, and terminates dialogs | Data | NetBIOS, RPC, Sockets |
| **4** | **Transport** | End-to-end reliable data delivery & flow control | Segment | TCP (Reliable), UDP (Fast/Streaming) |
| **3** | **Network** | Logical addressing and shortest path routing | **Packet** | **IP (IPv4, IPv6)**, ICMP; **Routers** |
| **2** | **Data Link** | Physical frame transmission & error detection | **Frame** | **MAC Address ($48\text{-bit}$)**, Ethernet; **Switches, Bridges** |
| **1** | **Physical** | Raw bit stream transmission over physical medium| **Bits** | Cables, Connectors, **Repeaters, Hubs** |

---

## Table 5: India's Supercomputing Installations (NSM & Legacy)

| Supercomputer | Host Institution | Computing Power | Key Applications |
| :--- | :--- | :---: | :--- |
| **PowerEdge XE 9680**| Shakti Cloud, Yotta Data Services, Mumbai| **$84.31\text{ Petaflops}$**| Commercial Cloud AI workloads (Fastest installed in India) |
| **AIRAWAT-PSAI** | C-DAC, Pune | **$8.50\text{ Petaflops}$**| National AI compute platform (Fastest indigenously developed) |
| **PARAM Pravega** | IISc, Bengaluru | $3.3\text{ Petaflops}$ | High-performance academic research simulations |
| **PARAM Kamrupa** | IIT-Guwahati | $838\text{ TFLOPS}$ | Weather modeling, bioinformatics, high-power microwaves |
| **PARAM Ganga** | IIT-Roorkee | $1.66\text{ Petaflops}$ | Computational fluid dynamics, civil engineering modeling |
| **PARAM Shivay** | IIT-BHU | $833\text{ TFLOPS}$ | First supercomputer installed under NSM |
| **Pratyush & Mihir** | IITM Pune & NCMRWF Noida | $6.8\text{ Petaflops}$ (Combined)| Monsoon forecasting, cyclone prediction, climate research |
| **ANUPAM Series** | Bhabha Atomic Research Centre (BARC) | Multi-node parallel systems | Nuclear reactor design, molecular dynamics, atomic research |

---