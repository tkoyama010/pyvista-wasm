terraform {
  required_version = ">= 1.15.0"
  required_providers {
    github = {
      source  = "integrations/github"
      version = "~> 6.13.0"
    }
  }
}

# ponytail: token read from GITHUB_TOKEN env var (OIDC-minted in CI).
# Never written into state. See terraform/README.md.
provider "github" {
  owner = "tkoyama010"
}

locals {
  repository_name = "pyvista-wasm"
  maintainer      = "tkoyama010"
}

data "github_user" "maintainer" {
  username = local.maintainer
}

resource "github_repository" "this" {
  name                   = local.repository_name
  description            = "PyVista-like API for VTK.wasm — bring intuitive 3D visualization to the browser using WebAssembly."
  homepage_url           = "https://pyvista-wasm.readthedocs.io/en/latest/"
  visibility             = "public"
  has_issues             = true
  has_projects           = true
  has_wiki               = true
  has_discussions        = true
  delete_branch_on_merge = true

  # Merge methods: squash only.
  allow_squash_merge = true
  allow_merge_commit = false
  allow_rebase_merge = false

  squash_merge_commit_title = "PR_TITLE"
  merge_commit_title        = "MERGE_MESSAGE"

  # Allow auto-merge so dependabot/renovate PRs can auto-merge on green.
  allow_auto_merge = true

  # Preserve existing settings captured on import (do not let them drift to
  # provider defaults on the next apply).
  allow_update_branch         = true
  vulnerability_alerts        = true
  web_commit_signoff_required = false

  # The auto GITHUB_TOKEN used by the read-only plan/drift jobs cannot read
  # the vulnerability-alerts endpoint (403). Skip that read so plan works
  # with least-privilege tokens; the apply job (App token, Administration:
  # write) still reconciles this field.
  ignore_vulnerability_alerts_during_read = true

  # Squash commits carry only the PR title, no body list.
  squash_merge_commit_message = "BLANK"

  # ponytail: the merge-method settings above are admin-only fields on
  # GET /repos/{owner}/{repo}. The least-privilege GITHUB_TOKEN used by the
  # read-only plan and drift jobs receives a response without them, so the
  # provider's refresh reads them back as false/absent even though the live
  # values match this declaration (the admin-scoped apply App reads true and
  # wrote them into terraform.tfstate). Every plan therefore showed a
  # permanent phantom diff (~ allow_auto_merge = false -> true,
  # + merge_commit_message = "PR_TITLE", …) and the scheduled drift job
  # re-opened issue #667 every week. Ignore these attributes during
  # plan/refresh so the least-privilege jobs see no diff; the trade-off is
  # that drift on these fields is no longer detectable by the scheduled job —
  # same trade-off as ignore_vulnerability_alerts_during_read above and the
  # UI-managed Actions permissions below. Revisit if the plan/drift jobs ever
  # switch to an Administration-scoped token.
  lifecycle {
    ignore_changes = [
      allow_auto_merge,
      allow_squash_merge,
      allow_update_branch,
      delete_branch_on_merge,
      merge_commit_message,
      merge_commit_title,
      squash_merge_commit_message,
      squash_merge_commit_title,
    ]
  }

  # ponytail: auto_init false — repo already exists. GitHub Pages is served
  # from gh-pages; the provider manages the source here so it does not drift.
  auto_init = false

  pages {
    source {
      branch = "gh-pages"
      path   = "/"
    }
  }
}

resource "github_branch_default" "this" {
  repository = github_repository.this.name
  branch     = "main"
}

