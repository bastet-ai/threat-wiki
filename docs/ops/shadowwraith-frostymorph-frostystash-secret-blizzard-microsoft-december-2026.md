# ShadowWraith, FrostyMorph, FrostyStash: Secret Blizzard .NET arsenal

## Summary

Microsoft Threat Intelligence (December 11, 2026) published a deep-dive analysis of three custom .NET-based espionage tools used by the Russian state actor **Secret Blizzard**: the **ShadowWraith** backdoor, the **FrostyStash** multi-component framework (also known as STOCKSTAY), and the **FrostyMorph** obfuscator (also known as K1MORPHER). ShadowWraith is used by **Storm-2453**, a sub-cluster of Secret Blizzard that mainly focuses on networks in Asia and the Middle East. FrostyStash is used by Secret Blizzard's **Kazuar** sub-cluster, which primarily targets networks in Europe, Asia and South America. Both sub-clusters actively target networks in Ukraine, where a significant portion of Secret Blizzard's current operations are concentrated.

## ShadowWraith backdoor

ShadowWraith is a 64-bit Windows executable written in .NET, designed for flexibility and stealth. It is a multi-stage backdoor capable of dynamically compiling and executing .NET source code, making it a highly adaptable tool for espionage and command-and-control (C2) operations. The analysis focuses on the sample with SHA-256 `c215f5a83d31fcf0e4c09866676c553a934c0885aed6914c41cbce9b56bc7f16`.

### C2 capabilities

ShadowWraith uses dynamic in-memory compilation to execute operator-supplied .NET code in two ways: on-demand execution and persistent module loading. For persistent module loading, ShadowWraith receives a module name and a source string beginning with `// Refs :`, parses the reference list, compiles the source into a separate class, and keeps the module in memory for later use. Capabilities available through persistent module loading:

- **Execute**: compiles and executes operator-supplied C# code in memory
- **ModifyInterval**: changes the module's execution or polling interval
- **GetId**: returns the implant or runtime identifier
- **Get/SetSettings**: reads or updates the implant's persistent settings
- **CleanUp**: clears temporary state or resources used by the implant
- **RegisterModule**: registers the implant or module with the C2 workflow
- **Stop**: stops active execution without removing the implant
- **RemovePersistence**: removes the implant and associated artifacts from the host
- **ListC2Mods/AddC2Mod/RemoveC2Mod**: lists, loads, or removes operator-delivered in-memory modules
- **AddC2Layer/RemoveC2Layer**: adds or removes a C2 transport configuration

### Configuration

Upon execution, ShadowWraith either reads an XML configuration file from a predefined path or uses an embedded encrypted configuration. As of this analysis, only the embedded configuration was observed during initialization. The embedded configuration is decrypted through AES using the .NET `AesCryptoServiceProvider` with default settings; the key and salt are hard-coded values. Because all symbols of ShadowWraith are mangled and stripped, XML tags in the configuration are also modified. The RSA config is XML-escaped.

The annotated configuration contains: `guid` (unique GUID generated during runtime), `gen_beacon_interval` (default beaconing sleep interval), `crypto_layer` (general cryptographic layer key config), `cc` (C2 entry; `cc_list` can have multiple entries), `cc_interval` (C2-specific sleep interval), `crypto_type` (C2-specific crypto type), `cc_url` (C2-specific URL), `aes_key` (C2-specific AES key to use).

### C2 protocol

Each C2 request passes through four layers before transmission to the C2 server. Layers 1 and 4 are typical for C2 communication; layers 2 and 3 provide configurable cryptographic and transport protection unique to ShadowWraith.

