<div align="center">

# 🌍 Next.js Location App

![Next.js](https://img.shields.io/badge/Next.js-13.0+-black?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-18.0+-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

**A modern Next.js application that retrieves and displays user location data based on their public IP address** 📍

*Utilizing external APIs to fetch geolocation information and presenting it in a beautiful, user-friendly interface*

</div>

---

## ✨ Features

- 🌐 **IP Detection**: Automatically fetches the user's public IP address
- 📍 **Location Data**: Retrieves comprehensive location information (country, region, city)
- 🎨 **Modern UI**: Clean and intuitive interface with structured data presentation
- 📱 **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- ⚡ **Fast Performance**: Built with Next.js for optimal loading speeds
- 🔒 **Privacy-Focused**: Uses only public IP information, no personal data stored

## 📁 Project Structure

```
📦 location-script/
├── 📂 src/
│   ├── 📂 app/
│   │   ├── 🎨 globals.css        # Global styling and theme
│   │   ├── 📄 layout.js          # Root layout component
│   │   └── 🏠 page.js            # Home page component
│   ├── 📂 components/
│   │   ├── 📊 LocationData.js    # Location data display component
│   │   └── 📋 LocationSection.js  # Location section wrapper
│   └── 📂 utils/
│       └── 🛠️ helpers.js         # Utility functions and helpers
├── 📂 public/
│   └── 🎯 favicon.ico           # Application favicon
├── ⚙️ next.config.js            # Next.js configuration
├── 📦 package.json              # Dependencies and scripts
└── 📖 README.md                 # Project documentation
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0+ 
- **npm** or **yarn** package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/juansilvadesign/location-script.git
   cd location-script
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application in action! 🎉

## 🎯 Usage

Once the application is running:

1. **Automatic Detection**: The app will automatically detect your public IP address
2. **Location Display**: Your location information will be displayed including:
   - 🌍 Country
   - 🏙️ Region/State  
   - 📍 City
   - 🌐 IP Address
3. **Real-time Updates**: Refresh to get updated location data

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run ESLint |

## 🔌 APIs & Technologies

### External APIs
- 🌐 **[ipify](https://www.ipify.org/)** - Reliable public IP address detection
- 📍 **[ipinfo](https://ipinfo.io/)** - Comprehensive geolocation data service

### Tech Stack
- ⚡ **Next.js 13+** - React framework with App Router
- ⚛️ **React 18+** - Modern React with hooks
- 🎨 **CSS3** - Custom styling and responsive design
- 🔄 **Fetch API** - Native JavaScript for API calls

## 📸 Screenshots

> *Screenshots coming soon! The application features a clean, modern interface that displays your location data in an organized and visually appealing way.*

## 🤝 Contributing

We welcome contributions from the community! Please read our [**Contributing Guidelines**](CONTRIBUTING.md) for detailed information on how to contribute to this project.

**Quick start for contributors:**
- 🍴 Fork the repository
- 🌿 Create a feature branch
- 💻 Make your changes
- 🧪 Test thoroughly
- 📬 Submit a pull request

For bug reports and feature requests, please use our [GitHub Issues](https://github.com/juansilvadesign/location-script/issues).

## 📝 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

## 🌟 Support

If you found this project helpful, please give it a ⭐ on GitHub!

---

<div align="center">

Made with 💜 by Juan Silva

[Report Bug](https://github.com/juansilvadesign/location-script/issues) · [Request Feature](https://github.com/juansilvadesign/location-script/issues)

</div>