# 📻 Deluxe Saloon Radio (डेक्सून सैलून रेडियो)

> A nostalgic retro Indian radio web application streaming iconic 80s, 90s, and 2000s Bollywood hits, ghazals, road-trip classics, and dhaba jams. Inspired by vintage barbershop radios, analog cassette decks, and roadside highway dhabas.

---

## ✨ Features

- **📻 Interactive Vintage AM/FM Radio Tuner**:
  - Analog frequency dial & tuning knob animation with frequency feedback.
  - 6 Curated Thematic Stations:
    - 💈 **Station 1 (91.5 MHz)**: *Saloon Morning Chai Hits* (Udit Narayan, Kumar Sanu, Alka Yagnik)
    - 🚚 **Station 2 (94.3 MHz)**: *Afternoon Highway Dhaba Jams* (Sonu Nigam, Sunidhi Chauhan, Sukhwinder Singh)
    - 🚌 **Station 3 (98.3 MHz)**: *Late Night Bus Romantic Classics* (Kishore Kumar, Lata Mangeshkar, Asha Bhosle)
    - 📻 **Station 4 (101.2 MHz)**: *Mid-90s Audio Cassette Gold* (Abhijeet, Anuradha Paudwal, Sadhana Sargam)
    - ☕ **Station 5 (104.8 MHz)**: *Dhaba Chai & Ghazal Session* (Jagjit Singh, Pankaj Udhas, Ghulam Ali)
    - ⚡ **Station 6 (107.9 MHz)**: *2000s High Energy Dhaba Express* (KK, Shaan, Mohit Chauhan, Pritam)

- **📼 Cassette Shelf & 236 Song Directory**:
  - **Cassette Shelf View**: Retro tape deck UI categorized by mood and era.
  - **Full Song Index**: Search, filter, and play from an extensive catalog of 236 timeless retro hits.

- **🎧 Embedded YouTube Audio Engine & Dock**:
  - Uninterrupted audio playback powered by YouTube IFrame API.
  - Floating iOS-style bottom audio dock featuring play/pause, skip, progress bar seeking, volume control, mute, repeat/shuffle, and full-screen player view.
  - Automatic track queue progression.

- **🎨 Retro Barbershop Aesthetics**:
  - Modern Glassmorphism layout combined with vintage crimson & warm gold barbershop accents.
  - Ambient liquid gradient background orbs and Devnagari font typography (`संगीत डायरेक्टरी`).
  - Network status disclaimer banner for optimal playback guidance.

---

## 🛠️ Tech Stack

- **Core Library**: [React 19](https://react.dev/)
- **Build Tool**: [Vite 8](https://vitejs.dev/)
- **CSS Engine**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Iconography**: [Lucide React](https://lucide.dev/)
- **Media Engine**: Custom YouTube IFrame Player Hook (`useYouTubePlayer`)
- **Linting & Code Quality**: [Oxlint](https://github.com/oxc-project/oxc)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- `npm` or `yarn`

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/shashibhusan6/deluxe-saloon-radio.git
   cd deluxe-saloon-radio
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   *Open [http://localhost:5173](http://localhost:5173) in your browser.*

---

## 📜 Available Scripts

- `npm run dev` - Starts local development server using Vite.
- `npm run build` - Builds production-ready static assets in `dist/`.
- `npm run preview` - Previews the production build locally.
- `npm run lint` - Runs Oxlint to inspect code quality.

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
