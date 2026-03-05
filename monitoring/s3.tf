resource "aws_s3_bucket" "audit_logs" {
  bucket = "${var.env}-audit-logs-bucket"

  tags = {
    Environment = var.env
    Project     = "AI-Augmented"
  }
}

# TODO: Add encryption
# TODO: Block public access
# TODO: Add lifecycle policy for 90 days retention
