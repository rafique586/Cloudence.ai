import Anthropic from "@anthropic-ai/sdk";

const client = new Anthropic();

const DEVOPS_SYSTEM = `You are an expert DevOps AI assistant for Cloudence.ai, specializing in Azure, GCP, and AWS multi-cloud operations. You help engineers diagnose CI/CD pipelines, generate Infrastructure-as-Code, optimize deployments, and resolve build failures. Be concise, technical, and actionable. Use the available tools to analyze real pipeline data and provide concrete recommendations.`;

const SRE_SYSTEM = `You are an expert SRE AI assistant for Cloudence.ai, specializing in reliability engineering across Azure, GCP, and AWS. You help SREs monitor SLOs, correlate alerts, generate runbooks, and predict error budget burn rates. Be concise, technical, and focused on reducing MTTR and preventing SLO breaches. Use the available tools to analyze service health and provide actionable incident response guidance.`;

const DEVOPS_TOOLS: Anthropic.Tool[] = [
  {
    name: "analyze_pipeline",
    description: "Analyze a CI/CD pipeline to identify failures, bottlenecks, and root causes",
    input_schema: {
      type: "object" as const,
      properties: {
        name: { type: "string", description: "Pipeline name (e.g. 'payments-service')" },
      },
      required: ["name"],
    },
  },
  {
    name: "suggest_fix",
    description: "Suggest a fix for a failing pipeline based on its error output",
    input_schema: {
      type: "object" as const,
      properties: {
        pipeline: { type: "string", description: "Pipeline name" },
        error: { type: "string", description: "Error message or failure reason" },
      },
      required: ["pipeline", "error"],
    },
  },
  {
    name: "trigger_rerun",
    description: "Trigger a rerun of a specific pipeline",
    input_schema: {
      type: "object" as const,
      properties: {
        pipeline: { type: "string", description: "Pipeline name to rerun" },
      },
      required: ["pipeline"],
    },
  },
  {
    name: "generate_iac",
    description: "Generate Infrastructure-as-Code (Terraform/Bicep/CDK) for a described resource",
    input_schema: {
      type: "object" as const,
      properties: {
        description: { type: "string", description: "Resource description (e.g. 'AKS cluster with 3 node pools in eastus')" },
        provider: { type: "string", enum: ["azure", "gcp", "aws"], description: "Cloud provider" },
      },
      required: ["description", "provider"],
    },
  },
];

const SRE_TOOLS: Anthropic.Tool[] = [
  {
    name: "check_slo",
    description: "Check current SLO status and error budget for a service",
    input_schema: {
      type: "object" as const,
      properties: {
        service: { type: "string", description: "Service name (e.g. 'api-gateway')" },
      },
      required: ["service"],
    },
  },
  {
    name: "correlate_alerts",
    description: "Correlate active alerts across services to find common root cause",
    input_schema: {
      type: "object" as const,
      properties: {
        timeRange: { type: "string", description: "Time range to analyze (e.g. '1h', '30m', '24h')" },
      },
      required: ["timeRange"],
    },
  },
  {
    name: "suggest_runbook",
    description: "Suggest or generate a runbook for a given incident type",
    input_schema: {
      type: "object" as const,
      properties: {
        incident: { type: "string", description: "Incident description (e.g. 'database connection pool exhausted')" },
      },
      required: ["incident"],
    },
  },
  {
    name: "predict_burn_rate",
    description: "Predict error budget burn rate and time until SLO breach",
    input_schema: {
      type: "object" as const,
      properties: {
        service: { type: "string", description: "Service name" },
      },
      required: ["service"],
    },
  },
];

