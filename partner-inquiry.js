/* くらしのナビ：事業者掲載相談フォーム
 * 入力内容は保存・解析サービスへ送信せず、利用者のメールアプリで下書きを作成します。
 */
(function () {
  "use strict";
  var form = document.getElementById("partnerInquiryForm");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    var values = new FormData(form);
    var fields = [
      ["会社名・屋号", values.get("company")],
      ["ご担当者名", values.get("contact")],
      ["公式サイトURL", values.get("website")],
      ["電話番号", values.get("phone")],
      ["希望分野", values.get("category")],
      ["希望する相談内容", values.get("plan")],
      ["対応地域", values.get("areas")],
      ["許可・登録・資格等", values.get("credentials")],
      ["補足事項", values.get("message")]
    ];
    var body = fields.map(function (item) {
      return item[0] + "： " + (String(item[1] || "").trim() || "未記入");
    }).join("\n");
    if (typeof window.gtag === "function") {
      window.gtag("event", "business_inquiry_form_open_mail", {
        form_name: "partner_listing",
        source_page: window.location.pathname
      });
    }
    var mailto = "mailto:kurashinonabi@gmail.com?subject=" +
      encodeURIComponent("くらしのナビ 掲載相談") + "&body=" + encodeURIComponent(body);
    var status = document.getElementById("partnerFormStatus");
    if (status) status.textContent = "メールアプリを開きます。本文を確認し、ご自身で送信してください。";
    window.location.href = mailto;
  });
})();
