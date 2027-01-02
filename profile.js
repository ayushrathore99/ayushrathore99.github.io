// Edit the text inside double quotes. Keep commas and brackets in place.
// Save the file, then refresh index.html to check your changes.
window.portfolio = {
  firstName: "Ayush",
  lastName: "Rathore",
  discipline: "Electronic Systems Engineering",
  institution: "IIT Madras",
  graduation: "2027",
  location: "Chennai, India",
  email: "ayushakki1435@gmail.com",
  github: "https://github.com/ayushrathore99",
  linkedin: "https://www.linkedin.com/in/ayush-rathore-siganls/",
  photo: "ayush.webp",
  intro: true,
  sound: true,
  bio: [
    "I’m a final-year Electronic Systems Engineering student at IIT Madras. My work spans analog circuit design, FPGA development and embedded Linux.",
    "At IISc Bengaluru, I designed circuits to balance battery cells and measure their voltages. At IIT Madras, I worked on the signal path between a silicon photonics chip and an FPGA for quantum random number generation."
  ],
  contact: "I’m interested in hardware design, embedded systems and applied research. For project enquiries or engineering opportunities, please contact me by email.",

  // Add more experience entries by copying an entire object, including its comma.
  experience: [
    {
      tab: "IISc",
      title: "Research Assistant · Power Electronics",
      organisation: "Power Electronics Lab, IISc Bengaluru",
      description: "Under Prof. L. Umanand’s guidance, I modelled a multi-cell balancing circuit in LTspice. I designed a differential sensing stage and low-pass filter to condition each cell voltage for a 3.3 V microcontroller."
    },
    {
      tab: "CPPICS",
      title: "Research Assistant · Silicon Photonics",
      organisation: "CoE-CPPICS, IIT Madras",
      description: "In Prof. B. K. Das’s group, I worked on the analog interface and FPGA processing for a quantum random number generator. I also evaluated the resulting bit streams using statistical tests."
    },
    {
      tab: "CyStar (Astra Labs",
      title: "Hardware Security Trainee",
      organisation: "CyStar, IIT Madras",
      description: "I built a microcontroller-based prototype of a printer and cartridge interface. I developed the firmware, integrated the PCB and tested how both devices handled unexpected I²C messages."
    },
    {
      tab: "IITM",
      title: "Teaching Assistant · Electronic Product Design",
      organisation: "Department of Electrical Engineering, IIT Madras",
      description: "I helped students interpret component datasheets, estimate power dissipation in voltage regulators and translate circuit schematics into PCB layouts using KiCad."
    },
    {
      tab: "ARTRAC",
      title: "Intern · Signals and Telecommunications",
      organisation: "HQ Army Training Command, Indian Army",
      description: "I joined the Army Training Command in December 2026 for an internship focused on telecommunications."
    }
  ],

  skills: [
    { title: "Analog and power electronics", tools: "LTspice · KiCad", description: "Battery management circuits, voltage sensing, low-dropout regulators and PCB layout. I use SPICE to assess stability and transient response." },
    { title: "Digital design and FPGA", tools: "Verilog · Vivado", description: "RTL design, simulation and timing analysis. I implemented a RISC-V processor on an FPGA and integrated a programmable timer with a Zynq processor." },
    { title: "Embedded systems", tools: "C · C++ · Embedded Linux", description: "Microcontroller firmware, Linux device drivers, interrupt handling and peripheral communication over I²C, SPI and UART." },
    { title: "Digital signal processing", tools: "MATLAB · Python", description: "Spectral analysis, digital filtering and statistical testing. I used Fourier transforms to identify noise in audio recordings and evaluate the effect of filtering." }
  ],

  // Keep the demo names unchanged. For a new project, use demo: "summary".
  // An optional link field can point to a public project or repository.
  projects: [
    {
      demo: "cells",
      title: "Active cell balancing",
      organisation: "Power Electronics Lab · IISc Bengaluru",
      field: "Power electronics",
      summary: "A switched-capacitor circuit for transferring charge between four battery cells.",
      description: "I modelled the switching sequence in LTspice and evaluated capacitor sizing and voltage differences between cells. I designed a separate analog front end to measure each cell voltage within the BMS.",
      instruction: "Adjust the slider to see the voltages converge in an idealised model and Designed a robust PCB for the BMS. The values illustrate the principle and do not represent measured data."
    },
    {
      demo: "noise",
      title: "Quantum random number generation",
      organisation: "CoE-CPPICS · IIT Madras",
      field: "Silicon photonics",
      summary: "An interface between a photonic chip and an FPGA for processing optical noise.",
      description: "I worked on sampling vacuum fluctuations, conditioning the digitised signal on an FPGA and testing the resulting bit streams.",
      instruction: "Move the sampling window to inspect a synthetic waveform. The preview uses illustrative data."
    },
    {
      demo: "timer",
      title: "FPGA timer and PWM controller",
      organisation: "Embedded Linux and FPGA Lab · IIT Madras",
      field: "Embedded Linux",
      summary: "A Linux-controlled timer with programmable pulse width and interrupt reporting.",
      description: "I implemented a timer on the PYNQ-Z2. An AXI-Lite interface lets Linux configure the hardware, and an interrupt reports timer events to the processor.",
      instruction: "Adjust the duty cycle to change the percentage of each period for which the output is high."
    },
    {
      demo: "layout",
      title: "8 × 8 carry-save multiplier",
      organisation: "Digital IC Design · IIT Madras",
      field: "CMOS and VLSI",
      summary: "An eight-bit CMOS multiplier designed from RTL through physical verification.",
      description: "I synthesised the RTL, completed placement and routing, and checked timing. I verified the layout against design rules and the schematic before generating the GDS-II file."
    }
  ]
}
