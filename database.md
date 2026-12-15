# Yeasin.dev — Relational Database Design & Schema (`database.md`)

> **Target Backend Stacks:** C# ASP.NET Core 8 (EF Core + Microsoft SQL Server) **or** PHP 8.3 / Laravel 11 (Eloquent ORM + MySQL 8)  
> **Normalization Level:** Third Normal Form (3NF)  
> **Scope:** Full backend data model powering every dynamic section of `index.html` (Hero IDE, Cyber-HUD Resume, 3D Skills Universe & Filter Tabs, Experience & Education Timeline, Featured Projects + `git log` popup, Testimonials, Direct Contact Inbox, and Admin CMS).

---

## 1. Visual ER Schema Diagram

```mermaid
erDiagram
    users ||--o{ resumes : "uploads"
    resumes ||--o{ resume_downloads : "tracks"
    skill_categories ||--o{ skills : "contains"
    projects ||--o{ project_skills : "tagged_with"
    skills ||--o{ project_skills : "used_in"
    experiences ||--o{ experience_bullets : "has_highlights"
    experiences ||--o{ experience_tags : "has_tags"

    users {
        BIGINT id PK
        NVARCHAR name
        NVARCHAR email UK
        NVARCHAR password_hash
        NVARCHAR role
        DATETIME2 last_login_at
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    profile_settings {
        INT id PK
        NVARCHAR brand_name
        NVARCHAR full_name
        NVARCHAR role_title
        NVARCHAR arch_subtitle
        NVARCHAR hero_bio
        NVARCHAR email
        NVARCHAR phone_display
        NVARCHAR whatsapp_url
        NVARCHAR github_url
        NVARCHAR linkedin_url
        NVARCHAR location_text
        NVARCHAR footer_bio
        NVARCHAR footer_tagline
        DATETIME2 updated_at
    }

    resumes {
        BIGINT id PK
        BIGINT uploaded_by FK
        NVARCHAR title
        NVARCHAR file_name
        NVARCHAR file_path
        INT file_size_bytes
        NVARCHAR version_label
        BIT is_active
        INT download_count
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    resume_downloads {
        BIGINT id PK
        BIGINT resume_id FK
        NVARCHAR ip_hash
        NVARCHAR referrer
        NVARCHAR user_agent
        DATETIME2 downloaded_at
    }

    ide_code_snippets {
        INT id PK
        NVARCHAR tab_key UK
        NVARCHAR filename
        NVARCHAR lang_short
        NVARCHAR lang_full
        NVARCHAR icon_class
        NVARCHAR code_content
        NVARCHAR console_badge
        NVARCHAR console_cmd
        NVARCHAR console_line_1
        NVARCHAR console_line_2
        SMALLINT sort_order
        BIT is_default
        BIT is_active
        DATETIME2 updated_at
    }

    skill_categories {
        INT id PK
        NVARCHAR slug UK
        NVARCHAR name
        NVARCHAR json_key_label
        NVARCHAR cli_command
        NVARCHAR icon_class
        SMALLINT sort_order
        BIT is_active
    }

    skills {
        INT id PK
        INT category_id FK
        NVARCHAR name
        NVARCHAR globe_label
        NVARCHAR icon_class
        BIT is_core
        BIT show_in_globe
        SMALLINT sort_order
        BIT is_active
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    experiences {
        BIGINT id PK
        NVARCHAR entry_type
        NVARCHAR title
        NVARCHAR organization
        NVARCHAR employment_type
        NVARCHAR date_label
        DATE start_date
        DATE end_date
        BIT is_current
        SMALLINT sort_order
        BIT is_published
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    experience_bullets {
        BIGINT id PK
        BIGINT experience_id FK
        NVARCHAR bullet_text
        SMALLINT sort_order
    }

    experience_tags {
        BIGINT id PK
        BIGINT experience_id FK
        NVARCHAR tag_label
        SMALLINT sort_order
    }

    projects {
        BIGINT id PK
        NVARCHAR slug UK
        NVARCHAR title
        NVARCHAR domain_host
        NVARCHAR stack_badge
        NVARCHAR primary_stack_label
        NVARCHAR secondary_label
        NVARCHAR canvas_theme
        NVARCHAR summary
        NVARCHAR impact_highlight
        NVARCHAR impact_icon
        NVARCHAR preview_image_url
        NVARCHAR architecture_svg
        NVARCHAR live_url
        NVARCHAR github_url
        NVARCHAR git_commit_hash
        NVARCHAR git_commit_msg
        BIT show_in_gitlog
        SMALLINT sort_order
        BIT is_published
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    project_skills {
        BIGINT project_id PK,FK
        INT skill_id PK,FK
        SMALLINT sort_order
    }

    testimonials {
        BIGINT id PK
        NVARCHAR author_name
        NVARCHAR author_initials
        NVARCHAR author_role
        NVARCHAR company_location
        NVARCHAR stack_badge
        TINYINT rating
        NVARCHAR quote
        SMALLINT sort_order
        BIT is_published
        DATETIME2 created_at
        DATETIME2 updated_at
    }

    contact_messages {
        BIGINT id PK
        NVARCHAR sender_name
        NVARCHAR sender_email
        NVARCHAR subject
        NVARCHAR message_body
        NVARCHAR status
        NVARCHAR ip_address
        NVARCHAR user_agent
        DATETIME2 replied_at
        DATETIME2 created_at
        DATETIME2 updated_at
    }
```

---

