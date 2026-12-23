FROM node:22-alpine

WORKDIR /usr/src/app

ENV PORT=3000

COPY index.js ./

# Run as non-root user (security best practice in Kubernetes)
USER node

EXPOSE 3000

CMD ["node", "index.js"]
