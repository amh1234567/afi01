import { NextRequest, NextResponse } from "next/server";
import * as cheerio from "cheerio";
import type { AnyNode } from "domhandler";
import { supabase } from "@/lib/supabase";

const AFFILIATE_DOMAINS = ["amazon.co.jp", "a8.net", "rakuten.co.jp", "moshimo.com"];

export async function POST(req: NextRequest) {
  const { url } = await req.json();

  try {
    const res = await fetch(url);
    const html = await res.text();
    const $ = cheerio.load(html);

    const links: string[] = [];
    $("a").each((_index: number, element: AnyNode) => {
      const href = $(element).attr("href");
      if (href) links.push(href);
    });

    const isAffiliate = links.some((link) =>
      AFFILIATE_DOMAINS.some((domain) => link.includes(domain))
    );

    // ⭐ Supabase への保存処理（ここに挿入）
    await supabase.from("results").insert({
      url,
      is_affiliate: isAffiliate,
      extracted_link: JSON.stringify(links),
    });

    return NextResponse.json({ isAffiliate, links });
  } catch (err) {
    console.error(err);
    return NextResponse.json({
      error: "取得に失敗しました",
      isAffiliate: false,
      links: [],
    });
  }
}
