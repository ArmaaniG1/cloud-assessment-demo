# Cloud Assessment Platform

A streamlined Next.js TypeScript assessment application designed for presentations and QR code access. This is a clean, standalone version featuring a 5-question cloud computing fundamentals assessment.

## 🚀 Features

- **Authentication System**: Sign-in/register functionality with automatic redirect for QR code users
- **5-Question Assessment**: Multiple question types across different competencies:
  - True/False questions
  - Multiple choice questions  
  - Code analysis questions
  - Image-based questions
- **Intelligent Feedback**: Personalized learning recommendations based on performance
- **Score Analytics**: AWS QuickSight-style charts and competency breakdown
- **Mobile-Friendly**: Optimized for QR code access and mobile devices
- **AWS Amplify Ready**: Configured for easy deployment

## 📊 Assessment Structure

The assessment covers 5 key cloud computing competencies:

1. **Cloud Architecture** - Serverless computing concepts
2. **Security & Compliance** - AWS security services and best practices  
3. **DevOps & Automation** - Infrastructure as Code with Terraform
4. **Monitoring & Observability** - CloudWatch and performance analysis
5. **Cost Optimization** - EC2 pricing models and cost strategies

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Authentication**: Custom auth context (demo implementation)
- **Deployment**: AWS Amplify

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🔗 QR Code Access

The application is designed for QR code access:
- Unauthenticated users are automatically redirected to the sign-in page
- After authentication, users are taken directly to the assessment
- Results include shareable performance analytics

## 📱 User Flow

1. **Access via QR Code** → Redirect to auth page if not signed in
2. **Sign In/Register** → Account creation or login
3. **Take Assessment** → 5 questions with progress tracking
4. **View Results** → Detailed analytics and learning recommendations
5. **Get Feedback** → Personalized resource recommendations

## 🚀 AWS Amplify Deployment

The application includes an `amplify.yml` configuration file for easy deployment:

1. Connect your repository to AWS Amplify
2. Amplify will automatically detect the configuration
3. Deploy with a single click
4. Share the generated URL via QR code

## 📈 Analytics & Feedback

- **Overall Score**: Percentage and visual breakdown
- **Competency Analysis**: Performance by skill area
- **Learning Recommendations**: Targeted resources based on weak areas
- **Interactive Charts**: Bar charts and pie charts for data visualization

## 🎯 Presentation Ready

This streamlined version is perfect for:
- Conference demonstrations
- QR code sharing
- Mobile access
- Quick assessments
- Educational presentations

## 🔧 Customization

To modify the assessment:
- Edit questions in `src/data/assessment.ts`
- Update learning resources in the same file
- Modify competencies and scoring logic
- Customize UI components in `src/components/`

## 📄 License

This is a demonstration application for presentation purposes.
