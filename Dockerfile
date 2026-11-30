FROM traccar/traccar:latest

# Copy your branding files into a clean directory
COPY branding/ /opt/traccar/custom-branding/

# Enable environment variable config and point web.override to your folder
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding
