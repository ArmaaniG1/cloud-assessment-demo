import { Assessment, LearningRecommendation } from '@/types/assessment';

export const demoAssessment: Assessment = {
  id: 'demo-assessment',
  title: 'Cloud Computing Fundamentals Assessment',
  description: 'A comprehensive 5-question assessment covering key cloud computing concepts across different competencies.',
  questions: [
    {
      id: 'q1',
      type: 'true-false',
      competency: 'Cloud Architecture',
      question: 'Serverless computing completely eliminates the need to manage any infrastructure.',
      correctAnswer: "false",
      explanation: 'While serverless reduces infrastructure management, you still need to configure functions, manage dependencies, and monitor performance. The cloud provider manages the underlying servers, but developers still handle application-level concerns.'
    },
    {
      id: 'q2',
      type: 'multiple-choice',
      competency: 'Security & Compliance',
      question: 'Which AWS service is primarily designed for managing API keys, database credentials, and other sensitive information?',
      options: [
        'AWS CloudTrail',
        'AWS Secrets Manager',
        'AWS Config',
        'AWS CloudWatch'
      ],
      correctAnswer: 1,
      explanation: 'AWS Secrets Manager is specifically designed for storing, managing, and retrieving sensitive information like API keys, database credentials, and certificates. It provides automatic rotation and secure access controls.'
    },
    {
      id: 'q3',
      type: 'code-analysis',
      competency: 'DevOps & Automation',
      question: 'What will happen when this Terraform configuration is applied?',
      codeSnippet: `resource "aws_instance" "web" {
  ami           = "ami-0abcdef1234567890"
  instance_type = "t2.micro"
  
  tags = {
    Name = "WebServer"
    Environment = var.environment
  }
}

variable "environment" {
  description = "Environment name"
  type        = string
  default     = "production"
}`,
      options: [
        'Creates an EC2 instance with a production environment tag',
        'Fails because the AMI ID is invalid',
        'Creates multiple instances based on the environment variable',
        'Only validates the configuration without creating resources'
      ],
      correctAnswer: 0,
      explanation: 'This Terraform configuration will create a single EC2 instance of type t2.micro with tags including Name="WebServer" and Environment="production" (using the default value of the environment variable).'
    },
    {
      id: 'q4',
      type: 'image-based',
      competency: 'Monitoring & Observability',
      question: 'Based on this CloudWatch dashboard screenshot, what can you conclude about the application performance?',
      imageUrl: '/api/placeholder/600/400',
      options: [
        'The application is performing optimally with consistent low latency',
        'There are intermittent performance issues with response time spikes',
        'The system is under heavy load but responding within acceptable limits',
        'There is a clear downward trend in application performance'
      ],
      correctAnswer: 1,
      explanation: 'The dashboard shows irregular spikes in response time and error rates, indicating intermittent performance issues that should be investigated. The baseline performance appears acceptable, but the spikes suggest potential bottlenecks or resource constraints.'
    },
    {
      id: 'q5',
      type: 'multiple-choice',
      competency: 'Cost Optimization',
      question: 'Your application runs batch jobs that can be interrupted and resumed. Which EC2 pricing model would be most cost-effective?',
      options: [
        'On-Demand Instances',
        'Reserved Instances',
        'Spot Instances',
        'Dedicated Hosts'
      ],
      correctAnswer: 2,
      explanation: 'Spot Instances are ideal for batch jobs that can tolerate interruptions. They offer up to 90% cost savings compared to On-Demand pricing, making them perfect for fault-tolerant workloads that can be paused and resumed.'
    }
  ]
};

export const learningRecommendations: LearningRecommendation[] = [
  {
    competency: 'Cloud Architecture',
    resourceTitle: 'AWS Well-Architected Framework',
    resourceUrl: 'https://aws.amazon.com/architecture/well-architected/',
    description: 'Learn the five pillars of well-architected systems including operational excellence, security, reliability, performance efficiency, and cost optimization.',
    type: 'documentation'
  },
  {
    competency: 'Security & Compliance',
    resourceTitle: 'AWS Security Best Practices',
    resourceUrl: 'https://aws.amazon.com/security/security-learning/',
    description: 'Comprehensive guide to implementing security controls, identity management, and compliance frameworks in AWS.',
    type: 'course'
  },
  {
    competency: 'DevOps & Automation',
    resourceTitle: 'Infrastructure as Code with Terraform',
    resourceUrl: 'https://learn.hashicorp.com/terraform',
    description: 'Master infrastructure automation using Terraform for consistent, repeatable deployments across cloud environments.',
    type: 'course'
  },
  {
    competency: 'Monitoring & Observability',
    resourceTitle: 'CloudWatch Deep Dive',
    resourceUrl: 'https://aws.amazon.com/cloudwatch/getting-started/',
    description: 'Learn to implement comprehensive monitoring, alerting, and observability strategies using AWS CloudWatch and related services.',
    type: 'documentation'
  },
  {
    competency: 'Cost Optimization',
    resourceTitle: 'AWS Cost Optimization Strategies',
    resourceUrl: 'https://aws.amazon.com/aws-cost-management/cost-optimization/',
    description: 'Discover techniques for optimizing AWS costs including right-sizing, reserved capacity, and automated cost controls.',
    type: 'article'
  }
];