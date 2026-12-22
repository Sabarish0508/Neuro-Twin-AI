# Database Setup

MySQL is required. Default credentials in `backend/src/main/resources/application.properties`:
- Host: localhost:3306
- Database: neurotwin_db
- Username: root
- Password: root

The database is auto-created on first run (`createDatabaseIfNotExist=true`).
To manually create tables, run: `schema.sql`
