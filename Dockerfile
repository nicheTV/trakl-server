FROM traccar/traccar:latest

# Copy into both possible web directories used across Traccar versions
COPY branding/ /opt/traccar/web/
COPY branding/ /opt/traccar/modern/
