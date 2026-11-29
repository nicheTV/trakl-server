FROM traccar/traccar:latest

# Copy your branding files into the override directory
COPY branding/ /opt/traccar/override/

# Tell Traccar to use this directory for web assets
ENV WEB_OVERRIDE=/opt/traccar/override
