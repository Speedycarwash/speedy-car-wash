-- Speedy Car Wash seed data. Mirrors content/fallback.json.
begin;

insert into public.outlets (slug, name, address, lat, lng, maps_url, waze_url, hours, image, express_lane, phone_display, phone_tel, sort) values
  ('putatan', 'Putatan', 'Mile 7, Jalan Putatan, Kampung Pasir Putih, 88100 Kota Kinabalu, Sabah', 5.901491, 116.048433, 'https://goo.gl/maps/B6WugEpz78ZY7JXi9', 'https://ul.waze.com/ul?place=ChIJzdOFQ_FnOzIRkfisRPOtDmM&ll=5.90149100%2C116.04843300&navigate=yes', 'Daily 8AM - 8PM', 'outlet-putatan', false, '012-397 8046', 'tel:+60123978046', 1),
  ('likas', 'Likas', 'Lot 452 Taman Public, Jalan Tuaran, Kampung Likas, 88450 Kota Kinabalu, Sabah', 5.9820572, 116.1027732, 'https://goo.gl/maps/hy2qVztUgDqE74Pt7', 'https://ul.waze.com/ul?place=ChIJy8bIG4lpOzIR-SDW2OZltOA&ll=5.98205720%2C116.10277320&navigate=yes', 'Daily 8AM - 8PM', 'outlet-likas', true, '012-234 7263', 'tel:+60122347263', 2),
  ('kepayan', 'Kepayan', 'Jalan Kepayan, Kampung Ganang, 88100 Kota Kinabalu, Sabah', 5.9192834, 116.0609544, 'https://goo.gl/maps/r8ieCdiKz39BrkME6', 'https://ul.waze.com/ul?place=ChIJ32MF8QxoOzIRrqQsbHg4pB0&ll=5.91928340%2C116.06095440&navigate=yes', 'Daily 8AM - 8PM', 'outlet-kepayan', false, '012-397 8046', 'tel:+60123978046', 3),
  ('tuaran', 'Tuaran', 'Kampung Berungis, Jalan Tuaran, 89200 Tuaran, Sabah', 6.1534059, 116.2213927, 'https://goo.gl/maps/iLDxi7uhiSrVmyYe9', 'https://ul.waze.com/ul?place=ChIJI0L5XuYROzIRsq5zvq6902A&ll=6.15340590%2C116.22139270&navigate=yes', 'Daily 8AM - 8PM', 'outlet-tuaran', false, '017-624 6608', 'tel:+60176246608', 4),
  ('penampang', 'Penampang', 'KM 7, Jalan Penampang, Penampang, 88300 Kota Kinabalu, Sabah', 5.9173888, 116.0976702, 'https://goo.gl/maps/C4ineSSvYiBxRbVp6', 'https://ul.waze.com/ul?place=ChIJsWk5MpZpOzIRXFjHcDEpcS8&ll=5.91738880%2C116.09767020&navigate=yes', 'Daily 8AM - 8PM', 'outlet-penampang', false, '012-234 7263', 'tel:+60122347263', 5),
  ('telipok', 'Telipok', 'Jalan Tuaran-Kota Kinabalu Telipok, 88450 Kota Kinabalu, Sabah', null, null, 'https://maps.app.goo.gl/trshUEoXPvZSgPz26?g_st=iw', null, 'Daily 8AM - 8PM', 'outlet-telipok', false, '017-624 6608', 'tel:+60176246608', 6);