- **Layer 1 (registration payload)**: for the initial registration, ShadowWraith creates a registration request with ID 0 and sends the XML configuration as the payload. The request registers the implant by transmitting the settings and newly generated public key, enabling the server to encrypt subsequent C2 traffic to the implant. The success flag indicates whether the registration operation successfully exported the settings. The prepared plaintext structure follows the format `[INTERNAL_CODE];[FLAG];[CONFIG_DATA]`.
- **Layer 2 (general cryptographic layer)**: the prepared payload is passed into the general cryptographic layer. In the observed RSA_AES configuration, ShadowWraith generates a fresh 32-byte AES key for each outbound message and uses it to encrypt the registration payload. The AES key is wrapped with the RSA public key from the configuration. ShadowWraith then calculates a SHA1 hash over the encrypted payload and signs it with a locally generated private key, binding the ciphertext to a signature that protects integrity and authenticity. The matching implant public key is included in the exported registration settings, allowing the receiver to verify the signature. Before moving to the transport layer, the wrapped AES key and signature are byte-reversed and concatenated with the encrypted payload in a fixed order: `[RSA-encrypted AES key][RSA signature][AES ciphertext]`.
- **Layer 3 (C2-specific transport layer)**: ShadowWraith applies the C2-specific layer, defined through the `cc_list` entry. This configuration defines the destination URL, retry interval, transport-layer implementation (`cc_type`), and transport key. For the initial request, ShadowWraith uses a hard-coded build identifier as a prefix. Later requests use the backdoor's persistent settings identifier instead, producing the following structure: `[identifier];[runtime_encrypted_blob]`. For type 20785, the transport-layer payload is constructed as follows: a random 51-byte array is generated, referred to as `random_51`. `random_51` is XORed with the configured `c2_key`. The payload is XORed with the original `random_51` array. Both results from the second and third steps are concatenated to form the transport-layer payload. The resulting layout is `[XOR(random_51, transport key)][XOR(payload, random_51)]`. The first 51 bytes therefore contain the obfuscated random key material. The remaining bytes consist of the payload obfuscated with the original random array.
- **Layer 4 (HTTP delivery and encoding)**: the resulting transport-protected data is then encoded and sent through an HTTPS POST request. Depending on the configured transport format, the POST body can appear as one of the following: `3=<encoded_blob>`, `[action_key]=2&[data_key]=[encoded_data]`, `p=3&q=[encoded_blob]`.

In the samples analyzed, Layer 2 was configured with type 48 (RSA_AES encryption, protecting the AES session key through asymmetric encryption), while Layer 3 used type 20785 (XOR-based obfuscation scheme).

## FrostyStash (STOCKSTAY)

FrostyStash is a .NET-based multi-component framework consisting of a network, system, and bridge component. Each component encapsulates a distinct part of the backdoor's functionality and communicates with the other components through the bridge over inter-process communication. A multi-component architecture can provide several benefits: it can complicate analysis, as reverse engineers might need access to multiple interacting components to fully understand the malware's functionality. Google Threat Intelligence Group first publicly exposed this malware in June 2026.

### Architecture

FrostyStash separates its core functions across three cooperating processes: the bridge, network, and system components. The bridge is the central coordinator. It loads the configuration, maintains shared state in an SQLite database, and directs the other two components through local messages. The network component manages the WebSocket connection to the C2 server and moves tasking and results between the server and the bridge. The system component executes tasks on the infected host and returns the output to the bridge.

Upon execution, the bridge component loads its configuration from disk. Like the network and system components, it runs as a hidden WinForms application. Depending on the FrostyStash version, the bridge reads an encrypted configuration file and attempts to decrypt it with a PBKDF2-derived key. The key can be derived from either of two candidate passwords: a hard-coded string, or the machine name of the infected device. The bridge component also checks for the existence of an on-disk SQLite database with three tables:

- **Market**: tracks component status and stores key material.
- **News**: acts as an outbound queue. Locally generated data is prepared for C2 delivery and held there until the network component sends it. The table is cleared regularly.
- **Trade**: holds tasks received from the C2 server until the system component retrieves and executes them. This table is also cleared regularly.

The database therefore serves as the handoff point between the three processes: the network component places received tasks into Trade; the system component processes those tasks; the resulting data is staged in News for transmission. The bridge monitors this shared state and signals the appropriate component when work is available.

FrostyStash is heavily driven by timers and event handlers that coordinate initialization, component health checks, C2 communication, and recurring task processing:

