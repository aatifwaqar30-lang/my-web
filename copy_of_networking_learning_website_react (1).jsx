import React from "react";
import { motion } from "framer-motion";
import { Search, ShieldCheck, Network, Globe, Server, Cpu, Lock, Activity } from "lucide-react";

export default function NetworkingLearningWebsite() {
  const [activeTab, setActiveTab] = React.useState("LAN");
  const [searchTerm, setSearchTerm] = React.useState("");
  const [selectedTopic, setSelectedTopic] = React.useState(null);
  const [tapEffect, setTapEffect] = React.useState({ show: false, x: 0, y: 0 });
  const [activeDetailTab, setActiveDetailTab] = React.useState("overview");
  const [bootComplete, setBootComplete] = React.useState(false);
  const [mousePosition, setMousePosition] = React.useState({ x: 0, y: 0 });
  const [showMatrix, setShowMatrix] = React.useState(true);
  const [loadingProgress, setLoadingProgress] = React.useState(0);

  React.useEffect(() => {
    const move = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener("mousemove", move);

    return () => window.removeEventListener("mousemove", move);
  }, []);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setBootComplete(true), 800);
          return 100;
        }
        return prev + 2;
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  if (!bootComplete) {
    return (
      <div className="min-h-screen bg-black text-green-400 flex items-center justify-center overflow-hidden relative font-mono">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.15),transparent_60%)]"></div>

        <div className="absolute inset-0 opacity-10 bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:35px_35px]"></div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative z-10 w-full max-w-5xl px-10"
        >
          <div className="mb-12 text-center">
            <div className="text-green-400 tracking-[0.5em] text-xl mb-6 animate-pulse">
              CYBER NETWORK SYSTEM
            </div>

            <div className="flex flex-col items-center justify-center mb-8">
              <div className="flex items-center gap-4">
                <h1 className="text-7xl md:text-8xl font-black leading-none bg-gradient-to-r from-green-300 via-cyan-300 to-green-500 bg-clip-text text-transparent">
                  INITIALIZING
                </h1>

                <div className="flex gap-2 mt-4">
                  <span className="w-4 h-4 rounded-full bg-green-400 animate-pulse"></span>
                  <span className="w-4 h-4 rounded-full bg-cyan-400 animate-pulse delay-150"></span>
                  <span className="w-4 h-4 rounded-full bg-purple-400 animate-pulse delay-300"></span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#050816] border border-green-500/30 rounded-[40px] p-10 shadow-[0_0_80px_rgba(74,222,128,0.15)] backdrop-blur-xl">
            <div className="space-y-5 text-xl md:text-2xl">
              <div className="flex justify-between">
                <span>[ OK ] Loading DNS modules...</span>
                <span className="text-cyan-400">COMPLETE</span>
              </div>

              <div className="flex justify-between">
                <span>[ OK ] Establishing secure TCP connection...</span>
                <span className="text-cyan-400">COMPLETE</span>
              </div>

              <div className="flex justify-between">
                <span>[ OK ] Activating packet visualizer...</span>
                <span className="text-cyan-400">COMPLETE</span>
              </div>

              <div className="flex justify-between">
                <span>[ RUNNING ] Launching cyber interface...</span>
                <span className="text-yellow-400 animate-pulse">RUNNING</span>
              </div>
            </div>

            <div className="mt-14">
              <div className="flex justify-between mb-4 text-xl">
                <span>SYSTEM BOOT</span>
                <span>{loadingProgress}%</span>
              </div>

              <div className="h-5 bg-black rounded-full overflow-hidden border border-green-500/30">
                <motion.div
                  className="h-full bg-gradient-to-r from-green-400 via-cyan-400 to-green-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${loadingProgress}%` }}
                />
              </div>
            </div>

            <div className="mt-14 grid md:grid-cols-3 gap-6">
              <div className="bg-black/60 border border-green-500/20 rounded-3xl p-6">
                <div className="text-green-400 text-lg mb-2">NETWORK</div>
                <div className="text-3xl font-black">ONLINE</div>
              </div>

              <div className="bg-black/60 border border-cyan-500/20 rounded-3xl p-6">
                <div className="text-cyan-400 text-lg mb-2">PACKETS</div>
                <div className="text-3xl font-black">LIVE</div>
              </div>

              <div className="bg-black/60 border border-purple-500/20 rounded-3xl p-6">
                <div className="text-purple-400 text-lg mb-2">SECURITY</div>
                <div className="text-3xl font-black">ACTIVE</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  
  const downloadNotes = () => {
    const notes = `NETWORKING NOTES

IP ADDRESS:
- Device identity on network
- Example: 192.168.1.1

PORTS:
- Logical communication doors
- 80 HTTP
- 443 HTTPS

DNS:
- Converts domain into IP address

TCP:
- Reliable communication

UDP:
- Fast communication

LAN:
- Local Area Network

WAN:
- Wide Area Network`;

    const blob = new Blob([notes], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "networking-notes.txt";
    a.click();

    URL.revokeObjectURL(url);
  };
  const ipDetails = [
    {
      title: "1. IP Address Kya Hota Hai?",
      content:
        "IP Address internet par device ki identity hoti hai. Agar IP nahi hoga to network kisi device ko find nahi kar paayega.",
      visual: "DEVICE → IP ADDRESS → INTERNET",
    },
    {
      title: "2. Real Life Example",
      content:
        "Jaise courier bhejne ke liye ghar ka address chahiye hota hai, waise data bhejne ke liye IP address chahiye hota hai.",
      visual: "House Address = Device IP",
    },
    {
      title: "3. IPv4 Structure",
      content:
        "IPv4 4 blocks se milkar banta hai. Har block 0 se 255 ke beech hota hai.",
      visual: "192 . 168 . 1 . 1",
    },
    {
      title: "4. Public vs Private IP",
      content:
        "Public IP internet par visible hota hai. Private IP ghar ke network ke andar use hota hai.",
      visual: "Internet → Public IP → Router → Private IP",
    },
    {
      title: "5. Static vs Dynamic IP",
      content:
        "Static IP fix rehta hai. Dynamic IP automatically change hota rehta hai.",
      visual: "Static = Fixed | Dynamic = Changing",
    },
    {
      title: "6. IPv6",
      content:
        "IPv4 addresses khatam hone lage isliye IPv6 introduce hua jisme bahut zyada addresses available hain.",
      visual: `IPv4 → Limited
IPv6 → Massive`,
    },
    {
      title: "7. Ethical Hacking Me Use",
      content:
        "Target identify karna, scanning karna aur communication samajhna IP ke bina possible nahi hai.",
      visual: "Recon → Scan → Analyze",
    },
  ];

  const portDetails = [
    {
      title: "1. What is a Port?",
      content:
        "Port ek logical door hota hai jahan specific service chalti hai.",
      visual: "DEVICE → PORT → SERVICE",
    },
    {
      title: "2. Real Life Analogy",
      content:
        "IP building address hai aur Port room number.",
      visual: `Building = IP
Room = Port`,
    },
    {
      title: "3. Common Ports",
      content:
        "80 = HTTP, 443 = HTTPS, 22 = SSH, 21 = FTP",
      visual: `80 → HTTP
443 → HTTPS
22 → SSH`,
    },
    {
      title: "4. Why Ports Exist",
      content:
        "Ek hi device par multiple services chal sake isliye ports use hote hain.",
      visual: "1 Device → Multiple Services",
    },
    {
      title: "5. Open Port",
      content:
        "Agar service running hai to port open hota hai.",
      visual: "OPEN PORT → ACTIVE SERVICE",
    },
    {
      title: "6. Closed Port",
      content:
        "Agar service available nahi hai to port closed hota hai.",
      visual: "CLOSED PORT → NO SERVICE",
    },
    {
      title: "7. Ethical Hacking Usage",
      content:
        "Port scanning se pata chalta hai target pe kaunsi services chal rahi hain.",
      visual: "SCAN → DETECT → ANALYZE",
    },
  ];

  const dnsDetails = [
    {
      title: "1. What is DNS?",
      content:
        "DNS domain name ko IP address me convert karta hai.",
      visual: "google.com → IP Address",
    },
    {
      title: "2. Real Life Analogy",
      content:
        "Phone contacts ki tarah. Naam save hota hai number nahi yaad rakhna padta.",
      visual: "Name → Number",
    },
    {
      title: "3. Example",
      content:
        "google.com → IP Address",
      visual: "Browser → DNS → Server",
    },
    {
      title: "4. Why DNS Needed?",
      content:
        "Hum humans names yaad rakhte hain, computers IP samajhte hain.",
      visual: `Human → Domain
Computer → IP`,
    },
    {
      title: "5. Command Practice",
      content:
        "nslookup google.com",
      visual: "DNS Lookup Running...",
    },
    {
      title: "6. Ethical Hacking Usage",
      content:
        "Reconnaissance aur information gathering me DNS bahut use hota hai.",
      visual: "Recon → DNS Info → Target",
    },
  ];

  const tcpUdpDetails = [
    {
      title: "1. TCP Handshake Process",
      content:
        "TCP connection establish karne se pehle proper verification karta hai using 3-way handshake.",
      visual: "CLIENT → SYN\nSERVER → SYN ACK\nCLIENT → ACK",
    },
    {
      title: "2. TCP Reliability",
      content:
        "TCP ensure karta hai ki packets lost na ho aur correct order me receive ho.",
      visual: "SEND → VERIFY → RESEND → RECEIVE",
    },
    {
      title: "3. TCP Real Usage",
      content:
        "Banking, login systems, email aur websites TCP use karte hain because safety important hoti hai.",
      visual: "LOGIN\nPAYMENT\nEMAIL",
    },
    {
      title: "4. UDP Fast Communication",
      content:
        "UDP me verification nahi hota. Isliye communication bahut fast hota hai.",
      visual: "FAST SEND → DIRECT RECEIVE",
    },
    {
      title: "5. UDP Real Usage",
      content:
        "Gaming, livestreams aur voice calls UDP use karte hain because low latency important hoti hai.",
      visual: "GAME\nVOICE CALL\nLIVE STREAM",
    },
    {
      title: "6. TCP vs UDP Speed Test",
      content:
        "TCP secure but slower hota hai. UDP fast but less reliable hota hai.",
      visual: "TCP = SAFE + SLOW\nUDP = FAST + RISKY",
    },
    {
      title: "7. Packet Loss Concept",
      content:
        "UDP packet loss ignore karta hai but TCP lost packet ko dubara bhejta hai.",
      visual: "UDP → IGNORE LOSS\nTCP → RESEND PACKET",
    },
    {
      title: "8. Hacker Perspective",
      content:
        "Network traffic analysis me TCP aur UDP packets ko alag identify karna important hota hai.",
      visual: `ANALYZE → PACKETS → PROTOCOL`,
    },
    {
      title: "9. Gaming Example",
      content:
        "Agar game me 1 packet miss bhi ho jaye to gameplay continue hota hai. Isliye UDP better hai.",
      visual: `PLAYER → GAME SERVER → LIVE ACTION`,
    },
    {
      title: "10. Banking Example",
      content:
        "Agar banking transaction me packet loss ho jaye to paisa galat transfer ho sakta hai. Isliye TCP use hota hai.",
      visual: `USER → BANK SERVER → VERIFIED DELIVERY`,
    },
    {
      title: "11. TCP vs UDP Comparison Table",
      content:
        "TCP reliable hai aur UDP fast. Dono ka use-case different hota hai.",
      visual: "TCP  → Reliable  → Slow\nUDP  → Fast      → Unreliable",
    },
    {
      title: "12. Final Understanding",
      content:
        "Agar accuracy important hai to TCP. Agar speed important hai to UDP.",
      visual: "SAFE WORK → TCP\nREALTIME WORK → UDP",
    },
  ];

  const Section = ({ title, data }) => (
    <div className="mb-24">
      <div className="sticky top-0 bg-gray-950 py-4 z-10">
        <h2 className="text-6xl font-black border-l-8 border-green-400 pl-6">
          {title}
        </h2>
      </div>

      <div className="space-y-10 mt-10">
        {data.map((item, index) => (
          <div
            key={index}
            className="grid lg:grid-cols-2 gap-8 bg-gradient-to-br from-gray-900 to-[#08111f] border border-gray-800 rounded-[40px] p-8 shadow-2xl hover:border-green-500 hover:shadow-[0_0_35px_rgba(74,222,128,0.25)] transition-all duration-300"
          >
            <div>
              <div className="flex items-center gap-5 mb-6">
                <div className="w-16 h-16 rounded-full bg-green-400 text-black flex items-center justify-center text-2xl font-black">
                  {index + 1}
                </div>

                <h3 className="text-3xl font-bold leading-tight">
                  {item.title}
                </h3>
              </div>

              <p className="text-xl leading-relaxed text-gray-300">
                {item.content}
              </p>
            </div>

            <div className="bg-black rounded-[30px] border border-green-500 p-8 flex flex-col items-center justify-center overflow-auto relative before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.08),transparent_70%)]">
              <div className="text-8xl mb-6 z-10">
                {title.includes("IP") && "🌐"}
                {title.includes("Ports") && "🚪"}
                {title.includes("DNS") && "🛰️"}
                {title.includes("TCP") && "📡"}
              </div>

              <pre className="text-green-400 text-2xl font-mono whitespace-pre-wrap text-center leading-relaxed animate-pulse z-10">
                {item.visual}
              </pre>

              <div className="mt-8 grid grid-cols-3 gap-4 z-10">
                <div className="bg-green-500/10 border border-green-500 rounded-2xl p-4 text-center">
                  <div className="text-4xl mb-2">💻</div>
                  <div className="text-sm text-gray-300">Device</div>
                </div>

                <div className="bg-cyan-500/10 border border-cyan-500 rounded-2xl p-4 text-center">
                  <div className="text-4xl mb-2">📶</div>
                  <div className="text-sm text-gray-300">Network</div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500 rounded-2xl p-4 text-center">
                  <div className="text-4xl mb-2">🖥️</div>
                  <div className="text-sm text-gray-300">Server</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const topicFullDetails = {
    "IP Address": {
      title: "IP Address",
      image: "🌐",
      description: "IP Address network me har device ki unique identity hoti hai.",
      example: "192.168.1.1",
      analogy: "Jaise ghar ka address courier ke liye important hota hai waise internet par device ka address IP hota hai.",
      usage: "YouTube, Instagram, Google sab IP ke through connect hote hain.",
      hackerView: "Hackers target ki identity aur location analyze karne ke liye IP use karte hain.",
      flow: "DEVICE → ROUTER → ISP → INTERNET",
      quiz: "Question: Agar IP nahi hoga to kya device internet access kar payega?",
    },
    Ports: {
      title: "Ports",
      image: "🚪",
      description: "Ports logical communication doors hote hain.",
      example: "80 HTTP | 443 HTTPS",
      analogy: "IP building hai aur Port room number.",
      usage: "Browser websites open karne ke liye ports use karta hai.",
      hackerView: "Port scanning se active services detect hoti hain.",
      flow: "DEVICE → PORT → SERVICE",
      quiz: "Question: HTTPS mostly kis port par run karta hai?",
    },
    DNS: {
      title: "DNS",
      image: "🛰️",
      description: "DNS domain ko IP me convert karta hai.",
      example: "google.com → IP",
      analogy: "Phone contacts ki tarah naam ko number me convert karta hai.",
      usage: "Browser pe naam type karte hi DNS kaam karta hai.",
      hackerView: "Reconnaissance me DNS records bahut useful hote hain.",
      flow: "DOMAIN → DNS → SERVER",
      quiz: "Question: Human names samajhta hai ya IP?",
    },
    TCP: {
      title: "TCP",
      image: "📡",
      description: "Reliable protocol jo safely data deliver karta hai.",
      example: "Bank login systems",
      analogy: "Courier confirmation system ki tarah.",
      usage: "Login aur payments TCP use karte hain.",
      hackerView: "Packet analysis me TCP bahut important protocol hai.",
      flow: "SEND → VERIFY → RECEIVE",
      quiz: "Question: TCP speed ko priority deta hai ya reliability ko?",
    },
    UDP: {
      title: "UDP",
      image: "⚡",
      description: "Fast protocol jo speed ko priority deta hai.",
      example: "Gaming and live streaming",
      analogy: "Live commentary ki tarah jahan speed important hai.",
      usage: "Voice calls aur games me use hota hai.",
      hackerView: "DDoS attacks me UDP misuse bhi hota hai.",
      flow: "FAST SEND → QUICK RECEIVE",
      quiz: "Question: Gaming me TCP better hai ya UDP?",
    },
  };

  const filteredTopics = [
    "IP Address",
    "Ports",
    "DNS",
    "TCP",
    "UDP",
    "Router",
    "Packets",
    "HTTP/HTTPS",
    "OSI Model",
    "MAC Address",
    "LAN/WAN",
    "Subnetting",
  ].filter((topic) =>
    topic.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const cyberStats = [
    {
      icon: <ShieldCheck className="w-10 h-10" />,
      title: "Security",
      value: "99.9%",
    },
    {
      icon: <Network className="w-10 h-10" />,
      title: "Protocols",
      value: "25+",
    },
    {
      icon: <Server className="w-10 h-10" />,
      title: "Servers",
      value: "Global",
    },
    {
      icon: <Cpu className="w-10 h-10" />,
      title: "Packets",
      value: "Millions",
    },
  ];

  const networkTypes = [
    {
      name: "LAN",
      full: "Local Area Network",
      detail:
        "Chhota network jo ghar, school ya office ke andar use hota hai.",
      example: "Home Wi-Fi",
    },
    {
      name: "WAN",
      full: "Wide Area Network",
      detail:
        "Bahut bada network jo cities aur countries ko connect karta hai.",
      example: "Internet",
    },
    {
      name: "MAN",
      full: "Metropolitan Area Network",
      detail:
        "Ek city level ka network.",
      example: "City cable network",
    },
    {
      name: "PAN",
      full: "Personal Area Network",
      detail:
        "Personal devices ka small network.",
      example: "Bluetooth",
    },
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-white overflow-x-hidden selection:bg-green-400 selection:text-black relative">
      <div
        className="fixed w-[500px] h-[500px] rounded-full pointer-events-none z-0 blur-3xl opacity-20 bg-green-400 transition-transform duration-200"
        style={{
          left: mousePosition.x - 250,
          top: mousePosition.y - 250,
        }}
      ></div>

      {showMatrix && (
        <div className="fixed inset-0 pointer-events-none opacity-[0.07] z-0 overflow-hidden font-mono text-green-400 text-sm leading-4 whitespace-pre-wrap animate-pulse">
          {Array.from({ length: 80 })
            .map(
              () =>
                Math.random().toString(2).substring(2, 90)
            )
            .join("\n")}
        </div>
      )}
      <div className="fixed inset-0 opacity-[0.06] pointer-events-none bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.08)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="fixed top-0 left-0 w-full h-20 bg-gradient-to-b from-green-500/10 to-transparent pointer-events-none"></div>

      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => setShowMatrix(!showMatrix)}
          className="px-6 py-3 rounded-2xl bg-black/70 border border-green-500/30 backdrop-blur-xl hover:border-green-400 transition-all text-green-300 font-bold tracking-wide"
        >
          {showMatrix ? "MATRIX ON" : "MATRIX OFF"}
        </button>
      </div>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-0 w-96 h-96 bg-green-500/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] bg-cyan-500/10 blur-3xl rounded-full"></div>
      </div>

      <div className="min-h-screen flex flex-col items-center justify-center text-center px-6 border-b border-gray-800 relative">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 inline-flex items-center gap-4 px-8 py-3 rounded-full border border-green-500/40 bg-black/60 backdrop-blur-2xl text-green-400 text-xl font-bold tracking-[0.3em] shadow-[0_0_30px_rgba(74,222,128,0.15)]"
        >
          <div className="w-3 h-3 rounded-full bg-green-400 animate-ping"></div>
          CYBER NETWORK LAB
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          className="text-7xl md:text-[9rem] font-black mb-8 leading-none bg-gradient-to-r from-green-300 via-cyan-300 to-green-500 bg-clip-text text-transparent drop-shadow-[0_0_35px_rgba(74,222,128,0.35)] tracking-tight"
        >
          CYBER<br />NETWORK
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-2xl text-gray-300 max-w-4xl leading-relaxed mb-10"
        >
          Real hackers packets, protocols aur traffic flows ko visualize karte hain. Ye cyber interface networking ko boring theory ki jagah live hacker-system experience ki tarah show karta hai.
        </motion.p>

        <div className="relative w-full max-w-3xl mb-10">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-green-400" />

          <input
            type="text"
            placeholder="Search networking topic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-black/70 border border-green-500 rounded-full py-5 pl-16 pr-6 text-xl outline-none focus:ring-4 focus:ring-green-500/20"
          />
        </div>

        

        <div className="grid md:grid-cols-4 gap-6 w-full max-w-6xl mb-16">
          {networkTypes.map((type, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-900 to-black border border-green-500 rounded-[30px] p-8 hover:scale-105 hover:shadow-[0_0_30px_rgba(74,222,128,0.35)] transition-all duration-300 group cursor-pointer"
            >
              <h2 className="text-4xl font-black text-green-400 mb-4">
                {type.name}
              </h2>

              <p className="text-lg text-gray-300 group-hover:text-white transition">{type.full}</p>

              <div className="mt-6 h-2 bg-gray-800 rounded-full overflow-hidden">
                <div className="h-full w-3/4 bg-gradient-to-r from-green-400 to-cyan-400 rounded-full"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
          {cyberStats.map((stat, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-black/70 border border-gray-800 rounded-[30px] p-8 backdrop-blur-xl hover:border-green-500 transition-all"
            >
              <div className="text-green-400 mb-4">{stat.icon}</div>
              <h3 className="text-2xl font-black mb-2">{stat.title}</h3>
              <p className="text-3xl text-cyan-400 font-bold">{stat.value}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="min-h-screen px-6 py-20 border-b border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="relative text-center mb-20">
            <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-[500px] h-[500px] bg-green-400/10 rounded-full blur-3xl"></div>
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-green-500/30 bg-black/40 backdrop-blur-xl text-green-400 tracking-[0.3em] text-sm mb-8">
              LIVE INTERACTIVE TOPICS
            </div>

            <h1 className="text-7xl md:text-8xl font-black mb-8 leading-none bg-gradient-to-r from-green-300 via-cyan-300 to-purple-300 bg-clip-text text-transparent">
              NETWORK
              <br />
              MATRIX
              <div className="mt-6 flex justify-center gap-3">
                <span className="w-3 h-3 rounded-full bg-green-400 animate-ping"></span>
                <span className="w-3 h-3 rounded-full bg-cyan-400 animate-ping delay-150"></span>
                <span className="w-3 h-3 rounded-full bg-purple-400 animate-ping delay-300"></span>
              </div>
            </h1>

            <p className="text-2xl text-gray-400 max-w-4xl mx-auto leading-relaxed">
              Explore networking concepts like an interactive cyber system instead of boring notes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-[1200px] relative">
            {filteredTopics.map((topic, index) => (
              <div
                key={index}
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setTapEffect({
                    show: true,
                    x: e.clientX - rect.left,
                    y: e.clientY - rect.top,
                  });

                  setTimeout(() => {
                    setTapEffect((prev) => ({ ...prev, show: false }));
                  }, 600);

                  setSelectedTopic(topic);
                  setActiveDetailTab("overview");
                }}
                className="bg-gradient-to-br from-[#08111f] via-black to-[#03111d] border border-gray-800 rounded-[35px] p-8 hover:border-green-400 hover:-translate-y-4 hover:rotate-x-6 hover:scale-[1.03] active:scale-95 hover:shadow-[0_0_60px_rgba(74,222,128,0.45)] transition-all duration-500 cursor-pointer relative overflow-hidden group backdrop-blur-xl before:absolute before:inset-0 before:bg-green-400/5 before:animate-pulse"
              >
                <div className="absolute top-0 right-0 w-40 h-40 bg-green-400/10 blur-3xl rounded-full"></div>

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500">
                  <div className="absolute top-4 left-4 text-green-400 text-xs font-mono animate-pulse">SCANNING NODE...</div>
                  <div className="absolute bottom-4 right-4 text-cyan-400 text-xs font-mono">ACCESS GRANTED</div>
                </div>

                <div className="text-5xl font-black text-green-400 mb-4 drop-shadow-[0_0_20px_rgba(74,222,128,0.6)] relative z-10">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <h2 className="text-3xl font-black relative z-10 tracking-wide mb-3">{topic}</h2>

                <p className="text-gray-400 relative z-10 text-lg leading-relaxed">
                  ACCESS NODE • CLICK TO ENTER LIVE CYBER TERMINAL
                </p>

                {tapEffect.show && (
                  <span
                    className="absolute rounded-full bg-green-400/30 animate-ping pointer-events-none"
                    style={{
                      left: tapEffect.x,
                      top: tapEffect.y,
                      width: '180px',
                      height: '180px',
                      transform: 'translate(-50%, -50%)',
                    }}
                  />
                )}

                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.08),transparent_70%)] transition duration-500"></div>

                <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full bg-gradient-to-r from-green-400 to-cyan-400 transition-all duration-500"></div>
              </div>
            ))}
          </div>

          {selectedTopic && topicFullDetails[selectedTopic] && (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.92, y: 40 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-20 border border-green-500/30 rounded-[45px] overflow-hidden bg-[#050816]/95 backdrop-blur-2xl shadow-[0_0_80px_rgba(74,222,128,0.15)]"
            >
              <div className="relative p-12 border-b border-gray-800 overflow-hidden">
                <div className="absolute top-0 right-0 text-[14rem] opacity-10">
                  {topicFullDetails[selectedTopic].image}
                </div>

                <div className="relative z-10 flex flex-col lg:flex-row items-start justify-between gap-10">
                  <div>
                    <div className="text-8xl mb-5">
                      {topicFullDetails[selectedTopic].image}
                    </div>

                    <h2 className="text-7xl font-black text-green-400 mb-6">
                      {topicFullDetails[selectedTopic].title}
                    </h2>

                    <p className="text-2xl text-gray-300 max-w-4xl leading-relaxed">
                      {topicFullDetails[selectedTopic].description}
                    </p>
                  </div>

                  <div className="bg-black/70 border border-green-500 rounded-[35px] px-10 py-8 min-w-[300px]">
                    <div className="text-green-400 text-lg font-bold tracking-widest mb-3">
                      LIVE FLOW
                    </div>

                    <div className="text-2xl font-mono leading-relaxed text-white">
                      {topicFullDetails[selectedTopic].flow}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-5 p-8 border-b border-gray-800 bg-black/40">
                {[
                  ["overview", "Overview"],
                  ["example", "Example"],
                  ["usage", "Real Usage"],
                  ["hacker", "Hacker View"],
                  ["quiz", "Quick Quiz"],
                ].map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => setActiveDetailTab(key)}
                    className={`px-8 py-4 rounded-2xl text-xl font-black transition-all ${activeDetailTab === key ? "bg-green-400 text-black scale-105" : "bg-gray-900 border border-gray-700 hover:border-green-400"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="p-10 grid lg:grid-cols-2 gap-10 items-stretch">
                <div className="bg-gradient-to-br from-black to-[#08111f] border border-gray-800 rounded-[35px] p-10 relative overflow-hidden">
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,rgba(74,222,128,0.25),transparent_40%)]"></div>
                  {activeDetailTab === "overview" && (
                    <>
                      <h3 className="text-4xl font-black text-green-400 mb-6">Overview</h3>
                      <p className="text-2xl leading-relaxed text-gray-300">
                        {topicFullDetails[selectedTopic].analogy}
                      </p>
                    </>
                  )}

                  {activeDetailTab === "example" && (
                    <>
                      <h3 className="text-4xl font-black text-cyan-400 mb-6">Real Example</h3>
                      <div className="text-5xl font-black mb-8">
                        {topicFullDetails[selectedTopic].example}
                      </div>
                      <p className="text-xl text-gray-300 leading-relaxed">
                        Real networking systems me ye continuously use hota hai.
                      </p>
                    </>
                  )}

                  {activeDetailTab === "usage" && (
                    <>
                      <h3 className="text-4xl font-black text-purple-400 mb-6">Real World Usage</h3>
                      <p className="text-2xl text-gray-300 leading-relaxed">
                        {topicFullDetails[selectedTopic].usage}
                      </p>
                    </>
                  )}

                  {activeDetailTab === "hacker" && (
                    <>
                      <h3 className="text-4xl font-black text-red-400 mb-6">Ethical Hacking View</h3>
                      <p className="text-2xl text-gray-300 leading-relaxed">
                        {topicFullDetails[selectedTopic].hackerView}
                      </p>
                    </>
                  )}

                  {activeDetailTab === "quiz" && (
                    <>
                      <h3 className="text-4xl font-black text-yellow-400 mb-6">Quick Quiz</h3>
                      <div className="text-3xl font-bold leading-relaxed text-white">
                        {topicFullDetails[selectedTopic].quiz}
                      </div>
                    </>
                  )}
                </div>

                <div className="bg-black border border-green-500 rounded-[35px] p-10 flex flex-col justify-center items-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(74,222,128,0.15),transparent_70%)]"></div>

                  <motion.div
                    animate={{
                      scale: [1, 1.08, 1],
                      rotate: [0, 2, -2, 0],
                    }}
                    transition={{ duration: 4, repeat: Infinity }}
                    className="relative z-10 text-[12rem] mb-8"
                  >
                    {topicFullDetails[selectedTopic].image}
                  </motion.div>

                  <div className="absolute inset-0 pointer-events-none">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{
                          x: [0, 300],
                          opacity: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2 + i * 0.2,
                          repeat: Infinity,
                          delay: i * 0.1,
                        }}
                        className="absolute h-[2px] w-24 bg-gradient-to-r from-green-400 to-transparent"
                        style={{ top: `${i * 5}%`, left: '-10%' }}
                      />
                    ))}
                  </div>

                  <div className="relative z-10 w-full max-w-xl space-y-5">
                    <div className="bg-green-500/10 border border-green-500 rounded-2xl p-5 text-center text-2xl font-mono text-green-300">
                      DEVICE
                    </div>

                    <div className="text-center text-4xl text-green-400">⬇</div>

                    <div className="bg-cyan-500/10 border border-cyan-500 rounded-2xl p-5 text-center text-2xl font-mono text-cyan-300">
                      NETWORK
                    </div>

                    <div className="text-center text-4xl text-cyan-400">⬇</div>

                    <div className="bg-purple-500/10 border border-purple-500 rounded-2xl p-5 text-center text-2xl font-mono text-purple-300">
                      SERVER
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      <div className="min-h-screen px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-6xl font-black mb-16 text-center">
            Networking Types Detailed Explanation
          </h1>

          <div className="flex flex-wrap gap-6 justify-center mb-12">
            {networkTypes.map((type, index) => (
              <button
                key={index}
                onClick={() => setActiveTab(type.name)}
                className={`px-10 py-5 rounded-full text-2xl font-black transition-all duration-300 ${activeTab === type.name ? "bg-green-400 text-black scale-110" : "bg-gray-900 border border-gray-700 text-white hover:border-green-400"}`}
              >
                {type.name}
              </button>
            ))}
          </div>

          <div className="space-y-10">
            {networkTypes.filter((type) => type.name === activeTab).map((type, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-[35px] overflow-hidden"
              >
                <summary className="cursor-pointer p-8 text-4xl font-black text-green-400 select-none">
                  {type.name} — {type.full}
                </summary>

                <div className="p-8 border-t border-gray-800 grid lg:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-3xl font-bold mb-6">
                      Detailed Explanation
                    </h3>

                    <p className="text-xl text-gray-300 leading-relaxed">
                      {type.detail}
                    </p>
                  </div>

                  <div className="bg-black rounded-[30px] border border-green-500 p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl font-black text-green-400 mb-4">
                        Example
                      </div>

                      <div className="text-2xl font-mono text-white">
                        {type.example}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-24 mb-32">
            <div className="mb-20">
              <h1 className="text-7xl font-black text-center mb-8 bg-gradient-to-r from-cyan-400 via-green-400 to-purple-400 bg-clip-text text-transparent">
                COMPLETE NETWORKING UNIVERSE
              </h1>

              <p className="text-center text-2xl text-gray-300 max-w-5xl mx-auto leading-relaxed mb-16">
                Yahan networking ko phases me divide nahi kiya gaya. Sab concepts ek hi immersive ecosystem me connected hain — exactly jaise real internet kaam karta hai.
              </p>

              <div className="relative bg-gradient-to-br from-[#07111f] to-black border border-green-500/20 rounded-[50px] p-10 overflow-hidden shadow-[0_0_80px_rgba(74,222,128,0.12)]">
                <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_top_right,rgba(74,222,128,0.25),transparent_40%)]"></div>

                <div className="absolute inset-0 overflow-hidden opacity-30 pointer-events-none">
                  {Array.from({ length: 15 }).map((_, i) => (
                    <motion.div
                      key={i}
                      animate={{
                        y: [0, 600],
                        opacity: [0, 1, 0],
                      }}
                      transition={{
                        duration: 4 + i,
                        repeat: Infinity,
                        delay: i * 0.2,
                      }}
                      className="absolute w-1 h-20 bg-gradient-to-b from-green-400 to-transparent"
                      style={{ left: `${i * 8}%` }}
                    />
                  ))}
                </div>

                <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 relative z-10">
                  {[
                    { icon: "🌐", title: "IP Address", desc: "Device identity on internet" },
                    { icon: "🚪", title: "Ports", desc: "Communication gateways" },
                    { icon: "🛰️", title: "DNS", desc: "Domain to IP translation" },
                    { icon: "📡", title: "TCP", desc: "Reliable communication" },
                    { icon: "⚡", title: "UDP", desc: "Fast realtime transfer" },
                    { icon: "🖥️", title: "Servers", desc: "Hosts websites & apps" },
                    { icon: "📶", title: "Packets", desc: "Small units of data" },
                    { icon: "🔐", title: "HTTPS", desc: "Encrypted communication" },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="group bg-black/60 border border-gray-800 rounded-[35px] p-8 hover:border-green-400 hover:-translate-y-3 hover:shadow-[0_0_40px_rgba(74,222,128,0.25)] transition-all duration-500 backdrop-blur-xl"
                    >
                      <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-500">
                        {item.icon}
                      </div>

                      <h2 className="text-3xl font-black mb-4 text-white group-hover:text-green-400 transition">
                        {item.title}
                      </h2>

                      <p className="text-lg text-gray-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-16 relative z-10">
                  <div className="bg-black/70 border border-green-500 rounded-[35px] p-10 overflow-x-auto relative">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-400 to-transparent animate-pulse"></div>
                    <div className="min-w-[1000px] flex items-center justify-between gap-8 text-center">
                      {[
                        "DEVICE",
                        "IP",
                        "DNS",
                        "ROUTER",
                        "PORT",
                        "TCP/UDP",
                        "SERVER",
                        "DATABASE",
                        "RESPONSE",
                      ].map((flow, index) => (
                        <React.Fragment key={index}>
                          <div className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-500 rounded-3xl px-8 py-6 min-w-[140px]">
                            <div className="text-xl font-black text-white tracking-wide">
                              {flow}
                            </div>
                          </div>

                          {index !== 8 && (
                            <div className="text-5xl text-green-400 animate-pulse">
                              →
                            </div>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-24">
              <div className="mb-20 bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/20 rounded-[40px] p-10">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
                  <div>
                    <div className="text-green-400 text-lg font-bold tracking-[0.3em] mb-4">
                      LIVE CYBER INSIGHT
                    </div>

                    <h2 className="text-5xl font-black mb-6 leading-tight">
                      Learn Networking Like a Real Hacker
                    </h2>

                    <p className="text-xl text-gray-300 max-w-3xl leading-relaxed">
                      Networking sirf theory nahi hai. Real systems kaise communicate karte hain, packets kaise move hote hain, aur hackers kaise analyze karte hain — yahi actual skill hai.
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-5">
                    <div className="bg-black/70 border border-green-500 rounded-3xl p-6 text-center">
                      <Globe className="w-12 h-12 mx-auto text-green-400 mb-4" />
                      <div className="text-2xl font-black">Global</div>
                      <div className="text-gray-400">Internet</div>
                    </div>

                    <div className="bg-black/70 border border-cyan-500 rounded-3xl p-6 text-center">
                      <Lock className="w-12 h-12 mx-auto text-cyan-400 mb-4" />
                      <div className="text-2xl font-black">Secure</div>
                      <div className="text-gray-400">Protocols</div>
                    </div>

                    <div className="bg-black/70 border border-purple-500 rounded-3xl p-6 text-center">
                      <Activity className="w-12 h-12 mx-auto text-purple-400 mb-4" />
                      <div className="text-2xl font-black">Packets</div>
                      <div className="text-gray-400">Traffic</div>
                    </div>

                    <div className="bg-black/70 border border-orange-500 rounded-3xl p-6 text-center">
                      <Network className="w-12 h-12 mx-auto text-orange-400 mb-4" />
                      <div className="text-2xl font-black">Deep</div>
                      <div className="text-gray-400">Learning</div>
                    </div>
                  </div>
                </div>
              </div>
              <Section title="IP Address Deep Dive" data={ipDetails} />

              <Section title="Ports Deep Dive" data={portDetails} />

              <Section title="DNS Deep Dive" data={dnsDetails} />

              <Section title="TCP vs UDP" data={tcpUdpDetails} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