## 2. Table Specifications (Columns, Types & Constraints)

### 2.1 `users` — Admin Authentication
Manages admin access for the portfolio CMS dashboard (JWT / Laravel Sanctum / ASP.NET Core Identity).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Unique user ID |
| `name` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL` | — | Admin full name |
| `email` | `NVARCHAR(160)` | `VARCHAR(160)` | `NOT NULL`, `UNIQUE` | — | Login email |
| `password_hash` | `NVARCHAR(255)` | `VARCHAR(255)` | `NOT NULL` | — | Bcrypt / Argon2id password hash |
| `role` | `NVARCHAR(20)` | `VARCHAR(20)` | `NOT NULL`, `CHECK (role IN ('admin','editor'))` | `'admin'` | RBAC role |
| `last_login_at` | `DATETIME2(0)` | `TIMESTAMP` | `NULL` | `NULL` | Last successful login timestamp |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` / `CURRENT_TIMESTAMP` | Row creation time |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` / `CURRENT_TIMESTAMP` | Last update time |

---

### 2.2 `profile_settings` — Global Identity, Hero & Ubuntu Terminal Data
Single-row configuration table (`CHECK (id = 1)`) feeding the Navbar brand, Hero bio/role, Social Dock, Ubuntu Bash Terminal, and Footer without redeploying HTML.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `INT` | `INT UNSIGNED` | `PRIMARY KEY`, `CHECK (id = 1)` | `1` | Enforces single-row settings |
| `brand_name` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | `'Yeasin.dev'` | Navbar & footer brand |
| `full_name` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL` | `'Yeasin Arafat'` | Hero `<h1>` display name |
| `role_title` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | `'Backend & Full-Stack Engineer'` | Animated Hero role line |
| `arch_subtitle` | `NVARCHAR(140)` | `VARCHAR(140)` | `NOT NULL` | `'// Scalable Web & API Architect'` | Fixed Hero 2nd subtitle line |
| `hero_bio` | `NVARCHAR(500)` | `VARCHAR(500)` | `NOT NULL` | — | Hero engineering bio paragraph |
| `email` | `NVARCHAR(160)` | `VARCHAR(160)` | `NOT NULL` | — | Direct email (`echo $EMAIL`) |
| `phone_display` | `NVARCHAR(32)` | `VARCHAR(32)` | `NULL` | `NULL` | Display mobile (`cat mobile.txt`) |
| `whatsapp_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | WhatsApp chat link |
| `github_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NOT NULL` | — | GitHub profile URL |
| `linkedin_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | LinkedIn profile URL |
| `location_text` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | `'Dhaka, Bangladesh (UTC+6)'` | Location (`pwd --location`) |
| `footer_bio` | `NVARCHAR(320)` | `VARCHAR(320)` | `NOT NULL` | — | Footer summary copy |
| `footer_tagline` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | `'Crafted with clean code & precision'` | Bottom footer signature |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Last settings edit |

---

### 2.3 `resumes` — Versioned Resume / CV Storage
Powers the Cyber-HUD `Download Resume` CTA and Mobile Drawer download button, allowing instant CV version swaps from Admin.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Resume record ID |
| `uploaded_by` | `BIGINT` | `BIGINT UNSIGNED` | `NULL`, `FK -> users(id) ON DELETE SET NULL` | `NULL` | Admin who uploaded the CV |
| `title` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | `'Download Resume'` | Display title |
| `file_name` | `NVARCHAR(140)` | `VARCHAR(140)` | `NOT NULL` | `'Yeasin_CV.pdf'` | Download filename sent in `Content-Disposition` |
| `file_path` | `NVARCHAR(255)` | `VARCHAR(255)` | `NOT NULL` | — | Storage path / S3 key |
| `file_size_bytes` | `INT` | `INT UNSIGNED` | `NOT NULL`, `CHECK (file_size_bytes > 0)` | — | Actual byte size (no hardcoded fake sizes) |
| `version_label` | `NVARCHAR(30)` | `VARCHAR(30)` | `NOT NULL` | `'v1.0'` | Version tag (e.g., `2026-Q4`) |
| `is_active` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | Only 1 active resume at a time |
| `download_count` | `INT` | `INT UNSIGNED` | `NOT NULL`, `CHECK (download_count >= 0)` | `0` | Cached total downloads |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Upload date |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Last modified |

---

