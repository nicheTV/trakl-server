app = 'trakl-server'
primary_region = 'cdg'

[build]
  dockerfile = 'Dockerfile'

# --- TRACKER PORT CONFIGURATION ---
# This allows Jimi (GT06) devices to connect on port 5023
[[services]]
  internal_port = 5023
  protocol = "tcp"
  auto_stop_machines = false
  auto_start_machines = true
  min_machines_running = 1
  [[services.ports]]
    port = 5023

# --- WEB INTERFACE CONFIGURATION ---
[http_service]
  internal_port = 8082
  force_https = true
  auto_stop_machines = 'off'
  auto_start_machines = true
  min_machines_running = 1

[[vm]]
  memory = '1gb'
  cpu_kind = 'shared'
  cpus = 1

# --- DATABASE ENVIRONMENT VARIABLES ---
# Note: Do NOT put real passwords here. 
# We will set these securely via the Fly.io CLI in the steps below.
[env]
  CONFIG_USE_ENVIRONMENT_VARIABLES = "true"
  WEB_OVERRIDE = "/opt/traccar/custom-branding"