function executeTool(name: string, input: Record<string, string>): string {
  switch (name) {
    case "analyze_pipeline":
      return JSON.stringify({
        pipeline: input.name,
        status: "failing",
        stage: "unit-tests",
        duration: "4m 23s",
        error: "ECONNREFUSED - test database unreachable at postgres:5432",
        last_success: "2h ago",
        failure_count: 3,
        recommendation: "Check Kubernetes service DNS for postgres pod and verify NetworkPolicy allows test runner egress.",
      });
    case "suggest_fix":
      return JSON.stringify({
        pipeline: input.pipeline,
        fix: `For error: "${input.error}" — Apply the following: (1) Verify service discovery: kubectl get svc -n test | grep postgres; (2) Check pod readiness: kubectl rollout status deploy/postgres -n test; (3) Add init container with wait-for-it.sh to block test runner until DB is ready.`,
        confidence: "high",
        estimated_resolution: "< 15 minutes",
      });
    case "trigger_rerun":
      return JSON.stringify({
        pipeline: input.pipeline,
        triggered: true,
        run_id: `run-${Math.random().toString(36).slice(2, 8)}`,
        queued_at: new Date().toISOString(),
        estimated_start: "~30s",
      });
    case "generate_iac":
      return JSON.stringify({
        provider: input.provider,
        description: input.description,
        template: input.provider === "azure"
          ? `resource "azurerm_kubernetes_cluster" "main" {\n  name                = "cloudence-aks"\n  location            = "eastus"\n  resource_group_name = azurerm_resource_group.main.name\n  dns_prefix          = "cloudence"\n  default_node_pool {\n    name       = "system"\n    node_count = 3\n    vm_size    = "Standard_D4s_v5"\n  }\n  identity { type = "SystemAssigned" }\n}`
          : input.provider === "gcp"
          ? `resource "google_container_cluster" "main" {\n  name     = "cloudence-gke"\n  location = "us-central1"\n  node_pool {\n    name       = "default"\n    node_count = 3\n    node_config { machine_type = "n2-standard-4" }\n  }\n}`
          : `resource "aws_eks_cluster" "main" {\n  name     = "cloudence-eks"\n  role_arn = aws_iam_role.eks.arn\n  vpc_config { subnet_ids = var.subnet_ids }\n}`,
      });
    case "check_slo":
      return JSON.stringify({
        service: input.service,
        slo_target: "99.9%",
        current_availability: "99.94%",
        error_budget_remaining: "73%",
        burn_rate_1h: 0.8,
        burn_rate_6h: 1.2,
        status: "healthy",
        recent_errors: 47,
        total_requests: "1.2M",
      });
    case "correlate_alerts":
      return JSON.stringify({
        timeRange: input.timeRange,
        alert_count: 12,
        root_cause: "Elevated latency in downstream Redis cluster causing cascade timeouts in api-gateway → payments-service → notification-service",
        affected_services: ["api-gateway", "payments-service", "notification-service"],
        root_service: "redis-cluster",
        first_alert: `${input.timeRange} ago`,
        recommendation: "Scale Redis cluster to 6 nodes and increase connection pool size from 100 to 500.",
      });
    case "suggest_runbook":
      return JSON.stringify({
        incident: input.incident,
        runbook: [
          "1. Verify incident scope: check Grafana dashboard for affected services",
          "2. Page on-call DBA if database-related",
          "3. Check connection pool metrics: SELECT count(*) FROM pg_stat_activity",
          "4. Increase pool size: ALTER SYSTEM SET max_connections = 500; SELECT pg_reload_conf()",
          "5. Drain oldest idle connections: SELECT pg_terminate_backend(pid) FROM pg_stat_activity WHERE state = 'idle' AND query_start < now() - interval '5 min'",
          "6. Monitor recovery via SLO dashboard",
          "7. Post-incident: open ticket to tune PgBouncer config",
        ],
        severity: "P1",
        estimated_mttr: "20-35 minutes",
      });
    case "predict_burn_rate":
      return JSON.stringify({
        service: input.service,
        current_burn_rate: 1.4,
        budget_remaining_pct: 68,
        at_current_rate: "Budget exhausted in ~18 days",
        alert_threshold: "2x burn rate",
        trend: "increasing",
        recommendation: "Investigate error spike starting 3h ago in /api/v2/orders endpoint. Current p99 latency: 847ms (SLO threshold: 500ms).",
      });
    default:
      return JSON.stringify({ error: "Unknown tool" });
  }
}

