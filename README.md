This is a practical Test for AI Augmented Engineer roles. It evaluates hands-on skills in **React, Spring Boot, Terraform, ECS, and CI/CD**.

## The Challenge
You are handed a legacy repository that needs "AI-Augmented" improvements. The system consists of:
- **web/**: A React frontend.
- **app/**: A Spring Boot API (with Actuator).
- **terraform/**: Infrastructure as Code for AWS (VPC, RDS, ECS, ALB).
- **monitoring/**: Unfinished S3 bucket configuration.

## What's Provided:
- AI policy: `policy_ai.md`
- Decision log template: `decision_log_template.md`

## Your Tasks (2–4 hours)
### 0) Project Initialization (5 min)
- **Initialize Git**: If not already initialized, run `git init` in the project root and make an initial commit of the provided code. This will help you and reviewers clearly track all subsequent code changes.

### 1) Containerization & App (45 min)
 - **Optimize Dockerfile**: The current Dockerfile in `app/` works but isn't production-grade. 
 - **Image Size Optimization**: Refactor the Dockerfile to minimize the final image size (e.g., use multi-stage build, JRE base, .dockerignore, etc.). Document your approach and compare the image size before and after optimization.
- **Fix Health Check**: The ALB expects `/health` (see Terraform), but the Spring Boot app uses Actuator defaults (`/actuator/health`).
- **Deliverables**:
  - A production-ready `app/Dockerfile` (consider JRE vs JDK, multi-stage, security).
  - Add `.dockerignore`.
  - Fix the health check mismatch and justify your choice (modify app or infrastructure?).

### 2) Infrastructure as Code (75 min)
Address the following in `terraform/`:
- **Least Privilege**: The IAM execution role in `modules/iam/main.tf` is missing permissions to pull secrets. Fix it to allow the task to read a `DB_PASSWORD` secret (mocked or proposed).
- **S3 Security**: Complete `monitoring/s3.tf` to satisfy compliance: enable encryption, block public access, and add a 90-day lifecycle rule.
- **Rollout Strategy**: Propose a safe deployment method (e.g. Blue/Green) in your decision log.

### 3) CI/CD Strategy (30 min)
- Improve `.gitlab-ci.yml`. It's missing stages for Docker build/push and security scanning.
- Add a stage for **Trivy** or **Hadolint**.
- Ensure sensitive variables are handled via CI/CD masked variables.

### 4) Troubleshooting (20 min)
Examine `logs/` to explain:
- Why does `app-startup.log` indicate a failure?
- Why is the ALB target group reporting 404s in `alb-health.log`?

## What to Submit
- `decision_log.md`: Explain your changes, trade-offs, and reasoning.
- The updated source code.
- A rough monthly cost estimate for the Fargate tasks + RDS (1x db.t3.micro) in ap-southeast-1.
## Local Development

For instructions on how to set up and run the application and web components locally, please refer to:
- **[GUIDE_RUN_LOCAL.md](./GUIDE_RUN_LOCAL.md)**: Steps for MySQL (Docker/Direct), Backend, and Frontend setup.