insert into public.service_prices (id, category, name, price, amount, sort) values
  ('normal-wash-small-car', 'car-wash', 'Normal Wash Small Car', 'RM9', 9, 1),
  ('normal-wash-big-car', 'car-wash', 'Normal Wash Big Car', 'RM11', 11, 2),
  ('machine-wash-only-small-car', 'car-wash', 'Machine Wash Only (Small Car)', 'RM6', 6, 3),
  ('machine-wash-only-big-car', 'car-wash', 'Machine Wash Only (Big Car)', 'RM8', 8, 4),
  ('high-roof-van-normal-shampoo', 'car-wash', 'High Roof Van (Normal Shampoo)', 'RM12', 12, 5),
  ('high-roof-van-colour-shampoo', 'car-wash', 'High Roof Van (Colour Shampoo)', 'RM15', 15, 6),
  ('rainbow-wash-small-car', 'car-wash', 'Rainbow/Colour Wash Small Car', 'RM10', 10, 7),
  ('rainbow-wash-big-car', 'car-wash', 'Rainbow/Colour Wash Big Car', 'RM12', 12, 8),
  ('wash-motor-normal-shampoo', 'motor', 'Wash Motor (normal shampoo)', 'RM6', 6, 9),
  ('wash-motor-colour-shampoo', 'motor', 'Wash Motor (colour shampoo)', 'RM8', 8, 10),
  ('vacuum-small-car', 'vacuum', 'Vacuum Small Car', 'RM9', 9, 11),
  ('vacuum-big-car', 'vacuum', 'Vacuum Big Car', 'RM11', 11, 12),
  ('clean-carpet', 'other', 'Clean Carpet', 'from RM50 onwards', null, 13),
  ('water-coating-small-car', 'add-on', 'Water Coating Small Car', 'RM12', 12, 14),
  ('water-coating-big-car', 'add-on', 'Water Coating Big Car', 'RM15', 15, 15),
  ('wax-tyre-small-car', 'add-on', 'Wax Tyre Small Car', 'RM1', 1, 16),
  ('wax-tyre-big-car', 'add-on', 'Wax Tyre Big Car', 'RM2', 2, 17),
  ('polish-body', 'add-on', 'Polish Body', 'from RM220', null, 18),
  ('wax-body', 'add-on', 'Wax Body', 'from RM90', null, 19),
  ('anti-bacteria-fogging', 'add-on', 'Anti Bacteria (Fogging)', 'RM25 onwards', null, 20),
  ('wash-cushion', 'add-on', 'Wash Cushion', 'from RM250', null, 21),
  ('polish-glass-coating-windscreen', 'add-on', 'Polish & Glass Coating (Windscreen Only)', 'from RM100', null, 22),
  ('polish-glass-coating-all', 'add-on', 'Polish & Glass Coating (All)', 'from RM200', null, 23),
  ('gtm-windscreen-cleaner', 'retail', 'GTM Windscreen Cleaner', 'RM10', 10, 25),
  ('perfume', 'retail', 'Perfume', 'RM10', 10, 26),
  ('dr-fresh', 'retail', 'Dr Fresh (Cockroaches, insect and bacteria killer)', 'RM42', 42, 27),
  ('car-soft-wiper', 'retail', 'Car Soft Wiper', 'RM7 per piece', null, 28),
  ('silicone-coated-wiper', 'retail', 'Silicone coated wiper', 'RM15 per piece', null, 29),
  ('microfiber-towel', 'retail', 'Microfiber Towel', 'from RM8 onwards', null, 30),
  ('car-battery', 'battery', 'Yokohama, Yoko, Yokobatt, Yokogrid & Amaron brand', 'Call to enquire', null, 31);

insert into public.service_info (slug, name, description, image, sort) values
  ('rainbow-wash', 'Rainbow Wash', 'Using imported high quality shampoo with added wax content, helps your car''s coat to be shinier and smoother after the wash. The three main colours are red, blue and yellow. Rest assured that these colours will not stain your car after washing.', 'svc-rainbow', 1),
  ('water-coating', 'Water Coating', 'A water-repellent coating helps to protect the car''s paint from UV damage and preserve your car''s shine.', 'svc-water-coating', 2),
  ('gtm-windscreen-cleaner', 'GTM Windscreen Cleaner', 'Effectively removes bird droppings, bug residue and oil from the surface of your car. Provides excellent driving visibility during the day and night.', 'svc-gtm', 3),
  ('anti-bacteria', 'Anti Bacteria', 'Kills 99.9% of bacteria while helping to purify and deodorize your car.', 'svc-anti-bacteria', 4),
  ('vacuum', 'Vacuum', 'Car seats vacuuming, carpet, windows and dashboard cleaning, car drying and tyre waxing.', 'svc-vacuum', 5),
  ('wash-cushion', 'Wash Cushion', 'Our car seat cleaning method removes stains, germs and bad odor from your car''s interior.', 'svc-cushion', 6),
  ('glass-coating', 'Glass Coating', 'A water-repellent coating that protects your glass from water spots. The coating reduces the need for wipers and gives you better visibility, even during heavy rain.', 'svc-glass-coating', 7),
  ('polish-body', 'Polish Body', 'Eliminate surface scratches, swirls, oxidation, dirt, and other minor imperfections.', 'svc-polish-body', 8),
  ('wax-body', 'Wax Body', 'A layer of protective material to keep your vehicle shiny and protect car paint from UV.', 'svc-wax-body', 9),
  ('clean-carpet', 'Clean Carpet', 'Price will be determined by length, width and thickness.', 'svc-carpet', 10),
  ('polish-glass', 'Polish Glass (All Glass)', 'Oil, dirt and water mark removal.', 'svc-polish-glass', 11),
  ('perfume', 'Perfume', 'Fresh air for a pleasant drive.', 'svc-perfume', 12),
  ('dr-fresh', 'Dr Fresh', 'The best insect (especially cockroaches) and bacteria killer in the market.', 'svc-dr-fresh', 13);