### 2.4 `resume_downloads` — Privacy-Safe Download Analytics
Logs anonymous CV downloads so you can monitor recruiter interest without invasive third-party trackers.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Event ID |
| `resume_id` | `BIGINT` | `BIGINT UNSIGNED` | `NOT NULL`, `FK -> resumes(id) ON DELETE CASCADE` | — | Downloaded CV version |
| `ip_hash` | `NVARCHAR(64)` | `CHAR(64)` | `NULL` | `NULL` | SHA-256 salted IP hash (privacy-safe) |
| `referrer` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | Referrer URL (LinkedIn, GitHub, direct) |
| `user_agent` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | Browser / device info |
| `downloaded_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Download timestamp |

---

### 2.5 `ide_code_snippets` — Hero Multi-Tab Backend IDE & Live Console
Powers `Developer.cs`, `Engineer.php`, and `Profile.sql` plus the `Run Profile` execution output panel dynamically.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `INT IDENTITY(1,1)` | `INT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Snippet ID |
| `tab_key` | `NVARCHAR(20)` | `VARCHAR(20)` | `NOT NULL`, `UNIQUE` | — | Tab slug (`cs`, `php`, `sql`) |
| `filename` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | — | Tab label (`Developer.cs`, `Profile.sql`) |
| `lang_short` | `NVARCHAR(16)` | `VARCHAR(16)` | `NOT NULL` | — | Header badge (`C#`, `PHP`, `SQL`) |
| `lang_full` | `NVARCHAR(40)` | `VARCHAR(40)` | `NOT NULL` | — | Status bar label (`C# (.NET 8)`) |
| `icon_class` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | — | Bootstrap Icon class (`bi-filetype-cs`) |
| `code_content` | `NVARCHAR(MAX)` | `TEXT` | `NOT NULL` | — | Raw code lines rendered in IDE |
| `console_badge` | `NVARCHAR(16)` | `VARCHAR(16)` | `NOT NULL` | `'200 OK'` | Execution badge (`200 OK`, `ONLINE`, `1 ROW`) |
| `console_cmd` | `NVARCHAR(180)` | `VARCHAR(180)` | `NOT NULL` | — | Command shown in console header |
| `console_line_1` | `NVARCHAR(200)` | `VARCHAR(200)` | `NOT NULL` | — | Primary console output line |
| `console_line_2` | `NVARCHAR(200)` | `VARCHAR(200)` | `NULL` | `NULL` | Secondary metrics/timing line |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Tab display order |
| `is_default` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | Default active tab on load |
| `is_active` | `BIT` | `TINYINT(1)` | `NOT NULL` | `1` | Publish toggle |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Last edit |

---

### 2.6 `skill_categories` — Skills Filter Domains
Powers the `#skillsFilterNav` tabs (`Backend`, `Database`, `Frontend`, `DevOps`) and `skill_tree.json` headers; counts (`12`, `9`, `10`, `9`) are computed dynamically via `COUNT(skills.id)`.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `INT IDENTITY(1,1)` | `INT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Category ID |
| `slug` | `NVARCHAR(32)` | `VARCHAR(32)` | `NOT NULL`, `UNIQUE` | — | Filter key (`backend`, `database`, `frontend`, `devops`) |
| `name` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | — | Filter tab label (`Backend`) |
| `json_key_label` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | — | `skill_tree.json` heading (`"Backend Engineering..."`) |
| `cli_command` | `NVARCHAR(80)` | `VARCHAR(80)` | `NOT NULL` | — | Terminal command (`cat backend_laravel_dotnet.json`) |
| `icon_class` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | — | Bootstrap Icon class |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Display order |
| `is_active` | `BIT` | `TINYINT(1)` | `NOT NULL` | `1` | Visibility toggle |

---

### 2.7 `skills` — Interactive Skill Buttons & 3D Globe Nodes
Powers all 40 `<button class="skill-tech-btn">` items, Core Stack warm-amber highlights (`is_core = 1`), and the 21 nodes on the 3D Skills Universe (`show_in_globe = 1`).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `INT IDENTITY(1,1)` | `INT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Skill ID |
| `category_id` | `INT` | `INT UNSIGNED` | `NOT NULL`, `FK -> skill_categories(id) ON DELETE CASCADE` | — | Parent domain |
| `name` | `NVARCHAR(80)` | `VARCHAR(80)` | `NOT NULL`, `UNIQUE` | — | Full button label (`ASP.NET Core (.NET 8)`) |
| `globe_label` | `NVARCHAR(40)` | `VARCHAR(40)` | `NULL` | `NULL` | Short 3D sphere label (`ASP.NET Core`) |
| `icon_class` | `NVARCHAR(60)` | `VARCHAR(60)` | `NOT NULL` | — | Bootstrap Icon class (`bi-hdd-rack-fill`) |
| `is_core` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | `1` = highlighted Core Stack button |
| `show_in_globe` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | `1` = rendered on 3D Fibonacci sphere |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Order within category |
| `is_active` | `BIT` | `TINYINT(1)` | `NOT NULL` | `1` | Visibility toggle |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Created timestamp |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Updated timestamp |

---

### 2.8 `experiences` — Work Experience & Education Timeline
Powers both columns of `#resume` sorted reverse-chronologically by `start_date DESC`.

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Entry ID |
| `entry_type` | `NVARCHAR(16)` | `VARCHAR(16)` | `NOT NULL`, `CHECK (entry_type IN ('work','education'))` | — | Separates left/right timeline columns |
| `title` | `NVARCHAR(140)` | `VARCHAR(140)` | `NOT NULL` | — | Job title or degree/certification name |
| `organization` | `NVARCHAR(140)` | `VARCHAR(140)` | `NOT NULL` | — | Company or university/institution |
| `employment_type` | `NVARCHAR(40)` | `VARCHAR(40)` | `NULL` | `NULL` | `Full-Time`, `Honours`, `Certification` |
| `date_label` | `NVARCHAR(40)` | `VARCHAR(40)` | `NOT NULL` | — | Display range (`2024 — Present`, `2023`) |
| `start_date` | `DATE` | `DATE` | `NOT NULL` | — | Used for accurate reverse-chronological sorting |
| `end_date` | `DATE` | `DATE` | `NULL` | `NULL` | `NULL` when `is_current = 1` |
| `is_current` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | Ongoing role flag |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Manual tie-breaker |
| `is_published` | `BIT` | `TINYINT(1)` | `NOT NULL` | `1` | Visibility toggle |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Created timestamp |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Updated timestamp |

### 2.9 `experience_bullets` & `experience_tags` — Normalized Timeline Details
Avoids unnormalized comma/newline blobs for timeline bullet points and tech tags.