- **TMR_AppInit_Tick**: application initialization. Loads database state and saved queue data, parses nested configuration objects, initializes timing values and GUIDs, and starts the worker thread and recurring timers.
- **TMR_Engine_Tick**: general scheduler. Determines when to ping the system component or re-engage the network component.
- **TMR_PingSystem_Tick**: system-component health check. Sends a Ping message to the system component every ten seconds while active.
- **TMR_PingNet_Tick**: network-component health check. Sends a Ping message to the network component every ten seconds while active.
- **TMR_CheckEvent_Tick**: keepalive transition. When the bridge considers the network path available and the keepalive condition is met, starts TMR_KeepAlive and stops the general engine timer.
- **TMR_KeepAlive_Tick**: C2 receive loop. Repeatedly instructs the network component to perform a receive cycle; when the keepalive counter expires, the bridge exits keepalive mode and returns to the general scheduler.

### IPC and C2 protocol

The three components communicate locally through Windows messages. Each component creates a window with a specific title. FrostyStash uses `EnumWindows` to find peer windows by title, then sends messages through the `SendMessage` Windows API. The receiving component interprets the data as a `COPYDATASTRUCT`, decodes it, and places it in a queue. IPC messages use the following JSON structure: `{ "Guid": "", "MessageData": "" }`. The `MessageData` JSON string depends on the kind of data sent from the bridge to the C2. It also contains a `TypeData` value that indicates the purpose of the IPC request. Available IPC requests:

- **Ping**: checks whether the peer is responsive
- **Online**: confirms the component is online and ready
- **Task**: sends a command and its settings to the system component
- **Request**: tells the network component to send or fetch data
- **Connect**: opens a WebSocket to the configured C2 URL
- **StatusConnection**: reports the current WebSocket connection state
- **Result**: returns C2 task data or command output
- **EndOfMessage**: marks the end of a message batch

### System component

The system component is entirely responsible for on-system events and actions. The following commands can be sent from the bridge to the system component to interact with it: Ping, Task, EndOfMessage. The following capabilities were observed:

- **Host reconnaissance**: collects and serializes information about the compromised system
- **File discovery**: recursively enumerates directories and identifies files that match specified patterns
- **Data collection and staging**: packages collected files into ZIP archives in memory and Base64-encodes them for transfer
- **File manipulation**: writes or appends supplied data to files and deletes selected files
- **Screen capture**: captures screenshots and Base64-encodes the resulting PNG data
- **Command execution**: launches processes and asynchronously captures their output

### Network component

The network component provides FrostyStash's WebSocket transport and acts as the relay between the bridge and the C2 server. Overall, three commands are used by the bridge to interact with the component: Ping, Connect, Request. A Connect message supplies the configured server URL. The component creates a WebSocket instance, applies the discovered proxy settings when present, registers its event handlers, and opens the connection. The WebSocket event handlers keep the bridge synchronized with the transport state. OnOpen reports that the connection is available, while OnClose and OnError report that it is no longer usable. OnMessage handles server responses and buffers data-bearing messages until the server indicates that the current batch is complete. Two messages control this batching behavior: END_OF_MESSAGES and NO_MESSAGES. When END_OF_MESSAGES arrives, the network component forwards each buffered item to the bridge as a Result and follows with EndOfMessage.

## FrostyMorph (K1MORPHER) obfuscation

Similar to Google's findings, Microsoft observed that FrostyStash and Kazuar are protected by an obfuscation library component we refer to as FrostyMorph (also known as K1MORPHER). FrostyMorph obfuscates commonly used data types and resolves them during runtime. FrostyMorph uses Squirrel3 as a random number generator during runtime deobfuscation. Unlike commonly observed data type obfuscation techniques, it derives its decryption key from the GUID metadata stream embedded within the .NET assembly. The GUID stream is a standard .NET metadata stream that contains one or more 128-bit values associated with an assembly module. These values are commonly used to identify a module or build and are not usually referenced by application logic. FrostyMorph accesses this metadata at runtime and repurposes it as cryptographic material, keeping the key outside the normal executable code path.

Whenever FrostyMorph needs to decrypt an obfuscated value, it calls its Decrypt function. The function uses a StackFrame object to identify the calling assembly's entry point. From there, MethodBase provides access to the corresponding module and its ModuleVersionId. FrostyMorph converts this GUID to a byte array and feeds it into the Squirrel3 algorithm as part of the decryption process. Microsoft Threat Intelligence has released a FrostyMorph deobfuscator to assist security researchers.

## Who is Secret Blizzard?

