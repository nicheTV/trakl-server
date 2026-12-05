FROM traccar/traccar:latest

# Copy your branding files (trakl-ads.js, logo, etc.)
COPY branding/ /opt/traccar/custom-branding/

# Set environment variables for configuration and branding override
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding

# Safely inject the script tag directly before the closing head tag.
RUN echo "Injecting Trakl Ads..." && \
    awk '/<\/head>/{print "<script src=\"/custom-branding/trakl-ads.js\"></script>"}1' \
    /opt/traccar/web/index.html > /tmp/index.html && \
    mv /tmp/index.html /opt/traccar/web/index.html
