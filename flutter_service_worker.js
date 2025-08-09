'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "82ab290770332f1a2dc5aae9311a24c8",
"assets/AssetManifest.bin.json": "9ac40b0484def045a56c9ef4397385f1",
"assets/AssetManifest.json": "d0e7bf8120b8a23e0ed7c4f5fd7535db",
"assets/assets/images/profile.png": "d6bd9f1db6fd28195d56a24a755cf2ba",
"assets/assets/projects/avs360gt_main.png": "ff692d04ddc013eb92117b33d0522679",
"assets/assets/projects/blazor_mmbh01.png": "54336ecc2ca2fb818b1eac9d7a62706f",
"assets/assets/projects/blazor_mmbh02.png": "257faf7cf77d3a4626b88e195cae864e",
"assets/assets/projects/blazor_mmbh03.png": "469b99213cdd960b72f323bbd0c04e9c",
"assets/assets/projects/blazor_mmbh04.png": "4c7c40983dab27a51372063810d06eed",
"assets/assets/projects/blazor_mmbh05.png": "97d307cd70aa6cb236c367ece6a914af",
"assets/assets/projects/blazor_mmbh_main.png": "11c653736d65e9ea6078fe868289aae6",
"assets/assets/projects/colmar_academy_main.png": "24bae45c98e65f420862891d655c1fba",
"assets/assets/projects/coming_soon.png": "a4f69b9b43f44accc38d505a3c3d429f",
"assets/assets/projects/everhome_01.png": "8bf52a9675ee4d96504d082d65322e5d",
"assets/assets/projects/everhome_02.png": "71827366245764f711c4d38baab3228f",
"assets/assets/projects/everhome_main.png": "5baf952085a01078a5c3b2eb5d697014",
"assets/assets/projects/expense_tracker_01.png": "1908c863f4ccee49e0896ce11f095e1f",
"assets/assets/projects/expense_tracker_main.png": "cfd8e14374e4d10f9e624e327e744bca",
"assets/assets/projects/jammming_main.png": "04486bea796604d3175fb933d14b2531",
"assets/assets/projects/offlineguardtour_01.png": "06c49f2a9e09891afe87890225d133c3",
"assets/assets/projects/offlineguardtour_02.png": "f222590663ef9e6c67ad6cd446ac54c9",
"assets/assets/projects/offlineguardtour_03.png": "ffe852013b60f900f5bc0c579af3b753",
"assets/assets/projects/offlineguardtour_main.png": "672ea07f30d9cbb650dcc4bc3558d826",
"assets/assets/projects/quiz_main.png": "4137e342c1937ff7ed5a1a2c06b4e8be",
"assets/assets/projects/recipes_01.png": "ace8ed8cc9838fb37b75539b3f6bfa51",
"assets/assets/projects/recipes_02.png": "18c4b94d0730d5efbe44b02a9e89633f",
"assets/assets/projects/recipes_main.png": "8ee4148f6320b70548697766a240c7ac",
"assets/assets/projects/shopping_list_main.png": "ea497419d5b6cdbf8005edb689c11d2e",
"assets/assets/projects/studentgen_01.png": "4af304fa9eda945ff5482553c3f90397",
"assets/assets/projects/studentgen_main.png": "fd3c6185d4c791d2dfab0ebaa5784ee0",
"assets/assets/projects/tdd_airline_booking_main.png": "4acc5a7e94e37f24c2484dbb178a35db",
"assets/assets/projects/unity_fruitninja_01.png": "d3075d365c42c313f6074887cc7e9075",
"assets/assets/projects/unity_fruitninja_main.png": "7b1eed6edc0408401bbda461a72bf1c5",
"assets/assets/projects/unity_pong_01.png": "c80d907d571adc66fd445c9a5a1489a5",
"assets/assets/projects/unity_pong_main.png": "02f119582af6ca3a53a24d87ca3564c3",
"assets/assets/projects/unity_zigzag_01.png": "bee5bc298a9f545444a5d5acfd37a9fe",
"assets/assets/projects/unity_zigzag_main.png": "fdd24a025782284a4bad3ba2b60b19ee",
"assets/assets/projects/wpf_currencyconverter_main.png": "10e6636b3acd4865204a276130735314",
"assets/assets/svg/android_studio_icon.svg": "f45824a5ae74092cba63532b26c45518",
"assets/assets/svg/blazor_icon.svg": "ae2cf7e5f0424e3b276f6871b419eccb",
"assets/assets/svg/bootstrap_icon.svg": "40eb74a66d450cdc75d6f38b3fc1bf88",
"assets/assets/svg/csharp_icon.svg": "ec7be0a3500b106a4e451fd951e1c717",
"assets/assets/svg/css3_icon.svg": "a55118403c13e2719d453b74dffa80f8",
"assets/assets/svg/dart_icon.svg": "167df745553dccebd0db3b18233d812e",
"assets/assets/svg/firebase_icon.svg": "c9d74965e521ee35356d477abaebb190",
"assets/assets/svg/flutter_icon.svg": "5ff1722cbed36fdb869cba0c95788d42",
"assets/assets/svg/github_icon.svg": "4b8a4845e3c03b05cc92e2b3199889d5",
"assets/assets/svg/gmail_icon.svg": "9dbc79dab48422c821c75bbfc21165ec",
"assets/assets/svg/html5_icon.svg": "16d07e8682a531f3bc1e9fb01bd59740",
"assets/assets/svg/javascript_icon.svg": "0c1f700da144243c526f252e59362138",
"assets/assets/svg/java_icon.svg": "459bbae2e96a2410c5b429eb941a4c11",
"assets/assets/svg/linkedIn_icon.svg": "a2a4fcfd72d4462c52544ff6281f4bff",
"assets/assets/svg/mysql_icon.svg": "0b5bd1b7dc517deb2b8f85e2bcb87dfb",
"assets/assets/svg/odoo_icon.svg": "5ecf557af6454d2bf004eb4d366fe804",
"assets/assets/svg/postgresql_icon.svg": "95ea0ccc7a6fceff8fee5331e2d51c96",
"assets/assets/svg/python_icon.svg": "71374043d9b3d9ea7fa09976a747d475",
"assets/assets/svg/react_icon.svg": "4f81f37c8c72270f6c343b8814c10ea8",
"assets/assets/svg/springboot_icon.svg": "c85731828ae759e22048d3b936843b5a",
"assets/assets/svg/unity_icon.svg": "855cb991e9b3b776f80cad6e103019a9",
"assets/assets/svg/visual_studio_icon.svg": "511e3b5a6255bf6159837d1b007a4c3c",
"assets/assets/svg/vscode_icon.svg": "6a23ad24f853ca7abfb78b19df78e615",
"assets/FontManifest.json": "dc3d03800ccca4601324923c0b1d6d57",
"assets/fonts/MaterialIcons-Regular.otf": "a35b3d0b26285e91bf21c33cd1f023f4",
"assets/NOTICES": "03ad6d91c591d6fe751dd957a7196fd4",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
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
"flutter_bootstrap.js": "50cef342e666b98041733c544d9a3c5b",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "2d59a4dec5ae511b73f662074e46cdfd",
"/": "2d59a4dec5ae511b73f662074e46cdfd",
"main.dart.js": "60fc53252fc77a1e2fa27f4cdec8c7a9",
"manifest.json": "cc67e6f2afe9ca4de324befea8760724",
"version.json": "1863fd121a9aac93fa9441376e56858a"};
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
