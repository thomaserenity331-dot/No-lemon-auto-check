# No Lemon Auto Check Dashboard

A professional customer management and inspection reporting system for used car inspections.

## Features

- 📋 **Customer Management**: Track customer details, vehicles, and appointment information
- 🔍 **Inspection Tracking**: Document OBD2 scans, warning lights, and major findings
- 🚩 **Red Flag System**: Quick selection of common inspection concerns
- 💰 **Pricing & Invoicing**: Manage quotes, travel fees, and payment status
- 📧 **Email Reports**: Generate and send professional inspection summaries
- 📊 **Dashboard Stats**: Overview of customers, follow-ups, and revenue
- 🔍 **Search & Filter**: Find customers by name, vehicle, status, and more
- 💾 **Local Storage**: All data is stored in browser for privacy

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Custom Shadcn/UI components
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This will start the development server at http://localhost:3000

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Linting

```bash
npm run lint
```

## Usage

1. **Create a New Customer**: Click "New customer" to start a fresh record
2. **Add Details**: Fill in customer info, vehicle details, and appointment date
3. **Document Findings**: Add inspection results, OBD2 codes, warning lights
4. **Select Red Flags**: Check common issues found during inspection
5. **Generate Report**: The system automatically creates a professional email summary
6. **Send Report**: Copy to clipboard or open in your email client

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions for:

- **Vercel** (Recommended - Fastest)
- **Netlify**
- **GitHub Pages**
- **Self-hosted solutions**

## Data Privacy

All customer data is stored locally in your browser's localStorage. No data is sent to external servers unless you explicitly send an email report.

## Support

No Lemon Auto Check
(423) 805-0154

## License

MIT