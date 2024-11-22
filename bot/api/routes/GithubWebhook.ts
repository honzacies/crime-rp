import {Express, ExpressServer} from "../classes/Server";
import Config from "../../json/Config.json"
import axios from "axios";
import crypto from "node:crypto"
import {Discord} from "../../Index";

interface AveragePayloadGithub {
    ref: string;
    before: string;
    after: string;
    repository: {
        id: number;
        node_id: string;
        name: string;
        full_name: string;
        private: boolean;
        owner: {
            name: string;
            email: string;
            login: string;
            id: number;
            node_id: string;
            avatar_url: string;
            gravatar_id: string;
            url: string;
            html_url: string;
            followers_url: string;
            following_url: string;
            gists_url: string;
            starred_url: string;
            subscriptions_url: string;
            organizations_url: string;
            repos_url: string;
            events_url: string;
            received_events_url: string;
            type: string;
            user_view_type: string;
            site_admin: boolean;
        };
        html_url: string;
        description: string;
        fork: boolean;
        url: string;
        forks_url: string;
        keys_url: string;
        collaborators_url: string;
        teams_url: string;
        hooks_url: string;
        issue_events_url: string;
        events_url: string;
        assignees_url: string;
        branches_url: string;
        tags_url: string;
        blobs_url: string;
        git_tags_url: string;
        git_refs_url: string;
        trees_url: string;
        statuses_url: string;
        languages_url: string;
        stargazers_url: string;
        contributors_url: string;
        subscribers_url: string;
        subscription_url: string;
        commits_url: string;
        git_commits_url: string;
        comments_url: string;
        issue_comment_url: string;
        contents_url: string;
        compare_url: string;
        merges_url: string;
        archive_url: string;
        downloads_url: string;
        issues_url: string;
        pulls_url: string;
        milestones_url: string;
        notifications_url: string;
        labels_url: string;
        releases_url: string;
        deployments_url: string;
        created_at: number;
        updated_at: string;
        pushed_at: number;
        git_url: string;
        ssh_url: string;
        clone_url: string;
        svn_url: string;
        homepage: string;
        size: number;
        stargazers_count: number;
        watchers_count: number;
        language: string;
        has_issues: boolean;
        has_projects: boolean;
        has_downloads: boolean;
        has_wiki: boolean;
        has_pages: boolean;
        has_discussions: boolean;
        forks_count: number;
        mirror_url: string | null;
        archived: boolean;
        disabled: boolean;
        open_issues_count: number;
        license: string | null;
        allow_forking: boolean;
        is_template: boolean;
        web_commit_signoff_required: boolean;
        topics: string[];
        visibility: string;
        forks: number;
        open_issues: number;
        watchers: number;
        default_branch: string;
        stargazers: number;
        master_branch: string;
    };
    pusher: {
        name: string;
        email: string;
    };
    sender: {
        login: string;
        id: number;
        node_id: string;
        avatar_url: string;
        gravatar_id: string;
        url: string;
        html_url: string;
        followers_url: string;
        following_url: string;
        gists_url: string;
        starred_url: string;
        subscriptions_url: string;
        organizations_url: string;
        repos_url: string;
        events_url: string;
        received_events_url: string;
        type: string;
        user_view_type: string;
        site_admin: boolean;
    };
    created: boolean;
    deleted: boolean;
    forced: boolean;
    base_ref: string | null;
    compare: string;
    commits: {
        id: string;
        tree_id: string;
        distinct: boolean;
        message: string;
        timestamp: string;
        url: string;
        author: {
            name: string;
            email: string;
            username: string;
        };
        committer: {
            name: string;
            email: string;
            username: string;
        };
        added: string[];
        removed: string[];
        modified: string[];
    }[];
    head_commit: {
        id: string;
        tree_id: string;
        distinct: boolean;
        message: string;
        timestamp: string;
        url: string;
        author: {
            name: string;
            email: string;
            username: string;
        };
        committer: {
            name: string;
            email: string;
            username: string;
        };
        added: string[];
        removed: string[];
        modified: string[];
    };
}

const GithubWebhook = async () => {
    ExpressServer.post("/GithubWebhook", (Request: Express.Request, Response: Express.Response) => {
        const Headers = Request.headers;

        if (Headers["x-github-delivery"] &&
            Headers["x-github-event"] &&
            Headers["x-github-hook-id"] &&
            Headers["x-github-hook-installation-target-id"] &&
            Headers["x-github-hook-installation-target-type"] &&
            Headers["x-hub-signature-256"] && Request.body) {
            const Delivery = Headers["x-github-delivery"] as string
            const Event = Headers["x-github-event"] as string
            const HookId = Headers["x-github-hook-id"] as string
            const HookInstallationTargetId = Headers["x-github-hook-installation-target-id"] as string
            const HookInstallationTargetType = Headers["x-github-hook-installation-target-type"] as string
            const Payload = Request.body as AveragePayloadGithub

            const Signature = Headers["x-hub-signature-256"] as string

            if (!VerifyHMACSignature(JSON.stringify(Payload), Signature)) {
                Response.status(400).end()
                return
            }

            if (Delivery.trim().length > 0
                && Event.trim().length > 0
                && HookId.trim().length > 0
                && HookInstallationTargetId.trim().length > 0
                && HookInstallationTargetType.trim().length > 0) {

                axios.post(Config.ClientInfo.GithubWebhook.DiscordWebhookUrl, {
                    "embeds": [
                        {
                            "author": {
                                "name": `${Payload.head_commit.author.name} [@${Payload.head_commit.author.username}]`,
                                "icon_url": `${Payload.sender.avatar_url}`,
                            },
                            "description": [
                                `[\`${Payload.after.substring(0, 6)}\` - [${Payload.repository.full_name}:${Payload.repository.master_branch}] | 1 nový commit](${Payload.head_commit.url}) `,
                                `\u200b`,
                                `**Popis:**`,
                                `\`\`\``,
                                Payload.head_commit.message,
                                `\`\`\``
                            ].join("\n"),
                            "color": 7506394,
                            "timestamp": Payload.head_commit.timestamp
                        }
                    ]
                }, {}).then((DiscordResponse) => {
                    Response.status(DiscordResponse.status).send(DiscordResponse.data)
                }).catch(e => {
                    if (e) {
                        return Response.send(500).send({ error: "invalid headers" })
                    }
                })
            } else {
                Response.status(400).send({ error: "invalid headers" })
            }
        } else {
            Response.status(400).send({ error: "invalid headers" })
        }
    })
}

function VerifyHMACSignature(Payload: string, Signature: string) {
    const HMAC = crypto.createHmac("sha256", Config.ClientInfo.GithubWebhook.Secret)
    const Digest = `sha256=${HMAC.update(Payload).digest("hex")}`
    return crypto.timingSafeEqual(Buffer.from(Signature), Buffer.from(Digest))
}

export default GithubWebhook