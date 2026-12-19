import { getAuth, isPlayerAuthConfigured } from "@/lib/auth/server"

export const runtime = "nodejs"
export const dynamic = "force-dynamic"

type RouteContext = { params: Promise<{ path: string[] }> }

/**
 * Provider HTTP handler.
 *
 * The handler is resolved lazily per request because the SDK validates
 * configuration eagerly when `auth.handler()` is called. Building handlers at
 * module load would break the unconfigured build.
 */

function providerHandler(method: "GET" | "POST" | "PUT" | "DELETE" | "PATCH") {
  return async (request: Request, context: RouteContext) => {
    if (!isPlayerAuthConfigured()) {
      const { path } = await context.params
      if (method === "GET" && path.join("/") === "get-session") {
        return Response.json(null)
      }
      return Response.json({ code: "AUTH_UNAVAILABLE" }, { status: 503 })
    }
    return getAuth().handler()[method](request, context)
  }
}

export const GET = providerHandler("GET")
export const POST = providerHandler("POST")
export const PUT = providerHandler("PUT")
export const DELETE = providerHandler("DELETE")
export const PATCH = providerHandler("PATCH")