The United States Cybersecurity and Infrastructure Security Agency (CISA) has attributed Secret Blizzard to Center 16 of Russia's FSB, which is one of Russia's Signals Intelligence and Computer Network Operations (CNO) services responsible for intercepting and decrypting electronic data as well as the technical penetration of foreign intelligence targets. Secret Blizzard overlaps with activity tracked by other security vendors as Turla, VENOMOUS BEAR, Uroburos, Snake, Blue Python, WRAITH, and ATG26. Secret Blizzard is known for targeting a wide array of verticals, but most prominently ministries of foreign affairs, embassies, government offices, defense departments, and defense-related companies worldwide. Secret Blizzard focuses on gaining long-term access to systems for intelligence collection using extensive resources such as multiple backdoors, including some with peer-to-peer functionality and C2 communication channels. During intrusions, the threat actor collects and exfiltrates documents, PDFs, and email content. In general, Secret Blizzard seeks out information of political importance with a particular interest in advanced research that might impact international political issues.

## Mitigation and protection guidance

To harden networks against the Secret Blizzard activity listed above, defenders can implement the following:

- Enable network protection in Microsoft Defender for Endpoint.
- Ensure that tamper protection is enabled in Microsoft Defender for Endpoint.
- Run endpoint detection and response (EDR) in block mode so that Microsoft Defender for Endpoint can block malicious artifacts, even when your non-Microsoft antivirus does not detect the threat or when Microsoft Defender Antivirus is running in passive mode.
- Configure investigation and remediation in full automated mode to let Microsoft Defender for Endpoint take immediate action on alerts to resolve breaches, significantly reducing alert volume.
- Turn on cloud-delivered protection in Microsoft Defender Antivirus or the equivalent for your antivirus product to cover rapidly evolving threat actor tools and techniques.
- Turn on Microsoft Defender Antivirus real-time protection.
- Turn on Safe Links and Safe Attachments in Microsoft Defender for Office 365.
- Utilize Windows Firewall or an enterprise firewall solution to help prevent or restrict outbound RDP connection attempts to external or public networks.
- Microsoft Defender XDR customers can implement attack surface reduction rules to harden an environment against techniques used by threat actors. Block execution of potentially obfuscated scripts. Block executable content from email client and webmail. Block process creations originating from PSExec and WMI commands. Block executable files from running unless they meet a prevalence, age, or trusted list criterion.

## Microsoft Defender detections

Microsoft Defender customers can refer to the list of applicable detections below. Microsoft Defender coordinates detection, prevention, investigation, and response across endpoints, identities, email, apps to provide integrated protection against attacks like the threat discussed in this blog.

| Tactic | Observed activity | Microsoft Defender coverage |
| --- | --- | --- |
| Execution | Execution of malware components | Microsoft Defender Antivirus - HackTool:MSIL/FrostyStash.Bdha, HackTool:MSIL/FrostyStash.C!dha, Backdoor:Win64/ShadowWraith.A!dha, Backdoor:MSIL/ShadowWraith.B!dha, HackTool:MSIL/FrostyStash.AA!dha, HackTool:MSIL/FrostyStash.F!dha, HackTool:MSIL/FrostyStash.BA!dha, HackTool:MSIL/FrostyMorph.A!dha |

## Indicators of compromise

- SHA-256 ShadowWraith: `c215f5a83d31fcf0e4c09866676c553a934c0885aed6914c41cbce9b56bc7f16`, `5e83b384a2f3d824611152e9dc7e7537b8f97908a9e86920ad83ecffa8687b71`
- SHA-256 FrostyStash bridge component: `2af7b513c05e76d7da5f75bb0a223c894a706c99ef2c2ddfe4eae542f95a08e0`
- SHA-256 FrostyStash network component: `dfd5cb91d06b9649d4cab500343af80ad1144a9e46641cc406f43dd169003c22`
- SHA-256 FrostyStash system component: `e1d16fb635060d23e889b0617d77f0cf06d00cc19b43a2c8b5ac53ac027ac722`

## Source

Microsoft Threat Intelligence, "ShadowWraith & FrostyMorph: Reverse engineering Secret Blizzard's .NET arsenal" (December 11, 2026), https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/
