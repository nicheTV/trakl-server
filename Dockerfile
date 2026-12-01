FROM traccar/traccar:latest

# Copy your branding files (including trakl-ads.js) into the custom directory
COPY branding/ /opt/traccar/custom-branding/

# Enable environment variable config and point web.override to your folder
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding

# Inject the external script tag into the HTML
RUN for HTML_FILE in /opt/traccar/modern/index.html /opt/traccar/web/index.html; do \
      if [ -f "$HTML_FILE" ]; then \
        sed -i 's|</body>|<script src="/trakl-ads.js"></script></body>|' "$HTML_FILE"; \
      fi; \
    done