# Main ruleset: deletion and non-fast-forward protection, PR review rules, and
# the required status checks that gate main. Bootstrapped in the GitHub UI and
# imported into this state by the apply job on its first run (ruleset id
# 14878462); see .github/workflows/terraform.yml.
resource "github_repository_ruleset" "main" {
  repository  = github_repository.this.name
  name        = "main"
  target      = "branch"
  enforcement = "active"

  conditions {
    ref_name {
      include = ["~DEFAULT_BRANCH"]
      exclude = []
    }
  }

  rules {
    deletion         = true
    non_fast_forward = true

    pull_request {
      required_approving_review_count   = 0
      require_code_owner_review         = false
      dismiss_stale_reviews_on_push     = false
      require_last_push_approval        = false
      required_review_thread_resolution = true
      # The repository allows squash merges only; keep the ruleset in step.
      allowed_merge_methods = ["squash"]
    }

    required_status_checks {
      strict_required_status_checks_policy = true
      do_not_enforce_on_create             = false

      required_check {
        context        = "pre-commit.ci - pr"
        integration_id = 68672
      }
      required_check {
        context        = "test (macos-latest, 3.14)"
        integration_id = 15368
      }
      required_check {
        context        = "test (ubuntu-latest, 3.13)"
        integration_id = 15368
      }
      required_check {
        context        = "test (ubuntu-latest, 3.14)"
        integration_id = 15368
      }
      required_check {
        context        = "test (windows-latest, 3.13)"
        integration_id = 15368
      }
      required_check {
        context = "docs/readthedocs.org:pyvista-wasm"
      }
    }
  }

  # Actor 5 is the admin RepositoryRole; actor 4640805 is the terraform-apply
  # GitHub App (vars.GH_APP_ID), which needs the bypass so its tfstate commit
  # can land on main. Declaring both here keeps the App bypass from being
  # dropped on the next apply; the grant step in the workflow then finds
  # nothing to add and exits.
  bypass_actors {
    actor_id    = 5
    actor_type  = "RepositoryRole"
    bypass_mode = "always"
  }
  bypass_actors {
    actor_id    = 4640805
    actor_type  = "Integration"
    bypass_mode = "always"
  }
}

# ponytail: Actions permissions (allowed actions, workflow permissions) are
# not managed in Terraform. The GET /actions/permissions endpoint requires
# Administration scope, which the auto GITHUB_TOKEN used by the read-only plan
# and drift jobs does not have (403). These settings are left UI-managed,
# alongside default_workflow_permissions and can_approve_pull_request_reviews
# which the provider does not yet expose. Revisit when the project switches
# the plan job to an App-scoped token.

# Labels in use across issues/PRs. Declaring them keeps colour and description
# stable and prevents accidental removal.
resource "github_issue_label" "this" {
  for_each = {
    bug                    = { color = "d73a4a", description = "Something isn't working" }
    documentation          = { color = "0075ca", description = "Improvements or additions to documentation" }
    duplicate              = { color = "cfd3d7", description = "This issue or pull request already exists" }
    enhancement            = { color = "a2eeef", description = "New feature or request" }
    "good first issue"     = { color = "7057ff", description = "Good for newcomers" }
    "help wanted"          = { color = "008672", description = "Extra attention is needed" }
    invalid                = { color = "e4e669", description = "This doesn't seem right" }
    question               = { color = "d876e3", description = "Further information is requested" }
    wontfix                = { color = "ffffff", description = "This will not be worked on" }
    nightly                = { color = "d93f0b", description = "Nightly test failures" }
    "autorelease: pending" = { color = "ededed", description = "" }
    "autorelease: tagged"  = { color = "ededed", description = "" }
    dependencies           = { color = "0366d6", description = "Pull requests that update a dependency file" }
    "python:uv"            = { color = "2b67c6", description = "Pull requests that update python:uv code" }
    "user story"           = { color = "0e8a16", description = "User story for the Scrum board" }
    javascript             = { color = "168700", description = "Pull requests that update javascript code" }
  }
  repository  = github_repository.this.name
  name        = each.key
  color       = each.value.color
  description = each.value.description
}

# terraform-apply Environment: gates every `terraform apply` run behind a
# maintainer approval click and restricts applies to the main branch. This is
# the human-in-the-loop control ADR-0009 requires.
resource "github_repository_environment" "terraform_apply" {
  repository  = github_repository.this.name
  environment = "terraform-apply"
  # 60s cooling-off after approval before the apply step may start.
  wait_timer = 60
  reviewers {
    users = [data.github_user.maintainer.id]
  }
  deployment_branch_policy {
    custom_branch_policies = true
    protected_branches     = false
  }
}

# ponytail: the "main" branch deployment policy is bootstrapped in the GitHub
# UI and left unmanaged here. The github_repository_environment_deployment_policy
# resource needed a numeric policy ID (not the branch pattern) on import and its
# post-create read returned "Root object was present, but now absent" when the
# policy already existed upstream; provider v6.11 (PR #3162) fixes both. The
# provider pin is now past that, so re-add this resource and switch the workflow
# import to look up the numeric ID via gh api
# .../deployment-branch-policies when someone wants to version the policy too.
# resource "github_repository_environment_deployment_policy" "main_only" {
#   repository     = github_repository.this.name
#   environment    = github_repository_environment.terraform_apply.environment
#   branch_pattern = "main"
# }

# ponytail: the existing environments (codecov, github-pages, pypi,
# release-please) are owned by the workflows that created them and are left
# unmanaged here to avoid drift on the first plan. Import them into Terraform
# only when a maintainer wants to version them too.
