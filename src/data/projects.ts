import paymentGatewayImg from "@/assets/images/payment_gateway_project_1796469007094.jpg";
import multiTenantSaasImg from "@/assets/images/multitenant_saas_project_1796469006050.jpg";
import contentModerationImg from "@/assets/images/content_moderation_project_1796469008036.jpg";

export const projects = [
  {
    id: 1,
    title: "Payment Gateway – Multi-Method Processing",
    description:
      "Full-stack payment system with merchant onboarding, order management, and multi-method processing (UPI & Card) using Spring Boot and PostgreSQL. Implemented card validation using Luhn algorithm, UPI validation, and API authentication.",
    technologies: ["Java", "Spring Boot", "PostgreSQL", "React.js", "Docker"],
    image: paymentGatewayImg,
    github: "https://github.com/hemanthnethinti",
    liveDemo: null,
    highlights: [
      "Merchant dashboard with transaction tracking",
      "Hosted checkout page with real-time payment status",
      "Card network detection and validation",
      "Multi-service architecture with Docker Compose",
    ],
  },
  {
    id: 2,
    title: "Multi-Tenant SaaS Platform – Project Management",
    description:
      "Built multi-tenant backend with tenant id-based data isolation across API layers. Implemented RBAC (super admin, tenant admin, user), JWT-based authentication, and subscription-based access control.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "JWT",
      "React.js",
      "Docker",
    ],
    image: multiTenantSaasImg,
    github: "https://github.com/hemanthnethinti",
    liveDemo: null,
    highlights: [
      "Tenant id-based data isolation",
      "Role-based access control (RBAC)",
      "JWT authentication system",
      "RESTful APIs for user, project, and task management",
    ],
  },
  {
    id: 3,
    title: "Content Moderation Service – Async Processing",
    description:
      "Two-service architecture with API service for content ingestion and worker service for asynchronous moderation using Redis Pub/Sub. Implemented token bucket rate limiting and transactional database operations.",
    technologies: [
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Redis",
      "Jest",
      "Docker",
    ],
    image: contentModerationImg,
    github: "https://github.com/hemanthnethinti",
    liveDemo: null,
    highlights: [
      "Redis Pub/Sub event-driven architecture",
      "Token bucket rate limiting",
      "Retry logic with exponential backoff",
      "Unit and integration tests using Jest",
    ],
  },
];

export type Project = (typeof projects)[0];
