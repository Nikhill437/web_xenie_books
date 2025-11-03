'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "c8473f705358aeabe7a09503a5f1626d",
"assets/AssetManifest.bin.json": "7824b1fe455f0f093001f0d25f0988b6",
"assets/AssetManifest.json": "e541565c29bb8a7d058b7f33527f16ab",
"assets/assets/advertise/7928151.jpg": "29d2807d1380064be97715c33c29659e",
"assets/assets/advertise/advertise.png": "96d00eac576c7bd36f45820eeebb75a6",
"assets/assets/advertise/Frame%252016.png": "82bc7d9934603c8c1b11faf7b6334d4f",
"assets/assets/advertise/Frame16.svg": "c9d27688d361db1c38dccf458b9e4d22",
"assets/assets/gif/masscot.gif": "8d77081726ed1280d9a6844e66d0b273",
"assets/assets/gif/Successful%2520pop%2520up.gif": "bf0fe5400067b91652e7907c3fc57b55",
"assets/assets/home_icons/bills.svg": "521201ab9e73586a6fac5a526bd4e936",
"assets/assets/home_icons/customer.svg": "d00ffe4af15c39a89df89a47f35882a8",
"assets/assets/home_icons/delivery.svg": "8710e0d660f4c051626328f4eb58c9e2",
"assets/assets/home_icons/Group%2520427319725.png": "078945c32376a42b3fa28a80870cb373",
"assets/assets/home_icons/invoice.svg": "fdc856ec8a790398196ae44027d63172",
"assets/assets/home_icons/purchase.svg": "7b51e2435700f46688aeb1cbb4930b37",
"assets/assets/home_icons/quotation.svg": "b3864e09b03e113aba4d4b435ad48fcc",
"assets/assets/home_icons/report.svg": "3a78de059212c0512c05533706c5ac2a",
"assets/assets/home_icons/settlements.svg": "f94aeeeade28d4ef4b138c74a1bae7ca",
"assets/assets/home_icons/stock.svg": "ec847dbc1967129c6fcb9383a54fe79a",
"assets/assets/icons/bills.svg": "a46b07168ae0451e6309e14d19decfe9",
"assets/assets/icons/cart.svg": "d3b653884f03336a1547bb729de2aaac",
"assets/assets/icons/clipboard.svg": "a13c28d72cdb79ae5ca9f804948de7e8",
"assets/assets/icons/Crown.svg": "f65ea5d01c07e1a4a6f6916799eb24d5",
"assets/assets/icons/customer.svg": "617576030bef11b1b66d3c496368389d",
"assets/assets/icons/handshake.svg": "421610b67074f4a99cf422c13240bb04",
"assets/assets/icons/help.svg": "fa94b55d83a83e523b2784703e5b7acc",
"assets/assets/icons/inovice.png": "fb29ebda0371557373dfede14aef48bc",
"assets/assets/icons/insight.svg": "f93d29c0c4009fa72711f0fe4dba6052",
"assets/assets/icons/intransit.svg": "ef0353c0a4d60336454b5b743444837d",
"assets/assets/icons/mail.svg": "5d94cce7528152c588252d0bdc710a54",
"assets/assets/icons/phone_call.svg": "97ae2aa17dffb521015ff6c6309ed6cb",
"assets/assets/icons/rectangle.png": "628c7241951ad7ddb550664bdaf77623",
"assets/assets/icons/share.svg": "b2814d82412c2b23fe9676a343d21e46",
"assets/assets/icons/stars.svg": "bc88fc36a5e0b267445540a009d7bd1c",
"assets/assets/icons/stock.png": "7aa2495b6fcdc1a6560720b17f1bb9a8",
"assets/assets/icons/whatsapp.svg": "930f442aedcd173c5358e7e52fadefea",
"assets/assets/images/xenie_ai.png": "aceca87379c549e202104141a16192e5",
"assets/assets/invoice/logo.png": "8c600b22f9a3da17e9c4c1b319e95baa",
"assets/assets/invoice/onboarding.zip": "6597b1e3338b35d04de2908638dd0c09",
"assets/assets/invoice/qrcode.png": "476ffc7eb76d52b0b9937acd82b2694b",
"assets/assets/invoice/signature.png": "5395f411ce8a3a7474276f84ca26fb12",
"assets/assets/logo/app_icon.png": "158b8dfd31bfdcd9b93b9bba8a5a6be7",
"assets/assets/logo/Frame%2520758533518.svg": "6092a1e00f059a5e192bac171e200591",
"assets/assets/logo/Group%25201321314528.png": "c97d45b9d75e04f618649c029a906717",
"assets/assets/logo/logo.png": "2a48d8c7711330b260599e767307e520",
"assets/assets/logo/logo2.png": "6f7bf3a0e835db3c5ffc225c0357ecc7",
"assets/assets/logo/Main%2520Logo_On%2520White%25201%2520(1).png": "eadb551ecffcea717a5fac53febe2586",
"assets/assets/logo/Main%2520Logo_On%2520White%25201.png": "33718de95efe13e8d8a3eb52c7dc01bc",
"assets/assets/logo/newlogo.png": "8c01380435e8c50e97d50c1ca4e6bf43",
"assets/assets/logo/xenie-books-logo.png": "bf99399e6e800a90d05a91a4b4dd78be",
"assets/assets/new%2520svg/Bills.svg": "ad8f6306bf89ad65e6298e3abc525e27",
"assets/assets/new%2520svg/Credit%2520Note.svg": "b7d0ae0adf3fc7d4f42fdfd9aa5bee0a",
"assets/assets/new%2520svg/Delivery%2520Challan.svg": "def2f0e6aad3dd7fe90e7508c81bbfd3",
"assets/assets/new%2520svg/Document%2520search.svg": "c13f4c6e20080020914cd7511830e6cd",
"assets/assets/new%2520svg/Invoice.svg": "43d8fd7989bb5b01e10ab0ec4fced773",
"assets/assets/new%2520svg/Purchase.svg": "fea1f27a9470d0057956fd3b7ae6a32e",
"assets/assets/new%2520svg/Quotation.svg": "1a342597fda18377a02f705c9da9817b",
"assets/assets/new%2520svg/Sales%2520Return.svg": "7851924a5cde9f667191e764ab78a0fc",
"assets/assets/new%2520svg/Settings.svg": "88463454c3c4c2eaa0341671ae75d173",
"assets/assets/new%2520svg/Settlements.svg": "9b5eb8f3d4ae3d3bff3bd55bb1bb34f5",
"assets/assets/new%2520svg/User.svg": "3bfb2a09c82595e31556d9d400e2ef6c",
"assets/assets/onboarding/Group%25201321314563.png": "56b8c1e495bca6fda6a7111197fdbe44",
"assets/assets/onboarding/Group%25201321314565.png": "bb11a1c2da400b2ed2780320d696dd0b",
"assets/assets/onboarding/Group%25201321314568.png": "016a751c1a88bdd72dbbbbf24ff946ae",
"assets/assets/onboarding/onboarding.png": "eb49f7c25c57eaf9220771c23a73c821",
"assets/assets/onboarding/onboarding_image1.png": "ef86695eef44b5eec8ff8f9223462243",
"assets/assets/onboarding/onboarding_image2.png": "d051e5cb5755c3f0553997f1f8923cd0",
"assets/assets/report/chart.svg": "c708b87dcfb140bc23b708584eb63f28",
"assets/assets/report/delivery.svg": "22d1242bdfb61f1fa2bf7651a5ec9f40",
"assets/assets/report/purchase.svg": "a5a6f6a4b46cd48abdb7e87b3664ed57",
"assets/assets/report/quotations.svg": "dac8fe0920485792ed14b972295ef744",
"assets/assets/report/sales.svg": "0a393a703748b8914ef145e8c7a94cd2",
"assets/assets/report/vendors.svg": "30a9c4ea79f574e453fcdd6827234ae2",
"assets/assets/svg/bottombar/Chart%2520square%2520bar.svg": "cfcac270b64c6277817a4cd73d622595",
"assets/assets/svg/bottombar/Cube.svg": "f25062bbff435dcbb46fd4b614e308b1",
"assets/assets/svg/bottombar/home.svg": "8175ac81c153d19b278d8ca763fcc0e0",
"assets/assets/svg/bottombar/Home1.svg": "8175ac81c153d19b278d8ca763fcc0e0",
"assets/assets/svg/bottombar/invoice.svg": "ff5f9761fb1940181de775cf82d7c10a",
"assets/assets/svg/bottombar/product%2520copy.svg": "176d3531f39653e3463bad554379d93f",
"assets/assets/svg/bottombar/product.svg": "176d3531f39653e3463bad554379d93f",
"assets/assets/svg/bottombar/Product2.svg": "db1d1cc89c5260b8502841d9c1b83d5e",
"assets/assets/svg/bottombar/report.svg": "33a67c3333796dd627bf6e30042f7f78",
"assets/assets/svg/bottombar/setting.svg": "bdb925dc81c1456fdb009f92df79d627",
"assets/assets/svg/bottombar/User%2520circle.svg": "11cb440dd8f6d7c755060ee412746cc0",
"assets/assets/svg/bottombar/User.svg": "a28fa429d9934cb0377e8c76a6875949",
"assets/assets/svg/Currency%2520Rupee.svg": "31e58be929cf07eb943eaa361e32a81a",
"assets/assets/svg/Document%2520add.svg": "60d295f2ef47db37f9e6d434fe531e8e",
"assets/assets/svg/Gift.svg": "c1ffdf6e8c69ed85877d98ffce84f9ca",
"assets/assets/svg/Icon.svg": "680b4ea6e0f0a46c19b642fcece2b112",
"assets/assets/svg/Location%2520marker.svg": "6b234e64345063a112493091eefc3c5e",
"assets/assets/svg/Tag.svg": "08249f2229ae698cc8250e60d44e3803",
"assets/assets/templates/customer_bulk_upload_template.xls": "2d1ed4c4f13f5d6c4e0952ee4bca4d90",
"assets/assets/templates/invoice_template.csv": "d41d8cd98f00b204e9800998ecf8427e",
"assets/assets/templates/product_bulk_upload_template.csv": "ba893bb5c7f42a4d3793b12b57dd8d52",
"assets/assets/templates/product_bulk_upload_template.xls": "ba893bb5c7f42a4d3793b12b57dd8d52",
"assets/assets/web/login/login1.png": "6ead6df50a485fad29b76bb9a567f769",
"assets/assets/web/login/login2.png": "565fb9fbb01c2be158583c59ea6da768",
"assets/assets/web/login/login3.png": "e05e21b3f43c47f8d6d5d6d1d22b0307",
"assets/assets/web/splash/splashlogo.png": "23823aab1d6f35f3fcc07566fd236d11",
"assets/assets/web/splash/web_bg.png": "806d45fcec556d726fde4529b5e21a32",
"assets/FontManifest.json": "a86421330d1ed9dba798f2636757c910",
"assets/fonts/MaterialIcons-Regular.otf": "7f6cebd7b301f03840b5cd612e126e37",
"assets/NOTICES": "28574fad7dce9551fba64640e3b49432",
"assets/packages/country_state_city_picker/lib/assets/country.json": "11b8187fd184a2d648d6b5be8c5e9908",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/flutter_cashfree_pg_sdk/assets/amex.png": "99f1d408e289af3e6359feffc5abc003",
"assets/packages/flutter_cashfree_pg_sdk/assets/credit-card-default.png": "e987949373676bb7b9a6bb85c19dba1b",
"assets/packages/flutter_cashfree_pg_sdk/assets/diners.png": "6bc0a26fbe98312d2cde3ca06a9b9518",
"assets/packages/flutter_cashfree_pg_sdk/assets/discover.png": "8fb5c3dd58ffb198644a9aac0d0a5da2",
"assets/packages/flutter_cashfree_pg_sdk/assets/jcb.png": "903e2793c61fc15e48fed184d6eadbe7",
"assets/packages/flutter_cashfree_pg_sdk/assets/maestro.png": "49f3167896883d38eb9770f6527fa961",
"assets/packages/flutter_cashfree_pg_sdk/assets/mastercard.png": "64dd58b0f24ee7bf272d964f508660bb",
"assets/packages/flutter_cashfree_pg_sdk/assets/rupay.png": "b6c88a3273204df54bc46e374b633570",
"assets/packages/flutter_cashfree_pg_sdk/assets/visa.png": "3442819455f79b208c50094bae6843e8",
"assets/packages/flutter_font_icons/fonts/AntDesign.ttf": "3a2ba31570920eeb9b1d217cabe58315",
"assets/packages/flutter_font_icons/fonts/Entypo.ttf": "744ce60078c17d86006dd0edabcd59a7",
"assets/packages/flutter_font_icons/fonts/EvilIcons.ttf": "140c53a7643ea949007aa9a282153849",
"assets/packages/flutter_font_icons/fonts/Feather.ttf": "e766963327e0a89f9ec2ba88646b6177",
"assets/packages/flutter_font_icons/fonts/FontAwesome.ttf": "b06871f281fee6b241d60582ae9369b9",
"assets/packages/flutter_font_icons/fonts/FontAwesome5_Brands.ttf": "13685372945d816a2b474fc082fd9aaa",
"assets/packages/flutter_font_icons/fonts/FontAwesome5_Regular.ttf": "db78b9359171f24936b16d84f63af378",
"assets/packages/flutter_font_icons/fonts/FontAwesome5_Solid.ttf": "1ab236ed440ee51810c56bd16628aef0",
"assets/packages/flutter_font_icons/fonts/Fontisto.ttf": "b49ae8ab2dbccb02c4d11caaacf09eab",
"assets/packages/flutter_font_icons/fonts/Foundation.ttf": "e20945d7c929279ef7a6f1db184a4470",
"assets/packages/flutter_font_icons/fonts/Ionicons.ttf": "b3263095df30cb7db78c613e73f9499a",
"assets/packages/flutter_font_icons/fonts/MaterialCommunityIcons.ttf": "6a2ddad1092a0a1c326b6d0e738e682b",
"assets/packages/flutter_font_icons/fonts/MaterialIcons.ttf": "8ef52a15e44481b41e7db3c7eaf9bb83",
"assets/packages/flutter_font_icons/fonts/Octicons.ttf": "8e7f807ef943bff1f6d3c2c6e0f3769e",
"assets/packages/flutter_font_icons/fonts/SimpleLineIcons.ttf": "d2285965fe34b05465047401b8595dd0",
"assets/packages/flutter_font_icons/fonts/weathericons.ttf": "4618f0de2a818e7ad3fe880e0b74d04a",
"assets/packages/flutter_font_icons/fonts/Zocial.ttf": "5cdf883b18a5651a29a4d1ef276d2457",
"assets/packages/record_web/assets/js/record.fixwebmduration.js": "1f0108ea80c8951ba702ced40cf8cdce",
"assets/packages/record_web/assets/js/record.worklet.js": "6d247986689d283b7e45ccdf7214c2ff",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "728b2d477d9b8c14593d4f9b82b484f3",
"canvaskit/canvaskit.js.symbols": "bdcd3835edf8586b6d6edfce8749fb77",
"canvaskit/canvaskit.wasm": "7a3f4ae7d65fc1de6a6e7ddd3224bc93",
"canvaskit/chromium/canvaskit.js": "8191e843020c832c9cf8852a4b909d4c",
"canvaskit/chromium/canvaskit.js.symbols": "b61b5f4673c9698029fa0a746a9ad581",
"canvaskit/chromium/canvaskit.wasm": "f504de372e31c8031018a9ec0a9ef5f0",
"canvaskit/skwasm.js": "ea559890a088fe28b4ddf70e17e60052",
"canvaskit/skwasm.js.symbols": "e72c79950c8a8483d826a7f0560573a1",
"canvaskit/skwasm.wasm": "39dd80367a4e71582d234948adc521c0",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "83d881c1dbb6d6bcd6b42e274605b69c",
"flutter_bootstrap.js": "f74da85520893bdd5addb2d27a182dec",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "9cd03148230ba156b382990a81875c28",
"/": "9cd03148230ba156b382990a81875c28",
"main.dart.js": "9b9a975e172269c2f088a8b71b035718",
"manifest.json": "bf64ed58a19b21291a620106d3efb1f6",
"version.json": "870bdae3c4ce4ca3fd267a89b76cff45"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
