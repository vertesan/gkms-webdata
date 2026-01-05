import { getGXJsonString, getMaster, getGXGzip } from "~/kv"
import { getXMaster } from "~/api/master"

export enum ApiTypes {
  master = "master",
  csprt = "csprt",
  cidol = "cidol",
  pcard = "pcard",
  memory = "memory",
}
export const path2ApiType: { [key: string]: ApiTypes | undefined } = {
  "/api/master": ApiTypes.master,
  "/api/csprt": ApiTypes.csprt,
  "/api/cidol": ApiTypes.cidol,
  "/api/pcard": ApiTypes.pcard,
  "/api/memory": ApiTypes.memory,
}

export async function constructResponse(apiType: ApiTypes, env: Env): Promise<Response> {
  const headers = {
    "Content-Type": "application/json;charset=UTF-8",
  }
  switch (apiType) {
    case ApiTypes.master:
      const master = await getGXGzip(env, "GXMaster")
      if (master) {
        return new Response(master, {
          encodeBody: "manual",
          headers: {
            ...headers,
            "Cache-Control": "public, max-age=150, s-maxage=600",
            "Content-Encoding": "gzip",
          }
        })
      }
      break
    case ApiTypes.csprt:
      const csprtBuffer = await getGXGzip(env, "GXSupportCard")
      if (csprtBuffer) {
        return new Response(csprtBuffer, {
          encodeBody: "manual",
          headers: {
            ...headers,
            "Cache-Control": "public, max-age=150, s-maxage=600",
            "Content-Encoding": "gzip",
          }
        })
      }
      break
    case ApiTypes.cidol:
      const cidolBuffer = await getGXGzip(env, "GXIdolCard")
      if (cidolBuffer) {
        return new Response(cidolBuffer, {
          encodeBody: "manual",
          headers: {
            ...headers,
            "Cache-Control": "public, max-age=150, s-maxage=600",
            "Content-Encoding": "gzip",
          }
        })
      }
      break
    case ApiTypes.pcard:
      const pcard = await getGXGzip(env, "GXProduceCard")
      if (pcard) {
        return new Response(pcard, {
          encodeBody: "manual",
          headers: {
            ...headers,
            "Cache-Control": "public, max-age=150, s-maxage=600",
            "Content-Encoding": "gzip",
          }
        })
      }
      break
    case ApiTypes.memory:
      const memoryInspector = await getGXGzip(env, "GXMemory")
      if (memoryInspector) {
        return new Response(memoryInspector, {
          encodeBody: "manual",
          headers: {
            ...headers,
            "Cache-Control": "public, max-age=150, s-maxage=600",
            "Content-Encoding": "gzip",
          }
        })
      }
      break
  }
  return new Response(null, { status: 500, statusText: "Internal Error" })
}