**`experience_bullets`**

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Bullet ID |
| `experience_id` | `BIGINT` | `BIGINT UNSIGNED` | `NOT NULL`, `FK -> experiences(id) ON DELETE CASCADE` | — | Parent experience |
| `bullet_text` | `NVARCHAR(320)` | `VARCHAR(320)` | `NOT NULL` | — | Accomplishment/coursework line |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Bullet display order |

**`experience_tags`**

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Tag ID |
| `experience_id` | `BIGINT` | `BIGINT UNSIGNED` | `NOT NULL`, `FK -> experiences(id) ON DELETE CASCADE` | — | Parent experience |
| `tag_label` | `NVARCHAR(40)` | `VARCHAR(40)` | `NOT NULL` | — | Chip label (`.NET 8`, `Laravel 11`, `T-SQL`) |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Tag order |

---

### 2.10 `projects` — Featured Engineering Work & Hero `git log` Popup
Powers all `#projectsGrid` cards (including SVG architecture diagrams or real screenshots) AND the top 3 commits in the Hero `View Projects` hover popup (`show_in_gitlog = 1`).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Project ID |
| `slug` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL`, `UNIQUE` | — | URL-safe unique identifier (`omnierp-aspnetcore`) |
| `title` | `NVARCHAR(150)` | `VARCHAR(150)` | `NOT NULL` | — | Card heading |
| `domain_host` | `NVARCHAR(100)` | `VARCHAR(100)` | `NULL` | `NULL` | Browser frame bar text (`omnierp-dotnet.app`) |
| `stack_badge` | `NVARCHAR(40)` | `VARCHAR(40)` | `NOT NULL` | — | Top-right frame tag (`.NET 8`, `Laravel 11`) |
| `primary_stack_label` | `NVARCHAR(50)` | `VARCHAR(50)` | `NOT NULL` | — | Canvas top-left badge (`C# ASP.NET Core`) |
| `secondary_label` | `NVARCHAR(50)` | `VARCHAR(50)` | `NULL` | `NULL` | Canvas top-right label (`SQL Server`, `Multi-Vendor`) |
| `canvas_theme` | `NVARCHAR(24)` | `VARCHAR(24)` | `NOT NULL` | `'canvas-theme-1'` | Background gradient theme class |
| `summary` | `NVARCHAR(420)` | `VARCHAR(420)` | `NOT NULL` | — | Concise engineering description |
| `impact_highlight` | `NVARCHAR(140)` | `VARCHAR(140)` | `NULL` | `NULL` | Green impact pill text (`4× faster inventory queries...`) |
| `impact_icon` | `NVARCHAR(60)` | `VARCHAR(60)` | `NULL` | `'bi-lightning-charge-fill'` | Impact pill icon class |
| `preview_image_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | Real WebP screenshot URL (optional) |
| `architecture_svg` | `NVARCHAR(MAX)` | `TEXT` | `NULL` | `NULL` | Inline SVG architecture diagram markup |
| `live_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | Live demo URL (`NULL` hides `Live View` button) |
| `github_url` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | GitHub repository URL |
| `git_commit_hash` | `NVARCHAR(12)` | `VARCHAR(12)` | `NULL` | `NULL` | Short commit hash for Hero `git log` popup (`a3f9c1`) |
| `git_commit_msg` | `NVARCHAR(90)` | `VARCHAR(90)` | `NULL` | `NULL` | Conventional commit line (`feat: E-commerce REST API`) |
| `show_in_gitlog` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | `1` = appears in Hero `git log --oneline -3` |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Grid display order |
| `is_published` | `BIT` | `TINYINT(1)` | `NOT NULL` | `1` | Publish toggle |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Created timestamp |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Updated timestamp |

---

### 2.11 `project_skills` — Many-to-Many Junction (`projects` ↔ `skills`)
Links each project card's tech tags directly to canonical rows in `skills` (zero typo drift, enables future filtering or skill-to-project cross-links).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `project_id` | `BIGINT` | `BIGINT UNSIGNED` | `PK`, `FK -> projects(id) ON DELETE CASCADE` | — | Project reference |
| `skill_id` | `INT` | `INT UNSIGNED` | `PK`, `FK -> skills(id) ON DELETE CASCADE` | — | Skill reference |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Tag chip display order |

---

### 2.12 `testimonials` — Endorsements & Recommendations
Powers `#testimonials` cards with star-rating validation (`CHECK (rating BETWEEN 1 AND 5)`).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Review ID |
| `author_name` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL` | — | Reviewer full name |
| `author_initials` | `NVARCHAR(4)` | `VARCHAR(4)` | `NOT NULL` | — | Avatar initials (`MR`) |
| `author_role` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL` | — | Role/title (`CTO`) |
| `company_location` | `NVARCHAR(120)` | `VARCHAR(120)` | `NOT NULL` | — | Company & country |
| `stack_badge` | `NVARCHAR(50)` | `VARCHAR(50)` | `NULL` | `NULL` | Right-side tech badge (`C# ASP.NET Core`) |
| `rating` | `TINYINT` | `TINYINT UNSIGNED` | `NOT NULL`, `CHECK (rating BETWEEN 1 AND 5)` | `5` | 1–5 star rating |
| `quote` | `NVARCHAR(600)` | `VARCHAR(600)` | `NOT NULL` | — | Endorsement quote |
| `sort_order` | `SMALLINT` | `SMALLINT UNSIGNED` | `NOT NULL` | `0` | Display order |
| `is_published` | `BIT` | `TINYINT(1)` | `NOT NULL` | `0` | Draft by default until verified |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Created timestamp |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Updated timestamp |

