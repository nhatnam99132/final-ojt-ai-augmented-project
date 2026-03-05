terraform init --backend-config=./config/dev-backend-config.hcl
terraform validate
terraform plan -out dev-tfplan -var-file="./variables/dev.tfvars"
terraform apply dev-tfplan
terraform destroy -var-file="./variables/dev.tfvars"

set "TF_VAR_db_password=securepassword"
 $Env:TF_VAR_db_username = "admin"; $Env:TF_VAR_db_password = "adifferentpassword"