(function () {
  // Получаем параметры UTM
  function getParam(name) {
    var search = document.location.search || window.location.search || "";
    if (!search && document.location.href.indexOf("?") > -1) {
      search = "?" + document.location.href.split("?")[1];
    }
    var params = new URLSearchParams(search);
    return params.get(name);
  }

  var campaign = getParam("utm_campaign");
  var content = getParam("utm_content");

  // Карта УТП
  var utpMap = {
    "avtopodbor_belarus|avtopodbor": [
      "Проверим авто по 54+ пунктам: кузов, ЛКП, ДВС и пробег<br>Сделаем юрпроверку VIN и баз<br>Торг с продавцом окупит стоимость услуги",
      "Защита от перекупов и скрученного пробега<br>Проверка кузова, ДВС, КПП и юридическая чистота<br>Официальный договор и никаких скрытых платежей"
    ],
    "avtopodbor_minsk_belarus|avtopodbor_minsk": [
      "Подбор автомобилей под ваш бюджет и задачи<br>Комплексная диагностика + фото/видео отчёт<br>Сопровождение сделки и гарантия на ДВС/КПП",
      "10 лет опыта в подборе автомобилей<br>Работаем официально по договору<br>Снизим цену у продавца за каждый дефект"
    ],
    "поиск_автоподбор_минск|автоподбор": [
      "10 лет опыта в подборе автомобилей<br>Работаем официально по договору<br>Снизим цену у продавца за каждый дефект",
      "Защита от перекупов и скрученного пробега<br>Проверка кузова, ДВС, КПП и юридическая чистота<br>Официальный договор и честная смета"
    ],
    "поиск_автоподбор_минск|автоподбор_минск": [
      "Выездная диагностика по Минску и всей Беларуси<br>Фото/видео отчёт и рекомендации эксперта<br>Снизим цену у продавца на реальных дефектах",
      "Проверим авто по 54+ пунктам: кузов, ЛКП, ДВС и пробег<br>Сделаем юрпроверку VIN и баз<br>Торг с продавцом окупит стоимость услуги"
    ]
  };

  if (campaign && content) {
    var key = campaign + "|" + content;
    if (utpMap[key]) {
      var variants = utpMap[key];
      var dow = (new Date()).getDay(); // день недели (0–6)
      var chosen = variants[dow % variants.length];

      var tries = 0;
      var iv = setInterval(function () {
        var el = document.querySelector(".banner-info-bg h5");
        if (el) {
          clearInterval(iv);
          el.innerHTML = chosen;
          console.log("✅ УТП заменено на:", chosen);

          // Лог в dataLayer для аналитики
          window.dataLayer = window.dataLayer || [];
          window.dataLayer.push({
            event: "utpShown",
            utpCampaign: campaign,
            utpContent: content,
            utpVariant: chosen,
            utpDay: dow
          });
        }
        if (++tries > 50) clearInterval(iv);
      }, 200);
    } else {
      console.log("❌ Нет совпадения ключа в utpMap:", key);
    }
  } else {
    console.log("❌ UTM не найдены в URL");
  }
})();
