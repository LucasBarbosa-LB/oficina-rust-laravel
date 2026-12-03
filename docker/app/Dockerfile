FROM rust:bookworm

ARG UID=1000
ARG GID=1000

ENV DEBIAN_FRONTEND=noninteractive

RUN apt-get update && apt-get install -y --no-install-recommends \
    curl \
    git \
    pkg-config \
    libssl-dev \
    libpq-dev \
    postgresql-client \
    ca-certificates \
    gnupg \
    build-essential \
    sudo \
    && rm -rf /var/lib/apt/lists/*

# Install Node.js 22 LTS
RUN mkdir -p /etc/apt/keyrings \
    && curl -fsSL https://deb.nodesource.com/gpgkey/nodesource-repo.gpg.key | gpg --dearmor -o /etc/apt/keyrings/nodesource.gpg \
    && echo "deb [signed-by=/etc/apt/keyrings/nodesource.gpg] https://deb.nodesource.com/node_22.x nodistro main" > /etc/apt/sources.list.d/nodesource.list \
    && apt-get update \
    && apt-get install -y --no-install-recommends nodejs \
    && rm -rf /var/lib/apt/lists/*

# Create non-root user matching host UID/GID
RUN groupadd -g ${GID} lucas || true \
    && useradd -m -u ${UID} -g ${GID} -s /bin/bash lucas || true \
    && echo "lucas ALL=(ALL) NOPASSWD:ALL" >> /etc/sudoers

# Ensure cargo directories are writable by lucas
RUN mkdir -p /usr/local/cargo/registry /usr/local/cargo/git /var/www \
    && chown -R ${UID}:${GID} /usr/local/cargo /var/www

USER lucas

# Install Laravel CLI
RUN curl -fsSL https://laravel.com/install.sh | sh

ENV PATH="/home/lucas/.laravel/bin:/home/lucas/.local/bin:/home/lucas/.cargo/bin:/usr/local/cargo/bin:${PATH}"

WORKDIR /var/www

EXPOSE 8000 5173

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