---

### 2.13 `contact_messages` — Direct Contact Form Inbox (`POST /api/contact`)
Replaces the current static `mailto:` handoff once the backend API is connected, preserving exact field limits from `index.html` (`100` / `160` / `140` / `2000`).

| Column | SQL Server Type | MySQL 8 Type | Constraints | Default | Purpose |
|---|---|---|---|---|---|
| `id` | `BIGINT IDENTITY(1,1)` | `BIGINT UNSIGNED AUTO_INCREMENT` | `PRIMARY KEY` | — | Message ID |
| `sender_name` | `NVARCHAR(100)` | `VARCHAR(100)` | `NOT NULL` | — | Visitor name (`#contactName`) |
| `sender_email` | `NVARCHAR(160)` | `VARCHAR(160)` | `NOT NULL` | — | Visitor email (`#contactEmail`) |
| `subject` | `NVARCHAR(140)` | `VARCHAR(140)` | `NOT NULL` | `'Portfolio Inquiry'` | Subject line (`#contactSubject`) |
| `message_body` | `NVARCHAR(2000)` | `VARCHAR(2000)` | `NOT NULL` | — | Message content (`#contactMessage`) |
| `status` | `NVARCHAR(16)` | `VARCHAR(16)` | `NOT NULL`, `CHECK (status IN ('unread','read','replied','archived','spam'))` | `'unread'` | Admin inbox workflow state |
| `ip_address` | `NVARCHAR(45)` | `VARCHAR(45)` | `NULL` | `NULL` | IPv4/IPv6 for rate-limiting & spam audit |
| `user_agent` | `NVARCHAR(255)` | `VARCHAR(255)` | `NULL` | `NULL` | Client browser info |
| `replied_at` | `DATETIME2(0)` | `TIMESTAMP` | `NULL` | `NULL` | When Yeasin replied |
| `created_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Submission timestamp |
| `updated_at` | `DATETIME2(0)` | `TIMESTAMP` | `NOT NULL` | `SYSUTCDATETIME()` | Status update timestamp |

---

## 3. Indexing & Query Optimization Strategy

| Index Name | Table | Columns | Why It Exists |
|---|---|---|---|
| `UX_resumes_single_active` | `resumes` | `(is_active) WHERE is_active = 1` *(SQL Server filtered unique index)* | Guarantees database-level integrity: at most **one** active CV PDF exists at any time |
| `IX_skills_cat_active_sort` | `skills` | `(category_id, is_active, sort_order) INCLUDE (name, globe_label, icon_class, is_core, show_in_globe)` | Single covering index seek renders `#skills`, category counts, and 3D globe without key lookups |
| `IX_experiences_type_pub_date` | `experiences` | `(entry_type, is_published, start_date DESC, sort_order)` | Serves Work & Education reverse-chronological timelines directly in index order |
| `IX_projects_pub_sort` | `projects` | `(is_published, sort_order)` | Fast ordered fetch for `#projectsGrid` |
| `IX_projects_gitlog` | `projects` | `(show_in_gitlog, is_published, sort_order) WHERE show_in_gitlog = 1` | Instant `TOP 3` lookup for Hero `git log --oneline -3` popup |
| `IX_contact_status_created` | `contact_messages` | `(status, created_at DESC)` | Fast Admin Inbox filtering (`unread` messages first) |
| `IX_contact_ip_created` | `contact_messages` | `(ip_address, created_at DESC)` | Supports DB-backed rate-limiting / anti-spam checks |

---

## 4. Production SQL DDL Schema (Microsoft SQL Server — T-SQL)

> **MySQL 8 / Laravel Note:** Replace `BIGINT IDENTITY(1,1)` with `BIGINT UNSIGNED AUTO_INCREMENT`, `NVARCHAR` with `VARCHAR`, `NVARCHAR(MAX)` with `TEXT`, `BIT` with `TINYINT(1)`, and `DATETIME2(0) DEFAULT SYSUTCDATETIME()` with `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`. For `UX_resumes_single_active`, enforce single-active CV in a transaction inside your Laravel service/model hook (MySQL does not support filtered unique indexes).

