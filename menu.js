// 全ページ共通のメニュー。項目を追加する場合は、PAGES に追記する
{
  const root = new URL(".", document.currentScript.src);
  const PAGES = [
    { label: "ホーム", path: "" },
    { label: "プルムーンについて", path: "#about" },
    { label: "月夜のおくりもの", path: "#works" },
    {
      label: "こころだより",
      path: "kokorodayori/",
      children: [
        { label: "利用規約", path: "kokorodayori/legal/terms.html" },
        { label: "プライバシーポリシー", path: "kokorodayori/legal/privacy.html" },
        { label: "アカウントの削除", path: "kokorodayori/legal/delete.html" },
      ],
    },
    { label: "お問い合わせ", path: "#contact" },
    { label: "X（@puru_moon）", path: "https://x.com/puru_moon" },
  ];

  const element = (tag, properties, ...children) => {
    const created = Object.assign(document.createElement(tag), properties);
    created.append(...children);
    return created;
  };

  const list = pages => element("ul", {}, ...pages.map(page => {
    const url = new URL(page.path, root);
    const link = element("a", { href: url, textContent: page.label });
    if (!url.hash && url.pathname === location.pathname) link.setAttribute("aria-current", "page");
    return element("li", {}, link, ...(page.children ? [list(page.children)] : []));
  }));

  const closeButton = element("button", { className: "menu-close", type: "button", ariaLabel: "メニューを閉じる", textContent: "×" });
  const menu = element("dialog", { className: "menu", ariaLabel: "メニュー" }, closeButton, element("nav", {}, list(PAGES)));
  const openButton = element(
    "button",
    { className: "menu-open", type: "button", ariaLabel: "メニューを開く" },
    element("i", {}), element("i", {}), element("i", {}),
  );

  openButton.addEventListener("click", () => menu.showModal());
  closeButton.addEventListener("click", () => menu.close());
  menu.addEventListener("click", event => {
    // 項目と、メニューの外側（背景）を押した場合に閉じる
    const { left } = menu.getBoundingClientRect();
    if (event.target.closest("a") || (event.target === menu && event.clientX < left)) menu.close();
  });

  document.head.append(element("link", { rel: "stylesheet", href: new URL("menu.css", root) }));
  document.body.append(openButton, menu);
}
