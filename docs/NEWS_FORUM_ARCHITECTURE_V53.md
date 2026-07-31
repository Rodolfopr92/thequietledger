# News and Forum Architecture · v0.53

## Product decision

The Home page should become an editorial news surface. The forum should remain a community surface. They may share a publication pipeline, but they should not become the same interface.

## Recommended model

1. Create a protected forum category named **Official Dispatches**.
2. Only administrators and approved staff may open topics in this category.
3. Mark selected topics with a `homepage` tag and optional `featured` status.
4. A small server-side sync process receives forum webhooks or polls the category API.
5. The sync process sanitizes the topic, extracts its title, excerpt, cover image, author, publication date, tags, and canonical URL, then writes a read-optimized news record.
6. The game Home page reads those records from a cache/API and renders them in the Quiet Ledger visual system.
7. Selecting a post opens a native in-game article view. A “Discussion” action opens the corresponding forum topic.

This gives one editorial source of truth without forcing the game to render an entire forum page inside the shell.

## Minimum news schema

- `id`
- `slug`
- `title`
- `dek` or summary
- `body_html` or structured blocks
- `cover_image_url`
- `cover_image_alt`
- `author_id` and display name
- `published_at`
- `updated_at`
- `status`: draft, scheduled, published, archived
- `locale`
- `tags`
- `featured_rank`
- `forum_topic_id` and discussion URL
- SEO/social fields for the public website

## Home-page composition

- One lead story with a strong image and short deck
- Two to four secondary cards
- A compact chronological dispatch list
- Category and language filters only after enough content exists
- Skeleton state, empty state, error state, and cached offline fallback

## Forum scope

A production forum requires more than topic and reply tables. It needs identity, permissions, categories, moderation queues, reports, rate limits, spam controls, edit history, notifications, search, pagination, media handling, bans, audit logs, and backup/restore procedures.

## Recommended implementation paths

### Path A · Discourse-backed community

Use Discourse for the actual forum, connect game accounts through single sign-on, and mirror selected official topics into the Home news API. This is the fastest route to mature moderation and community functionality.

### Path B · Native Quiet Ledger forum

Build the forum in the same application and database as the game. This gives complete visual and mechanical integration, but it is a larger security and moderation project. A sensible foundation is Postgres with role-based authorization and row-level policies, plus server-side endpoints for all privileged actions.

## Recommendation

Start with **Path A**. Treat Discourse as the community engine and the Quiet Ledger Home page as a curated native reader. Revisit a fully native forum only after the game's account, moderation, and deployment infrastructure is mature.
