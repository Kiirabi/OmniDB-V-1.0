# OmniDB-V-1.0

An enhanced distribution forked from [OmniDB/OmniDB](https://github.com/OmniDB/OmniDB) with first-class MySQL 8.0 workflow improvements — including interactive database switching, database Properties & DDL inspection, and `EXPLAIN` / `EXPLAIN ANALYZE` visualization on par with PostgreSQL.

![OmniDB MySQL Overview](./modification_images/mysql-overview.jpg)

---

## Key Enhancements

- **MySQL `EXPLAIN` & `EXPLAIN ANALYZE` Visualization (PostgreSQL Parity)**
  - Reuses OmniDB's native `PGPlan` engine (`EXPLAIN FORMAT=TREE` & `EXPLAIN ANALYZE`) for unified `Roboto` / `monospace` typography, Light & Dark theme support, and exclusive/inclusive cost & time progress bars.
  - Integrated directly into Query Tab toolbar buttons, the `Explain` result tab, and keyboard shortcuts.
  - Responsive inline tree viewport (adapts to window and splitter resizing) with anti-overlap node labels, hover tooltips for full SQL expressions & metrics, and smart proportional zoom (MySQL defaults to compact `0.4x` overview; PostgreSQL keeps `1.0x`).
- **MySQL Active Database Switching**
  - Clickable database tree nodes with confirmation prompt and automatic active database & tab title synchronization.
- **MySQL Database Properties & DDL**
  - Selecting a MySQL database node populates the **Properties** panel (`Database`, `Character Set`, `Collation`, `Size`, `Data Size`, `Index Size`, `Tables`, `Views`, `Functions`, `Procedures`, `Triggers`, `Events`) and **DDL** (`SHOW CREATE DATABASE`), compatible with both PyInstaller-packaged servers and source runs.

---

## Requirements

- **MySQL 8.0+** (required for `EXPLAIN FORMAT=TREE` and `EXPLAIN ANALYZE`)
- **Server Package**: CentOS 7 / RHEL 7 (`x86_64`)
- **Running from Source**: Python 3.6+ with dependencies from `requirements.txt`

---

## Installation

### Option 1: CentOS 7 RPM Package (Recommended)

Download the latest `.rpm` from [GitHub Releases](https://github.com/Kiirabi/OmniDB-V-1.0/releases):

```bash
# Fresh install or upgrade
rpm -Uvh --replacepkgs omnidb-server-1.0.3-1.custom.el7.x86_64.rpm

# Optional: edit /etc/omnidb.conf to allow remote access
# listening_address = 0.0.0.0
# listening_port    = 8000
# websocket_port    = 25482

# Enable and start service
systemctl enable --now omnidb
systemctl status omnidb
```

Access OmniDB in your browser at `http://<server-ip>:8000`.

---

### Option 2: Run from Source

```bash
git clone https://github.com/Kiirabi/OmniDB-V-1.0.git
cd OmniDB-V-1.0
pip3 install -r requirements.txt

cd OmniDB
python3 omnidb-server.py -H 0.0.0.0 -p 8000 -w 25482
```

---

### Option 3: Repack Custom CentOS 7 RPM

If an existing PyInstaller server bundle is already installed at `/opt/omnidb-server`:

```bash
yum install -y rpm-build
git clone --branch v1.0.3 --depth 1 https://github.com/Kiirabi/OmniDB-V-1.0.git /tmp/OmniDB-V-1.0
QA_RPATHS=0x003F bash /tmp/OmniDB-V-1.0/OmniDB/deploy/server_centos7/repack_rpm.sh 1.0.3 /opt/omnidb-server /root
```

---

## Usage

1. **Connect & Switch Active Database**: Create a MySQL connection, expand **Databases**, and click any database node to inspect it or confirm switching the active database.
2. **Inspect Database Properties & DDL**: Select a database node in the object tree and view its storage/object summary under **Properties** or `CREATE DATABASE` statement under **DDL** in the bottom-left pane.
3. **Analyze Queries (`Explain` / `Explain Analyze`)**:
   - Open a **Query** tab under a MySQL connection and select/write a SQL query.
   - Click the **Explain** (`EXPLAIN FORMAT=TREE`) or **Explain Analyze** (`EXPLAIN ANALYZE`) icon on the toolbar.
   - In the **Explain** result tab:
     - Click `#` to toggle row numbers or `QUERY PLAN` to switch between highlighted metrics and plain text.
     - Switch between **Text Plan**, **Tree**, and **Fixed-Depth Tree** views using the toolbar icons.
     - Use **Zoom In / Zoom Out** to inspect deep execution plans, and hover over any tree node for full expressions and cost/time details.

---

## Release History

| Version | Highlights |
| :--- | :--- |
| **v1.0.3** | Aligned MySQL Explain UI/theme with PostgreSQL, responsive Explain tree with MySQL `0.4x` default zoom-out, MySQL database Properties & DDL, CentOS 7 RPM repack script |
| **v1.0.2** | Console tab optimization tips & Explain distribution refinements |
| **v1.0.1** | Interface & Explain optimizations |
| **v1.0.0** | Initial release with MySQL database selection and `EXPLAIN ANALYZE` visualization |

---

## License

MIT License — see [LICENSE](./LICENSE) for details.
