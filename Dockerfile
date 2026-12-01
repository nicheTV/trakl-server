FROM traccar/traccar:latest

# Copy your branding files
COPY branding/ /opt/traccar/custom-branding/

# Enable environment variable config and point web.override to your folder
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding

# Inject the external script tag into the correct HTML file
# The echo command busts the Docker cache to ensure this runs every time
RUN echo "Injecting Trakl Ads..." && \
    sed -i 's|</body>|<script src="/override/trakl-ads.js"></script></body>|' /opt/traccar/web/index.html
