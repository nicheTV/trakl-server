FROM traccar/traccar:latest

# Copy your branding files (trakl-ads.js, logo, etc.)
COPY branding/ /opt/traccar/custom-branding/

# Enable environment variable config and point web.override to your folder
ENV CONFIG_USE_ENVIRONMENT_VARIABLES=true
ENV WEB_OVERRIDE=/opt/traccar/custom-branding

# Strip default H2 database entries from traccar.xml so Fly.io secrets are used
RUN sed -i '/database\./d' /opt/traccar/conf/traccar.xml

# Safely inject the script tag exactly before the closing </head> tag
RUN echo "Injecting Trakl Ads..." && \
    sed -i 's#</head>#<script src="/custom-branding/trakl-ads.js"></script></head>#' /opt/traccar/web/index.html
