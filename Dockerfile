# Pin to a specific stable version to prevent random UI breaks
FROM traccar/traccar:6.6.0

# Copy your branding files
COPY branding/ /opt/traccar/custom-branding/

# Enable environment variable config and point web.override to your folder
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding

# Inject the external script tag properly using sed
RUN echo "Injecting Trakl Ads..." && \
    sed -i 's|</head>|<script src="/custom-branding/trakl-ads.js"></script></head>|g' /opt/traccar/web/index.html
