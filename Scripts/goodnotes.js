/*
GoodNotes 6 解锁脚本基准
请确保已配置 MITM 证书并开启 HTTPS 解密
*/
let obj = JSON.parse($response.body);

// 强制注入订阅/内购状态
if (obj && obj.subscriber) {
    obj.subscriber.subscriptions = {
        "goodnotes_premium_yearly": {
            "is_sandbox": false,
            "ownership_type": "PURCHASED",
            "billing_issues_detected_at": null,
            "period_type": "normal",
            "expires_date": "2099-12-31T23:59:59Z",
            "grace_period_expires_date": null,
            "unsubscribe_detected_at": null,
            "original_purchase_date": "2023-01-01T00:00:00Z",
            "purchase_date": "2023-01-01T00:00:00Z",
            "product_identifier": "goodnotes_premium_yearly",
            "store": "app_store"
        }
    };
    obj.subscriber.entitlements = {
        "goodnotes_premium_yearly": {
            "expires_date": "2099-12-31T23:59:59Z",
            "purchase_date": "2023-01-01T00:00:00Z",
            "product_identifier": "goodnotes_premium_yearly",
            "is_sandbox": false
        }
    };
}

$done({body: JSON.stringify(obj)});
