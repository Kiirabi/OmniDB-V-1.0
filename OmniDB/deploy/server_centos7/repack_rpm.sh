#!/bin/bash
set -euo pipefail

VERSION="${1:-1.0.3}"
BASE_DIR="${2:-/opt/omnidb-server}"
OUT_DIR="${3:-$(pwd)}"

SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../../.." && pwd)"
SRC_OMNIDB="$REPO_ROOT/OmniDB"

if ! command -v rpmbuild >/dev/null 2>&1; then
    echo "Error: rpmbuild not found. Install it with: yum install -y rpm-build" >&2
    exit 1
fi

if [ ! -x "$BASE_DIR/omnidb-server" ]; then
    echo "Error: Existing OmniDB server bundle not found at $BASE_DIR/omnidb-server" >&2
    exit 1
fi

mkdir -p "$OUT_DIR"
OUT_DIR="$(cd "$OUT_DIR" && pwd)"

ARCH="centos-amd64"
LONGNAME="omnidb-server_${VERSION}-${ARCH}"
WORKDIR="/tmp/omnidb-repack-$$"
trap 'rm -rf "$WORKDIR"' EXIT

STAGE_ROOT="$WORKDIR/stage/$LONGNAME"
RPM_TOP="$WORKDIR/rpmbuild"
mkdir -p "$STAGE_ROOT" "$RPM_TOP"/{BUILD,RPMS,SOURCES,SPECS,SRPMS}

echo "[1/4] Copying base PyInstaller bundle from $BASE_DIR ..."
cp -a "$BASE_DIR/." "$STAGE_ROOT/"
rm -rf "$STAGE_ROOT/OmniDB_app/static/temp"/* "$STAGE_ROOT"/*.log 2>/dev/null || true

echo "[2/4] Overlaying updated static, template, and database files from $SRC_OMNIDB ..."
mkdir -p "$STAGE_ROOT/OmniDB_app/static/OmniDB_app"
mkdir -p "$STAGE_ROOT/OmniDB_app/templates/OmniDB_app"
mkdir -p "$STAGE_ROOT/OmniDB_app/include/OmniDatabase"
cp -a "$SRC_OMNIDB/OmniDB_app/static/OmniDB_app/." "$STAGE_ROOT/OmniDB_app/static/OmniDB_app/"
cp -a "$SRC_OMNIDB/OmniDB_app/templates/OmniDB_app/." "$STAGE_ROOT/OmniDB_app/templates/OmniDB_app/"
cp -a "$SRC_OMNIDB/OmniDB_app/include/OmniDatabase/MySQL.py" "$STAGE_ROOT/OmniDB_app/include/OmniDatabase/MySQL.py"

for d in "OmniDB_app/static/temp" "OmniDB_app/static/plugins" "OmniDB_app/plugins" "OmniDB_app/plugins/temp_loaded"; do
    mkdir -p "$STAGE_ROOT/$d"
    chmod 777 "$STAGE_ROOT/$d"
done

echo "[3/4] Creating tarball and RPM build sources ..."
tar -C "$WORKDIR/stage" -czf "$RPM_TOP/SOURCES/${LONGNAME}.tar.gz" "$LONGNAME"

if [ -f "$BASE_DIR/omnidb.conf" ]; then
    cp "$BASE_DIR/omnidb.conf" "$RPM_TOP/SOURCES/omnidb.conf"
elif [ -f "/etc/omnidb.conf" ]; then
    cp "/etc/omnidb.conf" "$RPM_TOP/SOURCES/omnidb.conf"
elif [ -f "$SRC_OMNIDB/omnidb.conf" ]; then
    cp "$SRC_OMNIDB/omnidb.conf" "$RPM_TOP/SOURCES/omnidb.conf"
else
    touch "$RPM_TOP/SOURCES/omnidb.conf"
fi

cat > "$RPM_TOP/SOURCES/omnidb-server.sh" << 'EOF'
#!/bin/bash
LD_LIBRARY_PATH=$LD_LIBRARY_PATH:.:/opt/omnidb-server/ /opt/omnidb-server/omnidb-server "$@"
EOF

cat > "$RPM_TOP/SOURCES/omnidb.service" << 'EOF'
[Unit]
Description=OmniDB server daemon
After=network.target

[Service]
Type=forking
ExecStart=/bin/bash -c "/opt/omnidb-server/omnidb-server -c /etc/omnidb.conf &"
RemainAfterExit=yes
User=root
Group=root

[Install]
WantedBy=multi-user.target
EOF

cat > "$RPM_TOP/SPECS/omnidb-server.spec" << EOF
%global _enable_debug_package 0
%global debug_package %{nil}
%global __os_install_post /usr/lib/rpm/brp-compress %{nil}

%define _unpackaged_files_terminate_build 0
%define _topdir $RPM_TOP
%define _bindir /usr/bin
%define _etcdir /etc
%define _systemddir /etc/systemd/system
%define _servicename omnidb
%define name omnidb-server
%define version $VERSION
%define arch $ARCH
%define longname %{name}_%{version}-%{arch}
%define configname omnidb-config-server
%define buildroot %{_topdir}/%{longname}-root

BuildRoot: %{buildroot}
BuildArch: x86_64
Summary: Server to manage multiple databases
License: MIT
Name: %{name}
Version: %{version}
Release: 1.custom.el7
Source: %{longname}.tar.gz
Prefix: /opt
Group: Development/Tools
Vendor: The OmniDB Team
AutoReqProv: no

%description
OmniDB is a web tool that simplifies database management focusing on interactivity, designed to be powerful and lightweight.

%prep
%setup -n %{longname}

%build

%install
mkdir -p %{buildroot}/opt/%{name}
chmod 777 %{buildroot}/opt/%{name}
cp -r ./* %{buildroot}/opt/%{name}
mkdir -p %{buildroot}/%{_bindir}
cp ../../SOURCES/%{name}.sh %{buildroot}/%{_bindir}/%{name}
chmod 777 %{buildroot}/%{_bindir}/%{name}
if [ -e "%{buildroot}/opt/%{name}/%{configname}" ]; then
    ln -s /opt/%{name}/%{configname} %{buildroot}/%{_bindir}/%{configname}
fi
mkdir -p %{buildroot}/%{_systemddir}
cp ../../SOURCES/%{_servicename}.service %{buildroot}/%{_systemddir}
chmod 644 %{buildroot}/%{_systemddir}/%{_servicename}.service
mkdir -p %{buildroot}/%{_etcdir}
cp ../../SOURCES/%{_servicename}.conf %{buildroot}/%{_etcdir}
chmod 644 %{buildroot}/%{_etcdir}/%{_servicename}.conf

%files
%defattr(0777,root,root,0777)
/opt/%{name}
/opt/%{name}/*
%{_bindir}/%{name}
%{_systemddir}/%{_servicename}.service
%{_etcdir}/%{_servicename}.conf

%config(noreplace) %{_etcdir}/%{_servicename}.conf
EOF

echo "[4/4] Building RPM package ..."
QA_RPATHS=0x003F rpmbuild -bb --clean "$RPM_TOP/SPECS/omnidb-server.spec"

RPM_FILE="$RPM_TOP/RPMS/x86_64/omnidb-server-${VERSION}-1.custom.el7.x86_64.rpm"
cp "$RPM_FILE" "$OUT_DIR/"
echo "Done! RPM created at: $OUT_DIR/$(basename "$RPM_FILE")"
