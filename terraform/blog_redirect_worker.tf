resource "cloudflare_worker_script" "blog_mbell_dev_redirect" {
  name = "blog_mbell_dev_redirect"
content = file("./src/blogredirect.worker.js")
}

resource "cloudflare_worker_route" "blog_mbell_dev" {
  zone_id     = cloudflare_zone.mbell_dev.id
  pattern     = "blog.mbell.dev*"
  script_name = cloudflare_worker_script.blog_mbell_dev_redirect.name
}
