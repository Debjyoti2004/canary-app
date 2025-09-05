# Canary Deployment Strategy

## 1. Objective
To safely release new versions of our application by first routing a small percentage of live traffic (20%) to the new version (the canary) while the majority (80%) continues to use the stable version.
## Application 
![](public/result.png)
## All the Kubernetes Resources
![](public/All-k8s-resources.png)
## 2. Process
1.  **Deploy Canary**: The new app version is deployed alongside the stable version.
2.  **Traffic Splitting**: An Istio `VirtualService` is configured to split traffic with a 20% weight to the canary and 80% to the stable version.
3.  **Monitor**: We use the Kiali dashboard to monitor the canary for errors and latency.
4.  **Decision**:
    * **Promotion**: If the canary performs as expected with no increase in errors, we update the `VirtualService` to route 100% of traffic to the new version and then decommission the old one.
    * **Rollback**: If the canary shows any signs of failure, the `VirtualService` is immediately reverted to send 100% of traffic back to the stable version. The faulty canary deployment is then deleted.

## 3. Tools Used
* **Orchestration**: Minikube (Kubernetes)
* **Service Mesh**: Istio
* **Containerization**: Docker
* **Monitoring**: Kiali
---

1. Project 1 : https://github.com/Debjyoti2004/CI-CD-Pipeline-with-GitHub-Actions-Docker?tab=readme-ov-file
2. project 2 : https://github.com/Debjyoti2004/Scalable-Static-Website-with-S3-Cloudflare-GitHub-Actions
3. project 3 : https://github.com/Debjyoti2004/ArgoCD-on-Kubernetes
4. project 4 : https://github.com/Debjyoti2004/ArgoCD-on-Kubernetes 
