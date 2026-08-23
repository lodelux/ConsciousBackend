# Conscious Backend

Firebase backend created for Conscious, the winning project from the Milan local round of the 2023 EESTech Challenge.

The prototype provides TypeScript Cloud Functions and Firestore models for environmental articles, topics, daily trivia, and answer validation.

## Local setup

1. Copy `.firebaserc.example` to `.firebaserc` and select your own Firebase project.
2. Run `npm install` from `functions/`.
3. Use Firebase Application Default Credentials for the optional administrative script. Never commit a service-account key.

Firestore access is deny-by-default. Define rules appropriate for your own application before deployment.

This repository is preserved as a hackathon artifact. Its historical dependencies may contain known vulnerabilities; do not deploy it as a production service without a full dependency and security review.
