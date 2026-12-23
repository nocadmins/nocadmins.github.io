/*
 * NOC HELP CENTRE - LOCAL MENU CONFIGURATION
 * Edit this file to manage all Help Portal topics.
 *
 * ORDERING RULES:
 *   mainOrder  = position of the main menu
 *   subOrder   = position of the submenu within that main menu
 *   topicOrder = position of the topic within that submenu
 *
 * When adding a topic to an existing submenu, reuse its mainOrder and
 * subOrder, then assign the next topicOrder number.
 */

window.HELP_MENU = [
  // 1. Getting Started
  {
    topicId: "Getting Started",
    mainMenu: "Getting Started",
    subMenu: "",
    topicTitle: "Introduction",
    mainOrder: 1,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/noc-helpdesk-introduction.html"
  },

  {
    topicId: "Uninterrupted-Treasury-Network",
    mainMenu: "Getting Started",
    subMenu: "General Instructions",
    topicTitle: "Guidelines for Ensuring Efficient and Uninterrupted Treasury Network Operations",
    mainOrder: 6,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/Uninterrupted-Treasury-Network"
  },

  // 2. SDWAN
  {
    topicId: "Know your devices",
    mainMenu: "SDWAN",
    subMenu: "Devices",
    topicTitle: "Know your SDWAN Devices",
    mainOrder: 2,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/Branch_Location_Network_Devices_and_Configuration_Guide.htm"
  },

  {
    topicId: "Check List for SDWAN Migration",
    mainMenu: "SDWAN",
    subMenu: "Migration",
    topicTitle: "Check List for SDWAN Migration",
    mainOrder: 2,
    subOrder: 2,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/Treasury-SDWAN-Migration-Check-List.htm"
  },

  {
    topicId: "Juniper Configuration",
    mainMenu: "SDWAN",
    subMenu: "Configuration",
    topicTitle: "Juniper Configuration",
    mainOrder: 2,
    subOrder: 3,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/Juniper-configuration.htm"
  },

  {
    topicId: "FatPipe Configuration",
    mainMenu: "SDWAN",
    subMenu: "Configuration",
    topicTitle: "FatPipe Configuration",
    mainOrder: 2,
    subOrder: 3,
    topicOrder: 2,
    contentType: "HTML",
    file: "help/device-configuration.html"
  },

  {
    topicId: "Treasury-Network-Troubleshooting-Guide",
    mainMenu: "SDWAN",
    subMenu: "Troubleshoot",
    topicTitle: "SDWAN Troubleshooting Guide",
    mainOrder: 2,
    subOrder: 4,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/treasury-sdwan-troubleshoot-guide.html"
  },

  {
    topicId: "Network-Shifting-Checklist-Treasury-Branches",
    mainMenu: "SDWAN",
    subMenu: "Network Shifting",
    topicTitle: "Guidance for shifting-SDWAN-network-devices",
    mainOrder: 2,
    subOrder: 5,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/shifting-of-SDWAN-network-devices.html"
  },

  // 3. ManageEngine
  {
    topicId: "ManageEngine-installation-instruction",
    mainMenu: "ManageEngine",
    subMenu: "Installation SOP",
    topicTitle: "ManageEngine Installation Instructions",
    mainOrder: 3,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/mamage-engine--installation-instruction.html"
  },

  {
    topicId: "ManageEngine-SOP",
    mainMenu: "ManageEngine",
    subMenu: "Installation SOP",
    topicTitle: "ManageEngine Windows SOP",
    mainOrder: 3,
    subOrder: 1,
    topicOrder: 2,
    contentType: "HTML",
    file: "help/ManageEngine-Windows-SOP.htm"
  },

  {
    topicId: "ManageEngine-SOP2",
    mainMenu: "ManageEngine",
    subMenu: "Installation SOP",
    topicTitle: "ManageEngine Linux SOP",
    mainOrder: 3,
    subOrder: 1,
    topicOrder: 3,
    contentType: "HTML",
    file: "help/ManageEngine-Linux-SOP.htm"
  },

  // 4. TrendMicro XDR
  {
    topicId: "Trend-Micro-XDR-Solution",
    mainMenu: "TrendMicro XDR",
    subMenu: "Introduction",
    topicTitle: "Trend Micro XDR – Strengthening Cybersecurity Across the Department",
    mainOrder: 4,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/trendmicro-xdr-solution.html"
  },

  {
    topicId: "Trend-Micro-XDR-agent-ubuntu",
    mainMenu: "TrendMicro XDR",
    subMenu: "Agent Installation",
    topicTitle: "XDR Agent for Ubuntu",
    mainOrder: 4,
    subOrder: 2,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/trendmicro-xdr-agent-installation-ubuntu.html"
  },

  {
    topicId: "Trend-Micro-XDR-agent-windows",
    mainMenu: "TrendMicro XDR",
    subMenu: "Agent Installation",
    topicTitle: "XDR Agent for Windows",
    mainOrder: 4,
    subOrder: 2,
    topicOrder: 2,
    contentType: "HTML",
    file: "help/trendmicro-xdr-agent-installation-windows.html"
  },

  // 5. IT Support & Administration
  {
    topicId: "renaming-PC",
    mainMenu: "IT Support & Administration",
    subMenu: "",
    topicTitle: "How to Rename a Windows and Linux PC – Step-by-Step Guide",
    mainOrder: 5,
    subOrder: 1,
    topicOrder: 1,
    contentType: "HTML",
    file: "help/renaming-your-pc.html"
  },

  {
    topicId: "ultraviewer in windows  PC",
    mainMenu: "IT Support & Administration",
    subMenu: "Install Ultra Viewer in windows PC",
    topicTitle: "How to Install UltraViewer in Windows – Step-by-Step Guide",
    mainOrder: 5,
    subOrder: 2,
    topicOrder: 2,
    contentType: "HTML",
    file: "help/Install-UltraViewer-in-Windows – Step-by-Step-Guide.html"
  },

  {
    topicId: "How to Install AnyDesk in Ubuntu",
    mainMenu: "IT Support & Administration",
    subMenu: "Install AnyDesk in Ubuntu /Linux",
    topicTitle: "How to Install AnyDesk in Ubuntu Linux – Step-by-Step Guide",
    mainOrder: 5,
    subOrder: 3,
    topicOrder: 2,
    contentType: "HTML",
    file: "help/Install-AnyDesk-in-Ubuntu-Linux – Step-by-Step Guide.html"
  }
];
