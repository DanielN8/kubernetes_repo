FROM node:22-alpine

WORKDIR /usr/src/app

COPY index.js ./

# Run as non-root user (security best practice in Kubernetes)
USER node

CMD ["node", "index.js"]
