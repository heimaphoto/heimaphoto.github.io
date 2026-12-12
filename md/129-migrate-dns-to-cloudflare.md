---
title: 本站域名解析迁移至 Cloudflare
date: 2026-12-12
category: 建站记录
summary: 将 HEIMA PHOTO 的域名 DNS 迁移至 Cloudflare 后，我对比测试了开启与关闭代理时的访问表现。结果发现，Cloudflare 并没有明显改善国内访问速度，当前保留 DNS 托管，暂不启用代理。
summary_en: I moved HEIMA PHOTO's DNS hosting to Cloudflare and compared site performance with its proxy enabled and disabled. The tests showed no clear speed improvement for visitors in mainland China, so I have kept Cloudflare as the DNS provider without enabling its proxy.
category_slug: site
lead: 这次迁移原本是为了改善国内访问 GitHub Pages 的速度和图片加载体验。实际测试却发现，开启 Cloudflare 代理后，访问反而变慢了。
lead_en: The move was originally intended to improve access to GitHub Pages from mainland China, especially page and image loading. In my tests, however, enabling Cloudflare's proxy made the site slower rather than faster.
thumbnail: ../images/article/129-migrate-dns-to-cloudflare-2.png
---

## 本站域名解析迁移至 Cloudflare

本站已将域名的 DNS 托管服务从 DNSPod 迁移至 Cloudflare。迁移后，域名的权威 DNS 服务器由 Cloudflare 提供，原有指向 GitHub Pages 的 DNS 记录则保持不变。

这次迁移并没有带来国内访问速度上的明显提升。不过，Cloudflare 拥有覆盖全球的网络基础设施，也提供 DNS 管理、反向代理、缓存和安全防护等服务。考虑到 HEIMA PHOTO 面向全球访问者，迁移 DNS 托管仍然有一定价值。

最初，我希望借助 Cloudflare 的全球网络，改善国内访问 GitHub Pages 时页面加载缓慢、图片加载不稳定等问题。此前，千问给出的建议是启用 Cloudflare 代理，以改善这类访问体验。但实际效果是否理想，还需要通过自己的网络环境进行测试。

:::english

## Moving HEIMA PHOTO's DNS to Cloudflare

I have moved HEIMA PHOTO's DNS hosting from DNSPod to Cloudflare. After the migration, Cloudflare became the authoritative DNS provider for the domain, while the existing DNS records pointing to GitHub Pages remained unchanged.

The migration did not produce a noticeable improvement in access speed for visitors in mainland China. Nevertheless, Cloudflare has a global network infrastructure and offers services including DNS management, reverse proxying, caching, and security protection. Since HEIMA PHOTO is intended for visitors around the world, moving DNS hosting to Cloudflare still has its advantages.

My original goal was to use Cloudflare's global network to improve slow page loads and unreliable image loading when accessing GitHub Pages from mainland China. Qwen had previously suggested enabling Cloudflare's proxy to improve this experience. Whether that would work well in practice, however, needed to be tested on my own network.

:::

{{ image: ../images/article/129-migrate-dns-to-cloudflare-1.png }}

## 实际测试：开启代理后反而更慢

迁移完成后，我分别测试了开启和关闭 Cloudflare 代理时的网站访问表现。结果是：在我的测试环境中，国内访问速度并没有明显改善；尤其是开启“小黄云”代理（Proxied）后，页面加载反而更慢。

进一步检查连接情况时，我发现开启代理后，Cloudflare 为这次访问分配的接入数据中心并不是地理位置上最近的节点，而是美国的节点。关闭代理后，浏览器则直接连接 GitHub Pages；当时的网络路由测试显示，连接落在新加坡方向。结合实际打开网页和加载图片的体验，关闭 Cloudflare 代理反而更快。

这里需要说明：Cloudflare 使用 Anycast 网络，用户实际接入哪个数据中心，并不单纯由地理距离决定。运营商的网络路由、互联情况和当时的网络状态都会产生影响。因此，这次观察到的节点和速度，只代表我在特定时间、网络环境下的测试结果，并不能推断所有国内用户都会得到相同结果。

所以，目前我的配置是：**域名 DNS 由 Cloudflare 托管，但网站记录保持 DNS only（灰色云朵），不经过 Cloudflare 的 HTTP/HTTPS 代理。** 也就是说，这次迁移改变的是 DNS 服务商，并没有让网站访问流量经过 Cloudflare CDN。

:::english

## Performance Test: Enabling the Proxy Made the Site Slower

After the migration, I tested the site with Cloudflare's proxy both enabled and disabled. The results showed no clear improvement in access speed from mainland China. In particular, enabling the Cloudflare proxy (Proxied, represented by the orange cloud icon) actually made page loading slower in my test environment.

After checking the connection, I found that Cloudflare had routed the proxied request to a data center in the United States rather than one geographically closer to me. With the proxy disabled, the browser connected directly to GitHub Pages. At the time, my network-route test indicated a connection in the direction of Singapore. Based on the actual page and image loading experience, disabling Cloudflare's proxy was faster.

There is an important caveat: Cloudflare uses an Anycast network, and the data center that handles a request is not determined by geographical distance alone. An ISP's routing and peering arrangements, as well as current network conditions, can all affect the route. The data center and performance observed here therefore reflect only my tests at a particular time and on a particular network; they should not be taken as representative of every visitor in mainland China.

For now, my configuration is as follows: **Cloudflare hosts the domain's DNS records, but the website record remains DNS only (the gray cloud), so HTTP/HTTPS traffic does not pass through Cloudflare's proxy.** In other words, this migration changed the DNS provider; it did not put the website's traffic behind Cloudflare's CDN.

:::

{{ image: ../images/article/129-migrate-dns-to-cloudflare-2.png }}
{{ image: ../images/article/129-migrate-dns-to-cloudflare-3.png }}

## 后续观察

这次测试只是当前网络环境下的一次实际比较，并不意味着 Cloudflare 代理在所有地区或所有网络中都会更慢。Cloudflare 的网络路由和节点调度也可能随网络状况而变化。

我会继续关注网站在不同网络环境下的访问表现，再决定是否启用代理或调整相关配置。对 HEIMA PHOTO 来说，配置是否先进并不是最重要的，稳定、实际有效的访问体验才是最终目标。

:::english

## What Comes Next

This test is only a comparison under my current network conditions. It does not mean that Cloudflare's proxy will be slower in every region or on every network. Cloudflare's routing and data-center selection may also change as network conditions evolve.

I will continue to monitor the site's performance across different networks before deciding whether to enable the proxy or adjust the configuration. For HEIMA PHOTO, having the most advanced setup is not the goal. What matters most is a stable and genuinely better experience for visitors.

:::

## 技术参考

- [Cloudflare：Proxy status（代理状态说明）](https://developers.cloudflare.com/dns/proxy-status/)
- [Cloudflare：流量未接入地理位置最近的数据中心](https://developers.cloudflare.com/support/troubleshooting/general-troubleshooting/geographic-traffic-routing/)
- [GitHub：为 GitHub Pages 配置自定义域名](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site)