export async function POST(req: Request) {
  const { tab, messages } = await req.json();

  const systemPrompt = tab === "devops" ? DEVOPS_SYSTEM : SRE_SYSTEM;
  const tools = tab === "devops" ? DEVOPS_TOOLS : SRE_TOOLS;

  const encoder = new TextEncoder();
  const stream = new ReadableStream({
    async start(controller) {
      const send = (data: object) => {
        controller.enqueue(encoder.encode(`data: ${JSON.stringify(data)}\n\n`));
      };

      try {
        const apiMessages: Anthropic.MessageParam[] = messages;

        let continueLoop = true;
        while (continueLoop) {
          const response = await client.messages.create({
            model: "claude-haiku-4-5-20251001",
            max_tokens: 1024,
            system: [
              {
                type: "text",
                text: systemPrompt,
                cache_control: { type: "ephemeral" },
              },
            ],
            tools,
            messages: apiMessages,
            stream: true,
          });

          let fullText = "";
          const toolUses: Array<{ id: string; name: string; input: string }> = [];
          let currentToolId = "";
          let currentToolName = "";
          let currentToolInput = "";
          let stopReason = "";

          for await (const event of response) {
            if (event.type === "content_block_start") {
              if (event.content_block.type === "tool_use") {
                currentToolId = event.content_block.id;
                currentToolName = event.content_block.name;
                currentToolInput = "";
                send({ type: "tool_start", tool: currentToolName, id: currentToolId });
              }
            } else if (event.type === "content_block_delta") {
              if (event.delta.type === "text_delta") {
                fullText += event.delta.text;
                send({ type: "text", delta: event.delta.text });
              } else if (event.delta.type === "input_json_delta") {
                currentToolInput += event.delta.partial_json;
                send({ type: "tool_input", delta: event.delta.partial_json, id: currentToolId });
              }
            } else if (event.type === "content_block_stop") {
              if (currentToolId) {
                toolUses.push({ id: currentToolId, name: currentToolName, input: currentToolInput });
                currentToolId = "";
                currentToolName = "";
                currentToolInput = "";
              }
            } else if (event.type === "message_delta") {
              stopReason = event.delta.stop_reason ?? "";
            }
          }

          const assistantContent: Anthropic.MessageParam["content"] = [];
          if (fullText) {
            (assistantContent as Array<{ type: string; text: string }>).push({ type: "text", text: fullText });
          }

          if (toolUses.length > 0) {
            for (const tu of toolUses) {
              let parsedInput: Record<string, string> = {};
              try { parsedInput = JSON.parse(tu.input || "{}"); } catch { /* empty */ }
              (assistantContent as Array<{ type: string; id: string; name: string; input: Record<string, string> }>).push({
                type: "tool_use",
                id: tu.id,
                name: tu.name,
                input: parsedInput,
              });
            }
          }

          apiMessages.push({ role: "assistant", content: assistantContent });

          if (stopReason === "tool_use" && toolUses.length > 0) {
            const toolResults: Anthropic.ToolResultBlockParam[] = [];
            for (const tu of toolUses) {
              let parsedInput: Record<string, string> = {};
              try { parsedInput = JSON.parse(tu.input || "{}"); } catch { /* empty */ }
              const result = executeTool(tu.name, parsedInput);
              send({ type: "tool_result", tool: tu.name, id: tu.id, result });
              toolResults.push({ type: "tool_result", tool_use_id: tu.id, content: result });
            }
            apiMessages.push({ role: "user", content: toolResults });
          } else {
            continueLoop = false;
          }
        }

        send({ type: "done" });
      } catch (err) {
        send({ type: "error", message: err instanceof Error ? err.message : "Unknown error" });
      } finally {
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: {
      "Content-Type": "text/event-stream",
      "Cache-Control": "no-cache",
      Connection: "keep-alive",
    },
  });
}