```sql
/* ============================================================================
   YEASIN.DEV — Portfolio Database Schema (Microsoft SQL Server / T-SQL)
   ============================================================================ */

-- 1. Admin Users
CREATE TABLE dbo.users (
    id            BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_users PRIMARY KEY,
    name          NVARCHAR(100)        NOT NULL,
    email         NVARCHAR(160)        NOT NULL CONSTRAINT UQ_users_email UNIQUE,
    password_hash NVARCHAR(255)        NOT NULL,
    role          NVARCHAR(20)         NOT NULL CONSTRAINT DF_users_role DEFAULT ('admin')
                                       CONSTRAINT CK_users_role CHECK (role IN ('admin', 'editor')),
    last_login_at DATETIME2(0)         NULL,
    created_at    DATETIME2(0)         NOT NULL CONSTRAINT DF_users_created DEFAULT (SYSUTCDATETIME()),
    updated_at    DATETIME2(0)         NOT NULL CONSTRAINT DF_users_updated DEFAULT (SYSUTCDATETIME())
);

-- 2. Single-Row Profile & Contact Settings
CREATE TABLE dbo.profile_settings (
    id             INT           NOT NULL CONSTRAINT PK_profile_settings PRIMARY KEY
                                 CONSTRAINT CK_profile_single_row CHECK (id = 1),
    brand_name     NVARCHAR(60)  NOT NULL CONSTRAINT DF_profile_brand DEFAULT ('Yeasin.dev'),
    full_name      NVARCHAR(100) NOT NULL,
    role_title     NVARCHAR(120) NOT NULL,
    arch_subtitle  NVARCHAR(140) NOT NULL,
    hero_bio       NVARCHAR(500) NOT NULL,
    email          NVARCHAR(160) NOT NULL,
    phone_display  NVARCHAR(32)  NULL,
    whatsapp_url   NVARCHAR(255) NULL,
    github_url     NVARCHAR(255) NOT NULL,
    linkedin_url   NVARCHAR(255) NULL,
    location_text  NVARCHAR(120) NOT NULL,
    footer_bio     NVARCHAR(320) NOT NULL,
    footer_tagline NVARCHAR(120) NOT NULL,
    updated_at     DATETIME2(0)  NOT NULL CONSTRAINT DF_profile_updated DEFAULT (SYSUTCDATETIME())
);

-- 3. Versioned Resumes (CV PDFs)
CREATE TABLE dbo.resumes (
    id              BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_resumes PRIMARY KEY,
    uploaded_by     BIGINT               NULL CONSTRAINT FK_resumes_users
                                         FOREIGN KEY REFERENCES dbo.users(id) ON DELETE SET NULL,
    title           NVARCHAR(120)        NOT NULL CONSTRAINT DF_resumes_title DEFAULT ('Download Resume'),
    file_name       NVARCHAR(140)        NOT NULL CONSTRAINT DF_resumes_filename DEFAULT ('Yeasin_CV.pdf'),
    file_path       NVARCHAR(255)        NOT NULL,
    file_size_bytes INT                  NOT NULL CONSTRAINT CK_resumes_size CHECK (file_size_bytes > 0),
    version_label   NVARCHAR(30)         NOT NULL CONSTRAINT DF_resumes_ver DEFAULT ('v1.0'),
    is_active       BIT                  NOT NULL CONSTRAINT DF_resumes_active DEFAULT (0),
    download_count  INT                  NOT NULL CONSTRAINT DF_resumes_dl DEFAULT (0)
                                         CONSTRAINT CK_resumes_dl CHECK (download_count >= 0),
    created_at      DATETIME2(0)         NOT NULL CONSTRAINT DF_resumes_created DEFAULT (SYSUTCDATETIME()),
    updated_at      DATETIME2(0)         NOT NULL CONSTRAINT DF_resumes_updated DEFAULT (SYSUTCDATETIME())
);

CREATE UNIQUE NONCLUSTERED INDEX UX_resumes_single_active
ON dbo.resumes (is_active)
WHERE is_active = 1;

-- 4. Resume Download Analytics
CREATE TABLE dbo.resume_downloads (
    id            BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_resume_downloads PRIMARY KEY,
    resume_id     BIGINT               NOT NULL CONSTRAINT FK_resume_downloads_resumes
                                       FOREIGN KEY REFERENCES dbo.resumes(id) ON DELETE CASCADE,
    ip_hash       NVARCHAR(64)         NULL,
    referrer      NVARCHAR(255)        NULL,
    user_agent    NVARCHAR(255)        NULL,
    downloaded_at DATETIME2(0)         NOT NULL CONSTRAINT DF_resume_dl_at DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_resume_downloads_resume_date
ON dbo.resume_downloads (resume_id, downloaded_at DESC);

-- 5. Hero IDE Multi-Language Code Snippets & Live Console Output
CREATE TABLE dbo.ide_code_snippets (
    id             INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_ide_code_snippets PRIMARY KEY,
    tab_key        NVARCHAR(20)      NOT NULL CONSTRAINT UQ_ide_tab_key UNIQUE,
    filename       NVARCHAR(60)      NOT NULL,
    lang_short     NVARCHAR(16)      NOT NULL,
    lang_full      NVARCHAR(40)      NOT NULL,
    icon_class     NVARCHAR(60)      NOT NULL,
    code_content   NVARCHAR(MAX)     NOT NULL,
    console_badge  NVARCHAR(16)      NOT NULL CONSTRAINT DF_ide_badge DEFAULT ('200 OK'),
    console_cmd    NVARCHAR(180)     NOT NULL,
    console_line_1 NVARCHAR(200)     NOT NULL,
    console_line_2 NVARCHAR(200)     NULL,
    sort_order     SMALLINT          NOT NULL CONSTRAINT DF_ide_sort DEFAULT (0),
    is_default     BIT               NOT NULL CONSTRAINT DF_ide_default DEFAULT (0),
    is_active      BIT               NOT NULL CONSTRAINT DF_ide_active DEFAULT (1),
    updated_at     DATETIME2(0)      NOT NULL CONSTRAINT DF_ide_updated DEFAULT (SYSUTCDATETIME())
);

-- 6. Skill Categories (Backend, Database, Frontend, DevOps)
CREATE TABLE dbo.skill_categories (
    id             INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_skill_categories PRIMARY KEY,
    slug           NVARCHAR(32)      NOT NULL CONSTRAINT UQ_skill_cat_slug UNIQUE,
    name           NVARCHAR(60)      NOT NULL,
    json_key_label NVARCHAR(120)     NOT NULL,
    cli_command    NVARCHAR(80)      NOT NULL,
    icon_class     NVARCHAR(60)      NOT NULL,
    sort_order     SMALLINT          NOT NULL CONSTRAINT DF_skill_cat_sort DEFAULT (0),
    is_active      BIT               NOT NULL CONSTRAINT DF_skill_cat_active DEFAULT (1)
);

-- 7. Skills (40 Interactive Buttons + 3D Globe Nodes)
CREATE TABLE dbo.skills (
    id            INT IDENTITY(1,1) NOT NULL CONSTRAINT PK_skills PRIMARY KEY,
    category_id   INT               NOT NULL CONSTRAINT FK_skills_category
                                    FOREIGN KEY REFERENCES dbo.skill_categories(id) ON DELETE CASCADE,
    name          NVARCHAR(80)      NOT NULL CONSTRAINT UQ_skills_name UNIQUE,
    globe_label   NVARCHAR(40)      NULL,
    icon_class    NVARCHAR(60)      NOT NULL,
    is_core       BIT               NOT NULL CONSTRAINT DF_skills_core DEFAULT (0),
    show_in_globe BIT               NOT NULL CONSTRAINT DF_skills_globe DEFAULT (0),
    sort_order    SMALLINT          NOT NULL CONSTRAINT DF_skills_sort DEFAULT (0),
    is_active     BIT               NOT NULL CONSTRAINT DF_skills_active DEFAULT (1),
    created_at    DATETIME2(0)      NOT NULL CONSTRAINT DF_skills_created DEFAULT (SYSUTCDATETIME()),
    updated_at    DATETIME2(0)      NOT NULL CONSTRAINT DF_skills_updated DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_skills_cat_active_sort
ON dbo.skills (category_id, is_active, sort_order)
INCLUDE (name, globe_label, icon_class, is_core, show_in_globe);

-- 8. Experiences & Education Timeline
CREATE TABLE dbo.experiences (
    id              BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_experiences PRIMARY KEY,
    entry_type      NVARCHAR(16)         NOT NULL CONSTRAINT CK_exp_type CHECK (entry_type IN ('work', 'education')),
    title           NVARCHAR(140)        NOT NULL,
    organization    NVARCHAR(140)        NOT NULL,
    employment_type NVARCHAR(40)         NULL,
    date_label      NVARCHAR(40)         NOT NULL,
    start_date      DATE                 NOT NULL,
    end_date        DATE                 NULL,
    is_current      BIT                  NOT NULL CONSTRAINT DF_exp_current DEFAULT (0),
    sort_order      SMALLINT             NOT NULL CONSTRAINT DF_exp_sort DEFAULT (0),
    is_published    BIT                  NOT NULL CONSTRAINT DF_exp_pub DEFAULT (1),
    created_at      DATETIME2(0)         NOT NULL CONSTRAINT DF_exp_created DEFAULT (SYSUTCDATETIME()),
    updated_at      DATETIME2(0)         NOT NULL CONSTRAINT DF_exp_updated DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_experiences_type_pub_date
ON dbo.experiences (entry_type, is_published, start_date DESC, sort_order);

-- 9a. Experience Bullet Highlights
CREATE TABLE dbo.experience_bullets (
    id            BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_experience_bullets PRIMARY KEY,
    experience_id BIGINT               NOT NULL CONSTRAINT FK_exp_bullets_exp
                                       FOREIGN KEY REFERENCES dbo.experiences(id) ON DELETE CASCADE,
    bullet_text   NVARCHAR(320)        NOT NULL,
    sort_order    SMALLINT             NOT NULL CONSTRAINT DF_exp_bullets_sort DEFAULT (0)
);

-- 9b. Experience Tech Chips
CREATE TABLE dbo.experience_tags (
    id            BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_experience_tags PRIMARY KEY,
    experience_id BIGINT               NOT NULL CONSTRAINT FK_exp_tags_exp
                                       FOREIGN KEY REFERENCES dbo.experiences(id) ON DELETE CASCADE,
    tag_label     NVARCHAR(40)         NOT NULL,
    sort_order    SMALLINT             NOT NULL CONSTRAINT DF_exp_tags_sort DEFAULT (0)
);

-- 10. Featured Engineering Projects + Hero git log Popup
CREATE TABLE dbo.projects (
    id                  BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_projects PRIMARY KEY,
    slug                NVARCHAR(100)        NOT NULL CONSTRAINT UQ_projects_slug UNIQUE,
    title               NVARCHAR(150)        NOT NULL,
    domain_host         NVARCHAR(100)        NULL,
    stack_badge         NVARCHAR(40)         NOT NULL,
    primary_stack_label NVARCHAR(50)         NOT NULL,
    secondary_label     NVARCHAR(50)         NULL,
    canvas_theme        NVARCHAR(24)         NOT NULL CONSTRAINT DF_projects_theme DEFAULT ('canvas-theme-1'),
    summary             NVARCHAR(420)        NOT NULL,
    impact_highlight    NVARCHAR(140)        NULL,
    impact_icon         NVARCHAR(60)         NULL CONSTRAINT DF_projects_impact_icon DEFAULT ('bi-lightning-charge-fill'),
    preview_image_url   NVARCHAR(255)        NULL,
    architecture_svg    NVARCHAR(MAX)        NULL,
    live_url            NVARCHAR(255)        NULL,
    github_url          NVARCHAR(255)        NULL,
    git_commit_hash     NVARCHAR(12)         NULL,
    git_commit_msg      NVARCHAR(90)         NULL,
    show_in_gitlog      BIT                  NOT NULL CONSTRAINT DF_projects_gitlog DEFAULT (0),
    sort_order          SMALLINT             NOT NULL CONSTRAINT DF_projects_sort DEFAULT (0),
    is_published        BIT                  NOT NULL CONSTRAINT DF_projects_pub DEFAULT (1),
    created_at          DATETIME2(0)         NOT NULL CONSTRAINT DF_projects_created DEFAULT (SYSUTCDATETIME()),
    updated_at          DATETIME2(0)         NOT NULL CONSTRAINT DF_projects_updated DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_projects_pub_sort
ON dbo.projects (is_published, sort_order);

CREATE NONCLUSTERED INDEX IX_projects_gitlog
ON dbo.projects (show_in_gitlog, is_published, sort_order)
WHERE show_in_gitlog = 1;

-- 11. Many-to-Many Junction: Projects <-> Skills
CREATE TABLE dbo.project_skills (
    project_id BIGINT   NOT NULL CONSTRAINT FK_project_skills_proj
                        FOREIGN KEY REFERENCES dbo.projects(id) ON DELETE CASCADE,
    skill_id   INT      NOT NULL CONSTRAINT FK_project_skills_skill
                        FOREIGN KEY REFERENCES dbo.skills(id) ON DELETE CASCADE,
    sort_order SMALLINT NOT NULL CONSTRAINT DF_project_skills_sort DEFAULT (0),
    CONSTRAINT PK_project_skills PRIMARY KEY (project_id, skill_id)
);

-- 12. Testimonials / Endorsements
CREATE TABLE dbo.testimonials (
    id               BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_testimonials PRIMARY KEY,
    author_name      NVARCHAR(100)        NOT NULL,
    author_initials  NVARCHAR(4)          NOT NULL,
    author_role      NVARCHAR(100)        NOT NULL,
    company_location NVARCHAR(120)        NOT NULL,
    stack_badge      NVARCHAR(50)         NULL,
    rating           TINYINT              NOT NULL CONSTRAINT DF_testimonials_rating DEFAULT (5)
                                          CONSTRAINT CK_testimonials_rating CHECK (rating BETWEEN 1 AND 5),
    quote            NVARCHAR(600)        NOT NULL,
    sort_order       SMALLINT             NOT NULL CONSTRAINT DF_testimonials_sort DEFAULT (0),
    is_published     BIT                  NOT NULL CONSTRAINT DF_testimonials_pub DEFAULT (0),
    created_at       DATETIME2(0)         NOT NULL CONSTRAINT DF_testimonials_created DEFAULT (SYSUTCDATETIME()),
    updated_at       DATETIME2(0)         NOT NULL CONSTRAINT DF_testimonials_updated DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_testimonials_pub_sort
ON dbo.testimonials (is_published, sort_order);

-- 13. Direct Contact Messages Inbox
CREATE TABLE dbo.contact_messages (
    id           BIGINT IDENTITY(1,1) NOT NULL CONSTRAINT PK_contact_messages PRIMARY KEY,
    sender_name  NVARCHAR(100)        NOT NULL,
    sender_email NVARCHAR(160)        NOT NULL,
    subject      NVARCHAR(140)        NOT NULL CONSTRAINT DF_contact_subject DEFAULT ('Portfolio Inquiry'),
    message_body NVARCHAR(2000)       NOT NULL,
    status       NVARCHAR(16)         NOT NULL CONSTRAINT DF_contact_status DEFAULT ('unread')
                                      CONSTRAINT CK_contact_status CHECK (status IN ('unread', 'read', 'replied', 'archived', 'spam')),
    ip_address   NVARCHAR(45)         NULL,
    user_agent   NVARCHAR(255)        NULL,
    replied_at   DATETIME2(0)         NULL,
    created_at   DATETIME2(0)         NOT NULL CONSTRAINT DF_contact_created DEFAULT (SYSUTCDATETIME()),
    updated_at   DATETIME2(0)         NOT NULL CONSTRAINT DF_contact_updated DEFAULT (SYSUTCDATETIME())
);

CREATE NONCLUSTERED INDEX IX_contact_status_created
ON dbo.contact_messages (status, created_at DESC);

CREATE NONCLUSTERED INDEX IX_contact_ip_created
ON dbo.contact_messages (ip_address, created_at DESC);
```

---

## 5. Planned API Endpoint → Database Table Mapping

| Method & Endpoint | Tables Used | Frontend Section / Feature |
|---|---|---|
| `GET /api/portfolio` | `profile_settings`, `resumes`, `ide_code_snippets`, `skill_categories`, `skills`, `experiences` (+ bullets/tags), `projects` (+ `project_skills`), `testimonials` | Single cached payload (Redis) hydrating the entire portfolio |
| `GET /api/resume/download` | `resumes`, `resume_downloads` | Streams active PDF with `Content-Disposition: attachment` & increments `download_count` |
| `POST /api/contact` | `contact_messages` | Validates, rate-limits by `ip_address`, stores message, and queues email notification |
| `POST /api/admin/auth/login` | `users` | Issues JWT / Sanctum token for Admin CMS |
| `CRUD /api/admin/{projects,skills,experiences,testimonials,snippets,resumes}` | Respective tables | Admin dashboard content management + Redis cache invalidation |
| `GET/PATCH /api/admin/messages` | `contact_messages` | View unread messages & update `status` (`read`, `replied`, `archived`, `spam`) |
