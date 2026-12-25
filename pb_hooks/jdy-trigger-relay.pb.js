/// <reference path="../pb_data/types.d.ts" />

routerAdd("POST", "/api/v1/automation/tenant/{path...}", (e) => {
    const targetUrl = "https://api.jiandaoyun.com/api/v1/automation/tenant/" + e.request.pathValue("path");
    const res = $http.send({
        url: targetUrl,
        method: "POST",
        body: toString(e.request.body),
        headers: { "Content-Type": e.request.header.get("Content-Type") },
        timeout: 30
    });
    return e.string(res.statusCode, toString(res.body));
}, $apis.bodyLimit(2 * 1024 * 1024));