insert into public.promotions (id, kind, item, normal_price, member_price, sort) values
  ('service-water-coating-small-car', 'service', 'Water Coating (Small Car)', 'RM12', 'RM10', 1),
  ('service-water-coating-big-car', 'service', 'Water Coating (Big Car)', 'RM15', 'RM12', 2),
  ('service-anti-bacteria-fogging-small-car', 'service', 'Anti Bacteria Fogging (Small Car)', 'RM25', 'RM20', 3),
  ('service-anti-bacteria-fogging-big-car', 'service', 'Anti Bacteria Fogging (Big Car)', 'RM30', 'RM25', 4),
  ('product-dr-fresh', 'product', 'Dr Fresh', 'RM42', 'RM35', 5),
  ('product-microfiber-blue-towel', 'product', 'Microfiber Blue Towel', 'RM25', 'RM23', 6),
  ('product-microfiber-pink-towel', 'product', 'Microfiber Pink Towel', 'RM14', 'RM12', 7),
  ('product-microfiber-coffee-towel', 'product', 'Microfiber Coffee Towel', 'RM9', 'RM7', 8),
  ('product-microfiber-red-towel', 'product', 'Microfiber Red Towel', 'RM9', 'RM7', 9),
  ('product-microfiber-silver-towel', 'product', 'Microfiber Silver Towel', 'RM8', 'RM6', 10),
  ('product-tyre-wax-holder', 'product', 'Tyre Wax Holder', 'RM18', 'RM15', 11),
  ('product-tyre-wax-oil-500ml', 'product', 'Tyre Wax Oil 500ML', 'RM18', 'RM15', 12),
  ('product-car-soft-wiper', 'product', 'Car Soft Wiper', 'RM7', 'RM6', 13),
  ('product-perfume-box', 'product', 'Perfume Box', 'RM10', 'RM9', 14);

insert into public.reviews (id, author, review_date, text, featured, sort) values
  ('review-daryl-chin', 'Daryl Chin', '2022-03-14', 'Pro: The team here are more thorough when cleaning/vacuuming the interior. Con: The exterior car wash machine is wearing down. The top brush didn''t come down to wash my car''s roof.', false, 1),
  ('review-connie-frederick', 'Connie Frederick', '2019-03-23', 'Very convenient and immediate solution for your dirty car.', true, 2),
  ('review-arthur', 'Arthur', '2019-01-11', 'good place for easy, fast car wash and service is about moderate but overall is good.', true, 3);

insert into public.settings (key, value) values
  ('whatsapp_url', 'https://wa.me/60165835885'),
  ('whatsapp_display', '016-583 5885'),
  ('email', 'speedycarwashkk@gmail.com'),
  ('hours', 'Daily 8AM - 8PM'),
  ('facebook_url', 'https://www.facebook.com/SpeedyCarWashKK/'),
  ('instagram_url', 'https://www.instagram.com/speedycarwashkk/'),
  ('tiktok_url', 'https://www.tiktok.com/@speedycarwashkk'),
  ('google_rating', '4.1'),
  ('google_review_count', '156'),
  ('google_reviews_url', 'https://maps.google.com/?cid=3418558884473165916'),
  ('google_write_review_url', 'https://search.google.com/local/writereview?placeid=ChIJsWk5MpZpOzIRXFjHcDEpcS8'),
  ('app_store_url', null),
  ('play_store_url', null),
  ('company_name', 'Speedy Seven Sdn. Bhd.'),
  ('company_reg', '201801001423 (1263436-P)'),
  ('founded_year', '2015');

commit;
