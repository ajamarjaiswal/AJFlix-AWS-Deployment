
# AJFlix AWS Architecture

## Project Overview

AJFlix is a full-stack movie streaming application deployed on AWS.

## Architecture Diagram

```mermaid
flowchart TD
    U[Users] --> IGW[Internet Gateway]
    IGW --> FE[Public EC2 - Nginx and React]
    FE -->|API Requests| BE[Private EC2 - Node.js and Express]
    BE -->|Port 3306| DB[(Private Amazon RDS - MySQL)]
    S3[Amazon S3] --> VPCE[S3 Gateway Endpoint]
    VPCE --> BE
    EIC[EC2 Instance Connect Endpoint] -.-> BE
```

## AWS Services

- Amazon VPC
- Public and Private Subnets
- Internet Gateway
- Amazon EC2
- Nginx Reverse Proxy
- Amazon RDS MySQL
- Amazon S3
- S3 Gateway Endpoint
- EC2 Instance Connect Endpoint

## Security

- Backend runs in a private subnet.
- RDS is not publicly accessible.
- Database access is restricted through security groups.
- Application secrets are stored in environment variables.
