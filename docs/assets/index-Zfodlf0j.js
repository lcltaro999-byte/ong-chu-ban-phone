(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();const Za=[{id:"tao",name:"Táo Khuyết",icon:"🍎",color:"#f5c76b"},{id:"xaomi",name:"Xào Mì",icon:"🔥",color:"#ff7b3a"},{id:"sung",name:"Sam Sung Sướng",icon:"🌌",color:"#5ca8ff"},{id:"oppo",name:"Ốp Pồ",icon:"💚",color:"#4ade80"},{id:"vivo",name:"Vi Vô",icon:"📸",color:"#a78bfa"},{id:"hacsa",name:"Hắc Sa Gaming",icon:"⚡",color:"#f43f5e"}],Ms=[{id:"xaomi_n12",brand:"xaomi",name:"Xào Mì Note 12 Quốc Dân",baseValue:3600,minTier:1,bodyColor:"#2a3346",accent:"#ff7b3a",cams:2},{id:"oppo_a58",brand:"oppo",name:"Ốp Pồ A58 Chuyên Selfie",baseValue:4200,minTier:1,bodyColor:"#1f3b33",accent:"#4ade80",cams:2},{id:"sung_a54",brand:"sung",name:"Sung A54 Màn Mượt",baseValue:5800,minTier:1,bodyColor:"#252f48",accent:"#5ca8ff",cams:3},{id:"tao_11",brand:"tao",name:"Táo 11 Huyền Thoại",baseValue:6900,minTier:1,bodyColor:"#2c2538",accent:"#c084fc",cams:2},{id:"xaomi_k60",brand:"xaomi",name:"Xào Mì K60 Chiến Thần",baseValue:7800,minTier:1,bodyColor:"#1d222b",accent:"#fb923c",cams:3},{id:"tao_12pm",brand:"tao",name:"Táo 12 Pro Max Xanh",baseValue:11800,minTier:1,bodyColor:"#1e3545",accent:"#7dd3fc",cams:3},{id:"tao_13",brand:"tao",name:"Táo 13 Hồng Phấn",baseValue:11200,minTier:1,bodyColor:"#432737",accent:"#f9a8d4",cams:2},{id:"xaomi_k70p",brand:"xaomi",name:"Xào Mì K70 Pro Rồng Đen",baseValue:12900,minTier:1,bodyColor:"#18191e",accent:"#f97316",cams:3},{id:"oppo_reno12",brand:"oppo",name:"Ốp Pồ Reno 12 Chân Dung",baseValue:10800,minTier:1,bodyColor:"#1e3835",accent:"#34d399",cams:3},{id:"vivo_x100",brand:"vivo",name:"Vi Vô X100 Mắt Thần",baseValue:15800,minTier:2,bodyColor:"#1d2744",accent:"#818cf8",cams:4},{id:"hacsa_9",brand:"hacsa",name:"Hắc Sa 9 Pro Quạt Gió RGB",baseValue:16900,minTier:2,bodyColor:"#1a1520",accent:"#fb7185",cams:3},{id:"sung_s23u",brand:"sung",name:"Sung S23 Ultra Zoom Trăng",baseValue:18500,minTier:2,bodyColor:"#232d28",accent:"#86efac",cams:4},{id:"tao_14pm",brand:"tao",name:"Táo 14 Pro Max Tím Mộng Mơ",baseValue:21500,minTier:2,bodyColor:"#312341",accent:"#d8b4fe",cams:3},{id:"xaomi_14u",brand:"xaomi",name:"Xào Mì 14 Ultra Ống Kính Bạc",baseValue:24500,minTier:2,bodyColor:"#1b1c20",accent:"#fcd34d",cams:4},{id:"oppo_fx7u",brand:"oppo",name:"Ốp Pồ Find X7 Da Thuộc",baseValue:22800,minTier:2,bodyColor:"#3b281e",accent:"#fbbf24",cams:4},{id:"sung_s24u",brand:"sung",name:"Sung S24 Ultra Titan Bút Thần",baseValue:26800,minTier:2,bodyColor:"#2b2a29",accent:"#e5c158",cams:4},{id:"tao_15pm",brand:"tao",name:"Táo 15 Pro Max Titan Tự Nhiên",baseValue:28900,minTier:2,bodyColor:"#33312e",accent:"#d6cfc2",cams:3},{id:"sung_zfold6",brand:"sung",name:"Sung Z-Gập 6 Hoàng Gia",baseValue:34500,minTier:3,bodyColor:"#1e2436",accent:"#facc15",cams:3},{id:"tao_16u",brand:"tao",name:"Táo 16 Ultra Vàng Kim ZP",baseValue:39800,minTier:3,bodyColor:"#2a2215",accent:"#d4b06a",cams:3}],pd=[{id:"cracked_glass",name:"Nứt kính góc màn",short:"Nứt kính",icon:"🕸️",zone:{x:72,y:26},valuePenalty:.18,repairCostRate:.06,partName:"Mặt kính cường lực Zin",stepType:"glass",severity:"medium"},{id:"weak_battery",name:"Pin chai báo bảo trì (71%)",short:"Pin 71%",icon:"🔋",zone:{x:50,y:55},valuePenalty:.15,repairCostRate:.05,partName:"Viên Pin dung lượng chuẩn 100%",stepType:"part",severity:"light"},{id:"blur_camera",name:"Cụm Camera bụi mờ / Rung",short:"Camera mờ",icon:"📷",zone:{x:32,y:18},valuePenalty:.17,repairCostRate:.065,partName:"Cụm ống kính chống rung Zin",stepType:"part",severity:"medium"},{id:"fake_screen",name:"Màn lô thay rẻ / Ám hồng",short:"Màn lô ám",icon:"📱",zone:{x:46,y:38},valuePenalty:.26,repairCostRate:.1,partName:"Màn hình OLED Zin bóc máy",stepType:"glass",severity:"heavy"},{id:"face_sensor",name:"Mất nhận diện Khuôn Mặt",short:"Lỗi FaceID",icon:"👤",zone:{x:50,y:11},valuePenalty:.22,repairCostRate:.08,partName:"Cáp cảm biến nhận diện TrueDepth",stepType:"part",severity:"heavy"},{id:"charging_port",name:"Chân sạc lỏng chập chờn",short:"Lỏng chân sạc",icon:"🔌",zone:{x:50,y:89},valuePenalty:.12,repairCostRate:.04,partName:"Cụm chân sạc nhanh Type-C",stepType:"part",severity:"light"},{id:"opened_screws",name:"Ốc đáy toét đầu (Máy đã bung)",short:"Ốc đã bung",icon:"🔩",zone:{x:64,y:88},valuePenalty:.16,repairCostRate:.045,partName:"Bộ ốc đáy & Ron kháng nước mới",stepType:"screw",severity:"light"},{id:"hidden_account",name:"Dính tài khoản ẩn trong máy",short:"Tài khoản ẩn",icon:"🔒",zone:{x:30,y:68},valuePenalty:.3,repairCostRate:.09,partName:"Gói mở khóa sạch tài khoản gốc",stepType:"part",severity:"heavy"}],Nc=[{id:"student",typeLabel:"Sinh Viên",badgeColor:"#38bdf8",names:["Minh Bách Khoa","Lan Sinh Viên","Tuấn Ký Túc","Ngọc Năm Nhất","Huy Đổi Máy"],minDefects:1,maxDefects:2,askMarkup:1.04,patience:100,patienceDropFactor:.85,honestRate:.65,shirtColors:["#38bdf8","#60a5fa","#34d399"],greetings:["Anh chủ ơi, em gom lúa lên đời máy học đại học, anh thu giúp em giá sinh viên nha!","Máy này em xài kỹ lắm, chỉ trầy sơ sơ thôi, anh coi được nhiêu báo em nhé!","Cuối tháng đóng học phí nên em bán lại con máy thân yêu, anh nhẹ tay giúp em!"],caughtLines:["Ủa chết, pin tụt xuống mức đó rồi hả anh? Em toàn vừa sạc vừa cày game không để ý...","Á dạ đúng rồi, hôm bữa nằm ngủ đè cấn nhẹ góc đó, anh bớt chút tiền linh kiện thôi nha!"],dealLines:["Dạ chốt luôn anh ơi! Tiệm mình làm ăn uy tín ghê!","Ok anh chủ đẹp trai, cầm tiền tươi đi ăn lẩu liền!"],angryLines:["Ép giá dữ vậy anh, thôi em mang qua tiệm kế bên hỏi thêm ạ!"]},{id:"trader",typeLabel:"Thợ Buôn",badgeColor:"#f59e0b",names:["Hùng Lái Máy","Tâm Đầu Mối","Cường Chợ Tốt","Đạt Gom Hàng","Vũ Săn Kèo"],minDefects:1,maxDefects:3,askMarkup:1.08,patience:85,patienceDropFactor:1.25,honestRate:.4,shirtColors:["#d97706","#f59e0b","#475569"],greetings:["Kèo thơm anh em chia lộc đây ông chủ! Soi lẹ báo chuẩn được giá tôi sang tay luôn!","Hàng tuyển vừa thu khách nóng hổi, ông chủ lấy về dọn nhẹ là kiếm vài củ ngon ơ!","Giá thợ giao lưu nhanh gọn lẹ, đừng trả giá kiểu khách lẻ mất thời gian đôi bên nha!"],caughtLines:["Khà khà, mắt nghề tinh đấy! Thôi trừ đúng tiền đồ thay cho anh em dễ làm việc!","Đúng dân chuyên có khác, rà phát trúng bệnh luôn. Bớt lộc lá cho ông chủ tự dọn!"],dealLines:["Chuẩn giá thợ! Tiền trao cháo múc, lần sau có kèo thơm tôi lại ghé!"],angryLines:["Trả giá bèo bọt thế này ai gả nổi! Thôi tôi ôm về tự dọn bán lẻ!"]},{id:"vip",typeLabel:"Đại Gia VIP",badgeColor:"#eab308",names:["Tổng Tài Hoàng","Chị Đẹp Bất Động Sản","Anh Khoa Siêu Xe","Đại Gia Tuấn Gold","Chủ Tịch Lâm"],minDefects:0,maxDefects:2,askMarkup:.96,patience:75,patienceDropFactor:1.45,honestRate:.85,shirtColors:["#881337","#1e1b4b","#422006"],greetings:["Anh mới đập hộp máy mới nên dư con này, chú xem thu nhanh gọn anh còn đi đánh golf!","Máy anh dùng phụ nghe gọi thôi, chú test lẹ báo một giá hợp lý là anh gật luôn!","Tiệm nhìn sang đấy! Chốt lẹ gọn gàng, anh ghét nhất kiểu kỳ kèo từng đồng lẻ!"],caughtLines:["Ồ máy bị lỗi đó hả? Anh bận quá chẳng để ý, chú cứ trừ chi phí sửa thoải mái đi!","Vậy à? Hôm trước trợ lý anh làm rớt chắc chưa báo. Chú tính lại giá hợp lý là được!"],dealLines:["Nhanh gọn đúng ý anh! Chuyển khoản lẹ nhé, hôm nào anh dẫn bạn qua ủng hộ!"],angryLines:["Kỳ kèo mất thời gian của anh quá, thôi anh đem về cho đứa cháu ở nhà xài!"]},{id:"scammer",typeLabel:"Khách Thuốc Máy",badgeColor:"#ef4444",names:["Thanh Niên Lấm Lét","Tùng Nữ Dùng Kỹ","Bình Máy Zin 100%","Khánh Bán Gấp Tối Nay","Nam Cam Kết Chưa Bung"],minDefects:2,maxDefects:4,askMarkup:1.18,patience:95,patienceDropFactor:.75,honestRate:.05,shirtColors:["#dc2626","#7c2d12","#3f3f46"],greetings:["Máy nữ giáo viên dùng kỹ lắm anh ơi, nguyên zin áp suất 100% chưa chạm ốc, chốt nhanh em đang vội!","Hàng keng xà beng không một vết xước, khỏi cần soi mất công anh chủ ơi, lấy lẹ kẻo em đổi ý!","Cam kết zin đét từ A tới Z luôn anh, em kẹt tiền gấp mới bán giá hời vậy đó!"],caughtLines:["Ấy chết... mồ hôi mẹ mồ hôi con! Sao kính lúp tiệm anh soi ra cả lỗi sâu thế này?!","Ơ kìa... chắc thằng em ở nhà tự đem ra tiệm cỏ thay lúc nào em không biết đó anh ơi, bớt sâu em cũng bán!","Thôi toang... bị bắt bài hết rồi! Anh chủ trả nhiêu hợp tình là em đẩy luôn chứ quê quá!"],dealLines:["Huhu gặp đúng cao thủ ZELDA PHONE không thuốc nổi... Thôi nhận tiền lẹ em xin phép rút!"],angryLines:["Bắt hết lỗi rồi còn ép sát ván quá, thôi để em đem lên mạng đăng bán máy nữ dùng tiếp vậy!"]}],Ze=[{tier:1,name:"Quầy Thu Cũ Khởi Nghiệp",styleTag:"Gạch Xi Măng & Xám Xanh Bình Dân",themeColor:"#94a3b8",signText:"Z PHONE",shelfSlots:2,maxQueue:3,upgradeCost:0,customerIntervalMs:11200,vipChance:.12,priceBonus:0,desc:"Mặt bằng nhỏ khởi nghiệp với sàn xi măng mộc, tường xám xanh giản dị, 2 bàn trưng bày cơ bản."},{tier:2,name:"Cửa Hàng Phố Sàn Gỗ Bắc Âu",styleTag:"Gỗ Sồi Ấm & Đèn Viền Ngọc Lam",themeColor:"#38bdf8",signText:"Z PHONE STORE",shelfSlots:3,maxQueue:4,upgradeCost:95e3,customerIntervalMs:9200,vipChance:.2,priceBonus:.05,desc:"Lột xác trẻ trung với sàn gỗ Sồi Bắc Âu ấm cúng, tường Xanh Navy viền LED Cyan, 3 bàn kính & mở khóa máy Cận Cao Cấp (+5% giá bán)!"},{tier:3,name:"Siêu Thị Di Động Đỏ Hoàng Gia",styleTag:"Đá Trắng Ánh Kim & Đỏ Ruby Sầm Uất",themeColor:"#f43f5e",signText:"SUPER MOBILE",shelfSlots:4,maxQueue:4,upgradeCost:25e4,customerIntervalMs:7800,vipChance:.28,priceBonus:.1,desc:"Phong cách chuỗi đại lý lớn rực rỡ! Sàn đá Granite trắng sáng, tường Đỏ Ruby & Titan, 4 bàn kính, mở khóa Siêu Phẩm Gập (+10% giá bán)!"},{tier:4,name:"Showroom Flagship Vàng Kim ZP",styleTag:"Đá Cẩm Thạch Vàng Kim & Lam Óc Chó",themeColor:"#d4b06a",signText:"ZELDA FLAGSHIP",shelfSlots:6,maxQueue:5,upgradeCost:56e4,customerIntervalMs:6500,vipChance:.38,priceBonus:.18,desc:"Đẳng cấp thương hiệu Flagship! Sàn đá Calacatta nẹp đồng vàng, vách lam gỗ óc chó, Bục xoay 360° giữa sảnh & 6 bàn kính (+18% giá bán)!"},{tier:5,name:"Trung Tâm Vũ Trụ ZP Cyber Center",styleTag:"Đá Đen Obsidian Ánh Sao & Neon Cyber",themeColor:"#a855f7",signText:"ZELDA CYBER CENTER",shelfSlots:8,maxQueue:6,upgradeCost:118e4,customerIntervalMs:5200,vipChance:.48,priceBonus:.28,desc:"Đỉnh cao Đế Chế Tương Lai! Sàn đá Đen Obsidian ánh sao Neon Tím-Vàng, Cổng vòm Hologram, Bục xoay Đôi, 8 bàn kính & +28% giá bán toàn tiệm!"}],Dc=[{id:"box_basic",name:"Thùng Hàng Cỏ Sinh Viên",icon:"📦",cost:11500,count:3,maxModelTier:1,zinChance:.32,color:"#38bdf8",desc:"Khui ra 3 máy bình dân/tầm trung. Dễ sửa nhanh, xoay vòng vốn cực lẹ cho tiệm mới mở!"},{id:"box_mid",name:"Thùng Tuyển Cận Cao Cấp",icon:"🧰",cost:34e3,count:3,maxModelTier:2,zinChance:.38,color:"#f59e0b",desc:"Khui ra 3 máy tầm trung & cao cấp (có cơ hội nổ Táo 14 Pro Max, Sung S24 Ultra)!"},{id:"box_flagship",name:"Thùng Siêu Phẩm Hoàng Kim",icon:"👑",cost:76e3,count:3,maxModelTier:3,zinChance:.45,color:"#d4b06a",desc:"Lô hàng VIP hiếm từ tổng kho! 3 máy đời cao, tỷ lệ cao nổ Táo 16 Ultra & Sung Z-Gập 6 Zin Keng!"}],ds=[{id:"sales",name:"Thảo Vy • Tư Vấn Kệ Kính",shortName:"Thảo Vy",dept:"BÁN LẺ",deptColor:"#14b8a6",station:"Kệ Kính 3D",role:"Tự tư vấn & chốt đơn khách xem kệ",icon:"👩‍💼",kpiKey:"staffSalesCount",kpiLabel:"Đơn kệ hỗ trợ",maxLevel:3,hireCost:26e3,upgradeCosts:[26e3,54e3,94e3],levelBadges:[["Tốc độ kệ: Mặc định","Giá kệ: +0%"],["⚡ Tốc độ kệ +35%","💰 Giá bán kệ +3.3%"],["⚡ Tốc độ kệ +70%","💰 Giá bán kệ +6.6%"],["⚡ Tốc độ kệ +105%","💰 Giá bán kệ +10%"]],descLevels:["Chưa tuyển — Khách tự dạo xem kệ kính nên tốc độ ra quyết định mua chậm hơn.","Cấp 1: Trực tiếp đi quanh các bàn kính 3D giới thiệu máy, tăng +35% tốc độ bán kệ & +3.3% giá chốt!","Cấp 2: Chuyên viên chốt sale khéo léo, tăng +70% tốc độ bán kệ & cộng +6.6% giá bán mọi dòng máy!","Cấp 3 (Trưởng Quầy Bán Lẻ): Tốc độ chốt kệ tăng gấp đôi (+105%) & cộng +10% giá bán toàn bộ tủ kính!"]},{id:"tech",name:"Minh Khôi • Kỹ Sư Bo Mạch",shortName:"Minh Khôi",dept:"KỸ THUẬT",deptColor:"#3b82f6",station:"Bàn Kỹ Thuật",role:"Tự động sửa máy lỗi trong kho & lên kệ",icon:"🧑‍🔧",kpiKey:"staffRepairsCount",kpiLabel:"Linh kiện đã sửa",maxLevel:3,hireCost:34e3,upgradeCosts:[34e3,66e3,112e3],levelBadges:[["Tự sửa kho: Tắt","Vật tư: Giá gốc"],["🔧 Sửa 1 lỗi / 17s","⚙️ Giảm 15% vật tư"],["🔧 Sửa 1 lỗi / 12s","⚙️ Giảm 25% vật tư"],["🔧 Sửa 1 lỗi / 8s","📱 Tự bày lên kệ 3D"]],descLevels:["Chưa tuyển — Ông chủ tự tay mở ốc sửa mọi máy lỗi trong Kho.","Cấp 1: Đứng bàn Oscilloscope 3D, mỗi 17s tự sửa xong 1 lỗi máy trong kho (≤2 lỗi) & giảm 15% phí vật tư!","Cấp 2: Tay nghề cứng, mỗi 12s tự sửa 1 lỗi trong kho & tiết kiệm 25% chi phí linh kiện!","Cấp 3 (Kỹ Sư Trưởng): Mỗi 8s dọn máy tới 3 lỗi (giảm 35% vật tư) và tự động đặt máy Zin lên Bàn Kính trống!"]},{id:"streamer",name:"Ngọc Linh • Idol Livestream",shortName:"Ngọc Linh",dept:"LIVESTREAM",deptColor:"#ec4899",station:"Đèn Ring Light",role:"Tự động chốt máy Zin giá cao trên sóng Live",icon:"🎙️",kpiKey:"staffLiveCount",kpiLabel:"Đơn Live tự chốt",maxLevel:3,hireCost:32e3,upgradeCosts:[32e3,64e3,11e4],levelBadges:[["Live tự động: Tắt","Thưởng giá: +0%"],["🎥 Chốt 1 máy / 22s","🔥 Giá Live +18%"],["🎥 Chốt 1 máy / 16s","🔥 Giá Live +26%"],["🎥 Chốt 1 máy / 11s","🔥 Giá Live +35%"]],descLevels:["Chưa tuyển — Đèn Ring Light 3D chỉ hoạt động khi ông chủ tự bấm mở phòng Livestream.","Cấp 1: Đứng lên sóng tại Đèn Ring Light 3D! Mỗi 22s tự chốt bán 1 máy Zin trong Kho với giá cao hơn kệ +18%!","Cấp 2: Idol triệu tim! Mỗi 16s tự bán 1 máy Zin trong Kho (hoặc kệ) với giá Flash Sale +26%!","Cấp 3 (Chiến Thần Chốt Đơn): Mỗi 11s tự xả 1 máy Zin thu lời khủng +35% & cộng +3.500 mắt xem khi mở Studio!"]},{id:"appraiser",name:"Chú Ba • Cao Thủ Thẩm Định",shortName:"Chú Ba",dept:"THU CŨ",deptColor:"#f59e0b",station:"Quầy Kiểm Định",role:"Bắt sẵn lỗi ẩn, ép giá chào & tự thu máy hời",icon:"🧐",kpiKey:"staffAppraiseCount",kpiLabel:"Máy đã thẩm định",maxLevel:3,hireCost:3e4,upgradeCosts:[3e4,62e3,106e3],levelBadges:[["Soi phụ: Không","Tự thu cũ: Tắt"],["🔍 Lộ sẵn 1 lỗi ẩn","📉 Khách hạ giá -6%"],["🤝 Tự thu máy / 24s","📉 Khách hạ giá -10%"],["🤝 Tự thu máy / 16s","🔍 Lộ 2 lỗi & -14% giá"]],descLevels:["Chưa tuyển — Khách mang máy cũ vào hét nguyên giá cao và giấu kín toàn bộ bệnh.","Cấp 1: Đứng kẹp hồ sơ cạnh quầy 3D! Khách bán máy vừa vào bị Chú Ba bắt sẵn 1 lỗi ẩn & tự bớt ngay 6% giá đòi!","Cấp 2: Khách tự bớt 10% giá đòi, đỡ tụt kiên nhẫn khi ép giá, và mỗi 24s Chú Ba tự động thu giúp 1 máy giá hời vào Kho!","Cấp 3 (Bậc Thầy Soi Máy): Lộ sẵn 2 lỗi ẩn, khách bớt 14% giá đòi & mỗi 16s tự thu máy cũ giá hời cho tiệm!"]},{id:"promoter",name:"Tuấn Kiệt • Hoạt Náo Mặt Tiền",shortName:"Tuấn Kiệt",dept:"ĐÓN KHÁCH",deptColor:"#f97316",station:"Cổng Mặt Tiền",role:"Rao loa kéo khách ngoài phố & hút Đại Gia VIP",icon:"📢",kpiKey:"staffPromoEarned",kpiLabel:"Lộc rao mặt tiền",isMoneyKpi:!0,maxLevel:3,hireCost:22e3,upgradeCosts:[22e3,46e3,86e3],levelBadges:[["Tốc độ khách: Chuẩn","Hút VIP: +0%"],["👣 Khách vào +25%","💵 +450K / 12s"],["👣 Khách vào +45%","👑 VIP +8% • +950K/12s"],["👣 Khách vào +70%","👑 VIP +15% • +1.800K/12s"]],descLevels:["Chưa tuyển — Chỉ có khách đi ngang tự ghé vào theo nhịp tự nhiên của khu phố.","Cấp 1: Cầm loa đứng thảm mặt tiền 3D mời khách! Tăng +25% tốc độ khách vào quầy & bán dạo phụ kiện +450K mỗi 12s!","Cấp 2: Khuấy động cả tuyến phố! Tăng +45% tốc độ khách vào, +8% tỷ lệ Đại Gia VIP & thu +950K mỗi 12s!","Cấp 3 (Đại Sứ Đại Lộ): Khách xếp hàng tấp nập (+70% tốc độ), +15% tỷ lệ Đại Gia VIP & thu +1.800K mỗi 12s!"]},{id:"accountant",name:"Mai Anh • Kế Toán Trưởng",shortName:"Mai Anh",dept:"TÀI CHÍNH",deptColor:"#a855f7",station:"Bàn iMac Quầy",role:"Tự đòi nợ trả góp, tối ưu giá bán & sinh lãi ngày",icon:"📊",kpiKey:"staffDebtCollected",kpiLabel:"Kỳ nợ & lãi thu",maxLevel:3,hireCost:26e3,upgradeCosts:[26e3,54e3,96e3],levelBadges:[["Đòi nợ: Thủ công","Tối ưu thuế: +0%"],["📞 Tự đòi nợ trễ hạn","📈 Giá bán kệ +5%"],["⏱ Kỳ góp còn 15s","📈 Giá kệ +9% & Lãi ngày"],["⏱ Kỳ góp còn 11s","📈 Giá kệ +14% & Cổ tức"]],descLevels:["Chưa tuyển — Khách trả góp trễ hạn phải tự bấm gọi nhắc nợ, vốn nhàn rỗi chưa sinh lời.","Cấp 1: Trực bàn iMac góc quầy 3D! Tự động thu hồi ngay mọi kỳ Trả Góp trễ hạn (kèm +15% phí phạt) & tối ưu giá bán +5%!","Cấp 2: Rút ngắn chu kỳ thu trả góp từ 20s xuống 15s, cộng +9% giá bán kệ & sinh lãi tiền gửi mỗi khi sang Ngày Mới!","Cấp 3 (Giám Đốc Tài Chính CFO): Chu kỳ trả góp thần tốc 11s, cộng +14% giá bán kệ & chia cổ tức tới +6.000K mỗi Ngày Mới!"]}],xr=[{id:"tao_hot",brand:"tao",mult:1.22,isBear:!1,text:"🔥 Sốt hàng Táo Khuyết: Khách săn lùng ráo riết, giá bán Táo +22% hôm nay!"},{id:"xaomi_student",brand:"xaomi",mult:1.24,isBear:!1,text:"⚡ Mùa tựu trường: Sinh viên săn Xào Mì cày game, giá bán Xào Mì +24%!"},{id:"sung_corp",brand:"sung",mult:1.22,isBear:!1,text:"🌌 Doanh nhân chuộng màn gập & bút thần: Giá bán Sam Sung Sướng +22%!"},{id:"cam_trend",brand:"oppo",mult:1.23,isBear:!1,text:"💚 Trend chụp ảnh nàng thơ TikTok: Máy Ốp Pồ bán đắt như tôm tươi (+23%)!"},{id:"vivo_zoom",brand:"vivo",mult:1.23,isBear:!1,text:"📸 Mùa đu concert ca nhạc: Khách lùng mua Vi Vô zoom xa (+23% giá bán)!"},{id:"gaming_cup",brand:"hacsa",mult:1.26,isBear:!1,text:"🏆 Giải đấu Esports khởi tranh: Hắc Sa Gaming cháy hàng (+26% giá bán)!"},{id:"weekend_boom",brand:"all",mult:1.12,isBear:!1,text:"🎉 Cuối tuần lĩnh lương: Toàn bộ điện thoại tại showroom bán được giá +12%!"},{id:"tao_new_leak",brand:"tao",mult:.84,isBear:!0,text:"📉 BÃO TIN ĐỒN: Táo rò rỉ đời mới khiến giá bán Táo cũ tụt -16% (Cơ hội gom cất kho chờ ngày sốt)!"},{id:"rain_storm",brand:"all",mult:.96,arrivalMult:.72,repairCostMult:1.25,isBear:!0,text:"🌧️ MƯA BÃO NGẬP PHỐ: Khách ghé tiệm giảm -28% & phí ship linh kiện sửa máy tăng +25% hôm nay!"},{id:"oled_shortage",brand:"all",mult:1.1,repairCostMult:1.32,isBear:!0,text:"🔧 KHAN HIẾM MÀN OLED: Vật tư sửa chữa đắt thêm +32%, bù lại máy Zin sẵn trên kệ bán được giá +10%!"},{id:"month_end_tight",brand:"all",mult:.94,shelfSpeedMult:.75,isBear:!0,text:"💸 CUỐI THÁNG THẮT CHẶT VÍ: Khách đắn đo kỹ (-25% tốc độ chốt kệ, -6% giá), nên bật Xả Vốn hoặc Trả Góp!"}],Uu={ZELDAPHONE:{money:28e3,freeBox:"box_basic",title:"Quà Thương Hiệu ZELDA PHONE",desc:"+28.000K Vốn mồi + 1 Thùng Hàng Cỏ Sinh Viên miễn phí!"},ONGCHUVIP:{money:38e3,freeBox:"box_mid",title:"Đặc Quyền Ông Chủ VIP",desc:"+38.000K Vốn xoay vòng + 1 Thùng Tuyển Cận Cao Cấp miễn phí!"},TIKTOKZP:{money:22e3,freeBox:"box_basic",title:"Quà Khán Giả TikTok ZP",desc:"+22.000K Vốn + 1 Thùng Hàng Cỏ Sinh Viên miễn phí!"},TANTHU:{money:18e3,freeBox:"box_basic",title:"Gói Khởi Nghiệp Tân Thủ",desc:"+18.000K Vốn + 1 Thùng Hàng Cỏ Sinh Viên miễn phí!"}},Ou=[{shopName:"ZELDA Flagship Q.1",owner:"Ông Chủ Tí",revenue:148e4,tier:3,rep:5},{shopName:"Tổng Kho Táo Sài Gòn",owner:"Hoàng Titan",revenue:92e4,tier:3,rep:4.9},{shopName:"Vua Máy Lướt Hà Thành",owner:"Anh Cả Mobile",revenue:685e3,tier:3,rep:4.8},{shopName:"Xào Mì Chiến Thần",owner:"Minh K70",revenue:41e4,tier:2,rep:4.8},{shopName:"Thế Giới Phụ Kiện & Phone",owner:"Bảo Yến",revenue:265e3,tier:2,rep:4.7},{shopName:"Tiệm Máy Sinh Viên",owner:"Hải Bách Khoa",revenue:145e3,tier:2,rep:4.6},{shopName:"Quầy Thu Cũ Đầu Ngõ",owner:"Tư Kỳ Kèo",revenue:72e3,tier:1,rep:4.4}];function F(i){const t=Math.round(Number(i)||0),e=t<0?"-":"",n=Math.abs(t);return e+n.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".")+"K"}function jn(i="boss",t="normal"){const e=t==="sweat"||i==="scammer"&&t==="normal",n=t==="sweat",s=t==="angry",o=t==="happy",r={boss:{hair:"#23202a",hairHi:"#4a4458",skin:"#ffe0c8",skinSh:"#f3bfa0",outfit:"boss",eyeColor:"#3b281e",glow:"rgba(212,176,106,0.24)"},student:{hair:"#3a2a22",hairHi:"#6b4f3f",skin:"#ffe3cc",skinSh:"#f2c2a2",outfit:"student",eyeColor:"#2563eb",glow:"rgba(56,189,248,0.22)"},trader:{hair:"#1f242d",hairHi:"#475569",skin:"#f7d2b4",skinSh:"#e2ad87",outfit:"trader",eyeColor:"#b45309",glow:"rgba(245,158,11,0.22)"},vip:{hair:"#2c1d18",hairHi:"#68473b",skin:"#ffe1c9",skinSh:"#f0be9b",outfit:"vip",eyeColor:"#ca8a04",glow:"rgba(234,179,8,0.28)"},scammer:{hair:"#2d312a",hairHi:"#555c4f",skin:"#fce0c5",skinSh:"#eab995",outfit:"scammer",eyeColor:"#374151",glow:"rgba(239,68,68,0.22)"},tech:{hair:"#1e293b",hairHi:"#475569",skin:"#ffe0c8",skinSh:"#efc09e",outfit:"tech",eyeColor:"#0284c7",glow:"rgba(56,189,248,0.26)"},sales:{hair:"#4a2c23",hairHi:"#8a5544",skin:"#ffe4cf",skinSh:"#f3c1a2",outfit:"sales",eyeColor:"#0d9488",glow:"rgba(20,184,166,0.26)"},streamer:{hair:"#6b2146",hairHi:"#db2777",skin:"#ffe6d4",skinSh:"#f4c5a8",outfit:"streamer",eyeColor:"#db2777",glow:"rgba(236,72,153,0.30)"},appraiser:{hair:"#475569",hairHi:"#94a3b8",skin:"#fad9be",skinSh:"#e4b38f",outfit:"appraiser",eyeColor:"#b45309",glow:"rgba(245,158,11,0.26)"},promoter:{hair:"#29211d",hairHi:"#57463e",skin:"#ffe2ca",skinSh:"#efb995",outfit:"promoter",eyeColor:"#ea580c",glow:"rgba(249,115,22,0.28)"},accountant:{hair:"#251c33",hairHi:"#5b467a",skin:"#ffe5d1",skinSh:"#f2c1a2",outfit:"accountant",eyeColor:"#7c3aed",glow:"rgba(168,85,247,0.28)"},guard:{hair:"#172554",hairHi:"#3b82f6",skin:"#f8d5b8",skinSh:"#e0ad86",outfit:"guard",eyeColor:"#1d4ed8",glow:"rgba(59,130,246,0.26)"}},a=r[i]||r.boss;let l="";o?l=`
      <path d="M84 114 Q94 102 104 114" fill="none" stroke="#1b151e" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M136 114 Q146 102 156 114" fill="none" stroke="#1b151e" stroke-width="4.5" stroke-linecap="round"/>
      <polygon points="74,98 77,104 83,105 78,109 79,115 74,112 69,115 70,109 65,105 71,104" fill="#ffd84d"/>
      <polygon points="168,96 170,101 175,102 171,105 172,110 168,107 164,110 165,105 161,102 166,101" fill="#ffd84d"/>
    `:n?l=`
      <path d="M84 108 L103 114 L84 120" fill="none" stroke="#1b151e" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M156 108 L137 114 L156 120" fill="none" stroke="#1b151e" stroke-width="4.2" stroke-linecap="round" stroke-linejoin="round"/>
    `:l=`
      <g class="chibi-eyes">
        <ellipse cx="94" cy="114" rx="11.5" ry="13" fill="#ffffff" stroke="#1b151e" stroke-width="3"/>
        <ellipse cx="95" cy="115" rx="8.5" ry="10" fill="${a.eyeColor}"/>
        <ellipse cx="95" cy="117" rx="5" ry="5.5" fill="#17131c"/>
        <circle cx="91" cy="110" r="3.6" fill="#ffffff"/>
        <circle cx="99" cy="119" r="1.8" fill="#ffffff"/>

        <ellipse cx="146" cy="114" rx="11.5" ry="13" fill="#ffffff" stroke="#1b151e" stroke-width="3"/>
        <ellipse cx="145" cy="115" rx="8.5" ry="10" fill="${a.eyeColor}"/>
        <ellipse cx="145" cy="117" rx="5" ry="5.5" fill="#17131c"/>
        <circle cx="141" cy="110" r="3.6" fill="#ffffff"/>
        <circle cx="149" cy="119" r="1.8" fill="#ffffff"/>
      </g>
    `;let c=`
    <path d="M82 95 Q94 90 105 95" fill="none" stroke="#1b151e" stroke-width="3.8" stroke-linecap="round"/>
    <path d="M135 95 Q146 90 158 95" fill="none" stroke="#1b151e" stroke-width="3.8" stroke-linecap="round"/>
  `;s?c=`
      <path d="M82 91 L106 99" fill="none" stroke="#1b151e" stroke-width="4.5" stroke-linecap="round"/>
      <path d="M158 91 L134 99" fill="none" stroke="#1b151e" stroke-width="4.5" stroke-linecap="round"/>
    `:e?c=`
      <path d="M81 98 Q93 91 104 94" fill="none" stroke="#1b151e" stroke-width="3.8" stroke-linecap="round"/>
      <path d="M136 94 Q147 91 159 98" fill="none" stroke="#1b151e" stroke-width="3.8" stroke-linecap="round"/>
    `:i==="trader"&&(c=`
      <path d="M82 93 L105 96" fill="none" stroke="#1b151e" stroke-width="4" stroke-linecap="round"/>
      <path d="M135 95 Q147 89 158 93" fill="none" stroke="#1b151e" stroke-width="4" stroke-linecap="round"/>
    `);let h='<path d="M111 135 Q120 144 129 135" fill="none" stroke="#1b151e" stroke-width="3.6" stroke-linecap="round"/>';(o||i==="boss"||i==="vip"||i==="sales"||i==="streamer"||i==="promoter")&&(h=`
      <path d="M108 134 Q120 148 132 134 Z" fill="#f43f5e" stroke="#1b151e" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M112 140 Q120 145 128 140" fill="#fda4af"/>
    `),s?h='<path d="M109 143 Q120 132 131 143" fill="none" stroke="#1b151e" stroke-width="4" stroke-linecap="round"/>':e?h=`
      <rect x="106" y="134" width="28" height="10" rx="5" fill="#ffffff" stroke="#1b151e" stroke-width="3"/>
      <line x1="115" y1="134" x2="115" y2="144" stroke="#1b151e" stroke-width="2"/>
      <line x1="125" y1="134" x2="125" y2="144" stroke="#1b151e" stroke-width="2"/>
    `:i==="trader"&&(h='<path d="M110 137 Q122 142 133 132" fill="none" stroke="#1b151e" stroke-width="3.6" stroke-linecap="round"/>');let d="";i==="student"?d=`
      <g stroke="#1e293b" stroke-width="3" fill="rgba(186,230,253,0.22)">
        <circle cx="94" cy="114" r="16"/>
        <circle cx="146" cy="114" r="16"/>
        <line x1="110" y1="114" x2="130" y2="114"/>
      </g>
    `:i==="accountant"?d=`
      <g stroke="#d4b06a" stroke-width="2.8" fill="rgba(233,213,255,0.18)">
        <rect x="77" y="102" width="34" height="22" rx="8"/>
        <rect x="129" y="102" width="34" height="22" rx="8"/>
        <line x1="111" y1="113" x2="129" y2="113"/>
      </g>
    `:i==="appraiser"?d=`
      <g>
        <circle cx="146" cy="114" r="18" fill="rgba(56,189,248,0.26)" stroke="#eab308" stroke-width="4"/>
        <line x1="164" y1="118" x2="174" y2="146" stroke="#eab308" stroke-width="2.4" stroke-dasharray="3 2"/>
      </g>
    `:i==="vip"&&!n&&(d=`
      <g>
        <rect x="76" y="102" width="36" height="22" rx="7" fill="rgba(20,16,12,0.88)" stroke="#d4b06a" stroke-width="3.2"/>
        <rect x="128" y="102" width="36" height="22" rx="7" fill="rgba(20,16,12,0.88)" stroke="#d4b06a" stroke-width="3.2"/>
        <line x1="112" y1="111" x2="128" y2="111" stroke="#d4b06a" stroke-width="3.2"/>
        <line x1="82" y1="106" x2="92" y2="120" stroke="rgba(255,235,170,0.45)" stroke-width="3" stroke-linecap="round"/>
        <line x1="134" y1="106" x2="144" y2="120" stroke="rgba(255,235,170,0.45)" stroke-width="3" stroke-linecap="round"/>
      </g>
    `);let u=`<ellipse cx="120" cy="96" rx="58" ry="52" fill="${a.hair}" stroke="#161218" stroke-width="3.8"/>`,m=`
    <path d="M63 102 C60 56, 95 40, 124 43 C156 40, 180 60, 177 102 C168 82, 155 77, 144 88 C134 72, 118 70, 106 86 C94 74, 78 78, 63 102 Z"
          fill="${a.hair}" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
    <path d="M84 62 Q120 50 154 64" fill="none" stroke="${a.hairHi}" stroke-width="5" stroke-linecap="round" opacity="0.75"/>
  `;i==="boss"?m=`
      <path d="M62 100 C58 54, 88 35, 124 38 L134 26 L140 40 C166 44, 182 64, 177 100 C166 78, 150 75, 138 84 C124 68, 104 72, 94 87 C82 75, 70 82, 62 100 Z"
            fill="${a.hair}" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M85 58 Q122 44 156 59" fill="none" stroke="${a.hairHi}" stroke-width="5.5" stroke-linecap="round" opacity="0.8"/>
    `:i==="trader"?m=`
      <path d="M62 94 C64 52, 176 52, 178 94 Z" fill="#d97706" stroke="#161218" stroke-width="3.8"/>
      <path d="M168 84 L204 90 C206 96, 198 100, 172 96 Z" fill="#b45309" stroke="#161218" stroke-width="3.5"/>
      <rect x="98" y="72" width="44" height="12" rx="5" fill="#1e293b" stroke="#161218" stroke-width="2.5"/>
      <path d="M64 94 L176 94" stroke="#161218" stroke-width="4"/>
    `:i==="scammer"?m=`
      <path d="M58 104 L52 88 L64 84 L58 64 L76 66 L84 44 L104 54 L122 36 L136 52 L158 43 L164 64 L182 66 L174 84 L184 98 C168 82, 150 82, 138 90 C124 76, 108 78, 96 90 C82 80, 68 86, 58 104 Z"
            fill="${a.hair}" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
    `:i==="sales"?u=`
      <ellipse cx="120" cy="96" rx="58" ry="52" fill="${a.hair}" stroke="#161218" stroke-width="3.8"/>
      <path d="M166 78 C196 76, 204 118, 184 144 C172 132, 168 110, 166 78 Z" fill="${a.hair}" stroke="#161218" stroke-width="3.4"/>
      <circle cx="170" cy="80" r="8" fill="#eab308" stroke="#161218" stroke-width="2.4"/>
    `:i==="streamer"?(u=`
      <ellipse cx="120" cy="96" rx="58" ry="52" fill="${a.hair}" stroke="#161218" stroke-width="3.8"/>
      <ellipse cx="52" cy="112" rx="16" ry="30" fill="${a.hair}" stroke="#161218" stroke-width="3.4"/>
      <ellipse cx="188" cy="112" rx="16" ry="30" fill="${a.hair}" stroke="#161218" stroke-width="3.4"/>
    `,m+=`
      <path d="M56 96 A64 56 0 0 1 184 96" fill="none" stroke="#f472b6" stroke-width="8" stroke-linecap="round"/>
      <rect x="46" y="92" width="16" height="28" rx="7" fill="#ec4899" stroke="#161218" stroke-width="3"/>
      <rect x="178" y="92" width="16" height="28" rx="7" fill="#ec4899" stroke="#161218" stroke-width="3"/>
    `):i==="tech"?m+=`
      <rect x="64" y="64" width="112" height="14" rx="6" fill="#0284c7" stroke="#161218" stroke-width="3"/>
      <circle cx="120" cy="71" r="9" fill="#bae6fd" stroke="#161218" stroke-width="2.8"/>
    `:i==="promoter"?m=`
      <path d="M60 92 C64 46, 176 46, 180 92 Z" fill="#ea580c" stroke="#161218" stroke-width="3.8"/>
      <path d="M72 90 Q120 78 196 92 C194 100, 170 100, 72 92 Z" fill="#facc15" stroke="#161218" stroke-width="3.4"/>
      <text x="118" y="77" font-size="16" font-weight="900" fill="#fffbeb" text-anchor="middle" font-family="Montserrat,sans-serif">ZP</text>
    `:i==="accountant"?u=`
      <circle cx="120" cy="36" r="20" fill="${a.hair}" stroke="#161218" stroke-width="3.6"/>
      <path d="M102 44 L138 44" stroke="#eab308" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="120" cy="96" rx="57" ry="51" fill="${a.hair}" stroke="#161218" stroke-width="3.8"/>
    `:i==="guard"&&(m=`
      <path d="M58 88 L66 52 L174 52 L182 88 Z" fill="#172554" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M62 88 Q120 98 178 88 L174 80 L66 80 Z" fill="#09090b" stroke="#161218" stroke-width="3"/>
      <polygon points="120,58 124,67 133,68 126,74 128,82 120,77 112,82 114,74 107,68 116,67" fill="#facc15"/>
    `);let g="";i==="boss"?g=`
      <!-- Áo sơ mi trắng + Gile đen viền vàng ZP -->
      <path d="M74 156 L166 156 L176 232 L64 232 Z" fill="#f8fafc" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M84 156 L108 192 L120 174 L132 192 L156 156 L166 232 L74 232 Z" fill="#181920" stroke="#161218" stroke-width="3.6" stroke-linejoin="round"/>
      <path d="M84 156 L108 192 L120 232 M156 156 L132 192 L120 232" fill="none" stroke="#d4b06a" stroke-width="3"/>
      <!-- Cà vạt vàng kim -->
      <polygon points="116,158 124,158 126,184 120,192 114,184" fill="#d4b06a" stroke="#161218" stroke-width="2.4"/>
      <!-- Huy hiệu chữ Z -->
      <circle cx="144" cy="186" r="8" fill="#0b0b0d" stroke="#d4b06a" stroke-width="2.2"/>
      <path d="M140 183 L148 183 L140 189 L148 189" fill="none" stroke="#d4b06a" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      <!-- Tay cầm kính lúp vàng -->
      <g transform="translate(158, 152) rotate(-14)">
        <line x1="12" y1="36" x2="12" y2="62" stroke="#92400e" stroke-width="8" stroke-linecap="round"/>
        <line x1="12" y1="36" x2="12" y2="62" stroke="#d4b06a" stroke-width="4" stroke-linecap="round"/>
        <circle cx="12" cy="18" r="20" fill="rgba(56,189,248,0.28)" stroke="#d4b06a" stroke-width="5"/>
        <circle cx="12" cy="18" r="20" fill="none" stroke="#161218" stroke-width="2.2"/>
        <path d="M3 10 Q10 4 19 8" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <circle cx="8" cy="48" r="10" fill="${a.skin}" stroke="#161218" stroke-width="3.2"/>
      </g>
    `:i==="student"?g=`
      <!-- Hoodie xanh sinh viên + Quai balo -->
      <path d="M70 158 L170 158 L180 232 L60 232 Z" fill="#60a5fa" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <ellipse cx="120" cy="160" rx="26" ry="10" fill="#93c5fd" stroke="#161218" stroke-width="3"/>
      <path d="M78 158 L74 232 M162 158 L166 232" stroke="#1e293b" stroke-width="9" stroke-linecap="round"/>
      <line x1="110" y1="168" x2="110" y2="192" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <line x1="130" y1="168" x2="130" y2="192" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
      <!-- Hai tay ôm điện thoại cũ -->
      <rect x="104" y="182" width="32" height="44" rx="6" fill="#1e293b" stroke="#161218" stroke-width="3"/>
      <circle cx="101" cy="204" r="9" fill="${a.skin}" stroke="#161218" stroke-width="3"/>
      <circle cx="139" cy="204" r="9" fill="${a.skin}" stroke="#161218" stroke-width="3"/>
    `:i==="trader"?g=`
      <!-- Áo khoác thợ buôn + Túi đeo chéo nhét điện thoại -->
      <path d="M70 158 L170 158 L178 232 L62 232 Z" fill="#334155" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <polygon points="106,158 134,158 126,232 114,232" fill="#f59e0b"/>
      <!-- Dây đeo chéo & túi ngực -->
      <line x1="76" y1="158" x2="164" y2="226" stroke="#0f172a" stroke-width="11"/>
      <rect x="96" y="178" width="48" height="32" rx="7" fill="#1e293b" stroke="#d4b06a" stroke-width="2.8"/>
      <rect x="104" y="168" width="14" height="16" rx="3" fill="#38bdf8" stroke="#161218" stroke-width="2.2"/>
      <rect x="122" y="166" width="14" height="18" rx="3" fill="#f43f5e" stroke="#161218" stroke-width="2.2"/>
    `:i==="vip"?g=`
      <!-- Vest Đại Gia Đỏ Rượu Vang + Thẻ VIP Đen -->
      <path d="M68 156 L172 156 L182 232 L58 232 Z" fill="#6b1229" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <polygon points="98,156 142,156 120,204" fill="#18181b" stroke="#d4b06a" stroke-width="2.5"/>
      <circle cx="120" cy="174" r="6" fill="#eab308"/>
      <polygon points="144,182 156,176 158,188" fill="#eab308" stroke="#161218" stroke-width="2"/>
      <!-- Tay đeo đồng hồ vàng cầm thẻ VIP -->
      <g transform="translate(56, 174) rotate(-10)">
        <rect x="0" y="0" width="38" height="24" rx="4" fill="#09090b" stroke="#d4b06a" stroke-width="2.8"/>
        <text x="19" y="16" font-size="10" font-weight="900" fill="#d4b06a" text-anchor="middle" font-family="Montserrat,sans-serif">VIP</text>
        <circle cx="24" cy="26" r="9" fill="${a.skin}" stroke="#161218" stroke-width="3"/>
        <rect x="18" y="31" width="14" height="6" rx="2" fill="#eab308" stroke="#161218" stroke-width="2"/>
      </g>
    `:i==="scammer"?g=`
      <!-- Áo thun khách thuốc máy + cầm máy nứt kính -->
      <path d="M72 158 L168 158 L176 232 L64 232 Z" fill="#52525b" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 158 Q120 176 144 158" fill="#ef4444" stroke="#161218" stroke-width="3"/>
      <g transform="translate(102, 178) rotate(8)">
        <rect x="0" y="0" width="32" height="46" rx="6" fill="#1e293b" stroke="#161218" stroke-width="3"/>
        <path d="M6 8 L18 20 L12 28 M18 20 L27 16" fill="none" stroke="#94a3b8" stroke-width="2"/>
      </g>
      <circle cx="96" cy="202" r="9" fill="${a.skin}" stroke="#161218" stroke-width="3"/>
      <circle cx="142" cy="204" r="9" fill="${a.skin}" stroke="#161218" stroke-width="3"/>
    `:i==="sales"?g=`
      <!-- Thảo Vy: Blazer Ngọc Lam + Thẻ Tên Vàng + Cầm Máy Tư Vấn -->
      <path d="M72 158 L168 158 L178 232 L62 232 Z" fill="#0d9488" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <polygon points="104,158 136,158 120,196" fill="#f8fafc" stroke="#161218" stroke-width="2.6"/>
      <rect x="136" y="176" width="20" height="14" rx="3" fill="#fde047" stroke="#161218" stroke-width="2.2"/>
      <g transform="translate(68, 174) rotate(-8)">
        <rect x="0" y="0" width="26" height="42" rx="5" fill="#0f172a" stroke="#5eead4" stroke-width="2.6"/>
        <circle cx="22" cy="30" r="8.5" fill="${a.skin}" stroke="#161218" stroke-width="2.8"/>
      </g>
    `:i==="streamer"?g=`
      <!-- Ngọc Linh: Áo Idol Hồng Pastel + Micro Thu Âm & Tim Bay -->
      <path d="M72 158 L168 158 L178 232 L62 232 Z" fill="#ec4899" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M96 158 Q120 180 144 158" fill="#fdf2f8" stroke="#161218" stroke-width="2.8"/>
      <g transform="translate(148, 166) rotate(12)">
        <rect x="6" y="16" width="8" height="32" rx="4" fill="#1e293b" stroke="#161218" stroke-width="2.5"/>
        <circle cx="10" cy="12" r="11" fill="#facc15" stroke="#161218" stroke-width="2.8"/>
        <circle cx="10" cy="34" r="8.5" fill="${a.skin}" stroke="#161218" stroke-width="2.8"/>
      </g>
    `:i==="appraiser"?g=`
      <!-- Chú Ba: Gile Xám Chì + Bảng Kẹp Hồ Sơ Kiểm Định -->
      <path d="M70 158 L170 158 L178 232 L62 232 Z" fill="#334155" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <polygon points="116,158 124,158 126,192 120,200 114,192" fill="#f59e0b" stroke="#161218" stroke-width="2.2"/>
      <g transform="translate(88, 174)">
        <rect x="0" y="0" width="44" height="52" rx="5" fill="#fef3c7" stroke="#92400e" stroke-width="3"/>
        <rect x="12" y="-4" width="20" height="8" rx="3" fill="#eab308" stroke="#161218" stroke-width="2"/>
        <line x1="9" y1="16" x2="35" y2="16" stroke="#b45309" stroke-width="2.6"/>
        <line x1="9" y1="26" x2="30" y2="26" stroke="#16a34a" stroke-width="2.6"/>
      </g>
    `:i==="promoter"?g=`
      <!-- Tuấn Kiệt: Áo Polo Cam Năng Động + Loa Phóng Thanh Rao Khách -->
      <path d="M70 158 L170 158 L178 232 L62 232 Z" fill="#ea580c" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <path d="M98 158 L120 178 L142 158" fill="#facc15" stroke="#161218" stroke-width="2.6"/>
      <g transform="translate(136, 158) rotate(-16)">
        <polygon points="0,24 38,8 38,44 0,32" fill="#fef08a" stroke="#161218" stroke-width="3" stroke-linejoin="round"/>
        <rect x="34" y="6" width="8" height="40" rx="3" fill="#ef4444" stroke="#161218" stroke-width="2.5"/>
        <circle cx="8" cy="38" r="8.5" fill="${a.skin}" stroke="#161218" stroke-width="2.8"/>
      </g>
    `:i==="accountant"?g=`
      <!-- Mai Anh: Vest Tím Hoàng Gia + Sổ Quỹ Bìa Vàng -->
      <path d="M72 158 L168 158 L178 232 L62 232 Z" fill="#581c87" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <polygon points="104,158 136,158 120,194" fill="#faf5ff" stroke="#d4b06a" stroke-width="2.4"/>
      <g transform="translate(92, 176) rotate(-5)">
        <rect x="0" y="0" width="42" height="50" rx="5" fill="#1e1b4b" stroke="#eab308" stroke-width="3"/>
        <text x="21" y="30" font-size="16" font-weight="900" fill="#fde047" text-anchor="middle" font-family="Montserrat,sans-serif">₫</text>
      </g>
    `:i==="guard"?g=`
      <!-- Chú Bảo Vệ: Quân Phục Xanh Đen Cầu Vai Vàng + Huy Hiệu Khiên -->
      <path d="M68 158 L172 158 L180 232 L60 232 Z" fill="#1e3a8a" stroke="#161218" stroke-width="3.8" stroke-linejoin="round"/>
      <rect x="66" y="156" width="24" height="9" rx="4" fill="#eab308" stroke="#161218" stroke-width="2.4"/>
      <rect x="150" y="156" width="24" height="9" rx="4" fill="#eab308" stroke="#161218" stroke-width="2.4"/>
      <polygon points="142,178 156,178 154,194 149,200 144,194" fill="#facc15" stroke="#161218" stroke-width="2.2"/>
    `:g=`
      <!-- Minh Khôi: Kỹ Sư Bo Mạch + Tạp Dề ESD & Mỏ Hàn Nhiệt -->
      <path d="M72 158 L168 158 L176 232 L64 232 Z" fill="#1d4ed8" stroke="#161218" stroke-width="3.8"/>
      <rect x="88" y="168" width="64" height="64" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2.6"/>
      <g transform="translate(148, 162) rotate(18)">
        <rect x="4" y="18" width="9" height="28" rx="4" fill="#f59e0b" stroke="#161218" stroke-width="2.4"/>
        <polygon points="6,18 11,18 9,2" fill="#94a3b8" stroke="#161218" stroke-width="2"/>
      </g>
    `;const v=e?`
    <g class="chibi-sweat">
      <path d="M166 78 C166 78, 175 91, 175 97 A7 7 0 1 1 161 97 C161 91, 166 78, 166 78 Z" fill="#38bdf8" stroke="#161218" stroke-width="2.4"/>
      ${n?'<path d="M66 90 C66 90, 73 101, 73 106 A5.5 5.5 0 1 1 61 106 C61 101, 66 90, 66 90 Z" fill="#38bdf8" stroke="#161218" stroke-width="2.2"/>':""}
    </g>
  `:"",p=s?`
    <g stroke="#ef4444" stroke-width="3.5" stroke-linecap="round" fill="none">
      <path d="M158 62 Q165 69 158 76 M172 62 Q165 69 172 76"/>
    </g>
  `:"";return`
    <svg viewBox="0 0 240 236" class="chibi-svg mood-${t}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="glow-${i}" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stop-color="${a.glow}"/>
          <stop offset="100%" stop-color="rgba(0,0,0,0)"/>
        </radialGradient>
      </defs>
      <circle cx="120" cy="122" r="106" fill="url(#glow-${i})"/>
      <g class="chibi-bob-group">
        ${u}
        <!-- Cổ -->
        <rect x="108" y="144" width="24" height="20" rx="6" fill="${a.skinSh}" stroke="#161218" stroke-width="3.2"/>
        ${g}
        <!-- Tai -->
        <circle cx="64" cy="116" r="11" fill="${a.skin}" stroke="#161218" stroke-width="3.4"/>
        <circle cx="176" cy="116" r="11" fill="${a.skin}" stroke="#161218" stroke-width="3.4"/>
        <!-- Khuôn mặt Chibi bầu bĩnh -->
        <rect x="66" y="64" width="108" height="90" rx="44" fill="${a.skin}" stroke="#161218" stroke-width="3.8"/>
        <!-- Má hồng -->
        <ellipse cx="81" cy="127" rx="9" ry="5" fill="#fb7185" opacity="${e?"0.45":"0.32"}"/>
        <ellipse cx="159" cy="127" rx="9" ry="5" fill="#fb7185" opacity="${e?"0.45":"0.32"}"/>
        ${l}
        ${c}
        ${h}
        ${d}
        ${m}
        ${v}
        ${p}
      </g>
    </svg>
  `}function md(i,t=[],e=!1){const n=i.model,s=new Set(t),o=s.has("cracked_glass"),r=s.has("fake_screen"),a=s.has("blur_camera"),l=s.has("weak_battery"),c=s.has("face_sensor"),h=s.has("charging_port"),d=s.has("opened_screws"),u=s.has("hidden_account"),m=n.name.length>21?n.name.slice(0,20)+"…":n.name;let g="";const v=[[56,52],[56,82],[84,67],[84,95]];for(let p=0;p<(n.cams||2);p++){const[f,y]=v[p];g+=`
      <circle cx="${f}" cy="${y}" r="11.5" fill="#080b11" stroke="${a?"#ef4444":n.accent}" stroke-width="2.5"/>
      <circle cx="${f}" cy="${y}" r="6" fill="${a?"#94a3b8":"#1d4ed8"}"/>
      <circle cx="${f-2}" cy="${y-2}" r="2.2" fill="#ffffff" opacity="${a?"0.2":"0.9"}"/>
    `}return`
    <svg viewBox="0 0 220 380" class="phone-2d-svg" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="frameMetal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${n.accent}"/>
          <stop offset="50%" stop-color="${n.bodyColor}"/>
          <stop offset="100%" stop-color="${n.accent}"/>
        </linearGradient>
        <linearGradient id="scrGradHD" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${e?"#051521":r?"#59163c":"#1b2848"}"/>
          <stop offset="52%" stop-color="${e?"#071b26":r?"#3b1029":"#0f172a"}"/>
          <stop offset="100%" stop-color="${e?"#041017":n.bodyColor}"/>
        </linearGradient>
        <linearGradient id="glassGlare" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="rgba(255,255,255,0.16)"/>
          <stop offset="35%" stop-color="rgba(255,255,255,0.02)"/>
          <stop offset="100%" stop-color="rgba(255,255,255,0)"/>
        </linearGradient>
      </defs>

      <!-- Phím vật lý bên sườn máy -->
      <rect x="15" y="88" width="4" height="26" rx="2" fill="${n.accent}"/>
      <rect x="15" y="122" width="4" height="26" rx="2" fill="${n.accent}"/>
      <rect x="201" y="106" width="4" height="38" rx="2" fill="${n.accent}"/>

      <!-- Khung viền Titan vát cạnh 2 lớp -->
      <rect x="19" y="10" width="182" height="360" rx="31" fill="url(#frameMetal)"/>
      <rect x="23" y="14" width="174" height="352" rx="28" fill="${n.bodyColor}"/>
      <rect x="27" y="18" width="166" height="344" rx="24" fill="url(#scrGradHD)" stroke="#07090e" stroke-width="2.5"/>

      ${e?`
        <!-- CHẾ ĐỘ X-QUANG NỘI THẤT BO MẠCH & LINH KIỆN BÊN TRONG -->
        <g opacity="0.95">
          <!-- Lưới X-Ray -->
          <path d="M35 90 H185 M35 160 H185 M35 230 H185 M35 300 H185 M85 25 V355 M135 25 V355" stroke="rgba(56,189,248,0.12)" stroke-width="1"/>
          <!-- Bo mạch chủ chữ L (Logic Board) -->
          <path d="M114 38 H178 V215 H140 V125 H114 Z" fill="#0d3b2e" stroke="#10b981" stroke-width="2"/>
          <rect x="126" y="64" width="38" height="38" rx="5" fill="#111827" stroke="#f5d487" stroke-width="1.8"/>
          <text x="145" y="86" fill="#f5d487" font-size="7.5" font-weight="900" text-anchor="middle">ZP CHIP</text>
          <!-- Đường mạch đồng -->
          <path d="M145 102 V155 L164 172 V202 M122 50 H170" fill="none" stroke="#34d399" stroke-width="1.4"/>

          <!-- Viên Pin Lithium-Ion & Vòng từ MagSafe -->
          <rect x="38" y="124" width="94" height="186" rx="10"
                fill="${l?"rgba(220,38,38,0.34)":"rgba(15,23,42,0.88)"}"
                stroke="${l?"#ef4444":"#38bdf8"}" stroke-width="2.4"/>
          <circle cx="85" cy="214" r="32" fill="none" stroke="${l?"#f87171":"rgba(56,189,248,0.45)"}" stroke-width="5"/>
          <text x="85" y="150" fill="${l?"#fca5a5":"#7dd3fc"}" font-size="9" font-weight="900" text-anchor="middle">
            ${l?"⚠ PIN PHỒNG 71%":"LI-ION 5000mAh"}
          </text>
          <text x="85" y="218" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">
            ${l?"BẢO TRÌ!":"100% ZIN"}
          </text>

          <!-- Cụm Bo Sạc Đáy (Charging Sub-board) -->
          <rect x="44" y="320" width="132" height="24" rx="6" fill="#132a3e" stroke="${h?"#ef4444":"#38bdf8"}" stroke-width="1.8"/>
        </g>
      `:`
        <!-- CHẾ ĐỘ MẶT TRƯỚC MÀN HÌNH ĐẸP SẮC NÉT -->
        <circle cx="110" cy="186" r="64" fill="${n.accent}" opacity="0.09"/>
        <circle cx="110" cy="186" r="42" fill="none" stroke="${n.accent}" stroke-width="1.5" stroke-dasharray="5 5" opacity="0.45"/>

        <text x="110" y="92" fill="rgba(255,255,255,0.92)" font-family="Montserrat,sans-serif" font-size="28" font-weight="900" text-anchor="middle">11:48</text>
        <text x="110" y="110" fill="rgba(255,255,255,0.55)" font-size="8.5" font-weight="800" text-anchor="middle">5G • ZELDA DIAGNOSTIC</text>
        <text x="110" y="152" fill="#f8fafc" font-size="10" font-weight="800" text-anchor="middle">${m}</text>

        <!-- Widget Pin nhanh trên màn hình -->
        <g transform="translate(75, 174)">
          <rect x="0" y="0" width="66" height="28" rx="7" fill="rgba(0,0,0,0.5)" stroke="${l?"#ef4444":"#34d399"}" stroke-width="2.2"/>
          <rect x="66" y="8" width="4" height="12" rx="2" fill="${l?"#ef4444":"#34d399"}"/>
          <rect x="4" y="4" width="${l?"34":"58"}" height="20" rx="4" fill="${l?"#ef4444":"#22c55e"}" opacity="0.85"/>
          <text x="33" y="18" fill="#ffffff" font-size="10" font-weight="900" text-anchor="middle">${l?"71% CHAI":"PIN TỐT"}</text>
        </g>

        <!-- Lớp bóng kính chéo sang trọng -->
        <polygon points="30,20 125,20 45,280 30,280" fill="url(#glassGlare)"/>
      `}

      <!-- Đảo Cụm Camera -->
      <rect x="38" y="34" width="64" height="${(n.cams||2)>2?"80":"66"}" rx="16"
            fill="rgba(8,11,18,0.65)" stroke="${a?"#ef4444":"rgba(255,255,255,0.2)"}" stroke-width="2"/>
      ${g}

      <!-- Cụm Cảm biến FaceID / Dynamic Island -->
      <rect x="82" y="26" width="56" height="14" rx="7" fill="#05070b" stroke="${c?"#ef4444":"rgba(255,255,255,0.22)"}" stroke-width="2"/>
      ${c?'<text x="110" y="54" fill="#fca5a5" font-size="9.5" font-weight="900" text-anchor="middle">⚠ LỖI FACE ID</text>':""}

      ${r?`
        <rect x="29" y="116" width="162" height="54" fill="rgba(244,63,94,0.24)"/>
        <line x1="62" y1="22" x2="62" y2="356" stroke="#fb7185" stroke-width="1.8" opacity="0.75"/>
        <text x="110" y="136" fill="#fecdd3" font-size="10.5" font-weight="900" text-anchor="middle">⚠ MÀN LÔ SỌC ÁM</text>
      `:""}

      ${u?`
        <g transform="translate(44, 240)">
          <rect x="0" y="0" width="132" height="34" rx="9" fill="rgba(220,38,38,0.34)" stroke="#ef4444" stroke-width="2.2"/>
          <text x="66" y="21" fill="#fef2f2" font-size="10.5" font-weight="900" text-anchor="middle">🔒 DÍNH TÀI KHOẢN ẨN</text>
        </g>
      `:""}

      ${o?`
        <g stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.94">
          <path d="M188 44 L150 86 L174 118 M150 86 L118 76 M150 86 L136 122 M168 65 L191 75"/>
          <circle cx="154" cy="84" r="20" fill="rgba(239,68,68,0.18)" stroke="#ef4444" stroke-width="2" stroke-dasharray="4 3"/>
        </g>
      `:""}

      <!-- Cổng sạc & 2 Ốc Pentalobe Đáy -->
      <rect x="91" y="346" width="38" height="8" rx="4" fill="#090b10" stroke="${h?"#ef4444":"#64748b"}" stroke-width="2.2"/>
      <circle cx="74" cy="350" r="5" fill="${d?"#ef4444":"#94a3b8"}" stroke="#090b10" stroke-width="1.5"/>
      <circle cx="146" cy="350" r="5" fill="${d?"#ef4444":"#94a3b8"}" stroke="#090b10" stroke-width="1.5"/>
    </svg>
  `}function Bc(i,t=1,e=[!1,!1,!1,!1],n=new Set,s=0){const o=i.model,r=new Set(i.defects),a=u=>r.has(u)&&!n.has(u),l=u=>r.has(u)&&n.has(u),c=(u,m)=>a(u)?"rgba(239,68,68,0.38)":l(u)?"rgba(34,197,94,0.34)":m,h=(u,m)=>a(u)?"#ef4444":l(u)?"#4ade80":m,d=24+s/100*326;return`
    <svg viewBox="0 0 260 380" class="teardown-phone-svg" xmlns="http://www.w3.org/2000/svg">
      <!-- Kẹp giữ máy kim loại trên thảm kỹ thuật -->
      <rect x="14" y="172" width="232" height="36" rx="6" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <rect x="8" y="180" width="14" height="20" rx="3" fill="#f59e0b"/>
      <rect x="238" y="180" width="14" height="20" rx="3" fill="#f59e0b"/>

      <!-- Khung sườn nhôm của máy -->
      <rect x="36" y="14" width="188" height="352" rx="28" fill="#141923" stroke="${o.accent}" stroke-width="4"/>

      ${t===1?`
        <!-- BƯỚC 1: MẶT LƯNG / KHUNG ĐÁY CHỜ MỞ 4 CON ỐC CHỐT -->
        <rect x="43" y="21" width="174" height="338" rx="23" fill="${o.bodyColor}" stroke="#334155" stroke-width="2"/>
        <circle cx="130" cy="186" r="36" fill="none" stroke="${o.accent}" stroke-width="2" opacity="0.4"/>
        <text x="130" y="190" fill="#e2e8f0" font-size="11" font-weight="900" text-anchor="middle">THÁO 4 ỐC CHỐT</text>
        <text x="130" y="208" fill="#94a3b8" font-size="9" font-weight="700" text-anchor="middle">Bấm trực tiếp vào 4 ốc sáng vàng</text>
      `:t===2?`
        <!-- BƯỚC 2: NỘI THẤT BO MẠCH ĐÃ MỞ NẮP — BẤM TRỰC TIẾP VÀO LINH KIỆN ĐỎ ĐỂ THAY! -->
        <rect x="43" y="21" width="174" height="338" rx="22" fill="#09111a"/>

        <!-- 1. Dải cáp Cảm biến FaceID (Đỉnh máy) -->
        <g class="svg-part-node ${a("face_sensor")?"clickable-err":""}" data-part="face_sensor">
          <rect x="78" y="28" width="104" height="24" rx="7" fill="${c("face_sensor","#142638")}" stroke="${h("face_sensor","#38bdf8")}" stroke-width="2.4"/>
          <text x="130" y="44" fill="#ffffff" font-size="8.5" font-weight="900" text-anchor="middle">
            ${a("face_sensor")?"⚠ CÁP FACE ID HỎNG":l("face_sensor")?"✓ FACE ID ZIN":"CÁP FACE ID"}
          </text>
        </g>

        <!-- 2. Cụm Camera Chống Rung (Góc trên trái) -->
        <g class="svg-part-node ${a("blur_camera")?"clickable-err":""}" data-part="blur_camera">
          <rect x="50" y="60" width="74" height="66" rx="12" fill="${c("blur_camera","#172030")}" stroke="${h("blur_camera","#64748b")}" stroke-width="2.4"/>
          <circle cx="72" cy="82" r="10" fill="#090d14" stroke="${o.accent}" stroke-width="2"/>
          <circle cx="72" cy="106" r="10" fill="#090d14" stroke="${o.accent}" stroke-width="2"/>
          <text x="87" y="121" fill="#ffffff" font-size="8" font-weight="900" text-anchor="middle">
            ${a("blur_camera")?"⚠ CAM MỜ":l("blur_camera")?"✓ CAM ZIN":"CAMERA"}
          </text>
        </g>

        <!-- 3. Bo Mạch Chủ & IC Tài Khoản (Góc trên-giữa phải) -->
        <g class="svg-part-node ${a("hidden_account")?"clickable-err":""}" data-part="hidden_account">
          <rect x="132" y="60" width="76" height="118" rx="10" fill="${c("hidden_account","#0d3629")}" stroke="${h("hidden_account","#10b981")}" stroke-width="2.4"/>
          <rect x="145" y="78" width="50" height="44" rx="6" fill="#111827" stroke="#f5d487" stroke-width="1.8"/>
          <text x="170" y="103" fill="#f5d487" font-size="8.5" font-weight="900" text-anchor="middle">
            ${a("hidden_account")?"🔒 KHÓA IC":l("hidden_account")?"✓ SẠCH IC":"MAIN ZP"}
          </text>
        </g>

        <!-- 4. Viên Pin Lithium Dung Lượng Cao (Khối lớn bên trái-dưới) -->
        <g class="svg-part-node ${a("weak_battery")?"clickable-err":""}" data-part="weak_battery">
          <rect x="50" y="134" width="76" height="176" rx="10" fill="${c("weak_battery","#162336")}" stroke="${h("weak_battery","#38bdf8")}" stroke-width="2.5"/>
          <circle cx="88" cy="220" r="24" fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="4"/>
          <text x="88" y="218" fill="#ffffff" font-size="9.5" font-weight="900" text-anchor="middle">
            ${a("weak_battery")?"⚠ PIN 71%":l("weak_battery")?"✓ PIN 100%":"PIN ZIN"}
          </text>
          <text x="88" y="233" fill="#cbd5e1" font-size="7.5" font-weight="800" text-anchor="middle">LITHIUM</text>
        </g>

        <!-- 5. Module Tấm Kính / Màn Hình OLED (Góc dưới phải) -->
        <g class="svg-part-node ${a("cracked_glass")||a("fake_screen")?"clickable-err":""}" data-part="${a("fake_screen")?"fake_screen":"cracked_glass"}">
          <rect x="132" y="186" width="76" height="124" rx="10"
                fill="${a("cracked_glass")||a("fake_screen")?"rgba(239,68,68,0.38)":l("cracked_glass")||l("fake_screen")?"rgba(34,197,94,0.34)":"#1a2438"}"
                stroke="${a("cracked_glass")||a("fake_screen")?"#ef4444":l("cracked_glass")||l("fake_screen")?"#4ade80":"#6366f1"}" stroke-width="2.4"/>
          <text x="170" y="246" fill="#ffffff" font-size="8.5" font-weight="900" text-anchor="middle">
            ${a("fake_screen")?"⚠ MÀN LÔ":a("cracked_glass")?"⚠ KÍNH NỨT":l("cracked_glass")||l("fake_screen")?"✓ MÀN ZIN":"CÁP MÀN"}
          </text>
        </g>

        <!-- 6. Cụm Chân Sạc Type-C & Ron Ốc Đáy -->
        <g class="svg-part-node ${a("charging_port")||a("opened_screws")?"clickable-err":""}" data-part="${a("charging_port")?"charging_port":"opened_screws"}">
          <rect x="52" y="318" width="156" height="32" rx="8"
                fill="${a("charging_port")||a("opened_screws")?"rgba(239,68,68,0.38)":l("charging_port")||l("opened_screws")?"rgba(34,197,94,0.34)":"#142638"}"
                stroke="${a("charging_port")||a("opened_screws")?"#ef4444":l("charging_port")||l("opened_screws")?"#4ade80":"#38bdf8"}" stroke-width="2.4"/>
          <text x="130" y="338" fill="#ffffff" font-size="9" font-weight="900" text-anchor="middle">
            ${a("charging_port")?"⚠ SẠC LỎNG":a("opened_screws")?"⚠ RON & ỐC TOÉT":"✓ CỤM SẠC & RON ZIN"}
          </text>
        </g>
      `:`
        <!-- BƯỚC 3: ÉP KÍNH CHÂN KHÔNG ÁP SUẤT & PHỦ KEO KHÁNG NƯỚC -->
        <rect x="43" y="21" width="174" height="338" rx="23" fill="#101a2e"/>
        <!-- Phần màn hình đã được thanh nhiệt ép sáng bóng -->
        <clipPath id="lamClip">
          <rect x="43" y="21" width="174" height="${Math.max(4,s/100*338)}" rx="23"/>
        </clipPath>
        <g clip-path="url(#lamClip)">
          <rect x="43" y="21" width="174" height="338" rx="23" fill="#17384c"/>
          <polygon points="45,21 150,21 65,340 45,340" fill="rgba(255,255,255,0.18)"/>
          <text x="130" y="185" fill="#4ade80" font-size="14" font-weight="900" text-anchor="middle">✨ ZIN ÁP SUẤT ✨</text>
        </g>

        <!-- Thanh Trục Lăn Laser Nhiệt quét ngang thân máy -->
        <rect x="28" y="${d-6}" width="204" height="12" rx="6" fill="#38bdf8" stroke="#ffffff" stroke-width="2"/>
        <rect x="36" y="${d-14}" width="188" height="28" fill="rgba(56,189,248,0.22)"/>
      `}
    </svg>
  `}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const nc="170",Fu=0,Uc=1,zu=2,gd=1,vd=2,$n=3,pi=0,Ke=1,cn=2,ui=0,gs=1,ao=2,Oc=3,Fc=4,Hu=5,Ei=100,Gu=101,$u=102,Vu=103,Wu=104,Ku=200,Xu=201,qu=202,Yu=203,ja=204,Qa=205,Zu=206,ju=207,Qu=208,Ju=209,tf=210,ef=211,nf=212,sf=213,of=214,Ja=0,tl=1,el=2,ws=3,nl=4,il=5,sl=6,ol=7,yd=0,rf=1,af=2,fi=0,lf=1,cf=2,hf=3,xd=4,df=5,uf=6,ff=7,bd=300,Ss=301,Ts=302,rl=303,al=304,Dr=306,Qn=1e3,Li=1001,ll=1002,Tn=1003,pf=1004,wo=1005,kn=1006,$r=1007,Pi=1008,Jn=1009,_d=1010,Md=1011,lo=1012,ic=1013,Di=1014,Kn=1015,vo=1016,sc=1017,oc=1018,Es=1020,wd=35902,Sd=1021,Td=1022,Mn=1023,Ed=1024,Cd=1025,vs=1026,Cs=1027,Ad=1028,rc=1029,Ld=1030,ac=1031,lc=1033,sr=33776,or=33777,rr=33778,ar=33779,cl=35840,hl=35841,dl=35842,ul=35843,fl=36196,pl=37492,ml=37496,gl=37808,vl=37809,yl=37810,xl=37811,bl=37812,_l=37813,Ml=37814,wl=37815,Sl=37816,Tl=37817,El=37818,Cl=37819,Al=37820,Ll=37821,lr=36492,Pl=36494,Rl=36495,Pd=36283,kl=36284,Il=36285,Nl=36286,mf=3200,gf=3201,Rd=0,vf=1,hi="",we="srgb",Is="srgb-linear",Br="linear",fe="srgb",$i=7680,zc=519,yf=512,xf=513,bf=514,kd=515,_f=516,Mf=517,wf=518,Sf=519,Dl=35044,Hc="300 es",Xn=2e3,br=2001;class Ns{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Gc=1234567;const Js=Math.PI/180,co=180/Math.PI;function Yn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function cc(i,t){return(i%t+t)%t}function Tf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ef(i,t,e){return i!==t?(e-i)/(t-i):0}function to(i,t,e){return(1-e)*i+e*t}function Cf(i,t,e,n){return to(i,t,1-Math.exp(-e*n))}function Af(i,t=1){return t-Math.abs(cc(i,t*2)-t)}function Lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Pf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kf(i,t){return i+Math.random()*(t-i)}function If(i){return i*(.5-Math.random())}function Nf(i){i!==void 0&&(Gc=i);let t=Gc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Df(i){return i*Js}function Bf(i){return i*co}function Uf(i){return(i&i-1)===0&&i!==0}function Of(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ff(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function zf(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),h=r((t+n)/2),d=o((t-n)/2),u=r((t-n)/2),m=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*h,l*d,l*u,a*c);break;case"YZY":i.set(l*u,a*h,l*d,a*c);break;case"ZXZ":i.set(l*d,l*u,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*m,a*c);break;case"YXY":i.set(l*m,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*m,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function bn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function he(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Fs={DEG2RAD:Js,RAD2DEG:co,generateUUID:Yn,clamp:Re,euclideanModulo:cc,mapLinear:Tf,inverseLerp:Ef,lerp:to,damp:Cf,pingpong:Af,smoothstep:Lf,smootherstep:Pf,randInt:Rf,randFloat:kf,randFloatSpread:If,seededRandom:Nf,degToRad:Df,radToDeg:Bf,isPowerOfTwo:Uf,ceilPowerOfTwo:Of,floorPowerOfTwo:Ff,setQuaternionFromProperEuler:zf,normalize:he,denormalize:bn};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Xt{constructor(t,e,n,s,o,r,a,l,c){Xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=o,h[5]=l,h[6]=n,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],v=s[0],p=s[3],f=s[6],y=s[1],_=s[4],x=s[7],C=s[2],T=s[5],A=s[8];return o[0]=r*v+a*y+l*C,o[3]=r*p+a*_+l*T,o[6]=r*f+a*x+l*A,o[1]=c*v+h*y+d*C,o[4]=c*p+h*_+d*T,o[7]=c*f+h*x+d*A,o[2]=u*v+m*y+g*C,o[5]=u*p+m*_+g*T,o[8]=u*f+m*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*a*c-n*o*h+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=h*r-a*c,u=a*l-h*o,m=c*o-r*l,g=e*d+n*u+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*c-h*n)*v,t[2]=(a*n-s*r)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*o-a*e)*v,t[6]=m*v,t[7]=(n*l-c*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vr=new Xt;function Id(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _r(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){const i=_r("canvas");return i.style.display="block",i}const $c={};function Ys(i){i in $c||($c[i]=!0,console.warn(i))}function Gf(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function $f(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Vf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:Is,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===fe&&(i.r=Zn(i.r),i.g=Zn(i.g),i.b=Zn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===fe&&(i.r=ys(i.r),i.g=ys(i.g),i.b=ys(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hi?Br:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Zn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Vc=[.64,.33,.3,.6,.15,.06],Wc=[.2126,.7152,.0722],Kc=[.3127,.329],Xc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qc=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Is]:{primaries:Vc,whitePoint:Kc,transfer:Br,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Wc,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:Vc,whitePoint:Kc,transfer:fe,toXYZ:Xc,fromXYZ:qc,luminanceCoefficients:Wc,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});let Vi;class Wf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Vi===void 0&&(Vi=_r("canvas")),Vi.width=t.width,Vi.height=t.height;const n=Vi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Vi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_r("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Zn(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Zn(e[n]/255)*255):e[n]=Zn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kf=0;class Nd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Wr(s[r].image)):o.push(Wr(s[r]))}else o=Wr(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Wr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Xf=0;class Xe extends Ns{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Li,s=Li,o=kn,r=Pi,a=Mn,l=Jn,c=Xe.DEFAULT_ANISOTROPY,h=hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Yn(),this.name="",this.source=new Nd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==bd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qn:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case ll:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qn:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case ll:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=bd;Xe.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,s=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],m=l[5],g=l[9],v=l[2],p=l[6],f=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const _=(c+1)/2,x=(m+1)/2,C=(f+1)/2,T=(h+u)/4,A=(d+v)/4,E=(g+p)/4;return _>x&&_>C?_<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(_),s=T/n,o=A/n):x>C?x<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(x),n=T/s,o=E/s):C<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),n=A/o,s=E/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-v)/y,this.z=(u-h)/y,this.w=Math.acos((c+m+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class qf extends Ns{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Xe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Nd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Bi extends qf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Dd extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Yf extends Xe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Tn,this.minFilter=Tn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class yo{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],h=n[s+2],d=n[s+3];const u=o[r+0],m=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=v;return}if(d!==v||l!==u||c!==m||h!==g){let p=1-a;const f=l*u+c*m+h*g+d*v,y=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const C=Math.sqrt(_),T=Math.atan2(C,f*y);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}const x=a*y;if(l=l*p+u*x,c=c*p+m*x,h=h*p+g*x,d=d*p+v*x,p===1-a){const C=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=C,c*=C,h*=C,d*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],d=o[r],u=o[r+1],m=o[r+2],g=o[r+3];return t[e]=a*g+h*d+l*m-c*u,t[e+1]=l*g+h*u+c*d-a*m,t[e+2]=c*g+h*m+a*u-l*d,t[e+3]=h*g-a*d-l*u-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),d=a(o/2),u=l(n/2),m=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d+u*m*g;break;case"YZX":this._x=u*h*d+c*m*g,this._y=c*m*d+u*h*g,this._z=c*h*g-u*m*d,this._w=c*h*d-u*m*g;break;case"XZY":this._x=u*h*d-c*m*g,this._y=c*m*d-u*h*g,this._z=c*h*g+u*m*d,this._w=c*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-l)*m,this._y=(o-c)*m,this._z=(r-s)*m}else if(n>a&&n>d){const m=2*Math.sqrt(1+n-a-d);this._w=(h-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(o+c)/m}else if(a>d){const m=2*Math.sqrt(1+a-n-d);this._w=(o-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+h)/m}else{const m=2*Math.sqrt(1+d-n-a);this._w=(r-s)/m,this._x=(o+c)/m,this._y=(l+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+r*a+s*c-o*l,this._y=s*h+r*l+o*a-n*c,this._z=o*h+r*c+n*l-s*a,this._w=r*h-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const m=1-e;return this._w=m*r+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=r*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=o*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),h=2*(a*e-o*s),d=2*(o*n-r*e);return this.x=e+l*c+r*d-a*h,this.y=n+l*h+a*c-o*d,this.z=s+l*d+o*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Kr.copy(this).projectOnVector(t),this.sub(Kr)}reflect(t){return this.sub(Kr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Kr=new D,Yc=new yo;class xo{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,gn):gn.fromBufferAttribute(o,r),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),So.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),So.copy(n.boundingBox)),So.applyMatrix4(t.matrixWorld),this.union(So)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),To.subVectors(this.max,zs),Wi.subVectors(t.a,zs),Ki.subVectors(t.b,zs),Xi.subVectors(t.c,zs),ni.subVectors(Ki,Wi),ii.subVectors(Xi,Ki),yi.subVectors(Wi,Xi);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-yi.z,yi.y,ni.z,0,-ni.x,ii.z,0,-ii.x,yi.z,0,-yi.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-yi.y,yi.x,0];return!Xr(e,Wi,Ki,Xi,To)||(e=[1,0,0,0,1,0,0,0,1],!Xr(e,Wi,Ki,Xi,To))?!1:(Eo.crossVectors(ni,ii),e=[Eo.x,Eo.y,Eo.z],Xr(e,Wi,Ki,Xi,To))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(On[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),On[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),On[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),On[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),On[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),On[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),On[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),On[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(On),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const On=[new D,new D,new D,new D,new D,new D,new D,new D],gn=new D,So=new xo,Wi=new D,Ki=new D,Xi=new D,ni=new D,ii=new D,yi=new D,zs=new D,To=new D,Eo=new D,xi=new D;function Xr(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){xi.fromArray(i,o);const a=s.x*Math.abs(xi.x)+s.y*Math.abs(xi.y)+s.z*Math.abs(xi.z),l=t.dot(xi),c=e.dot(xi),h=n.dot(xi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Zf=new xo,Hs=new D,qr=new D;class Ur{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Zf.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(qr)),this.expandByPoint(Hs.copy(t.center).sub(qr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Fn=new D,Yr=new D,Co=new D,si=new D,Zr=new D,Ao=new D,jr=new D;class hc{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Fn.copy(this.origin).addScaledVector(this.direction,e),Fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Yr.copy(t).add(e).multiplyScalar(.5),Co.copy(e).sub(t).normalize(),si.copy(this.origin).sub(Yr);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Co),a=si.dot(this.direction),l=-si.dot(Co),c=si.lengthSq(),h=Math.abs(1-r*r);let d,u,m,g;if(h>0)if(d=r*l-a,u=r*a-l,g=o*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,m=d*(d+r*u+2*a)+u*(r*d+u+2*l)+c}else u=o,d=Math.max(0,-(r*u+a)),m=-d*d+u*(u+2*l)+c;else u=-o,d=Math.max(0,-(r*u+a)),m=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-r*o+a)),u=d>0?-o:Math.min(Math.max(-o,-l),o),m=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-o,-l),o),m=u*(u+2*l)+c):(d=Math.max(0,-(r*o+a)),u=d>0?o:Math.min(Math.max(-o,-l),o),m=-d*d+u*(u+2*l)+c);else u=r>0?-o:o,d=Math.max(0,-(r*u+a)),m=-d*d+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Yr).addScaledVector(Co,u),m}intersectSphere(t,e){Fn.subVectors(t.center,this.origin);const n=Fn.dot(this.direction),s=Fn.dot(Fn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(o=(t.min.y-u.y)*h,r=(t.max.y-u.y)*h):(o=(t.max.y-u.y)*h,r=(t.min.y-u.y)*h),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),d>=0?(a=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Fn)!==null}intersectTriangle(t,e,n,s,o){Zr.subVectors(e,t),Ao.subVectors(n,t),jr.crossVectors(Zr,Ao);let r=this.direction.dot(jr),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;si.subVectors(this.origin,t);const l=a*this.direction.dot(Ao.crossVectors(si,Ao));if(l<0)return null;const c=a*this.direction.dot(Zr.cross(si));if(c<0||l+c>r)return null;const h=-a*si.dot(jr);return h<0?null:this.at(h/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,n,s,o,r,a,l,c,h,d,u,m,g,v,p){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,h,d,u,m,g,v,p)}set(t,e,n,s,o,r,a,l,c,h,d,u,m,g,v,p){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=o,f[5]=r,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=v,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/qi.setFromMatrixColumn(t,0).length(),o=1/qi.setFromMatrixColumn(t,1).length(),r=1/qi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(o),d=Math.sin(o);if(t.order==="XYZ"){const u=r*h,m=r*d,g=a*h,v=a*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=m+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+m*c,e[10]=r*l}else if(t.order==="YXZ"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u+v*a,e[4]=g*a-m,e[8]=r*c,e[1]=r*d,e[5]=r*h,e[9]=-a,e[2]=m*a-g,e[6]=v+u*a,e[10]=r*l}else if(t.order==="ZXY"){const u=l*h,m=l*d,g=c*h,v=c*d;e[0]=u-v*a,e[4]=-r*d,e[8]=g+m*a,e[1]=m+g*a,e[5]=r*h,e[9]=v-u*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const u=r*h,m=r*d,g=a*h,v=a*d;e[0]=l*h,e[4]=g*c-m,e[8]=u*c+v,e[1]=l*d,e[5]=v*c+u,e[9]=m*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const u=r*l,m=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*d,e[8]=g*d+m,e[1]=d,e[5]=r*h,e[9]=-a*h,e[2]=-c*h,e[6]=m*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=r*l,m=r*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+v,e[5]=r*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(jf,t,Qf)}lookAt(t,e,n){const s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),oi.crossVectors(n,Je),oi.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),oi.crossVectors(n,Je)),oi.normalize(),Lo.crossVectors(Je,oi),s[0]=oi.x,s[4]=Lo.x,s[8]=Je.x,s[1]=oi.y,s[5]=Lo.y,s[9]=Je.y,s[2]=oi.z,s[6]=Lo.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],v=n[6],p=n[10],f=n[14],y=n[3],_=n[7],x=n[11],C=n[15],T=s[0],A=s[4],E=s[8],b=s[12],w=s[1],R=s[5],B=s[9],N=s[13],O=s[2],q=s[6],W=s[10],et=s[14],k=s[3],V=s[7],j=s[11],nt=s[15];return o[0]=r*T+a*w+l*O+c*k,o[4]=r*A+a*R+l*q+c*V,o[8]=r*E+a*B+l*W+c*j,o[12]=r*b+a*N+l*et+c*nt,o[1]=h*T+d*w+u*O+m*k,o[5]=h*A+d*R+u*q+m*V,o[9]=h*E+d*B+u*W+m*j,o[13]=h*b+d*N+u*et+m*nt,o[2]=g*T+v*w+p*O+f*k,o[6]=g*A+v*R+p*q+f*V,o[10]=g*E+v*B+p*W+f*j,o[14]=g*b+v*N+p*et+f*nt,o[3]=y*T+_*w+x*O+C*k,o[7]=y*A+_*R+x*q+C*V,o[11]=y*E+_*B+x*W+C*j,o[15]=y*b+_*N+x*et+C*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],v=t[7],p=t[11],f=t[15];return g*(+o*l*d-s*c*d-o*a*u+n*c*u+s*a*m-n*l*m)+v*(+e*l*m-e*c*u+o*r*u-s*r*m+s*c*h-o*l*h)+p*(+e*c*d-e*a*m-o*r*d+n*r*m+o*a*h-n*c*h)+f*(-s*a*h-e*l*d+e*a*u+s*r*d-n*r*u+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],v=t[13],p=t[14],f=t[15],y=d*p*c-v*u*c+v*l*m-a*p*m-d*l*f+a*u*f,_=g*u*c-h*p*c-g*l*m+r*p*m+h*l*f-r*u*f,x=h*v*c-g*d*c+g*a*m-r*v*m-h*a*f+r*d*f,C=g*d*l-h*v*l-g*a*u+r*v*u+h*a*p-r*d*p,T=e*y+n*_+s*x+o*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return t[0]=y*A,t[1]=(v*u*o-d*p*o-v*s*m+n*p*m+d*s*f-n*u*f)*A,t[2]=(a*p*o-v*l*o+v*s*c-n*p*c-a*s*f+n*l*f)*A,t[3]=(d*l*o-a*u*o-d*s*c+n*u*c+a*s*m-n*l*m)*A,t[4]=_*A,t[5]=(h*p*o-g*u*o+g*s*m-e*p*m-h*s*f+e*u*f)*A,t[6]=(g*l*o-r*p*o-g*s*c+e*p*c+r*s*f-e*l*f)*A,t[7]=(r*u*o-h*l*o+h*s*c-e*u*c-r*s*m+e*l*m)*A,t[8]=x*A,t[9]=(g*d*o-h*v*o-g*n*m+e*v*m+h*n*f-e*d*f)*A,t[10]=(r*v*o-g*a*o+g*n*c-e*v*c-r*n*f+e*a*f)*A,t[11]=(h*a*o-r*d*o-h*n*c+e*d*c+r*n*m-e*a*m)*A,t[12]=C*A,t[13]=(h*v*s-g*d*s+g*n*u-e*v*u-h*n*p+e*d*p)*A,t[14]=(g*a*s-r*v*s-g*n*l+e*v*l+r*n*p-e*a*p)*A,t[15]=(r*d*s-h*a*s+h*n*l-e*d*l-r*n*u+e*a*u)*A,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,h=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*r,0,c*l-s*a,h*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,h=r+r,d=a+a,u=o*c,m=o*h,g=o*d,v=r*h,p=r*d,f=a*d,y=l*c,_=l*h,x=l*d,C=n.x,T=n.y,A=n.z;return s[0]=(1-(v+f))*C,s[1]=(m+x)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(m-x)*T,s[5]=(1-(u+f))*T,s[6]=(p+y)*T,s[7]=0,s[8]=(g+_)*A,s[9]=(p-y)*A,s[10]=(1-(u+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=qi.set(s[0],s[1],s[2]).length();const r=qi.set(s[4],s[5],s[6]).length(),a=qi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],vn.copy(this);const c=1/o,h=1/r,d=1/a;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=d,vn.elements[9]*=d,vn.elements[10]*=d,e.setFromRotationMatrix(vn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Xn){const l=this.elements,c=2*o/(e-t),h=2*o/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let m,g;if(a===Xn)m=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===br)m=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Xn){const l=this.elements,c=1/(e-t),h=1/(n-s),d=1/(r-o),u=(e+t)*c,m=(n+s)*h;let g,v;if(a===Xn)g=(r+o)*d,v=-2*d;else if(a===br)g=o*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const qi=new D,vn=new ye,jf=new D(0,0,0),Qf=new D(1,1,1),oi=new D,Lo=new D,Je=new D,Zc=new ye,jc=new yo;class Nn{constructor(t=0,e=0,n=0,s=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,o),this._z=0);break;case"ZXY":this._x=Math.asin(Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-Re(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Re(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,o)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Re(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jc.setFromEuler(this),this.setFromQuaternion(jc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class dc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Jf=0;const Qc=new D,Yi=new yo,zn=new ye,Po=new D,Gs=new D,tp=new D,ep=new yo,Jc=new D(1,0,0),th=new D(0,1,0),eh=new D(0,0,1),nh={type:"added"},np={type:"removed"},Zi={type:"childadded",child:null},Qr={type:"childremoved",child:null};class ke extends Ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ke.DEFAULT_UP.clone();const t=new D,e=new Nn,n=new yo,s=new D(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Xt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=ke.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.multiply(Yi),this}rotateOnWorldAxis(t,e){return Yi.setFromAxisAngle(t,e),this.quaternion.premultiply(Yi),this}rotateX(t){return this.rotateOnAxis(Jc,t)}rotateY(t){return this.rotateOnAxis(th,t)}rotateZ(t){return this.rotateOnAxis(eh,t)}translateOnAxis(t,e){return Qc.copy(t).applyQuaternion(this.quaternion),this.position.add(Qc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Jc,t)}translateY(t){return this.translateOnAxis(th,t)}translateZ(t){return this.translateOnAxis(eh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Po.copy(t):Po.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Gs,Po,this.up):zn.lookAt(Po,Gs,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Yi.setFromRotationMatrix(zn),this.quaternion.premultiply(Yi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),Qr.child=t,this.dispatchEvent(Qr),Qr.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nh),Zi.child=t,this.dispatchEvent(Zi),Zi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gs,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];o(t.shapes,d)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),d=r(t.shapes),u=r(t.skeletons),m=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ke.DEFAULT_UP=new D(0,1,0);ke.DEFAULT_MATRIX_AUTO_UPDATE=!0;ke.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new D,Hn=new D,Jr=new D,Gn=new D,ji=new D,Qi=new D,ih=new D,ta=new D,ea=new D,na=new D,ia=new me,sa=new me,oa=new me;class hn{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yn.subVectors(t,e),s.cross(yn);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){yn.subVectors(s,e),Hn.subVectors(n,e),Jr.subVectors(t,e);const r=yn.dot(yn),a=yn.dot(Hn),l=yn.dot(Jr),c=Hn.dot(Hn),h=Hn.dot(Jr),d=r*c-a*a;if(d===0)return o.set(0,0,0),null;const u=1/d,m=(c*l-a*h)*u,g=(r*h-a*l)*u;return o.set(1-m-g,g,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,Gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Gn.x),l.addScaledVector(r,Gn.y),l.addScaledVector(a,Gn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return ia.setScalar(0),sa.setScalar(0),oa.setScalar(0),ia.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,n),oa.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(ia,o.x),r.addScaledVector(sa,o.y),r.addScaledVector(oa,o.z),r}static isFrontFacing(t,e,n,s){return yn.subVectors(n,e),Hn.subVectors(t,e),yn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return hn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return hn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return hn.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return hn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return hn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;ji.subVectors(s,n),Qi.subVectors(o,n),ta.subVectors(t,n);const l=ji.dot(ta),c=Qi.dot(ta);if(l<=0&&c<=0)return e.copy(n);ea.subVectors(t,s);const h=ji.dot(ea),d=Qi.dot(ea);if(h>=0&&d<=h)return e.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(n).addScaledVector(ji,r);na.subVectors(t,o);const m=ji.dot(na),g=Qi.dot(na);if(g>=0&&m<=g)return e.copy(o);const v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(Qi,a);const p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return ih.subVectors(o,s),a=(d-h)/(d-h+(m-g)),e.copy(s).addScaledVector(ih,a);const f=1/(p+v+u);return r=v*f,a=u*f,e.copy(n).addScaledVector(ji,r).addScaledVector(Qi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ri={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function ra(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=cc(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ra(r,o,t+1/3),this.g=ra(r,o,t),this.b=ra(r,o,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Bd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Zn(t.r),this.g=Zn(t.g),this.b=Zn(t.b),this}copyLinearToSRGB(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return ie.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Re(Fe.r*255,0,255))*65536+Math.round(Re(Fe.g*255,0,255))*256+Math.round(Re(Fe.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,o=Fe.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const h=(a+r)/2;if(a===r)l=0,c=0;else{const d=r-a;switch(c=h<=.5?d/(r+a):d/(2-r-a),r){case n:l=(s-o)/d+(s<o?6:0);break;case s:l=(o-n)/d+2;break;case o:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=we){ie.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ri),this.setHSL(ri.h+t,ri.s+e,ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ri),t.getHSL(Ro);const n=to(ri.h,Ro.h,e),s=to(ri.s,Ro.s,e),o=to(ri.l,Ro.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Ht;Ht.NAMES=Bd;let ip=0;class Hi extends Ns{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Yn(),this.name="",this.blending=gs,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ja,this.blendDst=Qa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==gs&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ja&&(n.blendSrc=this.blendSrc),this.blendDst!==Qa&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class jt extends Hi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Le=new D,ko=new pt;class un{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Dl,this.updateRanges=[],this.gpuType=Kn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ko.fromBufferAttribute(this,e),ko.applyMatrix3(t),this.setXY(e,ko.x,ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix3(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyMatrix4(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.applyNormalMatrix(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Le.fromBufferAttribute(this,e),Le.transformDirection(t),this.setXYZ(e,Le.x,Le.y,Le.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=bn(e,this.array)),e}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=bn(e,this.array)),e}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=bn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=bn(e,this.array)),e}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),o=he(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Dl&&(t.usage=this.usage),t}}class Ud extends un{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Od extends un{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ge extends un{constructor(t,e,n){super(new Float32Array(t),e,n)}}let sp=0;const on=new ye,aa=new ke,Ji=new D,tn=new xo,$s=new xo,De=new D;class Be extends Ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Id(t)?Od:Ud)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new Xt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ji).negate(),this.translate(Ji.x,Ji.y,Ji.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new ge(n,3))}else{for(let n=0,s=e.count;n<s;n++){const o=t[n];e.setXYZ(n,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];tn.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];$s.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(tn.min,$s.min),tn.expandByPoint(De),De.addVectors(tn.max,$s.max),tn.expandByPoint(De)):(tn.expandByPoint($s.min),tn.expandByPoint($s.max))}tn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)De.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(De));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)De.fromBufferAttribute(a,c),l&&(Ji.fromBufferAttribute(t,c),De.add(Ji)),s=Math.max(s,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new D,l[E]=new D;const c=new D,h=new D,d=new D,u=new pt,m=new pt,g=new pt,v=new D,p=new D;function f(E,b,w){c.fromBufferAttribute(n,E),h.fromBufferAttribute(n,b),d.fromBufferAttribute(n,w),u.fromBufferAttribute(o,E),m.fromBufferAttribute(o,b),g.fromBufferAttribute(o,w),h.sub(c),d.sub(c),m.sub(u),g.sub(u);const R=1/(m.x*g.y-g.x*m.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-m.y).multiplyScalar(R),p.copy(d).multiplyScalar(m.x).addScaledVector(h,-g.x).multiplyScalar(R),a[E].add(v),a[b].add(v),a[w].add(v),l[E].add(p),l[b].add(p),l[w].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let E=0,b=y.length;E<b;++E){const w=y[E],R=w.start,B=w.count;for(let N=R,O=R+B;N<O;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}const _=new D,x=new D,C=new D,T=new D;function A(E){C.fromBufferAttribute(s,E),T.copy(C);const b=a[E];_.copy(b),_.sub(C.multiplyScalar(C.dot(b))).normalize(),x.crossVectors(T,b);const R=x.dot(l[E])<0?-1:1;r.setXYZW(E,_.x,_.y,_.z,R)}for(let E=0,b=y.length;E<b;++E){const w=y[E],R=w.start,B=w.count;for(let N=R,O=R+B;N<O;N+=3)A(t.getX(N+0)),A(t.getX(N+1)),A(t.getX(N+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);const s=new D,o=new D,r=new D,a=new D,l=new D,c=new D,h=new D,d=new D;if(t)for(let u=0,m=t.count;u<m;u+=3){const g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,m=e.count;u<m;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),h.subVectors(r,o),d.subVectors(s,o),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,d=a.normalized,u=new c.constructor(l.length*h);let m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*h;for(let f=0;f<h;f++)u[g++]=c[m++]}return new un(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,d=c.length;h<d;h++){const u=c[h],m=t(u,n);l.push(m)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const m=c[d];h.push(m.toJSON(t.data))}h.length>0&&(s[l]=h,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const o=t.morphAttributes;for(const c in o){const h=[],d=o[c];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const d=r[c];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sh=new ye,bi=new hc,Io=new Ur,oh=new D,No=new D,Do=new D,Bo=new D,la=new D,Uo=new D,rh=new D,Oo=new D;class P extends ke{constructor(t=new Be,e=new jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Uo.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],d=o[l];h!==0&&(la.fromBufferAttribute(d,t),r?Uo.addScaledVector(la,h):Uo.addScaledVector(la.sub(e),h))}e.add(Uo)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(o),bi.copy(t.ray).recast(t.near),!(Io.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Io,oh)===null||bi.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(sh.copy(o).invert(),bi.copy(t.ray).applyMatrix4(sh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,d=o.attributes.normal,u=o.groups,m=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=r[p.materialIndex],y=Math.max(p.start,m.start),_=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,C=_;x<C;x+=3){const T=a.getX(x),A=a.getX(x+1),E=a.getX(x+2);s=Fo(this,f,t,n,c,h,d,T,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const y=a.getX(p),_=a.getX(p+1),x=a.getX(p+2);s=Fo(this,r,t,n,c,h,d,y,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=u.length;g<v;g++){const p=u[g],f=r[p.materialIndex],y=Math.max(p.start,m.start),_=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=y,C=_;x<C;x+=3){const T=x,A=x+1,E=x+2;s=Fo(this,f,t,n,c,h,d,T,A,E),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,f=v;p<f;p+=3){const y=p,_=p+1,x=p+2;s=Fo(this,r,t,n,c,h,d,y,_,x),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function op(i,t,e,n,s,o,r,a){let l;if(t.side===Ke?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===pi,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Oo);return c<e.near||c>e.far?null:{distance:c,point:Oo.clone(),object:i}}function Fo(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,No),i.getVertexPosition(l,Do),i.getVertexPosition(c,Bo);const h=op(i,t,e,n,No,Do,Bo,rh);if(h){const d=new D;hn.getBarycoord(rh,No,Do,Bo,d),s&&(h.uv=hn.getInterpolatedAttribute(s,a,l,c,d,new pt)),o&&(h.uv1=hn.getInterpolatedAttribute(o,a,l,c,d,new pt)),r&&(h.normal=hn.getInterpolatedAttribute(r,a,l,c,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:l,c,normal:new D,materialIndex:0};hn.getNormal(No,Do,Bo,u.normal),h.face=u,h.barycoord=d}return h}class rt extends Be{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],h=[],d=[];let u=0,m=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new ge(c,3)),this.setAttribute("normal",new ge(h,3)),this.setAttribute("uv",new ge(d,2));function g(v,p,f,y,_,x,C,T,A,E,b){const w=x/A,R=C/E,B=x/2,N=C/2,O=T/2,q=A+1,W=E+1;let et=0,k=0;const V=new D;for(let j=0;j<W;j++){const nt=j*R-N;for(let _t=0;_t<q;_t++){const ct=_t*w-B;V[v]=ct*y,V[p]=nt*_,V[f]=O,c.push(V.x,V.y,V.z),V[v]=0,V[p]=0,V[f]=T>0?1:-1,h.push(V.x,V.y,V.z),d.push(_t/A),d.push(1-j/E),et+=1}}for(let j=0;j<E;j++)for(let nt=0;nt<A;nt++){const _t=u+nt+q*j,ct=u+nt+q*(j+1),$=u+(nt+1)+q*(j+1),J=u+(nt+1)+q*j;l.push(_t,ct,J),l.push(ct,$,J),k+=6}a.addGroup(m,k,b),m+=k,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function As(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function We(i){const t={};for(let e=0;e<i.length;e++){const n=As(i[e]);for(const s in n)t[s]=n[s]}return t}function rp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const ap={clone:As,merge:We};var lp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class mi extends Hi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lp,this.fragmentShader=cp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=As(t.uniforms),this.uniformsGroups=rp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zd extends ke{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=Xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ai=new D,ah=new pt,lh=new pt;class en extends zd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=co*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return co*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ai.x,ai.y).multiplyScalar(-t/ai.z),ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ai.x,ai.y).multiplyScalar(-t/ai.z)}getViewSize(t,e){return this.getViewBounds(t,ah,lh),e.subVectors(lh,ah)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ts=-90,es=1;class hp extends ke{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new en(ts,es,t,e);s.layers=this.layers,this.add(s);const o=new en(ts,es,t,e);o.layers=this.layers,this.add(o);const r=new en(ts,es,t,e);r.layers=this.layers,this.add(r);const a=new en(ts,es,t,e);a.layers=this.layers,this.add(a);const l=new en(ts,es,t,e);l.layers=this.layers,this.add(l);const c=new en(ts,es,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===Xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Hd extends Xe{constructor(t,e,n,s,o,r,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ss,super(t,e,n,s,o,r,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class dp extends Bi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Hd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:kn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new rt(5,5,5),o=new mi({name:"CubemapFromEquirect",uniforms:As(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:ui});o.uniforms.tEquirect.value=e;const r=new P(s,o),a=e.minFilter;return e.minFilter===Pi&&(e.minFilter=kn),new hp(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ca=new D,up=new D,fp=new Xt;class Si{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ca.subVectors(n,e).cross(up.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||fp.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new Ur,zo=new D;class uc{constructor(t=new Si,e=new Si,n=new Si,s=new Si,o=new Si,r=new Si){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Xn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],m=s[8],g=s[9],v=s[10],p=s[11],f=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-o,u-c,p-m,x-f).normalize(),n[1].setComponents(l+o,u+c,p+m,x+f).normalize(),n[2].setComponents(l+r,u+h,p+g,x+y).normalize(),n[3].setComponents(l-r,u-h,p-g,x-y).normalize(),n[4].setComponents(l-a,u-d,p-v,x-_).normalize(),e===Xn)n[5].setComponents(l+a,u+d,p+v,x+_).normalize();else if(e===br)n[5].setComponents(a,d,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(t){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(t.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(zo.x=s.normal.x>0?t.max.x:t.min.x,zo.y=s.normal.y>0?t.max.y:t.min.y,zo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Gd(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function pp(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,d=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,h),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){const h=l.array,d=l.updateRanges;if(i.bindBuffer(c,a),d.length===0)i.bufferSubData(c,0,h);else{d.sort((m,g)=>m.start-g.start);let u=0;for(let m=1;m<d.length;m++){const g=d[u],v=d[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let m=0,g=d.length;m<g;m++){const v=d[m];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}class ve extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,d=t/a,u=e/l,m=[],g=[],v=[],p=[];for(let f=0;f<h;f++){const y=f*u-r;for(let _=0;_<c;_++){const x=_*d-o;g.push(x,-y,0),v.push(0,0,1),p.push(_/a),p.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<a;y++){const _=y+c*f,x=y+c*(f+1),C=y+1+c*(f+1),T=y+1+c*f;m.push(_,x,T),m.push(x,C,T)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ve(t.width,t.height,t.widthSegments,t.heightSegments)}}var mp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_p=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Mp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Sp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ap=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Lp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ip=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Up=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Op=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Fp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$p=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Kp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Qp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,t0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,i0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,s0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,a0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,l0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,f0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,p0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,m0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,y0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,w0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,E0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,C0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,L0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,k0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,O0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,W0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,X0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,q0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,j0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,J0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,em=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,nm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,im=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,sm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,om=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,am=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,hm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,fm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_m=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,wm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Em=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Cm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Am=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Im=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Bm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Fm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,$m=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Km=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:mp,alphahash_pars_fragment:gp,alphamap_fragment:vp,alphamap_pars_fragment:yp,alphatest_fragment:xp,alphatest_pars_fragment:bp,aomap_fragment:_p,aomap_pars_fragment:Mp,batching_pars_vertex:wp,batching_vertex:Sp,begin_vertex:Tp,beginnormal_vertex:Ep,bsdfs:Cp,iridescence_fragment:Ap,bumpmap_pars_fragment:Lp,clipping_planes_fragment:Pp,clipping_planes_pars_fragment:Rp,clipping_planes_pars_vertex:kp,clipping_planes_vertex:Ip,color_fragment:Np,color_pars_fragment:Dp,color_pars_vertex:Bp,color_vertex:Up,common:Op,cube_uv_reflection_fragment:Fp,defaultnormal_vertex:zp,displacementmap_pars_vertex:Hp,displacementmap_vertex:Gp,emissivemap_fragment:$p,emissivemap_pars_fragment:Vp,colorspace_fragment:Wp,colorspace_pars_fragment:Kp,envmap_fragment:Xp,envmap_common_pars_fragment:qp,envmap_pars_fragment:Yp,envmap_pars_vertex:Zp,envmap_physical_pars_fragment:a0,envmap_vertex:jp,fog_vertex:Qp,fog_pars_vertex:Jp,fog_fragment:t0,fog_pars_fragment:e0,gradientmap_pars_fragment:n0,lightmap_pars_fragment:i0,lights_lambert_fragment:s0,lights_lambert_pars_fragment:o0,lights_pars_begin:r0,lights_toon_fragment:l0,lights_toon_pars_fragment:c0,lights_phong_fragment:h0,lights_phong_pars_fragment:d0,lights_physical_fragment:u0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:y0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:b0,map_fragment:_0,map_pars_fragment:M0,map_particle_fragment:w0,map_particle_pars_fragment:S0,metalnessmap_fragment:T0,metalnessmap_pars_fragment:E0,morphinstance_vertex:C0,morphcolor_vertex:A0,morphnormal_vertex:L0,morphtarget_pars_vertex:P0,morphtarget_vertex:R0,normal_fragment_begin:k0,normal_fragment_maps:I0,normal_pars_fragment:N0,normal_pars_vertex:D0,normal_vertex:B0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:O0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:H0,opaque_fragment:G0,packing:$0,premultiplied_alpha_fragment:V0,project_vertex:W0,dithering_fragment:K0,dithering_pars_fragment:X0,roughnessmap_fragment:q0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:j0,shadowmap_vertex:Q0,shadowmask_pars_fragment:J0,skinbase_vertex:tm,skinning_pars_vertex:em,skinning_vertex:nm,skinnormal_vertex:im,specularmap_fragment:sm,specularmap_pars_fragment:om,tonemapping_fragment:rm,tonemapping_pars_fragment:am,transmission_fragment:lm,transmission_pars_fragment:cm,uv_pars_fragment:hm,uv_pars_vertex:dm,uv_vertex:um,worldpos_vertex:fm,background_vert:pm,background_frag:mm,backgroundCube_vert:gm,backgroundCube_frag:vm,cube_vert:ym,cube_frag:xm,depth_vert:bm,depth_frag:_m,distanceRGBA_vert:Mm,distanceRGBA_frag:wm,equirect_vert:Sm,equirect_frag:Tm,linedashed_vert:Em,linedashed_frag:Cm,meshbasic_vert:Am,meshbasic_frag:Lm,meshlambert_vert:Pm,meshlambert_frag:Rm,meshmatcap_vert:km,meshmatcap_frag:Im,meshnormal_vert:Nm,meshnormal_frag:Dm,meshphong_vert:Bm,meshphong_frag:Um,meshphysical_vert:Om,meshphysical_frag:Fm,meshtoon_vert:zm,meshtoon_frag:Hm,points_vert:Gm,points_frag:$m,shadow_vert:Vm,shadow_frag:Wm,sprite_vert:Km,sprite_frag:Xm},ft={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},Pn={basic:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:We([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:We([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:We([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:We([ft.points,ft.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:We([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:We([ft.common,ft.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:We([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:We([ft.sprite,ft.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:We([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:We([ft.lights,ft.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Pn.physical={uniforms:We([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Ho={r:0,b:0,g:0},Mi=new Nn,qm=new ye;function Ym(i,t,e,n,s,o,r){const a=new Ht(0);let l=o===!0?0:1,c,h,d=null,u=0,m=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1;const x=g(y);x===null?f(a,l):x&&x.isColor&&(f(x,1),_=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,_){const x=g(_);x&&(x.isCubeTexture||x.mapping===Dr)?(h===void 0&&(h=new P(new rt(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:As(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(_.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(qm.makeRotationFromEuler(Mi)),h.material.toneMapped=ie.getTransfer(x.colorSpace)!==fe,(d!==x||u!==x.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,u=x.version,m=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new P(new ve(2,2),new mi({name:"BackgroundMaterial",uniforms:As(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ie.getTransfer(x.colorSpace)!==fe,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,m=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function f(y,_){y.getRGB(Ho,Fd(i)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,_,r)}return{getClearColor:function(){return a},setClearColor:function(y,_=1){a.set(y),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,f(a,l)},render:v,addToRenderList:p}}function Zm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(w,R,B,N,O){let q=!1;const W=d(N,B,R);o!==W&&(o=W,c(o.object)),q=m(w,N,B,O),q&&g(w,N,B,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,x(w,R,B,N),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function d(w,R,B){const N=B.wireframe===!0;let O=n[w.id];O===void 0&&(O={},n[w.id]=O);let q=O[R.id];q===void 0&&(q={},O[R.id]=q);let W=q[N];return W===void 0&&(W=u(l()),q[N]=W),W}function u(w){const R=[],B=[],N=[];for(let O=0;O<e;O++)R[O]=0,B[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:N,object:w,attributes:{},index:null}}function m(w,R,B,N){const O=o.attributes,q=R.attributes;let W=0;const et=B.getAttributes();for(const k in et)if(et[k].location>=0){const j=O[k];let nt=q[k];if(nt===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(nt=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(nt=w.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;W++}return o.attributesNum!==W||o.index!==N}function g(w,R,B,N){const O={},q=R.attributes;let W=0;const et=B.getAttributes();for(const k in et)if(et[k].location>=0){let j=q[k];j===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(j=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(j=w.instanceColor));const nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),O[k]=nt,W++}o.attributes=O,o.attributesNum=W,o.index=N}function v(){const w=o.newAttributes;for(let R=0,B=w.length;R<B;R++)w[R]=0}function p(w){f(w,0)}function f(w,R){const B=o.newAttributes,N=o.enabledAttributes,O=o.attributeDivisors;B[w]=1,N[w]===0&&(i.enableVertexAttribArray(w),N[w]=1),O[w]!==R&&(i.vertexAttribDivisor(w,R),O[w]=R)}function y(){const w=o.newAttributes,R=o.enabledAttributes;for(let B=0,N=R.length;B<N;B++)R[B]!==w[B]&&(i.disableVertexAttribArray(B),R[B]=0)}function _(w,R,B,N,O,q,W){W===!0?i.vertexAttribIPointer(w,R,B,O,q):i.vertexAttribPointer(w,R,B,N,O,q)}function x(w,R,B,N){v();const O=N.attributes,q=B.getAttributes(),W=R.defaultAttributeValues;for(const et in q){const k=q[et];if(k.location>=0){let V=O[et];if(V===void 0&&(et==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),et==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){const j=V.normalized,nt=V.itemSize,_t=t.get(V);if(_t===void 0)continue;const ct=_t.buffer,$=_t.type,J=_t.bytesPerElement,at=$===i.INT||$===i.UNSIGNED_INT||V.gpuType===ic;if(V.isInterleavedBufferAttribute){const X=V.data,mt=X.stride,Dt=V.offset;if(X.isInstancedInterleavedBuffer){for(let Nt=0;Nt<k.locationSize;Nt++)f(k.location+Nt,X.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Nt=0;Nt<k.locationSize;Nt++)p(k.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let Nt=0;Nt<k.locationSize;Nt++)_(k.location+Nt,nt/k.locationSize,$,j,mt*J,(Dt+nt/k.locationSize*Nt)*J,at)}else{if(V.isInstancedBufferAttribute){for(let X=0;X<k.locationSize;X++)f(k.location+X,V.meshPerAttribute);w.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let X=0;X<k.locationSize;X++)p(k.location+X);i.bindBuffer(i.ARRAY_BUFFER,ct);for(let X=0;X<k.locationSize;X++)_(k.location+X,nt/k.locationSize,$,j,nt*J,nt/k.locationSize*X*J,at)}}else if(W!==void 0){const j=W[et];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(k.location,j);break;case 3:i.vertexAttrib3fv(k.location,j);break;case 4:i.vertexAttrib4fv(k.location,j);break;default:i.vertexAttrib1fv(k.location,j)}}}}y()}function C(){E();for(const w in n){const R=n[w];for(const B in R){const N=R[B];for(const O in N)h(N[O].object),delete N[O];delete R[B]}delete n[w]}}function T(w){if(n[w.id]===void 0)return;const R=n[w.id];for(const B in R){const N=R[B];for(const O in N)h(N[O].object),delete N[O];delete R[B]}delete n[w.id]}function A(w){for(const R in n){const B=n[R];if(B[w.id]===void 0)continue;const N=B[w.id];for(const O in N)h(N[O].object),delete N[O];delete B[w.id]}}function E(){b(),r=!0,o!==s&&(o=s,c(o.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:E,resetDefaultState:b,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function jm(i,t,e){let n;function s(c){n=c}function o(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function r(c,h,d){d!==0&&(i.drawArraysInstanced(n,c,h,d),e.update(h,n,d))}function a(c,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,d);let m=0;for(let g=0;g<d;g++)m+=h[g];e.update(m,n,1)}function l(c,h,d,u){if(d===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)r(c[g],h[g],u[g]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Qm(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(A){return!(A!==Mn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const E=A===vo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Jn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Kn&&!E)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:C,maxSamples:T}}function Jm(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Si,a=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const m=d.length!==0||u||n!==0||s;return s=u,n=d.length,m},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){const g=d.clippingPlanes,v=d.clipIntersection,p=d.clipShadows,f=i.get(d);if(!s||g===null||g.length===0||o&&!p)o?h(null):c();else{const y=o?0:n,_=y*4;let x=f.clippingState||null;l.value=x,x=h(g,u,_,m);for(let C=0;C!==_;++C)x[C]=e[C];f.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){const v=d!==null?d.length:0;let p=null;if(v!==0){if(p=l.value,g!==!0||p===null){const f=m+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let _=0,x=m;_!==v;++_,x+=4)r.copy(d[_]).applyMatrix4(y,a),r.normal.toArray(p,x),p[x+3]=r.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function tg(i){let t=new WeakMap;function e(r,a){return a===rl?r.mapping=Ss:a===al&&(r.mapping=Ts),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===rl||a===al)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new dp(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class $d extends zd{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,ch=[.125,.215,.35,.446,.526,.582],Ci=20,ha=new $d,hh=new Ht;let da=null,ua=0,fa=0,pa=!1;const Ti=(1+Math.sqrt(5))/2,ns=1/Ti,dh=[new D(-Ti,ns,0),new D(Ti,ns,0),new D(-ns,0,Ti),new D(ns,0,Ti),new D(0,Ti,-ns),new D(0,Ti,ns),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Bl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){da=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,ua,fa),this._renderer.xr.enabled=pa,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ss||t.mapping===Ts?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),ua=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),pa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:vo,format:Mn,colorSpace:Is,depthBuffer:!1},s=uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=uh(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eg(o)),this._blurMaterial=ng(o,t,e)}return s}_compileMaterial(t){const e=new P(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,n,s){const a=new en(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(hh),h.toneMapping=fi,h.autoClear=!1;const m=new jt({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new P(new rt,m);let v=!1;const p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,v=!0):(m.color.copy(hh),v=!0);for(let f=0;f<6;f++){const y=f%3;y===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):y===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const _=this._cubeSize;Go(s,y*_,f>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ss||t.mapping===Ts;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fh());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new P(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;Go(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,ha)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=dh[(s-o-1)%dh.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new P(this._lodPlanes[s],c),u=c.uniforms,m=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*m):2*Math.PI/(2*Ci-1),v=o/g,p=isFinite(o)?1+Math.floor(h*v):Ci;p>Ci&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ci}`);const f=[];let y=0;for(let A=0;A<Ci;++A){const E=A/v,b=Math.exp(-E*E/2);f.push(b),A===0?y+=b:A<p&&(y+=2*b)}for(let A=0;A<f.length;A++)f[A]=f[A]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:_}=this;u.dTheta.value=g,u.mipInt.value=_-n;const x=this._sizeLods[s],C=3*x*(s>_-us?s-_+us:0),T=4*(this._cubeSize-x);Go(e,C,T,3*x,2*x),l.setRenderTarget(e),l.render(d,ha)}}function eg(i){const t=[],e=[],n=[];let s=i;const o=i-us+1+ch.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-us?l=ch[r-i+us-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,v=3,p=2,f=1,y=new Float32Array(v*g*m),_=new Float32Array(p*g*m),x=new Float32Array(f*g*m);for(let T=0;T<m;T++){const A=T%3*2/3-1,E=T>2?0:-1,b=[A,E,0,A+2/3,E,0,A+2/3,E+1,0,A,E,0,A+2/3,E+1,0,A,E+1,0];y.set(b,v*g*T),_.set(u,p*g*T);const w=[T,T,T,T,T,T];x.set(w,f*g*T)}const C=new Be;C.setAttribute("position",new un(y,v)),C.setAttribute("uv",new un(_,p)),C.setAttribute("faceIndex",new un(x,f)),t.push(C),s>us&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function uh(i,t,e){const n=new Bi(i,t,e);return n.texture.mapping=Dr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function ng(i,t,e){const n=new Float32Array(Ci),s=new D(0,1,0);return new mi({name:"SphericalGaussianBlur",defines:{n:Ci,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function fh(){return new mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function ph(){return new mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ui,depthTest:!1,depthWrite:!1})}function fc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function ig(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===rl||l===al,h=l===Ss||l===Ts;if(c||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Bl(i)),d=c?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const m=a.image;return c&&m&&m.height>0||h&&m&&s(m)?(e===null&&(e=new Bl(i)),d=c?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",o),d.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function sg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ys("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function og(i,t,e,n){const s={},o=new WeakMap;function r(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let p=0,f=v.length;p<f;p++)t.remove(v[p])}u.removeEventListener("dispose",r),delete s[u.id];const m=o.get(u);m&&(t.remove(m),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function l(d){const u=d.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const m=d.morphAttributes;for(const g in m){const v=m[g];for(let p=0,f=v.length;p<f;p++)t.update(v[p],i.ARRAY_BUFFER)}}function c(d){const u=[],m=d.index,g=d.attributes.position;let v=0;if(m!==null){const y=m.array;v=m.version;for(let _=0,x=y.length;_<x;_+=3){const C=y[_+0],T=y[_+1],A=y[_+2];u.push(C,T,T,A,A,C)}}else if(g!==void 0){const y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){const C=_+0,T=_+1,A=_+2;u.push(C,T,T,A,A,C)}}else return;const p=new(Id(u)?Od:Ud)(u,1);p.version=v;const f=o.get(d);f&&t.remove(f),o.set(d,p)}function h(d){const u=o.get(d);if(u){const m=d.index;m!==null&&u.version<m.version&&c(d)}else c(d);return o.get(d)}return{get:a,update:l,getWireframeAttribute:h}}function rg(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function l(u,m){i.drawElements(n,m,o,u*r),e.update(m,n,1)}function c(u,m,g){g!==0&&(i.drawElementsInstanced(n,m,o,u*r,g),e.update(m,n,g))}function h(u,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,o,u,0,g);let p=0;for(let f=0;f<g;f++)p+=m[f];e.update(p,n,1)}function d(u,m,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<u.length;f++)c(u[f]/r,m[f],v[f]);else{p.multiDrawElementsInstancedWEBGL(n,m,0,o,u,0,v,0,g);let f=0;for(let y=0;y<g;y++)f+=m[y]*v[y];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function ag(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function lg(i,t,e){const n=new WeakMap,s=new me;function o(r,a,l){const c=r.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let b=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",b)};u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let _=0;m===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,C=1;x>t.maxTextureSize&&(C=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const T=new Float32Array(x*C*4*d),A=new Dd(T,x,C,d);A.type=Kn,A.needsUpdate=!0;const E=_*4;for(let w=0;w<d;w++){const R=p[w],B=f[w],N=y[w],O=x*C*4*w;for(let q=0;q<R.count;q++){const W=q*E;m===!0&&(s.fromBufferAttribute(R,q),T[O+W+0]=s.x,T[O+W+1]=s.y,T[O+W+2]=s.z,T[O+W+3]=0),g===!0&&(s.fromBufferAttribute(B,q),T[O+W+4]=s.x,T[O+W+5]=s.y,T[O+W+6]=s.z,T[O+W+7]=0),v===!0&&(s.fromBufferAttribute(N,q),T[O+W+8]=s.x,T[O+W+9]=s.y,T[O+W+10]=s.z,T[O+W+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:A,size:new pt(x,C)},n.set(a,u),a.addEventListener("dispose",b)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function cg(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}class Vd extends Xe{constructor(t,e,n,s,o,r,a,l,c,h=vs){if(h!==vs&&h!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===vs&&(n=Di),n===void 0&&h===Cs&&(n=Es),super(null,s,o,r,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Tn,this.minFilter=l!==void 0?l:Tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Wd=new Xe,mh=new Vd(1,1),Kd=new Dd,Xd=new Yf,qd=new Hd,gh=[],vh=[],yh=new Float32Array(16),xh=new Float32Array(9),bh=new Float32Array(4);function Ds(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=gh[s];if(o===void 0&&(o=new Float32Array(s),gh[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Ie(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Or(i,t){let e=vh[t];e===void 0&&(e=new Int32Array(t),vh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function ug(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function fg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function pg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;bh.set(n),i.uniformMatrix2fv(this.addr,!1,bh),Ne(e,n)}}function mg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;xh.set(n),i.uniformMatrix3fv(this.addr,!1,xh),Ne(e,n)}}function gg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ie(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),Ne(e,n)}}function vg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function yg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function xg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function _g(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function Tg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(mh.compareFunction=kd,o=mh):o=Wd,e.setTexture2D(t||o,s)}function Eg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xd,s)}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||qd,s)}function Ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Kd,s)}function Lg(i){switch(i){case 5126:return hg;case 35664:return dg;case 35665:return ug;case 35666:return fg;case 35674:return pg;case 35675:return mg;case 35676:return gg;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return xg;case 35669:case 35673:return bg;case 5125:return _g;case 36294:return Mg;case 36295:return wg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Ag}}function Pg(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){const e=Ds(t,this.size,2);i.uniform2fv(this.addr,e)}function kg(i,t){const e=Ds(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){const e=Ds(t,this.size,4);i.uniform4fv(this.addr,e)}function Ng(i,t){const e=Ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dg(i,t){const e=Ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=Ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ug(i,t){i.uniform1iv(this.addr,t)}function Og(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function zg(i,t){i.uniform4iv(this.addr,t)}function Hg(i,t){i.uniform1uiv(this.addr,t)}function Gg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function Vg(i,t){i.uniform4uiv(this.addr,t)}function Wg(i,t,e){const n=this.cache,s=t.length,o=Or(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Wd,o[r])}function Kg(i,t,e){const n=this.cache,s=t.length,o=Or(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Xd,o[r])}function Xg(i,t,e){const n=this.cache,s=t.length,o=Or(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||qd,o[r])}function qg(i,t,e){const n=this.cache,s=t.length,o=Or(e,s);Ie(n,o)||(i.uniform1iv(this.addr,o),Ne(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Kd,o[r])}function Yg(i){switch(i){case 5126:return Pg;case 35664:return Rg;case 35665:return kg;case 35666:return Ig;case 35674:return Ng;case 35675:return Dg;case 35676:return Bg;case 5124:case 35670:return Ug;case 35667:case 35671:return Og;case 35668:case 35672:return Fg;case 35669:case 35673:return zg;case 5125:return Hg;case 36294:return Gg;case 36295:return $g;case 36296:return Vg;case 35678:case 36198:case 36298:case 36306:case 35682:return Wg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return qg}}class Zg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Lg(e.type)}}class jg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yg(e.type)}}class Qg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const ma=/(\w+)(\])?(\[|\.)?/g;function _h(i,t){i.seq.push(t),i.map[t.id]=t}function Jg(i,t,e){const n=i.name,s=n.length;for(ma.lastIndex=0;;){const o=ma.exec(n),r=ma.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){_h(e,c===void 0?new Zg(a,i,t):new jg(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Qg(a),_h(e,d)),e=d}}}class cr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Jg(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Mh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const t1=37297;let e1=0;function n1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const wh=new Xt;function i1(i){ie._getMatrix(wh,ie.workingColorSpace,i);const t=`mat3( ${wh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case Br:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Sh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+n1(i.getShaderSource(t),r)}else return s}function s1(i,t){const e=i1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function o1(i,t){let e;switch(t){case lf:e="Linear";break;case cf:e="Reinhard";break;case hf:e="Cineon";break;case xd:e="ACESFilmic";break;case uf:e="AgX";break;case ff:e="Neutral";break;case df:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $o=new D;function r1(){ie.getLuminanceCoefficients($o);const i=$o.x.toFixed(4),t=$o.y.toFixed(4),e=$o.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function l1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function c1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Zs(i){return i!==""}function Th(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Eh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const h1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(i){return i.replace(h1,u1)}const d1=new Map;function u1(i,t){let e=Zt[t];if(e===void 0){const n=d1.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ul(e)}const f1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(f1,p1)}function p1(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ah(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function m1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===gd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vd?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===$n&&(t="SHADOWMAP_TYPE_VSM"),t}function g1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ss:case Ts:t="ENVMAP_TYPE_CUBE";break;case Dr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function v1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Ts:t="ENVMAP_MODE_REFRACTION";break}return t}function y1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yd:t="ENVMAP_BLENDING_MULTIPLY";break;case rf:t="ENVMAP_BLENDING_MIX";break;case af:t="ENVMAP_BLENDING_ADD";break}return t}function x1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function b1(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=m1(e),c=g1(e),h=v1(e),d=y1(e),u=x1(e),m=a1(e),g=l1(o),v=s.createProgram();let p,f,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),p.length>0&&(p+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Zs).join(`
`),f.length>0&&(f+=`
`)):(p=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),f=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fi?"#define TONE_MAPPING":"",e.toneMapping!==fi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==fi?o1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,s1("linearToOutputTexel",e.outputColorSpace),r1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),r=Ul(r),r=Th(r,e),r=Eh(r,e),a=Ul(a),a=Th(a,e),a=Eh(a,e),r=Ch(r),a=Ch(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,f=["#define varying in",e.glslVersion===Hc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=y+p+r,x=y+f+a,C=Mh(s,s.VERTEX_SHADER,_),T=Mh(s,s.FRAGMENT_SHADER,x);s.attachShader(v,C),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(v).trim(),N=s.getShaderInfoLog(C).trim(),O=s.getShaderInfoLog(T).trim();let q=!0,W=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,C,T);else{const et=Sh(s,C,"vertex"),k=Sh(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+et+`
`+k)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||O==="")&&(W=!1);W&&(R.diagnostics={runnable:q,programLog:B,vertexShader:{log:N,prefix:p},fragmentShader:{log:O,prefix:f}})}s.deleteShader(C),s.deleteShader(T),E=new cr(s,v),b=c1(s,v)}let E;this.getUniforms=function(){return E===void 0&&A(this),E};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,t1)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=e1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=T,this}let _1=0;class M1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new w1(t),e.set(t,n)),n}}class w1{constructor(t){this.id=_1++,this.code=t,this.usedTimes=0}}function S1(i,t,e,n,s,o,r){const a=new dc,l=new M1,c=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let m=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function p(b,w,R,B,N){const O=B.fog,q=N.geometry,W=b.isMeshStandardMaterial?B.environment:null,et=(b.isMeshStandardMaterial?e:t).get(b.envMap||W),k=et&&et.mapping===Dr?et.image.height:null,V=g[b.type];b.precision!==null&&(m=s.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const j=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nt=j!==void 0?j.length:0;let _t=0;q.morphAttributes.position!==void 0&&(_t=1),q.morphAttributes.normal!==void 0&&(_t=2),q.morphAttributes.color!==void 0&&(_t=3);let ct,$,J,at;if(V){const ce=Pn[V];ct=ce.vertexShader,$=ce.fragmentShader}else ct=b.vertexShader,$=b.fragmentShader,l.update(b),J=l.getVertexShaderID(b),at=l.getFragmentShaderID(b);const X=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Dt=N.isInstancedMesh===!0,Nt=N.isBatchedMesh===!0,te=!!b.map,Ft=!!b.matcap,de=!!et,H=!!b.aoMap,Ge=!!b.lightMap,Qt=!!b.bumpMap,Jt=!!b.normalMap,Ut=!!b.displacementMap,ue=!!b.emissiveMap,Bt=!!b.metalnessMap,I=!!b.roughnessMap,S=b.anisotropy>0,K=b.clearcoat>0,st=b.dispersion>0,lt=b.iridescence>0,it=b.sheen>0,Rt=b.transmission>0,vt=S&&!!b.anisotropyMap,Mt=K&&!!b.clearcoatMap,ne=K&&!!b.clearcoatNormalMap,ht=K&&!!b.clearcoatRoughnessMap,wt=lt&&!!b.iridescenceMap,Ot=lt&&!!b.iridescenceThicknessMap,Gt=it&&!!b.sheenColorMap,St=it&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Yt=!!b.specularColorMap,xe=!!b.specularIntensityMap,U=Rt&&!!b.transmissionMap,gt=Rt&&!!b.thicknessMap,Q=!!b.gradientMap,ot=!!b.alphaMap,bt=b.alphaTest>0,yt=!!b.alphaHash,Wt=!!b.extensions;let Ee=fi;b.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Ee=i.toneMapping);const Ue={shaderID:V,shaderType:b.type,shaderName:b.name,vertexShader:ct,fragmentShader:$,defines:b.defines,customVertexShaderID:J,customFragmentShaderID:at,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Nt,batchingColor:Nt&&N._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&N.instanceColor!==null,instancingMorph:Dt&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:X===null?i.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:Is,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:Ft,envMap:de,envMapMode:de&&et.mapping,envMapCubeUVHeight:k,aoMap:H,lightMap:Ge,bumpMap:Qt,normalMap:Jt,displacementMap:u&&Ut,emissiveMap:ue,normalMapObjectSpace:Jt&&b.normalMapType===vf,normalMapTangentSpace:Jt&&b.normalMapType===Rd,metalnessMap:Bt,roughnessMap:I,anisotropy:S,anisotropyMap:vt,clearcoat:K,clearcoatMap:Mt,clearcoatNormalMap:ne,clearcoatRoughnessMap:ht,dispersion:st,iridescence:lt,iridescenceMap:wt,iridescenceThicknessMap:Ot,sheen:it,sheenColorMap:Gt,sheenRoughnessMap:St,specularMap:ee,specularColorMap:Yt,specularIntensityMap:xe,transmission:Rt,transmissionMap:U,thicknessMap:gt,gradientMap:Q,opaque:b.transparent===!1&&b.blending===gs&&b.alphaToCoverage===!1,alphaMap:ot,alphaTest:bt,alphaHash:yt,combine:b.combine,mapUv:te&&v(b.map.channel),aoMapUv:H&&v(b.aoMap.channel),lightMapUv:Ge&&v(b.lightMap.channel),bumpMapUv:Qt&&v(b.bumpMap.channel),normalMapUv:Jt&&v(b.normalMap.channel),displacementMapUv:Ut&&v(b.displacementMap.channel),emissiveMapUv:ue&&v(b.emissiveMap.channel),metalnessMapUv:Bt&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:vt&&v(b.anisotropyMap.channel),clearcoatMapUv:Mt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:St&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:Yt&&v(b.specularColorMap.channel),specularIntensityMapUv:xe&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:gt&&v(b.thicknessMap.channel),alphaMapUv:ot&&v(b.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Jt||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(te||ot),fog:!!O,useFog:b.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:mt,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:_t,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ee,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&ie.getTransfer(b.map.colorSpace)===fe,decodeVideoTextureEmissive:ue&&b.emissiveMap.isVideoTexture===!0&&ie.getTransfer(b.emissiveMap.colorSpace)===fe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===cn,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&b.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ue.vertexUv1s=c.has(1),Ue.vertexUv2s=c.has(2),Ue.vertexUv3s=c.has(3),c.clear(),Ue}function f(b){const w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),b.push(a.mask)}function x(b){const w=g[b.type];let R;if(w){const B=Pn[w];R=ap.clone(B.uniforms)}else R=b.uniforms;return R}function C(b,w){let R;for(let B=0,N=h.length;B<N;B++){const O=h[B];if(O.cacheKey===w){R=O,++R.usedTimes;break}}return R===void 0&&(R=new b1(i,w,b,o),h.push(R)),R}function T(b){if(--b.usedTimes===0){const w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function E(){l.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:x,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:h,dispose:E}}function T1(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function E1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ph(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(d,u,m,g,v,p){let f=i[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:v,group:p},i[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=v,f.group=p),t++,f}function a(d,u,m,g,v,p){const f=r(d,u,m,g,v,p);m.transmission>0?n.push(f):m.transparent===!0?s.push(f):e.push(f)}function l(d,u,m,g,v,p){const f=r(d,u,m,g,v,p);m.transmission>0?n.unshift(f):m.transparent===!0?s.unshift(f):e.unshift(f)}function c(d,u){e.length>1&&e.sort(d||E1),n.length>1&&n.sort(u||Lh),s.length>1&&s.sort(u||Lh)}function h(){for(let d=t,u=i.length;d<u;d++){const m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:h,sort:c}}function C1(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ph,i.set(n,[r])):s>=o.length?(r=new Ph,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function A1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Ht};break;case"SpotLight":e={position:new D,direction:new D,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function L1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let P1=0;function R1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function k1(i){const t=new A1,e=L1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);const s=new D,o=new ye,r=new ye;function a(c){let h=0,d=0,u=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let m=0,g=0,v=0,p=0,f=0,y=0,_=0,x=0,C=0,T=0,A=0;c.sort(R1);for(let b=0,w=c.length;b<w;b++){const R=c[b],B=R.color,N=R.intensity,O=R.distance,q=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=B.r*N,d+=B.g*N,u+=B.b*N;else if(R.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(R.sh.coefficients[W],N);A++}else if(R.isDirectionalLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const et=R.shadow,k=e.get(R);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=q,n.directionalShadowMatrix[m]=R.shadow.matrix,y++}n.directional[m]=W,m++}else if(R.isSpotLight){const W=t.get(R);W.position.setFromMatrixPosition(R.matrixWorld),W.color.copy(B).multiplyScalar(N),W.distance=O,W.coneCos=Math.cos(R.angle),W.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),W.decay=R.decay,n.spot[v]=W;const et=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,et.updateMatrices(R),R.castShadow&&T++),n.spotLightMatrix[v]=et.matrix,R.castShadow){const k=e.get(R);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,n.spotShadow[v]=k,n.spotShadowMap[v]=q,x++}v++}else if(R.isRectAreaLight){const W=t.get(R);W.color.copy(B).multiplyScalar(N),W.halfWidth.set(R.width*.5,0,0),W.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=W,p++}else if(R.isPointLight){const W=t.get(R);if(W.color.copy(R.color).multiplyScalar(R.intensity),W.distance=R.distance,W.decay=R.decay,R.castShadow){const et=R.shadow,k=e.get(R);k.shadowIntensity=et.intensity,k.shadowBias=et.bias,k.shadowNormalBias=et.normalBias,k.shadowRadius=et.radius,k.shadowMapSize=et.mapSize,k.shadowCameraNear=et.camera.near,k.shadowCameraFar=et.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=W,g++}else if(R.isHemisphereLight){const W=t.get(R);W.skyColor.copy(R.color).multiplyScalar(N),W.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[f]=W,f++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const E=n.hash;(E.directionalLength!==m||E.pointLength!==g||E.spotLength!==v||E.rectAreaLength!==p||E.hemiLength!==f||E.numDirectionalShadows!==y||E.numPointShadows!==_||E.numSpotShadows!==x||E.numSpotMaps!==C||E.numLightProbes!==A)&&(n.directional.length=m,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,E.directionalLength=m,E.pointLength=g,E.spotLength=v,E.rectAreaLength=p,E.hemiLength=f,E.numDirectionalShadows=y,E.numPointShadows=_,E.numSpotShadows=x,E.numSpotMaps=C,E.numLightProbes=A,n.version=P1++)}function l(c,h){let d=0,u=0,m=0,g=0,v=0;const p=h.matrixWorldInverse;for(let f=0,y=c.length;f<y;f++){const _=c[f];if(_.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),d++}else if(_.isSpotLight){const x=n.spot[m];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(p),m++}else if(_.isRectAreaLight){const x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),r.identity(),o.copy(_.matrixWorld),o.premultiply(p),r.extractRotation(o),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(_.isPointLight){const x=n.point[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(p),u++}else if(_.isHemisphereLight){const x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function Rh(i){const t=new k1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function o(h){e.push(h)}function r(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function I1(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Rh(i),t.set(s,[a])):o>=r.length?(a=new Rh(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class N1 extends Hi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=mf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class D1 extends Hi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,U1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function O1(i,t,e){let n=new uc;const s=new pt,o=new pt,r=new me,a=new N1({depthPacking:gf}),l=new D1,c={},h=e.maxTextureSize,d={[pi]:Ke,[Ke]:pi,[cn]:cn},u=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:B1,fragmentShader:U1}),m=u.clone();m.defines.HORIZONTAL_PASS=1;const g=new Be;g.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new P(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gd;let f=this.type;this.render=function(T,A,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;const b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),B=i.state;B.setBlending(ui),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const N=f!==$n&&this.type===$n,O=f===$n&&this.type!==$n;for(let q=0,W=T.length;q<W;q++){const et=T[q],k=et.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const V=k.getFrameExtents();if(s.multiply(V),o.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(o.x=Math.floor(h/V.x),s.x=o.x*V.x,k.mapSize.x=o.x),s.y>h&&(o.y=Math.floor(h/V.y),s.y=o.y*V.y,k.mapSize.y=o.y)),k.map===null||N===!0||O===!0){const nt=this.type!==$n?{minFilter:Tn,magFilter:Tn}:{};k.map!==null&&k.map.dispose(),k.map=new Bi(s.x,s.y,nt),k.map.texture.name=et.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();const j=k.getViewportCount();for(let nt=0;nt<j;nt++){const _t=k.getViewport(nt);r.set(o.x*_t.x,o.y*_t.y,o.x*_t.z,o.y*_t.w),B.viewport(r),k.updateMatrices(et,nt),n=k.getFrustum(),x(A,E,k.camera,et,this.type)}k.isPointLightShadow!==!0&&this.type===$n&&y(k,E),k.needsUpdate=!1}f=this.type,p.needsUpdate=!1,i.setRenderTarget(b,w,R)};function y(T,A){const E=t.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bi(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,E,u,v,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,E,m,v,null)}function _(T,A,E,b){let w=null;const R=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(R!==void 0)w=R;else if(w=E.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=w.uuid,N=A.uuid;let O=c[B];O===void 0&&(O={},c[B]=O);let q=O[N];q===void 0&&(q=w.clone(),O[N]=q,A.addEventListener("dispose",C)),w=q}if(w.visible=A.visible,w.wireframe=A.wireframe,b===$n?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:d[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,E.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=i.properties.get(w);B.light=E}return w}function x(T,A,E,b,w){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&w===$n)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);const N=t.update(T),O=T.material;if(Array.isArray(O)){const q=N.groups;for(let W=0,et=q.length;W<et;W++){const k=q[W],V=O[k.materialIndex];if(V&&V.visible){const j=_(T,V,b,w);T.onBeforeShadow(i,T,A,E,N,j,k),i.renderBufferDirect(E,null,N,j,T,k),T.onAfterShadow(i,T,A,E,N,j,k)}}}else if(O.visible){const q=_(T,O,b,w);T.onBeforeShadow(i,T,A,E,N,q,null),i.renderBufferDirect(E,null,N,q,T,null),T.onAfterShadow(i,T,A,E,N,q,null)}}const B=T.children;for(let N=0,O=B.length;N<O;N++)x(B[N],A,E,b,w)}function C(T){T.target.removeEventListener("dispose",C);for(const E in c){const b=c[E],w=T.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}const F1={[Ja]:tl,[el]:sl,[nl]:ol,[ws]:il,[tl]:Ja,[sl]:el,[ol]:nl,[il]:ws};function z1(i,t){function e(){let U=!1;const gt=new me;let Q=null;const ot=new me(0,0,0,0);return{setMask:function(bt){Q!==bt&&!U&&(i.colorMask(bt,bt,bt,bt),Q=bt)},setLocked:function(bt){U=bt},setClear:function(bt,yt,Wt,Ee,Ue){Ue===!0&&(bt*=Ee,yt*=Ee,Wt*=Ee),gt.set(bt,yt,Wt,Ee),ot.equals(gt)===!1&&(i.clearColor(bt,yt,Wt,Ee),ot.copy(gt))},reset:function(){U=!1,Q=null,ot.set(-1,0,0,0)}}}function n(){let U=!1,gt=!1,Q=null,ot=null,bt=null;return{setReversed:function(yt){if(gt!==yt){const Wt=t.get("EXT_clip_control");gt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const Ee=bt;bt=null,this.setClear(Ee)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?X(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(yt){Q!==yt&&!U&&(i.depthMask(yt),Q=yt)},setFunc:function(yt){if(gt&&(yt=F1[yt]),ot!==yt){switch(yt){case Ja:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ws:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=yt}},setLocked:function(yt){U=yt},setClear:function(yt){bt!==yt&&(gt&&(yt=1-yt),i.clearDepth(yt),bt=yt)},reset:function(){U=!1,Q=null,ot=null,bt=null,gt=!1}}}function s(){let U=!1,gt=null,Q=null,ot=null,bt=null,yt=null,Wt=null,Ee=null,Ue=null;return{setTest:function(ce){U||(ce?X(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(ce){gt!==ce&&!U&&(i.stencilMask(ce),gt=ce)},setFunc:function(ce,pn,Bn){(Q!==ce||ot!==pn||bt!==Bn)&&(i.stencilFunc(ce,pn,Bn),Q=ce,ot=pn,bt=Bn)},setOp:function(ce,pn,Bn){(yt!==ce||Wt!==pn||Ee!==Bn)&&(i.stencilOp(ce,pn,Bn),yt=ce,Wt=pn,Ee=Bn)},setLocked:function(ce){U=ce},setClear:function(ce){Ue!==ce&&(i.clearStencil(ce),Ue=ce)},reset:function(){U=!1,gt=null,Q=null,ot=null,bt=null,yt=null,Wt=null,Ee=null,Ue=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},d={},u=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,_=null,x=null,C=null,T=null,A=new Ht(0,0,0),E=0,b=!1,w=null,R=null,B=null,N=null,O=null;const q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,et=0;const k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=et>=1):k.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=et>=2);let V=null,j={};const nt=i.getParameter(i.SCISSOR_BOX),_t=i.getParameter(i.VIEWPORT),ct=new me().fromArray(nt),$=new me().fromArray(_t);function J(U,gt,Q,ot){const bt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(U,yt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Q;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(gt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return yt}const at={};at[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),at[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),at[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),X(i.DEPTH_TEST),r.setFunc(ws),Qt(!1),Jt(Uc),X(i.CULL_FACE),H(ui);function X(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function mt(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function Dt(U,gt){return d[U]!==gt?(i.bindFramebuffer(U,gt),d[U]=gt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=gt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Nt(U,gt){let Q=m,ot=!1;if(U){Q=u.get(gt),Q===void 0&&(Q=[],u.set(gt,Q));const bt=U.textures;if(Q.length!==bt.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Wt=bt.length;yt<Wt;yt++)Q[yt]=i.COLOR_ATTACHMENT0+yt;Q.length=bt.length,ot=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ot=!0);ot&&i.drawBuffers(Q)}function te(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Ft={[Ei]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[$u]:i.FUNC_REVERSE_SUBTRACT};Ft[Vu]=i.MIN,Ft[Wu]=i.MAX;const de={[Ku]:i.ZERO,[Xu]:i.ONE,[qu]:i.SRC_COLOR,[ja]:i.SRC_ALPHA,[tf]:i.SRC_ALPHA_SATURATE,[Qu]:i.DST_COLOR,[Zu]:i.DST_ALPHA,[Yu]:i.ONE_MINUS_SRC_COLOR,[Qa]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[ju]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[nf]:i.ONE_MINUS_CONSTANT_COLOR,[sf]:i.CONSTANT_ALPHA,[of]:i.ONE_MINUS_CONSTANT_ALPHA};function H(U,gt,Q,ot,bt,yt,Wt,Ee,Ue,ce){if(U===ui){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(X(i.BLEND),v=!0),U!==Hu){if(U!==p||ce!==b){if((f!==Ei||x!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,x=Ei),ce)switch(U){case gs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.ONE,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case gs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ao:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Oc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,_=null,C=null,T=null,A.set(0,0,0),E=0,p=U,b=ce}return}bt=bt||gt,yt=yt||Q,Wt=Wt||ot,(gt!==f||bt!==x)&&(i.blendEquationSeparate(Ft[gt],Ft[bt]),f=gt,x=bt),(Q!==y||ot!==_||yt!==C||Wt!==T)&&(i.blendFuncSeparate(de[Q],de[ot],de[yt],de[Wt]),y=Q,_=ot,C=yt,T=Wt),(Ee.equals(A)===!1||Ue!==E)&&(i.blendColor(Ee.r,Ee.g,Ee.b,Ue),A.copy(Ee),E=Ue),p=U,b=!1}function Ge(U,gt){U.side===cn?mt(i.CULL_FACE):X(i.CULL_FACE);let Q=U.side===Ke;gt&&(Q=!Q),Qt(Q),U.blending===gs&&U.transparent===!1?H(ui):H(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),o.setMask(U.colorWrite);const ot=U.stencilWrite;a.setTest(ot),ot&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),ue(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?X(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Qt(U){w!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),w=U)}function Jt(U){U!==Fu?(X(i.CULL_FACE),U!==R&&(U===Uc?i.cullFace(i.BACK):U===zu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=U}function Ut(U){U!==B&&(W&&i.lineWidth(U),B=U)}function ue(U,gt,Q){U?(X(i.POLYGON_OFFSET_FILL),(N!==gt||O!==Q)&&(i.polygonOffset(gt,Q),N=gt,O=Q)):mt(i.POLYGON_OFFSET_FILL)}function Bt(U){U?X(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function I(U){U===void 0&&(U=i.TEXTURE0+q-1),V!==U&&(i.activeTexture(U),V=U)}function S(U,gt,Q){Q===void 0&&(V===null?Q=i.TEXTURE0+q-1:Q=V);let ot=j[Q];ot===void 0&&(ot={type:void 0,texture:void 0},j[Q]=ot),(ot.type!==U||ot.texture!==gt)&&(V!==Q&&(i.activeTexture(Q),V=Q),i.bindTexture(U,gt||at[U]),ot.type=U,ot.texture=gt)}function K(){const U=j[V];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function it(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(U){ct.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ct.copy(U))}function St(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function ee(U,gt){let Q=c.get(gt);Q===void 0&&(Q=new WeakMap,c.set(gt,Q));let ot=Q.get(U);ot===void 0&&(ot=i.getUniformBlockIndex(gt,U.name),Q.set(U,ot))}function Yt(U,gt){const ot=c.get(gt).get(U);l.get(gt)!==ot&&(i.uniformBlockBinding(gt,ot,U.__bindingPointIndex),l.set(gt,ot))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},V=null,j={},d={},u=new WeakMap,m=[],g=null,v=!1,p=null,f=null,y=null,_=null,x=null,C=null,T=null,A=new Ht(0,0,0),E=0,b=!1,w=null,R=null,B=null,N=null,O=null,ct.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:X,disable:mt,bindFramebuffer:Dt,drawBuffers:Nt,useProgram:te,setBlending:H,setMaterial:Ge,setFlipSided:Qt,setCullFace:Jt,setLineWidth:Ut,setPolygonOffset:ue,setScissorTest:Bt,activeTexture:I,bindTexture:S,unbindTexture:K,compressedTexImage2D:st,compressedTexImage3D:lt,texImage2D:wt,texImage3D:Ot,updateUBOMapping:ee,uniformBlockBinding:Yt,texStorage2D:ne,texStorage3D:ht,texSubImage2D:it,texSubImage3D:Rt,compressedTexSubImage2D:vt,compressedTexSubImage3D:Mt,scissor:Gt,viewport:St,reset:xe}}function kh(i,t,e,n){const s=H1(n);switch(e){case Sd:return i*t;case Ed:return i*t;case Cd:return i*t*2;case Ad:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Ld:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case Td:return i*t*3/s.components*s.byteLength;case Mn:return i*t*4/s.components*s.byteLength;case lc:return i*t*4/s.components*s.byteLength;case sr:case or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rr:case ar:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hl:case ul:return Math.max(i,16)*Math.max(t,8)/4;case cl:case dl:return Math.max(i,8)*Math.max(t,8)/2;case fl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lr:case Pl:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Pd:case kl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Il:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function H1(i){switch(i){case Jn:case _d:return{byteLength:1,components:1};case lo:case Md:case vo:return{byteLength:2,components:1};case sc:case oc:return{byteLength:2,components:4};case Di:case ic:case Kn:return{byteLength:4,components:1};case wd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function G1(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap;let d;const u=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):_r("canvas")}function v(I,S,K){let st=1;const lt=Bt(I);if((lt.width>K||lt.height>K)&&(st=K/Math.max(lt.width,lt.height)),st<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const it=Math.floor(st*lt.width),Rt=Math.floor(st*lt.height);d===void 0&&(d=g(it,Rt));const vt=S?g(it,Rt):d;return vt.width=it,vt.height=Rt,vt.getContext("2d").drawImage(I,0,0,it,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+it+"x"+Rt+")."),vt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),I;return I}function p(I){return I.generateMipmaps}function f(I){i.generateMipmap(I)}function y(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(I,S,K,st,lt=!1){if(I!==null){if(i[I]!==void 0)return i[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let it=S;if(S===i.RED&&(K===i.FLOAT&&(it=i.R32F),K===i.HALF_FLOAT&&(it=i.R16F),K===i.UNSIGNED_BYTE&&(it=i.R8)),S===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.R8UI),K===i.UNSIGNED_SHORT&&(it=i.R16UI),K===i.UNSIGNED_INT&&(it=i.R32UI),K===i.BYTE&&(it=i.R8I),K===i.SHORT&&(it=i.R16I),K===i.INT&&(it=i.R32I)),S===i.RG&&(K===i.FLOAT&&(it=i.RG32F),K===i.HALF_FLOAT&&(it=i.RG16F),K===i.UNSIGNED_BYTE&&(it=i.RG8)),S===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RG8UI),K===i.UNSIGNED_SHORT&&(it=i.RG16UI),K===i.UNSIGNED_INT&&(it=i.RG32UI),K===i.BYTE&&(it=i.RG8I),K===i.SHORT&&(it=i.RG16I),K===i.INT&&(it=i.RG32I)),S===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGB8UI),K===i.UNSIGNED_SHORT&&(it=i.RGB16UI),K===i.UNSIGNED_INT&&(it=i.RGB32UI),K===i.BYTE&&(it=i.RGB8I),K===i.SHORT&&(it=i.RGB16I),K===i.INT&&(it=i.RGB32I)),S===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(it=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(it=i.RGBA16UI),K===i.UNSIGNED_INT&&(it=i.RGBA32UI),K===i.BYTE&&(it=i.RGBA8I),K===i.SHORT&&(it=i.RGBA16I),K===i.INT&&(it=i.RGBA32I)),S===i.RGB&&K===i.UNSIGNED_INT_5_9_9_9_REV&&(it=i.RGB9_E5),S===i.RGBA){const Rt=lt?Br:ie.getTransfer(st);K===i.FLOAT&&(it=i.RGBA32F),K===i.HALF_FLOAT&&(it=i.RGBA16F),K===i.UNSIGNED_BYTE&&(it=Rt===fe?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT_4_4_4_4&&(it=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(it=i.RGB5_A1)}return(it===i.R16F||it===i.R32F||it===i.RG16F||it===i.RG32F||it===i.RGBA16F||it===i.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function x(I,S){let K;return I?S===null||S===Di||S===Es?K=i.DEPTH24_STENCIL8:S===Kn?K=i.DEPTH32F_STENCIL8:S===lo&&(K=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Di||S===Es?K=i.DEPTH_COMPONENT24:S===Kn?K=i.DEPTH_COMPONENT32F:S===lo&&(K=i.DEPTH_COMPONENT16),K}function C(I,S){return p(I)===!0||I.isFramebufferTexture&&I.minFilter!==Tn&&I.minFilter!==kn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function T(I){const S=I.target;S.removeEventListener("dispose",T),E(S),S.isVideoTexture&&h.delete(S)}function A(I){const S=I.target;S.removeEventListener("dispose",A),w(S)}function E(I){const S=n.get(I);if(S.__webglInit===void 0)return;const K=I.source,st=u.get(K);if(st){const lt=st[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&b(I),Object.keys(st).length===0&&u.delete(K)}n.remove(I)}function b(I){const S=n.get(I);i.deleteTexture(S.__webglTexture);const K=I.source,st=u.get(K);delete st[S.__cacheKey],r.memory.textures--}function w(I){const S=n.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),n.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(S.__webglFramebuffer[st]))for(let lt=0;lt<S.__webglFramebuffer[st].length;lt++)i.deleteFramebuffer(S.__webglFramebuffer[st][lt]);else i.deleteFramebuffer(S.__webglFramebuffer[st]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[st])}else{if(Array.isArray(S.__webglFramebuffer))for(let st=0;st<S.__webglFramebuffer.length;st++)i.deleteFramebuffer(S.__webglFramebuffer[st]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let st=0;st<S.__webglColorRenderbuffer.length;st++)S.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[st]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const K=I.textures;for(let st=0,lt=K.length;st<lt;st++){const it=n.get(K[st]);it.__webglTexture&&(i.deleteTexture(it.__webglTexture),r.memory.textures--),n.remove(K[st])}n.remove(I)}let R=0;function B(){R=0}function N(){const I=R;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),R+=1,I}function O(I){const S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function q(I,S){const K=n.get(I);if(I.isVideoTexture&&Ut(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){const st=I.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(K,I,S);return}}e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+S)}function W(I,S){const K=n.get(I);if(I.version>0&&K.__version!==I.version){$(K,I,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+S)}function et(I,S){const K=n.get(I);if(I.version>0&&K.__version!==I.version){$(K,I,S);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+S)}function k(I,S){const K=n.get(I);if(I.version>0&&K.__version!==I.version){J(K,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+S)}const V={[Qn]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[ll]:i.MIRRORED_REPEAT},j={[Tn]:i.NEAREST,[pf]:i.NEAREST_MIPMAP_NEAREST,[wo]:i.NEAREST_MIPMAP_LINEAR,[kn]:i.LINEAR,[$r]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},nt={[yf]:i.NEVER,[Sf]:i.ALWAYS,[xf]:i.LESS,[kd]:i.LEQUAL,[bf]:i.EQUAL,[wf]:i.GEQUAL,[_f]:i.GREATER,[Mf]:i.NOTEQUAL};function _t(I,S){if(S.type===Kn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===kn||S.magFilter===$r||S.magFilter===wo||S.magFilter===Pi||S.minFilter===kn||S.minFilter===$r||S.minFilter===wo||S.minFilter===Pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,V[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,j[S.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,j[S.minFilter]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Tn||S.minFilter!==wo&&S.minFilter!==Pi||S.type===Kn&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ct(I,S){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",T));const st=S.source;let lt=u.get(st);lt===void 0&&(lt={},u.set(st,lt));const it=O(S);if(it!==I.__cacheKey){lt[it]===void 0&&(lt[it]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,K=!0),lt[it].usedTimes++;const Rt=lt[I.__cacheKey];Rt!==void 0&&(lt[I.__cacheKey].usedTimes--,Rt.usedTimes===0&&b(S)),I.__cacheKey=it,I.__webglTexture=lt[it].texture}return K}function $(I,S,K){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);const lt=ct(I,S),it=S.source;e.bindTexture(st,I.__webglTexture,i.TEXTURE0+K);const Rt=n.get(it);if(it.version!==Rt.__version||lt===!0){e.activeTexture(i.TEXTURE0+K);const vt=ie.getPrimaries(ie.workingColorSpace),Mt=S.colorSpace===hi?null:ie.getPrimaries(S.colorSpace),ne=S.colorSpace===hi||vt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ht=v(S.image,!1,s.maxTextureSize);ht=ue(S,ht);const wt=o.convert(S.format,S.colorSpace),Ot=o.convert(S.type);let Gt=_(S.internalFormat,wt,Ot,S.colorSpace,S.isVideoTexture);_t(st,S);let St;const ee=S.mipmaps,Yt=S.isVideoTexture!==!0,xe=Rt.__version===void 0||lt===!0,U=it.dataReady,gt=C(S,ht);if(S.isDepthTexture)Gt=x(S.format===Cs,S.type),xe&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ht.width,ht.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,wt,Ot,null));else if(S.isDataTexture)if(ee.length>0){Yt&&xe&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)St=ee[Q],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,St.width,St.height,wt,Ot,St.data):e.texImage2D(i.TEXTURE_2D,Q,Gt,St.width,St.height,0,wt,Ot,St.data);S.generateMipmaps=!1}else Yt?(xe&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ht.width,ht.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht.width,ht.height,wt,Ot,ht.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ht.width,ht.height,0,wt,Ot,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ee[0].width,ee[0].height,ht.depth);for(let Q=0,ot=ee.length;Q<ot;Q++)if(St=ee[Q],S.format!==Mn)if(wt!==null)if(Yt){if(U)if(S.layerUpdates.size>0){const bt=kh(St.width,St.height,S.format,S.type);for(const yt of S.layerUpdates){const Wt=St.data.subarray(yt*bt/St.data.BYTES_PER_ELEMENT,(yt+1)*bt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,yt,St.width,St.height,1,wt,Wt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,St.width,St.height,ht.depth,wt,St.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Q,Gt,St.width,St.height,ht.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Q,0,0,0,St.width,St.height,ht.depth,wt,Ot,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Q,Gt,St.width,St.height,ht.depth,0,wt,Ot,St.data)}else{Yt&&xe&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ee[0].width,ee[0].height);for(let Q=0,ot=ee.length;Q<ot;Q++)St=ee[Q],S.format!==Mn?wt!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Q,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,Q,Gt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,St.width,St.height,wt,Ot,St.data):e.texImage2D(i.TEXTURE_2D,Q,Gt,St.width,St.height,0,wt,Ot,St.data)}else if(S.isDataArrayTexture)if(Yt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ht.width,ht.height,ht.depth),U)if(S.layerUpdates.size>0){const Q=kh(ht.width,ht.height,S.format,S.type);for(const ot of S.layerUpdates){const bt=ht.data.subarray(ot*Q/ht.data.BYTES_PER_ELEMENT,(ot+1)*Q/ht.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ht.width,ht.height,1,wt,Ot,bt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,wt,Ot,ht.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ht.width,ht.height,ht.depth,0,wt,Ot,ht.data);else if(S.isData3DTexture)Yt?(xe&&e.texStorage3D(i.TEXTURE_3D,gt,Gt,ht.width,ht.height,ht.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,wt,Ot,ht.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ht.width,ht.height,ht.depth,0,wt,Ot,ht.data);else if(S.isFramebufferTexture){if(xe)if(Yt)e.texStorage2D(i.TEXTURE_2D,gt,Gt,ht.width,ht.height);else{let Q=ht.width,ot=ht.height;for(let bt=0;bt<gt;bt++)e.texImage2D(i.TEXTURE_2D,bt,Gt,Q,ot,0,wt,Ot,null),Q>>=1,ot>>=1}}else if(ee.length>0){if(Yt&&xe){const Q=Bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,gt,Gt,Q.width,Q.height)}for(let Q=0,ot=ee.length;Q<ot;Q++)St=ee[Q],Yt?U&&e.texSubImage2D(i.TEXTURE_2D,Q,0,0,wt,Ot,St):e.texImage2D(i.TEXTURE_2D,Q,Gt,wt,Ot,St);S.generateMipmaps=!1}else if(Yt){if(xe){const Q=Bt(ht);e.texStorage2D(i.TEXTURE_2D,gt,Gt,Q.width,Q.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,wt,Ot,ht)}else e.texImage2D(i.TEXTURE_2D,0,Gt,wt,Ot,ht);p(S)&&f(st),Rt.__version=it.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function J(I,S,K){if(S.image.length!==6)return;const st=ct(I,S),lt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+K);const it=n.get(lt);if(lt.version!==it.__version||st===!0){e.activeTexture(i.TEXTURE0+K);const Rt=ie.getPrimaries(ie.workingColorSpace),vt=S.colorSpace===hi?null:ie.getPrimaries(S.colorSpace),Mt=S.colorSpace===hi||Rt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);const ne=S.isCompressedTexture||S.image[0].isCompressedTexture,ht=S.image[0]&&S.image[0].isDataTexture,wt=[];for(let ot=0;ot<6;ot++)!ne&&!ht?wt[ot]=v(S.image[ot],!0,s.maxCubemapSize):wt[ot]=ht?S.image[ot].image:S.image[ot],wt[ot]=ue(S,wt[ot]);const Ot=wt[0],Gt=o.convert(S.format,S.colorSpace),St=o.convert(S.type),ee=_(S.internalFormat,Gt,St,S.colorSpace),Yt=S.isVideoTexture!==!0,xe=it.__version===void 0||st===!0,U=lt.dataReady;let gt=C(S,Ot);_t(i.TEXTURE_CUBE_MAP,S);let Q;if(ne){Yt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ee,Ot.width,Ot.height);for(let ot=0;ot<6;ot++){Q=wt[ot].mipmaps;for(let bt=0;bt<Q.length;bt++){const yt=Q[bt];S.format!==Mn?Gt!==null?Yt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,ee,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,0,0,yt.width,yt.height,Gt,St,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt,ee,yt.width,yt.height,0,Gt,St,yt.data)}}}else{if(Q=S.mipmaps,Yt&&xe){Q.length>0&&gt++;const ot=Bt(wt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ee,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ht){Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,wt[ot].width,wt[ot].height,Gt,St,wt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,wt[ot].width,wt[ot].height,0,Gt,St,wt[ot].data);for(let bt=0;bt<Q.length;bt++){const Wt=Q[bt].image[ot].image;Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,Wt.width,Wt.height,Gt,St,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,ee,Wt.width,Wt.height,0,Gt,St,Wt.data)}}else{Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Gt,St,wt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ee,Gt,St,wt[ot]);for(let bt=0;bt<Q.length;bt++){const yt=Q[bt];Yt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,0,0,Gt,St,yt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,bt+1,ee,Gt,St,yt.image[ot])}}}p(S)&&f(i.TEXTURE_CUBE_MAP),it.__version=lt.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function at(I,S,K,st,lt,it){const Rt=o.convert(K.format,K.colorSpace),vt=o.convert(K.type),Mt=_(K.internalFormat,Rt,vt,K.colorSpace),ne=n.get(S),ht=n.get(K);if(ht.__renderTarget=S,!ne.__hasExternalTextures){const wt=Math.max(1,S.width>>it),Ot=Math.max(1,S.height>>it);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,it,Mt,wt,Ot,S.depth,0,Rt,vt,null):e.texImage2D(lt,it,Mt,wt,Ot,0,Rt,vt,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Jt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,lt,ht.__webglTexture,0,Qt(S)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,lt,ht.__webglTexture,it),e.bindFramebuffer(i.FRAMEBUFFER,null)}function X(I,S,K){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){const st=S.depthTexture,lt=st&&st.isDepthTexture?st.type:null,it=x(S.stencilBuffer,lt),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=Qt(S);Jt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,vt,it,S.width,S.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,vt,it,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,it,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,I)}else{const st=S.textures;for(let lt=0;lt<st.length;lt++){const it=st[lt],Rt=o.convert(it.format,it.colorSpace),vt=o.convert(it.type),Mt=_(it.internalFormat,Rt,vt,it.colorSpace),ne=Qt(S);K&&Jt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,Mt,S.width,S.height):Jt(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,Mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(I,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(S.depthTexture);st.__renderTarget=S,(!st.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),q(S.depthTexture,0);const lt=st.__webglTexture,it=Qt(S);if(S.depthTexture.format===vs)Jt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(S.depthTexture.format===Cs)Jt(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,it):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function Dt(I){const S=n.get(I),K=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){const st=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){const lt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",lt)};st.addEventListener("dispose",lt),S.__depthDisposeCallback=lt}S.__boundDepthTexture=st}if(I.depthTexture&&!S.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");mt(S.__webglFramebuffer,I)}else if(K){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),X(S.__webglDepthbuffer[st],I,!1);else{const lt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,it=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,it),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,it)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),X(S.__webglDepthbuffer,I,!1);else{const st=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(I,S,K){const st=n.get(I);S!==void 0&&at(st.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&Dt(I)}function te(I){const S=I.texture,K=n.get(I),st=n.get(S);I.addEventListener("dispose",A);const lt=I.textures,it=I.isWebGLCubeRenderTarget===!0,Rt=lt.length>1;if(Rt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,r.memory.textures++),it){K.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer[vt]=[];for(let Mt=0;Mt<S.mipmaps.length;Mt++)K.__webglFramebuffer[vt][Mt]=i.createFramebuffer()}else K.__webglFramebuffer[vt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){K.__webglFramebuffer=[];for(let vt=0;vt<S.mipmaps.length;vt++)K.__webglFramebuffer[vt]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let vt=0,Mt=lt.length;vt<Mt;vt++){const ne=n.get(lt[vt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),r.memory.textures++)}if(I.samples>0&&Jt(I)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let vt=0;vt<lt.length;vt++){const Mt=lt[vt];K.__webglColorRenderbuffer[vt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[vt]);const ne=o.convert(Mt.format,Mt.colorSpace),ht=o.convert(Mt.type),wt=_(Mt.internalFormat,ne,ht,Mt.colorSpace,I.isXRRenderTarget===!0),Ot=Qt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,wt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,K.__webglColorRenderbuffer[vt])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),X(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(it){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),_t(i.TEXTURE_CUBE_MAP,S);for(let vt=0;vt<6;vt++)if(S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)at(K.__webglFramebuffer[vt][Mt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,Mt);else at(K.__webglFramebuffer[vt],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let vt=0,Mt=lt.length;vt<Mt;vt++){const ne=lt[vt],ht=n.get(ne);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture),_t(i.TEXTURE_2D,ne),at(K.__webglFramebuffer,I,ne,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,0),p(ne)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let vt=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(vt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(vt,st.__webglTexture),_t(vt,S),S.mipmaps&&S.mipmaps.length>0)for(let Mt=0;Mt<S.mipmaps.length;Mt++)at(K.__webglFramebuffer[Mt],I,S,i.COLOR_ATTACHMENT0,vt,Mt);else at(K.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,vt,0);p(S)&&f(vt),e.unbindTexture()}I.depthBuffer&&Dt(I)}function Ft(I){const S=I.textures;for(let K=0,st=S.length;K<st;K++){const lt=S[K];if(p(lt)){const it=y(I),Rt=n.get(lt).__webglTexture;e.bindTexture(it,Rt),f(it),e.unbindTexture()}}}const de=[],H=[];function Ge(I){if(I.samples>0){if(Jt(I)===!1){const S=I.textures,K=I.width,st=I.height;let lt=i.COLOR_BUFFER_BIT;const it=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(I),vt=S.length>1;if(vt)for(let Mt=0;Mt<S.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let Mt=0;Mt<S.length;Mt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),vt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const ne=n.get(S[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,K,st,0,0,K,st,lt,i.NEAREST),l===!0&&(de.length=0,H.length=0,de.push(i.COLOR_ATTACHMENT0+Mt),I.depthBuffer&&I.resolveDepthBuffer===!1&&(de.push(it),H.push(it),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,H)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),vt)for(let Mt=0;Mt<S.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[Mt]);const ne=n.get(S[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Qt(I){return Math.min(s.maxSamples,I.samples)}function Jt(I){const S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ut(I){const S=r.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function ue(I,S){const K=I.colorSpace,st=I.format,lt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||K!==Is&&K!==hi&&(ie.getTransfer(K)===fe?(st!==Mn||lt!==Jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),S}function Bt(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=et,this.setTextureCube=k,this.rebindTextures=Nt,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=Jt}function $1(i,t){function e(n,s=hi){let o;const r=ie.getTransfer(s);if(n===Jn)return i.UNSIGNED_BYTE;if(n===sc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wd)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_d)return i.BYTE;if(n===Md)return i.SHORT;if(n===lo)return i.UNSIGNED_SHORT;if(n===ic)return i.INT;if(n===Di)return i.UNSIGNED_INT;if(n===Kn)return i.FLOAT;if(n===vo)return i.HALF_FLOAT;if(n===Sd)return i.ALPHA;if(n===Td)return i.RGB;if(n===Mn)return i.RGBA;if(n===Ed)return i.LUMINANCE;if(n===Cd)return i.LUMINANCE_ALPHA;if(n===vs)return i.DEPTH_COMPONENT;if(n===Cs)return i.DEPTH_STENCIL;if(n===Ad)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ld)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===lc)return i.RGBA_INTEGER;if(n===sr||n===or||n===rr||n===ar)if(r===fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===sr)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===rr)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ar)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===sr)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===rr)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ar)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===dl||n===ul)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===cl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===pl||n===ml)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===fl||n===pl)return r===fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===ml)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===gl||n===vl||n===yl||n===xl||n===bl||n===_l||n===Ml||n===wl||n===Sl||n===Tl||n===El||n===Cl||n===Al||n===Ll)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===gl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===wl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Sl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===El)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return r===fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lr||n===Pl||n===Rl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===lr)return r===fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Pl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Rl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Pd||n===kl||n===Il||n===Nl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===lr)return o.COMPRESSED_RED_RGTC1_EXT;if(n===kl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Il)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class V1 extends en{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Pt extends ke{constructor(){super(),this.isGroup=!0,this.type="Group"}}const W1={type:"move"};class ga{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),f=this._getHandJoint(c,v);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;c.inputState.pinching&&u>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(W1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class q1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Xe,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new mi({vertexShader:K1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new P(new ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Y1 extends Ns{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,h=null,d=null,u=null,m=null,g=null;const v=new q1,p=e.getContextAttributes();let f=null,y=null;const _=[],x=[],C=new pt;let T=null;const A=new en;A.viewport=new me;const E=new en;E.viewport=new me;const b=[A,E],w=new V1;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let J=_[$];return J===void 0&&(J=new ga,_[$]=J),J.getTargetRaySpace()},this.getControllerGrip=function($){let J=_[$];return J===void 0&&(J=new ga,_[$]=J),J.getGripSpace()},this.getHand=function($){let J=_[$];return J===void 0&&(J=new ga,_[$]=J),J.getHandSpace()};function N($){const J=x.indexOf($.inputSource);if(J===-1)return;const at=_[J];at!==void 0&&(at.update($.inputSource,$.frame,c||r),at.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",q);for(let $=0;$<_.length;$++){const J=x[$];J!==null&&(x[$]=null,_[$].disconnect(J))}R=null,B=null,v.reset(),t.setRenderTarget(f),m=null,u=null,d=null,s=null,y=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",O),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const J={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(s,e,J),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),y=new Bi(m.framebufferWidth,m.framebufferHeight,{format:Mn,type:Jn,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let J=null,at=null,X=null;p.depth&&(X=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,J=p.stencil?Cs:vs,at=p.stencil?Es:Di);const mt={colorFormat:e.RGBA8,depthFormat:X,scaleFactor:o};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Bi(u.textureWidth,u.textureHeight,{format:Mn,type:Jn,depthTexture:new Vd(u.textureWidth,u.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q($){for(let J=0;J<$.removed.length;J++){const at=$.removed[J],X=x.indexOf(at);X>=0&&(x[X]=null,_[X].disconnect(at))}for(let J=0;J<$.added.length;J++){const at=$.added[J];let X=x.indexOf(at);if(X===-1){for(let Dt=0;Dt<_.length;Dt++)if(Dt>=x.length){x.push(at),X=Dt;break}else if(x[Dt]===null){x[Dt]=at,X=Dt;break}if(X===-1)break}const mt=_[X];mt&&mt.connect(at)}}const W=new D,et=new D;function k($,J,at){W.setFromMatrixPosition(J.matrixWorld),et.setFromMatrixPosition(at.matrixWorld);const X=W.distanceTo(et),mt=J.projectionMatrix.elements,Dt=at.projectionMatrix.elements,Nt=mt[14]/(mt[10]-1),te=mt[14]/(mt[10]+1),Ft=(mt[9]+1)/mt[5],de=(mt[9]-1)/mt[5],H=(mt[8]-1)/mt[0],Ge=(Dt[8]+1)/Dt[0],Qt=Nt*H,Jt=Nt*Ge,Ut=X/(-H+Ge),ue=Ut*-H;if(J.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(ue),$.translateZ(Ut),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),mt[10]===-1)$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{const Bt=Nt+Ut,I=te+Ut,S=Qt-ue,K=Jt+(X-ue),st=Ft*te/I*Bt,lt=de*te/I*Bt;$.projectionMatrix.makePerspective(S,K,st,lt,Bt,I),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function V($,J){J===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(J.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let J=$.near,at=$.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(at=v.depthFar)),w.near=E.near=A.near=J,w.far=E.far=A.far=at,(R!==w.near||B!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,B=w.far),A.layers.mask=$.layers.mask|2,E.layers.mask=$.layers.mask|4,w.layers.mask=A.layers.mask|E.layers.mask;const X=$.parent,mt=w.cameras;V(w,X);for(let Dt=0;Dt<mt.length;Dt++)V(mt[Dt],X);mt.length===2?k(w,A,E):w.projectionMatrix.copy(A.projectionMatrix),j($,w,X)};function j($,J,at){at===null?$.matrix.copy(J.matrixWorld):($.matrix.copy(at.matrixWorld),$.matrix.invert(),$.matrix.multiply(J.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(J.projectionMatrix),$.projectionMatrixInverse.copy(J.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=co*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&m===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let nt=null;function _t($,J){if(h=J.getViewerPose(c||r),g=J,h!==null){const at=h.views;m!==null&&(t.setRenderTargetFramebuffer(y,m.framebuffer),t.setRenderTarget(y));let X=!1;at.length!==w.cameras.length&&(w.cameras.length=0,X=!0);for(let Dt=0;Dt<at.length;Dt++){const Nt=at[Dt];let te=null;if(m!==null)te=m.getViewport(Nt);else{const de=d.getViewSubImage(u,Nt);te=de.viewport,Dt===0&&(t.setRenderTargetTextures(y,de.colorTexture,u.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(y))}let Ft=b[Dt];Ft===void 0&&(Ft=new en,Ft.layers.enable(Dt),Ft.viewport=new me,b[Dt]=Ft),Ft.matrix.fromArray(Nt.transform.matrix),Ft.matrix.decompose(Ft.position,Ft.quaternion,Ft.scale),Ft.projectionMatrix.fromArray(Nt.projectionMatrix),Ft.projectionMatrixInverse.copy(Ft.projectionMatrix).invert(),Ft.viewport.set(te.x,te.y,te.width,te.height),Dt===0&&(w.matrix.copy(Ft.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),X===!0&&w.cameras.push(Ft)}const mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){const Dt=d.getDepthInformation(at[0]);Dt&&Dt.isValid&&Dt.texture&&v.init(t,Dt,s.renderState)}}for(let at=0;at<_.length;at++){const X=x[at],mt=_[at];X!==null&&mt!==void 0&&mt.update(X,J,c||r)}nt&&nt($,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}const ct=new Gd;ct.setAnimationLoop(_t),this.setAnimationLoop=function($){nt=$},this.dispose=function(){}}}const wi=new Nn,Z1=new ye;function j1(i,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,Fd(i)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,_,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?o(p,f):f.isMeshToonMaterial?(o(p,f),d(p,f)):f.isMeshPhongMaterial?(o(p,f),h(p,f)):f.isMeshStandardMaterial?(o(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,x)):f.isMeshMatcapMaterial?(o(p,f),g(p,f)):f.isMeshDepthMaterial?o(p,f):f.isMeshDistanceMaterial?(o(p,f),v(p,f)):f.isMeshNormalMaterial?o(p,f):f.isLineBasicMaterial?(r(p,f),f.isLineDashedMaterial&&a(p,f)):f.isPointsMaterial?l(p,f,y,_):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function o(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ke&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ke&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);const y=t.get(f),_=y.envMap,x=y.envMapRotation;_&&(p.envMap.value=_,wi.copy(x),wi.x*=-1,wi.y*=-1,wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),p.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(wi)),p.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function r(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function a(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function l(p,f,y,_){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=_*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ke&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function v(p,f){const y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Q1(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",p));const C=_.program;n.updateUBOMapping(y,C);const T=t.render.frame;o[y.id]!==T&&(u(y),o[y.id]=T)}function h(y){const _=d();y.__bindingPointIndex=_;const x=i.createBuffer(),C=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function d(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const _=s[y.id],x=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let T=0,A=x.length;T<A;T++){const E=Array.isArray(x[T])?x[T]:[x[T]];for(let b=0,w=E.length;b<w;b++){const R=E[b];if(m(R,T,b,C)===!0){const B=R.__offset,N=Array.isArray(R.value)?R.value:[R.value];let O=0;for(let q=0;q<N.length;q++){const W=N[q],et=v(W);typeof W=="number"||typeof W=="boolean"?(R.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+O,R.__data)):W.isMatrix3?(R.__data[0]=W.elements[0],R.__data[1]=W.elements[1],R.__data[2]=W.elements[2],R.__data[3]=0,R.__data[4]=W.elements[3],R.__data[5]=W.elements[4],R.__data[6]=W.elements[5],R.__data[7]=0,R.__data[8]=W.elements[6],R.__data[9]=W.elements[7],R.__data[10]=W.elements[8],R.__data[11]=0):(W.toArray(R.__data,O),O+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(y,_,x,C){const T=y.value,A=_+"_"+x;if(C[A]===void 0)return typeof T=="number"||typeof T=="boolean"?C[A]=T:C[A]=T.clone(),!0;{const E=C[A];if(typeof T=="number"||typeof T=="boolean"){if(E!==T)return C[A]=T,!0}else if(E.equals(T)===!1)return E.copy(T),!0}return!1}function g(y){const _=y.uniforms;let x=0;const C=16;for(let A=0,E=_.length;A<E;A++){const b=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,R=b.length;w<R;w++){const B=b[w],N=Array.isArray(B.value)?B.value:[B.value];for(let O=0,q=N.length;O<q;O++){const W=N[O],et=v(W),k=x%C,V=k%et.boundary,j=k+V;x+=V,j!==0&&C-j<et.storage&&(x+=C-j),B.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=et.storage}}}const T=x%C;return T>0&&(x+=C-T),y.__size=x,y.__cache={},this}function v(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function p(y){const _=y.target;_.removeEventListener("dispose",p);const x=r.indexOf(_.__bindingPointIndex);r.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete o[_.id]}function f(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:l,update:c,dispose:f}}class J1{constructor(t={}){const{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=r;const g=new Uint32Array(4),v=new Int32Array(4);let p=null,f=null;const y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=fi,this.toneMappingExposure=1;const x=this;let C=!1,T=0,A=0,E=null,b=-1,w=null;const R=new me,B=new me;let N=null;const O=new Ht(0);let q=0,W=e.width,et=e.height,k=1,V=null,j=null;const nt=new me(0,0,W,et),_t=new me(0,0,W,et);let ct=!1;const $=new uc;let J=!1,at=!1;const X=new ye,mt=new ye,Dt=new D,Nt=new me,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Ft=!1;function de(){return E===null?k:1}let H=n;function Ge(L,z){return e.getContext(L,z)}try{const L={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",bt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),H===null){const z="webgl2";if(H=Ge(z,L),H===null)throw Ge(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Qt,Jt,Ut,ue,Bt,I,S,K,st,lt,it,Rt,vt,Mt,ne,ht,wt,Ot,Gt,St,ee,Yt,xe,U;function gt(){Qt=new sg(H),Qt.init(),Yt=new $1(H,Qt),Jt=new Qm(H,Qt,t,Yt),Ut=new z1(H,Qt),Jt.reverseDepthBuffer&&u&&Ut.buffers.depth.setReversed(!0),ue=new ag(H),Bt=new T1,I=new G1(H,Qt,Ut,Bt,Jt,Yt,ue),S=new tg(x),K=new ig(x),st=new pp(H),xe=new Zm(H,st),lt=new og(H,st,ue,xe),it=new cg(H,lt,st,ue),Gt=new lg(H,Jt,I),ht=new Jm(Bt),Rt=new S1(x,S,K,Qt,Jt,xe,ht),vt=new j1(x,Bt),Mt=new C1,ne=new I1(Qt),Ot=new Ym(x,S,K,Ut,it,m,l),wt=new O1(x,it,Jt),U=new Q1(H,ue,Jt,Ut),St=new jm(H,Qt,ue),ee=new rg(H,Qt,ue),ue.programs=Rt.programs,x.capabilities=Jt,x.extensions=Qt,x.properties=Bt,x.renderLists=Mt,x.shadowMap=wt,x.state=Ut,x.info=ue}gt();const Q=new Y1(x,H);this.xr=Q,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const L=Qt.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=Qt.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(L){L!==void 0&&(k=L,this.setSize(W,et,!1))},this.getSize=function(L){return L.set(W,et)},this.setSize=function(L,z,Y=!0){if(Q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=L,et=z,e.width=Math.floor(L*k),e.height=Math.floor(z*k),Y===!0&&(e.style.width=L+"px",e.style.height=z+"px"),this.setViewport(0,0,L,z)},this.getDrawingBufferSize=function(L){return L.set(W*k,et*k).floor()},this.setDrawingBufferSize=function(L,z,Y){W=L,et=z,k=Y,e.width=Math.floor(L*Y),e.height=Math.floor(z*Y),this.setViewport(0,0,L,z)},this.getCurrentViewport=function(L){return L.copy(R)},this.getViewport=function(L){return L.copy(nt)},this.setViewport=function(L,z,Y,Z){L.isVector4?nt.set(L.x,L.y,L.z,L.w):nt.set(L,z,Y,Z),Ut.viewport(R.copy(nt).multiplyScalar(k).round())},this.getScissor=function(L){return L.copy(_t)},this.setScissor=function(L,z,Y,Z){L.isVector4?_t.set(L.x,L.y,L.z,L.w):_t.set(L,z,Y,Z),Ut.scissor(B.copy(_t).multiplyScalar(k).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(L){Ut.setScissorTest(ct=L)},this.setOpaqueSort=function(L){V=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(L=!0,z=!0,Y=!0){let Z=0;if(L){let G=!1;if(E!==null){const dt=E.texture.format;G=dt===lc||dt===ac||dt===rc}if(G){const dt=E.texture.type,xt=dt===Jn||dt===Di||dt===lo||dt===Es||dt===sc||dt===oc,Ct=Ot.getClearColor(),At=Ot.getClearAlpha(),$t=Ct.r,Kt=Ct.g,Lt=Ct.b;xt?(g[0]=$t,g[1]=Kt,g[2]=Lt,g[3]=At,H.clearBufferuiv(H.COLOR,0,g)):(v[0]=$t,v[1]=Kt,v[2]=Lt,v[3]=At,H.clearBufferiv(H.COLOR,0,v))}else Z|=H.COLOR_BUFFER_BIT}z&&(Z|=H.DEPTH_BUFFER_BIT),Y&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",bt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),Mt.dispose(),ne.dispose(),Bt.dispose(),S.dispose(),K.dispose(),it.dispose(),xe.dispose(),U.dispose(),Rt.dispose(),Q.dispose(),Q.removeEventListener("sessionstart",Ec),Q.removeEventListener("sessionend",Cc),vi.stop()};function ot(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function bt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const L=ue.autoReset,z=wt.enabled,Y=wt.autoUpdate,Z=wt.needsUpdate,G=wt.type;gt(),ue.autoReset=L,wt.enabled=z,wt.autoUpdate=Y,wt.needsUpdate=Z,wt.type=G}function yt(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function Wt(L){const z=L.target;z.removeEventListener("dispose",Wt),Ee(z)}function Ee(L){Ue(L),Bt.remove(L)}function Ue(L){const z=Bt.get(L).programs;z!==void 0&&(z.forEach(function(Y){Rt.releaseProgram(Y)}),L.isShaderMaterial&&Rt.releaseShaderCache(L))}this.renderBufferDirect=function(L,z,Y,Z,G,dt){z===null&&(z=te);const xt=G.isMesh&&G.matrixWorld.determinant()<0,Ct=Nu(L,z,Y,Z,G);Ut.setMaterial(Z,xt);let At=Y.index,$t=1;if(Z.wireframe===!0){if(At=lt.getWireframeAttribute(Y),At===void 0)return;$t=2}const Kt=Y.drawRange,Lt=Y.attributes.position;let se=Kt.start*$t,be=(Kt.start+Kt.count)*$t;dt!==null&&(se=Math.max(se,dt.start*$t),be=Math.min(be,(dt.start+dt.count)*$t)),At!==null?(se=Math.max(se,0),be=Math.min(be,At.count)):Lt!=null&&(se=Math.max(se,0),be=Math.min(be,Lt.count));const _e=be-se;if(_e<0||_e===1/0)return;xe.setup(G,Z,Ct,Y,At);let qe,ae=St;if(At!==null&&(qe=st.get(At),ae=ee,ae.setIndex(qe)),G.isMesh)Z.wireframe===!0?(Ut.setLineWidth(Z.wireframeLinewidth*de()),ae.setMode(H.LINES)):ae.setMode(H.TRIANGLES);else if(G.isLine){let kt=Z.linewidth;kt===void 0&&(kt=1),Ut.setLineWidth(kt*de()),G.isLineSegments?ae.setMode(H.LINES):G.isLineLoop?ae.setMode(H.LINE_LOOP):ae.setMode(H.LINE_STRIP)}else G.isPoints?ae.setMode(H.POINTS):G.isSprite&&ae.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)ae.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(Qt.get("WEBGL_multi_draw"))ae.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const kt=G._multiDrawStarts,Un=G._multiDrawCounts,le=G._multiDrawCount,mn=At?st.get(At).bytesPerElement:1,Gi=Bt.get(Z).currentProgram.getUniforms();for(let Qe=0;Qe<le;Qe++)Gi.setValue(H,"_gl_DrawID",Qe),ae.render(kt[Qe]/mn,Un[Qe])}else if(G.isInstancedMesh)ae.renderInstances(se,_e,G.count);else if(Y.isInstancedBufferGeometry){const kt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Un=Math.min(Y.instanceCount,kt);ae.renderInstances(se,_e,Un)}else ae.render(se,_e)};function ce(L,z,Y){L.transparent===!0&&L.side===cn&&L.forceSinglePass===!1?(L.side=Ke,L.needsUpdate=!0,Mo(L,z,Y),L.side=pi,L.needsUpdate=!0,Mo(L,z,Y),L.side=cn):Mo(L,z,Y)}this.compile=function(L,z,Y=null){Y===null&&(Y=L),f=ne.get(Y),f.init(z),_.push(f),Y.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),L!==Y&&L.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(f.pushLight(G),G.castShadow&&f.pushShadow(G))}),f.setupLights();const Z=new Set;return L.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const dt=G.material;if(dt)if(Array.isArray(dt))for(let xt=0;xt<dt.length;xt++){const Ct=dt[xt];ce(Ct,Y,G),Z.add(Ct)}else ce(dt,Y,G),Z.add(dt)}),_.pop(),f=null,Z},this.compileAsync=function(L,z,Y=null){const Z=this.compile(L,z,Y);return new Promise(G=>{function dt(){if(Z.forEach(function(xt){Bt.get(xt).currentProgram.isReady()&&Z.delete(xt)}),Z.size===0){G(L);return}setTimeout(dt,10)}Qt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let pn=null;function Bn(L){pn&&pn(L)}function Ec(){vi.stop()}function Cc(){vi.start()}const vi=new Gd;vi.setAnimationLoop(Bn),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(L){pn=L,Q.setAnimationLoop(L),L===null?vi.stop():vi.start()},Q.addEventListener("sessionstart",Ec),Q.addEventListener("sessionend",Cc),this.render=function(L,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Q.enabled===!0&&Q.isPresenting===!0&&(Q.cameraAutoUpdate===!0&&Q.updateCamera(z),z=Q.getCamera()),L.isScene===!0&&L.onBeforeRender(x,L,z,E),f=ne.get(L,_.length),f.init(z),_.push(f),mt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(mt),at=this.localClippingEnabled,J=ht.init(this.clippingPlanes,at),p=Mt.get(L,y.length),p.init(),y.push(p),Q.enabled===!0&&Q.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Gr(dt,z,-1/0,x.sortObjects)}Gr(L,z,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(V,j),Ft=Q.enabled===!1||Q.isPresenting===!1||Q.hasDepthSensing()===!1,Ft&&Ot.addToRenderList(p,L),this.info.render.frame++,J===!0&&ht.beginShadows();const Y=f.state.shadowsArray;wt.render(Y,L,z),J===!0&&ht.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=p.opaque,G=p.transmissive;if(f.setupLights(),z.isArrayCamera){const dt=z.cameras;if(G.length>0)for(let xt=0,Ct=dt.length;xt<Ct;xt++){const At=dt[xt];Lc(Z,G,L,At)}Ft&&Ot.render(L);for(let xt=0,Ct=dt.length;xt<Ct;xt++){const At=dt[xt];Ac(p,L,At,At.viewport)}}else G.length>0&&Lc(Z,G,L,z),Ft&&Ot.render(L),Ac(p,L,z);E!==null&&(I.updateMultisampleRenderTarget(E),I.updateRenderTargetMipmap(E)),L.isScene===!0&&L.onAfterRender(x,L,z),xe.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],J===!0&&ht.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,y.pop(),y.length>0?p=y[y.length-1]:p=null};function Gr(L,z,Y,Z){if(L.visible===!1)return;if(L.layers.test(z.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(z);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||$.intersectsSprite(L)){Z&&Nt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(mt);const xt=it.update(L),Ct=L.material;Ct.visible&&p.push(L,xt,Ct,Y,Nt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||$.intersectsObject(L))){const xt=it.update(L),Ct=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Nt.copy(L.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Nt.copy(xt.boundingSphere.center)),Nt.applyMatrix4(L.matrixWorld).applyMatrix4(mt)),Array.isArray(Ct)){const At=xt.groups;for(let $t=0,Kt=At.length;$t<Kt;$t++){const Lt=At[$t],se=Ct[Lt.materialIndex];se&&se.visible&&p.push(L,xt,se,Y,Nt.z,Lt)}}else Ct.visible&&p.push(L,xt,Ct,Y,Nt.z,null)}}const dt=L.children;for(let xt=0,Ct=dt.length;xt<Ct;xt++)Gr(dt[xt],z,Y,Z)}function Ac(L,z,Y,Z){const G=L.opaque,dt=L.transmissive,xt=L.transparent;f.setupLightsView(Y),J===!0&&ht.setGlobalState(x.clippingPlanes,Y),Z&&Ut.viewport(R.copy(Z)),G.length>0&&_o(G,z,Y),dt.length>0&&_o(dt,z,Y),xt.length>0&&_o(xt,z,Y),Ut.buffers.depth.setTest(!0),Ut.buffers.depth.setMask(!0),Ut.buffers.color.setMask(!0),Ut.setPolygonOffset(!1)}function Lc(L,z,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Z.id]===void 0&&(f.state.transmissionRenderTarget[Z.id]=new Bi(1,1,{generateMipmaps:!0,type:Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float")?vo:Jn,minFilter:Pi,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const dt=f.state.transmissionRenderTarget[Z.id],xt=Z.viewport||R;dt.setSize(xt.z,xt.w);const Ct=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(O),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Ft&&Ot.render(Y);const At=x.toneMapping;x.toneMapping=fi;const $t=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),f.setupLightsView(Z),J===!0&&ht.setGlobalState(x.clippingPlanes,Z),_o(L,Y,Z),I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Lt=0,se=z.length;Lt<se;Lt++){const be=z[Lt],_e=be.object,qe=be.geometry,ae=be.material,kt=be.group;if(ae.side===cn&&_e.layers.test(Z.layers)){const Un=ae.side;ae.side=Ke,ae.needsUpdate=!0,Pc(_e,Y,Z,qe,ae,kt),ae.side=Un,ae.needsUpdate=!0,Kt=!0}}Kt===!0&&(I.updateMultisampleRenderTarget(dt),I.updateRenderTargetMipmap(dt))}x.setRenderTarget(Ct),x.setClearColor(O,q),$t!==void 0&&(Z.viewport=$t),x.toneMapping=At}function _o(L,z,Y){const Z=z.isScene===!0?z.overrideMaterial:null;for(let G=0,dt=L.length;G<dt;G++){const xt=L[G],Ct=xt.object,At=xt.geometry,$t=Z===null?xt.material:Z,Kt=xt.group;Ct.layers.test(Y.layers)&&Pc(Ct,z,Y,At,$t,Kt)}}function Pc(L,z,Y,Z,G,dt){L.onBeforeRender(x,z,Y,Z,G,dt),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),G.onBeforeRender(x,z,Y,Z,L,dt),G.transparent===!0&&G.side===cn&&G.forceSinglePass===!1?(G.side=Ke,G.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,G,L,dt),G.side=pi,G.needsUpdate=!0,x.renderBufferDirect(Y,z,Z,G,L,dt),G.side=cn):x.renderBufferDirect(Y,z,Z,G,L,dt),L.onAfterRender(x,z,Y,Z,G,dt)}function Mo(L,z,Y){z.isScene!==!0&&(z=te);const Z=Bt.get(L),G=f.state.lights,dt=f.state.shadowsArray,xt=G.state.version,Ct=Rt.getParameters(L,G.state,dt,z,Y),At=Rt.getProgramCacheKey(Ct);let $t=Z.programs;Z.environment=L.isMeshStandardMaterial?z.environment:null,Z.fog=z.fog,Z.envMap=(L.isMeshStandardMaterial?K:S).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?z.environmentRotation:L.envMapRotation,$t===void 0&&(L.addEventListener("dispose",Wt),$t=new Map,Z.programs=$t);let Kt=$t.get(At);if(Kt!==void 0){if(Z.currentProgram===Kt&&Z.lightsStateVersion===xt)return kc(L,Ct),Kt}else Ct.uniforms=Rt.getUniforms(L),L.onBeforeCompile(Ct,x),Kt=Rt.acquireProgram(Ct,At),$t.set(At,Kt),Z.uniforms=Ct.uniforms;const Lt=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Lt.clippingPlanes=ht.uniform),kc(L,Ct),Z.needsLights=Bu(L),Z.lightsStateVersion=xt,Z.needsLights&&(Lt.ambientLightColor.value=G.state.ambient,Lt.lightProbe.value=G.state.probe,Lt.directionalLights.value=G.state.directional,Lt.directionalLightShadows.value=G.state.directionalShadow,Lt.spotLights.value=G.state.spot,Lt.spotLightShadows.value=G.state.spotShadow,Lt.rectAreaLights.value=G.state.rectArea,Lt.ltc_1.value=G.state.rectAreaLTC1,Lt.ltc_2.value=G.state.rectAreaLTC2,Lt.pointLights.value=G.state.point,Lt.pointLightShadows.value=G.state.pointShadow,Lt.hemisphereLights.value=G.state.hemi,Lt.directionalShadowMap.value=G.state.directionalShadowMap,Lt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Lt.spotShadowMap.value=G.state.spotShadowMap,Lt.spotLightMatrix.value=G.state.spotLightMatrix,Lt.spotLightMap.value=G.state.spotLightMap,Lt.pointShadowMap.value=G.state.pointShadowMap,Lt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Kt,Z.uniformsList=null,Kt}function Rc(L){if(L.uniformsList===null){const z=L.currentProgram.getUniforms();L.uniformsList=cr.seqWithValue(z.seq,L.uniforms)}return L.uniformsList}function kc(L,z){const Y=Bt.get(L);Y.outputColorSpace=z.outputColorSpace,Y.batching=z.batching,Y.batchingColor=z.batchingColor,Y.instancing=z.instancing,Y.instancingColor=z.instancingColor,Y.instancingMorph=z.instancingMorph,Y.skinning=z.skinning,Y.morphTargets=z.morphTargets,Y.morphNormals=z.morphNormals,Y.morphColors=z.morphColors,Y.morphTargetsCount=z.morphTargetsCount,Y.numClippingPlanes=z.numClippingPlanes,Y.numIntersection=z.numClipIntersection,Y.vertexAlphas=z.vertexAlphas,Y.vertexTangents=z.vertexTangents,Y.toneMapping=z.toneMapping}function Nu(L,z,Y,Z,G){z.isScene!==!0&&(z=te),I.resetTextureUnits();const dt=z.fog,xt=Z.isMeshStandardMaterial?z.environment:null,Ct=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Is,At=(Z.isMeshStandardMaterial?K:S).get(Z.envMap||xt),$t=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Lt=!!Y.morphAttributes.position,se=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color;let _e=fi;Z.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(_e=x.toneMapping);const qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ae=qe!==void 0?qe.length:0,kt=Bt.get(Z),Un=f.state.lights;if(J===!0&&(at===!0||L!==w)){const sn=L===w&&Z.id===b;ht.setState(Z,L,sn)}let le=!1;Z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Un.state.version||kt.outputColorSpace!==Ct||G.isBatchedMesh&&kt.batching===!1||!G.isBatchedMesh&&kt.batching===!0||G.isBatchedMesh&&kt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&kt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&kt.instancing===!1||!G.isInstancedMesh&&kt.instancing===!0||G.isSkinnedMesh&&kt.skinning===!1||!G.isSkinnedMesh&&kt.skinning===!0||G.isInstancedMesh&&kt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&kt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&kt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&kt.instancingMorph===!1&&G.morphTexture!==null||kt.envMap!==At||Z.fog===!0&&kt.fog!==dt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ht.numPlanes||kt.numIntersection!==ht.numIntersection)||kt.vertexAlphas!==$t||kt.vertexTangents!==Kt||kt.morphTargets!==Lt||kt.morphNormals!==se||kt.morphColors!==be||kt.toneMapping!==_e||kt.morphTargetsCount!==ae)&&(le=!0):(le=!0,kt.__version=Z.version);let mn=kt.currentProgram;le===!0&&(mn=Mo(Z,z,G));let Gi=!1,Qe=!1,Us=!1;const Me=mn.getUniforms(),An=kt.uniforms;if(Ut.useProgram(mn.program)&&(Gi=!0,Qe=!0,Us=!0),Z.id!==b&&(b=Z.id,Qe=!0),Gi||w!==L){Ut.buffers.depth.getReversed()?(X.copy(L.projectionMatrix),$f(X),Vf(X),Me.setValue(H,"projectionMatrix",X)):Me.setValue(H,"projectionMatrix",L.projectionMatrix),Me.setValue(H,"viewMatrix",L.matrixWorldInverse);const ti=Me.map.cameraPosition;ti!==void 0&&ti.setValue(H,Dt.setFromMatrixPosition(L.matrixWorld)),Jt.logarithmicDepthBuffer&&Me.setValue(H,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Me.setValue(H,"isOrthographic",L.isOrthographicCamera===!0),w!==L&&(w=L,Qe=!0,Us=!0)}if(G.isSkinnedMesh){Me.setOptional(H,G,"bindMatrix"),Me.setOptional(H,G,"bindMatrixInverse");const sn=G.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Me.setValue(H,"boneTexture",sn.boneTexture,I))}G.isBatchedMesh&&(Me.setOptional(H,G,"batchingTexture"),Me.setValue(H,"batchingTexture",G._matricesTexture,I),Me.setOptional(H,G,"batchingIdTexture"),Me.setValue(H,"batchingIdTexture",G._indirectTexture,I),Me.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&Me.setValue(H,"batchingColorTexture",G._colorsTexture,I));const Os=Y.morphAttributes;if((Os.position!==void 0||Os.normal!==void 0||Os.color!==void 0)&&Gt.update(G,Y,mn),(Qe||kt.receiveShadow!==G.receiveShadow)&&(kt.receiveShadow=G.receiveShadow,Me.setValue(H,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(An.envMap.value=At,An.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),Qe&&(Me.setValue(H,"toneMappingExposure",x.toneMappingExposure),kt.needsLights&&Du(An,Us),dt&&Z.fog===!0&&vt.refreshFogUniforms(An,dt),vt.refreshMaterialUniforms(An,Z,k,et,f.state.transmissionRenderTarget[L.id]),cr.upload(H,Rc(kt),An,I)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(cr.upload(H,Rc(kt),An,I),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Me.setValue(H,"center",G.center),Me.setValue(H,"modelViewMatrix",G.modelViewMatrix),Me.setValue(H,"normalMatrix",G.normalMatrix),Me.setValue(H,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const sn=Z.uniformsGroups;for(let ti=0,ei=sn.length;ti<ei;ti++){const Ic=sn[ti];U.update(Ic,mn),U.bind(Ic,mn)}}return mn}function Du(L,z){L.ambientLightColor.needsUpdate=z,L.lightProbe.needsUpdate=z,L.directionalLights.needsUpdate=z,L.directionalLightShadows.needsUpdate=z,L.pointLights.needsUpdate=z,L.pointLightShadows.needsUpdate=z,L.spotLights.needsUpdate=z,L.spotLightShadows.needsUpdate=z,L.rectAreaLights.needsUpdate=z,L.hemisphereLights.needsUpdate=z}function Bu(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(L,z,Y){Bt.get(L.texture).__webglTexture=z,Bt.get(L.depthTexture).__webglTexture=Y;const Z=Bt.get(L);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=Y===void 0,Z.__autoAllocateDepthBuffer||Qt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,z){const Y=Bt.get(L);Y.__webglFramebuffer=z,Y.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(L,z=0,Y=0){E=L,T=z,A=Y;let Z=!0,G=null,dt=!1,xt=!1;if(L){const At=Bt.get(L);if(At.__useDefaultFramebuffer!==void 0)Ut.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1;else if(At.__webglFramebuffer===void 0)I.setupRenderTarget(L);else if(At.__hasExternalTextures)I.rebindTextures(L,Bt.get(L.texture).__webglTexture,Bt.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const Lt=L.depthTexture;if(At.__boundDepthTexture!==Lt){if(Lt!==null&&Bt.has(Lt)&&(L.width!==Lt.image.width||L.height!==Lt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(L)}}const $t=L.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(xt=!0);const Kt=Bt.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Kt[z])?G=Kt[z][Y]:G=Kt[z],dt=!0):L.samples>0&&I.useMultisampledRTT(L)===!1?G=Bt.get(L).__webglMultisampledFramebuffer:Array.isArray(Kt)?G=Kt[Y]:G=Kt,R.copy(L.viewport),B.copy(L.scissor),N=L.scissorTest}else R.copy(nt).multiplyScalar(k).floor(),B.copy(_t).multiplyScalar(k).floor(),N=ct;if(Ut.bindFramebuffer(H.FRAMEBUFFER,G)&&Z&&Ut.drawBuffers(L,G),Ut.viewport(R),Ut.scissor(B),Ut.setScissorTest(N),dt){const At=Bt.get(L.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,Y)}else if(xt){const At=Bt.get(L.texture),$t=z||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,At.__webglTexture,Y||0,$t)}b=-1},this.readRenderTargetPixels=function(L,z,Y,Z,G,dt,xt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ct=Bt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){Ut.bindFramebuffer(H.FRAMEBUFFER,Ct);try{const At=L.texture,$t=At.format,Kt=At.type;if(!Jt.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Jt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=L.width-Z&&Y>=0&&Y<=L.height-G&&H.readPixels(z,Y,Z,G,Yt.convert($t),Yt.convert(Kt),dt)}finally{const At=E!==null?Bt.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(H.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(L,z,Y,Z,G,dt,xt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ct=Bt.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&xt!==void 0&&(Ct=Ct[xt]),Ct){const At=L.texture,$t=At.format,Kt=At.type;if(!Jt.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Jt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=L.width-Z&&Y>=0&&Y<=L.height-G){Ut.bindFramebuffer(H.FRAMEBUFFER,Ct);const Lt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.bufferData(H.PIXEL_PACK_BUFFER,dt.byteLength,H.STREAM_READ),H.readPixels(z,Y,Z,G,Yt.convert($t),Yt.convert(Kt),0);const se=E!==null?Bt.get(E).__webglFramebuffer:null;Ut.bindFramebuffer(H.FRAMEBUFFER,se);const be=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Gf(H,be,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Lt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,dt),H.deleteBuffer(Lt),H.deleteSync(be),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,z=null,Y=0){L.isTexture!==!0&&(Ys("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,L=arguments[1]);const Z=Math.pow(2,-Y),G=Math.floor(L.image.width*Z),dt=Math.floor(L.image.height*Z),xt=z!==null?z.x:0,Ct=z!==null?z.y:0;I.setTexture2D(L,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,xt,Ct,G,dt),Ut.unbindTexture()},this.copyTextureToTexture=function(L,z,Y=null,Z=null,G=0){L.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture function signature has changed."),Z=arguments[0]||null,L=arguments[1],z=arguments[2],G=arguments[3]||0,Y=null);let dt,xt,Ct,At,$t,Kt,Lt,se,be;const _e=L.isCompressedTexture?L.mipmaps[G]:L.image;Y!==null?(dt=Y.max.x-Y.min.x,xt=Y.max.y-Y.min.y,Ct=Y.isBox3?Y.max.z-Y.min.z:1,At=Y.min.x,$t=Y.min.y,Kt=Y.isBox3?Y.min.z:0):(dt=_e.width,xt=_e.height,Ct=_e.depth||1,At=0,$t=0,Kt=0),Z!==null?(Lt=Z.x,se=Z.y,be=Z.z):(Lt=0,se=0,be=0);const qe=Yt.convert(z.format),ae=Yt.convert(z.type);let kt;z.isData3DTexture?(I.setTexture3D(z,0),kt=H.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(I.setTexture2DArray(z,0),kt=H.TEXTURE_2D_ARRAY):(I.setTexture2D(z,0),kt=H.TEXTURE_2D),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,z.unpackAlignment);const Un=H.getParameter(H.UNPACK_ROW_LENGTH),le=H.getParameter(H.UNPACK_IMAGE_HEIGHT),mn=H.getParameter(H.UNPACK_SKIP_PIXELS),Gi=H.getParameter(H.UNPACK_SKIP_ROWS),Qe=H.getParameter(H.UNPACK_SKIP_IMAGES);H.pixelStorei(H.UNPACK_ROW_LENGTH,_e.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,At),H.pixelStorei(H.UNPACK_SKIP_ROWS,$t),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Kt);const Us=L.isDataArrayTexture||L.isData3DTexture,Me=z.isDataArrayTexture||z.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const An=Bt.get(L),Os=Bt.get(z),sn=Bt.get(An.__renderTarget),ti=Bt.get(Os.__renderTarget);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,sn.__webglFramebuffer),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Ct;ei++)Us&&H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(L).__webglTexture,G,Kt+ei),L.isDepthTexture?(Me&&H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,G,be+ei),H.blitFramebuffer(At,$t,dt,xt,Lt,se,dt,xt,H.DEPTH_BUFFER_BIT,H.NEAREST)):Me?H.copyTexSubImage3D(kt,G,Lt,se,be+ei,At,$t,dt,xt):H.copyTexSubImage2D(kt,G,Lt,se,be+ei,At,$t,dt,xt);Ut.bindFramebuffer(H.READ_FRAMEBUFFER,null),Ut.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Me?L.isDataTexture||L.isData3DTexture?H.texSubImage3D(kt,G,Lt,se,be,dt,xt,Ct,qe,ae,_e.data):z.isCompressedArrayTexture?H.compressedTexSubImage3D(kt,G,Lt,se,be,dt,xt,Ct,qe,_e.data):H.texSubImage3D(kt,G,Lt,se,be,dt,xt,Ct,qe,ae,_e):L.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,G,Lt,se,dt,xt,qe,ae,_e.data):L.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,G,Lt,se,_e.width,_e.height,qe,_e.data):H.texSubImage2D(H.TEXTURE_2D,G,Lt,se,dt,xt,qe,ae,_e);H.pixelStorei(H.UNPACK_ROW_LENGTH,Un),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,le),H.pixelStorei(H.UNPACK_SKIP_PIXELS,mn),H.pixelStorei(H.UNPACK_SKIP_ROWS,Gi),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Qe),G===0&&z.generateMipmaps&&H.generateMipmap(kt),Ut.unbindTexture()},this.copyTextureToTexture3D=function(L,z,Y=null,Z=null,G=0){return L.isTexture!==!0&&(Ys("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,Z=arguments[1]||null,L=arguments[2],z=arguments[3],G=arguments[4]||0),Ys('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,z,Y,Z,G)},this.initRenderTarget=function(L){Bt.get(L).__webglFramebuffer===void 0&&I.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?I.setTextureCube(L,0):L.isData3DTexture?I.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?I.setTexture2DArray(L,0):I.setTexture2D(L,0),Ut.unbindTexture()},this.resetState=function(){T=0,A=0,E=null,Ut.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class Yd extends ke{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Dl,this.updateRanges=[],this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new D;class Mr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=bn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=he(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=he(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=bn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=bn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=bn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=bn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=he(e,this.array),n=he(n,this.array),s=he(s,this.array),o=he(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Mr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Zd extends Hi{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let is;const Vs=new D,ss=new D,os=new D,rs=new pt,Ws=new pt,jd=new ye,Vo=new D,Ks=new D,Wo=new D,Ih=new pt,va=new pt,Nh=new pt;class ev extends ke{constructor(t=new Zd){if(super(),this.isSprite=!0,this.type="Sprite",is===void 0){is=new Be;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new tv(e,5);is.setIndex([0,1,2,0,2,3]),is.setAttribute("position",new Mr(n,3,0,!1)),is.setAttribute("uv",new Mr(n,2,3,!1))}this.geometry=is,this.material=t,this.center=new pt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ss.setFromMatrixScale(this.matrixWorld),jd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),os.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ss.multiplyScalar(-os.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ko(Vo.set(-.5,-.5,0),os,r,ss,s,o),Ko(Ks.set(.5,-.5,0),os,r,ss,s,o),Ko(Wo.set(.5,.5,0),os,r,ss,s,o),Ih.set(0,0),va.set(1,0),Nh.set(1,1);let a=t.ray.intersectTriangle(Vo,Ks,Wo,!1,Vs);if(a===null&&(Ko(Ks.set(-.5,.5,0),os,r,ss,s,o),va.set(0,1),a=t.ray.intersectTriangle(Vo,Wo,Ks,!1,Vs),a===null))return;const l=t.ray.origin.distanceTo(Vs);l<t.near||l>t.far||e.push({distance:l,point:Vs.clone(),uv:hn.getInterpolation(Vs,Vo,Ks,Wo,Ih,va,Nh,new pt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ko(i,t,e,n,s,o){rs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ws.x=o*rs.x-s*rs.y,Ws.y=s*rs.x+o*rs.y):Ws.copy(rs),i.copy(t),i.x+=Ws.x,i.y+=Ws.y,i.applyMatrix4(jd)}class Qd extends Hi{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dh=new ye,Ol=new hc,Xo=new Ur,qo=new D;class nv extends ke{constructor(t=new Be,e=new Qd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(s),Xo.radius+=o,t.ray.intersectsSphere(Xo)===!1)return;Dh.copy(s).invert(),Ol.copy(t.ray).applyMatrix4(Dh);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){const u=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let g=u,v=m;g<v;g++){const p=c.getX(g);qo.fromBufferAttribute(d,p),Bh(qo,p,l,s,t,e,this)}}else{const u=Math.max(0,r.start),m=Math.min(d.count,r.start+r.count);for(let g=u,v=m;g<v;g++)qo.fromBufferAttribute(d,g),Bh(qo,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Bh(i,t,e,n,s,o,r){const a=Ol.distanceSqToPoint(i);if(a<e){const l=new D;Ol.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class ze extends Xe{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Dn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const h=n[s],u=n[s+1]-h,m=(r-h)/u;return(s+m)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new pt:new D);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],o=[],r=[],a=new D,l=new ye;for(let m=0;m<=t;m++){const g=m/t;s[m]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),u<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let m=1;m<=t;m++){if(o[m]=o[m-1].clone(),r[m]=r[m-1].clone(),a.crossVectors(s[m-1],s[m]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Re(s[m-1].dot(s[m]),-1,1));o[m].applyMatrix4(l.makeRotationAxis(a,g))}r[m].crossVectors(s[m],o[m])}if(e===!0){let m=Math.acos(Re(o[0].dot(o[t]),-1,1));m/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(m=-m);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],m*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class pc extends Dn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new pt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=l-this.aX,m=c-this.aY;l=u*h-m*d+this.aX,c=u*d+m*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class iv extends pc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function mc(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,h,d){let u=(r-o)/c-(a-o)/(c+h)+(a-r)/h,m=(a-r)/h-(l-r)/(h+d)+(l-a)/d;u*=h,m*=h,s(r,a,u,m)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Yo=new D,ya=new mc,xa=new mc,ba=new mc;class sv extends Dn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%o]:(Yo.subVectors(s[0],s[1]).add(s[0]),c=Yo);const d=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?h=s[(a+2)%o]:(Yo.subVectors(s[o-1],s[o-2]).add(s[o-1]),h=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(d),m),v=Math.pow(d.distanceToSquared(u),m),p=Math.pow(u.distanceToSquared(h),m);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),ya.initNonuniformCatmullRom(c.x,d.x,u.x,h.x,g,v,p),xa.initNonuniformCatmullRom(c.y,d.y,u.y,h.y,g,v,p),ba.initNonuniformCatmullRom(c.z,d.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(ya.initCatmullRom(c.x,d.x,u.x,h.x,this.tension),xa.initCatmullRom(c.y,d.y,u.y,h.y,this.tension),ba.initCatmullRom(c.z,d.z,u.z,h.z,this.tension));return n.set(ya.calc(l),xa.calc(l),ba.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Uh(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function ov(i,t){const e=1-i;return e*e*t}function rv(i,t){return 2*(1-i)*i*t}function av(i,t){return i*i*t}function eo(i,t,e,n){return ov(i,t)+rv(i,e)+av(i,n)}function lv(i,t){const e=1-i;return e*e*e*t}function cv(i,t){const e=1-i;return 3*e*e*i*t}function hv(i,t){return 3*(1-i)*i*i*t}function dv(i,t){return i*i*i*t}function no(i,t,e,n,s){return lv(i,t)+cv(i,e)+hv(i,n)+dv(i,s)}class Jd extends Dn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(no(t,s.x,o.x,r.x,a.x),no(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class uv extends Dn{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(no(t,s.x,o.x,r.x,a.x),no(t,s.y,o.y,r.y,a.y),no(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class tu extends Dn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class fv extends Dn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eu extends Dn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(eo(t,s.x,o.x,r.x),eo(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pv extends Dn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(eo(t,s.x,o.x,r.x),eo(t,s.y,o.y,r.y),eo(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nu extends Dn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],h=s[r>s.length-2?s.length-1:r+1],d=s[r>s.length-3?s.length-1:r+2];return n.set(Uh(a,l.x,c.x,h.x,d.x),Uh(a,l.y,c.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new pt().fromArray(s))}return this}}var Oh=Object.freeze({__proto__:null,ArcCurve:iv,CatmullRomCurve3:sv,CubicBezierCurve:Jd,CubicBezierCurve3:uv,EllipseCurve:pc,LineCurve:tu,LineCurve3:fv,QuadraticBezierCurve:eu,QuadraticBezierCurve3:pv,SplineCurve:nu});class mv extends Dn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oh[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],l=a.getLength(),c=l===0?0:1-r/l;return a.getPointAt(c,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,l=r.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Oh[s.type]().fromJSON(s))}return this}}class gv extends mv{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new tu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new eu(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Jd(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new nu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,o,r,a,l),this}absellipse(t,e,n,s,o,r,a,l){const c=new pc(t,e,n,s,o,r,a,l);if(this.curves.length>0){const d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gc extends Be{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],h=1/e,d=new D,u=new pt,m=new D,g=new D,v=new D;let p=0,f=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,f=t[y+1].y-t[y].y,m.x=f*1,m.y=-p,m.z=f*0,g.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(g)}for(let y=0;y<=e;y++){const _=n+y*h*s,x=Math.sin(_),C=Math.cos(_);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*x,d.y=t[T].y,d.z=t[T].x*C,r.push(d.x,d.y,d.z),u.x=y/e,u.y=T/(t.length-1),a.push(u.x,u.y);const A=l[3*T+0]*x,E=l[3*T+1],b=l[3*T+0]*C;c.push(A,E,b)}}for(let y=0;y<e;y++)for(let _=0;_<t.length-1;_++){const x=_+y*t.length,C=x,T=x+t.length,A=x+t.length+1,E=x+1;o.push(C,T,E),o.push(A,E,T)}this.setIndex(o),this.setAttribute("position",new ge(r,3)),this.setAttribute("uv",new ge(a,2)),this.setAttribute("normal",new ge(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gc(t.points,t.segments,t.phiStart,t.phiLength)}}class xn extends gc{constructor(t=1,e=1,n=4,s=8){const o=new gv;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new xn(t.radius,t.length,t.capSegments,t.radialSegments)}}class vc extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new D,h=new pt;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const m=n+d/e*s;c.x=t*Math.cos(m),c.y=t*Math.sin(m),r.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(r[u]/t+1)/2,h.y=(r[u+1]/t+1)/2,l.push(h.x,h.y)}for(let d=1;d<=e;d++)o.push(d,d+1,0);this.setIndex(o),this.setAttribute("position",new ge(r,3)),this.setAttribute("normal",new ge(a,3)),this.setAttribute("uv",new ge(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vc(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tt extends Be{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const h=[],d=[],u=[],m=[];let g=0;const v=[],p=n/2;let f=0;y(),r===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new ge(d,3)),this.setAttribute("normal",new ge(u,3)),this.setAttribute("uv",new ge(m,2));function y(){const x=new D,C=new D;let T=0;const A=(e-t)/n;for(let E=0;E<=o;E++){const b=[],w=E/o,R=w*(e-t)+t;for(let B=0;B<=s;B++){const N=B/s,O=N*l+a,q=Math.sin(O),W=Math.cos(O);C.x=R*q,C.y=-w*n+p,C.z=R*W,d.push(C.x,C.y,C.z),x.set(q,A,W).normalize(),u.push(x.x,x.y,x.z),m.push(N,1-w),b.push(g++)}v.push(b)}for(let E=0;E<s;E++)for(let b=0;b<o;b++){const w=v[b][E],R=v[b+1][E],B=v[b+1][E+1],N=v[b][E+1];(t>0||b!==0)&&(h.push(w,R,N),T+=3),(e>0||b!==o-1)&&(h.push(R,B,N),T+=3)}c.addGroup(f,T,0),f+=T}function _(x){const C=g,T=new pt,A=new D;let E=0;const b=x===!0?t:e,w=x===!0?1:-1;for(let B=1;B<=s;B++)d.push(0,p*w,0),u.push(0,w,0),m.push(.5,.5),g++;const R=g;for(let B=0;B<=s;B++){const O=B/s*l+a,q=Math.cos(O),W=Math.sin(O);A.x=b*W,A.y=p*w,A.z=b*q,d.push(A.x,A.y,A.z),u.push(0,w,0),T.x=q*.5+.5,T.y=W*.5*w+.5,m.push(T.x,T.y),g++}for(let B=0;B<s;B++){const N=C+B,O=R+B;x===!0?h.push(O,O+1,N):h.push(O+1,O,N),E+=3}c.addGroup(f,E,x===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ui extends Tt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Ui(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yc extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),h(),this.setAttribute("position",new ge(o,3)),this.setAttribute("normal",new ge(o.slice(),3)),this.setAttribute("uv",new ge(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const _=new D,x=new D,C=new D;for(let T=0;T<e.length;T+=3)m(e[T+0],_),m(e[T+1],x),m(e[T+2],C),l(_,x,C,y)}function l(y,_,x,C){const T=C+1,A=[];for(let E=0;E<=T;E++){A[E]=[];const b=y.clone().lerp(x,E/T),w=_.clone().lerp(x,E/T),R=T-E;for(let B=0;B<=R;B++)B===0&&E===T?A[E][B]=b:A[E][B]=b.clone().lerp(w,B/R)}for(let E=0;E<T;E++)for(let b=0;b<2*(T-E)-1;b++){const w=Math.floor(b/2);b%2===0?(u(A[E][w+1]),u(A[E+1][w]),u(A[E][w])):(u(A[E][w+1]),u(A[E+1][w+1]),u(A[E+1][w]))}}function c(y){const _=new D;for(let x=0;x<o.length;x+=3)_.x=o[x+0],_.y=o[x+1],_.z=o[x+2],_.normalize().multiplyScalar(y),o[x+0]=_.x,o[x+1]=_.y,o[x+2]=_.z}function h(){const y=new D;for(let _=0;_<o.length;_+=3){y.x=o[_+0],y.y=o[_+1],y.z=o[_+2];const x=p(y)/2/Math.PI+.5,C=f(y)/Math.PI+.5;r.push(x,1-C)}g(),d()}function d(){for(let y=0;y<r.length;y+=6){const _=r[y+0],x=r[y+2],C=r[y+4],T=Math.max(_,x,C),A=Math.min(_,x,C);T>.9&&A<.1&&(_<.2&&(r[y+0]+=1),x<.2&&(r[y+2]+=1),C<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function m(y,_){const x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){const y=new D,_=new D,x=new D,C=new D,T=new pt,A=new pt,E=new pt;for(let b=0,w=0;b<o.length;b+=9,w+=6){y.set(o[b+0],o[b+1],o[b+2]),_.set(o[b+3],o[b+4],o[b+5]),x.set(o[b+6],o[b+7],o[b+8]),T.set(r[w+0],r[w+1]),A.set(r[w+2],r[w+3]),E.set(r[w+4],r[w+5]),C.copy(y).add(_).add(x).divideScalar(3);const R=p(C);v(T,w+0,y,R),v(A,w+2,_,R),v(E,w+4,x,R)}}function v(y,_,x,C){C<0&&y.x===1&&(r[_]=y.x-1),x.x===0&&x.z===0&&(r[_]=C/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yc(t.vertices,t.indices,t.radius,t.details)}}class ki extends yc{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ki(t.radius,t.detail)}}class wr extends Be{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],l=[],c=[],h=[];let d=t;const u=(e-t)/s,m=new D,g=new pt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const f=o+p/n*r;m.x=d*Math.cos(f),m.y=d*Math.sin(f),l.push(m.x,m.y,m.z),c.push(0,0,1),g.x=(m.x/e+1)/2,g.y=(m.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){const p=v*(n+1);for(let f=0;f<n;f++){const y=f+p,_=y,x=y+n+1,C=y+n+2,T=y+1;a.push(_,x,T),a.push(x,C,T)}}this.setIndex(a),this.setAttribute("position",new ge(l,3)),this.setAttribute("normal",new ge(c,3)),this.setAttribute("uv",new ge(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pe extends Be{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const h=[],d=new D,u=new D,m=[],g=[],v=[],p=[];for(let f=0;f<=n;f++){const y=[],_=f/n;let x=0;f===0&&r===0?x=.5/e:f===n&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const T=C/e;d.x=-t*Math.cos(s+T*o)*Math.sin(r+_*a),d.y=t*Math.cos(r+_*a),d.z=t*Math.sin(s+T*o)*Math.sin(r+_*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),p.push(T+x,1-_),y.push(c++)}h.push(y)}for(let f=0;f<n;f++)for(let y=0;y<e;y++){const _=h[f][y+1],x=h[f][y],C=h[f+1][y],T=h[f+1][y+1];(f!==0||r>0)&&m.push(_,x,T),(f!==n-1||l<Math.PI)&&m.push(x,C,T)}this.setIndex(m),this.setAttribute("position",new ge(g,3)),this.setAttribute("normal",new ge(v,3)),this.setAttribute("uv",new ge(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pe(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Te extends Be{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],h=new D,d=new D,u=new D;for(let m=0;m<=n;m++)for(let g=0;g<=s;g++){const v=g/s*o,p=m/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(v),d.y=(t+e*Math.cos(p))*Math.sin(v),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),l.push(u.x,u.y,u.z),c.push(g/s),c.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=s;g++){const v=(s+1)*m+g-1,p=(s+1)*(m-1)+g-1,f=(s+1)*(m-1)+g,y=(s+1)*m+g;r.push(v,p,y),r.push(p,f,y)}this.setIndex(r),this.setAttribute("position",new ge(a,3)),this.setAttribute("normal",new ge(l,3)),this.setAttribute("uv",new ge(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class tt extends Hi{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rd,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class re extends tt{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new pt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Fr extends ke{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vv extends Fr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const _a=new ye,Fh=new D,zh=new D;class iu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ye,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uc,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fh),zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zh),e.updateMatrixWorld(),_a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(_a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(_a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Hh=new ye,Xs=new D,Ma=new D;class yv extends iu{constructor(){super(new en(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Xs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Xs),Ma.copy(n.position),Ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ma),n.updateMatrixWorld(),s.makeTranslation(-Xs.x,-Xs.y,-Xs.z),Hh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hh)}}class hr extends Fr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new yv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class xv extends iu{constructor(){super(new $d(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Gh extends Fr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ke.DEFAULT_UP),this.updateMatrix(),this.target=new ke,this.shadow=new xv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class bv extends Fr{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}const $h=new ye;class _v{constructor(t,e,n=0,s=1/0){this.ray=new hc(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new dc,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return $h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4($h),this}intersectObject(t,e=!0,n=[]){return Fl(t,this,n,e),n.sort(Vh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,o=t.length;s<o;s++)Fl(t[s],this,n,e);return n.sort(Vh),n}}function Vh(i,t){return i.distance-t.distance}function Fl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const o=i.children;for(let r=0,a=o.length;r<a;r++)Fl(o[r],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nc);class Mv extends Yd{constructor(){super();const t=new rt;t.deleteAttribute("uv");const e=new tt({side:Ke}),n=new tt,s=new hr(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const o=new P(t,e);o.position.set(-.757,13.219,.717),o.scale.set(31.713,28.305,28.591),this.add(o);const r=new P(t,n);r.position.set(-10.906,2.009,1.846),r.rotation.set(0,-.195,0),r.scale.set(2.328,7.905,4.651),this.add(r);const a=new P(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new P(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new P(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new P(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new P(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const u=new P(t,as(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);const m=new P(t,as(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);const g=new P(t,as(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const v=new P(t,as(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new P(t,as(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const f=new P(t,as(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function as(i){const t=new jt;return t.color.setScalar(i),t}const qs=new D;function rn(i,t,e,n,s,o){const r=2*Math.PI*s/4,a=Math.max(o-2*s,0),l=Math.PI/4;qs.copy(t),qs[n]=0,qs.normalize();const c=.5*r/(r+a),h=1-qs.angleTo(i)/l;return Math.sign(qs[e])===1?h*c:a/(r+a)+c+c*(1-h)}class wv extends rt{constructor(t=1,e=1,n=1,s=2,o=.1){if(s=s*2+1,o=Math.min(t/2,e/2,n/2,o),super(1,1,1,s,s,s),s===1)return;const r=this.toNonIndexed();this.index=null,this.attributes.position=r.attributes.position,this.attributes.normal=r.attributes.normal,this.attributes.uv=r.attributes.uv;const a=new D,l=new D,c=new D(t,e,n).divideScalar(2).subScalar(o),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,m=h.length/6,g=new D,v=.5/s;for(let p=0,f=0;p<h.length;p+=3,f+=2)switch(a.fromArray(h,p),l.copy(a),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),h[p+0]=c.x*Math.sign(a.x)+l.x*o,h[p+1]=c.y*Math.sign(a.y)+l.y*o,h[p+2]=c.z*Math.sign(a.z)+l.z*o,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/m)){case 0:g.set(1,0,0),u[f+0]=rn(g,l,"z","y",o,n),u[f+1]=1-rn(g,l,"y","z",o,e);break;case 1:g.set(-1,0,0),u[f+0]=1-rn(g,l,"z","y",o,n),u[f+1]=1-rn(g,l,"y","z",o,e);break;case 2:g.set(0,1,0),u[f+0]=1-rn(g,l,"x","z",o,t),u[f+1]=rn(g,l,"z","x",o,n);break;case 3:g.set(0,-1,0),u[f+0]=1-rn(g,l,"x","z",o,t),u[f+1]=1-rn(g,l,"z","x",o,n);break;case 4:g.set(0,0,1),u[f+0]=1-rn(g,l,"x","y",o,t),u[f+1]=1-rn(g,l,"y","x",o,e);break;case 5:g.set(0,0,-1),u[f+0]=rn(g,l,"x","y",o,t),u[f+1]=1-rn(g,l,"y","x",o,e);break}}}let Zo=null,jo=null,Qo=null;const wa=new Map;function Sv(i,t){try{const e=new Bl(i);e.compileEquirectangularShader();const n=new Mv,s=e.fromScene(n,.038);t.environment=s.texture,"environmentIntensity"in t&&(t.environmentIntensity=.92),n.dispose(),e.dispose()}catch{}}function Vt(i,t,e,n=.045,s=3){const o=Math.min(i,t,e)*.45;return new wv(i,t,e,s,Math.min(n,o))}function Tv(){if(Zo)return Zo;const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d");t.clearRect(0,0,128,128);const e=t.createRadialGradient(64,64,14,64,64,62);return e.addColorStop(0,"rgba(5, 8, 18, 0.72)"),e.addColorStop(.58,"rgba(5, 8, 18, 0.34)"),e.addColorStop(1,"rgba(5, 8, 18, 0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Zo=new ze(i),Zo}function Rn(i,t,e=.42,n=.012){const s=new jt({map:Tv(),transparent:!0,opacity:e,depthWrite:!1}),o=new P(new ve(i,t),s);return o.rotation.x=-Math.PI/2,o.position.y=n,o}function su(){if(jo)return jo;const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.28,"rgba(255,255,255,0.55)"),e.addColorStop(.65,"rgba(255,255,255,0.14)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),jo=new ze(i),jo}function xs(i=16774072,t=1.1,e=.55){const n=new Zd({map:su(),color:i,transparent:!0,opacity:e,blending:ao,depthWrite:!1}),s=new ev(n);return s.scale.set(t,t,1),s}function Ev(){if(Qo)return Qo;const i=document.createElement("canvas");i.width=32,i.height=128;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgba(255,255,255,0.85)"),e.addColorStop(.45,"rgba(255,255,255,0.30)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,32,128),Qo=new ze(i),Qo}function io(i=16771235,t=.08,e=.85,n=2.5,s=.11){const o=new Tt(t,e,n,20,1,!0),r=new jt({color:i,alphaMap:Ev(),transparent:!0,opacity:s,side:cn,blending:ao,depthWrite:!1});return new P(o,r)}function Cv(i=4.2,t=44,e=16639626){const n=new Float32Array(t*3),s=new Float32Array(t);for(let a=0;a<t;a++)n[a*3]=(Math.random()-.5)*i*1.75,n[a*3+1]=.45+Math.random()*2.85,n[a*3+2]=(Math.random()-.5)*i*1.75,s[a]=Math.random()*Math.PI*2;const o=new Be;o.setAttribute("position",new un(n,3)),o.userData={seeds:s,baseY:Float32Array.from(n)};const r=new Qd({map:su(),color:e,size:.16,transparent:!0,opacity:.52,blending:ao,depthWrite:!1});return new nv(o,r)}function Av(i,t){if(!i||!i.geometry)return;const e=i.geometry.attributes.position,{seeds:n,baseY:s}=i.geometry.userData||{};if(!e||!n||!s)return;const o=e.array;for(let r=0;r<n.length;r++){const a=n[r];o[r*3+1]=s[r*3+1]+Math.sin(t*1.15+a)*.16}e.needsUpdate=!0}function Lv(i="#38bdf8",t=!1,e=!1){const n=`${i}_${t?1:0}_${e?1:0}`;if(wa.has(n))return wa.get(n);const s=document.createElement("canvas");s.width=128,s.height=256;const o=s.getContext("2d"),r=o.createLinearGradient(0,0,128,256);t?(r.addColorStop(0,"#450a0a"),r.addColorStop(.5,"#991b1b"),r.addColorStop(1,"#18181b")):e?(r.addColorStop(0,"#fde047"),r.addColorStop(.45,i),r.addColorStop(1,"#1e1b4b")):(r.addColorStop(0,"#0f172a"),r.addColorStop(.45,i),r.addColorStop(1,"#090d16")),o.fillStyle=r,o.fillRect(0,0,128,256),o.fillStyle="rgba(255,255,255,0.22)",o.beginPath(),o.arc(92,118,46,0,Math.PI*2),o.fill(),o.fillStyle="#05070c",o.beginPath(),o.roundRect(42,10,44,12,6),o.fill(),o.fillStyle="#ffffff",o.font="900 30px Montserrat, sans-serif",o.textAlign="center",o.fillText("09:41",64,64),["#4ade80","#38bdf8","#facc15","#f472b6"].forEach((c,h)=>{o.fillStyle=c,o.beginPath(),o.roundRect(16+h*25,220,19,19,5),o.fill()}),t&&(o.strokeStyle="#fecaca",o.lineWidth=3,o.beginPath(),o.moveTo(12,34),o.lineTo(78,112),o.lineTo(118,96),o.moveTo(78,112),o.lineTo(44,210),o.stroke());const l=new ze(s);return l.colorSpace=we,wa.set(n,l),l}function dr({bodyColor:i="#1e293b",accentColor:t="#38bdf8",cams:e=3,isCustom:n=!1,isBroken:s=!1,scale:o=1}={}){const r=new Pt;o!==1&&r.scale.setScalar(o);const a=new Ht(i),l=new Ht(t),c=new P(Vt(.28,.54,.044,.02,3),new re({color:a,metalness:.78,roughness:.18,clearcoat:.85,clearcoatRoughness:.12}));c.castShadow=!0,r.add(c);const h=new P(Vt(.286,.546,.026,.02,2),new tt({color:n?16436245:l,metalness:.88,roughness:.16}));r.add(h);const d=Lv("#"+l.getHexString(),s,n),u=new P(new ve(.252,.505),new jt({map:d}));u.position.z=.0235,r.add(u);const m=new P(Vt(.125,.145,.016,.012,2),new tt({color:a.clone().multiplyScalar(.75),metalness:.7,roughness:.22}));m.position.set(.055,.165,-.024),r.add(m);const g=new tt({color:n?16638023:l,metalness:.9,roughness:.15}),v=new re({color:593174,metalness:.2,roughness:.05,clearcoat:1}),p=[[-.026,.034],[-.026,-.032],[.028,.002],[.028,-.042]],f=Math.min(4,Math.max(2,Number(e)||3));for(let y=0;y<f;y++){const[_,x]=p[y],C=new P(new Tt(.022,.022,.012,14),g);C.rotation.x=Math.PI/2,C.position.set(.055+_,.165+x,-.03);const T=new P(new Tt(.016,.016,.014,12),v);T.rotation.x=Math.PI/2,T.position.set(.055+_,.165+x,-.031),r.add(C,T)}return r}let Jo=null;function Pv(){if(Jo)return Jo;const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,6,64,64,58);return e.addColorStop(0,"rgba(0,0,0,0.42)"),e.addColorStop(.55,"rgba(0,0,0,0.16)"),e.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Jo=new ze(i),Jo}const Sa=new Map;function Rv(i="boss"){if(Sa.has(i))return Sa.get(i);const t=document.createElement("canvas");t.width=1024,t.height=512;const e=t.getContext("2d"),n=e.createLinearGradient(0,0,0,512);n.addColorStop(0,"#ffe5ce"),n.addColorStop(.55,"#ffdcc0"),n.addColorStop(1,"#f4c3a1"),e.fillStyle=n,e.fillRect(0,0,1024,512);const s=512,o=264;[s-66,s+66].forEach(h=>{const d=e.createRadialGradient(h,o+28,2,h,o+28,26);d.addColorStop(0,"rgba(255, 115, 140, 0.48)"),d.addColorStop(1,"rgba(255, 115, 140, 0)"),e.fillStyle=d,e.beginPath(),e.arc(h,o+28,26,0,Math.PI*2),e.fill()});const r={boss:["#5b3722","#26150c"],sales:["#0d9488","#134e4a"],tech:["#0ea5e9","#0f172a"],streamer:["#ec4899","#831843"],appraiser:["#d97706","#451a03"],promoter:["#f97316","#7c2d12"],accountant:["#9333ea","#3b0764"],student:["#2563eb","#0f172a"],trader:["#b45309","#1c1208"],vip:["#ca8a04","#181206"],scammer:["#475569","#0f172a"],shopper:["#4b2e1e","#1a100a"]},[a,l]=r[i]||r.boss;[-42,42].forEach((h,d)=>{const u=s+h,m=o-4,g=d===0?-1:1;e.fillStyle="#ffffff",e.beginPath(),e.ellipse(u,m,19,23,0,0,Math.PI*2),e.fill();const v=e.createLinearGradient(u,m-18,u,m+18);v.addColorStop(0,l),v.addColorStop(1,a),e.fillStyle=v,e.beginPath(),e.ellipse(u,m+1,14,18,0,0,Math.PI*2),e.fill(),e.fillStyle="#120e16",e.beginPath(),e.ellipse(u,m+2,8,10.5,0,0,Math.PI*2),e.fill(),e.fillStyle="#ffffff",e.beginPath(),e.arc(u-5,m-7,5.2,0,Math.PI*2),e.fill(),e.beginPath(),e.arc(u+5,m+7,2.5,0,Math.PI*2),e.fill(),e.strokeStyle="#1d141b",e.lineWidth=5.5,e.lineCap="round",e.beginPath(),e.arc(u,m+3,20,Math.PI*1.12,Math.PI*1.88),e.stroke(),(i==="sales"||i==="streamer"||i==="accountant")&&(e.lineWidth=4,e.beginPath(),e.moveTo(u+g*18,m-6),e.lineTo(u+g*25,m-12),e.stroke()),e.strokeStyle="#261915",e.lineWidth=5.2,e.beginPath(),i==="scammer"?(e.moveTo(u-g*14,m-33),e.quadraticCurveTo(u,m-36,u+g*16,m-26)):i==="trader"?(e.moveTo(u-g*15,m-28),e.quadraticCurveTo(u,m-37,u+g*15,m-33)):(e.moveTo(u-15,m-31),e.quadraticCurveTo(u,m-38,u+15,m-31)),e.stroke()}),e.lineCap="round",i==="boss"||i==="sales"||i==="vip"||i==="streamer"||i==="promoter"?(e.fillStyle="#d94862",e.strokeStyle="#24151b",e.lineWidth=3.5,e.beginPath(),e.moveTo(s-17,o+32),e.quadraticCurveTo(s,o+52,s+17,o+32),e.closePath(),e.fill(),e.stroke()):i==="scammer"?(e.strokeStyle="#24151b",e.lineWidth=4,e.beginPath(),e.moveTo(s-16,o+36),e.bezierCurveTo(s-5,o+30,s+5,o+42,s+16,o+35),e.stroke()):(e.strokeStyle="#24151b",e.lineWidth=4.2,e.beginPath(),e.arc(s,o+26,15,Math.PI*.18,Math.PI*.82),e.stroke());const c=new ze(t);return c.colorSpace=we,c.needsUpdate=!0,Sa.set(i,c),c}function an(i={}){const{role:t="student",shirtColor:e="#38bdf8",hairColor:n=null,isVipCrown:s=!1,holdingPhoneColor:o=null}=i,r=new Pt,a=new P(new ve(.76,.76),new jt({map:Pv(),transparent:!0,depthWrite:!1}));a.rotation.x=-Math.PI/2,a.position.y=.015,r.add(a);const l=new Pt;r.add(l);const h=n||{boss:"#2a1c17",sales:"#543022",tech:"#1e2736",streamer:"#6b2146",appraiser:"#475569",promoter:"#29211d",accountant:"#251c33",guard:"#172554",thief:"#09090b",student:"#462d21",trader:"#22262f",vip:"#2b1b16",scammer:"#31332a",shopper:"#422a1f"}[t]||"#2b1e19",d=new re({color:16768964,roughness:.36,clearcoat:.14,clearcoatRoughness:.35,sheen:.35,sheenColor:new Ht(16757922)}),u=new re({map:Rv(t),roughness:.34,clearcoat:.16,clearcoatRoughness:.3}),m=new re({color:new Ht(h),roughness:.28,metalness:.06,clearcoat:.46,clearcoatRoughness:.24}),g=t==="boss"?"#1c202c":t==="vip"?"#7a1631":t==="guard"?"#1e3a8a":t==="streamer"?"#ec4899":t==="appraiser"?"#334155":t==="promoter"?"#ea580c":t==="accountant"?"#581c87":t==="thief"?"#111317":e,v=new re({color:new Ht(g),roughness:.38,sheen:.55,sheenRoughness:.45,sheenColor:new Ht(16777215)}),p=new re({color:16317180,roughness:.28,clearcoat:.2}),f=new re({color:t==="student"?2966379:t==="vip"?1579296:2238776,roughness:.48,sheen:.35}),y=new re({color:16109690,emissive:13938794,emissiveIntensity:.24,metalness:.9,roughness:.14,clearcoat:.85});function _(k=-1){const V=new Pt;V.position.set(k*.115,.42,0);const j=new P(new xn(.082,.22,8,12),f);j.position.y=-.14,j.castShadow=!0,V.add(j);const nt=t==="boss"||t==="vip",_t=new re({color:nt?1381916:3885150,roughness:nt?.16:.36,clearcoat:nt?.85:.35}),ct=new P(Vt(.145,.095,.225,.032,2),_t);ct.position.set(0,-.34,.03),ct.castShadow=!0,V.add(ct);const $=new P(Vt(.152,.028,.238,.012,2),nt?y:p);return $.position.set(0,-.39,.032),V.add($),V}const x=_(-1),C=_(1);l.add(x,C);const T=new Pt;T.position.y=.75,l.add(T);const A=new P(new xn(.2,.3,12,18),v);A.scale.set(1.05,1,.84),A.castShadow=!0,T.add(A);const E=new P(new Tt(.078,.088,.14,14),d);if(E.position.y=.29,T.add(E),t==="boss"){const k=new P(new rt(.16,.22,.05),p);k.position.set(0,.12,.155),T.add(k);const V=new P(new rt(.048,.22,.06),y);V.position.set(0,.09,.168),T.add(V);const j=new P(new rt(.075,.042,.03),y);j.position.set(.11,.12,.172),T.add(j)}else if(t==="sales"){const k=new P(new Tt(.2,.25,.18,18),new tt({color:1579556,roughness:.5}));k.scale.set(1.04,1,.85),k.position.y=-.22,T.add(k);const V=new P(new rt(.068,.088,.025),y);V.position.set(.09,.09,.175),T.add(V)}else if(t==="tech"){const k=new P(new rt(.28,.34,.04),new tt({color:988970,roughness:.5}));k.position.set(0,-.02,.165),T.add(k)}else if(t==="student"){const k=new tt({color:15381256,roughness:.5}),V=new P(new rt(.28,.32,.15),k);V.position.set(0,.02,-.21),V.castShadow=!0,T.add(V)}else if(t==="trader"){const k=new P(new rt(.055,.44,.045),new tt({color:988970}));k.rotation.z=.6,k.position.set(0,.02,.17);const V=new P(new rt(.18,.12,.08),new tt({color:14251782,roughness:.45}));V.position.set(.03,-.02,.195),T.add(k,V)}else if(t==="vip"){const k=new P(new rt(.14,.24,.045),new tt({color:1184536}));k.position.set(0,.1,.16);const V=new P(new rt(.06,.04,.03),y);V.position.set(.11,.12,.172),T.add(k,V)}else if(t==="guard"){[-1,1].forEach(V=>{const j=new P(new rt(.09,.03,.12),y);j.position.set(V*.17,.21,0),T.add(j)});const k=new P(new Tt(.045,.03,.03,6),y);k.rotation.x=Math.PI/2,k.position.set(.1,.11,.175),T.add(k)}else if(t==="thief"){const k=new P(new pe(.19,12,12),new tt({color:2565930,roughness:.8}));k.position.set(0,.02,-.22),T.add(k)}else if(t==="streamer"){const k=new P(new Tt(.2,.27,.19,18),p);k.scale.set(1.04,1,.86),k.position.y=-.22;const V=new P(new rt(.12,.06,.04),y);V.position.set(0,.13,.175),T.add(k,V)}else if(t==="appraiser"){const k=new P(new rt(.048,.21,.05),y);k.position.set(0,.08,.168),T.add(k)}else if(t==="promoter"){const k=new P(new rt(.18,.08,.05),y);k.position.set(0,.16,.158),T.add(k)}else if(t==="accountant"){const k=new P(new Tt(.2,.24,.18,18),new tt({color:1973067,roughness:.45}));k.scale.set(1.03,1,.85),k.position.y=-.22;const V=new P(new rt(.14,.2,.045),p);V.position.set(0,.11,.16),T.add(k,V)}function b(k=-1){const V=new Pt;V.position.set(k*.245,.94,0);const j=t==="boss"?p:v,nt=new P(new xn(.062,.19,8,10),j);nt.position.y=-.12,nt.castShadow=!0,V.add(nt);const _t=new P(new pe(.062,12,12),d);return _t.position.y=-.26,V.add(_t),V.rotation.z=k*-.15,V}const w=b(-1),R=b(1);if(l.add(w,R),t==="boss"){const k=new Pt;k.position.set(0,-.27,.1),k.rotation.x=Math.PI/3;const V=new P(new Tt(.018,.02,.13,10),y),j=new P(new Te(.075,.018,10,22),y);j.position.y=.13;const nt=new P(new Tt(.068,.068,.012,18),new re({color:12248829,transparent:!0,opacity:.45,roughness:.04,clearcoat:1}));nt.rotation.x=Math.PI/2,nt.position.y=.13,k.add(V,j,nt),R.add(k),R.rotation.x=-.48}else if(t==="streamer"){const k=new Pt;k.position.set(0,-.27,.09),k.rotation.x=Math.PI/3;const V=new P(new Tt(.018,.018,.13,8),p),j=new P(new pe(.042,10,10),y);j.position.y=.08,k.add(V,j),R.add(k),R.rotation.x=-.62}else if(t==="appraiser"){const k=new P(new rt(.16,.22,.024),new tt({color:16708551,roughness:.5}));k.position.set(.03,-.26,.1),k.rotation.x=-.55,w.add(k),w.rotation.x=-.45}else if(t==="promoter"){const k=new Pt;k.position.set(0,-.26,.12),k.rotation.x=Math.PI/2.3;const V=new P(new Ui(.1,.22,14,1,!1),y);V.rotation.x=Math.PI;const j=new P(new Te(.1,.018,8,16),new tt({color:15680580}));j.rotation.x=Math.PI/2,j.position.y=.11,k.add(V,j),R.add(k),R.rotation.x=-.78}else if(t==="accountant"){const k=new P(new rt(.16,.21,.035),y);k.position.set(-.02,-.25,.09),k.rotation.x=-.5,R.add(k),R.rotation.x=-.48}else if(o){const k=dr({bodyColor:"#1e293b",accentColor:o,cams:3,scale:.42});k.position.set(-.02,-.26,.09),k.rotation.x=-.6,R.add(k),R.rotation.x=-.5}const B=new Pt;B.position.y=1.32,l.add(B);const N=new P(new pe(.255,32,24),u);N.scale.set(1.02,.98,1.04),N.rotation.y=-Math.PI/2,N.castShadow=!0,B.add(N),[-1,1].forEach(k=>{const V=new P(new pe(.055,12,12),d);V.scale.set(.55,.95,.75),V.position.set(k*.262,-.01,0),B.add(V)});const O=new P(new pe(.024,10,10),d);O.position.set(0,-.02,.258),B.add(O);const q=new P(new pe(.272,26,20,0,Math.PI*2,0,Math.PI*.54),m);q.scale.set(1.04,1,1.03),q.position.set(0,.035,-.025),q.rotation.x=-.32,q.castShadow=!0,B.add(q);const W=new P(new pe(.26,20,16),m);if(W.scale.set(1,.88,.82),W.position.set(0,-.01,-.075),B.add(W),t==="boss"){const k=new P(new xn(.088,.21,10,14),m);k.position.set(.02,.235,.1),k.rotation.set(.18,.12,Math.PI/2-.14),B.add(k)}else if(t==="sales"){const k=new P(new Te(.055,.018,8,14),y);k.position.set(0,.06,-.26);const V=new P(new xn(.075,.18,10,12),m);V.position.set(0,-.04,-.32),V.rotation.x=.5,B.add(k,V)}else if(t==="trader"){const k=new tt({color:14251782,roughness:.45}),V=new P(new pe(.28,24,16,0,Math.PI*2,0,Math.PI*.48),k);V.position.set(0,.055,-.01),V.rotation.x=-.22;const j=new P(new rt(.2,.028,.16),k);j.position.set(0,.06,-.29),B.add(V,j)}else if(t==="tech"){const k=new P(new Te(.262,.022,8,24),new tt({color:959977}));k.rotation.x=Math.PI/2-.15,k.position.y=.13,B.add(k)}else if(t==="vip"){const k=new P(new xn(.09,.19,10,12),m);k.position.set(0,.23,.07),k.rotation.z=Math.PI/2,B.add(k);const V=new tt({color:1119e3,roughness:.15,metalness:.8});[-1,1].forEach(nt=>{const _t=new P(new rt(.11,.068,.02),V);_t.position.set(nt*.088,.005,.258),B.add(_t)});const j=new P(new rt(.18,.014,.022),y);j.position.set(0,.028,.26),B.add(j)}else if(t==="guard"){const k=new tt({color:1516884,roughness:.4}),V=new P(new Tt(.28,.26,.14,20),k);V.position.y=.21;const j=new P(new rt(.26,.025,.16),new tt({color:592139}));j.position.set(0,.15,.24);const nt=new P(new pe(.035,8,8),y);nt.position.set(0,.22,.27),B.add(V,j,nt)}else if(t==="thief"){const k=new tt({color:592139,roughness:.7}),V=new P(new Tt(.262,.252,.16,22),k);V.position.set(0,-.06,.02);const j=new P(new pe(.278,22,16,0,Math.PI*2,0,Math.PI*.52),k);j.position.y=.04,B.add(V,j)}else if(t==="streamer"){const k=new tt({color:16020150,emissive:14362487,emissiveIntensity:.35}),V=new P(new Te(.275,.024,8,24,Math.PI),k);V.position.y=.03,B.add(V),[-1,1].forEach(j=>{const nt=new P(new Tt(.075,.075,.05,14),k);nt.rotation.z=Math.PI/2,nt.position.set(j*.275,.01,.01);const _t=new P(new xn(.07,.18,8,12),m);_t.position.set(j*.29,-.06,-.08),_t.rotation.z=j*.35,B.add(nt,_t)})}else if(t==="appraiser"){const k=new P(new Te(.068,.014,8,18),y);k.position.set(.088,.01,.258),B.add(k)}else if(t==="promoter"){const k=new tt({color:15357964,roughness:.4}),V=new P(new pe(.278,22,16,0,Math.PI*2,0,Math.PI*.46),k);V.position.y=.06,V.rotation.x=-.18;const j=new P(new rt(.24,.025,.16),y);j.position.set(0,.14,.24),j.rotation.x=-.15,B.add(V,j)}else if(t==="accountant"){const k=new P(new pe(.11,14,12),m);k.position.set(0,.29,-.06);const V=new P(new Tt(.012,.012,.26,8),y);V.rotation.z=Math.PI/2,V.position.set(0,.29,-.06),B.add(k,V),[-1,1].forEach(j=>{const nt=new P(new Te(.062,.01,8,18),y);nt.position.set(j*.088,.01,.258),B.add(nt)})}else{const k=new P(new xn(.075,.17,8,12),m);k.position.set(0,.225,.08),k.rotation.z=Math.PI/2-.2,B.add(k)}let et=null;if(s){et=new Pt;const k=new P(new Tt(.105,.072,.085,8),y),V=new P(new ki(.032,0),new jt({color:3718648}));V.position.y=.06;const j=xs(16638023,.36,.55);et.add(k,V,j),et.position.set(0,.39,0),B.add(et)}return r.userData={rig:l,legL:x,legR:C,armL:w,armR:R,head:B,crownMesh:et,role:t,phase:Math.random()*Math.PI*2,holdingItem:["boss","streamer","promoter","accountant"].includes(t)||!!o},r}function Ve(i,t,e=!1){if(!i||!i.userData||!i.userData.rig)return;const n=i.userData,s=t+n.phase;n.crownMesh&&(n.crownMesh.rotation.y=t*2.2,n.crownMesh.position.y=.39+Math.sin(t*4)*.025);const o=typeof n._lastAnimElapsed=="number"?n._lastAnimElapsed:t,r=Math.min(.1,Math.max(.001,t-o));n._lastAnimElapsed=t;const a=e?1:0,l=typeof n._walkBlend=="number"?n._walkBlend:a,c=e?8.5:10.5,h=l+(a-l)*(1-Math.exp(-r*c));n._walkBlend=h<.005?0:h>.995?1:h;const d=Math.sin(s*9.2),u=Math.abs(Math.cos(s*9.2))*.046,m=Math.abs(Math.sin(s*2.4))*.02;let g=Math.sin(s*2)*.05,v=-Math.sin(s*2)*.05;n.role==="tech"?(g=-.6+Math.sin(s*7.5)*.2,v=-.6-Math.sin(s*7.5)*.2):n.holdingItem&&(v=-.48+Math.sin(s*2.6)*.07);const p=-d*.4,f=n.holdingItem?-.48+d*.14:d*.4;n.legL.rotation.x=d*.5*n._walkBlend,n.legR.rotation.x=-d*.5*n._walkBlend,n.armL.rotation.x=g*(1-n._walkBlend)+p*n._walkBlend,n.armR.rotation.x=v*(1-n._walkBlend)+f*n._walkBlend,n.rig.position.y=m*(1-n._walkBlend)+u*n._walkBlend,n.head.rotation.z=Math.sin(s*1.5)*.035*(1-n._walkBlend)+d*.04*n._walkBlend,n.head.rotation.y=Math.sin(s*1.1)*.08*(1-n._walkBlend)}function kv(i=1){const t=new Pt,e=i>=4,n=new re({color:e?16107371:16347926,emissive:e?13938794:0,emissiveIntensity:e?.22:0,roughness:e?.16:.26,metalness:e?.85:.08,clearcoat:.88,clearcoatRoughness:.12}),s=new tt({color:16775149,roughness:.4}),o=new tt({color:14427686,roughness:.4}),r=new tt({color:16436245,emissive:13938794,emissiveIntensity:.35,metalness:.75,roughness:.2}),a=new jt({color:1577746}),l=new P(new rt(.36,.05,.36),o);l.position.y=.025,t.add(l);const c=new P(new pe(.16,18,16),n);c.scale.set(1,1.08,.92),c.position.y=.19,c.castShadow=!0,t.add(c);const h=new P(new pe(.115,14,12),s);h.scale.set(.95,1,.5),h.position.set(0,.18,.11),t.add(h);const d=new P(new pe(.145,18,16),n);d.scale.set(1.08,.95,.96),d.position.y=.4,d.castShadow=!0,t.add(d),[-1,1].forEach(y=>{const _=new P(new Ui(.058,.11,4),n);_.position.set(y*.1,.52,0),_.rotation.z=y*-.28,_.rotation.y=Math.PI/4,t.add(_);const x=new P(new Te(.024,.006,6,12,Math.PI),a);x.position.set(y*.055,.41,.135),t.add(x)});const u=new P(new Te(.11,.018,8,18),o);u.rotation.x=Math.PI/2,u.position.y=.3;const m=new P(new pe(.032,10,10),r);m.position.set(0,.29,.125),t.add(u,m);const g=new Pt;g.position.set(-.14,.28,.05);const v=new P(new xn(.038,.11,8,10),s);v.position.y=.07,g.add(v),t.add(g);const p=new P(new rt(.11,.055,.06),r);p.position.set(.05,.2,.15),t.add(p);const f=new P(new rt(.48,.65,.48),new jt({visible:!1}));return f.position.y=.32,f.userData={isLuckyCat:!0},t.add(f),t.userData={pawPivot:g,hitBox:f},t}function Iv(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#32394a",t.fillRect(0,0,512,512),t.fillStyle="#cbd5e1",t.fillRect(0,0,512,14),t.fillRect(0,498,512,14),t.fillStyle="#fbbf24",t.fillRect(0,247,512,6),t.fillRect(0,259,512,6),t.fillStyle="#f8fafc";for(let n=18;n<512;n+=84)t.fillRect(n,124,46,6),t.fillRect(n,382,46,6);const e=new ze(i);return e.wrapS=Qn,e.wrapT=Qn,e.repeat.set(6,1),e.colorSpace=we,e}function Nv(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#d6cfc0",t.fillRect(0,0,256,256),t.strokeStyle="#bab19f",t.lineWidth=3;for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(n,0),t.lineTo(n,256),t.stroke();for(let n=0;n<=256;n+=64)t.beginPath(),t.moveTo(0,n),t.lineTo(256,n),t.stroke();t.fillStyle="#e5dfd2",t.fillRect(6,6,52,52),t.fillRect(134,134,52,52),t.strokeStyle="rgba(212, 176, 106, 0.32)",t.lineWidth=2,t.strokeRect(10,10,236,236);const e=new ze(i);return e.wrapS=Qn,e.wrapT=Qn,e.repeat.set(10,8),e.colorSpace=we,e}function tr(i,t,e="#f59e0b"){const n=document.createElement("canvas");n.width=512,n.height=160;const s=n.getContext("2d"),o=s.createLinearGradient(0,0,512,160);o.addColorStop(0,"#0f1422"),o.addColorStop(1,"#1a2238"),s.fillStyle=o,s.fillRect(0,0,512,160),s.strokeStyle=e,s.lineWidth=9,s.strokeRect(8,8,496,144),s.shadowColor=e,s.shadowBlur=16,s.fillStyle="#ffffff",s.font="900 42px Montserrat, sans-serif",s.textAlign="center",s.fillText(i,256,72),s.shadowBlur=0,s.fillStyle=e,s.font="800 23px Nunito, sans-serif",s.fillText(t,256,122);const r=new ze(n);return r.colorSpace=we,r}function Dv(i=15680580){const t=new Pt;t.add(Rn(2.75,1.55,.52,.02));const e=new re({color:i,roughness:.16,metalness:.36,clearcoat:.94,clearcoatRoughness:.08}),n=new re({color:988970,roughness:.08,metalness:.15,clearcoat:1}),s=new tt({color:1976635,roughness:.4,metalness:.5}),o=new tt({color:14870768,metalness:.85,roughness:.18}),r=new tt({color:1119e3,roughness:.65}),a=new jt({color:16775116}),l=new jt({color:16007006}),c=new P(Vt(2.26,.48,1.12,.11,3),e);c.position.y=.41,c.castShadow=!0,t.add(c);const h=new P(Vt(2.3,.1,1.15,.04,2),s);h.position.y=.22,t.add(h);const d=new P(Vt(1.28,.42,.94,.1,3),n);d.position.set(-.08,.8,0),d.castShadow=!0,t.add(d);const u=new P(Vt(1.12,.06,.88,.03,2),e);u.position.set(-.08,1.02,0),t.add(u);const m=new P(Vt(.05,.18,.54,.02,2),o);m.position.set(1.13,.36,0),t.add(m);const g=[];return[[-.7,.55],[.7,.55],[-.7,-.55],[.7,-.55]].forEach(([v,p])=>{const f=new Pt;f.position.set(v,.23,p);const y=new P(new Tt(.23,.23,.16,18),r);y.rotation.x=Math.PI/2;const _=new P(new Tt(.14,.14,.17,12),o);_.rotation.x=Math.PI/2,f.add(y,_),t.add(f),g.push(f)}),t.userData.wheels=g,[-.36,.36].forEach(v=>{const p=new P(Vt(.06,.12,.22,.03,2),a);p.position.set(1.13,.46,v);const f=io(16774333,.07,.38,1.55,.13);f.rotation.z=Math.PI/2,f.position.set(1.92,.36,v);const y=new P(Vt(.06,.11,.24,.03,2),l);y.position.set(-1.13,.47,v),t.add(p,f,y)}),t}function Bv(){const i=new Pt;i.add(Rn(3.4,1.75,.5,.02));const t=new re({color:16317180,roughness:.24,clearcoat:.65}),e=new tt({color:16096779,metalness:.4,roughness:.28}),n=new re({color:14251782,roughness:.2,metalness:.25,clearcoat:.85}),s=new re({color:988970,roughness:.08,clearcoat:1}),o=new tt({color:1119e3,roughness:.65}),r=new tt({color:14870768,metalness:.82,roughness:.2}),a=new P(Vt(1.92,1.26,1.2,.08,3),t);a.position.set(-.35,.93,0),a.castShadow=!0;const l=new P(Vt(1.95,.22,1.23,.04,2),e);l.position.set(-.35,.88,0),i.add(a,l);const c=new P(Vt(.9,.96,1.14,.1,3),n);c.position.set(1.08,.77,0),c.castShadow=!0;const h=new P(Vt(.12,.42,.96,.04,2),s);return h.position.set(1.49,.92,0),i.add(c,h),[[-.9,.58],[-.9,-.58],[.2,.58],[.2,-.58],[1.1,.58],[1.1,-.58]].forEach(([d,u])=>{const m=new P(new Tt(.24,.24,.16,16),o);m.rotation.x=Math.PI/2,m.position.set(d,.24,u);const g=new P(new Tt(.13,.13,.17,12),r);g.rotation.x=Math.PI/2,g.position.set(d,.24,u),i.add(m,g)}),i}function Uv(){const i=new Pt;i.add(Rn(1.65,1.65,.42,.01));const t=new P(Vt(1.04,.24,1.04,.05,2),new tt({color:4674921,roughness:.45}));t.position.y=.12;const e=new P(Vt(1.1,.055,1.1,.025,2),new tt({color:13938794,metalness:.72,roughness:.22}));e.position.y=.23,i.add(t,e);const n=new P(new Tt(.1,.15,1.45,12),new tt({color:7029795,roughness:.75}));n.position.y=.82,n.castShadow=!0,i.add(n);const s=new re({color:1483594,roughness:.38,clearcoat:.25}),o=new re({color:4906624,roughness:.36,clearcoat:.25});return[[0,1.92,0,.68],[-.38,1.62,.24,.49],[.4,1.66,-.2,.51],[.12,1.58,.38,.45],[-.18,1.72,-.32,.44]].forEach(([r,a,l,c],h)=>{const d=new P(new pe(c,18,16),h%2===0?s:o);d.position.set(r,a,l),d.castShadow=!0,i.add(d)}),i}function Ov(){const i=new Pt,t=new tt({color:1976635,metalness:.75,roughness:.25}),e=new tt({color:13938794,metalness:.85,roughness:.18}),n=new jt({color:16774592}),s=new P(new Tt(.13,.18,.28,14),e);s.position.y=.14;const o=new P(new Tt(.05,.085,3.05,12),t);o.position.y=1.56,o.castShadow=!0,i.add(s,o);const r=new P(Vt(.68,.055,.055,.02,2),e);r.position.set(.3,3.02,0),i.add(r);const a=new P(new pe(.17,16,14),n);a.position.set(.6,2.9,0),i.add(a);const l=xs(16770447,1.25,.62);l.position.set(.6,2.9,0);const c=io(16770447,.14,1.05,2.75,.1);return c.position.set(.6,1.48,0),i.add(l,c),i}function Fv(){const i=new Pt;i.add(Rn(1.5,.75,.36,.01));const t=new tt({color:9132587,roughness:.45}),e=new tt({color:1976635,metalness:.75,roughness:.28}),n=new P(Vt(1.22,.07,.44,.025,2),t);n.position.y=.34,n.castShadow=!0;const s=new P(Vt(1.22,.32,.06,.025,2),t);return s.position.set(0,.56,-.18),s.rotation.x=-.12,s.castShadow=!0,[-.48,.48].forEach(o=>{const r=new P(Vt(.07,.34,.42,.02,2),e);r.position.set(o,.17,0),i.add(r)}),i.add(n,s),i}class zv{constructor(t,e,n){this.scene=t,this.labelsContainer=e,this.onHubAction=n,this.group=new Pt,this.scene.add(this.group),this.cars=[],this.pedestrians=[],this.hubBuildings=[],this.spinningIcons=[],this.billboardLevel=0,this.billboardShopName="ZELDA MOBILE",this.billboardGroup=null,this.lastRoomHalf=4.2}createBillboardTexture(t="ZELDA MOBILE",e=1){const n=document.createElement("canvas");n.width=768,n.height=340;const s=n.getContext("2d"),o=s.createLinearGradient(0,0,768,340);e>=3?(o.addColorStop(0,"#140928"),o.addColorStop(.5,"#2b1055"),o.addColorStop(1,"#0c1938")):e===2?(o.addColorStop(0,"#3a0b19"),o.addColorStop(.5,"#69152c"),o.addColorStop(1,"#1a0b24")):(o.addColorStop(0,"#0f172a"),o.addColorStop(.5,"#1e293b"),o.addColorStop(1,"#0b1120")),s.fillStyle=o,s.fillRect(0,0,768,340);const r=e>=3?"#e879f9":e===2?"#facc15":"#38bdf8";s.strokeStyle=r,s.lineWidth=12,s.strokeRect(12,12,744,316),s.strokeStyle="#ffffff",s.lineWidth=3,s.strokeRect(26,26,716,288),s.fillStyle=r,s.font="900 30px Montserrat, sans-serif",s.textAlign="center",s.fillText(e>=3?"★ BIỂU TƯỢNG ĐẠI LỘ CÔNG NGHỆ ★":e===2?"⚡ SIÊU SALE THU CŨ LÊN ĐỜI ⚡":"📱 THU CŨ GIÁ CAO • UY TÍN SỐ 1",384,72);const a=String(t||"ZELDA MOBILE").toUpperCase();let l=74;for(s.font=`900 ${l}px Montserrat, sans-serif`;s.measureText(a).width>670&&l>38;)l-=4,s.font=`900 ${l}px Montserrat, sans-serif`;s.shadowColor=r,s.shadowBlur=22,s.fillStyle="#fffbeb",s.fillText(a,384,178),s.shadowBlur=0,s.fillStyle="#fde68a",s.font="800 30px Nunito, sans-serif",s.fillText("GHÉ NGAY MẶT TIỀN ĐẠI LỘ • TRỢ GIÁ TỚI +30%!",384,268);const c=new ze(n);return c.colorSpace=we,c}setBillboard(t=0,e="ZELDA MOBILE"){this.billboardLevel=t||0,this.billboardShopName=String(e||"ZELDA MOBILE").trim()||"ZELDA MOBILE",this.rebuildBillboardMesh()}rebuildBillboardMesh(){if(this.billboardGroup&&(this.group.remove(this.billboardGroup),this.billboardGroup=null),!this.billboardLevel||this.billboardLevel<=0)return;const t=this.lastRoomHalf||4.2,e=t+4.6,n=this.billboardLevel,s=new Pt;s.position.set(t+2.85,-.22,e-2.45),s.rotation.y=-.32;const o=new tt({color:1976635,metalness:.72,roughness:.3}),r=n>=3?15235577:n===2?16436245:3718648,a=new tt({color:r,emissive:r,emissiveIntensity:.85,metalness:.5,roughness:.2}),l=n>=2?3.55:3.15,c=new P(new Tt(.15,.2,l,14),o);c.position.y=l/2,c.castShadow=!0;const h=new P(new Tt(.42,.48,.24,16),o);h.position.y=.12;const d=new P(new Te(.43,.035,8,20),a);d.rotation.x=Math.PI/2,d.position.y=.24,s.add(c,h,d);const u=n>=3?3.9:n===2?3.45:3,m=n>=3?1.75:1.5,g=new P(new rt(u+.18,m+.18,.24),o);g.position.y=l+m*.42,g.castShadow=!0,s.add(g);const v=new P(new rt(u+.24,m+.24,.14),a);v.position.y=g.position.y,s.add(v);const p=this.createBillboardTexture(this.billboardShopName,n),f=new jt({map:p}),y=new P(new ve(u,m),f);if(y.position.set(0,g.position.y,.13),s.add(y),n>=2){const _=new P(new ve(u,m),f);_.rotation.y=Math.PI,_.position.set(0,g.position.y,-.13),s.add(_)}if(n>=3){const _=new P(new ki(.28,0),a);_.position.y=g.position.y+m/2+.36,s.add(_),this.spinningIcons.push({mesh:_,baseY:_.position.y})}this.billboardGroup=s,this.group.add(s)}rebuildAroundRoom(t){for(;this.group.children.length>0;)this.group.remove(this.group.children[0]);this.hubBuildings.forEach(m=>{var g;return(g=m.labelEl)==null?void 0:g.remove()}),this.hubBuildings=[],this.cars=[],this.pedestrians=[],this.spinningIcons=[],this.billboardGroup=null,this.lastRoomHalf=t;const e=t*2+20.5,n=t*2+14,s=new P(new rt(e+2.6,.38,n+2.6),new tt({color:3895879,roughness:.78}));s.position.set(0,-.46,2.5),s.receiveShadow=!0,this.group.add(s);const o=new P(Vt(e,.22,n,.06,2),new re({map:Nv(),roughness:.42,clearcoat:.28,clearcoatRoughness:.25}));o.position.set(0,-.34,2.5),o.receiveShadow=!0,this.group.add(o);const r=t+4.6;this.roadHalfSpan=e/2-.6;const a=new P(new rt(e+.2,.08,4.9),new re({map:Iv(),roughness:.38,clearcoat:.34,clearcoatRoughness:.22}));a.position.set(0,-.22,r),a.receiveShadow=!0,this.group.add(a);const l=new jt({color:16317180});for(let m=0;m<5;m++){const g=new P(new ve(1.55,.4),l);g.rotation.x=-Math.PI/2,g.position.set(1.3,-.17,r-1.7+m*.85),this.group.add(g)}[[-t-2.2,t+1.2],[t+2.2,t+1.2],[-t-8.2,t+1.2],[t+8.4,t+1.2],[-5.6,r+3.35],[2,r+3.35],[8.8,r+3.35],[-t-2.3,-t-1.6]].forEach(([m,g])=>{const v=Uv();v.position.set(m,-.23,g),this.group.add(v)}),[[-t-1.2,r-2.8],[t+1.3,r-2.8],[-8.4,r-2.8],[8.8,r-2.8]].forEach(([m,g])=>{const v=Ov();v.position.set(m,-.23,g),v.rotation.y=Math.PI/2,this.group.add(v)}),[[-t-3.6,t+.85],[t+3.8,t+.85]].forEach(([m,g])=>{const v=Fv();v.position.set(m,-.23,g),this.group.add(v)}),this.buildWarehouseHub(t+5.3,-.3),this.buildAcademyHub(-t-5.2,.8),this.buildTowerHub(t+5,-t-2.3),this.buildGiftKioskHub(-t-4.8,t+.6),this.buildAuctionHouseHub(-t-4.8,-t-2),this.buildRivalShopHub(-1.8,r+4.55),this.rebuildBillboardMesh();const h=this.roadHalfSpan-1.2;[{laneZ:r-1.18,dir:1,speed:4.2,x:-h*.7,color:15680580},{laneZ:r-1.18,dir:1,speed:4.2,x:h*.25,color:16436245},{laneZ:r+1.18,dir:-1,speed:4.6,x:h*.65,color:3718648},{laneZ:r+1.18,dir:-1,speed:4.6,x:-h*.3,color:16317180}].forEach(m=>{const g=Dv(m.color);g.position.set(m.x,-.18,m.laneZ),m.dir<0&&(g.rotation.y=Math.PI),this.group.add(g),this.cars.push({mesh:g,...m})}),["#fb7185","#60a5fa","#fbbf24"].forEach((m,g)=>{const v=an({role:g%2===0?"student":"shopper",shirtColor:m}),p=g%2===0?1:-1;v.position.set(-7+g*7,-.23,t+1.4+g%2*.45),v.rotation.y=p>0?Math.PI/2:-Math.PI/2,this.group.add(v),this.pedestrians.push({mesh:v,dir:p,speed:1.2+g*.16})})}registerHubEntry(t,e,n,s,o,r,a,l,c,h){t.add(Rn(e+1.6,s+1.6,.46,.015));const d=new P(new rt(e+.8,n+1,s+.8),new jt({visible:!1}));d.position.y=n/2,d.userData={hubAction:o},t.add(d);const u=document.createElement("button");u.className=`hub-landmark-pill ${c||""}`,u.dataset.action=o,u.innerHTML=`
      <span class="hlp-icon">${r}</span>
      <span class="hlp-texts">
        <strong class="hlp-title">${a}</strong>
        <small class="hlp-sub" data-hub-sub="${o}">${l}</small>
      </span>
    `,u.addEventListener("click",m=>{m.stopPropagation(),this.onHubAction&&this.onHubAction(o)}),this.labelsContainer.appendChild(u),this.hubBuildings.push({hitBox:d,action:o,labelEl:u,worldPos:h})}buildWarehouseHub(t,e){const n=new Pt;n.position.set(t,-.23,e),n.rotation.y=-Math.PI*.12;const s=new tt({color:2898260,roughness:.5}),o=new tt({color:16096779,emissive:14251782,emissiveIntensity:.35,roughness:.3}),r=new tt({color:9741240,metalness:.5,roughness:.35}),a=new P(Vt(4.8,2.8,4.2,.12,3),s);a.position.y=1.4,a.castShadow=!0,n.add(a);const l=new P(new Tt(2.42,2.42,4.24,20,1,!1,0,Math.PI),new tt({color:1976635,roughness:.4}));l.rotation.z=Math.PI/2,l.rotation.y=Math.PI/2,l.scale.set(1,.38,1),l.position.y=2.8,n.add(l);const c=new P(new rt(4.92,.14,4.32),o);c.position.y=2.78,n.add(c),[-1.15,1.15].forEach(p=>{const f=new P(new rt(1.55,1.75,.08),r);f.position.set(p,.88,2.12),n.add(f)});const h=new P(new rt(4.4,.1,.75),o);h.position.set(0,1.92,2.42),n.add(h);const d=new P(new ve(3.5,.95),new jt({map:tr("TỔNG KHO SỈ","KHUI LÔ ĐẦU MỐI","#f59e0b")}));d.position.set(0,2.42,2.14),n.add(d);const u=new tt({color:14251782,roughness:.6});[[-1.6,.25,2.65],[-1.1,.25,2.7],[-1.35,.72,2.66]].forEach(([p,f,y])=>{const _=new P(new rt(.46,.46,.46),u);_.position.set(p,f,y),_.castShadow=!0,n.add(_)});const m=Bv();m.scale.setScalar(.78),m.position.set(.85,.02,3.05),m.rotation.y=.12,n.add(m);const g=new P(Vt(.64,.64,.64,.08,3),o);g.position.set(0,3.95,0);const v=xs(16096779,1.5,.55);v.position.set(0,3.95,0),n.add(g,v),this.spinningIcons.push({mesh:g,baseY:3.95}),this.group.add(n),this.registerHubEntry(n,5.2,4.2,5.4,"wholesale","📦","Tổng Kho Sỉ","Đập thùng săn máy Zin","hub-amber",new D(t,4.35,e))}buildAcademyHub(t,e){const n=new Pt;n.position.set(t,-.23,e),n.rotation.y=Math.PI*.16;const s=new tt({color:1981023,roughness:.25,metalness:.35}),o=new tt({color:3718648,emissive:165063,emissiveIntensity:.45}),r=new jt({color:14742270}),a=new P(Vt(4.4,2.1,4.2,.1,3),s);a.position.y=1.05,a.castShadow=!0;const l=new P(Vt(3.4,1.7,3.3,.1,3),s);l.position.set(-.2,2.95,-.15),l.castShadow=!0,n.add(a,l);const c=new P(new rt(4.52,.1,4.32),o);c.position.y=2.1;const h=new P(new rt(3.52,.12,3.42),o);h.position.set(-.2,3.8,-.15),n.add(c,h),[-1.1,0,1.1].forEach(g=>{const v=new P(new ve(.76,1.15),r);v.position.set(g,1.05,2.12),n.add(v)});const d=new P(new ve(3.3,.92),new jt({map:tr("TRUNG TÂM NHÂN SỰ","TUYỂN SALES & THỢ GIỎI","#38bdf8")}));d.position.set(-.2,2.95,1.52),n.add(d);const u=new P(new ki(.44,0),o);u.position.set(-.2,4.45,-.15);const m=xs(3718648,1.45,.58);m.position.set(-.2,4.45,-.15),n.add(u,m),this.spinningIcons.push({mesh:u,baseY:4.45}),this.group.add(n),this.registerHubEntry(n,4.6,4.5,4.4,"staff","👔","Học Viện Nhân Sự","Thuê Sales & Thợ phụ","hub-blue",new D(t,4.65,e))}buildTowerHub(t,e){const n=new Pt;n.position.set(t,-.23,e),n.rotation.y=-Math.PI*.08;const s=new tt({color:1645869,roughness:.35,metalness:.3}),o=new tt({color:16436245,emissive:13938794,emissiveIntensity:.45,metalness:.75,roughness:.2}),r=new jt({color:16707722}),a=new P(Vt(4.5,2.2,4.2,.1,3),s);a.position.y=1.1,a.castShadow=!0;const l=new P(Vt(3.6,1.8,3.4,.1,3),s);l.position.y=3.1,l.castShadow=!0;const c=new P(Vt(2.5,1.1,2.4,.08,3),s);c.position.y=4.55,n.add(a,l,c),[2.2,4,5.1].forEach((p,f)=>{const y=f===0?4.62:f===1?3.72:2.62,_=f===0?4.32:f===1?3.52:2.52,x=new P(new rt(y,.11,_),o);x.position.y=p,n.add(x)}),[-1.1,0,1.1].forEach(p=>{const f=new P(new ve(.68,1.2),r);f.position.set(p,1.1,2.12),n.add(f)});const h=new P(new ve(3.3,.92),new jt({map:tr("THÁP ĐẠI GIA ZP","BẢNG VÀNG DOANH THU","#facc15")}));h.position.set(0,3.1,1.72),n.add(h);const d=new Pt;d.position.y=5.75;const u=new P(new Tt(.24,.32,.18,14),o),m=new P(new Tt(.08,.12,.28,12),o);m.position.y=.2;const g=new P(new Tt(.42,.2,.48,16),o);g.position.y=.52,d.add(u,m,g);const v=xs(16638023,1.75,.65);v.position.set(0,6,0),n.add(d,v),this.spinningIcons.push({mesh:d,baseY:5.75}),this.group.add(n),this.registerHubEntry(n,4.6,5.8,4.3,"leaderboard","🏆","Tháp Đại Gia ZP","Đua Top Doanh Thu","hub-gold",new D(t,6,e))}buildGiftKioskHub(t,e){const n=new Pt;n.position.set(t,-.23,e);const s=new tt({color:8330525,roughness:.4}),o=new tt({color:16436245,emissive:14251782,emissiveIntensity:.4,metalness:.6}),r=new P(new Tt(1.35,1.45,1.85,8),s);r.position.y=.92,r.castShadow=!0;const a=new P(new Ui(1.75,.85,8),o);a.position.y=2.25,n.add(r,a);const l=new Pt;l.position.y=3.05;const c=new P(new rt(.52,.52,.52),new tt({color:15680580,emissive:12131356,emissiveIntensity:.3})),h=new P(new rt(.55,.55,.12),o),d=new P(new rt(.12,.55,.55),o);l.add(c,h,d),n.add(l),this.spinningIcons.push({mesh:l,baseY:3.05}),this.group.add(n),this.registerHubEntry(n,3,3.2,3,"giftcode","🎁","Trạm Quà TikTok","Nhập Giftcode nhận vốn","hub-red",new D(t,3.45,e))}buildAuctionHouseHub(t,e){const n=new Pt;n.position.set(t,-.23,e),n.rotation.y=Math.PI*.14;const s=new tt({color:3874619,roughness:.4}),o=new tt({color:15854817,roughness:.35}),r=new tt({color:16436245,emissive:14251782,emissiveIntensity:.42,metalness:.72,roughness:.22}),a=new P(new rt(4.4,2.7,3.8),s);a.position.y=1.35,a.castShadow=!0,n.add(a),[-1.45,-.5,.5,1.45].forEach(m=>{const g=new P(new Tt(.14,.16,2.5,12),o);g.position.set(m,1.28,1.98),n.add(g)});const l=new P(new Ui(2.8,1.05,4),r);l.rotation.y=Math.PI/4,l.scale.set(1.15,1,.85),l.position.y=3.22,n.add(l);const c=new P(new ve(3.3,.9),new jt({map:tr("ĐẤU GIÁ HẢI QUAN","SĂN SIÊU PHẨM HIẾM","#f472b6")}));c.position.set(0,2.25,1.95),n.add(c);const h=new Pt;h.position.y=4.25;const d=new P(new Tt(.22,.22,.62,14),r);d.rotation.z=Math.PI/2;const u=new P(new Tt(.06,.07,.72,10),o);u.position.set(0,-.26,0),h.add(d,u),h.rotation.z=.35,n.add(h),this.spinningIcons.push({mesh:h,baseY:4.25}),this.group.add(n),this.registerHubEntry(n,4.5,4.4,4,"auction","🔨","Đấu Giá Hải Quan","Giành máy hiếm 24K","hub-purple",new D(t,4.55,e))}buildRivalShopHub(t,e){const n=new Pt;n.position.set(t,-.22,e),n.rotation.y=Math.PI;const s=new tt({color:4132118,roughness:.48}),o=new tt({color:16007006,emissive:14753096,emissiveIntensity:.78,roughness:.25}),r=new tt({color:16436245,emissive:13273604,emissiveIntensity:.5,roughness:.3}),a=new P(new rt(5.2,3.1,3.4),s);a.position.y=1.55,a.castShadow=!0,n.add(a);const l=new P(new rt(5.4,.35,.9),o);l.position.set(0,2.25,1.85),n.add(l);const c=document.createElement("canvas");c.width=512,c.height=140;const h=c.getContext("2d");h.fillStyle="#7f1d1d",h.fillRect(0,0,512,140),h.strokeStyle="#facc15",h.lineWidth=10,h.strokeRect(8,8,496,124),h.fillStyle="#fde047",h.font="900 42px Montserrat, sans-serif",h.textAlign="center",h.fillText("⚡ PHÁ GIÁ MOBILE ⚡",256,66),h.fillStyle="#ffffff",h.font="800 24px Nunito, sans-serif",h.fillText("XẢ HÀNG RẺ HƠN TIỆM ĐỐI DIỆN!",256,110);const d=new ze(c);d.colorSpace=we;const u=new P(new ve(4.6,1.15),new jt({map:d}));u.position.set(0,2.98,1.72);const m=new P(new rt(4.76,1.28,.18),r);m.position.set(0,2.98,1.62),n.add(m,u);const g=new P(new ki(.32,0),o);g.position.y=4.05,n.add(g),this.spinningIcons.push({mesh:g,baseY:4.05}),this.group.add(n),this.registerHubEntry(n,5.4,4.3,3.8,"rival","⚔️","Tiệm Cỏ Đối Diện","Phản công giành khách!","hub-red",new D(t,4.35,e))}syncHubSubtitles(t={}){const e={wholesale:t.freeBoxes>0?`🎁 Có ${t.freeBoxes} thùng miễn phí!`:"Đập thùng săn máy Zin",staff:t.staffText||"Thuê Sales & Thợ phụ",leaderboard:t.revenueText?`DT bạn: ${t.revenueText}`:"Đua Top Doanh Thu",giftcode:"Nhập mã nhận vốn & quà",auction:"Đấu giá Siêu Phẩm 24K",rival:t.rivalText||"Phản công Phá Giá Mobile!"};Object.entries(e).forEach(([n,s])=>{const o=this.labelsContainer.querySelector(`[data-hub-sub="${n}"]`);o&&(o.textContent=s)})}getHitBoxes(){return this.hubBuildings.map(t=>t.hitBox)}update(t,e,n){const s=(this.roadHalfSpan||13)-.8;this.cars.forEach(r=>{var a;r.mesh.position.x+=r.dir*r.speed*t,r.dir>0&&r.mesh.position.x>s&&(r.mesh.position.x=-s),r.dir<0&&r.mesh.position.x<-s&&(r.mesh.position.x=s),(a=r.mesh.userData)!=null&&a.wheels&&r.mesh.userData.wheels.forEach(l=>{l.rotation.z-=r.speed*t*2.8})});const o=s-1.5;if(this.pedestrians.forEach(r=>{r.mesh.position.x+=r.dir*r.speed*t,r.dir>0&&r.mesh.position.x>o&&(r.mesh.position.x=-o),r.dir<0&&r.mesh.position.x<-o&&(r.mesh.position.x=o),Ve(r.mesh,e,!0)}),this.spinningIcons.forEach((r,a)=>{r.mesh.rotation.y=e*1.6+a,r.mesh.position.y=r.baseY+Math.sin(e*2.8+a)*.09}),n){const r=document.getElementById("customer-queue-panel"),a=document.getElementById("shelf-status-panel"),l=document.getElementById("sub-top-strip"),c=document.body.classList.contains("hub-mode-active"),h=!c&&r?r.getBoundingClientRect():null,d=!c&&a?a.getBoundingClientRect():null,u=!c&&l?l.getBoundingClientRect():null,m=92,g=46,v=c?52:82,p=window.innerHeight-(c?68:92);this.hubBuildings.forEach(f=>{const y=n(f.worldPos);if(!y.visible||y.x<=65||y.x>=window.innerWidth-65||y.y<=v||y.y>=p){f.labelEl.style.display="none";return}let _=y.x,x=y.y;if(d&&d.width>0){const C=x>d.top-4&&x-g<d.bottom+8,T=_+m>d.left-10;if(C&&T){f.labelEl.style.display="none";return}}if(h&&h.width>0){const C=x>h.top-4&&x-g<h.bottom+8,T=_-m<h.right+10;if(C&&T){f.labelEl.style.display="none";return}}if(u&&u.width>0){const C=x>u.top-4&&x-g<u.bottom+10,T=_+m>u.left-6&&_-m<u.right+6;if(C&&T){f.labelEl.style.display="none";return}}f.labelEl.style.transform=`translate(-50%, -100%) translate(${Math.round(_)}px, ${Math.round(x)}px)`,f.labelEl.style.display="inline-flex"})}}}class Hv{constructor(t,e,n,s,o){this.canvas=t,this.labelsContainer=e,this.onCustomerClick=n,this.onShelfClick=s,this.onHubAction=o,this.scene=new Yd,this.scene.background=null,this.backdropEl=document.getElementById("city-backdrop");const r=window.innerWidth||1280,a=window.innerHeight||720;this.camera=new en(32,r/a,.1,200),this.renderer=new J1({canvas:this.canvas,antialias:!0,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,0),this.renderer.setPixelRatio(this.getOptimalPixelRatio(r)),this.renderer.setSize(r,a),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=vd,this.renderer.toneMapping=xd,this.renderer.toneMappingExposure=1.22,Sv(this.renderer,this.scene),this.yaw=Math.PI*.25,this.pitch=.49,this.distance=21.5,this.goalPitch=.49,this.goalDistance=21.5,this.isHubCamera=!1,this.targetCenter=new D(0,1,0),this.isDragging=!1,this.dragStartX=0,this.dragMoved=0,this.roomGroup=new Pt,this.scene.add(this.roomGroup),this.shelfMeshes=[],this.npcActors=new Map,this.walkers=[],this.floatingCoins=[],this.floatingPopups=[],this.bossActor=null,this.salesActor=null,this.techActor=null,this.streamerActor=null,this.appraiserActor=null,this.promoterActor=null,this.accountantActor=null,this.guardActor=null,this.staffFloatingLabels=new Map,this.activeStaffLevels={},this.onStaffClick=null,this.luckyCat=null,this.ringLightRing=null,this.thiefEntry=null,this.onLuckyCatClick=null,this.onThiefCatch=null,this.luckyCatLevel=1,this.holoRing=null,this.signBoardMesh=null,this.vipTurntable=null,this.vipTurntable2=null,this.cyberArchRing=null,this.decorGroup=null,this.activeDecorState={},this.aquariumFish=[],this.roboGreeterMesh=null,this.currentTier=1,this.customShopName="ZELDA MOBILE",this.raycaster=new _v,this.pointer=new pt,this.setupLights(),this.cityHub=new zv(this.scene,this.labelsContainer,l=>{this.onHubAction&&this.onHubAction(l)}),this.bindControls(),this.buildTierRoom(1),this.updateCamera(),window.addEventListener("resize",()=>this.onResize())}setupLights(){this.ambientLight=new bv(16775146,.76),this.scene.add(this.ambientLight),this.hemiLight=new vv(16773332,1777712,.62),this.scene.add(this.hemiLight),this.dirLight=new Gh(16774367,1.52),this.dirLight.position.set(8,17,10),this.dirLight.castShadow=!0,this.dirLight.shadow.mapSize.set(2048,2048),this.dirLight.shadow.camera.near=1,this.dirLight.shadow.camera.far=46;const t=13.5;this.dirLight.shadow.camera.left=-t,this.dirLight.shadow.camera.right=t,this.dirLight.shadow.camera.top=t,this.dirLight.shadow.camera.bottom=-t,this.dirLight.shadow.bias=-5e-4,this.dirLight.shadow.normalBias=.018,this.dirLight.shadow.radius=2.2,this.scene.add(this.dirLight),this.charFillLight=new Gh(16774892,.72),this.charFillLight.position.set(-6,8,9),this.scene.add(this.charFillLight),this.goldSpot=new hr(15976825,2.2,18),this.goldSpot.position.set(-2,3.6,-1),this.scene.add(this.goldSpot),this.wallCabinetLight=new hr(16767374,1.4,12),this.wallCabinetLight.position.set(-.5,2.8,-3.2),this.scene.add(this.wallCabinetLight),this.holoLight=new hr(3718648,1.15,6),this.holoLight.position.set(-.7,1.5,-.6),this.scene.add(this.holoLight),this.timeMode="sunset"}setTimeOfDay(t="sunset"){this.timeMode=t,document.body.dataset.time=t,!(!this.ambientLight||!this.dirLight)&&(t==="night"?(this.ambientLight.color.setHex(13095678),this.ambientLight.intensity=.48,this.hemiLight.color.setHex(8490232),this.hemiLight.intensity=.5,this.dirLight.color.setHex(9684477),this.dirLight.intensity=.74,this.charFillLight.intensity=.58,this.wallCabinetLight.intensity=2.15,this.holoLight.intensity=1.85):t==="day"?(this.ambientLight.color.setHex(16777215),this.ambientLight.intensity=.88,this.hemiLight.color.setHex(14742270),this.hemiLight.intensity=.7,this.dirLight.color.setHex(16776171),this.dirLight.intensity=1.58,this.charFillLight.intensity=.8,this.wallCabinetLight.intensity=1.35,this.holoLight.intensity=1.15):(this.ambientLight.color.setHex(16775146),this.ambientLight.intensity=.76,this.hemiLight.color.setHex(16773332),this.hemiLight.intensity=.62,this.dirLight.color.setHex(16774367),this.dirLight.intensity=1.42,this.charFillLight.intensity=.72,this.wallCabinetLight.intensity=1.45,this.holoLight.intensity=1.15))}bindControls(){this.canvas.addEventListener("pointerdown",t=>{this.isDragging=!0,this.dragStartX=t.clientX,this.dragMoved=0}),window.addEventListener("pointermove",t=>{if(!this.isDragging)return;const e=t.clientX-this.dragStartX;this.dragStartX=t.clientX,this.dragMoved+=Math.abs(e),this.yaw=Fs.clamp(this.yaw-e*.005,.3,1.26),this.updateCamera()}),window.addEventListener("pointerup",t=>{this.isDragging&&this.dragMoved<6&&t.target===this.canvas&&this.handleCanvasTap(t),this.isDragging=!1}),this.canvas.addEventListener("wheel",t=>{t.preventDefault(),this.goalDistance=Fs.clamp(this.goalDistance+t.deltaY*.014,13.5,46),this.distance=this.goalDistance,this.goalPitch=this.goalDistance>28?.41:.49,this.updateCamera()},{passive:!1})}getBaseDistanceForTier(t=this.currentTier){return{1:19.8,2:21.6,3:23.4,4:25.2,5:27}[t]||21.5}toggleHubView(t){this.isHubCamera=typeof t=="boolean"?t:!this.isHubCamera;const e=this.getBaseDistanceForTier(this.currentTier);return this.goalDistance=this.isHubCamera?36:e,this.goalPitch=this.isHubCamera?.39:.49,this.isHubCamera}handleCanvasTap(t){const e=this.canvas.getBoundingClientRect();if(this.pointer.x=(t.clientX-e.left)/e.width*2-1,this.pointer.y=-((t.clientY-e.top)/e.height)*2+1,this.raycaster.setFromCamera(this.pointer,this.camera),this.thiefEntry&&this.thiefEntry.hitBox&&this.raycaster.intersectObject(this.thiefEntry.hitBox,!1).length>0&&this.thiefEntry.onCaught){this.thiefEntry.onCaught();return}if(this.luckyCat&&this.luckyCat.userData.hitBox&&this.raycaster.intersectObject(this.luckyCat.userData.hitBox,!1).length>0&&this.onLuckyCatClick){this.onLuckyCatClick();return}const n=this.shelfMeshes.map(o=>o.hitBox),s=this.raycaster.intersectObjects(n,!1);if(s.length>0){const o=s[0].object.userData.shelfIndex;if(typeof o=="number"&&this.onShelfClick){this.onShelfClick(o);return}}if(this.cityHub){const o=this.raycaster.intersectObjects(this.cityHub.getHitBoxes(),!1);if(o.length>0){const r=o[0].object.userData.hubAction;r&&this.onHubAction&&this.onHubAction(r)}}}updateCamera(){const t=this.targetCenter.x+Math.sin(this.yaw)*Math.cos(this.pitch)*this.distance,e=this.targetCenter.y+Math.sin(this.pitch)*this.distance,n=this.targetCenter.z+Math.cos(this.yaw)*Math.cos(this.pitch)*this.distance;if(this.camera.position.set(t,e,n),this.camera.lookAt(this.targetCenter),this.backdropEl){const s=(this.yaw-Math.PI*.25)*-75,o=(this.pitch-.49)*55,r=Fs.clamp(1.06-(this.distance-20)*.003,1,1.1);this.backdropEl.style.transform=`translate3d(${s.toFixed(1)}px, ${o.toFixed(1)}px, 0) scale(${r.toFixed(3)})`}}getOptimalPixelRatio(t=window.innerWidth||1280){const e=window.devicePixelRatio||1,n=2680/Math.max(800,t);return Math.max(1,Math.min(e,2,n))}onResize(){const t=window.innerWidth||1280,e=window.innerHeight||720;this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(this.getOptimalPixelRatio(t)),this.renderer.setSize(t,e)}setCustomShopName(t){const e=String(t||"").trim()||"ZELDA MOBILE";if(this.customShopName=e,this.signBoardMesh){const n=this.signBoardMesh.material.map;this.signBoardMesh.material.map=this.createSignTexture(e,this.currentTier),this.signBoardMesh.material.needsUpdate=!0,n&&n.dispose()}this.cityHub&&this.cityHub.billboardLevel>0&&this.cityHub.setBillboard(this.cityHub.billboardLevel,e)}setStreetBillboard(t=0){this.cityHub&&this.cityHub.setBillboard(t,this.customShopName)}getTierVisualConfig(t=1){const e={1:{size:8.4,wallColor:2831428,baseColor:1712172,pillarColor:2238776,slatColor:3884892,trimColor:9741240,trimEmissive:6583435,ledColor:14870768,spotColor:14870768,floorRoughness:.55},2:{size:9.5,wallColor:1388878,baseColor:859955,pillarColor:1058624,slatColor:9132587,trimColor:3718648,trimEmissive:165063,ledColor:8246268,spotColor:12248829,floorRoughness:.36},3:{size:10.6,wallColor:6034214,baseColor:2754835,pillarColor:3869721,slatColor:8917815,trimColor:16478597,trimEmissive:14753096,ledColor:16698835,spotColor:16766688,floorRoughness:.22},4:{size:11.7,wallColor:1843504,baseColor:1185054,pillarColor:1448227,slatColor:6044964,trimColor:14991219,trimEmissive:13938794,ledColor:16770467,spotColor:15976825,floorRoughness:.16},5:{size:12.8,wallColor:1642038,baseColor:722458,pillarColor:1181993,slatColor:3718648,trimColor:12616956,trimEmissive:9647082,ledColor:3718648,spotColor:15235577,floorRoughness:.14}};return e[t]||e[1]}createFloorTexture(t){var a,l,c;const e=document.createElement("canvas");e.width=512,e.height=512;const n=e.getContext("2d");if(t===1){const h=n.createLinearGradient(0,0,512,512);h.addColorStop(0,"#cfcabe"),h.addColorStop(1,"#bdb7aa"),n.fillStyle=h,n.fillRect(0,0,512,512),n.fillStyle="rgba(90, 95, 105, 0.08)";for(let d=0;d<90;d++)n.fillRect(d*73%500,d*137%500,8,6);n.strokeStyle="rgba(71, 85, 105, 0.52)",n.lineWidth=6,n.strokeRect(3,3,506,506),n.beginPath(),n.moveTo(256,0),n.lineTo(256,512),n.moveTo(0,256),n.lineTo(512,256),n.stroke()}else if(t===2){n.fillStyle="#c89662",n.fillRect(0,0,512,512);const h=4,d=512/h,u=["#cf9f6c","#c18c57","#d4a675","#b9834e"];for(let m=0;m<h;m++){n.fillStyle=u[m%u.length],n.fillRect(0,m*d,512,d-3),n.strokeStyle="rgba(92, 52, 20, 0.45)",n.lineWidth=3,n.strokeRect(0,m*d,512,d),n.strokeStyle="rgba(110, 65, 28, 0.20)",n.lineWidth=2;for(let v=0;v<4;v++)n.beginPath(),n.moveTo(0,m*d+22+v*26),n.bezierCurveTo(170,m*d+10+v*26,340,m*d+36+v*26,512,m*d+20+v*26),n.stroke();const g=m%2===0?240:390;n.strokeStyle="rgba(80, 44, 16, 0.5)",n.beginPath(),n.moveTo(g,m*d),n.lineTo(g,(m+1)*d),n.stroke()}}else if(t===3){const h=n.createLinearGradient(0,0,512,512);h.addColorStop(0,"#f8fafc"),h.addColorStop(.5,"#ffffff"),h.addColorStop(1,"#eef2f6"),n.fillStyle=h,n.fillRect(0,0,512,512),n.strokeStyle="rgba(148, 163, 184, 0.32)",n.lineWidth=4,n.strokeRect(2,2,508,508),n.strokeStyle="rgba(244, 63, 94, 0.34)",n.lineWidth=3,n.strokeRect(20,20,472,472),n.fillStyle="rgba(244, 63, 94, 0.25)",n.beginPath(),n.moveTo(256,226),n.lineTo(286,256),n.lineTo(256,286),n.lineTo(226,256),n.closePath(),n.fill()}else if(t===4){const h=n.createLinearGradient(0,0,512,512);h.addColorStop(0,"#f5efe2"),h.addColorStop(.5,"#fbf7ef"),h.addColorStop(1,"#ece3d2"),n.fillStyle=h,n.fillRect(0,0,512,512),n.strokeStyle="rgba(198, 163, 96, 0.28)",n.lineWidth=3;for(let d=0;d<5;d++)n.beginPath(),n.moveTo(0,70+d*95),n.bezierCurveTo(160,30+d*95,340,130+d*85,512,60+d*95),n.stroke();n.strokeStyle="rgba(170, 150, 115, 0.45)",n.lineWidth=4,n.strokeRect(2,2,508,508),n.strokeStyle="rgba(212, 176, 106, 0.55)",n.lineWidth=3,n.strokeRect(18,18,476,476)}else{const h=n.createLinearGradient(0,0,512,512);h.addColorStop(0,"#0d0b1a"),h.addColorStop(.5,"#16112b"),h.addColorStop(1,"#0b0917"),n.fillStyle=h,n.fillRect(0,0,512,512),n.fillStyle="rgba(232, 121, 249, 0.35)";for(let d=0;d<45;d++)n.fillRect(d*97%496+8,d*151%496+8,3,3);n.strokeStyle="rgba(192, 132, 252, 0.50)",n.lineWidth=4,n.strokeRect(4,4,504,504),n.strokeStyle="rgba(56, 189, 248, 0.38)",n.lineWidth=2,n.strokeRect(24,24,464,464),n.beginPath(),n.moveTo(24,256),n.lineTo(120,256),n.moveTo(392,256),n.lineTo(488,256),n.stroke()}const s=new ze(e);s.wrapS=Qn,s.wrapT=Qn;const r={1:4,2:4,3:5,4:6,5:6}[t]||4;return s.repeat.set(r,r),s.anisotropy=Math.min(8,((c=(l=(a=this.renderer)==null?void 0:a.capabilities)==null?void 0:l.getMaxAnisotropy)==null?void 0:c.call(l))||4),s.colorSpace=we,s}createSignTexture(t,e){const n=document.createElement("canvas");n.width=1024,n.height=280;const s=n.getContext("2d"),o={1:{bg0:"#161e2b",bg1:"#232f42",border:"#94a3b8",border2:"rgba(226,232,240,0.3)",glow:"#cbd5e1",t0:"#ffffff",t1:"#cbd5e1",subCol:"#94a3b8",sub:"QUẦY THU CŨ ĐỔI MỚI • SỬA CHỮA LẤY LIỀN"},2:{bg0:"#0b2038",bg1:"#14385c",border:"#38bdf8",border2:"rgba(125,211,252,0.38)",glow:"#38bdf8",t0:"#f0f9ff",t1:"#7dd3fc",subCol:"#bae6fd",sub:"✦ CỬA HÀNG SMARTPHONE • THU CŨ TRỢ GIÁ CAO ✦"},3:{bg0:"#2d0814",bg1:"#541023",border:"#fb7185",border2:"rgba(253,164,175,0.42)",glow:"#fb7185",t0:"#fff1f2",t1:"#fda4af",subCol:"#fecdd3",sub:"⚡ SIÊU THỊ DI ĐỘNG CHÍNH HÃNG • BẢO HÀNH UY TÍN ⚡"},4:{bg0:"#0c0e14",bg1:"#171b26",border:"#d4b06a",border2:"rgba(245,212,135,0.42)",glow:"#f5c76b",t0:"#fff7dc",t1:"#eab308",subCol:"#e2d2b5",sub:"★ FLAGSHIP SHOWROOM • HỆ SINH THÁI ZELDA PHONE ★"},5:{bg0:"#0c051c",bg1:"#220e4a",border:"#e879f9",border2:"#38bdf8",glow:"#e879f9",t0:"#ffffff",t1:"#e879f9",subCol:"#7dd3fc",sub:"🌌 CYBER TECH EMPORIUM • ĐẾ CHẾ SIÊU PHẨM TOÀN CẦU 🌌"}},r=o[e]||o[1],a=s.createLinearGradient(0,0,1024,280);a.addColorStop(0,r.bg0),a.addColorStop(.5,r.bg1),a.addColorStop(1,r.bg0),s.fillStyle=a,s.fillRect(0,0,1024,280),s.strokeStyle=r.border,s.lineWidth=10,s.strokeRect(14,14,996,252),s.strokeStyle=r.border2,s.lineWidth=3,s.strokeRect(28,28,968,224);const l=String(t||"ZELDA MOBILE").toUpperCase();let c=96;for(s.font=`900 ${c}px Montserrat, sans-serif`;s.measureText(l).width>880&&c>46;)c-=4,s.font=`900 ${c}px Montserrat, sans-serif`;s.shadowColor=r.glow,s.shadowBlur=e>=4?34:22;const h=s.createLinearGradient(0,60,0,185);h.addColorStop(0,r.t0),h.addColorStop(1,r.t1),s.fillStyle=h,s.textAlign="center",s.textBaseline="middle",s.fillText(l,512,122),s.shadowBlur=0,s.fillStyle=r.subCol,s.font="800 27px Nunito, sans-serif",s.fillText(r.sub,512,214);const d=new ze(n);return d.colorSpace=we,d.needsUpdate=!0,d}createPosterTexture(t="NEW TITAN PRO",e="#f5c76b"){const n=document.createElement("canvas");n.width=256,n.height=384;const s=n.getContext("2d"),o=s.createLinearGradient(0,0,256,384);o.addColorStop(0,"#141826"),o.addColorStop(1,"#090b10"),s.fillStyle=o,s.fillRect(0,0,256,384),s.strokeStyle=e,s.lineWidth=8,s.strokeRect(10,10,236,364),s.fillStyle="#1f2638",s.strokeStyle=e,s.lineWidth=5,s.beginPath(),s.roundRect(68,92,120,215,20),s.fill(),s.stroke(),s.fillStyle=e,s.beginPath(),s.arc(96,122,11,0,Math.PI*2),s.arc(96,150,11,0,Math.PI*2),s.arc(122,136,11,0,Math.PI*2),s.fill(),s.fillStyle="#fff5d6",s.font="900 22px Montserrat, sans-serif",s.textAlign="center",s.fillText(t,128,56),s.fillStyle="#94a3b8",s.font="700 16px Nunito, sans-serif",s.fillText("THU CŨ TRỢ GIÁ CAO",128,344);const r=new ze(n);return r.colorSpace=we,r}createOscilloscopeTexture(){const t=document.createElement("canvas");t.width=256,t.height=160;const e=t.getContext("2d");e.fillStyle="#07151f",e.fillRect(0,0,256,160),e.strokeStyle="rgba(16, 185, 129, 0.22)",e.lineWidth=1;for(let s=0;s<256;s+=24)e.beginPath(),e.moveTo(s,0),e.lineTo(s,160),e.stroke();for(let s=0;s<160;s+=24)e.beginPath(),e.moveTo(0,s),e.lineTo(256,s),e.stroke();e.strokeStyle="#34d399",e.lineWidth=4,e.beginPath();for(let s=0;s<256;s+=4){const o=82+Math.sin(s*.09)*32+Math.cos(s*.23)*12;s===0?e.moveTo(s,o):e.lineTo(s,o)}e.stroke(),e.fillStyle="#6ee7b7",e.font="900 16px Montserrat, sans-serif",e.fillText("MAINBOARD DIAGNOSTIC OK",14,24);const n=new ze(t);return n.colorSpace=we,n}buildTierRoom(t=1){for(this.currentTier=t;this.roomGroup.children.length>0;)this.roomGroup.remove(this.roomGroup.children[0]);this.shelfMeshes&&this.shelfMeshes.forEach(N=>{var O;return(O=N.labelEl)==null?void 0:O.remove()}),this.shelfMeshes=[];for(const[,N]of this.staffFloatingLabels.entries())N==null||N.remove();this.staffFloatingLabels.clear(),this.salesActor=null,this.techActor=null,this.streamerActor=null,this.appraiserActor=null,this.promoterActor=null,this.accountantActor=null,this.guardActor=null,this.vipTurntable=null,this.vipTurntable2=null,this.cyberArchRing=null,this.decorGroup=null,this.aquariumFish=[],this.roboGreeterMesh=null;for(const[,N]of this.npcActors.entries())N.labelEl&&N.labelEl.remove();this.npcActors.clear();const e=this.getTierVisualConfig(t),n=e.size,s=n/2;this.roomHalf=s,this.distance=this.getBaseDistanceForTier(t),this.goalDistance=this.isHubCamera?36:this.distance,this.updateCamera(),this.cityHub&&this.cityHub.rebuildAroundRoom(s),this.goldSpot&&this.goldSpot.color.setHex(e.spotColor);const o=new re({color:e.trimColor,emissive:e.trimEmissive,emissiveIntensity:t>=4?.42:.28,metalness:.88,roughness:.16,clearcoat:.75,clearcoatRoughness:.14}),r=new jt({color:e.ledColor}),a=new tt({color:e.baseColor,roughness:.55,metalness:.15}),l=new P(Vt(n+.48,.42,n+.48,.08,3),a);l.position.y=-.22,l.receiveShadow=!0,this.roomGroup.add(l);const c=Rn(n+1.8,n+1.8,.48,-.215);this.roomGroup.add(c);const h=new P(Vt(n+.52,.055,n+.52,.025,2),o);h.position.y=-.02,this.roomGroup.add(h);const d=this.createFloorTexture(t),u=new re({map:d,bumpMap:d,bumpScale:t===2?.014:t===1?.018:.006,roughness:e.floorRoughness,metalness:t===5?.28:.08,clearcoat:t>=4?.88:t===3?.72:t===2?.42:.16,clearcoatRoughness:t>=3?.12:.24,reflectivity:.85}),m=new P(new ve(n,n),u);m.rotation.x=-Math.PI/2,m.receiveShadow=!0,this.roomGroup.add(m),this.sparkleField=Cv(s,t>=4?54:36,e.ledColor),this.roomGroup.add(this.sparkleField);const g=t>=4?3.8:3.65,v=new tt({color:e.wallColor,roughness:.56}),p=new P(new rt(n+.3,g,.32),v);p.position.set(0,g/2-.1,-s-.14),p.receiveShadow=!0,this.roomGroup.add(p);const f=new P(new rt(.32,g,n+.3),v);f.position.set(-s-.14,g/2-.1,0),f.receiveShadow=!0,this.roomGroup.add(f);const y=new P(new rt(n+.34,.09,.36),o);y.position.set(0,g-.1,-s-.14);const _=new P(new rt(.36,.09,n+.34),o);_.position.set(-s-.14,g-.1,0),this.roomGroup.add(y,_),[[-s-.1,-s-.1],[s+.05,-s-.1],[-s-.1,s+.05]].forEach(([N,O])=>{const q=new P(new rt(.38,g+.12,.38),new tt({color:e.pillarColor,roughness:.4}));q.position.set(N,g/2-.06,O);const W=new P(new rt(.42,.16,.42),o);W.position.set(N,g,O);const et=new P(new rt(.08,g-.2,.4),o);et.position.set(N,g/2-.06,O),this.roomGroup.add(q,W,et)});const x=new P(new rt(n,.05,.06),r);x.position.set(0,.03,-s+.03);const C=new P(new rt(.06,.05,n),r);C.position.set(-s+.03,.03,0),this.roomGroup.add(x,C),this.buildStudioTrackLighting(s,g,e.ledColor,o);const T=t>=5?5.5:t===4?4.9:t===3?4.4:3.85,A=-.45,E=new P(new rt(.28,3.1,T+.5),new tt({color:e.baseColor,roughness:.42}));E.position.set(-s+.14,1.55,A),this.roomGroup.add(E);const b=new tt({color:e.slatColor,emissive:t===5?165063:0,emissiveIntensity:t===5?.5:0,roughness:.45});for(let N=-4;N<=4;N++){const O=A-T/2-.52-Math.abs(N)*.16;if(O>-s+.35){const W=new P(new rt(.1,3.1,.07),N%2===0?b:o);W.position.set(-s+.08,1.55,O),this.roomGroup.add(W)}const q=A+T/2+.52+Math.abs(N)*.16;if(q<s-.7){const W=new P(new rt(.1,3.1,.07),N%2===0?b:o);W.position.set(-s+.08,1.55,q),this.roomGroup.add(W)}}[-1,1].forEach(N=>{const O=new P(new rt(.14,2.95,.08),o);O.position.set(-s+.24,1.55,A+N*(T/2+.24)),this.roomGroup.add(O)}),this.signBoardMesh=new P(new ve(T,1.32),new jt({map:this.createSignTexture(this.customShopName,t)})),this.signBoardMesh.rotation.y=Math.PI/2,this.signBoardMesh.position.set(-s+.3,2.08,A),this.roomGroup.add(this.signBoardMesh),this.buildBackWallDisplayCabinet(-1.25,-s+.18,o,r);const w=t===5?"#e879f9":t===3?"#fb7185":t===2?"#38bdf8":"#f5c76b";if(this.buildWallPoster(-s+.06,1.95,s-1.15,Math.PI/2,"Z TITAN ULTRA",w),t>=2&&this.buildWallPoster(-3.3,1.95,-s+.06,0,"FOLD ROYAL 5G","#38bdf8"),this.buildEntrancePortal(s,t,o),this.buildLuxuryPlant(-s+.65,-s+.65,o),t>=2&&this.buildLuxuryPlant(-s+.65,s-.65,o),t>=2&&this.buildVipSofa(-s+.72,1.95,o),t===3){const N=new P(new Tt(.45,.52,.42,24),new tt({color:3869721,roughness:.3}));N.position.set(.78,.21,.45);const O=new P(new Te(.47,.025,10,28),o);O.rotation.x=Math.PI/2,O.position.set(.78,.42,.45),this.roomGroup.add(N,O)}t>=4&&this.buildCenterVipTurntable(.78,.45,o,!1),t===5&&(this.buildCenterVipTurntable(1.85,-1.65,o,!0),this.buildCyberHologramArch(o)),this.buildReceptionCounter(-1.15,-.55,o),this.buildLivestreamRig(-1.75,.95,o),this.buildRepairCorner(s-1.75,-s+1.15,t),this.buildAccessoryWall(s-.85,-s+.12);const R=this.getShelfPositions(t);R.forEach((N,O)=>{this.buildGlassShelf(N.x,N.z,O,o)}),this.bossActor=an({role:"boss"}),this.bossActor.position.set(-1.88,0,-.55),this.bossActor.rotation.y=Math.PI*.42,this.roomGroup.add(this.bossActor),this.walkers=[],[{shirtColor:"#a855f7",hairColor:"#3b231a",offset:0},{shirtColor:"#10b981",hairColor:"#221a17",offset:1},{shirtColor:"#38bdf8",hairColor:"#432818",offset:2}].forEach((N,O)=>{if(t===1&&O>0||t<=3&&O>1)return;const q=an({role:"shopper",shirtColor:N.shirtColor,hairColor:N.hairColor}),W=R[O%R.length],et={x:W.x-.35,z:W.z+.96};this.pushOutOfObstacles(et,this.getObstacleBoxes(),!0),q.position.set(et.x,0,et.z),this.roomGroup.add(q),this.walkers.push({mesh:q,idxOffset:N.offset})}),this.syncStaffTeam(this.activeStaffLevels,this.hasGuardLevel||(this.hasGuardStaff?1:0)),this.setLuckyCatLevel(this.luckyCatLevel||1),this.syncInteriorDecor(this.activeDecorState)}buildStudioTrackLighting(t,e,n,s){const o=new tt({color:987933,metalness:.78,roughness:.25}),r=new jt({color:n}),a=e-.18,l=new P(new rt(t*2-.5,.05,.06),o);l.position.set(0,a,-t+.58);const c=new P(new rt(.06,.05,t*2-.5),o);c.position.set(-t+.58,a,0),this.roomGroup.add(l,c);const h=(d,u,m,g)=>{const v=new Pt;v.position.set(d,a-.06,u);const p=new P(new Tt(.065,.085,.18,12),o),f=new P(new Te(.082,.012,6,16),s);f.rotation.x=Math.PI/2,f.position.y=-.09;const y=new P(new vc(.072,12),r);y.rotation.x=Math.PI/2,y.position.y=-.091;const _=io(n,.08,.78,2.35,.095);_.position.y=-1.25,v.add(p,f,y,_),v.rotation.set(m,0,g),this.roomGroup.add(v)};[-1.35,.55,t-1.75].forEach(d=>h(d,-t+.58,-.18,0)),[-1.45,.65].forEach(d=>h(-t+.58,d,0,.2))}buildCyberHologramArch(t){const e=new Pt;e.position.set(.2,2.95,.2);const n=new jt({color:3718648,transparent:!0,opacity:.75}),s=new P(new Te(1.55,.035,10,40),t);s.rotation.x=Math.PI/2;const o=new P(new Te(1.18,.025,10,36),n);o.rotation.x=Math.PI/2;const r=new P(new ki(.18,0),n);e.add(s,o,r),this.cyberArchRing=e,this.roomGroup.add(e)}syncInteriorDecor(t={}){this.activeDecorState={...t||{}},this.decorGroup&&this.roomGroup.remove(this.decorGroup),this.decorGroup=new Pt,this.roomGroup.add(this.decorGroup),this.aquariumFish=[],this.roboGreeterMesh=null;const e=this.roomHalf||4.2;if(this.activeDecorState.aircon){const n=new Pt;n.position.set(-e+.44,0,-e+1.52);const s=new tt({color:15857145,roughness:.24,metalness:.15}),o=new tt({color:988970,roughness:.4}),r=new jt({color:3718648}),a=new P(new rt(.46,1.92,.52),s);a.position.y=.96,a.castShadow=!0;const l=new P(new rt(.05,.72,.36),o);l.position.set(.22,1.38,0);const c=new P(new Tt(.07,.07,.05,16),r);c.rotation.z=Math.PI/2,c.position.set(.22,.88,0);const h=new P(new rt(.04,.68,.04),r);h.position.set(.24,1.38,.14),n.add(a,l,c,h),this.decorGroup.add(n)}if(this.activeDecorState.coffee_bar){const n=new Pt;n.position.set(-e+.62,0,Math.min(3.15,e-1.35));const s=new tt({color:4861467,roughness:.48}),o=new tt({color:16317180,roughness:.2}),r=new tt({color:14427686,metalness:.55,roughness:.25}),a=new tt({color:14870768,metalness:.8,roughness:.18}),l=new P(new rt(.62,.78,1.05),s);l.position.y=.39,l.castShadow=!0;const c=new P(new rt(.68,.06,1.12),o);c.position.y=.81;const h=new P(new rt(.34,.38,.42),r);h.position.set(-.04,1.03,-.18);const d=new P(new rt(.14,.12,.24),a);d.position.set(.12,1.02,-.18),n.add(l,c,h,d),[-.22,.26,.4].forEach((u,m)=>{if(m===0)return;const g=new P(new Tt(.055,.042,.11,12),new tt({color:m===1?16436245:16777215}));g.position.set(.08,.89,u),n.add(g)}),this.decorGroup.add(n)}if(this.activeDecorState.tv_wall){const n=new Pt;n.position.set(.95,2.05,-e+.08);const s=new P(new rt(2.35,1.32,.08),new tt({color:988970,metalness:.6,roughness:.25})),o=document.createElement("canvas");o.width=512,o.height=288;const r=o.getContext("2d"),a=r.createLinearGradient(0,0,512,288);a.addColorStop(0,"#0f172a"),a.addColorStop(.5,"#3b0764"),a.addColorStop(1,"#1e1b4b"),r.fillStyle=a,r.fillRect(0,0,512,288),r.strokeStyle="#38bdf8",r.lineWidth=8,r.strokeRect(10,10,492,268),r.fillStyle="#facc15",r.font="900 34px Montserrat, sans-serif",r.textAlign="center",r.fillText("⚡ SIÊU PHẨM 5G ZIN 100% ⚡",256,98),r.fillStyle="#ffffff",r.font="900 44px Montserrat, sans-serif",r.fillText(this.customShopName.toUpperCase(),256,165),r.fillStyle="#7dd3fc",r.font="800 24px Nunito, sans-serif",r.fillText("BẢO HÀNH VÀNG 1 ĐỔI 1 • GIÁ TỐT NHẤT PHỐ",256,228);const l=new ze(o);l.colorSpace=we;const c=new P(new ve(2.22,1.2),new jt({map:l}));c.position.z=.046,n.add(s,c),this.decorGroup.add(n)}if(this.activeDecorState.aquarium){const n=new Pt,s=-Math.min(3.05,e-1.15);n.position.set(s,0,-e+.46);const o=new P(new rt(1.45,.72,.56),new tt({color:1316900,roughness:.38}));o.position.y=.36,o.castShadow=!0;const r=new P(new rt(1.49,.05,.6),new tt({color:15381256,metalness:.7,roughness:.25}));r.position.y=.73;const a=new P(new rt(1.38,.68,.48),new re({color:440020,emissive:165063,emissiveIntensity:.38,transparent:!0,opacity:.52,roughness:.08}));a.position.y=1.09;const l=new P(new rt(1.46,.1,.58),new tt({color:988970,roughness:.3}));l.position.y=1.47,n.add(o,r,a,l),[{y:1.16,z:.06,color:16096779,phase:0},{y:.98,z:-.08,color:16007006,phase:2.2}].forEach(c=>{const h=new Pt,d=new tt({color:c.color,emissive:c.color,emissiveIntensity:.45,roughness:.25}),u=new P(new pe(.085,12,10),d);u.scale.set(1.85,.75,.55);const m=new P(new Ui(.07,.12,6),d);m.rotation.z=Math.PI/2,m.position.x=-.17,h.add(u,m),h.position.set(0,c.y,c.z),n.add(h),this.aquariumFish.push({mesh:h,phase:c.phase,baseY:c.y})}),this.decorGroup.add(n)}if(this.activeDecorState.robo_greeter){const n=new Pt,s=new tt({color:16317180,roughness:.2,metalness:.25}),o=new tt({color:15381256,metalness:.75,roughness:.2}),r=new tt({color:988970,roughness:.15}),a=new jt({color:3718648}),l=new P(new Tt(.24,.28,.12,18),r);l.position.y=.06;const c=new P(new Te(.26,.024,8,22),a);c.rotation.x=Math.PI/2,c.position.y=.08;const h=new P(new Tt(.19,.23,.52,18),s);h.position.y=.4,h.castShadow=!0;const d=new P(new Te(.21,.022,8,20),o);d.rotation.x=Math.PI/2,d.position.y=.42;const u=new P(new pe(.22,18,14),s);u.position.y=.84,u.scale.set(1.08,.92,1);const m=new P(new rt(.28,.12,.14),r);m.position.set(0,.85,.14);const g=new P(new pe(.032,8,8),a);g.position.set(-.065,.85,.215);const v=new P(new pe(.032,8,8),a);v.position.set(.065,.85,.215);const p=new P(new Tt(.015,.015,.16,8),o);p.position.set(0,1.08,0);const f=new P(new pe(.038,10,10),a);f.position.set(0,1.17,0),n.add(l,c,h,d,u,m,g,v,p,f),n.position.set(.4,0,1.45),this.roboGreeterMesh=n,this.decorGroup.add(n)}if(this.activeDecorState.red_carpet){const n=new Pt,s=e-1.35,o=e-.85,r=new P(new ve(1.36,3.25),new tt({color:15381256,metalness:.65,roughness:.28}));r.rotation.x=-Math.PI/2,r.rotation.z=-.58,r.position.set(s-.95,.018,o-.95);const a=new P(new ve(1.16,3.12),new tt({color:10033947,roughness:.78}));a.rotation.x=-Math.PI/2,a.rotation.z=-.58,a.position.set(s-.95,.022,o-.95),n.add(r,a);const l=new tt({color:16436245,metalness:.82,roughness:.18});[[s-.15,o-.95],[s-1.05,o-.15],[s-1.15,o-1.85],[s-1.95,o-1.05]].forEach(([c,h])=>{const d=new P(new Tt(.11,.13,.05,14),l);d.position.set(c,.025,h);const u=new P(new Tt(.03,.03,.66,10),l);u.position.set(c,.35,h);const m=new P(new pe(.06,12,10),l);m.position.set(c,.7,h),n.add(d,u,m)}),this.decorGroup.add(n)}}buildLivestreamRig(t,e,n){const s=new Pt;s.position.set(t,0,e);const o=new tt({color:1976635,metalness:.6,roughness:.3}),r=new P(new Tt(.24,.28,.05,14),o);r.position.y=.025;const a=new P(new Tt(.03,.04,1.55,10),o);a.position.y=.78,s.add(r,a);const l=new jt({color:16361684}),c=new P(new Te(.24,.032,10,24),l);c.position.y=1.62,c.rotation.y=Math.PI*.35,this.ringLightRing=c,s.add(c);const h=new P(new rt(.11,.2,.03),n);h.position.y=1.62,h.rotation.y=Math.PI*.35,s.add(h),this.roomGroup.add(s)}setLuckyCatLevel(t=1){this.luckyCatLevel=t,this.luckyCat&&(this.roomGroup.remove(this.luckyCat),this.luckyCat=null),this.luckyCat=kv(t),this.luckyCat.position.set(-.98,.87,.78),this.luckyCat.rotation.y=Math.PI*.36,this.roomGroup.add(this.luckyCat)}setGuardStaffVisible(t){this.hasGuardStaff=t}spawnThief3D(t,e=1.35,n,s){this.clearThief3D();const o=this.shelfMeshes[t];if(!o)return;const r=an({role:"thief"}),a=new P(new Tt(.62,.62,2,10),new jt({visible:!1}));a.position.y=1,r.add(a),r.position.set(this.roomHalf+.8,0,this.roomHalf+.8),this.roomGroup.add(r);const l=document.createElement("button");l.className="floating-thief-alert",l.innerHTML="🚨 BẤM BẮT TRỘM NGAY!";const c=d=>{d.stopPropagation(),d.preventDefault(),n&&n()};l.addEventListener("pointerdown",c),l.addEventListener("click",c),this.labelsContainer.appendChild(l);const h={x:o.pos.x,z:o.pos.z+(o.pos.z<-2.2,.92)};this.pushOutOfObstacles(h,this.getObstacleBoxes(),!0),this.thiefEntry={mesh:r,hitBox:a,labelEl:l,targetPos:new D(h.x,0,h.z),speed:e,onCaught:n,onStealSuccess:s}}clearThief3D(){var t;this.thiefEntry&&(this.roomGroup.remove(this.thiefEntry.mesh),(t=this.thiefEntry.labelEl)==null||t.remove(),this.thiefEntry=null)}buildBackWallDisplayCabinet(t,e,n,s){const o=new Pt;o.position.set(t,0,e);const r=new P(new rt(2.38,2.78,.32),new tt({color:1185055,roughness:.42}));r.position.y=1.42,r.castShadow=!0,o.add(r);const a=new P(new ve(2.16,2.52),new tt({color:4141857,emissive:13938794,emissiveIntensity:.32,roughness:.5}));a.position.set(0,1.44,.165),o.add(a);const l=new P(new rt(2.42,.08,.38),n);l.position.y=2.82,o.add(l);const c=[16107371,3718648,16007006,4906624,10980346,16317180];[.95,1.58,2.22].forEach((h,d)=>{const u=new P(new rt(2.18,.05,.26),new tt({color:2830658}));u.position.set(0,h,.16),o.add(u);const m=new P(new rt(2.1,.03,.05),s);m.position.set(0,h+.5,.22),o.add(m);for(let g=0;g<5;g++){const v=c[(d*5+g)%c.length],p=new P(new rt(.24,.34,.12),new tt({color:v,emissive:v,emissiveIntensity:.18,roughness:.28}));p.position.set(-.76+g*.38,h+.2,.22),o.add(p)}}),this.roomGroup.add(o)}buildWallPoster(t,e,n,s,o,r){const a=new Pt;a.position.set(t,e,n),a.rotation.y=s;const l=new P(new rt(.96,1.42,.06),new tt({color:13938794,metalness:.65,roughness:.28})),c=new P(new ve(.88,1.34),new jt({map:this.createPosterTexture(o,r)}));c.position.z=.035,a.add(l,c),this.roomGroup.add(a)}buildEntrancePortal(t,e,n){const s=new Pt,o=t-1.35,r=t-.85,a=new P(new ve(2.15,1.25),n);a.rotation.x=-Math.PI/2,a.position.set(o,.012,r);const l=new P(new ve(1.98,1.08),new tt({color:1184796,roughness:.85}));l.rotation.x=-Math.PI/2,l.position.set(o,.016,r),s.add(a,l),[-1,1].forEach(c=>{const h=new P(new Tt(.06,.07,.52,12),new tt({color:1579812,roughness:.35}));h.position.set(o+c*1.18,.26,r+.52);const d=new P(new Tt(.065,.065,.08,12),n);d.position.set(o+c*1.18,.54,r+.52),s.add(h,d)}),this.roomGroup.add(s)}buildLuxuryPlant(t,e,n){const s=new Pt;s.position.set(t,0,e);const o=new P(new Tt(.28,.21,.48,16),new tt({color:1514020,roughness:.35}));o.position.y=.24,o.castShadow=!0,s.add(o);const r=new P(new Te(.275,.022,8,20),n);r.rotation.x=Math.PI/2,r.position.y=.44,s.add(r);const a=new P(new Tt(.035,.045,.72,8),new tt({color:6044964}));a.position.y=.72,s.add(a);const l=new tt({color:1483594,roughness:.38}),c=new tt({color:2278750,roughness:.35});[[0,1.18,0,.26],[-.18,.96,.12,.2],[.19,1.02,-.1,.21],[.12,.88,.17,.18],[-.14,1.06,-.15,.19]].forEach(([d,u,m,g],v)=>{const p=new P(new pe(g,14,12),v%2===0?l:c);p.scale.set(1.1,.85,1.1),p.position.set(d,u,m),p.castShadow=!0,s.add(p)}),this.roomGroup.add(s)}buildVipSofa(t,e,n){const s=new Pt;s.position.set(t,0,e),s.add(Rn(1.1,1.9,.38));const o=new re({color:1580072,roughness:.32,clearcoat:.35,clearcoatRoughness:.35}),r=new tt({color:13938794,roughness:.42,metalness:.35}),a=new P(Vt(.72,.34,1.56,.09,3),o);a.position.y=.23,a.castShadow=!0;const l=new P(Vt(.2,.72,1.56,.08,3),o);l.position.set(-.27,.5,0),l.castShadow=!0,[-.72,.72].forEach(d=>{const u=new P(Vt(.7,.46,.14,.06,2),o);u.position.set(0,.32,d),s.add(u)});const c=new P(Vt(.14,.26,.28,.05,2),r);c.position.set(-.12,.48,-.45),c.rotation.z=-.22;const h=new P(Vt(.75,.045,1.6,.02,2),n);h.position.y=.05,s.add(a,l,c,h),this.roomGroup.add(s)}buildCenterVipTurntable(t,e,n,s=!1){const o=new Pt;o.position.set(t,0,e),o.add(Rn(1.95,1.95,.45));const r=new P(new Tt(.62,.72,.56,32),new re({color:1316640,roughness:.22,metalness:.35,clearcoat:.8}));r.position.y=.28,r.castShadow=!0,o.add(r);const a=new P(new Te(.65,.03,12,36),n);a.rotation.x=Math.PI/2,a.position.y=.56,o.add(a);const l=io(s?3718648:16638023,.48,.22,1.35,.12);l.position.y=1.24,o.add(l);const c=new Pt;c.position.y=.88;const h=dr({bodyColor:s?"#1e1b4b":"#2a2010",accentColor:s?"#38bdf8":"#fde047",cams:4,isCustom:!0,scale:1.16});h.rotation.x=-.26,c.add(h),o.add(c),s?this.vipTurntable2=c:this.vipTurntable=c,this.roomGroup.add(o)}getShelfPositions(t){return t===1?[{x:-1.65,z:2.05},{x:1.65,z:2.15}]:t===2?[{x:-2.05,z:2.35},{x:.45,z:2.55},{x:2.55,z:1.25}]:t===3?[{x:-2.35,z:2.65},{x:.25,z:2.85},{x:2.65,z:2.15},{x:2.85,z:-.25}]:t===4?[{x:-2.6,z:2.95},{x:.1,z:3.25},{x:2.8,z:2.6},{x:3.3,z:.1},{x:-3.2,z:-3.15},{x:-3.45,z:.2}]:[{x:-3.1,z:3.45},{x:-.45,z:3.65},{x:2.25,z:3.45},{x:3.85,z:1.45},{x:3.85,z:-.95},{x:-3.85,z:.65},{x:-3.85,z:-1.75},{x:-3.35,z:-3.85}]}buildReceptionCounter(t,e,n){const s=new Pt;s.position.set(t,0,e),s.add(Rn(1.72,3.65,.46));const o=new re({color:1448227,roughness:.26,metalness:.25,clearcoat:.68,clearcoatRoughness:.18}),r=new re({color:16052196,roughness:.14,clearcoat:.88,clearcoatRoughness:.1}),a=new tt({color:16107371,emissive:13938794,emissiveIntensity:1.05}),l=new P(Vt(1.14,.78,2.36,.05,3),o);l.position.y=.41,l.castShadow=!0,l.receiveShadow=!0,s.add(l),[-1.18,1.18].forEach(C=>{const T=new P(new Tt(.57,.57,.78,20),o);T.position.set(0,.41,C),T.castShadow=!0;const A=new P(new Tt(.64,.64,.08,20),r);A.position.set(0,.83,C);const E=new P(new Te(.58,.024,8,24),n);E.rotation.x=Math.PI/2,E.position.set(0,.05,C),s.add(T,A,E)});const c=new P(new rt(.45,.92,.52),o);c.position.set(-1.15,.48,0);const h=new P(new rt(.47,.05,.54),n);h.position.set(-1.15,.94,0),s.add(c,h);for(let C=-1.1;C<=1.1;C+=.22){if(Math.abs(C)<.32)continue;const T=new P(new rt(.03,.64,.035),n);T.position.set(.58,.42,C),s.add(T)}const d=new P(new Tt(.2,.2,.04,6),n);d.rotation.z=Math.PI/2,d.position.set(.58,.44,0),s.add(d);const u=new P(new rt(1.28,.08,2.36),r);u.position.y=.83,u.castShadow=!0,s.add(u);const m=new P(new rt(1.3,.025,2.38),n);m.position.y=.8,s.add(m);const g=new P(new rt(1.2,.06,2.38),a);g.position.y=.04,s.add(g);const v=new P(new rt(.58,.04,.84),new tt({color:988970,roughness:.25}));v.position.set(.18,.88,.12),s.add(v);const p=new wr(.16,.23,28),f=new jt({color:3718648,side:cn,transparent:!0,opacity:.88});this.holoRing=new P(p,f),this.holoRing.rotation.x=-Math.PI/2,this.holoRing.position.set(.18,.91,.12),s.add(this.holoRing);const y=io(3718648,.24,.08,.55,.16);y.position.set(.18,1.18,.12),s.add(y);const _=new P(new Tt(.04,.08,.16,12),new tt({color:13358561,metalness:.7,roughness:.2}));_.position.set(-.18,.94,-.92);const x=new P(new rt(.05,.34,.54),new tt({color:14870768,metalness:.5,roughness:.25}));x.position.set(-.18,1.12,-.92),x.rotation.y=.25,s.add(_,x),this.roomGroup.add(s)}buildRepairCorner(t,e,n){const s=new Pt;s.position.set(t,0,e);const o=n>=2?2.65:2.15,r=new P(new rt(o,.86,1.08),new tt({color:1974830,roughness:.55}));r.position.y=.43,r.castShadow=!0,s.add(r);const a=new P(new rt(o+.1,.07,1.14),new tt({color:13358561,roughness:.32}));a.position.y=.89,s.add(a);const l=new P(new rt(.92,.02,.58),new tt({color:165063,roughness:.65}));l.position.set(-.15,.94,.12),s.add(l);const c=new P(new rt(.8,.5,.06),new tt({color:988970}));c.position.set(-.32,1.25,-.38);const h=new P(new ve(.74,.44),new jt({map:this.createOscilloscopeTexture()}));h.position.set(-.32,1.25,-.345),s.add(c,h);const d=new P(new Tt(.11,.13,.05,14),new tt({color:14870768,metalness:.6}));d.position.set(.55,.95,.05);const u=new P(new Tt(.035,.04,.36,10),new tt({color:16317180,metalness:.5}));u.position.set(.55,1.13,-.02),u.rotation.x=.25,s.add(d,u);const m=new P(new rt(.26,.2,.24),new tt({color:16096779,roughness:.4}));m.position.set(-.82,1.02,.05),s.add(m);const g=new P(new rt(o,.96,.08),new tt({color:2765122}));g.position.set(0,1.4,-.5),s.add(g),[15680580,3718648,16436245,2278750].forEach((v,p)=>{const f=new P(new rt(.22,.14,.14),new tt({color:v}));f.position.set(.25+p%2*.28,1.32+Math.floor(p/2)*.22,-.42),s.add(f)}),this.repairPos=new D(t-.15,0,e+.88),this.roomGroup.add(s)}buildAccessoryWall(t,e){const n=new P(new rt(1.6,1.42,.1),new tt({color:15459800}));n.position.set(t-1.95,1.92,e+.18),this.roomGroup.add(n);const s=[16020150,3718648,16498468,3462041,10980346,16478597];for(let o=0;o<2;o++)for(let r=0;r<4;r++){const a=new P(new rt(.22,.38,.06),new tt({color:s[(o*4+r)%s.length]}));a.position.set(t-2.4+r*.31,2.18-o*.52,e+.25),this.roomGroup.add(a)}}buildGlassShelf(t,e,n,s){const o=new Pt;o.position.set(t,0,e),o.add(Rn(2.05,1.42,.44));const r=new P(Vt(1.56,.66,.94,.055,3),new re({color:1382434,roughness:.26,metalness:.28,clearcoat:.72,clearcoatRoughness:.16}));r.position.y=.35,r.castShadow=!0,r.receiveShadow=!0,o.add(r);const a=new P(Vt(1.59,.036,.97,.015,2),s);a.position.y=.52,o.add(a);const l=new P(Vt(1.6,.05,.98,.02,2),new tt({color:16770204,emissive:13938794,emissiveIntensity:1.05}));l.position.y=.035,o.add(l);const c=new P(Vt(1.52,.065,.9,.025,2),new re({color:16381420,roughness:.12,clearcoat:.85}));c.position.y=.71,o.add(c);const h=[["#1e293b","#38bdf8"],["#2e1065","#e879f9"]];[-.48,.48].forEach((f,y)=>{const _=new P(new Tt(.11,.13,.03,18),new tt({color:2238518,metalness:.55,roughness:.28}));_.position.set(f,.75,.02),o.add(_);const[x,C]=h[(n+y)%h.length],T=dr({bodyColor:x,accentColor:C,cams:3,scale:.54});T.position.set(f,.84,.02),T.rotation.set(-.62,f<0?.22:-.22,0),o.add(T)});const d=new P(new wr(.15,.21,28),new jt({color:16436245,side:cn}));d.rotation.x=-Math.PI/2,d.position.set(0,.748,0),o.add(d);const u=new P(new rt(1.54,.37,.92),new re({color:14742270,transparent:!0,opacity:.26,roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.04,reflectivity:.95}));u.position.y=.925,o.add(u),[[-.765,-.455],[.765,-.455],[-.765,.455],[.765,.455]].forEach(([f,y])=>{const _=new P(new rt(.024,.37,.024),s);_.position.set(f,.925,y),o.add(_)});const m=new P(Vt(1.56,.026,.94,.01,2),s);m.position.y=1.11,o.add(m);const g=new P(new rt(1.68,1.25,1.06),new jt({visible:!1}));g.position.y=.62,g.userData={shelfIndex:n},o.add(g);const v=new Pt;v.position.set(0,.83,0),o.add(v);const p=document.createElement("button");p.className="floating-shelf-tag empty",p.innerHTML=`<span class="fst-empty">+ Bàn kính #${n+1}</span>`,p.addEventListener("click",f=>{f.stopPropagation(),this.onShelfClick&&this.onShelfClick(n)}),this.labelsContainer.appendChild(p),this.roomGroup.add(o),this.shelfMeshes.push({group:o,phoneHolder:v,hitBox:g,labelEl:p,pos:new D(t,0,e)})}syncShelves(t=[],e=null){this.shelfMeshes.forEach((n,s)=>{for(;n.phoneHolder.children.length>0;)n.phoneHolder.remove(n.phoneHolder.children[0]);const o=t[s];if(!o){n.labelEl&&(n.labelEl.className="floating-shelf-tag empty",n.labelEl.innerHTML=`<span class="fst-empty">+ Bày kệ #${s+1}</span>`);return}if(n.labelEl){const l=e?e(o):"",c=Math.min(100,Math.round((o.shelfTimer||0)/13*100)),h=o.customSkin?'<span style="color:#fde047;font-weight:900;">✨ĐỘ</span> ':"";n.labelEl.className=`floating-shelf-tag ${o.defects.length>0?"risky":"active"}`,n.labelEl.innerHTML=`
          <span class="fst-name">${h}${o.model.name}</span>
          <span class="fst-price">${l}</span>
          <span class="fst-bar"><i style="width:${c}%"></i></span>
        `}const r=new P(new Tt(.095,.14,.11,20),new re({color:o.customSkinColor?new Ht(o.customSkinColor):13938794,metalness:.88,roughness:.14,clearcoat:.8}));if(r.position.y=.02,n.phoneHolder.add(r),o.customSkin){const l=o.customSkinColor?new Ht(o.customSkinColor):new Ht(16638023),c=new P(new Te(.21,.018,10,28),new jt({color:l}));c.rotation.x=Math.PI/2,c.position.y=.05;const h=xs(l.getHex(),.65,.55);h.position.y=.16,n.phoneHolder.add(c,h)}const a=dr({bodyColor:o.customSkinPrimary||o.model.bodyColor,accentColor:o.customSkinColor||o.model.accent,cams:o.model.cams||3,isCustom:!!o.customSkin,isBroken:o.defects.length>0,scale:.96});a.position.y=.155,a.rotation.x=-.44,n.phoneHolder.add(a),n.phoneHolder.userData.phoneMesh=a})}syncStaffTeam(t={},e=0){this.activeStaffLevels={...t||{}},this.hasGuardLevel=Number(e)||0,this.hasGuardStaff=this.hasGuardLevel>0;const n=(u,m)=>{this[u]&&(this.roomGroup.remove(this[u]),this[u]=null);const g=this.staffFloatingLabels.get(m);g&&(g.remove(),this.staffFloatingLabels.delete(m))},s=(u,m,g,v,p)=>{let f=this.staffFloatingLabels.get(u);f||(f=document.createElement("button"),f.className="floating-staff-pill",f.addEventListener("click",y=>{y.stopPropagation(),this.onStaffClick&&this.onStaffClick(u)}),this.labelsContainer.appendChild(f),this.staffFloatingLabels.set(u,f)),f.style.borderColor=p,f.innerHTML=`<span>${m}</span><b>${g}</b><i>C.${v}</i>`},o=this.roomHalf||4.2,r=Number(this.activeStaffLevels.sales)||0;r>0?(this.salesActor||(this.salesActor=an({role:"sales",shirtColor:"#0d9488"}),this.salesActor.position.set(.8,0,1),this.roomGroup.add(this.salesActor)),s("sales","👩‍💼","Thảo Vy",r,"#14b8a6")):n("salesActor","sales");const a=Number(this.activeStaffLevels.tech)||0;a>0&&this.repairPos?(this.techActor||(this.techActor=an({role:"tech",shirtColor:"#2563eb"}),this.techActor.position.copy(this.repairPos),this.techActor.rotation.y=Math.PI,this.roomGroup.add(this.techActor)),s("tech","🧑‍🔧","Minh Khôi",a,"#3b82f6")):n("techActor","tech");const l=Number(this.activeStaffLevels.streamer)||0;l>0?(this.streamerActor||(this.streamerActor=an({role:"streamer"}),this.streamerActor.position.set(-2.45,0,.72),this.streamerActor.rotation.y=Math.PI*.36,this.roomGroup.add(this.streamerActor)),s("streamer","🎙️","Ngọc Linh",l,"#ec4899")):n("streamerActor","streamer");const c=Number(this.activeStaffLevels.appraiser)||0;c>0?(this.appraiserActor||(this.appraiserActor=an({role:"appraiser"}),this.appraiserActor.position.set(-.38,0,.94),this.appraiserActor.rotation.y=Math.PI*.68,this.roomGroup.add(this.appraiserActor)),s("appraiser","🧐","Chú Ba",c,"#f59e0b")):n("appraiserActor","appraiser");const h=Number(this.activeStaffLevels.promoter)||0;h>0?(this.promoterActor||(this.promoterActor=an({role:"promoter"}),this.promoterActor.position.set(o-.58,0,o+.28),this.promoterActor.rotation.y=Math.PI*.16,this.roomGroup.add(this.promoterActor)),s("promoter","📢","Tuấn Kiệt",h,"#f97316")):n("promoterActor","promoter");const d=Number(this.activeStaffLevels.accountant)||0;d>0?(this.accountantActor||(this.accountantActor=an({role:"accountant"}),this.accountantActor.position.set(-1.72,0,-1.66),this.accountantActor.rotation.y=.22,this.roomGroup.add(this.accountantActor)),s("accountant","📊","Mai Anh",d,"#a855f7")):n("accountantActor","accountant"),this.hasGuardLevel>0?(this.guardActor||(this.guardActor=an({role:"guard"}),this.guardActor.position.set(o-2.45,0,o-.85),this.guardActor.rotation.y=.25,this.roomGroup.add(this.guardActor)),s("guard","👮","Bảo Vệ",this.hasGuardLevel,"#38bdf8")):n("guardActor","guard")}setSalesStaffVisible(t){this.hasSalesStaff=t}setTechStaffVisible(t){this.hasTechStaff=t}syncQueueCustomers(t=[]){const e=new Set(t.map(n=>n.id));for(const[n,s]of this.npcActors.entries())e.has(n)||(this.roomGroup.remove(s.mesh),s.labelEl&&s.labelEl.remove(),this.npcActors.delete(n));t.forEach((n,s)=>{const o=new D(-.08+s*.66,0,-.92-s%2*.34);let r=this.npcActors.get(n.id);const a=s===0||n.isVipBuyer,l=n.isVipBuyer?"👑 VIP SĂN MÁY":"🔍 BÁN MÁY CŨ",c=a?`<span class="fb-tag">${l}</span><span class="fb-name">${n.phone?n.phone.model.name:n.wantedModel.name}</span>`:`<span class="fb-tag">ĐỢI #${s+1}</span>`;if(r)r.targetPos.copy(o),r.labelEl&&(r.labelEl.innerHTML=c);else{const h=n.archetype.shirtColors[n.id.charCodeAt(2)%n.archetype.shirtColors.length],d=an({role:n.archetype.id,shirtColor:h,isVipCrown:n.isVipBuyer,holdingPhoneColor:n.phone?n.phone.model.accent:null}),u={x:this.roomHalf-.68,z:Math.min(1.65,this.roomHalf-.75)};this.pushOutOfObstacles(u,this.getObstacleBoxes(),!0),d.position.set(u.x,0,u.z),this.roomGroup.add(d);const m=document.createElement("button");m.className=`floating-cust-bubble ${n.isVipBuyer?"vip-bubble":""}`,m.innerHTML=c,m.addEventListener("click",g=>{g.stopPropagation(),this.onCustomerClick&&this.onCustomerClick(n.id)}),this.labelsContainer.appendChild(m),r={mesh:d,labelEl:m,targetPos:o},this.npcActors.set(n.id,r)}})}spawnShelfBuyerVisual(t,e,n=!1){const s=this.shelfMeshes[t];s&&this.spawnCoinBurst(s.pos.x,1.15,s.pos.z,e,n)}spawnCoinBurst(t,e,n,s="+12.500K",o=!1){const r=new tt({color:o?15680580:16436245,emissive:o?10033947:13938794,emissiveIntensity:.5,metalness:.8,roughness:.2}),a=new Tt(.14,.14,.04,16);for(let c=0;c<5;c++){const h=new P(a,r);h.position.set(t+(Math.random()-.5)*.5,e+c*.12,n+(Math.random()-.5)*.5),h.rotation.x=Math.PI/2,this.scene.add(h),this.floatingCoins.push({mesh:h,vy:1.5+Math.random()*.8,life:1.1})}const l=document.createElement("div");l.className=`floating-money-pop ${o?"neg":"pos"}`,l.textContent=s,this.labelsContainer.appendChild(l),this.floatingPopups.push({el:l,pos:new D(t,e+.55,n),life:1.35})}projectToScreen(t){const e=t.clone().project(this.camera),n=this.canvas.clientWidth||window.innerWidth,s=this.canvas.clientHeight||window.innerHeight;return{x:(e.x*.5+.5)*n,y:(-e.y*.5+.5)*s,visible:e.z<1}}getObstacleBoxes(t=.22){const e=this.roomHalf||4.2,n=[];this.shelfMeshes.forEach(o=>{n.push({x:o.pos.x,z:o.pos.z,hw:.77+t,hd:.46+t})}),n.push({x:-1.15,z:-.55,hw:.57+t,hd:1.58+t});const s=this.currentTier>=2?1.32:1.08;return n.push({x:e-1.75,z:-e+1.15,hw:s+t,hd:.55+t}),this.currentTier===3?n.push({x:.78,z:.45,hw:.46+t,hd:.46+t}):this.currentTier>=4&&(n.push({x:.78,z:.45,hw:.62+t,hd:.62+t}),this.currentTier===5&&n.push({x:1.85,z:-1.65,hw:.62+t,hd:.62+t})),n}pushOutOfObstacles(t,e,n=!0,s=.016){const o=this.roomHalf||4.2;for(let r=0;r<2;r++){for(let a=0;a<e.length;a++){const l=e[a],c=l.hw+s,h=l.hd+s,d=t.x-l.x,u=t.z-l.z;if(Math.abs(d)<c&&Math.abs(u)<h){const m=c-Math.abs(d),g=h-Math.abs(u);m<g?t.x=l.x+(d>=0?c:-c):t.z=l.z+(u>=0?h:-h)}}n&&(t.x=Fs.clamp(t.x,-o+.52,o-.3),t.z=Fs.clamp(t.z,-o+.52,o-.3))}return t}findBlockingBoxOnSegment(t,e,n,s,o,r=.025){const a=[.22,.45,.68,.92];for(let l=0;l<a.length;l++){const c=a[l],h=t+(n-t)*c,d=e+(s-e)*c;for(let u=0;u<o.length;u++){const m=o[u];if(Math.abs(h-m.x)<m.hw-r&&Math.abs(d-m.z)<m.hd-r)return m}}return null}getSafeShelfStandPoint(t,e,n,s){const o=this.roomHalf||4.2;let r=n?1:-1;t.z+r*.92>o-.38&&(r=-1),t.z+r*.92<-o+.58&&(r=1);const a={x:t.x+e,z:t.z+r*.9};return this.pushOutOfObstacles(a,s,!0,.04)}collectActivePeers(){const t=[];this.salesActor&&t.push(this.salesActor),this.techActor&&t.push(this.techActor),this.streamerActor&&t.push(this.streamerActor),this.appraiserActor&&t.push(this.appraiserActor),this.promoterActor&&t.push(this.promoterActor),this.accountantActor&&t.push(this.accountantActor),this.guardActor&&t.push(this.guardActor),this.roboGreeterMesh&&t.push(this.roboGreeterMesh),this.walkers.forEach(e=>{e.mesh&&t.push(e.mesh)});for(const[,e]of this.npcActors.entries())e.mesh&&t.push(e.mesh);return t}lerpAngle(t,e,n){let s=e-t;for(;s>Math.PI;)s-=Math.PI*2;for(;s<-Math.PI;)s+=Math.PI*2;return t+s*n}moveActorAvoidingObstacles(t,e,n,s,o,r,a=!0,l=null){var q;const c=t.userData||(t.userData={}),h=this.pushOutOfObstacles({x:e,z:n},r,a,.03),d=t.position.x,u=t.position.z;if(c._latchedGoal){if(Math.hypot(h.x-c._latchedGoal.x,h.z-c._latchedGoal.z)<.26)return c._smoothVx=0,c._smoothVz=0,!1;c._latchedGoal=null,c._navCorner=null,c._stuckSec=0}const m=h.x-d,g=h.z-u,v=Math.hypot(m,g);if(v<=.16)return c._latchedGoal={x:h.x,z:h.z},c._navCorner=null,c._stuckSec=0,c._smoothVx=0,c._smoothVz=0,!1;if(c._navLockSec>0&&(c._navLockSec=Math.max(0,c._navLockSec-o)),c._navCorner){const W=Math.hypot(c._navCorner.x-d,c._navCorner.z-u),et=c._navLockSec<=0&&!this.findBlockingBoxOnSegment(d,u,h.x,h.z,r,-.05);(W<.18||et)&&(c._navCorner=null)}if(!c._navCorner){const W=Math.min(v,1.15),et=Math.atan2(m,g),k=this.findBlockingBoxOnSegment(d,u,d+Math.sin(et)*W,u+Math.cos(et)*W,r,.015);if(k){const j=[{x:k.x-k.hw-.2,z:k.z-k.hd-.2},{x:k.x+k.hw+.2,z:k.z-k.hd-.2},{x:k.x-k.hw-.2,z:k.z+k.hd+.2},{x:k.x+k.hw+.2,z:k.z+k.hd+.2}],nt=c._steerSign||1;let _t=null,ct=1/0;const $=J=>{j.forEach(at=>{const X=this.pushOutOfObstacles({x:at.x,z:at.z},r,a,.025),mt=Math.hypot(X.x-d,X.z-u);if(mt<.14||J&&this.findBlockingBoxOnSegment(d,u,X.x,X.z,[k],.03))return;let Nt=Math.atan2(X.x-d,X.z-u)-et;for(;Nt>Math.PI;)Nt-=Math.PI*2;for(;Nt<-Math.PI;)Nt+=Math.PI*2;const te=(Nt>=0?1:-1)===nt?-.22:0,Ft=mt+Math.hypot(h.x-X.x,h.z-X.z)+te;Ft<ct&&(ct=Ft,_t=X)})};if($(!0),_t||$(!1),_t){let at=Math.atan2(_t.x-d,_t.z-u)-et;for(;at>Math.PI;)at-=Math.PI*2;for(;at<-Math.PI;)at+=Math.PI*2;c._steerSign=at>=0?1:-1,c._navCorner=_t,c._navLockSec=.42}}}const p=c._navCorner||h,f=p.x-d,y=p.z-u,_=Math.max(1e-4,Math.hypot(f,y));let x=f/_,C=y/_;if(l&&l.length>0){let et=0,k=0;for(let j=0;j<l.length;j++){const nt=l[j];if(!nt||nt===t)continue;const _t=d-nt.position.x,ct=u-nt.position.z,$=Math.hypot(_t,ct);if($>.001&&$<.54){const J=(.54-$)/.54*.65,at=_t/$,X=ct/$,mt=(c.phase||0)>=(((q=nt.userData)==null?void 0:q.phase)||0)?1:-1;et+=(at*.55-X*.45*mt)*J,k+=(X*.55+at*.45*mt)*J}}x+=et,C+=k;const V=Math.hypot(x,C);V>.001&&(x/=V,C/=V)}const T=Math.min(v,s*o),A={x:d+x*T,z:u+C*T};this.pushOutOfObstacles(A,r,a,.016);const E=A.x-d,b=A.z-u;if(Math.hypot(E,b)<T*.3){if(c._stuckSec=(c._stuckSec||0)+o,c._stuckSec>.24)return c._latchedGoal={x:h.x,z:h.z},c._navCorner=null,c._stuckSec=0,c._smoothVx=0,c._smoothVz=0,!1}else c._stuckSec=0;t.position.x=A.x,t.position.z=A.z;const R=1-Math.exp(-o*11),B=o>1e-4?E/o:0,N=o>1e-4?b/o:0;if(c._smoothVx=(c._smoothVx||0)+(B-(c._smoothVx||0))*R,c._smoothVz=(c._smoothVz||0)+(N-(c._smoothVz||0))*R,Math.hypot(c._smoothVx,c._smoothVz)>s*.22){const W=Math.atan2(c._smoothVx,c._smoothVz);t.rotation.y=this.lerpAngle(t.rotation.y,W,1-Math.exp(-o*9.5))}return!0}update(t,e){var o;if((Math.abs(this.distance-this.goalDistance)>.03||Math.abs(this.pitch-this.goalPitch)>.002)&&(this.distance+=(this.goalDistance-this.distance)*Math.min(1,t*6.5),this.pitch+=(this.goalPitch-this.pitch)*Math.min(1,t*6.5),this.updateCamera()),this.cityHub&&this.cityHub.update(t,e,r=>this.projectToScreen(r)),this.sparkleField&&Av(this.sparkleField,e),this.holoRing){this.holoRing.rotation.z=e*1.5;const r=1+Math.sin(e*3.5)*.08;this.holoRing.scale.set(r,r,1)}if(this.vipTurntable&&(this.vipTurntable.rotation.y=e*1.1),this.vipTurntable2&&(this.vipTurntable2.rotation.y=-e*1.25),this.cyberArchRing&&(this.cyberArchRing.rotation.y=e*.65,this.cyberArchRing.position.y=2.95+Math.sin(e*2.2)*.08),this.goldSpot)if(this.thiefEntry){const r=Math.sin(e*14)>0;this.goldSpot.color.setHex(r?16719416:3718648),this.goldSpot.intensity=r?3.4:2.2}else{const r=this.getTierVisualConfig(this.currentTier);this.goldSpot.color.setHex(r.spotColor),this.goldSpot.intensity=this.timeMode==="night"?2.95:2.2}this.aquariumFish.length>0&&this.aquariumFish.forEach(r=>{const a=e*1.35+r.phase,l=Math.sin(a)*.46,c=Math.cos(a);r.mesh.position.x=l,r.mesh.position.y=r.baseY+Math.sin(a*2.3)*.04,r.mesh.rotation.y=c>=0?0:Math.PI});const n=this.getObstacleBoxes(),s=this.collectActivePeers();if(this.roboGreeterMesh&&this.shelfMeshes.length>0){const r=(Math.floor(e/5.4)+1)%this.shelfMeshes.length,a=this.shelfMeshes[r].pos,l=this.pushOutOfObstacles({x:a.x-1.22,z:a.z},n,!0,.04);if(this.roboGreeterMesh.position.y=Math.sin(e*5.2)*.035,!this.moveActorAvoidingObstacles(this.roboGreeterMesh,l.x,l.z,2.05,t,n,!0,s)){const h=Math.atan2(a.x-this.roboGreeterMesh.position.x,a.z-this.roboGreeterMesh.position.z);this.roboGreeterMesh.rotation.y=this.lerpAngle(this.roboGreeterMesh.rotation.y,h,1-Math.exp(-t*7.5))}}if(this.shelfMeshes.forEach((r,a)=>{var c;const l=(c=r.phoneHolder.userData)==null?void 0:c.phoneMesh;if(l&&r.phoneHolder.children.length>0&&(l.rotation.y=Math.sin(e*1.2+a)*.35),r.labelEl){const h=r.pos.clone().add(new D(0,1.38,0)),d=this.projectToScreen(h);d.visible&&!this.isHubCamera?(r.labelEl.style.transform=`translate(-50%, -100%) translate(${d.x}px, ${d.y}px)`,r.labelEl.style.display="flex"):r.labelEl.style.display="none"}}),this.bossActor&&Ve(this.bossActor,e,!1),this.walkers.length>0&&this.shelfMeshes.length>0&&this.walkers.forEach(r=>{const a=(Math.floor(e/7.8)+r.idxOffset)%this.shelfMeshes.length,l=this.shelfMeshes[a].pos,c=r.idxOffset%2===0?-1:1,h=this.getSafeShelfStandPoint(l,c*.44,!0,n);if(this.moveActorAvoidingObstacles(r.mesh,h.x,h.z,1.45,t,n,!0,s))Ve(r.mesh,e,!0);else{const u=Math.atan2(l.x-r.mesh.position.x,l.z-r.mesh.position.z);r.mesh.rotation.y=this.lerpAngle(r.mesh.rotation.y,u,1-Math.exp(-t*7.5)),Ve(r.mesh,e,!1)}}),this.salesActor&&this.shelfMeshes.length>0){const r=Math.floor(e/6.2)%this.shelfMeshes.length,a=this.shelfMeshes[r].pos,l=this.getSafeShelfStandPoint(a,0,!1,n);if(this.moveActorAvoidingObstacles(this.salesActor,l.x,l.z,1.78,t,n,!0,s))Ve(this.salesActor,e,!0);else{const h=Math.atan2(a.x-this.salesActor.position.x,a.z-this.salesActor.position.z);this.salesActor.rotation.y=this.lerpAngle(this.salesActor.rotation.y,h,1-Math.exp(-t*7.5)),Ve(this.salesActor,e,!1)}}if(this.techActor&&Ve(this.techActor,e,!1),this.streamerActor&&(Ve(this.streamerActor,e*1.35,!1),this.streamerActor.rotation.y=Math.PI*.28+Math.sin(e*2.4)*.18),this.appraiserActor&&Ve(this.appraiserActor,e,!1),this.promoterActor&&(Ve(this.promoterActor,e*1.4,!1),(o=this.promoterActor.userData)!=null&&o.armL&&(this.promoterActor.userData.armL.rotation.z=-2.35+Math.sin(e*6)*.35)),this.accountantActor&&Ve(this.accountantActor,e,!1),this.guardActor&&Ve(this.guardActor,e,!1),this.staffFloatingLabels.size>0){const r={sales:this.salesActor,tech:this.techActor,streamer:this.streamerActor,appraiser:this.appraiserActor,promoter:this.promoterActor,accountant:this.accountantActor,guard:this.guardActor};for(const[a,l]of this.staffFloatingLabels.entries()){const c=r[a];if(!c||this.isHubCamera){l.style.display="none";continue}const h=c.position.clone().add(new D(0,1.78,0)),d=this.projectToScreen(h);d.visible?(l.style.transform=`translate(-50%, -100%) translate(${d.x}px, ${d.y}px)`,l.style.display="inline-flex"):l.style.display="none"}}if(this.luckyCat&&this.luckyCat.userData.pawPivot&&(this.luckyCat.userData.pawPivot.rotation.x=-.35+Math.sin(e*5.8)*.55),this.ringLightRing){const r=.88+Math.sin(e*4.5)*.12;this.ringLightRing.scale.set(r,r,1)}if(this.thiefEntry){const r=this.thiefEntry;if(this.moveActorAvoidingObstacles(r.mesh,r.targetPos.x,r.targetPos.z,r.speed,t,n,!1))Ve(r.mesh,e,!0);else{const l=r.onStealSuccess;this.clearThief3D(),l&&l()}if(this.thiefEntry&&r.labelEl){const l=r.mesh.position.clone().add(new D(0,1.85,0)),c=this.projectToScreen(l);c.visible&&(r.labelEl.style.transform=`translate(-50%, -100%) translate(${c.x}px, ${c.y}px)`,r.labelEl.style.display="inline-flex")}}for(const[,r]of this.npcActors.entries()){const{mesh:a,labelEl:l,targetPos:c}=r;if(this.moveActorAvoidingObstacles(a,c.x,c.z,2.35,t,n,!0,s)?Ve(a,e,!0):(a.rotation.y=this.lerpAngle(a.rotation.y,-Math.PI*.35,1-Math.exp(-t*7.5)),Ve(a,e,!1)),l){const d=a.position.clone().add(new D(0,1.82,0)),u=this.projectToScreen(d);u.visible?(l.style.transform=`translate(-50%, -100%) translate(${u.x}px, ${u.y}px)`,l.style.display="flex"):l.style.display="none"}}for(let r=this.floatingCoins.length-1;r>=0;r--){const a=this.floatingCoins[r];a.life-=t,a.mesh.position.y+=a.vy*t,a.mesh.rotation.z+=t*7,a.life<=0&&(this.scene.remove(a.mesh),this.floatingCoins.splice(r,1))}for(let r=this.floatingPopups.length-1;r>=0;r--){const a=this.floatingPopups[r];a.life-=t,a.pos.y+=t*.85;const l=this.projectToScreen(a.pos);a.el.style.transform=`translate(-50%, -50%) translate(${l.x}px, ${l.y}px)`,a.el.style.opacity=Math.min(1,a.life*1.3).toFixed(2),a.life<=0&&(a.el.remove(),this.floatingPopups.splice(r,1))}this.renderer.render(this.scene,this.camera)}}class Gv{constructor(){this.ctx=null,this.sfxEnabled=!0,this.bgmEnabled=!0,this.bgmRunning=!1,this.bgmStep=0,this.bgmInterval=null,this.masterBgmGain=null,this.sfxMaster=null,this.sfxCompressor=null,this.reverbConvolver=null,this.reverbWetGain=null,this.bgmDuckTimer=null,this.echoMode=typeof localStorage<"u"&&localStorage.getItem("zp_cash_echo_mode")||"cathedral",this.lastProximityBeep=0}init(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(t){this.ctx=new t,this.masterBgmGain=this.ctx.createGain(),this.masterBgmGain.gain.value=.22,this.masterBgmGain.connect(this.ctx.destination),this.sfxCompressor=this.ctx.createDynamicsCompressor(),this.sfxCompressor.threshold.setValueAtTime(-10,this.ctx.currentTime),this.sfxCompressor.knee.setValueAtTime(12,this.ctx.currentTime),this.sfxCompressor.ratio.setValueAtTime(3.5,this.ctx.currentTime),this.sfxCompressor.attack.setValueAtTime(.002,this.ctx.currentTime),this.sfxCompressor.release.setValueAtTime(.22,this.ctx.currentTime),this.sfxMaster=this.ctx.createGain(),this.sfxMaster.gain.value=1.18,this.sfxMaster.connect(this.sfxCompressor),this.sfxCompressor.connect(this.ctx.destination),this.reverbConvolver=this.ctx.createConvolver(),this.reverbConvolver.buffer=this.buildShowroomReverbBuffer(1.65,2.35);const e=this.ctx.createBiquadFilter();e.type="highpass",e.frequency.value=480,this.reverbWetGain=this.ctx.createGain(),this.reverbWetGain.gain.value=.72,this.reverbConvolver.connect(e),e.connect(this.reverbWetGain),this.reverbWetGain.connect(this.sfxMaster),this.applyEchoProfile()}}this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.bgmEnabled&&!this.bgmRunning&&this.startBGM()}buildShowroomReverbBuffer(t=1.65,e=2.35){const n=this.ctx.sampleRate,s=Math.floor(n*t),o=this.ctx.createBuffer(2,s,n),r=[[.017,.55,-.4],[.031,.48,.45],[.049,.4,-.35],[.073,.34,.38],[.108,.27,-.25]];for(let a=0;a<2;a++){const l=o.getChannelData(a);for(let c=0;c<s;c++){const h=c/s,d=Math.pow(1-h,e);l[c]=(Math.random()*2-1)*d*.46}r.forEach(([c,h,d])=>{const u=Math.floor(c*n);if(u<s){const m=a===0?Math.max(.25,1-d):Math.max(.25,1+d);l[u]+=h*.5*m}})}return o}setEchoMode(t="hall"){this.echoMode=t;try{localStorage.setItem("zp_cash_echo_mode",t)}catch{}this.init(),this.applyEchoProfile()}cycleEchoMode(){const t=["hall","cathedral","compact"],e=t[(t.indexOf(this.echoMode)+1)%t.length];return this.setEchoMode(e),e}getEchoModeLabel(){return this.echoMode==="cathedral"?"🏛️ Độ vang: SIÊU VANG ĐẠI GIA":this.echoMode==="compact"?"🔔 Độ vang: GỌN VỪA":"🔊 Độ vang: VANG LỚN SHOWROOM"}applyEchoProfile(){if(!this.ctx||!this.sfxMaster||!this.reverbWetGain)return;const t=this.ctx.currentTime;this.echoMode==="cathedral"?(this.sfxMaster.gain.setTargetAtTime(1.42,t,.03),this.reverbWetGain.gain.setTargetAtTime(1.08,t,.03)):this.echoMode==="compact"?(this.sfxMaster.gain.setTargetAtTime(.96,t,.03),this.reverbWetGain.gain.setTargetAtTime(.4,t,.03)):(this.sfxMaster.gain.setTargetAtTime(1.25,t,.03),this.reverbWetGain.gain.setTargetAtTime(.84,t,.03))}duckBGM(t=.45){if(!this.bgmEnabled||!this.masterBgmGain||!this.ctx)return;const e=this.ctx.currentTime;this.masterBgmGain.gain.cancelScheduledValues(e),this.masterBgmGain.gain.setTargetAtTime(.075,e,.015),this.masterBgmGain.gain.setTargetAtTime(.22,e+t,.28)}toggle(){const t=!(this.bgmEnabled||this.sfxEnabled);return this.bgmEnabled=t,this.sfxEnabled=t,t?(this.init(),this.masterBgmGain&&this.ctx&&this.masterBgmGain.gain.setTargetAtTime(.22,this.ctx.currentTime,.08),this.startBGM(),this.playClick()):(this.masterBgmGain&&this.ctx&&this.masterBgmGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.08),this.stopBGM()),t}startBGM(){if(!this.bgmEnabled||this.bgmRunning||!this.ctx)return;this.bgmRunning=!0;const t=[{bass:87.31,notes:[174.61,220,261.63,329.63]},{bass:82.41,notes:[164.81,196,246.94,293.66]},{bass:73.42,notes:[146.83,174.61,220,261.63,329.63]},{bass:98,notes:[196,246.94,293.66,329.63]}],e=[523.25,0,659.25,587.33,493.88,0,392,440,523.25,587.33,0,440,392,0,493.88,523.25,659.25,0,587.33,523.25,493.88,440,392,0,440,0,523.25,587.33,659.25,587.33,523.25,0],n=285;this.bgmInterval=setInterval(()=>{if(!this.bgmEnabled||!this.ctx||this.ctx.state!=="running")return;const s=this.bgmStep%32,o=s%8,r=t[Math.floor(s%16/4)];s%4===0?(this.playBgmPadChord(r.notes,1.05,.055),this.playBgmBass(r.bass,.72,.11)):s%4===2&&Math.random()<.65&&this.playBgmBass(r.bass*1.5,.32,.065),(o===0||o===5)&&this.playSoftKick(),(o===2||o===6)&&this.playSoftRim(),s%2===1&&this.playBrushHat(.018);const a=e[s];a>0&&this.playRhodesBell(a,.46,.048),this.bgmStep++},n)}stopBGM(){this.bgmRunning=!1,this.bgmInterval&&(clearInterval(this.bgmInterval),this.bgmInterval=null)}playBgmPadChord(t,e,n){const s=this.ctx.currentTime;t.forEach(o=>{const r=this.ctx.createOscillator(),a=this.ctx.createBiquadFilter(),l=this.ctx.createGain();r.type="triangle",r.frequency.setValueAtTime(o,s),a.type="lowpass",a.frequency.setValueAtTime(950,s),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(n,s+.04),l.gain.exponentialRampToValueAtTime(1e-4,s+e),r.connect(a),a.connect(l),l.connect(this.masterBgmGain),r.start(s),r.stop(s+e+.05)})}playBgmBass(t,e,n){const s=this.ctx.currentTime,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(t,s),r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(n,s+.02),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),r.connect(this.masterBgmGain),o.start(s),o.stop(s+e+.03)}playRhodesBell(t,e,n){const s=this.ctx.currentTime,o=this.ctx.createOscillator(),r=this.ctx.createGain();o.type="sine",o.frequency.setValueAtTime(t,s),r.gain.setValueAtTime(1e-4,s),r.gain.linearRampToValueAtTime(n,s+.012),r.gain.exponentialRampToValueAtTime(1e-4,s+e),o.connect(r),r.connect(this.masterBgmGain),o.start(s),o.stop(s+e+.03)}playSoftKick(){const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="sine",e.frequency.setValueAtTime(115,t),e.frequency.exponentialRampToValueAtTime(42,t+.11),n.gain.setValueAtTime(.11,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.13),e.connect(n),n.connect(this.masterBgmGain),e.start(t),e.stop(t+.15)}playSoftRim(){const t=this.ctx.currentTime,e=this.ctx.createOscillator(),n=this.ctx.createGain();e.type="triangle",e.frequency.setValueAtTime(340,t),e.frequency.exponentialRampToValueAtTime(140,t+.045),n.gain.setValueAtTime(.035,t),n.gain.exponentialRampToValueAtTime(1e-4,t+.055),e.connect(n),n.connect(this.masterBgmGain),e.start(t),e.stop(t+.065)}playBrushHat(t=.02){const e=Math.floor(this.ctx.sampleRate*.04),n=this.ctx.createBuffer(1,e,this.ctx.sampleRate),s=n.getChannelData(0);for(let l=0;l<e;l++)s[l]=(Math.random()*2-1)*(1-l/e);const o=this.ctx.createBufferSource();o.buffer=n;const r=this.ctx.createBiquadFilter();r.type="highpass",r.frequency.value=5500;const a=this.ctx.createGain();a.gain.value=t,o.connect(r),r.connect(a),a.connect(this.masterBgmGain),o.start()}tone(t,e=.1,n="sine",s=.12,o=0){if(!this.sfxEnabled||(this.init(),!this.ctx))return;const r=this.ctx.currentTime+o,a=this.ctx.createOscillator(),l=this.ctx.createGain();a.type=n,a.frequency.setValueAtTime(t,r),l.gain.setValueAtTime(1e-4,r),l.gain.exponentialRampToValueAtTime(s,r+.012),l.gain.exponentialRampToValueAtTime(1e-4,r+e),a.connect(l),l.connect(this.ctx.destination),a.start(r),a.stop(r+e+.02)}playClick(){this.tone(680,.055,"triangle",.085)}playBell(){this.init(),this.bellPartial(987.77,.2,.08,.75,0,-.18,.65,"sine"),this.bellPartial(1318.51,.24,.1,1.1,.11,.18,.72,"sine")}playRadarProximity(t=0){if(!this.sfxEnabled||t<.25)return;const e=performance.now(),n=280-t*185;e-this.lastProximityBeep<n||(this.lastProximityBeep=e,this.tone(620+t*680,.045,"sine",.045+t*.04))}playScanPing(){this.tone(1150,.08,"sine",.08,0),this.tone(1520,.12,"triangle",.11,.06)}playDefectFound(){this.tone(520,.09,"sawtooth",.09,0),this.tone(780,.11,"sawtooth",.1,.07),this.tone(1120,.2,"triangle",.13,.14)}bellPartial(t,e=.28,n=.14,s=1.45,o=0,r=0,a=.75,l="sine"){if(!this.sfxEnabled||!this.ctx)return;const c=this.ctx.currentTime+o,h=this.ctx.createOscillator(),d=this.ctx.createGain();h.type=l,h.frequency.setValueAtTime(t,c),d.gain.setValueAtTime(1e-4,c),d.gain.linearRampToValueAtTime(e,c+.004),d.gain.exponentialRampToValueAtTime(Math.max(.001,n),c+.085),d.gain.exponentialRampToValueAtTime(1e-4,c+s);let u=d;if(typeof this.ctx.createStereoPanner=="function"){const m=this.ctx.createStereoPanner();m.pan.setValueAtTime(r,c),d.connect(m),u=m}if(h.connect(d),u.connect(this.sfxMaster||this.ctx.destination),this.reverbConvolver&&a>0){const m=this.ctx.createGain();m.gain.setValueAtTime(a,c),u.connect(m),m.connect(this.reverbConvolver)}h.start(c),h.stop(c+s+.05)}playCash(){if(!this.sfxEnabled||(this.init(),!this.ctx))return;const t=performance.now();if(this.lastCashAt&&t-this.lastCashAt<85)return;this.lastCashAt=t,this.duckBGM(.65);const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(175,e),n.frequency.exponentialRampToValueAtTime(58,e+.085),s.gain.setValueAtTime(.38,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.095),n.connect(s),s.connect(this.sfxMaster||this.ctx.destination),n.start(e),n.stop(e+.11),this.playNoiseBurst(.068,2250,.28,0,.25),this.tone(1180,.032,"square",.14,.012),this.bellPartial(1046.5,.24,.11,1.55,.055,0,.72,"triangle"),this.bellPartial(2093,.4,.19,1.72,.055,-.28,.88,"sine"),this.bellPartial(2097.4,.36,.17,1.68,.058,.28,.88,"sine"),this.bellPartial(2637.02,.27,.12,1.48,.06,.35,.82,"triangle"),this.bellPartial(3135.96,.25,.11,1.42,.062,-.35,.82,"sine"),this.bellPartial(4186.01,.2,.08,1.18,.064,.18,.78,"sine"),this.bellPartial(5587.65,.11,.04,.9,.066,-.18,.7,"sine"),this.bellPartial(2093,.15,.07,1.25,.19,.42,.95,"sine"),this.bellPartial(3135.96,.12,.05,1.1,.21,-.42,.95,"sine"),[[2793.83,.135,-.5],[3322.44,.195,.48],[3729.31,.26,-.35],[4186.01,.33,.42],[3520,.405,-.22],[4698.63,.485,.3]].forEach(([r,a,l])=>{this.bellPartial(r,.21,.075,.48,a,l,.76,"sine"),this.bellPartial(r*1.414,.11,.035,.34,a+.005,-l*.7,.7,"sine")}),this.bellPartial(1318.51,.18,.08,.95,.15,-.15,.65,"triangle"),this.bellPartial(1567.98,.22,.1,1.3,.25,.15,.78,"triangle")}playPaymentOut(){if(!this.sfxEnabled||(this.init(),!this.ctx))return;const t=performance.now();if(this.lastPayAt&&t-this.lastPayAt<85)return;this.lastPayAt=t,this.duckBGM(.55);const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="triangle",n.frequency.setValueAtTime(155,e),n.frequency.exponentialRampToValueAtTime(64,e+.075),s.gain.setValueAtTime(.32,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.085),n.connect(s),s.connect(this.sfxMaster||this.ctx.destination),n.start(e),n.stop(e+.095),this.playNoiseBurst(.046,2600,.26,0,.32),this.playNoiseBurst(.048,3250,.28,.048,.35),this.playNoiseBurst(.052,3900,.28,.096,.38),this.bellPartial(1318.51,.3,.13,.62,.125,-.2,.68,"sine"),this.bellPartial(2637.02,.16,.06,.48,.128,.2,.65,"triangle"),this.bellPartial(880,.22,.1,1.35,.215,0,.72,"triangle"),this.bellPartial(1760,.38,.18,1.5,.215,-.26,.88,"sine"),this.bellPartial(1763.8,.34,.16,1.46,.218,.26,.88,"sine"),this.bellPartial(2217.46,.22,.09,1.25,.22,.32,.8,"triangle"),this.bellPartial(2637.02,.24,.1,1.28,.222,-.32,.82,"sine"),this.bellPartial(3520,.2,.08,1.05,.225,.15,.78,"sine"),[[2959.96,.285,-.38],[3520,.35,.38],[4434.92,.42,0]].forEach(([o,r,a])=>{this.bellPartial(o,.18,.06,.44,r,a,.74,"sine")})}playNoiseBurst(t=.04,e=2600,n=.09,s=0,o=.18){if(!this.ctx)return;const r=this.ctx.currentTime+s,a=Math.max(1,Math.floor(this.ctx.sampleRate*t)),l=this.ctx.createBuffer(1,a,this.ctx.sampleRate),c=l.getChannelData(0);for(let m=0;m<a;m++){const g=Math.sin(m/a*Math.PI);c[m]=(Math.random()*2-1)*g}const h=this.ctx.createBufferSource();h.buffer=l;const d=this.ctx.createBiquadFilter();d.type="bandpass",d.frequency.setValueAtTime(e,r),d.Q.setValueAtTime(1.5,r);const u=this.ctx.createGain();if(u.gain.setValueAtTime(n,r),u.gain.exponentialRampToValueAtTime(1e-4,r+t),h.connect(d),d.connect(u),u.connect(this.sfxMaster||this.ctx.destination),this.reverbConvolver&&o>0){const m=this.ctx.createGain();m.gain.setValueAtTime(o,r),u.connect(m),m.connect(this.reverbConvolver)}h.start(r)}playLevelUp(){if(!this.sfxEnabled||(this.init(),!this.ctx))return;this.duckBGM(.85),[523.25,659.25,783.99,1046.5,1318.51,1567.98,2093].forEach((e,n)=>{const s=(n%2===0?-1:1)*.25;this.bellPartial(e,.26,.11,.95,n*.068,s,.78,"triangle"),this.bellPartial(e*2,.13,.05,.72,n*.068+.01,-s,.72,"sine")}),this.playCash()}playScrew(){this.tone(340,.045,"square",.06,0),this.tone(480,.055,"square",.06,.038),this.tone(690,.08,"triangle",.08,.076)}playPartSnap(){this.tone(420,.05,"triangle",.1,0),this.tone(880,.11,"sine",.12,.04)}playLaminateTick(t){const e=performance.now();e-this.lastProximityBeep<70||(this.lastProximityBeep=e,this.tone(440+t*5.5,.04,"sine",.05))}playSuccess(){[523.25,659.25,783.99,1046.5].forEach((t,e)=>{this.tone(t,.18,"triangle",.12,e*.07)})}playWarn(){this.tone(240,.16,"sawtooth",.11,0),this.tone(190,.24,"sawtooth",.11,.14)}startThiefSiren(){if(this.stopThiefSiren(),!this.sfxEnabled||(this.init(),!this.ctx))return;const t=()=>{if(!this.sfxEnabled||!this.ctx)return;const e=this.ctx.currentTime,n=this.ctx.createOscillator(),s=this.ctx.createGain();n.type="sawtooth",n.frequency.setValueAtTime(580,e),n.frequency.linearRampToValueAtTime(980,e+.28),n.frequency.linearRampToValueAtTime(560,e+.56),s.gain.setValueAtTime(1e-4,e),s.gain.linearRampToValueAtTime(.095,e+.04),s.gain.setValueAtTime(.095,e+.5),s.gain.exponentialRampToValueAtTime(1e-4,e+.58),n.connect(s),s.connect(this.ctx.destination),n.start(e),n.stop(e+.6)};t(),this.sirenTimer=setInterval(t,620)}stopThiefSiren(){this.sirenTimer&&(clearInterval(this.sirenTimer),this.sirenTimer=null)}playThiefCaught(){this.stopThiefSiren(),this.tone(1400,.045,"square",.11,0),this.tone(1750,.05,"square",.12,.06),this.tone(587.33,.12,"triangle",.13,.13),this.tone(880,.14,"triangle",.14,.22),this.tone(1174.66,.26,"sine",.15,.31)}playThiefEscaped(){this.stopThiefSiren(),this.tone(360,.18,"sawtooth",.13,0),this.tone(260,.2,"sawtooth",.13,.16),this.tone(175,.36,"sawtooth",.14,.32)}}const ut=new Gv,Wh="zp_banphone_lb_v1",$v="https://zp-live-default-rtdb.asia-southeast1.firebasedatabase.app/banphone_leaderboard.json";async function Vv(i){let t=[];try{const o=new AbortController,r=setTimeout(()=>o.abort(),2800);if(i&&i.playerId&&i.revenue>0){const l=`https://zp-live-default-rtdb.asia-southeast1.firebasedatabase.app/banphone_leaderboard/${encodeURIComponent(i.playerId)}.json`;await fetch(l,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify({shopName:i.shopName,owner:i.owner,revenue:Math.round(i.revenue),tier:i.tier,rep:Number(i.rep.toFixed(1)),updatedAt:Date.now()}),signal:o.signal}).catch(()=>{})}const a=await fetch($v,{signal:o.signal});if(clearTimeout(r),a.ok){const l=await a.json();l&&typeof l=="object"&&!l.error&&(t=Object.entries(l).map(([c,h])=>({playerId:c,shopName:h.shopName||"Tiệm ZP",owner:h.owner||"Ông Chủ",revenue:Number(h.revenue)||0,tier:Number(h.tier)||1,rep:Number(h.rep)||4.5})))}}catch{}let e=[];try{e=JSON.parse(localStorage.getItem(Wh)||"[]")}catch{}const n=new Map;Ou.forEach((o,r)=>{n.set(`seed_${r}`,{...o,playerId:`seed_${r}`})}),e.forEach(o=>{o&&o.playerId&&n.set(o.playerId,o)}),t.forEach(o=>{o&&o.playerId&&n.set(o.playerId,o)}),i&&i.playerId&&n.set(i.playerId,{...i,isMe:!0});const s=Array.from(n.values()).map(o=>({...o,isMe:i&&o.playerId===i.playerId})).sort((o,r)=>r.revenue-o.revenue).slice(0,20);try{localStorage.setItem(Wh,JSON.stringify(s))}catch{}return s}const Wv="modulepreload",Kv=function(i,t){return new URL(i,t).href},Kh={},Sr=function(t,e,n){let s=Promise.resolve();if(e&&e.length>0){let r=function(h){return Promise.all(h.map(d=>Promise.resolve(d).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));s=r(e.map(h=>{if(h=Kv(h,n),h in Kh)return;Kh[h]=!0;const d=h.endsWith(".css"),u=d?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===h&&(!d||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${u}`))return;const g=document.createElement("link");if(g.rel=d?"stylesheet":Wv,d||(g.as="script"),g.crossOrigin="",g.href=h,c&&g.setAttribute("nonce",c),document.head.appendChild(g),d)return new Promise((v,p)=>{g.addEventListener("load",v),g.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${h}`)))})}))}function o(r){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=r,window.dispatchEvent(a),!a.defaultPrevented)throw r}return s.then(r=>{for(const a of r||[])a.status==="rejected"&&o(a.reason);return t().catch(o)})},zl="zp_banphone_auth_v1",ou="zp_cloud_container_v1",ru="zp_banphone_vault_v1",Xv={apiKey:"AIzaSyCREuHJKrINsUpke5HBZOcmk4R-NN-3iWw",authDomain:"zp-live.firebaseapp.com",projectId:"zp-live"},au=["https://zeldaphone.store/api/ngulong","https://zelda-phone.zelda-phone-web.workers.dev/api/ngulong"];let oe=null,Xh=null,Ii={getState:()=>({}),applyState:()=>{},onAuthChange:()=>{},toast:()=>{}};try{oe=JSON.parse(localStorage.getItem(zl)||"null")}catch{oe=null}function so(){try{oe?localStorage.setItem(zl,JSON.stringify(oe)):localStorage.removeItem(zl)}catch{}Ii.onAuthChange(oe)}function qv(){try{return JSON.parse(localStorage.getItem(ou)||"null")}catch{return null}}function Yv(i){if(!i||typeof i!="object")return;const t={...i};delete t._banphoneSave;try{localStorage.setItem(ou,JSON.stringify(t))}catch{}}function Tr(i){let t=2166136261;const e="nlid:"+String(i||"").toLowerCase();for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return"ZP-"+(1e5+(t>>>0)%9e5)}function Hl(i=16){const t=new Uint8Array(i);if(window.crypto&&window.crypto.getRandomValues)window.crypto.getRandomValues(t);else for(let e=0;e<i;e++)t[e]=Math.floor(Math.random()*256);return Array.from(t,e=>e.toString(16).padStart(2,"0")).join("")}async function qh(i){if(window.crypto&&window.crypto.subtle){const n=await window.crypto.subtle.digest("SHA-256",new TextEncoder().encode(i));return Array.from(new Uint8Array(n),s=>s.toString(16).padStart(2,"0")).join("")}let t=2166136261,e=16777619;for(let n=0;n<i.length;n++){const s=i.charCodeAt(n);t=Math.imul(t^s,16777619)>>>0,e=Math.imul(e^s+n,2246822507)>>>0}return t.toString(16).padStart(8,"0")+e.toString(16).padStart(8,"0")}function Zv(){try{const i=JSON.parse(localStorage.getItem(ru)||"null");if(i&&i.users)return i}catch{}return{users:{}}}function Yh(i){try{localStorage.setItem(ru,JSON.stringify(i))}catch{}}async function Zh(i,t={}){const e=Zv(),n=Date.now();if(i==="/register"){const o=String(t.username||"").trim().toLowerCase(),r=String(t.password||"");if(!/^[a-z0-9_]{3,20}$/.test(o))return{ok:!1,error:"Tên tài khoản cần 3–20 ký tự chữ thường (a-z), số (0-9) hoặc dấu _."};if(r.length<4)return{ok:!1,error:"Mật khẩu cần ít nhất 4 ký tự."};if(e.users[o])return{ok:!1,error:"Tên tài khoản này đã tồn tại!"};const a=String(t.displayName||o).trim().slice(0,20)||o,l=Hl(12),c=await qh(`ngulong:${l}:${r}`),h="lv_"+Hl(20),d=Tr(o);return e.users[o]={username:o,displayName:a,gameId:d,salt:l,passHash:c,token:h,pendingPw:r,save:t.save||null,updatedAt:n},Yh(e),{ok:!0,localVault:!0,token:h,user:{username:o,displayName:a,gameId:d,updatedAt:n}}}if(i==="/login"){const o=String(t.username||"").trim().toLowerCase(),r=String(t.password||""),a=e.users[o];return a?await qh(`ngulong:${a.salt}:${r}`)!==a.passHash?{ok:!1,error:"Mật khẩu chưa chính xác!"}:{ok:!0,localVault:!0,token:a.token,user:{username:a.username,displayName:a.displayName,gameId:a.gameId,updatedAt:a.updatedAt},save:a.save}:{ok:!1,error:"Không tìm thấy tài khoản! Hãy kiểm tra lại hoặc chuyển qua tab Đăng Ký."}}const s=oe&&e.users[oe.username]||Object.values(e.users).find(o=>oe&&o.token===oe.token);return s?i==="/sync"?(t.displayName&&(s.displayName=String(t.displayName).trim().slice(0,20)||s.displayName),t.save&&(s.save=t.save),s.updatedAt=n,Yh(e),{ok:!0,localVault:!0,user:{username:s.username,displayName:s.displayName,gameId:s.gameId,updatedAt:n}}):{ok:!1,error:"Chưa kết nối được máy chủ đám mây."}:{ok:!1,error:"Phiên đăng nhập đã hết hạn."}}async function lu(i,t,e,n,s){const o={"Content-Type":"application/json",Accept:"application/json"},r=s!==void 0?s:oe&&oe.token;r&&!String(r).startsWith("lv_")&&(o.Authorization="Bearer "+r);const a=new AbortController,l=setTimeout(()=>a.abort(),4500);try{const c=await fetch(i+t,{method:e,headers:o,body:n?JSON.stringify(n):void 0,signal:a.signal,cache:"no-store"}),h=await c.text();let d=null;try{d=h?JSON.parse(h):null}catch{}return!d||typeof d!="object"||typeof d.ok!="boolean"?{_unavail:!0,status:c.status}:{_unavail:!1,status:c.status,data:d}}catch{return{_unavail:!0,status:0}}finally{clearTimeout(l)}}async function Ta(i,t="POST",e=null){for(const n of au){const s=await lu(n,i,t,e);if(!s._unavail){if(s.status===401&&i!=="/login"){if(oe&&String(oe.token||"").startsWith("lv_"))return Zh(i,e||{});oe=null,so()}return s.data}}return Zh(i,e||{})}function jv(i){!i||!oe||Array.isArray(i.fish)&&(i.fish.length>0||i.pts&&i.pts!==1e3||i.power>0)&&(oe.ngulongSnap={pts:i.pts||1e3,power:i.power||0,ownerLv:i.ownerLv||1,wins:i.wins||0,losses:i.losses||0,fish:i.fish})}function Ea(){if(oe&&oe.ngulongSnap)return oe.ngulongSnap;const i=Ii.getState()||{};return{pts:1e3,power:Math.min(9999999,Math.round(i.revenue||0)),ownerLv:i.tier||1,wins:i.day||1,losses:0,fish:[]}}function Ca(){const i=qv()||{_zpShared:!0},t=JSON.parse(JSON.stringify(Ii.getState()||{}));return{...i,_banphoneSave:t}}function Qv(i){return!i||typeof i!="object"?null:i._banphoneSave&&typeof i._banphoneSave=="object"?i._banphoneSave:null}function Aa(i){const t=i.user||{};oe={token:i.token,username:t.username,gameId:t.gameId||Tr(t.username),displayName:t.displayName||t.username,lastSync:t.updatedAt||Date.now(),localVault:!!i.localVault,ngulongSnap:null},jv(t),i.save&&Yv(i.save),so();const e=Qv(i.save);e&&Ii.applyState(e)}let er=null;async function Jv(){return er||(er=(async()=>{const[{initializeApp:i,getApps:t},{getAuth:e,GoogleAuthProvider:n,signInWithPopup:s}]=await Promise.all([Sr(()=>import("https://www.gstatic.com/firebasejs/11.1.0/firebase-app.js"),[],import.meta.url),Sr(()=>import("https://www.gstatic.com/firebasejs/11.1.0/firebase-auth.js"),[],import.meta.url)]),r=t().find(a=>a.name==="zp-banphone-gg")||i(Xv,"zp-banphone-gg");return{fbAuth:e(r),GoogleAuthProvider:n,signInWithPopup:s}})().catch(i=>{throw er=null,i})),er}const ln={configure(i){Ii={...Ii,...i}},isLoggedIn(){return!!(oe&&oe.token&&oe.username)},getAuth(){return oe},async login(i,t){const e=String(i||"").trim().toLowerCase(),n=String(t||"");if(!e||!n)return{ok:!1,error:"Vui lòng nhập đầy đủ Tên tài khoản và Mật khẩu!"};const s=await Ta("/login","POST",{username:e,password:n});return s&&s.ok&&(Aa(s),await this.syncNow(!1)),s||{ok:!1,error:"Đăng nhập thất bại."}},async register(i,t,e){const n=String(i||"").trim().toLowerCase(),s=String(t||""),o=String(e||n).trim(),r=await Ta("/register","POST",{username:n,password:s,displayName:o,snapshot:Ea(),save:Ca()});return r&&r.ok&&Aa(r),r||{ok:!1,error:"Đăng ký thất bại."}},async loginWithGoogle(){try{const{fbAuth:i,GoogleAuthProvider:t,signInWithPopup:e}=await Jv(),n=new t;n.addScope("email"),n.addScope("profile"),n.setCustomParameters({prompt:"select_account"});const s=await e(i,n),o=t.credentialFromResult(s),r=await s.user.getIdToken();for(const h of au){const d=await lu(h,"/google","POST",{accessToken:o&&o.accessToken||"",idToken:o&&o.idToken||"",firebaseIdToken:r,snapshot:Ea(),save:Ca()},"");if(!d._unavail&&d.data&&d.data.ok)return Aa(d.data),d.data}const l=(s.user.email||"google_user").split("@")[0].replace(/[^a-z0-9_]/gi,"_").toLowerCase().slice(0,18)||"zp_google",c=s.user.displayName||l;return oe={token:"lv_gg_"+Hl(16),username:l,gameId:Tr(l),displayName:c,lastSync:Date.now(),localVault:!0},so(),{ok:!0,user:oe}}catch(i){const t=String(i&&i.code||"");return t.includes("popup-closed")||t.includes("cancelled")?{ok:!1,cancelled:!0}:{ok:!1,error:"Không mở được cửa sổ Google trên trình duyệt này. Hãy dùng Tên tài khoản & Mật khẩu nhé!"}}},logout(){oe=null,so()},async syncNow(i=!1){if(!this.isLoggedIn())return{ok:!1};const t=await Ta("/sync","POST",{displayName:oe.displayName,gameId:oe.gameId||Tr(oe.username),snapshot:Ea(),save:Ca()});return t&&t.ok&&(oe.lastSync=Date.now(),oe.localVault=!!t.localVault,so(),i&&Ii.toast("☁️ Đã đồng bộ dữ liệu tiệm lên ZELDA CLOUD!")),t},scheduleSync(){this.isLoggedIn()&&(clearTimeout(Xh),Xh=setTimeout(()=>{this.syncNow(!1).catch(()=>{})},3e3))}},ur=[{id:"glass_film",name:"Trạm Dán Cường Lực KingKong",tag:"Bán chạy #1",color:"#38bdf8",maxLevel:5,baseCost:14e3,incomePerTick:240,desc:"Khách ghé dán màn hình chống nhìn trộm & chống va đập liên tục cả ngày.",svgIcon:'<svg viewBox="0 0 80 80" width="60" height="60"><rect x="18" y="10" width="38" height="60" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="3"/><rect x="25" y="6" width="38" height="60" rx="8" fill="rgba(56,189,248,0.28)" stroke="#bae6fd" stroke-width="2.5"/><path d="M32 22 L52 14 M30 38 L55 26" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/></svg>'},{id:"phone_case",name:"Tủ Ốp Lưng MagSafe Thời Trang",tag:"Siêu lời",color:"#f472b6",maxLevel:5,baseCost:21e3,incomePerTick:390,desc:"Hàng trăm mẫu ốp chống sốc vòng từ tính lấp lánh, lời gấp 4 lần giá vốn.",svgIcon:'<svg viewBox="0 0 80 80" width="60" height="60"><rect x="20" y="10" width="40" height="60" rx="10" fill="#4a1942" stroke="#f472b6" stroke-width="3.2"/><rect x="25" y="15" width="16" height="16" rx="4" fill="#18181b" stroke="#fbcfe8" stroke-width="2"/><circle cx="40" cy="46" r="11" fill="none" stroke="#f9a8d4" stroke-width="3"/><line x1="40" y1="59" x2="40" y2="65" stroke="#f9a8d4" stroke-width="3" stroke-linecap="round"/></svg>'},{id:"fast_charger",name:"Kệ Củ Cáp Sạc Nhanh GaN 120W",tag:"Công nghệ cao",color:"#fbbf24",maxLevel:5,baseCost:3e4,incomePerTick:590,desc:"Bộ sạc siêu tốc kèm cáp bọc dù bền bỉ, khách mua máy xong gần như ai cũng lấy thêm!",svgIcon:'<svg viewBox="0 0 80 80" width="60" height="60"><rect x="28" y="12" width="6" height="14" rx="2" fill="#cbd5e1"/><rect x="46" y="12" width="6" height="14" rx="2" fill="#cbd5e1"/><rect x="20" y="24" width="40" height="42" rx="9" fill="#1e293b" stroke="#fbbf24" stroke-width="3.2"/><polygon points="43,31 31,47 40,47 37,60 49,43 40,43" fill="#fde047"/></svg>'},{id:"tws_buds",name:"Tủ Tai Nghe Không Dây Chống Ồn",tag:"Hàng VIP",color:"#a78bfa",maxLevel:5,baseCost:44e3,incomePerTick:880,desc:"Tai nghe Bluetooth xuyên âm bass căng đét, mang về dòng tiền thụ động khổng lồ.",svgIcon:'<svg viewBox="0 0 80 80" width="60" height="60"><rect x="16" y="24" width="48" height="40" rx="16" fill="#1e1b4b" stroke="#a78bfa" stroke-width="3.2"/><path d="M16 42 L64 42" stroke="#a78bfa" stroke-width="2"/><circle cx="40" cy="51" r="3.5" fill="#4ade80"/><circle cx="31" cy="21" r="7" fill="#ddd6fe"/><circle cx="49" cy="21" r="7" fill="#ddd6fe"/></svg>'}],cu=[{id:"rare_tao_dragon24k",brand:"tao",name:"Táo 16 Rồng Vàng 24K Hoàng Gia",baseValue:58e3,startBid:29e3,bodyColor:"#3a290c",accent:"#ffd700",cams:3,rarity:"THẦN THOẠI 24K",desc:"Bản chế tác mạ vàng rồng nguyên khối giới hạn 99 chiếc, Đại Gia săn lùng ráo riết!"},{id:"rare_sung_trifold",brand:"sung",name:"Sung Z-TriFold Gập 3 Màn Hình",baseValue:52e3,startBid:26e3,bodyColor:"#172554",accent:"#38bdf8",cams:4,rarity:"ĐỘC QUYỀN",desc:"Mở ra rộng như máy tính bảng 10 inch, công nghệ tương lai khiến khách trầm trồ!"},{id:"rare_xaomi_titan_space",brand:"xaomi",name:"Xào Mì Ultra Gốm Vũ Trụ Limited",baseValue:44e3,startBid:21500,bodyColor:"#1f2937",accent:"#fb923c",cams:4,rarity:"GIỚI HẠN",desc:"Vành ống kính nạm kim cương nhân tạo kèm bộ báng cầm chụp ảnh chuyên nghiệp."},{id:"rare_hacsa_cyber",brand:"hacsa",name:"Hắc Sa Cyber Tản Nhiệt Nước RGB",baseValue:46500,startBid:23e3,bodyColor:"#27121e",accent:"#f43f5e",cams:3,rarity:"SIÊU HIẾM",desc:"Quái vật gaming trong suốt thấy rõ quạt LED RGB và buồng tản nhiệt chất lỏng."},{id:"rare_tao_firstgen",brand:"tao",name:"Táo Đời Đầu 2007 Nguyên Seal Hộp",baseValue:66e3,startBid:32e3,bodyColor:"#27272a",accent:"#f5d487",cams:2,rarity:"BẢO VẬT SƯU TẦM",desc:"Cổ vật nguyên seal chưa bóc nilon từ kho hải quan, giá trị sưu tầm tăng chóng mặt!"}],nr=[{name:"Đại Gia Hùng Quận 1",role:"vip",maxFactor:.84,style:"Chịu chi mạnh tay"},{name:"Bà Trùm Tuyết Chợ Lớn",role:"trader",maxFactor:.78,style:"Trả sát giá thợ"},{name:"Lái Máy Cường Sài Gòn",role:"scammer",maxFactor:.75,style:"Hay nhử giá phút chót"}],jh=[{id:"camera_ai",name:"Hệ Thống Camera AI Báo Động Đỏ",icon:"📹",maxLevel:3,costs:[18e3,36e3,62e3],descLevels:["Chưa lắp — Kẻ gian hành động rất nhanh nếu lẻn vào bàn kính.","Cấp 1: Phát còi báo động sớm khi có trộm và làm kẻ gian hoảng sợ đi chậm lại 35%!","Cấp 2: Tia quét AI khóa mục tiêu, làm chậm trộm 55% & tăng tiền thưởng bắt trộm +40%!","Cấp 3: Mạng lưới AI Toàn Cảnh làm chậm trộm 70% & thưởng bắt trộm gấp đôi!"]},{id:"guard",name:"Chú Bảo Vệ Đặc Nhiệm ZP",icon:"👮",maxLevel:3,costs:[29e3,58e3,96e3],descLevels:["Chưa thuê — Ông chủ phải tự bấm vào tên trộm để bắt giữ trước khi hắn chạm tới kệ.","Cấp 1: Đứng gác trước cửa Showroom 3D, tự động tóm gọn 70% kẻ trộm lẻn vào tiệm!","Cấp 2: Võ nghệ cao cường, tự động tóm gọn 100% mọi kẻ trộm và thu tiền thưởng nóng về cho tiệm!","Cấp 3 (Đội Trưởng An Ninh): Bắt trộm 100% ngay từ cửa + khách yên tâm cộng thêm +5% giá bán toàn tiệm!"]}],ty=[{title:"Sinh Viên CNTT Năm Cuối",role:"student",creditGrade:"A",gradeColor:"#4ade80",interestBonus:.3,lateChance:.08},{title:"Nhân Viên Văn Phòng",role:"student",creditGrade:"A+",gradeColor:"#22c55e",interestBonus:.28,lateChance:.04},{title:"Streamer Tập Sự",role:"trader",creditGrade:"B",gradeColor:"#fbbf24",interestBonus:.38,lateChance:.26},{title:"Dân Chơi Thích Đổi Đời Máy",role:"scammer",creditGrade:"C",gradeColor:"#f87171",interestBonus:.48,lateChance:.48}],gi=[{level:1,name:"Mèo Mướp Giữ Quầy",cost:0,tapGold:1200,vipBoost:.05,speedBoost:.08,desc:"Ngồi vẫy tay trên quầy thu ngân, bấm xoa đầu nhận lộc +1.200K!"},{level:2,name:"Mèo Mướp Vòng Cổ Chuông Vàng",cost:22e3,tapGold:2800,vipBoost:.1,speedBoost:.16,desc:"Tiếng chuông vàng vui tai gọi khách vào nhanh +16%, xoa đầu nhận +2.800K!"},{level:3,name:"Mèo Thần Tài Ôm Thỏi Kim Nguyên",cost:52e3,tapGold:5500,vipBoost:.16,speedBoost:.25,desc:"Hút khách Đại Gia VIP +16%, tốc độ khách +25%, xoa đầu nhận +5.500K!"},{level:4,name:"Hoàng Thượng Mướp Áo Gấm ZP",cost:11e4,tapGold:9500,vipBoost:.22,speedBoost:.35,desc:"Linh vật trấn tiệm trứ danh! Khách VIP nườm nượp, xoa đầu nổ lộc +9.500K!"},{level:5,name:"Thần Miêu Chiêu Tài Hoàng Kim",cost:22e4,tapGold:16e3,vipBoost:.3,speedBoost:.5,desc:"Đỉnh cao phong thủy Showroom Flagship! Xoa đầu nhận +16.000K & hút khách tốc độ +50%!"}],fr=[{id:"ach_buy1",icon:"🔍",title:"Kèo Thu Cũ Đầu Tay",desc:"Thu mua thành công 1 chiếc điện thoại cũ từ khách tại quầy",stat:"phonesBought",goal:1,rewardMoney:8e3},{id:"ach_rep3",icon:"🔧",title:"Bàn Tay Vàng Kỹ Thuật",desc:"Tự tay sửa Zin 100% tổng cộng 3 chiếc điện thoại",stat:"phonesRepaired",goal:3,rewardMoney:16e3},{id:"ach_live1",icon:"🎥",title:"Idol Chốt Đơn Nghìn Mắt",desc:"Mở phiên Livestream và chốt bán thành công ít nhất 1 đơn trên sóng",stat:"liveSales",goal:1,rewardMoney:15e3},{id:"ach_auc1",icon:"🔨",title:"Ông Trùm Sàn Đấu Giá",desc:"Chiến thắng 1 phiên đấu giá Siêu Phẩm Hải Quan độc quyền",stat:"auctionsWon",goal:1,rewardMoney:25e3},{id:"ach_thief1",icon:"🚨",title:"Khắc Tinh Đạo Chích",desc:"Tóm gọn 1 kẻ gian lẻn vào tiệm (tự bắt hoặc nhờ Bảo vệ)",stat:"thievesCaught",goal:1,rewardMoney:14e3},{id:"ach_inst1",icon:"💳",title:"Ông Chủ Tài Chính",desc:"Ký duyệt thành công 1 hợp đồng bán máy Trả Góp",stat:"installmentsSigned",goal:1,rewardMoney:12e3},{id:"ach_rev200",icon:"💰",title:"Tiệm Máy Trăm Triệu",desc:"Đạt mốc Tổng Doanh Thu tích lũy 200.000K",stat:"revenue",goal:2e5,rewardMoney:3e4},{id:"ach_rev800",icon:"👑",title:"Đế Chế Di Động Tiền Tỷ",desc:"Đạt mốc Tổng Doanh Thu tích lũy 800.000K",stat:"revenue",goal:8e5,rewardMoney:95e3}],ir=[{user:"minh_tao_sg",text:"Shop lên máy Zin giá mềm đi em chốt liền 1 cây!! 🔥"},{user:"hoang_vip88",text:"Uy tín nhất TikTok rồi, mới mua tuần trước pin trâu dã man ❤️"},{user:"lan_xinh_2k5",text:"Có Táo màu hồng không anh chủ đẹp trai ơiii 😍"},{user:"thanh_game_thu",text:"Xả kho Xào Mì chiến game đi shop, thả 1000 tim luôn!"},{user:"anh_tu_chot_don",text:"Chốt! Giữ cho anh con máy trên kệ nha chuyển khoản liền!"},{user:"co_bay_hang_xom",text:"Tiệm thằng Tí hôm nay đông mắt xem dữ bây ơi 👏👏"},{user:"hung_san_sale",text:"Cho xin mã giảm giá trên Live đi ông chủ ơiii 🎁"}];function ey(i=1){const t=i>=4,e=t?"#f5c76b":"#fb923c";return`
    <svg viewBox="0 0 180 180" width="135" height="135" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="catGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="rgba(250,204,21,0.38)"/>
          <stop offset="100%" stop-color="rgba(250,204,21,0)"/>
        </radialGradient>
      </defs>
      <circle cx="90" cy="94" r="82" fill="url(#catGlow)"/>
      <!-- Thân mèo bầu bĩnh -->
      <ellipse cx="90" cy="128" rx="46" ry="38" fill="${e}" stroke="#1c1412" stroke-width="4"/>
      <ellipse cx="90" cy="134" rx="28" ry="25" fill="#fff7ed"/>
      <!-- Tay trái vẫy gọi tài lộc -->
      <g class="cat-wave-paw" style="transform-origin: 48px 115px; animation: chibiBob 0.9s ease-in-out infinite;">
        <ellipse cx="42" cy="96" rx="14" ry="22" transform="rotate(-18 42 96)" fill="#fff7ed" stroke="#1c1412" stroke-width="3.8"/>
        <circle cx="38" cy="86" r="5" fill="#fda4af"/>
      </g>
      <!-- Đầu & Hai Tai Mèo -->
      <polygon points="48,74 38,34 74,52" fill="${e}" stroke="#1c1412" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="132,74 142,34 106,52" fill="${e}" stroke="#1c1412" stroke-width="4" stroke-linejoin="round"/>
      <polygon points="50,68 44,44 68,55" fill="#fda4af"/>
      <polygon points="130,68 136,44 112,55" fill="#fda4af"/>
      <ellipse cx="90" cy="82" rx="48" ry="40" fill="${e}" stroke="#1c1412" stroke-width="4"/>
      <!-- Vằn trán chữ Vương -->
      <path d="M78 52 L102 52 M81 59 L99 59 M90 48 L90 64" stroke="${t?"#b45309":"#c2410c"}" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Mắt cười tít & Mũi hồng -->
      <path d="M64 80 Q73 70 82 80" fill="none" stroke="#1c1412" stroke-width="4" stroke-linecap="round"/>
      <path d="M98 80 Q107 70 116 80" fill="none" stroke="#1c1412" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="59" cy="90" rx="7" ry="4" fill="#fb7185" opacity="0.55"/>
      <ellipse cx="121" cy="90" rx="7" ry="4" fill="#fb7185" opacity="0.55"/>
      <polygon points="86,86 94,86 90,92" fill="#f43f5e"/>
      <path d="M80 95 Q85 101 90 94 Q95 101 100 95" fill="none" stroke="#1c1412" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Vòng cổ đỏ & Chuông vàng -->
      <rect x="56" y="112" width="68" height="10" rx="5" fill="#dc2626" stroke="#1c1412" stroke-width="3"/>
      <circle cx="90" cy="121" r="9" fill="#facc15" stroke="#1c1412" stroke-width="3"/>
      <!-- Ôm thỏi vàng Kim Nguyên Bảo -->
      ${i>=3?`
        <path d="M66 142 L114 142 L106 156 L74 156 Z" fill="#facc15" stroke="#1c1412" stroke-width="3"/>
        <ellipse cx="90" cy="141" rx="16" ry="7" fill="#fde047" stroke="#1c1412" stroke-width="2.5"/>
      `:""}
    </svg>
  `}function ny(i=1){const t={1:{floor:"#cfc9bc",wallL:"#2b3444",wallR:"#232a38",trim:"#94a3b8",signBg:"#1e293b",signCol:"#e2e8f0",tables:2,extra:""},2:{floor:"#c89b68",wallL:"#16324f",wallR:"#122840",trim:"#38bdf8",signBg:"#0c233c",signCol:"#7dd3fc",tables:3,extra:"wood"},3:{floor:"#f1f0ec",wallL:"#691529",wallR:"#4c0f1e",trim:"#fb7185",signBg:"#2c0812",signCol:"#fda4af",tables:4,extra:"ruby"},4:{floor:"#f4eee0",wallL:"#171a24",wallR:"#11131b",trim:"#eab308",signBg:"#0c0e14",signCol:"#fde047",tables:6,extra:"gold"},5:{floor:"#11101d",wallL:"#1e1136",wallR:"#150b28",trim:"#c084fc",signBg:"#090514",signCol:"#e879f9",tables:8,extra:"cyber"}},e=t[i]||t[1];return`
    <svg viewBox="0 0 220 140" width="100%" height="112" xmlns="http://www.w3.org/2000/svg">
      <!-- Sàn Isometric -->
      <polygon points="110,58 202,96 110,134 18,96" fill="${e.floor}" stroke="${e.trim}" stroke-width="2.5"/>
      ${e.extra==="wood"?'<line x1="64" y1="77" x2="156" y2="115" stroke="#9a6b3b" stroke-width="1.5"/><line x1="86" y1="68" x2="178" y2="106" stroke="#9a6b3b" stroke-width="1.5"/>':""}
      ${e.extra==="cyber"?'<polygon points="110,68 176,96 110,124 44,96" fill="none" stroke="#38bdf8" stroke-width="1.6" stroke-dasharray="4 3"/>':""}

      <!-- Tường trái & Tường phải 3D -->
      <polygon points="18,96 110,58 110,14 18,52" fill="${e.wallL}" stroke="${e.trim}" stroke-width="2"/>
      <polygon points="110,58 202,96 202,52 110,14" fill="${e.wallR}" stroke="${e.trim}" stroke-width="2"/>

      <!-- Biển hiệu phát sáng trên tường trái -->
      <polygon points="36,68 92,45 92,29 36,52" fill="${e.signBg}" stroke="${e.signCol}" stroke-width="2"/>
      <line x1="45" y1="56" x2="83" y2="40" stroke="${e.signCol}" stroke-width="3.5" stroke-linecap="round"/>

      <!-- Quầy tiếp tân trung tâm -->
      <polygon points="92,86 122,74 134,80 104,92" fill="#f8fafc" stroke="${e.trim}" stroke-width="1.5"/>
      <polygon points="92,86 104,92 104,104 92,98" fill="#1e293b"/>
      <polygon points="104,92 134,80 134,92 104,104" fill="${e.trim}" opacity="0.8"/>

      <!-- Các bàn kính trưng bày theo cấp -->
      <rect x="62" y="96" width="22" height="12" rx="3" fill="rgba(56,189,248,0.45)" stroke="#ffffff" stroke-width="1.2"/>
      <rect x="134" y="96" width="22" height="12" rx="3" fill="rgba(56,189,248,0.45)" stroke="#ffffff" stroke-width="1.2"/>
      ${i>=3?'<rect x="98" y="108" width="24" height="12" rx="3" fill="rgba(250,204,21,0.5)" stroke="#ffffff" stroke-width="1.2"/>':""}
      ${i>=4?'<circle cx="110" cy="95" r="8" fill="#fde047" opacity="0.85"/>':""}
      ${i===5?'<circle cx="110" cy="40" r="10" fill="none" stroke="#38bdf8" stroke-width="2.5"/>':""}
    </svg>
  `}const La=[{id:"aircon",name:"Điều Hòa Cây Inverter Mát Lạnh",icon:"❄️",tag:"+25% Kiên nhẫn khách",cost:24e3,color:"#38bdf8",desc:"Đặt trụ điều hòa mát rượi ở góc Showroom 3D! Khách đứng thương lượng mát mẻ nên kiên nhẫn tăng +25%, khó bỏ về hơn."},{id:"coffee_bar",name:"Quầy Pha Cafe & Trà Mời Khách",icon:"☕",tag:"Dễ ép giá thu cũ +10%",cost:36e3,color:"#f59e0b",desc:"Bàn máy pha Espresso thơm phức trong tiệm 3D! Khách vừa uống cafe vừa bán máy nên dễ gật đầu ở mức giá mềm hơn 10%."},{id:"tv_wall",name:"Màn Hình LED Wall 100-Inch 4K",icon:"📺",tag:"+10% Giá bán toàn kệ",cost:58e3,color:"#fb7185",desc:"Treo màn hình quảng cáo khổng lồ phát sáng trên tường sau Showroom 3D, nâng tầm uy tín giúp bán máy trên kệ đắt hơn +10%!"},{id:"aquarium",name:"Hồ Cá Rồng Phong Thủy Đại Lộc",icon:"🐠",tag:"+12% Tỷ lệ Đại Gia VIP",cost:82e3,color:"#22c55e",desc:"Bể kính thủy sinh phát sáng xanh ngọc có cá Rồng Vàng bơi lội trong Showroom 3D! Hút mạnh khách Đại Gia VIP săn máy x1.8."},{id:"robo_greeter",name:"Robot Lễ Tân Thông Minh Z-Bot",icon:"🤖",tag:"+35% Tốc độ chốt kệ 3D",cost:118e3,color:"#a78bfa",desc:"Chú Robot AI trắng-vàng tự động lướt quanh các bàn kính 3D giới thiệu cấu hình, tăng +35% tốc độ khách mua máy trên kệ!"},{id:"red_carpet",name:"Thảm Đỏ Hoàng Gia & Cột Dây Nhung",icon:"👑",tag:"+18% Thưởng đơn VIP",cost:155e3,color:"#eab308",desc:"Trải thảm đỏ thêu viền vàng kim rực rỡ dọc lối vào Showroom 3D kèm trụ dây nhung VIP! Khách VIP hào phóng thưởng thêm +18%!"}],Pa=[{id:"ai_lens",name:"Kính Lúp Quang Phổ AI Tầm Rộng",icon:"🔬",maxLevel:3,costs:[19e3,42e3,78e3],color:"#38bdf8",descLevels:["Đang dùng kính lúp thường — cần rà đúng tâm ổ lỗi.","Cấp 1: Mở rộng vùng bắt sóng Radar +30%, lướt nhẹ gần lỗi là bắt trúng ngay!","Cấp 2: Mở rộng vùng quét +60% & tự lộ sẵn 1 lỗi ẩn ngay khi khách vừa đặt máy xuống!","Cấp 3: Mắt Thần Quang Phổ — tự lộ ngay 2 lỗi ẩn khi mở bàn kiểm định!"]},{id:"factory_parts",name:"Nguồn Linh Kiện Tận Gốc Nhà Máy",icon:"⚙️",maxLevel:3,costs:[26e3,56e3,98e3],color:"#4ade80",descLevels:["Đang nhập lẻ linh kiện — tốn 100% giá vật tư gốc.","Cấp 1: Nhập sỉ linh kiện trực tiếp, giảm 20% chi phí vật tư mỗi lần tự tay sửa máy!","Cấp 2: Đối tác chiến lược nhà máy, giảm 35% chi phí vật tư sửa máy!","Cấp 3: Tổng đại lý linh kiện Zin, giảm hẳn 50% chi phí sửa chữa mọi dòng máy!"]},{id:"hk_contract",name:"Hợp Đồng Tuyển Lô Sỉ Hồng Kông",icon:"🚢",maxLevel:3,costs:[32e3,68e3,125e3],color:"#f59e0b",descLevels:["Nguồn sỉ phổ thông — tỷ lệ nổ máy Zin Keng mặc định.","Cấp 1: Đầu mối lọc hàng trước khi đóng thùng, cộng +12% tỷ lệ nổ máy Zin Keng 100%!","Cấp 2: Hàng tuyển loại A, cộng +22% tỷ lệ nổ máy Zin Keng khi Đập Thùng Sỉ!","Cấp 3: Đặc quyền Kho VIP Quốc Tế, cộng +35% tỷ lệ nổ máy Zin Keng & giảm 10% giá mua thùng!"]},{id:"express_bench",name:"Dây Chuyền Ép Kính Chân Không Turbo",icon:"⚡",maxLevel:3,costs:[28e3,6e4,11e4],color:"#e879f9",descLevels:["Tốc độ Thợ Phụ & bán hàng tiêu chuẩn.","Cấp 1: Tăng +20% tốc độ Thợ Phụ tự sửa máy & cộng thêm +500K tiền công bảo dưỡng mỗi máy bán ra!","Cấp 2: Tăng +40% tốc độ Thợ Phụ & cộng thêm +1.200K gói bảo dưỡng cao cấp mỗi máy bán ra!","Cấp 3: Chuẩn Phòng Lab Quốc Tế — tốc độ Thợ Phụ x1.7 & cộng +2.500K giá trị mỗi máy xuất xưởng!"]}],Ra=[{id:"street_billboard",name:"Trụ Quảng Cáo Billboard Khổng Lồ Đầu Phố",icon:"🪧",maxLevel:3,costs:[22e3,48e3,92e3],color:"#facc15",descLevels:["Chưa dựng biển lớn ngoài đại lộ.","Cấp 1: Dựng Trụ Billboard 3D phát sáng ngay bên Đại Lộ Khu Phố Hub! Khách vào tiệm nhanh hơn +18%!","Cấp 2: Màn LED Billboard 2 mặt rực rỡ ngoài phố, khách vào tiệm nhanh hơn +32%!","Cấp 3: Biểu tượng Đại Lộ Công Nghệ — khách kéo vào nườm nượp (+50% tốc độ khách mới)!"]},{id:"tiktok_viral",name:"Kênh TikTok Review Công Nghệ Triệu View",icon:"🎬",maxLevel:3,costs:[25e3,54e3,105e3],color:"#fb7185",descLevels:["Kênh mới lập — lượng người xem Livestream cơ bản.","Cấp 1: Video lên xu hướng! Mở Livestream có sẵn +2.000 mắt xem & giá chốt Live +8%!","Cấp 2: Kênh Tích Xanh Uy Tín! Mở Livestream +5.000 mắt xem & giá chốt Live +16%!","Cấp 3: Ông Hoàng Review Máy! Mở Livestream +10.000 mắt xem & giá chốt Live +25%!"]},{id:"gold_warranty",name:"Gói Bảo Hành Vàng 1 Đổi 1 Toàn Diện",icon:"🛡️",maxLevel:3,costs:[3e4,64e3,115e3],color:"#34d399",descLevels:["Bảo hành tiêu chuẩn — bán máy lỗi dễ bị bắt đền nặng.","Cấp 1: Khách tin tưởng thương hiệu, cộng +6% giá bán kệ & giảm 30% thiệt hại nếu bị bắt đền!","Cấp 2: Tem Bảo Hành Vàng ZP, cộng +12% giá bán kệ & tăng đôi tốc độ hồi Sao Uy Tín!","Cấp 3: Cam Kết Kim Cương — cộng +20% giá bán mọi máy & giữ Uy Tín tiệm luôn bền vững!"]},{id:"vip_lounge_card",name:"Đặc Quyền Thẻ Đen Thượng Lưu Z-Club",icon:"💳",maxLevel:3,costs:[4e4,85e3,16e4],color:"#c084fc",descLevels:["Chưa phát hành thẻ thành viên VIP.","Cấp 1: Khách mua Trả Góp giảm một nửa tỷ lệ trễ hạn & lãi hợp đồng tăng thêm +6%!","Cấp 2: Giới nhà giàu truyền tai nhau — đơn VIP Săn Máy trả thưởng tăng từ x1.8 lên x2.0!","Cấp 3: Câu Lạc Bộ Siêu VIP — đơn VIP trả thưởng khủng x2.25 giá gốc & hầu như không ai trễ nợ!"]}],Gl=[{id:"relaxed",name:"🌿 Khởi Nghiệp Dễ Thở",overheadMult:.68,priceMult:1.07,shelfSpeedMult:1.12,expMult:.9,color:"#4ade80",desc:"Giảm 32% tiền mặt bằng, lương & thuế. Phù hợp thư giãn ngắm Showroom 3D."},{id:"realistic",name:"⚖️ Thương Trường Thực Tế",overheadMult:1,priceMult:1,shelfSpeedMult:1,expMult:1,color:"#fde047",desc:"Chuẩn cân bằng hấp dẫn nhất! Phải soi kỹ lỗi ẩn, cân đối lương nhân sự, canh sóng thị trường & xoay vòng vốn."},{id:"hardcore",name:"🔥 Khốc Liệt Phố Lớn",overheadMult:1.38,priceMult:.94,shelfSpeedMult:.86,expMult:1.25,color:"#f43f5e",desc:"Mặt bằng đắt đỏ (+38% chi phí), khách săm soi kén giá, bù lại nhận +25% EXP thăng cấp Ông Chủ!"}],$l=[{id:"clearance",shortLabel:"🔥 Xả Vốn",fullLabel:"🔥 Xả Hàng Thu Vốn (-12% Giá • Chốt Nhanh x1.65)",priceMult:.88,speedMult:1.65,minRep:1,color:"#38bdf8",desc:"Hạ 12% giá niêm yết để khách chốt đơn thần tốc x1.65! Rất lợi hại khi cần gom tiền trả lương hoặc đẩy máy tồn kho."},{id:"standard",shortLabel:"⚖️ Chuẩn",fullLabel:"⚖️ Giá Niêm Yết Chuẩn (100% Giá • Tốc Độ Chuẩn)",priceMult:1,speedMult:1,minRep:1,color:"#4ade80",desc:"Mức giá cân bằng tối ưu giữa biên lợi nhuận, tốc độ xoay vòng kệ và điểm Uy tín cửa hàng."},{id:"premium",shortLabel:"💎 Lời Cao",fullLabel:"💎 Giá Độc Quyền Lời Dày (+16% Giá • Kén Khách x0.58)",priceMult:1.16,speedMult:.58,minRep:4.3,color:"#f59e0b",desc:"Tăng +16% giá bán kiếm lời đậm, nhưng khách cân nhắc lâu hơn (cần Uy tín ≥ 4.3★, nếu thấp hơn khách rất kén mua!)."}],fs={1:{minLv:1,minRep:1,dailyRent:1800,taxRate:.035},2:{minLv:2,minRep:4.4,dailyRent:5400,taxRate:.05},3:{minLv:5,minRep:4.6,dailyRent:13500,taxRate:.065},4:{minLv:9,minRep:4.7,dailyRent:28500,taxRate:.08},5:{minLv:14,minRep:4.8,dailyRent:54e3,taxRate:.095}},iy=[0,1450,2950,4800],sy=[0,1100,2200,3600];function Ls(i){return Gl.find(t=>t.id===(i.difficulty||"realistic"))||Gl[1]}function ho(i){return $l.find(t=>t.id===(i.pricingMode||"standard"))||$l[1]}function oy(i){return i<=0?Math.max(-.45,i):i<=.35?i:i<=.85?.35+(i-.35)*.45:.35+.5*.45+(i-.85)*.2}function hu(i){const t=Math.max(0,Number(i==null?void 0:i.ageDays)||0);return t<=1?0:Math.min(.2,(t-1)*.04)}function xc(i){var A,E,b,w;const t=Ls(i),e=fs[i.tier||1]||fs[1],n=Object.values(i.decor||{}).filter(Boolean).length,s=Number((A=i.marketing)==null?void 0:A.street_billboard)||0,o=Math.round((e.dailyRent+n*380+s*750)*t.overheadMult/50)*50;let r=0;const a=[];ds.forEach(R=>{var N;const B=Number((N=i.staff)==null?void 0:N[R.id])||0;if(B>0){const O=Math.round((iy[B]||1450)*t.overheadMult/50)*50;r+=O,a.push({name:R.shortName,lv:B,wage:O})}});const l=Number((E=i.security)==null?void 0:E.guard)||0,c=Number((b=i.security)==null?void 0:b.camera_ai)||0;if(l>0){const R=Math.round((sy[l]||1100)*t.overheadMult/50)*50;r+=R,a.push({name:"Bảo vệ Sơn",lv:l,wage:R})}const h=c*250,d=Math.max(0,(Number(i.revenue)||0)-(Number(i.dayStartRevenue)||0)),u=Math.max(0,Number(i.dayRevenue)||0,d),m=Number((w=i.staff)==null?void 0:w.accountant)||0,g=m===3?.26:m===2?.18:m===1?.1:0,v=(Number(i.dayStreak)||0)>=2?.1:0,p=e.taxRate*t.overheadMult*(1-g-v),f=Math.round(u*Math.max(.015,p)/50)*50,y=Math.max(0,Number(i.bankLoan)||0),_=y>0?Math.max(200,Math.round(y*.06/50)*50):0,x=o+r+h+f+_,C=Math.max(0,Number(i.dayPurchaseSpend)||0),T=u-C-x;return{rentAndUtilities:o+h,payroll:r,staffBreakdown:a,businessTax:f,effectiveTaxPct:(Math.max(.015,p)*100).toFixed(1),loanPrincipal:y,loanInterest:_,totalCost:x,dayRev:u,daySpend:C,estNetOperating:T}}function Er(i){const t=i.accessories||{},e=Object.values(t).reduce((r,a)=>r+(Number(a)||0),0);if(e===0)return 0;const s=(100-Math.min(100,Math.max(0,Number(i.accessoryStock??100))))/100;if(s<=.01)return 0;const o=1800+e*1350;return Math.max(300,Math.round(o*s/50)*50)}const ry=[{type:"defects_found",icon:"🔍",label:"Tự tay rà Kính Lúp bắt {goal} lỗi ẩn",baseGoal:2,scaleTier:1,exp:45,cash:3500},{type:"phones_repaired",icon:"🔧",label:"Phẫu thuật dọn Zin hoàn chỉnh {goal} máy lỗi",baseGoal:1,scaleTier:.6,exp:55,cash:4500},{type:"phones_sold",icon:"💰",label:"Bán thành công {goal} điện thoại (Kệ / VIP / Live)",baseGoal:2,scaleTier:.8,exp:50,cash:4200},{type:"good_bargains",icon:"🤝",label:"Thương lượng thu mua {goal} máy cũ tại quầy",baseGoal:2,scaleTier:.5,exp:45,cash:3800},{type:"day_revenue",icon:"📈",label:"Đạt doanh thu trong ngày {goalMoney}",isMoney:!0,baseGoal:24e3,scaleTier:22e3,exp:65,cash:5500}];function bo(i,t=!1){if(!t&&Array.isArray(i.dailyMissions)&&i.dailyMissions.length===2&&i.missionDay===i.day)return i.dailyMissions;const e=Math.max(1,Number(i.tier)||1),n=[...ry].sort(()=>Math.random()-.5).slice(0,2);return i.missionDay=i.day,i.dailyMissions=n.map((s,o)=>{const r=s.isMoney?Math.round((s.baseGoal+(e-1)*s.scaleTier)/1e3)*1e3:Math.max(1,Math.round(s.baseGoal+(e-1)*s.scaleTier)),a=s.isMoney?s.label.replace("{goalMoney}",F(r)):s.label.replace("{goal}",String(r));return{id:`dm_${i.day}_${o}_${s.type}`,type:s.type,icon:s.icon,title:a,goal:r,progress:s.type==="day_revenue"?Math.round(i.dayRevenue||0):0,rewardExp:Math.round(s.exp*(1+(e-1)*.15)),rewardCash:Math.round(s.cash*(1+(e-1)*.35)/100)*100,claimed:!1}}),i.dailyMissions}function du(i,t,e=1){bo(i,!1);let n=null;return(i.dailyMissions||[]).forEach(s=>{if(s.type!==t||s.claimed)return;const o=s.progress||0;s.progress=t==="day_revenue"?Math.max(o,Math.round(i.dayRevenue||0)):o+e,o<s.goal&&s.progress>=s.goal&&(n=s)}),n}function li(i){var f,y,_;const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,gainExp:r,renderLuxHero:a}=i;e.playClick(),bo(t,!1);const l=xc(t),c=Ls(t),h=ho(t),d=(t.tier||1)*55e3,u=Math.max(0,d-l.loanPrincipal),m=Er(t),g=Math.min(100,Math.max(0,Math.round(Number(t.accessoryStock??100)))),v=Object.values(t.accessories||{}).reduce((x,C)=>x+(Number(C)||0),0),p=(t.dailyHistory||[]).slice(-4).reverse();n(`
    ${a("💼",`Trung Tâm Tài Chính & Điều Hành Chiến Lược — NGÀY ${t.day}`,"Quản trị chi phí mặt bằng, quỹ lương nhân sự, chiến lược giá kệ, chỉ tiêu Streak & gói vay xoay vòng vốn!",t.money)}

    ${t.unpaidPayroll?`
      <div style="background:rgba(239,68,68,0.18);border:1.5px solid #ef4444;border-radius:12px;padding:9px 14px;margin-bottom:10px;font-size:12px;color:#fecaca;display:flex;justify-content:space-between;align-items:center;">
        <span>🚨 <strong>ĐANG NỢ CHI PHÍ VẬN HÀNH:</strong> Nhân viên uể oải giảm <strong>-35% tốc độ làm việc</strong>! Hãy bán máy hoặc xả vốn để dương quỹ cuối ngày!</span>
      </div>
    `:""}

    <!-- Hàng 1: Báo Cáo Thu - Chi Dự Kiến Ngày Hôm Nay & Chỉ Tiêu Streak -->
    <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:10px;margin-bottom:8px;">
      <!-- Cột Trái: Bảng Cân Đối Thu Chi Ngày -->
      <div class="lux-card" style="padding:9px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:12px;font-weight:900;color:var(--gold-bright);">📊 BẢNG QUYẾT TOÁN DỰ KIẾN CUỐI NGÀY ${t.day}</span>
          <span style="font-size:10.5px;font-weight:800;color:${l.estNetOperating>=0?"#4ade80":"#f87171"};">
            ${l.estNetOperating>=0?"▲ Đang có lãi":"▼ Cảnh báo âm ngày"}
          </span>
        </div>

        <div style="display:flex;flex-direction:column;gap:3px;font-size:11.5px;">
          <div style="display:flex;justify-content:space-between;">
            <span>💰 Doanh thu bán hàng hôm nay:</span>
            <strong style="color:#4ade80">+${F(l.dayRev)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>📥 Vốn đã chi nhập máy & linh kiện:</span>
            <strong style="color:#cbd5e1">-${F(l.daySpend)}</strong>
          </div>
          <div style="height:1px;background:rgba(255,255,255,0.08);margin:2px 0;"></div>
          <div style="display:flex;justify-content:space-between;">
            <span>🏢 Mặt bằng Đời ${t.tier} & Điện nội thất:</span>
            <strong style="color:#fca5a5">-${F(l.rentAndUtilities)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;" title="${l.staffBreakdown.map(x=>`${x.name} C.${x.lv}: ${F(x.wage)}`).join(" • ")||"Chưa thuê nhân viên"}">
            <span>👔 Quỹ lương nhân sự (${l.staffBreakdown.length} người):</span>
            <strong style="color:#fca5a5">-${F(l.payroll)}</strong>
          </div>
          <div style="display:flex;justify-content:space-between;">
            <span>🏛️ Thuế kinh doanh (${l.effectiveTaxPct}%):</span>
            <strong style="color:#fca5a5">-${F(l.businessTax)}</strong>
          </div>
          ${l.loanInterest>0?`
            <div style="display:flex;justify-content:space-between;">
              <span>🏦 Lãi vay tín dụng (6%/ngày):</span>
              <strong style="color:#fb7185">-${F(l.loanInterest)}</strong>
            </div>
          `:""}
          <div style="display:flex;justify-content:space-between;background:rgba(0,0,0,0.35);padding:7px 10px;border-radius:10px;margin-top:3px;font-size:12.5px;">
            <strong>📌 Tổng phí cố định cuối ngày:</strong>
            <strong style="color:#fde047">-${F(l.totalCost)} / ngày</strong>
          </div>
        </div>

        ${p.length>0?`
          <div style="margin-top:8px;font-size:10.5px;color:var(--muted);display:flex;gap:6px;flex-wrap:wrap;">
            <span>Nhật ký:</span>
            ${p.map(x=>`<span style="background:rgba(255,255,255,0.06);padding:2px 7px;border-radius:6px;color:${x.net>=0?"#86efac":"#fca5a5"};">N.${x.day}: ${x.net>=0?"+":""}${F(x.net)}</span>`).join("")}
          </div>
        `:""}
      </div>

      <!-- Cột Phải: Hợp Đồng Chỉ Tiêu Ngày & Chuỗi Streak Hồng Phát -->
      <div class="lux-card" style="padding:9px 12px;justify-content:space-between;">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
            <span style="font-size:12px;font-weight:900;color:#38bdf8;">🎯 CHỈ TIÊU NGÀY ${t.day}</span>
            <span style="background:rgba(249,115,22,0.2);border:1px solid #f97316;color:#fdba74;font-size:10.5px;font-weight:900;padding:2px 8px;border-radius:999px;">
              🔥 Chuỗi Hồng Phát: ${t.dayStreak||0} Ngày ${(t.dayStreak||0)>=2?"(-10% Thuế!)":""}
            </span>
          </div>

          <div style="display:flex;flex-direction:column;gap:6px;">
            ${(t.dailyMissions||[]).map(x=>{const C=Math.min(x.goal,x.progress||0),T=Math.min(100,Math.round(C/Math.max(1,x.goal)*100)),A=C>=x.goal,E=x.type==="day_revenue"?`${F(C)} / ${F(x.goal)}`:`${C}/${x.goal}`;return`
                <div style="background:rgba(15,23,42,0.85);border:1.4px solid ${x.claimed?"rgba(74,222,128,0.4)":A?"#fde047":"rgba(255,255,255,0.1)"};border-radius:10px;padding:6px 9px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:800;">
                    <span>${x.icon} ${x.title}</span>
                    <span style="font-size:11px;color:#fde047;">${E}</span>
                  </div>
                  <div class="shelf-progress-mini" style="height:6px;margin:6px 0;">
                    <i style="width:${T}%"></i>
                  </div>
                  <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;">
                    <span style="color:#86efac;">Thưởng: <b>+${F(x.rewardCash)}</b> & <b>+${x.rewardExp} EXP</b></span>
                    <button type="button" class="act-btn ${x.claimed?"btn-blue":A?"btn-gold":"btn-amber"} btn-claim-daily" data-mid="${x.id}" style="padding:3px 10px;font-size:11px;" ${!A||x.claimed?"disabled":""}>
                      ${x.claimed?"✓ Đã Nhận":A?"🎁 Nhận Ngay":"Đang cày"}
                    </button>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>

        <!-- Thanh Tồn Kho Phôi Phụ Kiện & Tín Dụng Xoay Vòng -->
        <div style="background:rgba(9,13,22,0.88);border:1px solid rgba(56,189,248,0.3);border-radius:11px;padding:8px 10px;margin-top:8px;display:flex;justify-content:space-between;align-items:center;gap:8px;">
          <div style="font-size:11.5px;">
            <div>📦 Phôi Quầy Phụ Kiện: <strong style="color:${g>25?"#4ade80":"#f87171"}">${v>0?`${g}%`:"Chưa mở kệ"}</strong></div>
            <div style="font-size:10.5px;color:var(--muted);">Hết phôi kệ phụ kiện sẽ dừng thu tiền lẻ</div>
          </div>
          <button type="button" class="act-btn btn-blue" id="btn-fin-restock-acc" style="padding:5px 10px;font-size:11px;" ${v===0||m===0?"disabled":""}>
            ${v===0?"Chưa mở kệ":m===0?"✓ Đầy 100%":`📥 Nhập Phôi (${F(m)})`}
          </button>
        </div>
      </div>
    </div>

    <!-- Hàng 2: Chiến Lược Định Giá Kệ 3D (3 Chế Độ) -->
    <div class="lux-card" style="padding:8px 12px;margin-bottom:8px;">
      <div style="font-size:11.5px;font-weight:900;color:var(--gold-bright);margin-bottom:5px;">
        🏷️ CHIẾN LƯỢC ĐỊNH GIÁ BÁN TRÊN TỦ KÍNH 3D (Đang áp dụng: <span style="color:${h.color}">${h.fullLabel}</span>)
      </div>
      <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
        ${$l.map(x=>{const C=x.id===h.id;return`
            <button type="button" class="btn-set-pricing" data-pid="${x.id}"
                    style="text-align:left;cursor:pointer;background:${C?"rgba(30,41,59,0.96)":"rgba(13,17,27,0.85)"};border:1.8px solid ${C?x.color:"rgba(255,255,255,0.12)"};border-radius:10px;padding:6px 9px;color:var(--ivory);">
              <div style="font-size:12.5px;font-weight:900;color:${x.color};display:flex;justify-content:space-between;">
                <span>${x.shortLabel} (${x.priceMult>1?`+${Math.round((x.priceMult-1)*100)}%`:x.priceMult<1?`${Math.round((x.priceMult-1)*100)}%`:"100%"} Giá)</span>
                <span>${C?"★ Đang bật":"Chọn"}</span>
              </div>
              <div style="font-size:10.5px;color:var(--muted);margin-top:3px;line-height:1.35;">${x.desc}</div>
            </button>
          `}).join("")}
      </div>
    </div>

    <!-- Hàng 3: Tín Dụng Xoay Vòng Vốn & Chế Độ Độ Khó Thương Trường -->
    <div style="display:grid;grid-template-columns:1.05fr 1fr;gap:9px;">
      <div class="lux-card" style="padding:8px 12px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
          <span style="font-size:12px;font-weight:900;color:#c084fc;">🏦 TÍN DỤNG XOAY VÒNG VỐN ZP (Lãi 6%/ngày)</span>
          <span style="font-size:11px;color:#fde047;">Dư nợ: <strong>${F(l.loanPrincipal)} / ${F(d)}</strong></span>
        </div>
        <p style="font-size:11px;color:var(--muted);margin-bottom:8px;">Kẹt vốn gom lô hàng sỉ hay săn đấu giá hiếm? Vay nóng xoay vòng rồi bán máy tất toán sớm để dứt lãi ngày!</p>
        <div style="display:flex;gap:8px;">
          <button type="button" class="act-btn btn-gold" id="btn-borrow-20k" style="flex:1;padding:6px 10px;font-size:11.5px;" ${u<15e3?"disabled":""}>
            💳 Vay +${F(Math.min(25e3,u||25e3))}
          </button>
          <button type="button" class="act-btn btn-green" id="btn-repay-loan" style="flex:1;padding:6px 10px;font-size:11.5px;" ${l.loanPrincipal<=0?"disabled":""}>
            ✅ Tất Toán Nợ (${F(Math.min(t.money,l.loanPrincipal))})
          </button>
        </div>
      </div>

      <div class="lux-card" style="padding:10px 14px;">
        <div style="font-size:12px;font-weight:900;color:#fb923c;margin-bottom:5px;">🎚️ ĐỘ KHÓ CÂN BẰNG THƯƠNG TRƯỜNG</div>
        <div style="display:flex;gap:6px;margin-bottom:5px;">
          ${Gl.map(x=>`
            <button type="button" class="act-btn ${x.id===c.id?"btn-gold":"btn-blue"} btn-set-diff" data-did="${x.id}" style="flex:1;padding:5px 6px;font-size:11px;">
              ${x.name.split(" ").slice(0,3).join(" ")}
            </button>
          `).join("")}
        </div>
        <div style="font-size:10.5px;color:var(--muted);line-height:1.35;">${c.desc}</div>
      </div>
    </div>
  `),document.querySelectorAll(".btn-set-pricing").forEach(x=>{x.addEventListener("click",()=>{t.pricingMode=x.dataset.pid;const C=ho(t);e.playClick(),s(`🏷️ Đã chuyển chiến lược Tủ Kính 3D sang: ${C.fullLabel}!`),o(),li(i)})}),document.querySelectorAll(".btn-set-diff").forEach(x=>{x.addEventListener("click",()=>{t.difficulty=x.dataset.did;const C=Ls(t);e.playClick(),s(`🎚️ Đã áp dụng chế độ cân bằng: ${C.name}!`),o(),li(i)})}),document.querySelectorAll(".btn-claim-daily").forEach(x=>{x.addEventListener("click",()=>{const C=(t.dailyMissions||[]).find(A=>A.id===x.dataset.mid);if(!C||C.claimed||(C.progress||0)<C.goal)return;C.claimed=!0,t.money+=C.rewardCash,t.revenue+=C.rewardCash,e.playCash(),r&&r(C.rewardExp,"Hoàn thành chỉ tiêu ngày"),(t.dailyMissions||[]).every(A=>A.claimed)&&t.lastStreakDay!==t.day?(t.lastStreakDay=t.day,t.dayStreak=(Number(t.dayStreak)||0)+1,t.rep=Math.min(5,(t.rep||4.5)+.05),s(`🔥 HOÀN THÀNH 100% CHỈ TIÊU NGÀY ${t.day}! Chuỗi Hồng Phát lên ${t.dayStreak} ngày (-10% Thuế)!`)):s(`🎯 Đã nhận thưởng chỉ tiêu: +${F(C.rewardCash)} & +${C.rewardExp} EXP!`),o(),li(i)})}),(f=document.getElementById("btn-fin-restock-acc"))==null||f.addEventListener("click",()=>{const x=Er(t);if(!(x<=0)){if(t.money<x){e.playWarn(),s(`⚠️ Cần ${F(x)} để nhập đầy 100% lô phôi phụ kiện!`);return}t.money-=x,t.dayPurchaseSpend=(t.dayPurchaseSpend||0)+x,t.accessoryStock=100,e.playPaymentOut(),r&&r(18,"Nhập phôi phụ kiện"),s("📦 Đã nhập đầy 100% phôi phụ kiện cường lực, ốp & cáp sạc!"),o(),li(i)}}),(y=document.getElementById("btn-borrow-20k"))==null||y.addEventListener("click",()=>{const x=Math.min(25e3,u);x<5e3||(t.bankLoan=(Number(t.bankLoan)||0)+x,t.money+=x,e.playCash(),s(`🏦 Đã giải ngân +${F(x)} vốn tín dụng xoay vòng (Lãi 6%/ngày)!`),o(),li(i))}),(_=document.getElementById("btn-repay-loan"))==null||_.addEventListener("click",()=>{const x=Math.max(0,Number(t.bankLoan)||0);if(x<=0||t.money<1e3){e.playWarn(),s("⚠️ Bạn chưa đủ tiền mặt để trả bớt gốc vay!");return}const C=Math.min(x,Math.floor(t.money/50)*50);t.money-=C,t.bankLoan=x-C,e.playPaymentOut(),s(t.bankLoan===0?"🎉 Đã tất toán sạch 100% nợ vay ngân hàng!":`💳 Đã trả bớt ${F(C)} nợ gốc vay ngân hàng!`),o(),li(i)})}const uo=i=>i[Math.floor(Math.random()*i.length)],uu=()=>Math.random().toString(36).slice(2,9);function Ae(i,t,e,n){return`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">${i}</div>
        <div>
          <h3 class="lux-title">${t}</h3>
          <p class="lux-sub">${e}</p>
        </div>
      </div>
      <div class="lux-wallet">
        <small>🪙 VỐN HIỆN CÓ</small>
        <strong id="modal-live-wallet">${F(n)}</strong>
      </div>
    </div>
  `}function Oi(i,t){let e='<div class="lv-pips">';for(let n=1;n<=t;n++)e+=`<span class="lv-pip ${n<=i?"on":""}"></span>`;return e+="</div>",e}function bc(i){if(Number(i.accessoryStock??100)<=0)return 0;const t=i.accessories||{};return ur.reduce((e,n)=>{const s=Number(t[n.id])||0;return e+s*n.incomePerTick},0)}let oo=null;function En(){oo&&(clearInterval(oo),oo=null)}function ay(i){var y,_,x;En();const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,calcRetailPrice:r,showroom:a}=i;e.playClick();const l=Number((y=t.marketing)==null?void 0:y.tiktok_viral)||0,c=l===3?1e4:l===2?5e3:l===1?2e3:0,h=(Number((_=t.staff)==null?void 0:_.streamer)||0)>=3?3500:(Number((x=t.staff)==null?void 0:x.streamer)||0)>=2?1500:0;let d=1280+t.tier*950+Math.round(t.rep*220)+c+h,u=0,m=0;const g=[ir[0],ir[1],ir[2]];function v(){const C=[];return t.shelves.forEach((T,A)=>{T&&T.defects.length===0&&C.push({phone:T,fromShelf:A,loc:`Bàn kính #${A+1}`})}),t.inventory.forEach(T=>{T.defects.length===0&&C.push({phone:T,fromShelf:null,loc:"Kho máy"})}),C}function p(){var E;const C=v(),A=1.28+(l===3?.25:l===2?.16:l===1?.08:0)+Math.min(.18,d/45e3);n(`
      ${Ae("🎥","Phòng Livestream Bão Đơn TikTok","Lên sóng trực tiếp chốt máy Zin với giá Flash Sale cao hơn kệ tới +28% ~ +45%!",t.money)}

      <div class="live-studio-grid">
        <!-- Khung Màn hình Điện thoại Live dọc -->
        <div class="live-phone-frame" id="live-phone-frame">
          <div class="live-top-badges">
            <span class="live-red-pill">🔴 LIVE • ${(t.shopName||"ZP SHOP").toUpperCase()}</span>
            <span class="live-viewers-pill" id="live-viewers-num">👁️ ${d.toLocaleString("vi-VN")}</span>
          </div>

          <div class="live-host-stage">
            ${jn("boss","happy")}
            <div style="background:rgba(244,63,94,0.22);border:1px solid #fb7185;border-radius:99px;padding:3px 12px;font-size:11px;font-weight:900;color:#ffe4e6;">
              🔥 Hệ số chốt trên Live: x${A.toFixed(2)}
            </div>
          </div>

          <div class="live-chat-feed" id="live-chat-feed">
            ${g.slice(-4).map(b=>`<div class="live-chat-line"><b>@${b.user}:</b>${b.text}</div>`).join("")}
          </div>
        </div>

        <!-- Bảng Điều Khiển Xả Kho Chốt Đơn Bên Phải -->
        <div style="display:flex;flex-direction:column;gap:12px;">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;">
            <div class="lux-card" style="padding:10px 13px;">
              <span style="font-size:10.5px;color:var(--muted);font-weight:800;">DOANH THU PHIÊN LIVE</span>
              <strong style="font-family:Montserrat,sans-serif;font-size:17px;color:#4ade80;" id="live-rev-txt">${F(u)}</strong>
            </div>
            <div class="lux-card" style="padding:10px 13px;">
              <span style="font-size:10.5px;color:var(--muted);font-weight:800;">ĐƠN ĐÃ CHỐT</span>
              <strong style="font-family:Montserrat,sans-serif;font-size:17px;color:var(--gold-bright);">${m} máy</strong>
            </div>
            <button class="act-btn btn-amber" id="btn-live-boost" style="height:100%;">
              🔥 Tung Voucher (-2.500K)<br/><small>+900 mắt xem</small>
            </button>
          </div>

          <div style="font-size:12px;font-weight:900;color:var(--gold-bright);">
            ⚡ GIỎ HÀNG MÁY ZIN SẴN SÀNG LÊN SÓNG (${C.length} máy):
          </div>

          <div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;">
            ${C.length===0?`
              <div class="lux-card" style="grid-column:span 2;text-align:center;padding:20px;color:var(--muted);">
                Hiện chưa có máy <strong>Zin 100%</strong> nào trong Kho hoặc Tủ Kính! Hãy thu máy cũ rồi sửa sạch lỗi hoặc Đập Thùng Sỉ để lấy hàng lên sóng chốt đơn nhé!
              </div>
            `:C.map((b,w)=>{const R=Math.round(r(b.phone)*A/50)*50;return`
                <div class="lux-card" style="flex-direction:row;align-items:center;padding:10px 14px;">
                  <div>
                    <div style="font-weight:900;font-size:14px;">${b.phone.model.name} <span style="font-size:11px;color:#38bdf8;">(${b.loc})</span></div>
                    <div style="font-size:11.5px;color:var(--muted);">Vốn: ${F(b.phone.costPaid)} • Lời nóng: <strong style="color:#4ade80">+${F(R-b.phone.costPaid)}</strong></div>
                  </div>
                  <button class="act-btn btn-gold btn-flash-sell" data-sidx="${w}">
                    ⚡ Chốt Live ${F(R)}
                  </button>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `),(E=document.getElementById("btn-live-boost"))==null||E.addEventListener("click",()=>{if(t.money<2500){e.playWarn(),s("⚠️ Cần 2.500K để tung Voucher kéo mắt xem!");return}t.money-=2500,d+=900+Math.floor(Math.random()*350),e.playPaymentOut(),f(5),o(),p()}),document.querySelectorAll(".btn-flash-sell").forEach(b=>{b.addEventListener("click",()=>{const w=C[Number(b.dataset.sidx)];if(!w)return;const R=Math.round(r(w.phone)*A/50)*50;w.fromShelf!==null?t.shelves[w.fromShelf]=null:t.inventory=t.inventory.filter(B=>B.uid!==w.phone.uid),t.money+=R,t.revenue+=R,t.stats.liveSales=(t.stats.liveSales||0)+1,u+=R,m+=1,d+=320,g.push({user:"khach_vip_"+Math.floor(10+Math.random()*89),text:`ĐÃ CHỐT ${w.phone.model.name} giá ${F(R)}!! 💸🔥`}),e.playCash(),i.gainExp&&i.gainExp(38,"Chốt đơn Live"),a&&a.spawnCoinBurst(-1.5,1.6,.8,`+${F(R)} LIVE!`,!1),s(`🎥 Bão đơn! Đã chốt ${w.phone.model.name} trên sóng thu về ${F(R)}!`),o(),p(),f(6)})})}function f(C=2){const T=document.getElementById("live-phone-frame");if(!T)return;const A=["❤️","💖","🔥","💛","😍"];for(let E=0;E<C;E++){const b=document.createElement("span");b.className="floating-heart",b.textContent=uo(A),b.style.right=`${12+Math.random()*44}px`,b.style.animationDelay=`${E*.08}s`,T.appendChild(b),setTimeout(()=>b.remove(),1650)}}p(),oo=setInterval(()=>{if(!document.getElementById("live-phone-frame")){En();return}d+=Math.floor((Math.random()-.25)*95),d=Math.max(600,d);const T=document.getElementById("live-viewers-num");T&&(T.textContent=`👁️ ${d.toLocaleString("vi-VN")}`),g.push(uo(ir));const A=document.getElementById("live-chat-feed");A&&(A.innerHTML=g.slice(-4).map(E=>`<div class="live-chat-line"><b>@${E.user}:</b>${E.text}</div>`).join("")),f(2)},1400)}function Vl(i){var h;En();const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o}=i;e.playClick();const r=bc(t),a=Math.min(100,Math.max(0,Math.round(Number(t.accessoryStock??100)))),l=Er(t),c=ur.reduce((d,u)=>{var m;return d+(Number((m=t.accessories)==null?void 0:m[u.id])||0)},0);n(`
    ${Ae("📱","Thế Giới Phụ Kiện & Dán Cường Lực Tự Động",`Thu nhập hiện tại: +${F(r)} mỗi 4 giây • Nhớ duy trì Phôi Vật Tư để quầy hoạt động liên tục!`,t.money)}

    <div class="lux-card" style="margin-bottom:11px;padding:10px 15px;border-color:${a>25?"rgba(56,189,248,0.45)":"#ef4444"};">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
        <div style="flex:1;min-width:240px;">
          <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;margin-bottom:5px;">
            <span>📦 KHO PHÔI CƯỜNG LỰC, ỐP LƯNG & CÁP SẠC</span>
            <strong style="color:${a>25?"#4ade80":"#f87171"}">${a}% ${a===0?"(ĐÃ HẾT PHÔI - TẠM DỪNG THU!)":""}</strong>
          </div>
          <div class="shelf-progress-mini" style="height:8px;">
            <i style="width:${a}%;background:${a>25?"linear-gradient(90deg,#38bdf8,#4ade80)":"#ef4444"};"></i>
          </div>
        </div>
        <button type="button" class="act-btn ${a<35?"btn-gold":"btn-blue"}" id="btn-acc-restock" ${c===0||l===0?"disabled":""}>
          ${c===0?"Mở kệ bên dưới trước":l===0?"✓ Phôi Đầy 100%":`📥 Nhập Đầy Phôi (${F(l)})`}
        </button>
      </div>
    </div>

    <div class="lux-grid-4">
      ${ur.map(d=>{const u=Number(t.accessories[d.id])||0,m=u>=d.maxLevel,g=Math.round(d.baseCost*Math.pow(1.65,u)),v=u*d.incomePerTick;return`
          <div class="lux-card">
            <div>
              <div class="lux-card-top">
                <div class="lux-art-orb" style="border-color:${d.color}">${d.svgIcon}</div>
                <div style="flex:1;">
                  <span class="lux-tag-pill" style="color:${d.color};background:rgba(255,255,255,0.08);">${d.tag}</span>
                  <h4 style="font-size:15px;font-weight:900;">${d.name}</h4>
                  ${Oi(u,d.maxLevel)}
                </div>
              </div>
              <p style="font-size:12px;color:var(--muted);margin-top:9px;line-height:1.4;">${d.desc}</p>
            </div>

            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:8px;background:rgba(0,0,0,0.28);padding:6px 10px;border-radius:10px;">
                <span>Đang thu: <strong style="color:#4ade80">+${F(v)}/4s</strong></span>
                ${m?'<span style="color:#4ade80">Đạt tối đa</span>':`<span style="color:#fde047">Lên cấp: +${F((u+1)*d.incomePerTick)}/4s</span>`}
              </div>
              <button class="act-btn ${m?"btn-blue":"btn-gold"} btn-up-acc" data-aid="${d.id}" style="width:100%;" ${m?"disabled":""}>
                ${m?"✅ Kệ Đã Nâng Tối Đa":`${u===0?"🔓 Mở Quầy Phụ Kiện":"⬆️ Mở Rộng Kệ"} • ${F(g)}`}
              </button>
            </div>
          </div>
        `}).join("")}
    </div>
  `),(h=document.getElementById("btn-acc-restock"))==null||h.addEventListener("click",()=>{const d=Er(t);if(!(d<=0)){if(t.money<d){e.playWarn(),s(`⚠️ Cần ${F(d)} để nhập đầy 100% phôi phụ kiện!`);return}t.money-=d,t.dayPurchaseSpend=(t.dayPurchaseSpend||0)+d,t.accessoryStock=100,e.playPaymentOut(),i.gainExp&&i.gainExp(18,"Nhập phôi phụ kiện"),s("📦 Đã nhập đầy 100% phôi phụ kiện, quầy tiếp tục hái ra tiền!"),o(),Vl(i)}}),document.querySelectorAll(".btn-up-acc").forEach(d=>{d.addEventListener("click",()=>{const u=ur.find(v=>v.id===d.dataset.aid),m=Number(t.accessories[u.id])||0,g=Math.round(u.baseCost*Math.pow(1.65,m));if(t.money<g){e.playWarn(),s(`⚠️ Cần ${F(g)} để nâng cấp ${u.name}!`);return}t.money-=g,t.accessories[u.id]=m+1,e.playPaymentOut(),i.gainExp&&i.gainExp(35,"Nâng kệ phụ kiện"),s(`🎉 Đã nâng ${u.name} lên Cấp ${m+1}! Tiền lẻ nhảy tự động mỗi 4 giây!`),o(),Vl(i)})})}function Wl(i){En();const{state:t,sound:e,openModal:n,closeModal:s,showToast:o,refreshAllUI:r,autoPlaceOnFreeShelfOrNotify:a}=i;e.playClick();const l=uo(cu);let c=l.startBid,h="Hải Quan Khởi Điểm",d=!1,u=10,m=!1;const g=nr.map(()=>"Đang quan sát giá...");function v(){var f,y,_;n(`
      ${Ae("🔨","Sàn Đấu Giá Lô Hàng Hải Quan Độc Quyền","Đấu trí trực tiếp với 3 Ông chủ đối thủ để rinh Siêu Phẩm 24K / Gập 3 về tiệm!",t.money)}

      <div class="auction-arena">
        <!-- Bục Đèn Spotlight Trưng Bày Siêu Phẩm Hiếm -->
        <div class="auction-spotlight-stage">
          <span class="rarity-ribbon">👑 ${l.rarity}</span>
          <h3 style="font-size:18px;font-weight:900;color:#fff7d6;">${l.name}</h3>
          <div style="width:130px;height:205px;">
            ${md({model:l},[])}
          </div>
          <p style="font-size:12px;color:#cbd5e1;line-height:1.35;">${l.desc}</p>
          <div style="font-size:12px;color:#86efac;background:rgba(34,197,94,0.14);padding:5px 12px;border-radius:99px;">
            Giá bán thị trường ước tính: <strong>~${F(Math.round(l.baseValue*1.25))}</strong>
          </div>
        </div>

        <!-- Bảng Hô Giá Thời Gian Thực & 3 Đối Thủ NPC -->
        <div style="display:flex;flex-direction:column;justify-content:space-between;gap:10px;">
          <div class="lux-card" style="text-align:center;border-color:${d?"#4ade80":"#f59e0b"};padding:12px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:11.5px;font-weight:800;color:var(--muted);">GIÁ CAO NHẤT HIỆN TẠI</span>
              <span style="background:#dc2626;color:#fff;font-weight:900;font-size:12px;padding:2px 10px;border-radius:99px;" id="auc-timer">
                ⏱️ Gõ búa sau: ${u}s
              </span>
            </div>
            <div style="font-family:Montserrat,sans-serif;font-size:26px;font-weight:900;color:#fde047;margin:4px 0;" id="auc-bid-val">
              ${F(c)}
            </div>
            <div style="font-size:12.5px;font-weight:900;color:${d?"#4ade80":"#fbbf24"};" id="auc-leader">
              Người dẫn đầu: ${h}
            </div>
          </div>

          <div style="display:flex;flex-direction:column;gap:7px;">
            ${nr.map((x,C)=>`
              <div class="rival-row ${h===x.name?"leading":""}">
                <div style="width:46px;height:46px;flex-shrink:0;overflow:hidden;">
                  ${jn(x.role,h===x.name?"happy":d?"sweat":"normal").replace('class="chibi-svg','style="width:46px;height:46px;" class="chibi-svg')}
                </div>
                <div style="flex:1;">
                  <div style="font-size:12.5px;font-weight:900;">${x.name} <span style="font-size:10.5px;color:var(--muted);">(${x.style})</span></div>
                  <div style="font-size:11.5px;color:#fde68a;">"${g[C]}"</div>
                </div>
              </div>
            `).join("")}
          </div>

          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <button class="act-btn btn-blue" id="btn-bid-step1" ${m?"disabled":""}>
              🙋 Giơ Bảng +2.500K
            </button>
            <button class="act-btn btn-gold" id="btn-bid-step2" ${m?"disabled":""}>
              ⚡ Áp Đảo +6.000K
            </button>
          </div>
          <button class="act-btn btn-amber" id="btn-auc-new" style="padding:8px;">
            🔄 Đổi Lô Hải Quan Khác
          </button>
        </div>
      </div>
    `);const p=x=>{if(m)return;const C=c+x;if(t.money<C){e.playWarn(),o(`⚠️ Không đủ vốn để hô mức ${F(C)}!`);return}c=C,d=!0,h=`👑 ${t.ownerName} (Bạn)`,u=Math.max(u,5),e.playScanPing(),v()};(f=document.getElementById("btn-bid-step1"))==null||f.addEventListener("click",()=>p(2500)),(y=document.getElementById("btn-bid-step2"))==null||y.addEventListener("click",()=>p(6e3)),(_=document.getElementById("btn-auc-new"))==null||_.addEventListener("click",()=>Wl(i))}v(),oo=setInterval(()=>{if(!document.getElementById("auc-timer")){En();return}if(m)return;if(Math.random()<.52){const y=Math.floor(Math.random()*nr.length),_=nr[y],x=l.baseValue*_.maxFactor;if(c+2e3<=x&&h!==_.name){c+=2e3,h=_.name,d=!1,u=Math.max(u,5),g[y]=`Tôi trả ${F(c)}! Ai theo nổi không?!`,e.playClick(),v();return}else c>=x&&(g[y]="Giá căng quá rồi, tôi xin nhường!")}if(u-=1,u<=0){if(m=!0,En(),d&&t.money>=c){t.money-=c,t.stats.auctionsWon=(t.stats.auctionsWon||0)+1;const y={uid:uu(),modelId:l.id,model:l,defects:[],discovered:[],costPaid:c,shelfTimer:0};t.inventory.unshift(y),e.playPaymentOut(),i.gainExp&&i.gainExp(90,"Thắng đấu giá Hải Quan"),s(),o(`🔨 THẮNG ĐẤU GIÁ! Đã rinh siêu phẩm ${l.name} với giá ${F(c)}!`),a(y),r()}else e.playWarn(),o(`🔨 Phiên đấu giá khép lại! ${h} đã mua mất lô hàng này.`),v();return}const f=document.getElementById("auc-timer");f&&(f.textContent=`⏱️ Gõ búa sau: ${u}s`)},1e3)}function cs(i,t="offers"){var d,u,m;En();const{state:e,sound:n,openModal:s,showToast:o,refreshAllUI:r,calcRetailPrice:a}=i;n.playClick(),(!e.installmentOffers||e.installmentOffers.length===0)&&ka(e);const l=[];e.inventory.forEach(g=>{g.defects.length===0&&l.push({phone:g,loc:"Kho"})}),e.shelves.forEach((g,v)=>{g&&g.defects.length===0&&l.push({phone:g,shelfIdx:v,loc:`Kệ #${v+1}`})});const c=e.installments||[],h=c.filter(g=>g.isLate).length;s(`
    ${Ae("💳"," Trung Tâm Tài Chính Trả Góp & Sổ Công Nợ","Bán máy trả góp hưởng lãi suất cao (+28% ~ +48%), kiểm tra điểm tín dụng CIC & thu hồi nợ trễ hạn!",e.money)}

    <div style="display:flex;justify-content:space-between;align-items:center;">
      <div class="lux-tabs">
        <button class="lux-tab ${t==="offers"?"active":""}" id="tab-inst-offers">📝 Hồ Sơ Xin Trả Góp (${e.installmentOffers.length})</button>
        <button class="lux-tab ${t==="ledger"?"active":""}" id="tab-inst-ledger">📖 Sổ Thu Công Nợ (${c.length})${h>0?` • ⚠️ ${h} Trễ`:""}</button>
      </div>
      ${t==="offers"?'<button class="act-btn btn-blue" id="btn-refresh-offers" style="padding:7px 13px;">🔄 Đổi Hồ Sơ Mới</button>':""}
    </div>

    ${t==="offers"?`
      ${l.length===0?`
        <div class="lux-card" style="text-align:center;padding:24px;color:var(--muted);">
          Cần có ít nhất <strong>1 máy Zin 100%</strong> trong Kho hoặc Tủ Kính để lập hợp đồng bàn giao máy trả góp cho khách!
        </div>
      `:`
        <div class="lux-grid-3">
          ${e.installmentOffers.map((g,v)=>{const p=l[v%l.length],f=a(p.phone),y=Math.round(f*(1+g.interestBonus)/100)*100,_=Math.round(y*.35/50)*50,x=Math.round((y-_)/3/50)*50;return`
              <div class="lux-card">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                    <span style="font-weight:900;font-size:14px;">${g.customerName}</span>
                    <span style="background:${g.gradeColor};color:#0b0b0d;font-weight:900;font-size:10.5px;padding:2px 9px;border-radius:99px;">
                      CIC Hạng ${g.creditGrade}
                    </span>
                  </div>
                  <div style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">${g.title} • Rủi ro trễ: ${Math.round(g.lateChance*100)}%</div>
                  <div style="background:rgba(0,0,0,0.32);border-radius:12px;padding:9px;font-size:12px;display:flex;flex-direction:column;gap:4px;">
                    <div>📱 Máy chọn: <strong style="color:#7dd3fc">${p.phone.model.name}</strong></div>
                    <div>💵 Tổng hợp đồng: <strong style="color:#4ade80">${F(y)}</strong> (+${Math.round(g.interestBonus*100)}%)</div>
                    <div>🪙 Trả trước ngay: <strong style="color:var(--gold-bright)">${F(_)}</strong></div>
                    <div>📅 Góp 3 kỳ tiếp: <strong>${F(x)} / kỳ</strong></div>
                  </div>
                </div>
                <button class="act-btn btn-gold btn-sign-inst" data-oidx="${v}" data-pidx="${v%l.length}">
                  ✍️ Ký Duyệt & Giao Máy
                </button>
              </div>
            `}).join("")}
        </div>
      `}
    `:`
      <div style="display:flex;flex-direction:column;gap:9px;">
        ${c.length===0?`
          <div class="lux-card" style="text-align:center;padding:24px;color:var(--muted);">
            Hiện chưa có hợp đồng công nợ nào đang thu. Hãy duyệt hồ sơ ở tab bên cạnh để hưởng lãi suất trả góp!
          </div>
        `:c.map(g=>`
          <div class="lux-card" style="flex-direction:row;align-items:center;border-color:${g.isLate?"#ef4444":"rgba(212,176,106,0.32)"};">
            <div style="flex:1;">
              <div style="font-weight:900;font-size:14px;">
                ${g.customerName} — <span style="color:#7dd3fc">${g.phoneName}</span>
                ${g.isLate?'<span style="background:#ef4444;color:#fff;font-size:10px;padding:2px 8px;border-radius:99px;margin-left:6px;">⚠️ ĐANG TRỄ HẠN!</span>':""}
              </div>
              <div style="font-size:12px;color:var(--muted);margin-top:3px;">
                Đã thu: <strong style="color:#4ade80">${g.paidTerms}/3 kỳ</strong> • Mỗi kỳ: <strong>${F(g.perTerm)}</strong> • Còn nợ: <strong style="color:#fde047">${F((3-g.paidTerms)*g.perTerm)}</strong>
              </div>
            </div>
            ${g.isLate?`
              <button class="act-btn btn-red btn-collect-late" data-cid="${g.id}">
                📞 Gọi Đòi Nợ + Phạt (${F(Math.round(g.perTerm*1.15))})
              </button>
            `:`
              <span style="font-size:11.5px;font-weight:800;color:#4ade80;">⏳ Tự thu kỳ tới...</span>
            `}
          </div>
        `).join("")}
      </div>
    `}
  `),(d=document.getElementById("tab-inst-offers"))==null||d.addEventListener("click",()=>cs(i,"offers")),(u=document.getElementById("tab-inst-ledger"))==null||u.addEventListener("click",()=>cs(i,"ledger")),(m=document.getElementById("btn-refresh-offers"))==null||m.addEventListener("click",()=>{ka(e),cs(i,"offers")}),document.querySelectorAll(".btn-sign-inst").forEach(g=>{g.addEventListener("click",()=>{var E;const v=e.installmentOffers[Number(g.dataset.oidx)],p=l[Number(g.dataset.pidx)];if(!v||!p)return;const f=Number((E=e.marketing)==null?void 0:E.vip_lounge_card)||0,y=f>=1?.06:0,_=f>=3?.2:f>=1?.5:1,x=a(p.phone),C=Math.round(x*(1+v.interestBonus+y)/100)*100,T=Math.round(C*.35/50)*50,A=Math.round((C-T)/3/50)*50;typeof p.shelfIdx=="number"?e.shelves[p.shelfIdx]=null:e.inventory=e.inventory.filter(b=>b.uid!==p.phone.uid),e.money+=T,e.revenue+=T,e.stats.installmentsSigned=(e.stats.installmentsSigned||0)+1,e.installments.unshift({id:"inst_"+uu(),customerName:v.customerName,phoneName:p.phone.model.name,perTerm:A,paidTerms:0,lateChance:v.lateChance*_,isLate:!1,timer:0}),e.installmentOffers.splice(Number(g.dataset.oidx),1),e.installmentOffers.length===0&&ka(e),n.playCash(),i.gainExp&&i.gainExp(45,"Ký hợp đồng trả góp"),o(`💳 Đã ký hợp đồng trả góp! Nhận ngay tiền cọc ${F(T)}!`),r(),cs(i,"ledger")})}),document.querySelectorAll(".btn-collect-late").forEach(g=>{g.addEventListener("click",()=>{const v=e.installments.find(f=>f.id===g.dataset.cid);if(!v)return;const p=Math.round(v.perTerm*1.15/50)*50;v.isLate=!1,v.paidTerms+=1,e.money+=p,e.revenue+=p,v.paidTerms>=3&&(e.installments=e.installments.filter(f=>f.id!==v.id)),n.playCash(),i.gainExp&&i.gainExp(22,"Thu nợ trả góp"),o(`📞 Đã nhắc nợ thành công ${v.customerName}! Thu về ${F(p)} (kèm phí trễ hạn)!`),r(),cs(i,"ledger")})})}function ka(i){const t=["Tuấn Anh SV","Ngọc Mai Office","Hoàng Gamer","Khánh Công Nghệ","Thảo Kế Toán","Huy Shipper"];i.installmentOffers=Array.from({length:3},()=>({...uo(ty),customerName:uo(t)}))}function ci(i,t="staff",e=null){var C,T,A;En();const{state:n,sound:s,openModal:o,closeModal:r,showToast:a,refreshAllUI:l,triggerThiefEvent:c}=i;s.playClick(),n.staff=n.staff||{},n.security=n.security||{},n.stats=n.stats||{},e==="guard"&&(t="security");const h=ds.filter(E=>(Number(n.staff[E.id])||0)>0).length,d=Number(n.security.guard)||0,u=h+(d>0?1:0),m=Number(n.staff.sales)||0,g=Number(n.staff.promoter)||0,v=Number(n.staff.accountant)||0,p=m*35,f=Math.round(m*3.3+(v===3?14:v===2?9:v===1?5:0)+(d>=3?5:0)),y=g===3?70:g===2?45:g===1?25:0,_=[(n.staff.tech||0)>0?"Sửa Kho":null,(n.staff.streamer||0)>0?"Live":null,(n.staff.appraiser||0)>=2?"Thu Cũ":null,(n.staff.accountant||0)>0?"Thu Nợ":null].filter(Boolean),x=[...ds.map(E=>{const b=Number(n.staff[E.id])||0;return`
        <button class="station-node-btn ${b>0?"active-staff":""}" data-jump-staff="${E.id}"
                style="${b>0?`border-color:${E.deptColor};`:""}"
                title="${E.name} (${E.station})">
          <i class="station-dot"></i>
          <span>${E.icon} ${E.shortName}</span>
          <b style="color:${b>0?"#fde047":"#64748b"}">${b>0?`C.${b}`:"+"}</b>
        </button>
      `}),`
      <button class="station-node-btn ${d>0?"active-staff":""}" data-jump-staff="guard"
              style="${d>0?"border-color:#38bdf8;":""}"
              title="Chú Bảo Vệ Thép (Cổng An Ninh)">
        <i class="station-dot"></i>
        <span>👮 Bảo Vệ</span>
        <b style="color:${d>0?"#fde047":"#64748b"}">${d>0?`C.${d}`:"+"}</b>
      </button>
    `].join("");if(o(`
    ${Ae("👔","Học Viện Nhân Sự & Trung Tâm An Ninh 3D","Chiêu mộ đội ngũ 6 chuyên viên tự động hóa toàn diện Showroom 3D & hệ thống bảo vệ chống trộm!",n.money)}

    <!-- SƠ ĐỒ VỊ TRÍ ĐỘI NGŨ SHOWROOM 3D & TỔNG HỢP HIỆU SUẤT -->
    <div class="staff-command-board">
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:11px;font-weight:900;color:var(--gold-bright);">🗺️ SƠ ĐỒ VỊ TRÍ TRỰC SHOWROOM 3D (Bấm để xem nhanh)</span>
          <span style="font-size:11px;font-weight:900;color:#4ade80;">Đang trực: ${u}/7 Vị trí</span>
        </div>
        <div class="staff-floorplan-pills">
          ${x}
        </div>
      </div>

      <div class="staff-synergy-grid">
        <div class="synergy-chip">
          <small>⚡ Tốc Độ & Giá Kệ</small>
          <strong style="color:#5eead4;">+${p}% tốc • +${f}% giá</strong>
        </div>
        <div class="synergy-chip">
          <small>👣 Hút Khách Mặt Tiền</small>
          <strong style="color:#fb923c;">+${y}% khách ${g>=2?`• VIP +${g===3?15:8}%`:""}</strong>
        </div>
        <div class="synergy-chip" style="grid-column:span 2;">
          <small>🤖 Dây Chuyền Tự Động Đang Chạy</small>
          <strong style="color:#c4b5fd;">${_.length>0?_.join(" • "):"Chưa kích hoạt tự động hóa"}</strong>
        </div>
      </div>
    </div>

    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <div class="lux-tabs" style="margin-bottom:0;">
        <button class="lux-tab ${t==="staff"?"active":""}" id="tab-hr-staff">👔 Đội Ngũ 6 Chuyên Viên (${h}/6)</button>
        <button class="lux-tab ${t==="security"?"active":""}" id="tab-hr-sec">🚨 Camera AI & Bảo Vệ (${d>0?"Đã có BV":"Chưa thuê BV"})</button>
      </div>
      ${t==="security"?'<button class="act-btn btn-red" id="btn-test-thief" style="padding:6px 13px;font-size:12px;">🚨 Diễn Tập Thử Bắt Trộm</button>':'<span style="font-size:11px;color:var(--muted);">💡 Nhân viên đã tuyển sẽ xuất hiện & làm việc thật trong Showroom 3D!</span>'}
    </div>

    ${t==="staff"?`
      <div class="staff-roster-grid" id="staff-roster-grid">
        ${ds.map(E=>{const b=Number(n.staff[E.id])||0,w=b>=E.maxLevel,R=w?0:E.upgradeCosts[b],B=Number(n.stats[E.kpiKey])||0,N=E.isMoneyKpi?F(B):`${B}`,O=E.levelBadges&&E.levelBadges[b]||[],q=!w&&E.levelBadges&&E.levelBadges[b+1]||[];return`
            <div class="staff-pro-card ${b>0?"hired":""} ${e===E.id?"focused-card":""}"
                 id="staff-card-${E.id}"
                 style="border-color:${b>0?E.deptColor+"aa":"rgba(212,176,106,0.22)"}">
              <div class="spc-avatar-col" style="border-color:${E.deptColor}55;">
                <span class="spc-status-pill ${b>0?"on":"off"}">${b>0?`🟢 Cấp ${b}/3`:"⚪ Chưa thuê"}</span>
                ${jn(E.id,b>0?"happy":"normal")}
                <span class="spc-station-lbl">📍 ${E.station}</span>
              </div>

              <div class="spc-info-col">
                <div>
                  <div class="spc-top-line">
                    <span class="spc-dept-tag" style="background:${E.deptColor}28;color:${E.deptColor};border:1px solid ${E.deptColor}77;">
                      ${E.icon} ${E.dept}
                    </span>
                    ${b>0?`<span class="spc-kpi-tag">📊 ${E.kpiLabel}: ${N} • 💸 ${F([0,1450,2950,4800][b])}/ngày</span>`:'<span class="spc-kpi-tag" style="color:#fca5a5;">💸 Lương C.1: 1.450K/ngày</span>'}
                  </div>

                  <div style="display:flex;justify-content:space-between;align-items:center;margin-top:4px;">
                    <h4 style="font-size:14.5px;font-weight:900;color:#fffbeb;">${E.name}</h4>
                    ${b>0?Oi(b,E.maxLevel):""}
                  </div>

                  <div class="spc-stat-badges" style="margin-top:5px;">
                    ${O.map(W=>`<span class="spc-stat-chip">${W}</span>`).join("")}
                  </div>

                  <p style="font-size:11.5px;color:var(--ivory);margin-top:6px;line-height:1.38;">${E.descLevels[b]}</p>
                  ${!w&&q.length>0?`
                    <div class="spc-next-preview" style="margin-top:5px;">
                      ⬆ Cấp ${b+1}: ${q.join(" • ")}
                    </div>
                  `:""}
                </div>

                <button class="act-btn ${w?"btn-blue":"btn-gold"} btn-up-staff" data-sid="${E.id}" style="width:100%;padding:7px 10px;" ${w?"disabled":""}>
                  ${w?"✅ Đã Đạt Cấp Tối Đa (Chuyên Gia)":`${b===0?"🤝 Tuyển Vào Vị Trí":`⬆️ Đào Tạo Cấp ${b+1}`} • ${F(R)}`}
                </button>
              </div>
            </div>
          `}).join("")}
      </div>
    `:`
      <div class="lux-grid-2">
        ${jh.map(E=>{const b=Number(n.security[E.id])||0,w=b>=E.maxLevel,R=w?0:E.costs[b],B=E.id==="guard";return`
            <div class="lux-card ${e===E.id?"focused-card":""}" style="border-color:${b>0?"#38bdf8aa":"rgba(212,176,106,0.28)"}">
              <div>
                <div class="lux-card-top">
                  <div class="lux-art-orb" style="width:74px;height:74px;font-size:36px;">
                    ${B?jn("guard",b>0?"happy":"normal").replace('class="chibi-svg','style="width:68px;height:68px;" class="chibi-svg'):E.icon}
                  </div>
                  <div>
                    <span class="lux-tag-pill">${b>0?`🟢 Đang trực Cấp ${b}/${E.maxLevel}`:"⚪ Chưa trang bị"}</span>
                    <h4 style="font-size:16px;font-weight:900;margin-top:3px;">${E.name}</h4>
                    ${Oi(b,E.maxLevel)}
                  </div>
                </div>
                <p style="font-size:12.5px;color:var(--ivory);margin-top:10px;line-height:1.45;">${E.descLevels[b]}</p>
                ${w?"":`<p style="font-size:11.5px;color:#7dd3fc;margin-top:6px;">⬆ Cấp ${b+1}: ${E.descLevels[b+1]}</p>`}
              </div>
              <button class="act-btn ${w?"btn-blue":"btn-gold"} btn-up-sec" data-secid="${E.id}" ${w?"disabled":""}>
                ${w?"✅ An Ninh Tối Đa":`${b===0?B?"🤝 Thuê Chú Bảo Vệ":"🛡️ Lắp Camera AI":`⬆️ Nâng Cấp ${b+1}`} • ${F(R)}`}
              </button>
            </div>
          `}).join("")}
      </div>
    `}
  `),e&&t==="staff"){const E=document.getElementById(`staff-card-${e}`);E==null||E.scrollIntoView({behavior:"smooth",block:"nearest"})}(C=document.getElementById("tab-hr-staff"))==null||C.addEventListener("click",()=>ci(i,"staff")),(T=document.getElementById("tab-hr-sec"))==null||T.addEventListener("click",()=>ci(i,"security")),document.querySelectorAll("[data-jump-staff]").forEach(E=>{E.addEventListener("click",()=>{const b=E.dataset.jumpStaff;b==="guard"?ci(i,"security","guard"):ci(i,"staff",b)})}),(A=document.getElementById("btn-test-thief"))==null||A.addEventListener("click",()=>{r(),c(!0)}),document.querySelectorAll(".btn-up-staff").forEach(E=>{E.addEventListener("click",()=>{const b=ds.find(B=>B.id===E.dataset.sid);if(!b)return;const w=Number(n.staff[b.id])||0,R=b.upgradeCosts[w];if(n.money<R){s.playWarn(),a(`⚠️ Cần ${F(R)} để chiêu mộ / đào tạo ${b.shortName}!`);return}n.money-=R,n.staff[b.id]=w+1,s.playPaymentOut(),i.gainExp&&i.gainExp(50,"Đào tạo nhân sự"),a(`${b.icon} ${w===0?`Đã tuyển ${b.name} vào vị trí ${b.station} 3D!`:`Đã đào tạo ${b.shortName} lên Cấp ${w+1}!`}`),l(),ci(i,"staff",b.id)})}),document.querySelectorAll(".btn-up-sec").forEach(E=>{E.addEventListener("click",()=>{const b=jh.find(B=>B.id===E.dataset.secid);if(!b)return;const w=Number(n.security[b.id])||0,R=b.costs[w];if(n.money<R){s.playWarn(),a(`⚠️ Cần ${F(R)} để trang bị ${b.name}!`);return}n.money-=R,n.security[b.id]=w+1,s.playPaymentOut(),i.gainExp&&i.gainExp(45,"Trang bị an ninh"),a(`🛡️ Đã nâng ${b.name} lên Cấp ${w+1}!`),l(),ci(i,"security",b.id)})})}function hs(i,t="cat"){var u,m,g,v;En();const{state:e,sound:n,openModal:s,showToast:o,refreshAllUI:r,petLuckyCat:a}=i;n.playClick();const l=e.luckyCatLevel||1,c=gi[l-1],h=gi[l]||null,d=Math.max(0,Math.ceil(((e.lastCatPetAt||0)+18e3-Date.now())/1e3));s(`
    ${Ae("🐱","Linh Vật Mèo Mướp Thần Tài & Thành Tựu Ông Chủ","Xoa đầu Mèo Mướp trên quầy lấy lộc may mắn và hoàn thành mốc Thành Tựu nhận thưởng lớn!",e.money)}

    <div class="lux-tabs">
      <button class="lux-tab ${t==="cat"?"active":""}" id="tab-mc-cat">🐾 Mèo Mướp Thần Tài (Cấp ${l})</button>
      <button class="lux-tab ${t==="ach"?"active":""}" id="tab-mc-ach">🏆 Nhiệm Vụ & Thành Tựu (${e.claimedAchievements.length}/${fr.length})</button>
    </div>

    ${t==="cat"?`
      <div style="display:grid;grid-template-columns:250px 1fr;gap:18px;align-items:center;">
        <div class="lux-card" style="align-items:center;text-align:center;">
          ${ey(l)}
          <div style="font-weight:900;color:var(--gold-bright);font-size:15px;">${c.name}</div>
          ${Oi(l,5)}
          <button class="act-btn btn-gold" id="btn-pet-cat-modal" style="width:100%;margin-top:6px;" ${d>0?"disabled":""}>
            ${d>0?`⏳ Hồi lộc sau ${d}s`:`🐾 Xoa Đầu Nhận +${F(c.tapGold)}`}
          </button>
        </div>

        <div class="lux-card" style="height:100%;">
          <div>
            <span class="lux-tag-pill">Hiệu ứng Phong Thủy đang kích hoạt</span>
            <h4 style="font-size:17px;font-weight:900;margin:4px 0 10px;">${c.desc}</h4>
            <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;margin-bottom:14px;">
              <div style="background:rgba(0,0,0,0.3);padding:10px;border-radius:12px;">
                <small style="color:var(--muted);display:block;">Lộc xoa đầu</small>
                <strong style="color:#fde047;font-size:15px;">+${F(c.tapGold)}</strong>
              </div>
              <div style="background:rgba(0,0,0,0.3);padding:10px;border-radius:12px;">
                <small style="color:var(--muted);display:block;">Tốc độ khách vào</small>
                <strong style="color:#4ade80;font-size:15px;">+${Math.round(c.speedBoost*100)}%</strong>
              </div>
              <div style="background:rgba(0,0,0,0.3);padding:10px;border-radius:12px;">
                <small style="color:var(--muted);display:block;">Tỷ lệ Đại Gia VIP</small>
                <strong style="color:#38bdf8;font-size:15px;">+${Math.round(c.vipBoost*100)}%</strong>
              </div>
            </div>
            ${h?`
              <div style="background:rgba(212,176,106,0.1);border:1px dashed var(--gold);border-radius:12px;padding:10px;font-size:12.5px;color:#fde68a;">
                ✨ <strong>Cấp ${h.level} (${h.name}):</strong> ${h.desc}
              </div>
            `:'<div style="color:#4ade80;font-weight:900;">🌟 Mèo Mướp đã hóa Thần Miêu Hoàng Kim cấp tối đa!</div>'}
          </div>

          ${h?`
            <button class="act-btn btn-gold" id="btn-upgrade-cat">
              ⬆️ Tiến Hóa Lên Cấp ${h.level} • ${F(h.cost)}
            </button>
          `:""}
        </div>
      </div>
    `:`
      <div class="lux-grid-4">
        ${fr.map(p=>{const f=p.stat==="revenue"?e.revenue:e.stats[p.stat]||0,y=Math.min(100,Math.round(f/p.goal*100)),_=f>=p.goal,x=e.claimedAchievements.includes(p.id);return`
            <div class="lux-card" style="padding:12px 14px;border-color:${_&&!x?"#fde047":"rgba(212,176,106,0.28)"}">
              <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;">
                <div style="display:flex;gap:10px;align-items:center;">
                  <div class="lux-art-orb" style="width:46px;height:46px;font-size:22px;">${p.icon}</div>
                  <div>
                    <div style="font-weight:900;font-size:14px;">${p.title}</div>
                    <div style="font-size:11.5px;color:var(--muted);">${p.desc}</div>
                  </div>
                </div>
                <span style="color:#4ade80;font-weight:900;font-size:12px;white-space:nowrap;">+${F(p.rewardMoney)}</span>
              </div>

              <div>
                <div class="shelf-progress-mini" style="height:6px;margin-bottom:8px;">
                  <i style="width:${y}%"></i>
                </div>
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span style="font-size:11px;color:var(--muted);">Tiến độ: ${p.stat==="revenue"?F(f):f} / ${p.stat==="revenue"?F(p.goal):p.goal}</span>
                  <button class="act-btn ${x?"btn-blue":_?"btn-gold":"btn-amber"} btn-claim-ach"
                          data-achid="${p.id}" style="padding:5px 12px;font-size:11.5px;" ${!_||x?"disabled":""}>
                    ${x?"✓ Đã Nhận":_?"🎁 Nhận Thưởng":"Đang làm"}
                  </button>
                </div>
              </div>
            </div>
          `}).join("")}
      </div>
    `}
  `),(u=document.getElementById("tab-mc-cat"))==null||u.addEventListener("click",()=>hs(i,"cat")),(m=document.getElementById("tab-mc-ach"))==null||m.addEventListener("click",()=>hs(i,"ach")),(g=document.getElementById("btn-pet-cat-modal"))==null||g.addEventListener("click",()=>{a(),hs(i,"cat")}),(v=document.getElementById("btn-upgrade-cat"))==null||v.addEventListener("click",()=>{if(h){if(e.money<h.cost){n.playWarn(),o(`⚠️ Cần ${F(h.cost)} để nâng cấp ${h.name}!`);return}e.money-=h.cost,e.luckyCatLevel=h.level,n.playPaymentOut(),i.gainExp&&i.gainExp(55,"Tiến hóa Mèo Mướp"),o(`🐱 Meow! Linh vật đã tiến hóa thành "${h.name}"!`),r(),hs(i,"cat")}}),document.querySelectorAll(".btn-claim-ach").forEach(p=>{p.addEventListener("click",()=>{const f=fr.find(y=>y.id===p.dataset.achid);!f||e.claimedAchievements.includes(f.id)||(e.claimedAchievements.push(f.id),e.money+=f.rewardMoney,n.playCash(),i.gainExp&&i.gainExp(45,"Nhận thưởng thành tựu"),o(`🏆 Hoàn thành "${f.title}"! Nhận thưởng +${F(f.rewardMoney)}!`),r(),hs(i,"ach"))})})}function Vn(i,t="tiers"){var u,m,g,v;En();const{state:e,sound:n,openModal:s,showToast:o,refreshAllUI:r,showroom:a}=i;n.playClick(),e.decor=e.decor||{},e.techGear=e.techGear||{},e.marketing=e.marketing||{};const l=La.filter(p=>!!e.decor[p.id]).length,c=Pa.reduce((p,f)=>p+(Number(e.techGear[f.id])||0),0),h=Ra.reduce((p,f)=>p+(Number(e.marketing[f.id])||0),0);let d="";t==="tiers"?d=`
      <div class="upgrade-tiers-grid">
        ${Ze.map(p=>{const f=e.tier===p.tier,y=e.tier>p.tier,_=p.tier===e.tier+1,x=fs[p.tier]||fs[1],C=(Number(e.level)||1)>=x.minLv,T=(Number(e.rep)||4.5)>=x.minRep,A=_&&C&&T;return`
            <div class="tier-arch-card ${f?"current-tier":""}" style="border-color:${f?p.themeColor:"rgba(212,176,106,0.24)"}">
              <div>
                <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
                  <span style="font-size:11px;font-weight:900;color:${p.themeColor};">ĐỜI ${p.tier} / 5</span>
                  <span style="font-size:10.5px;font-weight:900;color:#86efac;">${p.priceBonus>0?`+${Math.round(p.priceBonus*100)}% Giá bán`:"Khởi điểm"}</span>
                </div>
                <div class="tier-arch-preview">
                  ${ny(p.tier)}
                </div>
                <h4 style="font-size:14.5px;font-weight:900;margin:8px 0 2px;color:#fffbeb;">${p.name}</h4>
                <span class="tier-style-chip" style="color:${p.themeColor};border:1px solid ${p.themeColor}55;">🎨 ${p.styleTag}</span>
                <div style="font-size:11.5px;color:#7dd3fc;margin:7px 0 4px;font-weight:800;">
                  📱 ${p.shelfSlots} Bàn Kính 3D • 👑 VIP ${Math.round(p.vipChance*100)}% • 🏢 Thuê ${F(x.dailyRent)}/ngày
                </div>
                ${p.tier>1?`
                  <div style="font-size:10.5px;font-weight:800;margin-bottom:4px;color:${C&&T?"#4ade80":"#fbbf24"};">
                    🔑 Điều kiện: Ông Chủ LV.${x.minLv}+ & Uy tín ${x.minRep.toFixed(1)}★
                  </div>
                `:""}
                <p style="font-size:11.5px;color:var(--muted);line-height:1.38;">${p.desc}</p>
              </div>
              <button class="act-btn ${f||y?"btn-green":A?"btn-gold":"btn-blue"} btn-buy-tier"
                      data-tier="${p.tier}" style="width:100%;" ${_?"":"disabled"}>
                ${y?"✓ Đã Vượt Qua":f?"★ Kiến Trúc Đang Dùng":_?C?T?`🚀 Lên Đời ${p.tier} (${F(p.upgradeCost)})`:`🔒 Cần Uy Tín ${x.minRep.toFixed(1)}★`:`🔒 Cần Ông Chủ LV.${x.minLv}`:`Mở Đời ${p.tier-1} trước`}
              </button>
            </div>
          `}).join("")}
      </div>
    `:t==="decor"?d=`
      <div class="upgrade-scroll-grid">
        ${La.map(p=>{const f=!!e.decor[p.id];return`
            <div class="lux-card" style="border-color:${f?"#4ade80":p.color+"66"};padding:13px 15px;">
              <div>
                <div class="lux-card-top">
                  <div class="lux-art-orb" style="font-size:32px;border-color:${p.color};">${p.icon}</div>
                  <div style="flex:1;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
                      <span class="lux-tag-pill" style="color:${p.color};border-color:${p.color}66;">${p.tag}</span>
                      <span class="decor-3d-pill">🧊 Hiện vật 3D</span>
                    </div>
                    <h4 style="font-size:15px;font-weight:900;margin-top:4px;">${p.name}</h4>
                  </div>
                </div>
                <p style="font-size:12px;color:var(--ivory);margin-top:9px;line-height:1.42;">${p.desc}</p>
              </div>
              <button class="act-btn ${f?"btn-green":"btn-gold"} btn-buy-decor" data-did="${p.id}" ${f?"disabled":""}>
                ${f?"✅ Đã Lắp Đặt Trong Showroom 3D":`✨ Lắp Đặt Ngay • ${F(p.cost)}`}
              </button>
            </div>
          `}).join("")}
      </div>
    `:t==="tech"?d=`
      <div class="upgrade-scroll-grid">
        ${Pa.map(p=>{const f=Number(e.techGear[p.id])||0,y=f>=p.maxLevel,_=y?0:p.costs[f];return`
            <div class="lux-card" style="border-color:${p.color}55;padding:13px 15px;">
              <div>
                <div class="lux-card-top">
                  <div class="lux-art-orb" style="font-size:32px;border-color:${p.color};">${p.icon}</div>
                  <div>
                    <span class="lux-tag-pill">Công nghệ Cấp ${f}/${p.maxLevel}</span>
                    <h4 style="font-size:15px;font-weight:900;margin-top:3px;">${p.name}</h4>
                    ${Oi(f,p.maxLevel)}
                  </div>
                </div>
                <p style="font-size:12px;color:var(--ivory);margin-top:8px;line-height:1.4;">${p.descLevels[f]}</p>
                ${y?"":`<p style="font-size:11.5px;color:#86efac;margin-top:5px;">⬆ Nâng cấp: ${p.descLevels[f+1]}</p>`}
              </div>
              <button class="act-btn ${y?"btn-blue":"btn-gold"} btn-buy-tech" data-tid="${p.id}" ${y?"disabled":""}>
                ${y?"✅ Công Nghệ Tối Đa":`🔬 Nâng Cấp ${f+1} • ${F(_)}`}
              </button>
            </div>
          `}).join("")}
      </div>
    `:d=`
      <div class="upgrade-scroll-grid">
        ${Ra.map(p=>{const f=Number(e.marketing[p.id])||0,y=f>=p.maxLevel,_=y?0:p.costs[f];return`
            <div class="lux-card" style="border-color:${p.color}55;padding:13px 15px;">
              <div>
                <div class="lux-card-top">
                  <div class="lux-art-orb" style="font-size:32px;border-color:${p.color};">${p.icon}</div>
                  <div>
                    <div style="display:flex;align-items:center;gap:6px;">
                      <span class="lux-tag-pill">Chiến dịch Cấp ${f}/${p.maxLevel}</span>
                      ${p.id==="street_billboard"?'<span class="decor-3d-pill">🏙️ Biển 3D Ngoài Phố</span>':""}
                    </div>
                    <h4 style="font-size:15px;font-weight:900;margin-top:3px;">${p.name}</h4>
                    ${Oi(f,p.maxLevel)}
                  </div>
                </div>
                <p style="font-size:12px;color:var(--ivory);margin-top:8px;line-height:1.4;">${p.descLevels[f]}</p>
                ${y?"":`<p style="font-size:11.5px;color:#fde047;margin-top:5px;">⬆ Nâng cấp: ${p.descLevels[f+1]}</p>`}
              </div>
              <button class="act-btn ${y?"btn-blue":"btn-gold"} btn-buy-mkt" data-mid="${p.id}" ${y?"disabled":""}>
                ${y?"✅ Thương Hiệu Đỉnh Cao":`📣 Triển Khai Cấp ${f+1} • ${F(_)}`}
              </button>
            </div>
          `}).join("")}
      </div>
    `,s(`
    ${Ae("🏛️","Trung Tâm Kiến Trúc & Nâng Cấp Đế Chế","Lột xác diện mạo 5 Đời Showroom 3D, sắm Nội Thất 3D hiện vật, Đồ Nghề AI & Biển Quảng Cáo Đại Lộ!",e.money)}

    <div class="lux-tabs" style="margin-bottom:12px;flex-wrap:wrap;">
      <button class="lux-tab ${t==="tiers"?"active":""}" id="tab-up-tiers">🏛️ Mặt Bằng 5 Đời (Đời ${e.tier}/5)</button>
      <button class="lux-tab ${t==="decor"?"active":""}" id="tab-up-decor">✨ Nội Thất 3D (${l}/6)</button>
      <button class="lux-tab ${t==="tech"?"active":""}" id="tab-up-tech">🔬 Đồ Nghề & Sỉ (${c}/12)</button>
      <button class="lux-tab ${t==="marketing"?"active":""}" id="tab-up-mkt">📣 Marketing & Biển Phố (${h}/12)</button>
    </div>

    ${d}
  `),(u=document.getElementById("tab-up-tiers"))==null||u.addEventListener("click",()=>Vn(i,"tiers")),(m=document.getElementById("tab-up-decor"))==null||m.addEventListener("click",()=>Vn(i,"decor")),(g=document.getElementById("tab-up-tech"))==null||g.addEventListener("click",()=>Vn(i,"tech")),(v=document.getElementById("tab-up-mkt"))==null||v.addEventListener("click",()=>Vn(i,"marketing")),document.querySelectorAll(".btn-buy-tier").forEach(p=>{p.addEventListener("click",()=>{const f=Ze.find(_=>_.tier===Number(p.dataset.tier));if(!f)return;const y=fs[f.tier]||fs[1];if((Number(e.level)||1)<y.minLv){n.playWarn(),o(`🔒 Cần đạt Cấp Độ Ông Chủ LV.${y.minLv} để mở khóa ${f.name}!`);return}if((Number(e.rep)||4.5)<y.minRep){n.playWarn(),o(`🔒 Cần đạt Uy tín tối thiểu ${y.minRep.toFixed(1)} ★ để khai trương ${f.name}!`);return}if(e.money<f.upgradeCost){n.playWarn(),o(`⚠️ Chưa đủ vốn! Cần ${F(f.upgradeCost)} để lên ${f.name}.`);return}for(e.money-=f.upgradeCost,e.tier=f.tier;e.shelves.length<f.shelfSlots;)e.shelves.push(null);n.playPaymentOut(),i.gainExp&&i.gainExp(150,"Nâng đời Showroom"),a&&a.buildTierRoom(e.tier),r(),o(`🏛️ LỘT XÁC KIẾN TRÚC! Đã khai trương ${f.name} (${f.styleTag})!`),Vn(i,"tiers")})}),document.querySelectorAll(".btn-buy-decor").forEach(p=>{p.addEventListener("click",()=>{const f=La.find(y=>y.id===p.dataset.did);if(!(!f||e.decor[f.id])){if(e.money<f.cost){n.playWarn(),o(`⚠️ Cần ${F(f.cost)} để lắp đặt ${f.name}!`);return}e.money-=f.cost,e.decor[f.id]=!0,n.playPaymentOut(),i.gainExp&&i.gainExp(55,"Sắm nội thất 3D"),a&&a.syncInteriorDecor(e.decor),r(),o(`✨ Đã lắp đặt "${f.name}" vào thẳng không gian Showroom 3D!`),Vn(i,"decor")}})}),document.querySelectorAll(".btn-buy-tech").forEach(p=>{p.addEventListener("click",()=>{const f=Pa.find(x=>x.id===p.dataset.tid);if(!f)return;const y=Number(e.techGear[f.id])||0;if(y>=f.maxLevel)return;const _=f.costs[y];if(e.money<_){n.playWarn(),o(`⚠️ Cần ${F(_)} để nâng cấp ${f.name}!`);return}e.money-=_,e.techGear[f.id]=y+1,n.playPaymentOut(),i.gainExp&&i.gainExp(48,"Nâng cấp đồ nghề"),r(),o(`🔬 Đã nâng "${f.name}" lên Cấp ${y+1}!`),Vn(i,"tech")})}),document.querySelectorAll(".btn-buy-mkt").forEach(p=>{p.addEventListener("click",()=>{const f=Ra.find(x=>x.id===p.dataset.mid);if(!f)return;const y=Number(e.marketing[f.id])||0;if(y>=f.maxLevel)return;const _=f.costs[y];if(e.money<_){n.playWarn(),o(`⚠️ Cần ${F(_)} để triển khai ${f.name}!`);return}e.money-=_,e.marketing[f.id]=y+1,n.playPaymentOut(),i.gainExp&&i.gainExp(48,"Chiến dịch Marketing"),f.id==="street_billboard"&&a&&a.setStreetBillboard(y+1),r(),o(f.id==="street_billboard"?`🪧 Đã dựng Trụ Quảng Cáo Billboard 3D Cấp ${y+1} ngay ngoài Đại Lộ Khu Phố Hub!`:`📣 Đã nâng chiến dịch "${f.name}" lên Cấp ${y+1}!`),Vn(i,"marketing")})})}const ps=[{id:"gold_dragon",name:"Khung Titan Rồng Vàng 24K",icon:"🐉",cost:14500,valueMult:1.85,primary:"#3b280a",secondary:"#facc15",glow:"#fde047",pattern:"dragon",desc:"Mạ vàng ròng 24K chạm nổi Long Vân Hoàng Gia — giới Đại Gia săn lùng ráo riết (Giá trị máy x1.85)!"},{id:"cyber_rgb",name:"Lưng Kính Trong Suốt LED RGB",icon:"🌈",cost:11800,valueMult:1.72,primary:"#0f172a",secondary:"#38bdf8",glow:"#e879f9",pattern:"rgb",desc:"Lộ trọn cuộn sạc không dây MagSafe & dải đèn Neon Cyber đổi màu cực ngầu (Giá trị máy x1.72)!"},{id:"carbon_stealth",name:"Sợi Carbon Chiến Hạm Đen Nhám",icon:"🛡️",cost:8500,valueMult:1.55,primary:"#18181b",secondary:"#94a3b8",glow:"#cbd5e1",pattern:"carbon",desc:"Vỏ sợi Carbon siêu nhẹ chống đạn, viền vát kim cương nam tính lịch lãm (Giá trị máy x1.55)!"},{id:"sakura_pearl",name:"Ngọc Trai Hồng Anh Đào Limited",icon:"🌸",cost:9800,valueMult:1.64,primary:"#4a1932",secondary:"#f472b6",glow:"#fbcfe8",pattern:"sakura",desc:"Khảm xà cừ ánh hồng phấn kèm họa tiết hoa anh đào lấp lánh cực hút Idol & Nữ doanh nhân (x1.64)!"},{id:"emerald_jade",name:"Ngọc Bích Hoàng Đế Viền Vàng",icon:"翡翠",badgeIcon:"💎",cost:16800,valueMult:1.98,primary:"#063729",secondary:"#34d399",glow:"#6ee7b7",pattern:"jade",desc:"Mặt lưng đá Cẩm Thạch Ngọc Bích phong thủy chiêu tài kết hợp viền đồng vàng (Giá trị máy x1.98)!"},{id:"holo_galaxy",name:"Tinh Vân Vũ Trụ Kim Cương ZP",icon:"🌌",cost:22500,valueMult:2.25,primary:"#1b0d38",secondary:"#c084fc",glow:"#38bdf8",pattern:"galaxy",desc:"Tuyệt tác đỉnh cao đính đá Tinh Vân đa sắc độ độc quyền ZELDA PHONE (Giá trị máy tăng khủng x2.25)!"}];function Qh(i,t="gold_dragon",e=""){var a;const n=ps.find(l=>l.id===t)||ps[0],s=((a=i==null?void 0:i.model)==null?void 0:a.cams)||3,o=String(e||"").trim().toUpperCase().slice(0,14)||"ZP LIMITED";let r="";if(n.pattern==="dragon")r=`
      <circle cx="110" cy="175" r="46" fill="none" stroke="#facc15" stroke-width="2.5" stroke-dasharray="6 4" opacity="0.8"/>
      <path d="M92 205 C78 182, 96 156, 114 166 C132 176, 138 148, 116 135 C98 126, 86 140, 108 150"
            fill="none" stroke="#fde047" stroke-width="5" stroke-linecap="round"/>
      <circle cx="115" cy="134" r="5" fill="#ef4444" stroke="#fde047" stroke-width="2"/>
    `;else if(n.pattern==="rgb")r=`
      <rect x="52" y="112" width="116" height="145" rx="14" fill="rgba(15,23,42,0.7)" stroke="#38bdf8" stroke-width="2"/>
      <circle cx="110" cy="178" r="38" fill="none" stroke="#e879f9" stroke-width="6" opacity="0.85"/>
      <circle cx="110" cy="178" r="26" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="8 5"/>
      <line x1="110" y1="216" x2="110" y2="250" stroke="#e879f9" stroke-width="5" stroke-linecap="round"/>
      <path d="M62 126 L88 126 L96 138 M158 126 L132 126 L124 138" fill="none" stroke="#4ade80" stroke-width="2.2"/>
    `;else if(n.pattern==="carbon"){for(let l=110;l<=255;l+=16)r+=`<line x1="48" y1="${l}" x2="172" y2="${l-24}" stroke="rgba(203,213,225,0.22)" stroke-width="4"/>`;r+='<polygon points="110,142 138,176 110,210 82,176" fill="none" stroke="#94a3b8" stroke-width="3"/>'}else n.pattern==="sakura"?r=`
      <circle cx="84" cy="154" r="11" fill="#f9a8d4" opacity="0.75"/>
      <circle cx="136" cy="188" r="14" fill="#f472b6" opacity="0.7"/>
      <circle cx="94" cy="216" r="9" fill="#fbcfe8" opacity="0.8"/>
      <path d="M64 230 Q112 175 156 136" fill="none" stroke="#fbcfe8" stroke-width="2.5" stroke-dasharray="4 4"/>
    `:n.pattern==="jade"?r=`
      <path d="M52 145 Q110 120 168 158 M48 195 Q115 225 170 185" fill="none" stroke="#6ee7b7" stroke-width="3.5" opacity="0.55"/>
      <circle cx="110" cy="175" r="32" fill="none" stroke="#eab308" stroke-width="3.5"/>
      <rect x="98" y="163" width="24" height="24" fill="none" stroke="#fde047" stroke-width="2.5"/>
    `:r=`
      <ellipse cx="110" cy="176" rx="48" ry="24" transform="rotate(-28 110 176)" fill="none" stroke="#38bdf8" stroke-width="3"/>
      <ellipse cx="110" cy="176" rx="48" ry="24" transform="rotate(28 110 176)" fill="none" stroke="#e879f9" stroke-width="3"/>
      <circle cx="110" cy="176" r="10" fill="#fde047"/>
      <circle cx="76" cy="136" r="2.5" fill="#fff"/><circle cx="148" cy="144" r="3" fill="#fff"/><circle cx="138" cy="222" r="2.5" fill="#fff"/>
    `;return`
    <svg viewBox="0 0 220 320" width="186" height="270" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="mod-bg-${n.id}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${n.primary}"/>
          <stop offset="55%" stop-color="#11131d"/>
          <stop offset="100%" stop-color="${n.primary}"/>
        </linearGradient>
      </defs>
      <!-- Khung viền độ phát sáng -->
      <rect x="38" y="16" width="144" height="288" rx="26" fill="url(#mod-bg-${n.id})" stroke="${n.secondary}" stroke-width="5"/>
      <rect x="44" y="22" width="132" height="276" rx="21" fill="none" stroke="${n.glow}" stroke-width="1.4" opacity="0.65"/>

      <!-- Cụm Camera Độ Viền Kim Cương -->
      <rect x="54" y="34" width="66" height="68" rx="16" fill="#090b12" stroke="${n.secondary}" stroke-width="3"/>
      <circle cx="73" cy="53" r="11" fill="#1e293b" stroke="${n.glow}" stroke-width="2.5"/>
      <circle cx="73" cy="83" r="11" fill="#1e293b" stroke="${n.glow}" stroke-width="2.5"/>
      ${s>=3?`<circle cx="101" cy="68" r="11" fill="#1e293b" stroke="${n.glow}" stroke-width="2.5"/>`:""}
      <circle cx="103" cy="46" r="4.5" fill="#fef08a"/>

      <!-- Họa Tiết Mặt Lưng Độ -->
      ${r}

      <!-- Biển Vàng Khắc Laser Cá Nhân Hóa -->
      <rect x="58" y="256" width="104" height="26" rx="7" fill="#090b10" stroke="${n.secondary}" stroke-width="2.2"/>
      <text x="110" y="273" font-family="Montserrat,sans-serif" font-size="10.5" font-weight="900" fill="${n.glow}" text-anchor="middle">${o}</text>
    </svg>
  `}const Cr=[{id:"banner_cut",title:'Treo Băng Rôn "Phá Giá Sốc -20%"',penaltySpeed:.18,desc:"Tiệm Phá Giá Mobile bên kia đường đang mở loa kẹo kéo chèo kéo khách đi đường (-18% tốc độ khách vào tiệm bạn)!"},{id:"flyer_steal",title:"Thuê Người Chặn Cửa Phát Tờ Rơi",penaltySpeed:.22,desc:"Đối thủ cho người đứng ngay vạch sang đường phát voucher ảo hút bớt khách lẻ (-22% tốc độ khách)!"},{id:"fake_review",title:"Tung Tin Đồn Dìm Hàng Trên Mạng",penaltySpeed:.15,desc:"Đối thủ chạy bài quảng cáo dìm uy tín khu phố khiến khách chần chừ (-15% tốc độ khách)!"}],Ia=[{id:"flash_hour",name:"⚡ Bão Flash Sale Giờ Vàng",cost:12e3,durationSec:50,icon:"⚡",color:"#38bdf8",desc:"Quét sạch chiêu trò đối thủ ngay lập tức & tăng +65% tốc độ khách mua máy trên toàn bộ Bàn Kính 3D trong 50 giây!"},{id:"tradein_subsidy",name:"🔥 Trợ Giá Thu Cũ Đè Bẹp Đối Thủ",cost:16500,durationSec:45,icon:"🔥",color:"#f59e0b",desc:"Phá tan chiêu trò đối thủ, kéo ngay lập tức +3 vị khách (ưu tiên Đại Gia VIP) xếp hàng vào quầy của bạn!"},{id:"showdown_duel",name:"🏆 Thách Đấu Doanh Số 30 Giây",cost:15e3,durationSec:30,icon:"🏆",color:"#eab308",desc:"Mở kèo Đua Doanh Thu Trực Tiếp 30s với Phá Giá Mobile! Bán vượt mốc đối thủ sẽ ẵm Cúp Thống Trị Khu Phố +55.000K ~ +135.000K!"}],fu=[{id:"wedding_sea",clientName:"Nhiếp Ảnh Gia Hoàng Phúc",role:"student",title:"Máy Rớt Nước Biển Phú Quốc — Cứu 2.500 Ảnh Cưới!",story:"Anh ơi cứu em! Chiếc máy chứa toàn bộ ảnh cưới khách VIP vừa rớt xuống biển chập nguồn rồi, lễ cưới tối nay chiếu mà chưa chép ra!",baseReward:38e3,timeLimit:28,hasWater:!0},{id:"ceo_contract",clientName:"Tổng Giám Đốc Minh Đức",role:"vip",title:"Cháy IC Nguồn — Trích Xuất Hợp Đồng Bất Động Sản!",story:"Máy anh bị sốc điện sạc lô trên ô tô tắt ngúm! Chú câu dây cứu gấp file hợp đồng ký lúc 2 giờ chiều, thành công anh thưởng đậm!",baseReward:56e3,timeLimit:26,hasWater:!1},{id:"crypto_wallet",clientName:"Anh Vũ Đầu Tư",role:"trader",title:"Xe Cán Nát Màn Đứt Cáp — Cứu Khóa Ví & Danh Bạ!",story:"Máy bị xe cán cong sườn đứt đường áp lên ổ cứng NAND rồi ông chủ ơi! Nối lại 4 đường mạch đọc được bộ nhớ tôi gửi thưởng nóng liền!",baseReward:48e3,timeLimit:26,hasWater:!1},{id:"idol_vlog",clientName:"Vlogger Thảo Nhi",role:"streamer",title:"Rơi Hồ Bơi Vào Nước — Cứu Video Triệu View Chưa Đăng!",story:"Huhu em quay vlog dưới hồ bơi bị hở ron vô nước tắt máy! Anh sấy siêu âm nối mạch cứu dữ liệu giúp em kịp giờ lên sóng nha!",baseReward:42e3,timeLimit:28,hasWater:!0}];function ly(i=[!1,!1,!1,!1],t=!0){const e=["#ef4444","#38bdf8","#facc15","#4ade80"],n=["VCC 3.3V","CLK DATA","NAND I/O","GND BUS"];return`
    <svg viewBox="0 0 340 240" width="100%" height="225" xmlns="http://www.w3.org/2000/svg">
      <!-- Bo mạch xanh đậm dưới kính hiển vi -->
      <rect x="8" y="8" width="324" height="224" rx="18" fill="#071e26" stroke="#38bdf8" stroke-width="2.5"/>
      <pattern id="pcb-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M20 0 L0 0 0 20" fill="none" stroke="rgba(56,189,248,0.09)" stroke-width="1"/>
      </pattern>
      <rect x="10" y="10" width="320" height="220" rx="16" fill="url(#pcb-grid)"/>

      <!-- Chip nhớ NAND Trung Tâm -->
      <rect x="188" y="54" width="114" height="132" rx="12" fill="#111827" stroke="${i.every(Boolean)&&t?"#4ade80":"#f59e0b"}" stroke-width="3"/>
      <text x="245" y="108" font-family="Montserrat,sans-serif" font-size="13" font-weight="900" fill="#f8fafc" text-anchor="middle">ZP-NAND</text>
      <text x="245" y="126" font-family="Montserrat,sans-serif" font-size="10" font-weight="800" fill="#7dd3fc" text-anchor="middle">512GB FLASH</text>
      <text x="245" y="150" font-family="Montserrat,sans-serif" font-size="10" font-weight="900"
            fill="${i.every(Boolean)&&t?"#4ade80":"#f87171"}" text-anchor="middle">
        ${t?i.every(Boolean)?"✅ DATA READY!":"⚡ MẤT ÁP MẠCH":"💧 CHẬP NƯỚC!"}
      </text>

      <!-- 4 Đường Mạch Đồng Kết Nối Vào Chip NAND -->
      ${[0,1,2,3].map(s=>{const o=72+s*32,r=i[s],a=e[s];return`
          <g class="solder-trace-node" data-tidx="${s}" style="cursor:pointer;">
            <rect x="24" y="${o-11}" width="66" height="22" rx="6" fill="#0f172a" stroke="${a}" stroke-width="2"/>
            <text x="57" y="${o+4}" font-family="Montserrat,sans-serif" font-size="9" font-weight="900" fill="${a}" text-anchor="middle">${n[s]}</text>
            ${r?`
              <line x1="90" y1="${o}" x2="188" y2="${o}" stroke="${a}" stroke-width="4.5" stroke-linecap="round"/>
              <circle cx="139" cy="${o}" r="7" fill="#4ade80" stroke="#052e16" stroke-width="2"/>
            `:`
              <line x1="90" y1="${o}" x2="126" y2="${o}" stroke="${a}" stroke-width="3.5" stroke-dasharray="4 3"/>
              <line x1="154" y1="${o}" x2="188" y2="${o}" stroke="#475569" stroke-width="3.5"/>
              <circle cx="140" cy="${o}" r="11" fill="rgba(239,68,68,0.28)" stroke="#ef4444" stroke-width="2.5"/>
              <text x="140" y="${o+4}" font-size="11" font-weight="900" fill="#fecaca" text-anchor="middle">✕</text>
            `}
          </g>
        `}).join("")}

      <!-- Vệt Oxy Hóa Nước Biển (nếu chưa tẩy siêu âm) -->
      ${t?"":`
        <g opacity="0.88">
          <ellipse cx="165" cy="120" rx="58" ry="48" fill="rgba(6, 182, 212, 0.32)" stroke="#22d3ee" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="165" y="124" font-family="Montserrat,sans-serif" font-size="11" font-weight="900" fill="#cffafe" text-anchor="middle">💧 MUỐI BIỂN CHẬP MẠCH</text>
        </g>
      `}
    </svg>
  `}const Kl=[{id:"sunset",label:"🌅 Hoàng Hôn",desc:"Ánh chiều vàng ấm áp trên Đại lộ Công nghệ."},{id:"night",label:"🌃 Đêm Neon",desc:"Đêm rực rỡ ánh đèn LED Showroom, khách VIP dạo phố tăng +10%!"},{id:"day",label:"☀️ Nắng Sớm",desc:"Buổi sáng sầm uất, tốc độ khách lẻ ghé tiệm tăng +10%!"}],Ri=[{id:"hanoi",name:"Chi Nhánh Cầu Giấy • Hà Nội",region:"Miền Bắc",mapPos:{x:108,y:66},openCost:95e3,upgradeCosts:[95e3,145e3,22e4],incomePer6s:[1650,3400,5800],manager:"Anh Cả Hà Thành",desc:"Thủ phủ săn máy Flagship & sinh viên các trường đại học lớn phía Bắc."},{id:"haiphong",name:"Chi Nhánh Lạch Tray • Hải Phòng",region:"Duyên Hải Bắc Bộ",mapPos:{x:132,y:76},openCost:78e3,upgradeCosts:[78e3,118e3,185e3],incomePer6s:[1300,2750,4650],manager:"Tuấn Đất Cảng",desc:"Khách chịu chi chốt đơn cực nhanh, ưa chuộng máy độ Vàng 24K!"},{id:"danang",name:"Chi Nhánh Cầu Rồng • Đà Nẵng",region:"Miền Trung",mapPos:{x:146,y:158},openCost:86e3,upgradeCosts:[86e3,13e4,198e3],incomePer6s:[1480,3050,5150],manager:"Hoàng Sông Hàn",desc:"Trung tâm du lịch sầm uất, doanh thu phụ kiện & máy chụp ảnh tăng vọt."},{id:"saigon",name:"Chi Nhánh Quận 1 • TP.HCM",region:"Đầu Tàu Miền Nam",mapPos:{x:132,y:246},openCost:125e3,upgradeCosts:[125e3,188e3,28e4],incomePer6s:[2250,4600,7900],manager:"Tổng Quản Sài Gòn",desc:"Đại bản doanh Flagship sầm uất bậc nhất cả nước, dòng tiền chảy về ngày đêm!"},{id:"cantho",name:"Chi Nhánh Ninh Kiều • Cần Thơ",region:"Thủ Phủ Miền Tây",mapPos:{x:106,y:268},openCost:72e3,upgradeCosts:[72e3,11e4,172e3],incomePer6s:[1200,2500,4250],manager:"Út Miền Tây",desc:"Khách hàng hào sảng thân thiện, doanh số thu cũ lên đời cực kỳ ổn định."}],Xl=[{id:"balanced",name:"⚖️ Đa Năng Chuẩn ZP",mult:1},{id:"flagship",name:"👑 Chuyên Siêu Phẩm VIP (+12%)",mult:1.12},{id:"volume",name:"⚡ Xả Máy Lướt Số Lượng (+10%)",mult:1.1}];function cy(i={},t="saigon"){return`
    <svg viewBox="0 0 240 320" width="100%" height="295" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="232" height="312" rx="18" fill="#091322" stroke="rgba(212,176,106,0.38)" stroke-width="2"/>
      <!-- Lưới tọa độ radar -->
      <line x1="0" y1="80" x2="240" y2="80" stroke="rgba(56,189,248,0.08)"/>
      <line x1="0" y1="160" x2="240" y2="160" stroke="rgba(56,189,248,0.08)"/>
      <line x1="0" y1="240" x2="240" y2="240" stroke="rgba(56,189,248,0.08)"/>
      <line x1="120" y1="0" x2="120" y2="320" stroke="rgba(56,189,248,0.08)"/>

      <!-- Đường nét dải đất hình chữ S Việt Nam cách điệu phát sáng -->
      <path d="M74 34 L118 28 L142 54 L138 82 L114 98 L126 128 L154 156 L162 194 L152 232 L134 256 L108 286 L92 276 L98 246 L124 224 L136 188 L124 154 L98 118 L92 86 L68 62 Z"
            fill="rgba(212, 176, 106, 0.16)" stroke="#d4b06a" stroke-width="2.6" stroke-linejoin="round"/>

      <!-- Quần đảo Hoàng Sa & Trường Sa Việt Nam -->
      <g fill="#fde047" opacity="0.88">
        <circle cx="192" cy="146" r="2.6"/><circle cx="199" cy="150" r="2"/>
        <text x="194" y="138" font-family="Nunito,sans-serif" font-size="7.5" font-weight="900" fill="#fde68a" text-anchor="middle">Hoàng Sa</text>
        <circle cx="196" cy="244" r="2.6"/><circle cx="204" cy="239" r="2"/><circle cx="189" cy="250" r="2"/>
        <text x="195" y="262" font-family="Nunito,sans-serif" font-size="7.5" font-weight="900" fill="#fde68a" text-anchor="middle">Trường Sa</text>
      </g>

      <!-- Đường cáp kết nối các Chi nhánh đã mở -->
      <polyline points="${Ri.filter(e=>{var n;return(((n=i[e.id])==null?void 0:n.level)||0)>0}).map(e=>`${e.mapPos.x},${e.mapPos.y}`).join(" ")}"
                fill="none" stroke="#4ade80" stroke-width="2" stroke-dasharray="4 3"/>

      <!-- Các Điểm Thành Phố Chi Nhánh -->
      ${Ri.map(e=>{var r;const n=((r=i[e.id])==null?void 0:r.level)||0,s=t===e.id,o=n>0?"#4ade80":"#94a3b8";return`
          <g class="vn-city-node" data-city="${e.id}" style="cursor:pointer;">
            ${s?`<circle cx="${e.mapPos.x}" cy="${e.mapPos.y}" r="14" fill="none" stroke="#fde047" stroke-width="2"/>`:""}
            <circle cx="${e.mapPos.x}" cy="${e.mapPos.y}" r="${n>0?7.5:5.5}" fill="${n>0?"#22c55e":"#1e293b"}" stroke="${s?"#fde047":o}" stroke-width="2.5"/>
            <text x="${e.mapPos.x-12}" y="${e.mapPos.y+4}" font-family="Montserrat,sans-serif" font-size="8.5" font-weight="900"
                  fill="${n>0?"#bbf7d0":"#cbd5e1"}" text-anchor="end">
              ${e.name.split("•")[1].trim()} ${n>0?`(C.${n})`:""}
            </text>
          </g>
        `}).join("")}
    </svg>
  `}const Ai=[{id:"vip_khang",name:"Tổng Tài Minh Khang",title:"Chủ Tịch Tập Đoàn Địa Ốc",role:"vip",favBrand:"tao",payMult:1.98,customBonus:1.22,note:"Rất mê Táo Khuyết bản Zin hoặc Độ Vỏ Rồng Vàng 24K làm quà tặng đối tác."},{id:"vip_baoanh",name:"Ca Sĩ Bảo Anh",title:"Ngôi Sao Giải Trí Hạng A",role:"streamer",favBrand:"oppo",payMult:1.92,customBonus:1.2,note:"Thường đặt trước các dòng chụp ảnh chân dung & vỏ Ngọc Trai Anh Đào."},{id:"vip_dophung",name:"Streamer Độ Phùng",title:"Tộc Trưởng Gaming Triệu Fan",role:"trader",favBrand:"hacsa",payMult:1.95,customBonus:1.24,note:"Chuyên gom máy Gaming cấu hình khủng & Lưng Trong Suốt LED RGB cho cả team!"},{id:"vip_tung",name:"Bác Sĩ Thanh Tùng",title:"Trưởng Khoa Ngoại Quốc Tế",role:"accountant",favBrand:"sung",payMult:1.9,customBonus:1.18,note:"Chuộng dòng Sam Sung màn gập bút thần & giới thiệu rất nhiều đồng nghiệp tới mua."},{id:"vip_lanngoc",name:"Doanh Nhân Lan Ngọc",title:"Bà Trùm Chuỗi Spa Làm Đẹp",role:"sales",favBrand:"vivo",payMult:1.94,customBonus:1.2,note:"Hay đặt một lúc máy đôi cho quản lý cửa hàng, trả tiền mặt cực thoáng!"},{id:"vip_quanghai",name:"Tuyển Thủ Quang Hải",title:"Ngôi Sao Sân Cỏ Quốc Gia",role:"promoter",favBrand:"xaomi",payMult:1.88,customBonus:1.22,note:"Fan cứng Xào Mì Ultra & bản độ Sợi Carbon Chiến Hạm siêu bền."}],pr=[{minLv:1,maxLv:2,icon:"🌱",title:"Thợ Học Việc Khởi Nghiệp",color:"#94a3b8",perkNote:"Mở quầy thu cũ, học rà kính lúp bắt bệnh."},{minLv:3,maxLv:4,icon:"🔍",title:"Tay Buôn Mắt Tinh",color:"#38bdf8",perkNote:"Quà mốc Cấp 3: +Thùng Hàng Cỏ Miễn Phí!"},{minLv:5,maxLv:7,icon:"💼",title:"Chủ Quầy Mát Tay",color:"#4ade80",perkNote:"Quà mốc Cấp 5: +Thùng Tuyển Cận Cao Cấp!"},{minLv:8,maxLv:10,icon:"🏪",title:"Ông Chủ Phố Công Nghệ",color:"#fb923c",perkNote:"Quà mốc Cấp 8 & 10: +Thùng Siêu Phẩm Hoàng Kim!"},{minLv:11,maxLv:13,icon:"👑",title:"Tổng Tài Flagship",color:"#facc15",perkNote:"Uy danh vang dội khu phố, khách VIP nể trọng."},{minLv:14,maxLv:16,icon:"🐉",title:"Vua Máy Độ Sài Thành",color:"#f472b6",perkNote:"Quà mốc Cấp 15: +2 Thùng Siêu Phẩm Hoàng Kim!"},{minLv:17,maxLv:19,icon:"🏢",title:"Chủ Tịch Chuỗi Toàn Quốc",color:"#c084fc",perkNote:"Đế chế phủ sóng 3 miền Bắc – Trung – Nam."},{minLv:20,maxLv:999,icon:"🌌",title:"Huyền Thoại Đế Chế ZP",color:"#e879f9",perkNote:"Đỉnh cao tối thượng hệ sinh thái ZELDA PHONE!"}];function _c(i=1){const t=Math.max(1,Number(i)||1);return pr.find(e=>t>=e.minLv&&t<=e.maxLv)||pr[pr.length-1]}function fo(i=1){const t=Math.max(1,Number(i)||1);return Math.round(100+(t-1)*65+Math.pow(t-1,1.5)*26)}function pu(i=2){const t=Math.max(2,Number(i)||2),e=Math.round((7500+t*4500)/500)*500;let n=null,s=0,o="";return t===3?(n="box_basic",s=1,o="+ 1 Thùng Hàng Cỏ Sinh Viên"):t===5?(n="box_mid",s=1,o="+ 1 Thùng Tuyển Cận Cao Cấp"):(t===8||t===10||t===12||t>=15)&&(n="box_flagship",s=t>=15&&t%5===0?2:1,o=`+ ${s} Thùng Siêu Phẩm Hoàng Kim`),{money:e,freeBox:n,boxCount:s,freeBoxLabel:o}}const Mc=i=>i[Math.floor(Math.random()*i.length)],hy=()=>Math.random().toString(36).slice(2,9);let mr=null,gr=null;function po(){mr&&(clearInterval(mr),mr=null),gr&&(clearInterval(gr),gr=null)}function wc(i){const t=i.franchises||{};return Ri.reduce((e,n)=>{const s=t[n.id],o=Number(s==null?void 0:s.level)||0;if(o<=0)return e;const r=n.incomePer6s[o-1]||n.incomePer6s[0],a=Xl.find(l=>l.id===(s==null?void 0:s.policy))||Xl[0];return e+Math.round(r*a.mult*.62/50)*50},0)}function mu(i){i.vipContacts=i.vipContacts||{},Ai.forEach(t=>{i.vipContacts[t.id]||(i.vipContacts[t.id]={affinity:1,ordersDone:0})}),i.vipPreOrders=i.vipPreOrders||[],i.vipPreOrders.length===0&&ql(i,2)}function ql(i,t=2){var n,s;i.vipPreOrders=i.vipPreOrders||[];const e=[...Ai].sort(()=>Math.random()-.5);for(let o=0;o<t&&i.vipPreOrders.length<4;o++){const r=e[o];if(i.vipPreOrders.some(u=>u.patronId===r.id))continue;const a=Ms.filter(u=>u.brand===r.favBrand&&u.minTier<=Math.max(1,i.tier)),l=Mc(a.length>0?a:Ms.filter(u=>u.minTier<=i.tier)),c=((s=(n=i.vipContacts)==null?void 0:n[r.id])==null?void 0:s.affinity)||1,h=Math.round(l.baseValue*(r.payMult+(c-1)*.06)/100)*100,d=Math.round(h*.3/50)*50;i.vipPreOrders.push({id:"pre_"+hy(),patronId:r.id,brandId:r.favBrand,wantedModelId:l.id,wantedModelName:l.name,totalPayout:h,deposit:d,depositClaimed:!1,wantsCustomBonus:r.customBonus})}}function Fi(i,t){const e=(t.customCollection||[]).length,n=Object.values(t.franchises||{}).filter(r=>((r==null?void 0:r.level)||0)>0).length,s=!!t.activeRescueCase;return`
    <div class="lux-tabs" style="margin-bottom:10px;flex-wrap:wrap;gap:6px;">
      ${[{id:"custom",label:`🎨 Độ Vỏ (${e}/6)`},{id:"rival",label:"⚔️ Đối Thủ Phố"},{id:"rescue",label:`🧪 Cứu Chip ${s?"🔴":""}`},{id:"night",label:"🌃 Ngày/Đêm & Mở Bán"},{id:"franchise",label:`🗺️ Chi Nhánh (${n}/5)`},{id:"vipcrm",label:`📒 Khách Ruột (${(t.vipPreOrders||[]).length})`}].map(r=>`
        <button class="lux-tab ${i===r.id?"active":""}" data-emp-tab="${r.id}" style="padding:6px 11px;font-size:12px;">
          ${r.label}
        </button>
      `).join("")}
    </div>
  `}function zi(i){document.querySelectorAll("[data-emp-tab]").forEach(t=>{t.addEventListener("click",()=>{Wn(i,t.dataset.empTab)})})}function Wn(i,t="custom",e=null){return po(),t==="custom"?dy(i,e):t==="rival"?uy(i):t==="rescue"?fy(i):t==="night"?Yl(i):t==="franchise"?py(i):vr(i)}function dy(i,t=null){var m,g;const{state:e,sound:n,openModal:s,showToast:o,refreshAllUI:r,calcRetailPrice:a}=i;n.playClick(),e.customCollection=e.customCollection||[];const l=[];e.inventory.forEach(v=>{v.defects.length===0&&l.push({phone:v,loc:"Kho máy"})}),e.shelves.forEach((v,p)=>{v&&v.defects.length===0&&l.push({phone:v,loc:`Bàn kính #${p+1}`})});let c=t||((m=l.find(v=>!v.phone.customSkin))==null?void 0:m.phone.uid)||((g=l[0])==null?void 0:g.phone.uid)||null,h=ps[0].id,d=(e.shopName||"ZP VIP 888").slice(0,12).toUpperCase();function u(){var x,C,T;const v=l.find(A=>A.phone.uid===c)||l[0]||null;v&&(c=v.phone.uid);const p=ps.find(A=>A.id===h)||ps[0],f=(e.customCollection||[]).length*2,y=v?a({...v.phone,customSkin:null,customValueMult:1}):0,_=v?Math.round(y*p.valueMult/50)*50:0;s(`
      ${Ae("🎨","Xưởng Độ Máy Custom 24K & Bộ Sưu Tập Độc Bản",`Biến máy Zin thành Siêu Phẩm Độ giới hạn • Đã sưu tập ${(e.customCollection||[]).length}/6 Bộ (Cộng vĩnh viễn +${f}% giá toàn tiệm!)`,e.money)}
      ${Fi("custom",e)}

      <div style="display:grid;grid-template-columns:240px 1fr;gap:14px;align-items:stretch;">
        <!-- Khung Xem Trước Bản Độ 2D Thời Gian Thực -->
        <div class="lux-card" style="align-items:center;text-align:center;padding:12px;">
          <div id="custom-svg-stage">
            ${Qh(v==null?void 0:v.phone,h,d)}
          </div>
          <div style="width:100%;">
            <label style="font-size:10.5px;font-weight:900;color:var(--gold-bright);display:block;margin-bottom:4px;">✍️ KHẮC LASER TÊN RIÊNG LÊN VỎ:</label>
            <input id="inp-custom-engrave" type="text" maxlength="14" value="${d}" placeholder="VD: VIP 8888..."
                   style="width:100%;background:#090c14;border:1.5px solid var(--gold);border-radius:9px;padding:6px 10px;color:#fde047;font-weight:900;text-align:center;text-transform:uppercase;font-size:12px;" />
          </div>
        </div>

        <!-- Cột Chọn Máy Zin + Chọn Bộ Vỏ Độ -->
        <div style="display:flex;flex-direction:column;gap:10px;">
          <div style="display:flex;gap:10px;align-items:center;background:rgba(15,23,42,0.85);border:1.5px solid rgba(212,176,106,0.35);border-radius:13px;padding:8px 12px;">
            <span style="font-size:12px;font-weight:900;color:#fde68a;white-space:nowrap;">📱 Chọn máy Zin để Độ:</span>
            ${l.length===0?`
              <span style="font-size:12px;color:#fca5a5;">Chưa có máy Zin 100% trong Kho/Kệ! Hãy sửa sạch lỗi hoặc khui Thùng Sỉ trước nhé.</span>
            `:`
              <select id="sel-custom-phone" style="flex:1;background:#0b0f19;color:#fff;border:1px solid var(--gold);border-radius:8px;padding:6px 10px;font-weight:800;font-family:inherit;">
                ${l.map(A=>`
                  <option value="${A.phone.uid}" ${A.phone.uid===c?"selected":""}>
                    [${A.loc}] ${A.phone.model.name} ${A.phone.customSkin?"✨(Đã Độ)":""} — Giá hiện tại: ${F(a(A.phone))}
                  </option>
                `).join("")}
              </select>
            `}
          </div>

          <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px;">
            ${ps.map(A=>{const E=e.customCollection.includes(A.id),b=A.id===h;return`
                <button type="button" class="custom-skin-tile ${b?"selected":""}" data-skin="${A.id}"
                        style="text-align:left;background:${b?"rgba(30,41,59,0.96)":"rgba(15,19,30,0.86)"};border:2px solid ${b?A.glow:"rgba(255,255,255,0.12)"};border-radius:12px;padding:8px 10px;color:#fff;cursor:pointer;font-family:inherit;">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span style="font-size:18px;">${A.badgeIcon||A.icon}</span>
                    <span style="font-size:10px;font-weight:900;color:${E?"#4ade80":"#94a3b8"};">${E?"★ Đã sưu tập":"Mới"}</span>
                  </div>
                  <div style="font-size:12px;font-weight:900;margin:4px 0 2px;color:${A.glow};">${A.name}</div>
                  <div style="font-size:11px;color:#fde68a;font-weight:800;">Phí độ: ${F(A.cost)} • Giá x${A.valueMult}</div>
                </button>
              `}).join("")}
          </div>

          <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;gap:12px;background:rgba(20,26,40,0.95);border:1.5px solid ${p.glow};border-radius:14px;padding:10px 14px;">
            <div>
              <div style="font-size:12.5px;font-weight:900;color:${p.glow};">${p.name}</div>
              <div style="font-size:11.5px;color:var(--muted);">
                ${v?`Giá bán tăng vọt: <strong>${F(y)}</strong> → <strong style="color:#4ade80;font-size:14px;">${F(_)}</strong> (Lời thêm +${F(_-y-p.cost)})`:p.desc}
              </div>
            </div>
            <button class="act-btn btn-gold" id="btn-apply-custom-mod" ${v?"":"disabled"} style="white-space:nowrap;">
              ⚡ Độ Ngay • ${F(p.cost)}
            </button>
          </div>
        </div>
      </div>
    `),zi(i),(x=document.getElementById("sel-custom-phone"))==null||x.addEventListener("change",A=>{c=A.target.value,u()}),(C=document.getElementById("inp-custom-engrave"))==null||C.addEventListener("input",A=>{d=A.target.value;const E=document.getElementById("custom-svg-stage");E&&(E.innerHTML=Qh(v==null?void 0:v.phone,h,d))}),document.querySelectorAll(".custom-skin-tile").forEach(A=>{A.addEventListener("click",()=>{h=A.dataset.skin,n.playClick(),u()})}),(T=document.getElementById("btn-apply-custom-mod"))==null||T.addEventListener("click",()=>{if(!v)return;if(e.money<p.cost){n.playWarn(),o(`⚠️ Cần ${F(p.cost)} tiền vật liệu để độ ${p.name}!`);return}e.money-=p.cost;const A=v.phone;A.customSkin=p.id,A.customSkinName=p.name,A.customValueMult=p.valueMult,A.customSkinColor=p.secondary,A.customSkinPrimary=p.primary,A.engraveText=(d||"ZP VIP").trim().toUpperCase(),A.costPaid=(A.costPaid||0)+p.cost;let E=!1;e.customCollection.includes(p.id)||(e.customCollection.push(p.id),E=!0),e.stats.customModsDone=(e.stats.customModsDone||0)+1,n.playPaymentOut(),i.gainExp&&i.gainExp(65,"Độ vỏ Custom"),r(),o(E?`🐉 MỞ KHÓA BỘ SƯU TẬP MỚI! Đã độ ${A.model.name} bản "${p.name}" (+2% giá toàn tiệm vĩnh viễn)!`:`✨ Hoàn tất độ ${A.model.name} bản "${p.name}" khắc chữ [${A.engraveText}]!`),u()})}u()}function uy(i){const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,spawnCustomer:r,calcRetailPrice:a}=i;e.playClick(),t.rival=t.rival||{activeTrickId:null,counterLeft:0,counterId:null,wins:0,duelActive:!1,duelLeft:0,myDuelRev:0,rivalDuelRev:0,duelTarget:65e3};function l(){var v,p;const c=t.rival,h=Cr.find(f=>f.id===c.activeTrickId)||null,d=Ia.find(f=>f.id===c.counterId)||null,u=c.duelActive?Math.min(100,Math.round(c.myDuelRev/Math.max(1,c.duelTarget)*100)):0,m=c.duelActive?Math.min(100,Math.round(c.rivalDuelRev/Math.max(1,c.duelTarget)*100)):0,g=t.inventory.find(f=>f.defects.length===0)||t.shelves.find(f=>f&&f.defects.length===0)||null;n(`
      ${Ae("⚔️",'Đại Chiến Khu Phố — Đối Đầu "Phá Giá Mobile"',`Đã đánh bại đối thủ ${c.wins||0} lần • Phản công giành lại thị phần & khách Đại Gia VIP trên Đại lộ!`,t.money)}
      ${Fi("rival",t)}

      <!-- Thanh Tình Trạng Đối Đầu Trực Tiếp -->
      <div class="lux-card" style="margin-bottom:12px;border-color:${c.duelActive?"#fde047":h?"#ef4444":"#4ade80"};padding:12px 15px;">
        ${c.duelActive?`
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <strong style="color:#fde047;font-size:14.5px;">🏆 ĐANG ĐUA DOANH SỐ TRỰC TIẾP! (Còn ${Math.ceil(c.duelLeft)} giây)</strong>
            <span style="font-size:12px;color:#86efac;font-weight:900;">Mục tiêu thắng: ${F(c.duelTarget)}</span>
          </div>
          <div style="display:flex;flex-direction:column;gap:7px;">
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;">
                <span style="color:#4ade80;">🏪 ${(t.shopName||"TIỆM CỦA BẠN").toUpperCase()}</span>
                <span id="duel-my-val">${F(c.myDuelRev)} (${u}%)</span>
              </div>
              <div class="shelf-progress-mini" style="height:9px;"><i style="width:${u}%;background:linear-gradient(90deg,#22c55e,#fde047);"></i></div>
            </div>
            <div>
              <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:900;">
                <span style="color:#f87171;">⚡ PHÁ GIÁ MOBILE (ĐỐI THỦ)</span>
                <span id="duel-riv-val">${F(c.rivalDuelRev)} (${m}%)</span>
              </div>
              <div class="shelf-progress-mini" style="height:9px;"><i style="width:${m}%;background:linear-gradient(90deg,#ef4444,#f97316);"></i></div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
            <span style="font-size:11.5px;color:var(--muted);">💡 Mọi máy bán từ Kệ 3D, Nhân viên Live hoặc bấm Xả Nhanh bên phải đều cộng thẳng vào thanh đua!</span>
            ${g?`
              <button class="act-btn btn-gold" id="btn-duel-quick-sell" style="padding:6px 13px;font-size:12px;">
                ⚡ Xả Flash Sale ${g.model.name} (+${F(a(g))})
              </button>
            `:'<span style="font-size:11.5px;color:#fde68a;">Đang chờ kệ & phụ kiện nhảy số...</span>'}
          </div>
        `:h?`
          <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;">
            <div>
              <span style="background:#ef4444;color:#fff;font-size:10.5px;font-weight:900;padding:2px 9px;border-radius:99px;">🚨 ĐỐI THỦ ĐANG GIỞ TRÒ!</span>
              <h4 style="font-size:15px;font-weight:900;color:#fecaca;margin-top:5px;">${h.title}</h4>
              <p style="font-size:12px;color:var(--muted);margin-top:2px;">${h.desc}</p>
            </div>
            <div style="font-size:34px;">📢😡</div>
          </div>
        `:d&&c.counterLeft>0?`
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <span style="background:#22c55e;color:#052e16;font-size:10.5px;font-weight:900;padding:2px 9px;border-radius:99px;">🔥 ÁP ĐẢO TOÀN KHU PHỐ (${Math.ceil(c.counterLeft)}s)</span>
              <h4 style="font-size:15px;font-weight:900;color:#86efac;margin-top:5px;">Đang chạy: ${d.name}</h4>
              <p style="font-size:12px;color:var(--muted);">Tiệm Phá Giá Mobile bên kia đường đang vắng tanh vì khách đổ hết sang Showroom của bạn!</p>
            </div>
            <div style="font-size:34px;">🏆✨</div>
          </div>
        `:`
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <div>
              <span style="background:rgba(56,189,248,0.2);color:#7dd3fc;font-size:10.5px;font-weight:900;padding:2px 9px;border-radius:99px;">👀 THỊ TRƯỜNG ĐANG THĂM DÒ</span>
              <h4 style="font-size:15px;font-weight:900;margin-top:5px;">Tiệm "Phá Giá Mobile" bên kia đường đang rình rập!</h4>
              <p style="font-size:12px;color:var(--muted);">Bạn có thể chủ động tung chiến dịch phủ đầu hoặc bấm Thách Đấu Doanh Số 30s để giành Cúp Thưởng Nóng!</p>
            </div>
            <button class="act-btn btn-amber" id="btn-provoke-rival" style="font-size:11.5px;padding:7px 12px;">📢 Khiêu Khích Đối Thủ</button>
          </div>
        `}
      </div>

      <!-- 3 Chiến Dịch Phản Công Chủ Lực -->
      <div class="lux-grid-3">
        ${Ia.map(f=>`
          <div class="lux-card" style="border-color:${f.color}66;padding:12px 14px;">
            <div>
              <div style="font-size:28px;margin-bottom:4px;">${f.icon}</div>
              <h4 style="font-size:14.5px;font-weight:900;color:${f.color};">${f.name}</h4>
              <p style="font-size:11.5px;color:var(--ivory);margin-top:6px;line-height:1.4;">${f.desc}</p>
            </div>
            <button class="act-btn btn-gold btn-launch-camp" data-cid="${f.id}" style="width:100%;" ${c.duelActive&&f.id==="showdown_duel"?"disabled":""}>
              🚀 Tung Chiêu • ${F(f.cost)}
            </button>
          </div>
        `).join("")}
      </div>
    `),zi(i),(v=document.getElementById("btn-provoke-rival"))==null||v.addEventListener("click",()=>{const f=Mc(Cr);c.activeTrickId=f.id,e.playWarn(),o(),l()}),(p=document.getElementById("btn-duel-quick-sell"))==null||p.addEventListener("click",()=>{if(!g)return;const f=t.shelves.findIndex(_=>_&&_.uid===g.uid);f!==-1?t.shelves[f]=null:t.inventory=t.inventory.filter(_=>_.uid!==g.uid);const y=a(g);t.money+=y,t.revenue+=y,c.myDuelRev+=y,e.playCash(),i.gainExp&&i.gainExp(35,"Xả Flash Sale"),s(`⚡ Xả nhanh ${g.model.name} cộng +${F(y)} vào cuộc đua doanh số!`),o(),l()}),document.querySelectorAll(".btn-launch-camp").forEach(f=>{f.addEventListener("click",()=>{const y=Ia.find(_=>_.id===f.dataset.cid);if(y){if(t.money<y.cost){e.playWarn(),s(`⚠️ Cần ${F(y.cost)} ngân sách để tung chiến dịch ${y.name}!`);return}t.money-=y.cost,c.activeTrickId=null,y.id==="showdown_duel"?(c.duelActive=!0,c.duelLeft=30,c.myDuelRev=0,c.rivalDuelRev=0,c.duelTarget=Math.round((38e3+t.tier*24e3)/1e3)*1e3,e.playPaymentOut(),i.gainExp&&i.gainExp(40,"Thách đấu đối thủ"),s(`🏆 BẮT ĐẦU ĐUA DOANH SỐ 30 GIÂY! Đạt ${F(c.duelTarget)} trước Phá Giá Mobile để ẵm cúp!`)):y.id==="tradein_subsidy"?(c.counterId=y.id,c.counterLeft=y.durationSec,r(!1),r(!1),r(!1),e.playPaymentOut(),i.gainExp&&i.gainExp(40,"Chiến dịch phản công"),s("🔥 Đã đè bẹp băng rôn đối thủ! 3 vị khách mới vừa ùa thẳng vào quầy của bạn!")):(c.counterId=y.id,c.counterLeft=y.durationSec,e.playPaymentOut(),i.gainExp&&i.gainExp(40,"Flash Sale Giờ Vàng"),s("⚡ Bão Flash Sale Giờ Vàng kích hoạt! Tốc độ bán kệ tăng +65% trong 50 giây!")),o(),l()}})})}l(),gr=setInterval(()=>{var c;!document.getElementById("duel-my-val")&&!((c=t.rival)!=null&&c.duelActive)||document.querySelector('[data-emp-tab="rival"].active')&&l()},900)}function fy(i){const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,showroom:r}=i;e.playClick();function a(){const c=Mc(fu),h=1+(t.tier-1)*.25;t.activeRescueCase={...c,reward:Math.round(c.baseReward*h/500)*500,timeLeft:c.timeLimit,waterCleaned:!c.hasWater,traces:[!1,!1,!1,!1]}}function l(){var m,g,v;const c=t.activeRescueCase;if(!c){n(`
        ${Ae("🧪","Phòng Lab Cấp Cứu Dữ Liệu & Câu Dây Vi Mạch",`Đã cứu thành công ${t.stats.dataRescuesDone||0} ca khó • Thưởng nóng gấp 3 lần sửa máy thông thường!`,t.money)}
        ${Fi("rescue",t)}

        <div class="lux-card" style="text-align:center;align-items:center;padding:28px;">
          <div style="font-size:48px;">🔬⚡</div>
          <h4 style="font-size:17px;font-weight:900;color:#7dd3fc;">Bàn Hiển Vi Cứu Dữ Liệu NAND Đang Sẵn Sàng!</h4>
          <p style="font-size:12.5px;color:var(--muted);max-width:540px;line-height:1.5;">
            Các ca rớt nước biển, xe cán nát màn cần cứu ảnh cưới & hợp đồng tiền tỷ sẽ tự động báo động <strong style="color:#f87171;">SOS</strong> trên màn hình, hoặc bạn có thể nhận ngay ca khẩn từ Tổng Đài Cứu Hộ dưới đây:
          </p>
          <button class="act-btn btn-gold" id="btn-start-rescue-now" style="padding:10px 22px;font-size:13.5px;">
            🚨 Nhận Ngay Ca Cấp Cứu Dữ Liệu Khẩn Cấp!
          </button>
        </div>
      `),zi(i),(m=document.getElementById("btn-start-rescue-now"))==null||m.addEventListener("click",()=>{a(),e.playScanPing(),o(),l()});return}const h=c.traces.every(Boolean)&&c.waterCleaned,d=["🔴 Câu Áp VCC 3.3V","🔵 Nối Xung CLK DATA","🟡 Hàn Chân NAND I/O","🟢 Đóng Mát GND BUS"];n(`
      ${Ae("🚨",`CA CẤP CỨU KHẨN: ${c.title}`,`Khách hàng: ${c.clientName} • Tiền thưởng nóng: ${F(c.reward)}`,t.money)}
      ${Fi("rescue",t)}

      <div style="display:grid;grid-template-columns:1.15fr 1fr;gap:14px;align-items:stretch;">
        <!-- Kính Hiển Vi Điện Tử Nối Mạch NAND -->
        <div class="lux-card" style="padding:11px;">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:12px;font-weight:900;color:#7dd3fc;">🔬 KÍNH HIỂN VI PHÓNG ĐẠI 40X (Bấm điểm ✕ đỏ để hàn dây)</span>
            <span id="rescue-timer-badge" style="background:${c.timeLeft<=8?"#dc2626":"#d97706"};color:#fff;font-weight:900;font-size:12.5px;padding:2px 10px;border-radius:99px;">
              ⏱ ${Math.ceil(c.timeLeft)}s
            </span>
          </div>
          <div id="rescue-pcb-wrap">
            ${ly(c.traces,c.waterCleaned)}
          </div>
        </div>

        <!-- Hồ Sơ Khách & Bảng Điều Khiển Hàn Vi Mạch -->
        <div class="lux-card" style="padding:12px 14px;justify-content:space-between;">
          <div>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
              <div style="width:66px;height:66px;flex-shrink:0;">
                ${jn(c.role,h?"happy":"sweat").replace('class="chibi-svg','style="width:66px;height:66px;" class="chibi-svg')}
              </div>
              <div style="background:#f8f5ec;color:#15171e;border-radius:12px;padding:8px 10px;font-size:11.5px;line-height:1.38;">
                <strong>${c.clientName}:</strong> "${c.story}"
              </div>
            </div>

            ${c.waterCleaned?"":`
              <button class="act-btn btn-blue" id="btn-clean-ultrasonic" style="width:100%;margin-bottom:8px;">
                🫧 Bước 1: Bật Sóng Siêu Âm Tẩy Sạch Muối Biển Chập Mạch!
              </button>
            `}

            <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
              ${d.map((p,f)=>`
                <button class="act-btn ${c.traces[f]?"btn-green":"btn-amber"} btn-solder-line" data-tidx="${f}"
                        style="padding:7px 8px;font-size:11px;" ${!c.waterCleaned||c.traces[f]?"disabled":""}>
                  ${c.traces[f]?`✅ Mạch #${f+1} Thông`:p}
                </button>
              `).join("")}
            </div>
          </div>

          <button class="act-btn ${h?"btn-gold":"btn-blue"}" id="btn-extract-nand" style="width:100%;padding:10px;" ${h?"":"disabled"}>
            ${h?`⚡ TRÍCH XUẤT 100% DỮ LIỆU • NHẬN +${F(c.reward)}!`:"Hãy sấy sạch nước & câu đủ 4 đường mạch vào Chip NAND"}
          </button>
        </div>
      </div>
    `),zi(i);const u=p=>{if(!c.waterCleaned){e.playWarn(),s("🫧 Hãy bấm Tẩy Muối Biển Siêu Âm trước khi đóng điện câu mạch nhé!");return}c.traces[p]||(c.traces[p]=!0,e.playPartSnap(),l())};(g=document.getElementById("btn-clean-ultrasonic"))==null||g.addEventListener("click",()=>{c.waterCleaned=!0,e.playScanPing(),l()}),document.querySelectorAll(".btn-solder-line, .solder-trace-node").forEach(p=>{p.addEventListener("click",()=>u(Number(p.dataset.tidx)))}),(v=document.getElementById("btn-extract-nand"))==null||v.addEventListener("click",()=>{if(!c.traces.every(Boolean)||!c.waterCleaned)return;const p=c.reward;t.money+=p,t.revenue+=p,t.rep=Math.min(5,t.rep+.1),t.stats.dataRescuesDone=(t.stats.dataRescuesDone||0)+1,t.activeRescueCase=null,po(),e.playCash(),i.gainExp&&i.gainExp(85,"Cứu Chip NAND"),r&&r.spawnCoinBurst(0,1.5,0,`+${F(p)} CỨU CHIP!`,!1),o(),s(`🏆 KỲ TÍCH PHÒNG LAB! Đã cứu trọn dữ liệu cho ${c.clientName}, nhận thưởng nóng +${F(p)} & +0.1 ★!`),l()})}l(),mr=setInterval(()=>{const c=t.activeRescueCase;if(!c)return;c.timeLeft-=1;const h=document.getElementById("rescue-timer-badge");h&&(h.textContent=`⏱ ${Math.max(0,Math.ceil(c.timeLeft))}s`,c.timeLeft<=8&&(h.style.background="#dc2626")),c.timeLeft<=0&&(t.activeRescueCase=null,po(),e.playWarn(),o(),s("⏰ Hết giờ vàng cứu hộ! Chip NAND đã nguội, khách đành mang máy về..."),document.querySelector('[data-emp-tab="rescue"].active')&&l())},1e3)}function Yl(i){var d;const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,showroom:r,spawnCustomer:a}=i;e.playClick();const l=t.timeOfDay||"sunset",c=Math.ceil(t.launchFrenzyLeft||0),h=Math.max(0,Math.ceil(((t.lastLaunchAt||0)+65e3-Date.now())/1e3));n(`
    ${Ae("🌃","Thời Tiết Ánh Sáng Đô Thị & Đêm Mở Bán Siêu Phẩm","Điều chỉnh không khí ánh sáng Showroom 3D theo thời gian thực & tổ chức Sự Kiện Xếp Hàng Mở Bán Máy Mới!",t.money)}
    ${Fi("night",t)}

    <div class="lux-grid-3" style="margin-bottom:12px;">
      ${Kl.map(u=>{const m=l===u.id;return`
          <div class="lux-card" style="border-color:${m?"#fde047":"rgba(212,176,106,0.25)"};text-align:center;padding:12px;">
            <div>
              <div style="font-size:32px;margin-bottom:4px;">${u.label.split(" ")[0]}</div>
              <h4 style="font-size:15px;font-weight:900;color:${m?"#fde047":"#fff"};">${u.label}</h4>
              <p style="font-size:11.5px;color:var(--muted);margin-top:5px;">${u.desc}</p>
            </div>
            <button class="act-btn ${m?"btn-green":"btn-blue"} btn-set-time" data-tmode="${u.id}">
              ${m?"✓ Đang Hiển Thị":"Chuyển Không Khí Này"}
            </button>
          </div>
        `}).join("")}
    </div>

    <!-- SỰ KIỆN ĐÊM XẾP HÀNG MỞ BÁN SIÊU PHẨM MỚI -->
    <div class="lux-card" style="border-color:#e879f9;background:linear-gradient(135deg,rgba(46,16,101,0.92),rgba(15,23,42,0.95));padding:14px 18px;">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;">
        <div>
          <span style="background:#e879f9;color:#1e1b4b;font-size:10.5px;font-weight:900;padding:2px 10px;border-radius:99px;">🎉 SỰ KIỆN ĐẶC BIỆT ĐÊM NEON</span>
          <h4 style="font-size:16.5px;font-weight:900;color:#fdf4ff;margin-top:6px;">Đêm Hội Xếp Hàng Mở Bán Siêu Phẩm Flagship Mới!</h4>
          <p style="font-size:12px;color:#e9d5ff;margin-top:4px;line-height:1.42;">
            Bật bầu trời <strong>🌃 Đêm Đèn Neon</strong> lung linh, khách VIP kéo tới kín quầy ngay lập tức, <strong>tốc độ chốt kệ tăng x2.2</strong> và <strong>giá bán mọi máy tăng +30%</strong> suốt 35 giây!
          </p>
        </div>
        <button class="act-btn btn-gold" id="btn-trigger-launch-night" style="white-space:nowrap;padding:11px 18px;" ${c>0||h>0?"disabled":""}>
          ${c>0?`🔥 Đang Mở Bán (${c}s)`:h>0?`⏳ Hồi sự kiện (${h}s)`:"🎆 Khai Mạc Đêm Mở Bán (18.000K)"}
        </button>
      </div>
    </div>
  `),zi(i),document.querySelectorAll(".btn-set-time").forEach(u=>{u.addEventListener("click",()=>{t.timeOfDay=u.dataset.tmode,r&&r.setTimeOfDay(t.timeOfDay),e.playClick(),o(),Yl(i)})}),(d=document.getElementById("btn-trigger-launch-night"))==null||d.addEventListener("click",()=>{if(t.money<18e3){e.playWarn(),s(`⚠️ Cần ${F(18e3)} chi phí truyền thông sự kiện Đêm Mở Bán!`);return}t.money-=18e3,t.timeOfDay="night",t.launchFrenzyLeft=35,t.lastLaunchAt=Date.now(),r&&(r.setTimeOfDay("night"),r.spawnCoinBurst(0,1.8,1.2,"🎆 ĐÊM MỞ BÁN +30%!",!1)),a(!1),a(!1),a(!1),e.playPaymentOut(),i.gainExp&&i.gainExp(55,"Đêm mở bán"),o(),s("🎆 KHAI MẠC ĐÊM HỘI MỞ BÁN SIÊU PHẨM! Toàn bộ máy tăng giá +30% & tốc độ bán kệ x2.2 trong 35 giây!"),Yl(i)})}function py(i,t="saigon"){const{state:e,sound:n,openModal:s,showToast:o,refreshAllUI:r}=i;n.playClick(),e.franchises=e.franchises||{};function a(){var v;const l=Ri.find(p=>p.id===t)||Ri[0],c=e.franchises[l.id]||{level:0,policy:"balanced"},h=Number(c.level)||0,d=h>=3,u=d?0:l.upgradeCosts[h],m=wc(e),g=Ri.filter(p=>{var f;return(((f=e.franchises[p.id])==null?void 0:f.level)||0)>0}).length;s(`
      ${Ae("🗺️","Bản Đồ Tập Đoàn Chuỗi Chi Nhánh Toàn Quốc",`Đã phủ sóng ${g}/5 Thành phố lớn • Dòng tiền tự động chuyển về Tổng Hành Dinh: +${F(m)} / 6 giây!`,e.money)}
      ${Fi("franchise",e)}

      <div style="display:grid;grid-template-columns:255px 1fr;gap:16px;align-items:stretch;">
        <!-- Bản Đồ Việt Nam 2D Công Nghệ -->
        <div class="lux-card" style="padding:8px;align-items:center;">
          ${cy(e.franchises,l.id)}
          <span style="font-size:10.5px;color:var(--muted);">💡 Bấm vào chấm thành phố trên bản đồ để quản lý</span>
        </div>

        <!-- Bảng Điều Hành Chi Nhánh Đang Chọn -->
        <div class="lux-card" style="justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span class="lux-tag-pill">${l.region} • Cửa hàng trưởng: ${l.manager}</span>
              ${Oi(h,3)}
            </div>
            <h4 style="font-size:18px;font-weight:900;color:var(--gold-bright);margin:6px 0 4px;">🏢 ${l.name}</h4>
            <p style="font-size:12.5px;color:var(--muted);margin-bottom:10px;">${l.desc}</p>

            <!-- Chọn nhanh 5 Thành phố bằng nút bấm -->
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;">
              ${Ri.map(p=>{var y;const f=((y=e.franchises[p.id])==null?void 0:y.level)||0;return`
                  <button type="button" class="station-node-btn ${f>0?"active-staff":""} btn-pick-city" data-city="${p.id}"
                          style="${p.id===l.id?"border-color:#fde047;box-shadow:0 0 10px rgba(250,204,21,0.3);":""}">
                    <i class="station-dot"></i>
                    <span>${p.name.split("•")[1].trim()}</span>
                    <b style="color:#fde047;">${f>0?`C.${f}`:"+"}</b>
                  </button>
                `}).join("")}
            </div>

            ${h>0?`
              <div style="background:rgba(15,23,42,0.85);border:1px solid rgba(74,222,128,0.4);border-radius:12px;padding:10px 12px;margin-bottom:10px;">
                <div style="font-size:11.5px;font-weight:900;color:#86efac;margin-bottom:6px;">📋 ĐỊNH HƯỚNG KINH DOANH CHI NHÁNH:</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;">
                  ${Xl.map(p=>`
                    <button type="button" class="act-btn ${c.policy===p.id?"btn-gold":"btn-blue"} btn-branch-pol"
                            data-pol="${p.id}" style="padding:5px 10px;font-size:11px;">
                      ${p.name}
                    </button>
                  `).join("")}
                </div>
              </div>
            `:""}

            <div style="font-size:12.5px;color:#fde68a;">
              💰 Lợi nhuận chuyển về mỗi 6 giây:
              <strong>${h>0?`+${F(l.incomePer6s[h-1])}`:"0K (Chưa khai trương)"}</strong>
              ${d?"":` → Cấp ${h+1}: <strong style="color:#4ade80">+${F(l.incomePer6s[h])} / 6s</strong>`}
            </div>
          </div>

          <button class="act-btn ${d?"btn-green":"btn-gold"}" id="btn-open-upgrade-branch" ${d?"disabled":""}>
            ${d?"✅ Chi Nhánh Flagship Cấp Tối Đa":`${h===0?"✂️ Cắt Băng Khai Trương Chi Nhánh":`⬆️ Mở Rộng Chi Nhánh Lên Cấp ${h+1}`} • ${F(u)}`}
          </button>
        </div>
      </div>
    `),zi(i),document.querySelectorAll(".vn-city-node, .btn-pick-city").forEach(p=>{p.addEventListener("click",()=>{t=p.dataset.city,n.playClick(),a()})}),document.querySelectorAll(".btn-branch-pol").forEach(p=>{p.addEventListener("click",()=>{e.franchises[l.id]={...c,policy:p.dataset.pol},n.playClick(),r(),a()})}),(v=document.getElementById("btn-open-upgrade-branch"))==null||v.addEventListener("click",()=>{if(d)return;const p=Object.values(e.franchises||{}).filter(y=>((y==null?void 0:y.level)||0)>0).length,f=h===0?4+p*2:4+h*2;if((Number(e.level)||1)<f){n.playWarn(),o(`🔒 Mở/nâng chi nhánh tỉnh thành này yêu cầu Cấp Độ Ông Chủ LV.${f}+ (Hiện tại LV.${e.level||1})!`);return}if(e.money<u){n.playWarn(),o(`⚠️ Cần ${F(u)} vốn đầu tư để mở rộng ${l.name}!`);return}e.money-=u,e.franchises[l.id]={level:h+1,policy:c.policy||"balanced"},n.playPaymentOut(),i.gainExp&&i.gainExp(110,"Mở rộng chi nhánh"),r(),o(`🏢 CHÚC MỪNG TẬP ĐOÀN! ${l.name} đã lên Cấp ${h+1}, đều đặn gửi lợi nhuận về mỗi 6 giây!`),a()})}a()}function vr(i){var l;const{state:t,sound:e,openModal:n,showToast:s,refreshAllUI:o,showroom:r}=i;e.playClick(),mu(t);function a(c){const h=[];return t.inventory.forEach(d=>{d.defects.length===0&&d.model.brand===c&&h.push({phone:d,shelfIdx:null,loc:"Kho"})}),t.shelves.forEach((d,u)=>{d&&d.defects.length===0&&d.model.brand===c&&h.push({phone:d,shelfIdx:u,loc:`Kệ #${u+1}`})}),h}n(`
    ${Ae("📒","Sổ Danh Bạ Khách Ruột Thượng Lưu & Đơn Đặt Trước","Chăm sóc mối quan hệ Khách Quen VIP: Nhận tiền cọc 30% trước, giao máy Zin (hoặc Bản Độ Custom thưởng thêm +22%)!",t.money)}
    ${Fi("vipcrm",t)}

    <div style="display:grid;grid-template-columns:1.1fr 1fr;gap:14px;align-items:start;">
      <!-- Cột Trái: Tin Nhắn Đơn Đặt Trước Có Cọc -->
      <div style="display:flex;flex-direction:column;gap:9px;">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="font-size:12px;font-weight:900;color:var(--gold-bright);">📲 ĐƠN KHÁCH QUEN ĐẶT TRƯỚC (${t.vipPreOrders.length})</span>
          <button class="act-btn btn-blue" id="btn-refresh-vip-orders" style="padding:4px 10px;font-size:11px;">🔄 Mời Thêm Kèo VIP</button>
        </div>

        ${t.vipPreOrders.map((c,h)=>{var y;const d=Ai.find(_=>_.id===c.patronId)||Ai[0],u=Za.find(_=>_.id===c.brandId),m=a(c.brandId),g=m.find(_=>_.phone.customSkin)||m[0]||null,v=!!((y=g==null?void 0:g.phone)!=null&&y.customSkin),p=v?Math.round(c.totalPayout*d.customBonus/100)*100:c.totalPayout,f=c.depositClaimed?p-c.deposit:p;return`
            <div class="lux-card" style="padding:10px 12px;border-color:#eab30888;">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#fde047;font-size:13.5px;">👑 ${d.name}</strong>
                <span class="lux-tag-pill">${(u==null?void 0:u.icon)||"📱"} Cần dòng ${u==null?void 0:u.name} Zin</span>
              </div>
              <div style="font-size:11.5px;color:var(--ivory);margin:4px 0;">
                Ưu tiên mẫu <strong>${c.wantedModelName}</strong> (hoặc máy ${u==null?void 0:u.name} Zin cùng hãng) • Tổng trả: <strong style="color:#4ade80">${F(p)}</strong> ${v?'<span style="color:#e879f9;font-weight:900;">(✨+Thưởng Máy Độ!)</span>':""}
              </div>
              <div style="display:flex;gap:7px;margin-top:4px;">
                ${c.depositClaimed?`<span style="font-size:11px;color:#86efac;align-self:center;font-weight:800;">✓ Đã nhận cọc ${F(c.deposit)}</span>`:`
                  <button class="act-btn btn-amber btn-claim-vip-dep" data-oidx="${h}" style="flex:1;padding:6px 9px;font-size:11px;">
                    💰 Nhận Cọc Trước +${F(c.deposit)}
                  </button>
                `}

                <button class="act-btn ${g?"btn-gold":"btn-blue"} btn-deliver-vip-pre" data-oidx="${h}"
                        style="flex:1.25;padding:6px 9px;font-size:11px;" ${g?"":"disabled"}>
                  ${g?`🚀 Giao ${g.phone.model.name} (+${F(f)})`:`Chưa có ${u==null?void 0:u.name} Zin`}
                </button>
              </div>
            </div>
          `}).join("")}
      </div>

      <!-- Cột Phải: Sổ Danh Bạ 6 Khách Ruột Thượng Lưu & Cấp Thân Thiết -->
      <div style="display:flex;flex-direction:column;gap:7px;">
        <span style="font-size:12px;font-weight:900;color:#c4b5fd;">💎 DANH BẠ 6 MỐI RUỘT THƯỢNG LƯU (Tăng cấp trả giá càng hậu hĩnh)</span>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;">
        ${Ai.map(c=>{const h=t.vipContacts[c.id]||{affinity:1,ordersDone:0},d=Za.find(u=>u.id===c.favBrand);return`
            <div style="display:flex;gap:8px;align-items:center;background:rgba(17,22,35,0.92);border:1px solid rgba(212,176,106,0.28);border-radius:12px;padding:7px 9px;">
              <div style="width:42px;height:42px;flex-shrink:0;">
                ${jn(c.role,"happy").replace('class="chibi-svg','style="width:42px;height:42px;" class="chibi-svg')}
              </div>
              <div style="flex:1;min-width:0;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
                  <strong style="font-size:11.5px;color:#fffbeb;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${c.name}</strong>
                  <span style="font-size:9.5px;font-weight:900;color:#f472b6;white-space:nowrap;">❤️ C.${h.affinity}/5</span>
                </div>
                <div style="font-size:10px;color:#7dd3fc;font-weight:800;">${d==null?void 0:d.name} • ${h.ordersDone} đơn</div>
                <div style="font-size:9.5px;color:var(--muted);margin-top:1px;line-height:1.25;">${c.note}</div>
              </div>
            </div>
          `}).join("")}
        </div>
      </div>
    </div>
  `),zi(i),(l=document.getElementById("btn-refresh-vip-orders"))==null||l.addEventListener("click",()=>{t.vipPreOrders=t.vipPreOrders.filter(c=>c.depositClaimed),ql(t,3),e.playClick(),o(),vr(i)}),document.querySelectorAll(".btn-claim-vip-dep").forEach(c=>{c.addEventListener("click",()=>{const h=t.vipPreOrders[Number(c.dataset.oidx)];!h||h.depositClaimed||(h.depositClaimed=!0,t.money+=h.deposit,t.revenue+=h.deposit,e.playCash(),i.gainExp&&i.gainExp(20,"Nhận cọc VIP"),o(),s(`💰 Đã nhận trước ${F(h.deposit)} tiền cọc giữ kèo VIP!`),vr(i))})}),document.querySelectorAll(".btn-deliver-vip-pre").forEach(c=>{c.addEventListener("click",()=>{const h=Number(c.dataset.oidx),d=t.vipPreOrders[h];if(!d)return;const u=Ai.find(_=>_.id===d.patronId)||Ai[0],m=a(d.brandId),g=m.find(_=>_.phone.customSkin)||m[0];if(!g)return;typeof g.shelfIdx=="number"?t.shelves[g.shelfIdx]=null:t.inventory=t.inventory.filter(_=>_.uid!==g.phone.uid);const v=!!g.phone.customSkin,p=v?Math.round(d.totalPayout*u.customBonus/100)*100:d.totalPayout,f=d.depositClaimed?p-d.deposit:p;t.money+=f,t.revenue+=f,t.rep=Math.min(5,t.rep+.08);const y=t.vipContacts[u.id]||{affinity:1,ordersDone:0};y.ordersDone+=1,y.affinity=Math.min(5,1+Math.floor(y.ordersDone/2)+(v?1:0)),t.vipContacts[u.id]=y,t.vipPreOrders.splice(h,1),ql(t,1),e.playCash(),i.gainExp&&i.gainExp(70,"Giao đơn VIP Ruột"),r&&r.spawnCoinBurst(-.6,1.5,-.5,`+${F(f)} VIP RUỘT!`,!1),o(),s(`👑 Giao siêu phẩm cho mối ruột ${u.name} thành công! Thu về +${F(f)} & lên Thân Thiết C.${y.affinity}!`),vr(i)})})}function my(i){var m,g,v;po();const{state:t,sound:e,openModal:n}=i;e.playClick();const s=Math.max(1,Number(t.level)||1),o=Math.max(0,Number(t.exp)||0),r=fo(s),a=Math.min(100,Math.round(o/Math.max(1,r)*100)),l=_c(s),c=pu(s+1),h=((s-1)*1.5).toFixed(1),d=(s-1)*2,u=Math.min(15,s-1);n(`
    ${Ae("👑",`Hồ Sơ Cấp Độ Ông Chủ — CẤP ${s} (${l.title})`,"Mọi hoạt động soi bệnh, mua bán, sửa máy & nâng cấp đều tích lũy EXP thăng cấp mở khóa đặc quyền vĩnh viễn!",t.money)}

    <!-- Khung Huy Hiệu Cấp Độ Hiện Tại & Thanh EXP Lớn -->
    <div class="lux-card" style="margin-bottom:12px;border-color:${l.color};padding:14px 18px;">
      <div style="display:grid;grid-template-columns:1.25fr 1fr;gap:16px;align-items:center;">
        <div>
          <div style="display:flex;align-items:center;gap:10px;margin-bottom:8px;">
            <span style="background:linear-gradient(135deg,#fde047,#d97706);color:#0b0b0d;font-family:Montserrat,sans-serif;font-size:17px;font-weight:900;padding:6px 14px;border-radius:12px;">
              LV.${s}
            </span>
            <div>
              <div style="font-size:16.5px;font-weight:900;color:${l.color};">${l.icon} ${l.title}</div>
              <div style="font-size:11.5px;color:var(--muted);">Kinh nghiệm hiện tại: <strong style="color:#fde047">${o} / ${r} EXP (${a}%)</strong></div>
            </div>
          </div>

          <div class="shelf-progress-mini" style="height:11px;margin-bottom:8px;">
            <i style="width:${a}%;background:linear-gradient(90deg,#38bdf8,#4ade80,#fde047);"></i>
          </div>

          <div style="font-size:12px;color:#86efac;font-weight:800;">
            🎁 Quà ngay khi lên <strong>CẤP ${s+1}</strong>: <strong style="color:#fde047">+${F(c.money)}</strong> ${c.freeBoxLabel?`<span style="color:#f472b6;">${c.freeBoxLabel}</span>`:"+ 0.05 ★ Uy tín"}!
          </div>
        </div>

        <!-- 3 Đặc Quyền Vĩnh Viễn Đang Kích Hoạt Theo Cấp Độ -->
        <div style="display:flex;flex-direction:column;gap:6px;background:rgba(9,13,22,0.85);border:1px solid rgba(250,204,21,0.3);border-radius:13px;padding:10px 12px;">
          <span style="font-size:10.5px;font-weight:900;color:var(--gold-bright);">✨ ĐẶC QUYỀN UY DANH ĐANG HƯỞNG (Tự cộng vĩnh viễn):</span>
          <div style="font-size:12px;display:flex;justify-content:space-between;"><span>💰 Giá bán lẻ toàn tiệm:</span><strong style="color:#4ade80">+${h}%</strong></div>
          <div style="font-size:12px;display:flex;justify-content:space-between;"><span>⚡ Tốc độ khách chốt kệ 3D:</span><strong style="color:#38bdf8">+${d}%</strong></div>
          <div style="font-size:12px;display:flex;justify-content:space-between;"><span>🤝 Khách nể giảm sàn thu cũ:</span><strong style="color:#fde047">-${u}%</strong></div>
        </div>
      </div>
    </div>

    <!-- Lộ Trình 8 Bậc Danh Hiệu Đế Chế -->
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:7px;flex-wrap:wrap;gap:6px;">
      <span style="font-size:12px;font-weight:900;color:var(--gold-bright);">🏆 LỘ TRÌNH 8 BẬC DANH HIỆU ÔNG CHỦ & ÂM THANH THU NGÂN</span>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        <button type="button" class="act-btn btn-blue" id="btn-cycle-echo-mode" style="padding:4px 10px;font-size:11px;">${e.getEchoModeLabel?e.getEchoModeLabel():"🏛️ Độ vang: SIÊU VANG"}</button>
        <button type="button" class="act-btn btn-green" id="btn-preview-cash-in" style="padding:4px 10px;font-size:11px;">🔊 Nghe Tiếng Thu Tiền Bán Máy</button>
        <button type="button" class="act-btn btn-amber" id="btn-preview-cash-out" style="padding:4px 10px;font-size:11px;">💳 Nghe Tiếng Chi Tiền Mua Hàng</button>
      </div>
    </div>

    <div style="display:grid;grid-template-columns:repeat(4, minmax(0, 1fr));gap:8px;margin-bottom:10px;">
      ${pr.map(p=>{const f=s>=p.minLv&&s<=p.maxLv,y=s>p.maxLv;return`
          <div style="background:${f?"rgba(30,41,59,0.96)":"rgba(14,18,28,0.88)"};border:1.6px solid ${f?p.color:y?"rgba(74,222,128,0.45)":"rgba(255,255,255,0.1)"};border-radius:12px;padding:8px 10px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
              <span style="font-size:18px;">${p.icon}</span>
              <span style="font-size:10px;font-weight:900;color:${f?"#fde047":y?"#4ade80":"#94a3b8"};">
                ${y?"✓ Đã đạt":f?"★ Hiện tại":`Cấp ${p.minLv}+`}
              </span>
            </div>
            <div style="font-size:12px;font-weight:900;color:${p.color};margin:4px 0 2px;">${p.title}</div>
            <div style="font-size:10.5px;color:var(--muted);line-height:1.35;">${p.perkNote}</div>
          </div>
        `}).join("")}
    </div>

    <div style="background:rgba(15,23,42,0.8);border:1px dashed rgba(125,211,252,0.35);border-radius:11px;padding:7px 12px;font-size:11px;color:#bae6fd;display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;">
      <span>🔍 Bắt lỗi máy: <b>+12 EXP</b></span>
      <span>🤝 Thu máy / Khui thùng: <b>+25~35 EXP</b></span>
      <span>🔧 Phẫu thuật sửa Zin: <b>+30 EXP</b></span>
      <span>💰 Bán kệ / Live: <b>+25~40 EXP</b></span>
      <span>👑 Đơn VIP / Độ Vỏ / Cứu Chip: <b>+55~85 EXP</b></span>
      <span>🏢 Mở Chi nhánh / Lên Đời: <b>+110~150 EXP</b></span>
    </div>
  `),(m=document.getElementById("btn-cycle-echo-mode"))==null||m.addEventListener("click",p=>{e.cycleEchoMode&&(e.cycleEchoMode(),p.currentTarget.textContent=e.getEchoModeLabel(),e.playCash())}),(g=document.getElementById("btn-preview-cash-in"))==null||g.addEventListener("click",()=>e.playCash()),(v=document.getElementById("btn-preview-cash-out"))==null||v.addEventListener("click",()=>e.playPaymentOut())}const In="1.2.0",gu=["Giao diện điện thoại chữ to rõ dễ đọc, hiện gọn đủ 100% không cần cuộn","Thêm nút đổi trực tiếp 3 mức cỡ giao diện (Lớn / Rất Lớn / Vừa) góc trên màn hình","Sửa dứt điểm lỗi lặp thông báo cập nhật trên bản Web / PWA"];/*! Capacitor: https://capacitorjs.com/ - MIT License */var Ps;(function(i){i.Unimplemented="UNIMPLEMENTED",i.Unavailable="UNAVAILABLE"})(Ps||(Ps={}));class Na extends Error{constructor(t,e,n){super(t),this.message=t,this.code=e,this.data=n}}const gy=i=>{var t,e;return i!=null&&i.androidBridge?"android":!((e=(t=i==null?void 0:i.webkit)===null||t===void 0?void 0:t.messageHandlers)===null||e===void 0)&&e.bridge?"ios":"web"},vy=i=>{const t=i.CapacitorCustomPlatform||null,e=i.Capacitor||{},n=e.Plugins=e.Plugins||{},s=()=>t!==null?t.name:gy(i),o=()=>s()!=="web",r=d=>{const u=c.get(d);return!!(u!=null&&u.platforms.has(s())||a(d))},a=d=>{var u;return(u=e.PluginHeaders)===null||u===void 0?void 0:u.find(m=>m.name===d)},l=d=>i.console.error(d),c=new Map,h=(d,u={})=>{const m=c.get(d);if(m)return console.warn(`Capacitor plugin "${d}" already registered. Cannot register plugins twice.`),m.proxy;const g=s(),v=a(d);let p;const f=async()=>(!p&&g in u?p=typeof u[g]=="function"?p=await u[g]():p=u[g]:t!==null&&!p&&"web"in u&&(p=typeof u.web=="function"?p=await u.web():p=u.web),p),y=(E,b)=>{var w,R;if(v){const B=v==null?void 0:v.methods.find(N=>b===N.name);if(B)return B.rtype==="promise"?N=>e.nativePromise(d,b.toString(),N):(N,O)=>e.nativeCallback(d,b.toString(),N,O);if(E)return(w=E[b])===null||w===void 0?void 0:w.bind(E)}else{if(E)return(R=E[b])===null||R===void 0?void 0:R.bind(E);throw new Na(`"${d}" plugin is not implemented on ${g}`,Ps.Unimplemented)}},_=E=>{let b;const w=(...R)=>{const B=f().then(N=>{const O=y(N,E);if(O){const q=O(...R);return b=q==null?void 0:q.remove,q}else throw new Na(`"${d}.${E}()" is not implemented on ${g}`,Ps.Unimplemented)});return E==="addListener"&&(B.remove=async()=>b()),B};return w.toString=()=>`${E.toString()}() { [capacitor code] }`,Object.defineProperty(w,"name",{value:E,writable:!1,configurable:!1}),w},x=_("addListener"),C=_("removeListener"),T=(E,b)=>{const w=x({eventName:E},b).then(N=>N),R=async()=>{const N=await w;await C({eventName:E,callbackId:N})},B=new Promise(N=>w.then(()=>N({remove:R})));return B.remove=async()=>{console.warn("Using addListener() without 'await' is deprecated."),await R()},B},A=new Proxy({},{get(E,b){switch(b){case"$$typeof":return;case"toJSON":return()=>({});case"addListener":return v?T:x;case"removeListener":return C;default:return _(b)}}});return n[d]=A,c.set(d,{name:d,proxy:A,platforms:new Set([...Object.keys(u),...v?[g]:[]])}),A};return e.convertFileSrc||(e.convertFileSrc=d=>d),e.getPlatform=s,e.handleError=l,e.isNativePlatform=o,e.isPluginAvailable=r,e.registerPlugin=h,e.Exception=Na,e.DEBUG=!!e.DEBUG,e.isLoggingEnabled=!!e.isLoggingEnabled,e},yy=i=>i.Capacitor=vy(i),Ar=yy(typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}),Bs=Ar.registerPlugin;class Sc{constructor(){this.listeners={},this.retainedEventArguments={},this.windowListeners={}}addListener(t,e){let n=!1;this.listeners[t]||(this.listeners[t]=[],n=!0),this.listeners[t].push(e);const o=this.windowListeners[t];o&&!o.registered&&this.addWindowListener(o),n&&this.sendRetainedArgumentsForEvent(t);const r=async()=>this.removeListener(t,e);return Promise.resolve({remove:r})}async removeAllListeners(){this.listeners={};for(const t in this.windowListeners)this.removeWindowListener(this.windowListeners[t]);this.windowListeners={}}notifyListeners(t,e,n){const s=this.listeners[t];if(!s){if(n){let o=this.retainedEventArguments[t];o||(o=[]),o.push(e),this.retainedEventArguments[t]=o}return}s.forEach(o=>o(e))}hasListeners(t){var e;return!!(!((e=this.listeners[t])===null||e===void 0)&&e.length)}registerWindowListener(t,e){this.windowListeners[e]={registered:!1,windowEventName:t,pluginEventName:e,handler:n=>{this.notifyListeners(e,n)}}}unimplemented(t="not implemented"){return new Ar.Exception(t,Ps.Unimplemented)}unavailable(t="not available"){return new Ar.Exception(t,Ps.Unavailable)}async removeListener(t,e){const n=this.listeners[t];if(!n)return;const s=n.indexOf(e);s!==-1&&this.listeners[t].splice(s,1),this.listeners[t].length||this.removeWindowListener(this.windowListeners[t])}addWindowListener(t){window.addEventListener(t.windowEventName,t.handler),t.registered=!0}removeWindowListener(t){t&&(window.removeEventListener(t.windowEventName,t.handler),t.registered=!1)}sendRetainedArgumentsForEvent(t){const e=this.retainedEventArguments[t];e&&(delete this.retainedEventArguments[t],e.forEach(n=>{this.notifyListeners(t,n)}))}}const Jh=i=>encodeURIComponent(i).replace(/%(2[346B]|5E|60|7C)/g,decodeURIComponent).replace(/[()]/g,escape),td=i=>i.replace(/(%[\dA-F]{2})+/gi,decodeURIComponent);class xy extends Sc{async getCookies(){const t=document.cookie,e={};return t.split(";").forEach(n=>{if(n.length<=0)return;let[s,o]=n.replace(/=/,"CAP_COOKIE").split("CAP_COOKIE");s=td(s).trim(),o=td(o).trim(),e[s]=o}),e}async setCookie(t){try{const e=Jh(t.key),n=Jh(t.value),s=t.expires?`; expires=${t.expires.replace("expires=","")}`:"",o=(t.path||"/").replace("path=",""),r=t.url!=null&&t.url.length>0?`domain=${t.url}`:"";document.cookie=`${e}=${n||""}${s}; path=${o}; ${r};`}catch(e){return Promise.reject(e)}}async deleteCookie(t){try{document.cookie=`${t.key}=; Max-Age=0`}catch(e){return Promise.reject(e)}}async clearCookies(){try{const t=document.cookie.split(";")||[];for(const e of t)document.cookie=e.replace(/^ +/,"").replace(/=.*/,`=;expires=${new Date().toUTCString()};path=/`)}catch(t){return Promise.reject(t)}}async clearAllCookies(){try{await this.clearCookies()}catch(t){return Promise.reject(t)}}}Bs("CapacitorCookies",{web:()=>new xy});const by=async i=>new Promise((t,e)=>{const n=new FileReader;n.onload=()=>{const s=n.result;t(s.indexOf(",")>=0?s.split(",")[1]:s)},n.onerror=s=>e(s),n.readAsDataURL(i)}),_y=(i={})=>{const t=Object.keys(i);return Object.keys(i).map(s=>s.toLocaleLowerCase()).reduce((s,o,r)=>(s[o]=i[t[r]],s),{})},My=(i,t=!0)=>i?Object.entries(i).reduce((n,s)=>{const[o,r]=s;let a,l;return Array.isArray(r)?(l="",r.forEach(c=>{a=t?encodeURIComponent(c):c,l+=`${o}=${a}&`}),l.slice(0,-1)):(a=t?encodeURIComponent(r):r,l=`${o}=${a}`),`${n}&${l}`},"").substr(1):null,wy=(i,t={})=>{const e=Object.assign({method:i.method||"GET",headers:i.headers},t),s=_y(i.headers)["content-type"]||"";if(typeof i.data=="string")e.body=i.data;else if(s.includes("application/x-www-form-urlencoded")){const o=new URLSearchParams;for(const[r,a]of Object.entries(i.data||{}))o.set(r,a);e.body=o.toString()}else if(s.includes("multipart/form-data")||i.data instanceof FormData){const o=new FormData;if(i.data instanceof FormData)i.data.forEach((a,l)=>{o.append(l,a)});else for(const a of Object.keys(i.data))o.append(a,i.data[a]);e.body=o;const r=new Headers(e.headers);r.delete("content-type"),e.headers=r}else(s.includes("application/json")||typeof i.data=="object")&&(e.body=JSON.stringify(i.data));return e};class Sy extends Sc{async request(t){const e=wy(t,t.webFetchExtra),n=My(t.params,t.shouldEncodeUrlParams),s=n?`${t.url}?${n}`:t.url,o=await fetch(s,e),r=o.headers.get("content-type")||"";let{responseType:a="text"}=o.ok?t:{};r.includes("application/json")&&(a="json");let l,c;switch(a){case"arraybuffer":case"blob":c=await o.blob(),l=await by(c);break;case"json":l=await o.json();break;case"document":case"text":default:l=await o.text()}const h={};return o.headers.forEach((d,u)=>{h[u]=d}),{data:l,headers:h,status:o.status,url:o.url}}async get(t){return this.request(Object.assign(Object.assign({},t),{method:"GET"}))}async post(t){return this.request(Object.assign(Object.assign({},t),{method:"POST"}))}async put(t){return this.request(Object.assign(Object.assign({},t),{method:"PUT"}))}async patch(t){return this.request(Object.assign(Object.assign({},t),{method:"PATCH"}))}async delete(t){return this.request(Object.assign(Object.assign({},t),{method:"DELETE"}))}}Bs("CapacitorHttp",{web:()=>new Sy});var ed;(function(i){i.Dark="DARK",i.Light="LIGHT",i.Default="DEFAULT"})(ed||(ed={}));var nd;(function(i){i.StatusBar="StatusBar",i.NavigationBar="NavigationBar"})(nd||(nd={}));class Ty extends Sc{async setStyle(){this.unavailable("not available for web")}async setAnimation(){this.unavailable("not available for web")}async show(){this.unavailable("not available for web")}async hide(){this.unavailable("not available for web")}}Bs("SystemBars",{web:()=>new Ty});const id=Bs("App",{web:()=>Sr(()=>import("./web-wyAoAOtJ.js"),[],import.meta.url).then(i=>new i.AppWeb)}),Ey="__capgo_keep_url_path_after_reload",Da="__capgo_history_stack__",sd=100,Cy=typeof window<"u"&&typeof document<"u"&&typeof history<"u";if(Cy){const i=window;if(!i.__capgoHistoryPatched){i.__capgoHistoryPatched=!0;const t=()=>{try{if(i.__capgoKeepUrlPathAfterReload)return!0}catch{}try{return window.localStorage.getItem(Ey)==="1"}catch{return!1}},e=()=>{try{const C=window.sessionStorage.getItem(Da);if(!C)return{stack:[],index:-1};const T=JSON.parse(C);return!T||!Array.isArray(T.stack)||typeof T.index!="number"?{stack:[],index:-1}:T}catch{return{stack:[],index:-1}}},n=(C,T)=>{try{window.sessionStorage.setItem(Da,JSON.stringify({stack:C,index:T}))}catch{}},s=()=>{try{window.sessionStorage.removeItem(Da)}catch{}},o=C=>{try{const T=C??window.location.href,A=new URL(T instanceof URL?T.toString():T,window.location.href);return`${A.pathname}${A.search}${A.hash}`}catch{return null}},r=(C,T)=>{if(C.length<=sd)return{stack:C,index:T};const A=C.length-sd,E=C.slice(A),b=Math.max(0,T-A);return{stack:E,index:b}},a=C=>{document.readyState==="complete"||document.readyState==="interactive"?C():window.addEventListener("DOMContentLoaded",C,{once:!0})};let l=!1,c=!1,h=!1;const d=()=>{if(!l)return;const C=e(),T=o();if(T){if(C.stack.length===0){C.stack.push(T),C.index=0,n(C.stack,C.index);return}(C.index<0||C.index>=C.stack.length)&&(C.index=C.stack.length-1),C.stack[C.index]!==T&&(C.stack[C.index]=T,n(C.stack,C.index))}},u=(C,T)=>{if(!l||c)return;const A=o(C);if(!A)return;let{stack:E,index:b}=e();E.length===0?(E.push(A),b=E.length-1):T?((b<0||b>=E.length)&&(b=E.length-1),E[b]=A):b>=E.length-1?(E.push(A),b=E.length-1):(E=E.slice(0,b+1),E.push(A),b=E.length-1),{stack:E,index:b}=r(E,b),n(E,b)},m=()=>{if(!l||c)return;const C=e();if(C.stack.length===0){d();return}const T=C.index>=0&&C.index<C.stack.length?C.index:C.stack.length-1,A=o();if(C.stack.length===1&&A===C.stack[0])return;const E=C.stack[0];if(!E)return;c=!0;try{history.replaceState(history.state,document.title,E);for(let R=1;R<C.stack.length;R+=1)history.pushState(history.state,document.title,C.stack[R])}catch{c=!1;return}c=!1;const b=C.stack.length-1,w=T-b;w!==0?history.go(w):(history.replaceState(history.state,document.title,C.stack[T]),window.dispatchEvent(new PopStateEvent("popstate")))},g=()=>{!l||h||(h=!0,a(()=>{h=!1,m()}))};let v=null,p=null;const f=()=>{if(!l||c)return;const C=o();if(!C)return;const T=e(),A=T.stack.lastIndexOf(C);A>=0?T.index=A:(T.stack.push(C),T.index=T.stack.length-1);const E=r(T.stack,T.index);n(E.stack,E.index)},y=()=>{v&&p||(v=history.pushState,p=history.replaceState,history.pushState=function(T,A,E){const b=v==null?void 0:v.call(history,T,A,E);return u(E,!1),b},history.replaceState=function(T,A,E){const b=p==null?void 0:p.call(history,T,A,E);return u(E,!0),b},window.addEventListener("popstate",f))},_=()=>{v&&(history.pushState=v,v=null),p&&(history.replaceState=p,p=null),window.removeEventListener("popstate",f)},x=C=>{if(l===C){l&&(d(),g());return}l=C,l?(y(),d(),g()):(_(),s())};window.addEventListener("CapacitorUpdaterKeepUrlPathAfterReload",C=>{var T;const A=C,E=(T=A==null?void 0:A.detail)===null||T===void 0?void 0:T.enabled;typeof E=="boolean"?(i.__capgoKeepUrlPathAfterReload=E,x(E)):(i.__capgoKeepUrlPathAfterReload=!0,x(!0))}),x(t())}}var od;(function(i){i[i.UNKNOWN=0]="UNKNOWN",i[i.UPDATE_NOT_AVAILABLE=1]="UPDATE_NOT_AVAILABLE",i[i.UPDATE_AVAILABLE=2]="UPDATE_AVAILABLE",i[i.UPDATE_IN_PROGRESS=3]="UPDATE_IN_PROGRESS"})(od||(od={}));var rd;(function(i){i[i.UNKNOWN=0]="UNKNOWN",i[i.PENDING=1]="PENDING",i[i.DOWNLOADING=2]="DOWNLOADING",i[i.INSTALLING=3]="INSTALLING",i[i.INSTALLED=4]="INSTALLED",i[i.FAILED=5]="FAILED",i[i.CANCELED=6]="CANCELED",i[i.DOWNLOADED=11]="DOWNLOADED"})(rd||(rd={}));var ad;(function(i){i[i.OK=0]="OK",i[i.CANCELED=1]="CANCELED",i[i.FAILED=2]="FAILED",i[i.NOT_AVAILABLE=3]="NOT_AVAILABLE",i[i.NOT_ALLOWED=4]="NOT_ALLOWED",i[i.INFO_MISSING=5]="INFO_MISSING"})(ad||(ad={}));const bs=Bs("CapacitorUpdater",{web:()=>Sr(()=>import("./web-Clwplc2k.js"),[],import.meta.url).then(i=>new i.CapacitorUpdaterWeb)}),Ay="https://raw.githubusercontent.com/lcltaro999-byte/ong-chu-ban-phone/main/version.json",qn=Ar.isNativePlatform(),_n=qn?Bs("ApkUpdater"):null,ld="zp_banphone_seen_ver",Lr="zp_banphone_pending_notes",Pr="zp_banphone_web_upd_tried",vu="zp_banphone_web_upd_dismissed";let qt={openModal:null,closeModal:null,showToast:null,sound:null},Ba=!1,Zl=null,di=null,jl=null,ms=null,yu=0,js=null;const Ni={isNative:qn,build:0,apkVersion:""},je=i=>String(i??"").replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Ua=i=>(i/1048576).toFixed(1).replace(".",",");function Rr(i,t){const e=String(i||"0.0.0").split(".").map(Number),n=String(t||"0.0.0").split(".").map(Number);for(let s=0;s<3;s++){const o=(e[s]||0)-(n[s]||0);if(o!==0)return o}return 0}function wn(i){qt.showToast&&qt.showToast(i)}function Ly(){if(qn||typeof navigator>"u"||!("serviceWorker"in navigator))return;const i=window.location.hostname;i==="localhost"||i==="127.0.0.1"||navigator.serviceWorker.register("./sw.js").then(t=>{setInterval(()=>t.update().catch(()=>{}),900*1e3)}).catch(()=>{})}async function Py(i={}){if(qt={...qt,...i},!qn&&typeof window<"u"){if(window.location.search&&/[?&]v=/.test(window.location.search))try{window.history.replaceState(null,"",window.location.pathname+window.location.hash)}catch{}try{const e=sessionStorage.getItem(Pr);e&&Rr(In,e)>=0&&sessionStorage.removeItem(Pr)}catch{}window.addEventListener("beforeinstallprompt",e=>{e.preventDefault(),js=e}),Ly()}if(qn){try{await bs.notifyAppReady()}catch{}try{const e=await id.getInfo();Ni.build=Number(e.build)||0,Ni.apkVersion=e.version||""}catch{}}try{const e=localStorage.getItem(ld),n=localStorage.getItem(Lr);if(e&&e!==In){let s=gu;if(n)try{const o=JSON.parse(n);Array.isArray(o)&&o.length>0&&(s=o)}catch{}localStorage.removeItem(Lr),setTimeout(()=>xu(In,s),1800)}localStorage.setItem(ld,In)}catch{}const t=!qn&&typeof window<"u"&&(window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1");t||(setTimeout(()=>Qs(!1),5e3),setInterval(()=>Qs(!1),900*1e3)),qn?id.addListener("resume",async()=>{if(ms&&_n)try{const{allowed:e}=await _n.canInstall();if(e){const n=ms.info;ms=null,await Tc(n);return}}catch{}!di&&!ms&&Qs(!1)}):typeof document<"u"&&!t&&document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&Qs(!1)})}async function Ry(){return js?(js.prompt(),await js.userChoice.catch(()=>{}),js=null,!0):(wn('📲 Trên iPhone (Safari): bấm nút Chia sẻ [↑] → chọn "Thêm vào MH chính" để chơi Fullscreen ngang như App!'),!1)}function xu(i=In,t=gu){var e;qt.openModal&&(qt.openModal(`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">🎉</div>
        <div>
          <h3 class="lux-title">Có Gì Mới — Phiên Bản v${je(i)}</h3>
          <p class="lux-sub">Toàn bộ tiền vốn, kho máy, nhân viên và cấp độ Ông Chủ của bạn được giữ nguyên 100%!</p>
        </div>
      </div>
    </div>

    <div class="lux-card" style="padding:14px 18px;margin-bottom:14px;">
      <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:13px;line-height:1.5;color:var(--ivory);">
        ${(t||[]).map(n=>`<li>${je(n)}</li>`).join("")}
      </ul>
    </div>

    <button type="button" class="act-btn btn-gold" id="btn-close-whatsnew" style="width:100%;padding:11px;font-size:13.5px;">
      🚀 Tuyệt Vời — Vào Tiệm Ngay!
    </button>
  `),(e=document.getElementById("btn-close-whatsnew"))==null||e.addEventListener("click",()=>{var n,s,o;(s=(n=qt.sound)==null?void 0:n.playClick)==null||s.call(n),(o=qt.closeModal)==null||o.call(qt)}))}async function ky(){var n,s;const i=Date.now(),t=qn?[`${Ay}?t=${i}`]:[`./version.json?t=${i}`];let e=null;for(const o of t)try{const r=await fetch(o,{cache:"no-store"});if(!r.ok)continue;const a=await r.json();a&&(a.web||a.apk)&&(!e||Rr((n=a.web)==null?void 0:n.version,(s=e.web)==null?void 0:s.version)>0)&&(e=a)}catch{}return e}async function Qs(i=!1){var t,e;if(di){i&&di.openProgressModal&&di.openProgressModal();return}if(jl){await Tc(jl);return}if(Zl){Mu(Zl);return}if(!Ba){Ba=!0;try{i&&wn("🔄 Đang kiểm tra phiên bản mới từ máy chủ ZELDA PHONE...");const n=await ky();if(!n){i&&wn(`✅ Bạn đang dùng bản mới nhất (v${In})!`);return}if(qn){if(n.apk&&Number(n.apk.code)>Ni.build){if(!i&&!n.apk.force&&yu===Number(n.apk.code))return;Uy(n.apk);return}if(n.web&&n.web.url&&n.web.checksum&&Rr(n.web.version,In)>0&&(Number(n.web.minApk)||0)<=Ni.build){await By(n.web);return}}else if(n.web&&Rr(n.web.version,In)>0){if(!i)try{const o=sessionStorage.getItem(Pr),r=sessionStorage.getItem(vu);if(o===n.web.version||r===n.web.version)return}catch{}if(!await Iy()&&!i)return;Ny(n.web),i&&Dy(n.web);return}i&&((e=(t=qt.sound)==null?void 0:t.playSuccess)==null||e.call(t),wn(`✅ Tiệm của bạn đang chạy phiên bản mới nhất (v${In})!`))}catch{i&&wn("⚠️ Không thể kết nối kiểm tra bản mới, vui lòng thử lại sau.")}finally{Ba=!1}}}async function Iy(){try{const i=Array.from(document.querySelectorAll("script[src]")).map(o=>o.getAttribute("src")||"").filter(o=>o.includes("assets/index-"));if(i.length===0)return!0;const t=window.location.origin+window.location.pathname,e=await fetch(`${t}?_check=${Date.now()}`,{cache:"reload"});if(!e.ok)return!0;const n=await e.text();return!i.some(o=>{const r=o.split("/").pop().split("?")[0];return r&&n.includes(r)})}catch{return!0}}async function bu(i=null){const t=String((i==null?void 0:i.version)||"");try{if(t&&sessionStorage.setItem(Pr,t),i!=null&&i.notes&&localStorage.setItem(Lr,JSON.stringify(i.notes)),"serviceWorker"in navigator){const s=await navigator.serviceWorker.getRegistrations();s.forEach(o=>{var r;return(r=o.active)==null?void 0:r.postMessage({type:"CLEAR_CACHE_AND_UPDATE"})}),await Promise.all(s.map(o=>o.unregister())).catch(()=>{})}if("caches"in window){const s=await caches.keys();await Promise.all(s.map(o=>caches.delete(o))).catch(()=>{})}await fetch(window.location.origin+window.location.pathname,{cache:"reload"}).catch(()=>{})}catch{}const n=`${window.location.origin+window.location.pathname}?v=${encodeURIComponent(t||"latest")}_${Date.now()}`;window.location.replace(n)}function _u(i){try{i&&sessionStorage.setItem(vu,String(i))}catch{}}function Ny(i){var e,n;if(document.getElementById("ota-update-banner"))return;const t=document.createElement("div");t.id="ota-update-banner",t.style.cssText=["position:fixed","top:102px","left:50%","transform:translateX(-50%)","z-index:85","display:flex","align-items:center","gap:10px","background:linear-gradient(135deg,rgba(20,26,42,0.97),rgba(42,28,10,0.97))","border:1.8px solid #fde047","border-radius:999px","padding:7px 14px","box-shadow:0 10px 28px rgba(0,0,0,0.65),0 0 18px rgba(250,204,21,0.38)","color:#fffbeb","font-size:12px","font-weight:800"].join(";"),t.innerHTML=`
    <span>🚀 Đã có bản cập nhật mới <strong style="color:#fde047">v${je(i.version)}</strong>!</span>
    <button type="button" id="btn-web-upd-now" class="act-btn btn-gold" style="padding:4px 12px;font-size:11.5px;">⚡ Cập Nhật Ngay</button>
    <button type="button" id="btn-web-upd-later" style="background:transparent;border:none;color:#94a3b8;cursor:pointer;font-weight:900;font-size:14px;">✕</button>
  `,document.body.appendChild(t),(e=document.getElementById("btn-web-upd-now"))==null||e.addEventListener("click",()=>bu(i)),(n=document.getElementById("btn-web-upd-later"))==null||n.addEventListener("click",()=>{_u(i==null?void 0:i.version),t.remove()})}function Dy(i){var t,e,n;qt.openModal&&(qt.openModal(`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">🚀</div>
        <div>
          <h3 class="lux-title">Đã Có Bản Cập Nhật Mới v${je(i.version)}!</h3>
          <p class="lux-sub"> Xóa cache cũ và tải tính năng mới ngay lập tức — giữ nguyên 100% tiền vốn & tiến trình tiệm!</p>
        </div>
      </div>
    </div>
    ${(t=i.notes)!=null&&t.length?`
      <div class="lux-card" style="padding:12px 16px;margin-bottom:12px;">
        <div style="font-size:12px;font-weight:900;color:var(--gold-bright);margin-bottom:6px;">✨ ĐIỂM MỚI TRONG BẢN v${je(i.version)}:</div>
        <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.5;">
          ${i.notes.map(s=>`<li>${je(s)}</li>`).join("")}
        </ul>
      </div>
    `:""}
    <div style="display:flex;gap:10px;">
      <button type="button" class="act-btn btn-blue" id="btn-wmod-later" style="flex:1;">Để Sau</button>
      <button type="button" class="act-btn btn-gold" id="btn-wmod-now" style="flex:1.4;">⚡ Cập Nhật Ngay</button>
    </div>
  `),(e=document.getElementById("btn-wmod-later"))==null||e.addEventListener("click",()=>{var s;_u(i==null?void 0:i.version),(s=qt.closeModal)==null||s.call(qt)}),(n=document.getElementById("btn-wmod-now"))==null||n.addEventListener("click",()=>bu(i)))}async function By(i){var n;let e=((await bs.list().catch(()=>({bundles:[]}))).bundles||[]).find(s=>s.version===i.version&&s.status!=="error");if(!e){wn(`⬇️ Đang tải ngầm bản cập nhật v${i.version}…`);const s=await bs.addListener("updaterEvent",()=>{}).catch(()=>null);try{e=await bs.download({url:i.url,version:i.version,checksum:i.checksum})}finally{(n=s==null?void 0:s.remove)==null||n.call(s)}}Zl=e;try{localStorage.setItem(Lr,JSON.stringify(i.notes||[]))}catch{}Mu(e,i.notes)}function Mu(i,t=[]){var e,n,s,o;qt.openModal&&((n=(e=qt.sound)==null?void 0:e.playSuccess)==null||n.call(e),qt.openModal(`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">✨</div>
        <div>
          <h3 class="lux-title">Bản Cập Nhật v${je(i.version)} Đã Sẵn Sàng!</h3>
          <p class="lux-sub">Đã tải ngầm hoàn tất! Khởi động lại game 1 giây để áp dụng bản mới (giữ nguyên 100% tiệm & tiền vốn).</p>
        </div>
      </div>
    </div>
    ${t!=null&&t.length?`
      <div class="lux-card" style="padding:12px 16px;margin-bottom:12px;">
        <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.5;">
          ${t.map(r=>`<li>${je(r)}</li>`).join("")}
        </ul>
      </div>
    `:""}
    <div style="display:flex;gap:10px;">
      <button type="button" class="act-btn btn-blue" id="btn-ota-next" style="flex:1;">Để Lần Mở Sau</button>
      <button type="button" class="act-btn btn-green" id="btn-ota-apply" style="flex:1.4;">🚀 Cập Nhật Ngay</button>
    </div>
  `),(s=document.getElementById("btn-ota-next"))==null||s.addEventListener("click",()=>{var r;bs.next({id:i.id}).catch(()=>{}),(r=qt.closeModal)==null||r.call(qt)}),(o=document.getElementById("btn-ota-apply"))==null||o.addEventListener("click",()=>{bs.set({id:i.id})}))}function Uy(i){var t,e,n;qt.openModal&&(qt.openModal(`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">📲</div>
        <div>
          <h3 class="lux-title">Có Phiên Bản Lớn v${je(i.name)} ${i.size?`(${je(i.size)})`:""}</h3>
          <p class="lux-sub">Tải trực tiếp ngay trong nền game, cài đè giữ nguyên 100% cửa tiệm, nhân sự và tiền vốn!</p>
        </div>
      </div>
    </div>
    ${(t=i.notes)!=null&&t.length?`
      <div class="lux-card" style="padding:12px 16px;margin-bottom:12px;">
        <ul style="margin:0;padding-left:18px;font-size:12.5px;line-height:1.5;">
          ${i.notes.map(s=>`<li>${je(s)}</li>`).join("")}
        </ul>
      </div>
    `:""}
    <div style="display:flex;gap:10px;">
      ${i.force?"":'<button type="button" class="act-btn btn-blue" id="btn-apk-later" style="flex:1;">Để Sau</button>'}
      <button type="button" class="act-btn btn-gold" id="btn-apk-start" style="flex:1.4;">⬇️ Cập Nhật Ngay</button>
    </div>
  `),(e=document.getElementById("btn-apk-later"))==null||e.addEventListener("click",()=>{var s;yu=Number(i.code)||0,(s=qt.closeModal)==null||s.call(qt)}),(n=document.getElementById("btn-apk-start"))==null||n.addEventListener("click",()=>Oy(i)))}async function Oy(i){var o;if(!_n||di)return;const t={info:i,pct:0,loaded:0,total:0,inBackground:!1,openProgressModal:null};di=t;const e=()=>{const r=Math.max(0,t.pct),a=document.getElementById("apk-dl-pct"),l=document.getElementById("apk-dl-mb"),c=document.getElementById("apk-dl-fill");a&&(a.textContent=`${t.pct>=0?r:"…"}%`),l&&(l.textContent=t.total>0?`${Ua(t.loaded)} / ${Ua(t.total)} MB`:t.loaded>0?`${Ua(t.loaded)} MB`:"Đang kết nối máy chủ…"),c&&(c.style.width=`${r}%`)},n=()=>{var r,a;t.inBackground=!1,qt.openModal&&(qt.openModal(`
      <div class="lux-hero">
        <div class="lux-hero-left">
          <div class="lux-emblem">⬇️</div>
          <div>
            <h3 class="lux-title">Đang Tải Bản Cập Nhật v${je(i.name)}</h3>
            <p class="lux-sub">Bạn có thể bấm "Chạy ngầm" để vừa buôn bán điện thoại vừa đợi tải xong!</p>
          </div>
        </div>
      </div>
      <div class="lux-card" style="padding:16px;margin-bottom:12px;">
        <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:900;margin-bottom:8px;">
          <strong id="apk-dl-pct" style="color:#fde047;">0%</strong>
          <span id="apk-dl-mb" style="color:var(--muted);">Đang kết nối máy chủ…</span>
        </div>
        <div class="shelf-progress-mini" style="height:10px;">
          <i id="apk-dl-fill" style="width:0%;"></i>
        </div>
      </div>
      ${i.force?"":`
        <div style="display:flex;gap:10px;">
          <button type="button" class="act-btn btn-red" id="btn-apk-cancel" style="flex:1;">Hủy Tải</button>
          <button type="button" class="act-btn btn-gold" id="btn-apk-bg" style="flex:1.3;">🏃 Chạy Ngầm</button>
        </div>
      `}
    `),e(),(r=document.getElementById("btn-apk-cancel"))==null||r.addEventListener("click",()=>{_n.cancel().catch(()=>{})}),(a=document.getElementById("btn-apk-bg"))==null||a.addEventListener("click",()=>{var l;t.inBackground=!0,(l=qt.closeModal)==null||l.call(qt),wn(`⬇️ Đang tải ngầm bản v${i.name}, tải xong sẽ báo bạn cài đặt ngay!`)}))};t.openProgressModal=n,n();let s=null;try{s=await _n.addListener("progress",a=>{t.pct=typeof a.percent=="number"?a.percent:-1,t.loaded=a.loaded||0,t.total=a.total||0,t.inBackground||e()});const r=i.url.includes("?")?"&":"?";await _n.download({url:`${i.url}${r}v=${i.code}`,tag:String(i.code)})}catch(r){if(s==null||s.remove(),di=null,(r==null?void 0:r.code)==="CANCELLED"){(o=qt.closeModal)==null||o.call(qt),wn("Đã hủy tải bản cập nhật.");return}wn(`⚠️ Gián đoạn tải bản mới: ${(r==null?void 0:r.message)||"Lỗi mạng"}`);return}s==null||s.remove(),di=null,jl=i,await Tc(i)}async function Tc(i){var e,n,s;if(!_n||!qt.openModal)return;let t=!0;try{t=(await _n.canInstall()).allowed}catch{}if(!t){qt.openModal(`
      <div class="lux-hero">
        <div class="lux-hero-left">
          <div class="lux-emblem">🔐</div>
          <div>
            <h3 class="lux-title">Cấp Quyền Cài Bản Nâng Cấp</h3>
            <p class="lux-sub">Đã tải xong v${je(i.name)}! Lần đầu tiên, Android cần bạn gạt bật "Cho phép từ nguồn này" rồi quay lại game.</p>
          </div>
        </div>
      </div>
      <div style="display:flex;gap:10px;">
        ${i.force?"":'<button type="button" class="act-btn btn-blue" id="btn-perm-later" style="flex:1;">Để Sau</button>'}
        <button type="button" class="act-btn btn-gold" id="btn-perm-open" style="flex:1.4;">⚙️ Mở Cài Đặt Quyền</button>
      </div>
    `),ms={info:i},(e=document.getElementById("btn-perm-later"))==null||e.addEventListener("click",()=>{var o;ms=null,(o=qt.closeModal)==null||o.call(qt)}),(n=document.getElementById("btn-perm-open"))==null||n.addEventListener("click",()=>{_n.openInstallSettings().catch(()=>wn("Không mở được cài đặt quyền."))});return}qt.openModal(`
    <div class="lux-hero">
      <div class="lux-hero-left">
        <div class="lux-emblem">✅</div>
        <div>
          <h3 class="lux-title">Đã Tải Xong Bản v${je(i.name)}!</h3>
          <p class="lux-sub">Bấm Cài Đặt Ngay trên hộp thoại Android để nâng cấp (giữ nguyên toàn bộ dữ liệu cửa tiệm).</p>
        </div>
      </div>
    </div>
    <button type="button" class="act-btn btn-green" id="btn-apk-install-now" style="width:100%;padding:11px;">📲 Cài Đặt Ngay</button>
  `),(s=document.getElementById("btn-apk-install-now"))==null||s.addEventListener("click",()=>{_n.install().catch(o=>wn("Không mở được trình cài đặt: "+((o==null?void 0:o.message)||o)))});try{await _n.install()}catch{}}const wu="zp_banphone_save_v1",Ye=i=>i[Math.floor(Math.random()*i.length)],Rs=()=>Math.random().toString(36).slice(2,9),Ce=(i,t,e)=>Math.max(t,Math.min(e,i));function Ql(){return{playerId:"zp_"+Rs()+Date.now().toString(36).slice(-4),ownerName:"Ông Chủ Tí",shopName:"",hasNamedShop:!1,money:45e3,revenue:0,level:1,exp:0,rep:4.6,day:1,tier:1,marketEventId:xr[0].id,inventory:[],shelves:[null,null],staff:{sales:0,tech:0,streamer:0,appraiser:0,promoter:0,accountant:0},accessories:{glass_film:0,phone_case:0,fast_charger:0,tws_buds:0},security:{camera_ai:0,guard:0},decor:{},techGear:{ai_lens:0,factory_parts:0,hk_contract:0,express_bench:0},marketing:{street_billboard:0,tiktok_viral:0,gold_warranty:0,vip_lounge_card:0},luckyCatLevel:1,lastCatPetAt:0,installments:[],installmentOffers:[],stats:{phonesBought:0,phonesRepaired:0,liveSales:0,auctionsWon:0,thievesCaught:0,installmentsSigned:0,staffSalesCount:0,staffRepairsCount:0,staffLiveCount:0,staffAppraiseCount:0,staffPromoEarned:0,staffDebtCollected:0,customModsDone:0,dataRescuesDone:0},customCollection:[],rival:{activeTrickId:null,counterLeft:0,counterId:null,wins:0,duelActive:!1,duelLeft:0,myDuelRev:0,rivalDuelRev:0,duelTarget:65e3},activeRescueCase:null,timeOfDay:"sunset",launchFrenzyLeft:0,lastLaunchAt:0,franchises:{},vipContacts:{},vipPreOrders:[],claimedAchievements:[],freeBoxes:{box_basic:0,box_mid:0,box_flagship:0},usedCodes:[],difficulty:"realistic",pricingMode:"standard",accessoryStock:100,bankLoan:0,unpaidPayroll:!1,dayStartRevenue:0,dayRevenue:0,dayPurchaseSpend:0,dayStreak:0,lastStreakDay:0,missionDay:1,dailyMissions:[],dailyHistory:[]}}let M=Fy(),Se=[],Et=null,zr=!1,kr=null;function ro(i){if(!i)return null;const t=Ms.find(e=>e.id===i.modelId)||cu.find(e=>e.id===i.modelId)||Ms[0];return{uid:i.uid||Rs(),modelId:t.id,model:t,defects:Array.isArray(i.defects)?[...i.defects]:[],discovered:Array.isArray(i.discovered)?[...i.discovered]:[],costPaid:Number(i.costPaid)||Math.round(t.baseValue*.65),shelfTimer:Number(i.shelfTimer)||0,customSkin:i.customSkin||null,customSkinName:i.customSkinName||null,customValueMult:Number(i.customValueMult)||1,customSkinColor:i.customSkinColor||null,customSkinPrimary:i.customSkinPrimary||null,engraveText:i.engraveText||null,ageDays:Number(i.ageDays)||0}}function cd(i){return i?{uid:i.uid,modelId:i.model.id,defects:i.defects,discovered:i.discovered,costPaid:i.costPaid,customSkin:i.customSkin||null,customSkinName:i.customSkinName||null,customValueMult:i.customValueMult||1,customSkinColor:i.customSkinColor||null,customSkinPrimary:i.customSkinPrimary||null,engraveText:i.engraveText||null,ageDays:Number(i.ageDays)||0}:null}function Fy(){try{const e=JSON.parse(localStorage.getItem(wu)||"null");if(e&&e.playerId){const n=Ql(),s={...n,...e,staff:{...n.staff,...e.staff||{}},accessories:{...n.accessories,...e.accessories||{}},security:{...n.security,...e.security||{}},decor:{...n.decor,...e.decor||{}},techGear:{...n.techGear,...e.techGear||{}},marketing:{...n.marketing,...e.marketing||{}},rival:{...n.rival,...e.rival||{},duelActive:!1},franchises:{...n.franchises,...e.franchises||{}},vipContacts:{...n.vipContacts,...e.vipContacts||{}},stats:{...n.stats,...e.stats||{}},freeBoxes:{...n.freeBoxes,...e.freeBoxes||{}}};!e.level&&Number(s.revenue)>0&&(s.level=Ce(1+Math.floor(Number(s.revenue)/95e3),1,12),s.exp=Math.round(fo(s.level)*.35)),e.dayStartRevenue===void 0&&(s.dayStartRevenue=Number(s.revenue)||0),e.accessoryStock===void 0&&(s.accessoryStock=100),bo(s,!1);const o=Ze[s.tier-1]||Ze[0];s.inventory=(e.inventory||[]).map(ro).filter(Boolean);const r=(e.shelves||[]).map(ro);return s.shelves=Array.from({length:o.shelfSlots},(a,l)=>r[l]||null),s}}catch{}const i=Ql(),t=ro({uid:Rs(),modelId:"tao_12pm",defects:[],discovered:[],costPaid:9200});return i.shelves[0]=t,i}function Su(){return{...M,inventory:M.inventory.map(cd),shelves:M.shelves.map(cd)}}function zy(i){if(!i||typeof i!="object")return;const t=Ql(),e={...t,...i,staff:{...t.staff,...i.staff||{}},accessories:{...t.accessories,...i.accessories||{}},security:{...t.security,...i.security||{}},decor:{...t.decor,...i.decor||{}},techGear:{...t.techGear,...i.techGear||{}},marketing:{...t.marketing,...i.marketing||{}},rival:{...t.rival,...i.rival||{},duelActive:!1},franchises:{...t.franchises,...i.franchises||{}},vipContacts:{...t.vipContacts,...i.vipContacts||{}},freeBoxes:{...t.freeBoxes,...i.freeBoxes||{}}},n=Ze[e.tier-1]||Ze[0];e.inventory=(i.inventory||[]).map(ro).filter(Boolean);const s=(i.shelves||[]).map(ro);e.shelves=Array.from({length:n.shelfSlots},(o,r)=>s[r]||null),M=e,Et&&Et.buildTierRoom(M.tier),zt()}function Hy(){try{const i=Su();localStorage.setItem(wu,JSON.stringify(i)),ln.scheduleSync()}catch{}}function Hr(){return xr.find(i=>i.id===M.marketEventId)||xr[0]}function Gy(i){const t=Hr();return t.brand==="all"||t.brand===i.brand?t.mult:1}function nn(i){return pd.find(t=>t.id===i)}function Cn(i){var p,f,y,_,x,C;const t=i.model.baseValue,e=Ze[(M.tier||1)-1]||Ze[0],n=Gy(i.model),s=Number((p=M.staff)==null?void 0:p.accountant)||0,o=Number((f=M.marketing)==null?void 0:f.gold_warranty)||0,r=Number((y=M.techGear)==null?void 0:y.express_bench)||0,a=r===3?1600:r===2?850:r===1?350:0,l=(e.priceBonus||0)+(n-1)+(M.staff.sales||0)*.025+(s===3?.09:s===2?.06:s===1?.03:0)+((((_=M.security)==null?void 0:_.guard)||0)>=3?.04:0)+((x=M.decor)!=null&&x.tv_wall?.06:0)+(o===3?.12:o===2?.08:o===1?.04:0)+(M.rep-4)*.04+(((C=M.customCollection)==null?void 0:C.length)||0)*.015+((M.launchFrenzyLeft||0)>0?.22:0)+Math.max(0,(Number(M.level)||1)-1)*.012,c=1+oy(l),h=Math.max(.52,1-i.defects.length*.09),d=1-hu(i),u=Number(i.customValueMult)>1?1+(Number(i.customValueMult)-1)*.65:1,m=ho(M).priceMult,g=Ls(M).priceMult,v=t*1.08*c*h*d*u*m*g+a;return Math.max(500,Math.round(v/50)*50)}function Tu(i,t=null){var l;let e=0;i.defects.forEach(c=>{const h=nn(c);h&&(e+=i.model.baseValue*h.repairCostRate)});const n=Hr(),s=Number(n.repairCostMult)||1,o=Number((l=M.techGear)==null?void 0:l.factory_parts)||0,r=o===3?.45:o===2?.3:o===1?.16:0,a=t!==null?Math.max(t,r):r;return Math.max(150,Math.round(e*s*(1-a)/50)*50)}function $y(i){let t=0;i.discovered.forEach(n=>{const s=nn(n);s&&(t+=s.valuePenalty)});const e=Ce(.84-t,.28,.86);return Math.round(i.model.baseValue*e/50)*50}function Jl(i,t){var c;let e=0;i.defects.forEach(h=>{const d=nn(h);d&&(e+=d.valuePenalty)});const s=Math.max(0,i.defects.length-i.discovered.length)*.08,o=Ce(.8-e+s,.24,.88),r=t.id==="vip"?.92:t.id==="trader"?1.03:.96,a=(c=M.decor)!=null&&c.coffee_bar?.9:1,l=1-Math.min(.15,Math.max(0,(Number(M.level)||1)-1)*.01);return Math.round(i.model.baseValue*o*r*a*l/50)*50}function hd(i=M.tier){return Ms.filter(t=>t.minTier<=i)}function Eu(i,t,e){const n=Ce(t+Math.floor(Math.random()*(e-t+1)),0,4),o=[...pd].sort(()=>Math.random()-.5).slice(0,n).map(r=>r.id);return{uid:Rs(),modelId:i.id,model:i,defects:o,discovered:[],costPaid:0}}function _s(i=!1){var y,_,x,C;const t=Ze[M.tier-1];if(Se.length>=t.maxQueue){i&&It("🛎️ Quầy đang kín khách đợi! Hãy tiếp khách trước nhé.");return}const e=gi[(M.luckyCatLevel||1)-1]||gi[0],n=(y=M.decor)!=null&&y.aquarium?.12:0,s=Number((_=M.staff)==null?void 0:_.promoter)||0,o=s===3?.15:s===2?.08:0,r=M.timeOfDay==="night"?.1:0;if(Math.random()<t.vipChance+e.vipBoost+n+o+r&&(M.inventory.length+M.shelves.filter(Boolean).length>0||Math.random()<.45)){const T=Nc.find(w=>w.id==="vip"),A=hd(M.tier),E=Ye(A),b={id:"c_"+Rs(),isVipBuyer:!0,archetype:T,name:Ye(T.names),wantedModel:E,wantedBrand:Za.find(w=>w.id===E.brand),offerPrice:Math.round(E.baseValue*1.8/100)*100,brandOfferMult:1.55};Se.push(b),ut.playBell(),i&&It(`👑 ${b.name} ghé tiệm lùng mua dòng ${b.wantedBrand.name} giá x1.8!`),zt();return}const l=Ye(Nc),c=hd(M.tier),h=l.id==="vip"&&Ye(c.slice(Math.floor(c.length/2)))||Ye(c),d=Eu(h,l.minDefects,l.maxDefects),u=Number((x=M.staff)==null?void 0:x.appraiser)||0,m=u===3?.86:u===2?.9:u===1?.94:1;let g=Math.round(h.baseValue*.84*l.askMarkup*m/50)*50;if(u>0&&d.defects.length>0){const T=u>=3?2:1;d.discovered=d.defects.slice(0,T),M.stats.staffAppraiseCount=(M.stats.staffAppraiseCount||0)+1}const v=(C=M.decor)!=null&&C.aircon?1.25:1,p=Math.round(l.patience*v),f={id:"c_"+Rs(),isVipBuyer:!1,archetype:l,name:Ye(l.names),phone:d,initialAsk:g,currentAsk:g,patience:p,maxPatience:p,mood:"normal",line:Ye(l.greetings)};Se.push(f),ut.playBell(),i&&It(`🛎️ ${f.name} (${l.typeLabel}) mang ${h.name} vào quầy!`),zt()}let Oa=null;function mo(i,t=1){const e=du(M,i,t);e&&It(`🎯 ĐẠT CHỈ TIÊU NGÀY: "${e.title}"! Bấm [🎯 Chỉ Tiêu] trên HUD nhận thưởng nóng!`)}function dn(i=15,t=""){const e=Ls(M),n=Math.max(1,Math.round((Number(i)||0)*(e.expMult||1)));M.level=Math.max(1,Number(M.level)||1),M.exp=Math.max(0,Number(M.exp)||0)+n;const s=document.getElementById("hud-exp-pop");s&&(s.textContent=`+${n} EXP`,s.classList.remove("hidden"),s.style.animation="none",s.offsetWidth,s.style.animation="expFloatPop 0.95s ease-out forwards",Oa&&clearTimeout(Oa),Oa=setTimeout(()=>s.classList.add("hidden"),960));let o=!1;for(;M.exp>=fo(M.level);){M.exp-=fo(M.level),M.level+=1,o=!0;const r=pu(M.level),a=_c(M.level);M.money+=r.money,M.rep=Ce(M.rep+.05,1,5),r.freeBox&&r.boxCount>0&&(M.freeBoxes[r.freeBox]=(M.freeBoxes[r.freeBox]||0)+r.boxCount),ut.playLevelUp(),Et&&Et.spawnCoinBurst(0,1.75,.4,`🎉 LÊN CẤP ${M.level}!`,!1),It(`👑 THĂNG CẤP ${M.level} — [${a.icon} ${a.title}]! Thưởng nóng +${F(r.money)} ${r.freeBoxLabel||"& +0.05 ★"}!`)}o?zt():Cu()}function Cu(){const i=Math.max(1,Number(M.level)||1),t=Math.max(0,Number(M.exp)||0),e=fo(i),n=Math.min(100,Math.round(t/Math.max(1,e)*100)),s=_c(i),o=document.getElementById("hud-lv-num"),r=document.getElementById("hud-lv-title"),a=document.getElementById("hud-lv-exp"),l=document.getElementById("hud-lv-fill");o&&(o.textContent=`LV.${i}`),r&&(r.textContent=`${s.icon} ${s.title}`,r.style.color=s.color),a&&(a.textContent=`${t}/${e} EXP`),l&&(l.style.width=`${n}%`)}function It(i){const t=document.getElementById("toast-container");if(!t)return;const e=document.createElement("div");e.className="toast-msg",e.textContent=i,t.appendChild(e),setTimeout(()=>{e.style.opacity="0",e.style.transition="opacity 0.3s",setTimeout(()=>e.remove(),320)},3100)}function zt(){var H,Ge,Qt,Jt,Ut,ue,Bt,I;const i=Ze[M.tier-1]||Ze[0],t=Hr(),e=(M.shopName||"").trim()||"TIỆM CHƯA ĐẶT TÊN";document.body.dataset.tier=String(M.tier||1);const n=document.getElementById("hud-shop-brand");n&&(n.textContent=e.toUpperCase()),document.getElementById("hud-tier-name").textContent=`Đời ${M.tier} • ${i.name}`,document.getElementById("hud-money").textContent=F(M.money),document.getElementById("hud-rep").textContent=`${M.rep.toFixed(1)} ★`,document.getElementById("hud-day").textContent=`NGÀY ${M.day}`,document.getElementById("hud-revenue").textContent=`DT: ${F(M.revenue)}`,document.getElementById("hud-market-news").textContent=t.text,Cu(),M.dayRevenue=Math.max(0,(Number(M.revenue)||0)-(Number(M.dayStartRevenue)||0)),bo(M,!1),du(M,"day_revenue",0);const s=xc(M),o=document.getElementById("hud-overhead-tag");o&&(o.textContent=M.unpaidPayroll?"⚠️ NỢ LƯƠNG!":`-${F(s.totalCost)}/ng`,o.style.background=M.unpaidPayroll?"rgba(239,68,68,0.45)":"rgba(239,68,68,0.16)");const r=document.getElementById("market-ticker"),a=document.getElementById("hud-ticker-tag");r&&r.classList.toggle("bear-market",!!t.isBear),a&&(a.textContent=t.isBear?"⚠️ BIẾN ĐỘNG":"🔥 THỊ TRƯỜNG");const l=M.dailyMissions||[],c=l.filter(S=>(S.progress||0)>=S.goal).length,h=l.some(S=>(S.progress||0)>=S.goal&&!S.claimed),d=document.getElementById("hud-mission-txt"),u=document.getElementById("hud-streak-txt"),m=document.getElementById("btn-daily-missions");d&&(d.textContent=h?"🎁 Nhận!":`🎯 ${c}/${l.length||2}`),u&&(u.textContent=`🔥${M.dayStreak||0}`),m&&m.classList.toggle("has-reward",h),document.querySelectorAll("#shelf-pricing-bar .spb-btn").forEach(S=>{S.classList.toggle("active",S.dataset.pmode===(M.pricingMode||"standard"))});const g=document.getElementById("hud-acc-label");if(g){const S=ln.getAuth();g.textContent=S&&S.username?S.displayName||S.username:"Đăng nhập"}const v=M.inventory.filter(S=>S.defects.length>0).length;document.getElementById("dock-inv-sub").textContent=`${M.inventory.length} máy trong kho`;const p=document.getElementById("badge-broken");v>0?(p.textContent=v,p.classList.remove("hidden")):p.classList.add("hidden");const f=Object.values(M.freeBoxes).reduce((S,K)=>S+K,0),y=document.getElementById("badge-freebox");f>0?(y.textContent=`${f} QUÀ`,y.classList.remove("hidden")):y.classList.add("hidden");const _=ds.filter(S=>(Number(M.staff[S.id])||0)>0).length,x=((H=M.security)==null?void 0:H.guard)||0,C=_+(x>0?1:0);document.getElementById("dock-staff-sub").textContent=C>0?`Đang trực: ${C}/7 Nhân sự`:"6 Chuyên viên • Bảo vệ";const T=bc(M),A=document.getElementById("dock-acc-sub"),E=Math.min(100,Math.max(0,Math.round(Number(M.accessoryStock??100)))),b=Object.values(M.accessories||{}).reduce((S,K)=>S+(Number(K)||0),0);A&&(A.textContent=b>0&&E<=0?"⚠️ Hết phôi 0%!":b>0?`+${F(T)}/4s (${E}%)`:"+0K / 4s");const w=document.getElementById("dock-inst-sub"),R=(M.installments||[]).filter(S=>S.isLate).length;w&&(w.textContent=`${(M.installments||[]).length} hợp đồng`),(Ge=document.getElementById("badge-late-debt"))==null||Ge.classList.toggle("hidden",R===0);const B=document.getElementById("dock-cat-sub");B&&(B.textContent=`Mèo C.${M.luckyCatLevel||1} • Thành tựu`);const N=fr.some(S=>(S.stat==="revenue"?M.revenue:M.stats[S.stat]||0)>=S.goal&&!M.claimedAchievements.includes(S.id));(Qt=document.getElementById("badge-ach"))==null||Qt.classList.toggle("hidden",!N);const O=Ze[M.tier],q=Object.values(M.decor||{}).filter(Boolean).length;document.getElementById("dock-upgrade-sub").textContent=O?`Lên Đời ${O.tier} • ${q}/6 Nội thất`:`Đỉnh Đời 5 • ${q}/6 Nội thất`,document.getElementById("queue-count").textContent=`${Se.length}/${i.maxQueue}`;const W=document.getElementById("queue-list");Se.length===0?W.innerHTML='<div style="font-size:11.5px;color:var(--muted);padding:6px 4px;">Đang chờ khách bước vào... Bấm nút dưới để rao gọi khách ngay!</div>':(W.innerHTML=Se.map(S=>`
      <button class="queue-item ${S.isVipBuyer?"vip":""}" data-cid="${S.id}">
        <div style="min-width:0;flex:1;">
          <span class="qi-title">${S.isVipBuyer?"👑 ":""}${S.name}</span>
          <span class="qi-sub">${S.isVipBuyer?`Săn: ${S.wantedModel.name}`:`<span class="desk-only">${S.archetype.typeLabel} • </span>${S.phone.model.name}`}</span>
        </div>
        <span class="qi-action">${S.isVipBuyer?"VIP":"Soi"}</span>
      </button>
    `).join(""),W.querySelectorAll(".queue-item").forEach(S=>{S.addEventListener("click",()=>Au(S.dataset.cid))}));const et=M.shelves.filter(Boolean).length;document.getElementById("shelf-count").textContent=`${et}/${M.shelves.length}`;const k=document.getElementById("shelf-mini-list");k.innerHTML=M.shelves.map((S,K)=>{if(!S)return`
        <div class="shelf-slot-card" data-sidx="${K}">
          <span class="ss-name" style="color:var(--gold-bright)">+ Bày máy Kệ #${K+1}</span>
          <span class="desk-only" style="font-size:10px;color:var(--muted)">Bấm chọn máy trưng bày</span>
        </div>
      `;const st=Cn(S),lt=S.defects.length>0,it=Math.min(100,Math.round((S.shelfTimer||0)/13*100));return`
      <div class="shelf-slot-card ${lt?"risky":"filled"}" data-sidx="${K}">
        <span class="ss-name">${S.model.name}</span>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="ss-price">${F(st)} ${lt?"⚠️ Lỗi":"✨ Zin"}</span>
          <span style="font-size:9.5px;color:var(--muted);">${it}%</span>
        </div>
        <div class="shelf-progress-mini"><i style="width:${it}%"></i></div>
      </div>
    `}).join(""),k.querySelectorAll(".shelf-slot-card").forEach(S=>{S.addEventListener("click",()=>ks(Number(S.dataset.sidx)))}),mu(M);const V=(M.customCollection||[]).length,j=document.getElementById("eqb-custom-sub");j&&(j.textContent=`${V}/6 Bộ`);const nt=M.rival||{},_t=document.getElementById("eqb-rival-sub");_t&&(_t.textContent=nt.duelActive?`Đua ${Math.ceil(nt.duelLeft)}s!`:nt.activeTrickId?"Bị phá giá!":(nt.counterLeft||0)>0?`Áp đảo ${Math.ceil(nt.counterLeft)}s`:`Thắng ${nt.wins||0}`),(Jt=document.getElementById("badge-rival-alert"))==null||Jt.classList.toggle("hidden",!nt.activeTrickId&&!nt.duelActive);const ct=document.getElementById("eqb-rescue-sub");ct&&(ct.textContent=M.activeRescueCase?`SOS ${Math.ceil(M.activeRescueCase.timeLeft)}s`:"Sẵn sàng"),(Ut=document.getElementById("badge-rescue-sos"))==null||Ut.classList.toggle("hidden",!M.activeRescueCase);const $=Kl.find(S=>S.id===(M.timeOfDay||"sunset"))||Kl[0],[J,...at]=$.label.split(" "),X=document.getElementById("eqb-time-icon"),mt=document.getElementById("eqb-time-lbl"),Dt=document.getElementById("eqb-launch-sub");X&&(X.textContent=J),mt&&(mt.textContent=at.join(" ")),Dt&&(Dt.textContent=(M.launchFrenzyLeft||0)>0?`🔥 ${Math.ceil(M.launchFrenzyLeft)}s`:"Mở Bán"),document.body.classList.toggle("launch-frenzy-active",(M.launchFrenzyLeft||0)>0);const Nt=wc(M),te=Object.values(M.franchises||{}).filter(S=>((S==null?void 0:S.level)||0)>0).length,Ft=document.getElementById("eqb-fran-sub");Ft&&(Ft.textContent=te>0?`+${F(Nt)}/9s`:"0/5 TP");const de=document.getElementById("eqb-vip-sub");de&&(de.textContent=`${(M.vipPreOrders||[]).length} đơn đặt`),(ue=document.getElementById("badge-vip-order"))==null||ue.classList.toggle("hidden",(M.vipPreOrders||[]).length===0),Et&&(Et.setTimeOfDay(M.timeOfDay||"sunset"),Et.setCustomShopName((M.shopName||"").trim()||"TIỆM MÁY CỦA BẠN"),Et.syncInteriorDecor(M.decor||{}),Et.setStreetBillboard(Number((Bt=M.marketing)==null?void 0:Bt.street_billboard)||0),Et.syncShelves(M.shelves,S=>F(Cn(S))),Et.syncQueueCustomers(Se),Et.syncStaffTeam(M.staff||{},((I=M.security)==null?void 0:I.guard)||0),Et.setLuckyCatLevel(M.luckyCatLevel||1),Et.cityHub&&Et.cityHub.syncHubSubtitles({freeBoxes:f,staffText:C>0?`Đội ngũ: ${C}/7 đang trực`:"Chiêu mộ 6 Chuyên viên",revenueText:F(M.revenue),rivalText:nt.activeTrickId?"🚨 Đang giở trò phá giá!":nt.duelActive?"🏆 Đang đua doanh số!":"Phản công Phá Giá Mobile!"})),Hy()}const Ir=document.getElementById("modal-backdrop"),Sn=document.getElementById("modal-body");function fn(i){Sn.innerHTML=i,Ir.classList.remove("hidden")}function He(){En(),po(),kr=null,Ir.classList.add("hidden"),Sn.innerHTML=""}document.getElementById("modal-close").addEventListener("click",()=>{ut.playClick(),He()});Ir.addEventListener("click",i=>{i.target===Ir&&He()});function Au(i){const t=Se.find(e=>e.id===i);t&&(ut.playClick(),t.isVipBuyer?Wy(t):Vy(t))}function Vy(i){var h;const t=i.phone,e=i.archetype;let n=!1,s=0;const o=Number((h=M.techGear)==null?void 0:h.ai_lens)||0;if(o>=2&&!i._aiAutoRevealed){i._aiAutoRevealed=!0;const d=o>=3?2:1;let u=0;for(const m of t.defects)if(!t.discovered.includes(m)&&u<d){t.discovered.push(m);const g=nn(m),v=Math.round(t.model.baseValue*((g==null?void 0:g.valuePenalty)||.15)*.72/50)*50;i.currentAsk=Math.max(600,i.currentAsk-v),s+=1,u+=1}u>0&&(i.scannedOnce=!0,i.mood="sweat",It(`🔬 Kính Lúp AI Cấp ${o} tự phát hiện ngay ${u} lỗi ẩn!`))}let r=Math.max(400,Math.round(i.currentAsk*.86/50)*50);function a(){const d=$y(t),u=Cn({model:t.model,defects:[]}),m=t.discovered.reduce((A,E)=>{const b=nn(E);return A+(b?Math.round(t.model.baseValue*b.repairCostRate):0)},0),g=Math.max(350,Math.round(i.currentAsk*.55/50)*50),v=i.currentAsk;r=Ce(Math.round(r/50)*50,g,v);const p=Jl(t,e),f=Ce(Math.round((r-p*.78)/Math.max(200,p*.28)*100),8,99),y=u-r-m,_=Ce(Math.round(i.patience/i.maxPatience*100),0,100),x=t.discovered.length===0?'<span class="defect-chip clean-chip">📡 Rà Kính Lúp theo vạch Radar hoặc bật X-Quang để bắt bệnh ẩn!</span>':t.discovered.map(A=>{const E=nn(A);return`<span class="defect-chip">${E.icon} ${E.short} (-${Math.round(E.valuePenalty*100)}%)</span>`}).join(""),C=t.defects.map(A=>{const E=nn(A),b=t.discovered.includes(A);return`
        <div class="defect-hotspot ${b?"found":"unfound"}"
             style="left:${E.zone.x}%; top:${E.zone.y}%;">
          ${b?E.icon:""}
        </div>
      `}).join(""),T=t.discovered.length>=t.defects.length&&i.scannedOnce;fn(`
      ${Ae("🔍",`Kiểm Định & Thương Lượng — ${t.model.name}`,`Khách giao dịch: ${i.name} (${e.typeLabel}) • Bắt hết lỗi ẩn để ép giá hời nhất!`,M.money)}

      <div class="inspect-layout">
        <!-- CỘT TRÁI: BÀN KIỂM ĐỊNH QUANG HỌC & X-QUANG + RADAR NÓNG LẠNH -->
        <div class="diagnostic-pad-wrap">
          <div class="diag-toolbar">
            <button class="xray-toggle-btn ${n?"active":""}" id="btn-toggle-xray">
              ${n?"🩻 Đang Bật X-Quang Bo Mạch":"🩻 Bật X-Quang Xuyên Thấu"}
            </button>
            <button class="act-btn btn-blue" id="btn-auto-scan" style="padding:5px 12px;font-size:11.5px;" ${T?"disabled":""}>
              ${T?"✅ Đã Quét Hết Vùng":"⚡ Máy Dò Tự Động 1 Lỗi"}
            </button>
          </div>

          <div class="radar-heat-bar">
            <span id="radar-status-txt" style="color:#7dd3fc;min-width:130px;">📡 Tín hiệu: Đang chờ rà...</span>
            <div class="radar-heat-track"><div class="radar-heat-fill" id="radar-heat-fill"></div></div>
            <span style="color:var(--gold-bright);">Lỗi: ${t.discovered.length}</span>
          </div>

          <div class="inspect-stage" style="min-height:262px;">
            <div class="chibi-box">
              ${jn("boss","normal")}
              <span style="font-size:11px;font-weight:900;color:var(--gold-bright);margin-top:-4px;">${M.ownerName}</span>
            </div>

            <div class="phone-scan-zone" id="phone-scan-zone" title="Kéo kính lúp rà khắp mặt máy để bắt lỗi ẩn!">
              ${md(t,t.discovered,n)}
              ${C}
              <div class="magnifier-lens" id="magnifier-lens"></div>
            </div>
          </div>

          <div class="defect-tags-wrap" id="defect-tags-wrap">
            ${x}
          </div>
        </div>

        <!-- CỘT PHẢI: KHÁCH CHIBI + THƯỚC ĐO ÉP GIÁ 3 VÙNG MÀU TRỰC QUAN -->
        <div class="inspect-right" style="padding:12px 14px;gap:10px;">
          <div>
            <div class="cust-top-row">
              <div class="speech-box">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <span class="speech-price">Khách đòi: ${F(i.currentAsk)}</span>
                  <span style="background:${e.badgeColor};color:#0b0b0d;font-size:10px;font-weight:900;padding:2px 8px;border-radius:99px;">${e.typeLabel}</span>
                </div>
                <div class="speech-text">"${i.line}"</div>
              </div>
              <div class="chibi-box">
                ${jn(e.id,i.mood)}
              </div>
            </div>

            <div class="patience-bar-wrap" style="margin-top:5px;">
              <span>😤 Kiên nhẫn khách:</span>
              <div class="patience-track">
                <div class="patience-fill" style="width:${_}%"></div>
              </div>
              <strong style="color:${_<35?"#f87171":"#fde047"}">${_}%</strong>
            </div>
          </div>

          <!-- THƯỚC ĐO THƯƠNG LƯỢNG & THANH KÉO CHỌN GIÁ TRỰC QUAN -->
          <div class="haggle-panel">
            <div class="haggle-zone-legend">
              <span style="color:#f87171;">🟥 Ép Gắt (${F(g)})</span>
              <span style="color:#fbbf24;">🟨 Định Giá (${F(d)})</span>
              <span style="color:#4ade80;">🟩 Dễ Chốt (${F(v)})</span>
            </div>

            <div class="haggle-gauge-wrap">
              <input type="range" id="haggle-slider" class="haggle-slider"
                     min="${g}" max="${v}" step="50" value="${r}" />
            </div>

            <div class="haggle-stats-strip">
              <div class="hss-box">
                <small>MỨC BẠN TRẢ</small>
                <strong style="color:var(--gold-bright);" id="lbl-bid-val">${F(r)}</strong>
              </div>
              <div class="hss-box">
                <small>TỶ LỆ GẬT ĐẦU</small>
                <strong style="color:${f>=65?"#4ade80":f>=38?"#fbbf24":"#f87171"};" id="lbl-bid-chance">~${f}%</strong>
              </div>
              <div class="hss-box">
                <small>LỜI RÒNG DỰ KIẾN</small>
                <strong style="color:#4ade80;" id="lbl-bid-profit">+${F(y)}</strong>
              </div>
            </div>

            <div style="display:flex;gap:6px;">
              <button class="act-btn btn-amber" id="btn-preset-hard" style="flex:1;padding:6px;font-size:11px;">🔥 Ép -22%</button>
              <button class="act-btn btn-blue" id="btn-preset-fair" style="flex:1;padding:6px;font-size:11px;">⚖️ Giá Định Giá</button>
              ${s>0?`
                <button class="act-btn btn-gold" id="btn-evidence-press" style="flex:1.3;padding:6px;font-size:11px;">
                  ⚡ Bắt Thóp Lỗi (${s})
                </button>
              `:""}
            </div>
          </div>

          <div class="bargain-grid">
            <button class="act-btn btn-amber" id="btn-offer-slider">
              💬 Ra Giá <span id="btn-offer-txt">${F(r)}</span>
            </button>
            <button class="act-btn btn-green" id="btn-accept-deal">
              ✓ Mua Ngay ${F(i.currentAsk)}
            </button>
          </div>
          <button class="act-btn btn-red" id="btn-reject-deal" style="padding:6px;font-size:11.5px;">
            ✕ Không Thu — Mời Khách Tiếp Theo
          </button>
        </div>
      </div>
    `),c(d,u,m,p)}function l(d){if(t.discovered.includes(d))return!1;t.discovered.push(d),i.scannedOnce=!0,s+=1,ut.playDefectFound(),dn(12,"Bắt lỗi ẩn"),mo("defects_found",1);const u=nn(d);i.mood="sweat",i.line=Ye(e.caughtLines);const m=Math.round(t.model.baseValue*u.valuePenalty*.72/50)*50;return i.currentAsk=Math.max(600,i.currentAsk-m),r=Math.max(400,Math.round(i.currentAsk*.86/50)*50),It(`🔍 Bắt trúng lỗi: ${u.name}! Khách rén tự hạ ngay ${F(m)}!`),a(),!0}function c(d,u,m,g){var A,E,b,w,R,B;const v=document.getElementById("phone-scan-zone"),p=document.getElementById("magnifier-lens"),f=document.getElementById("radar-heat-fill"),y=document.getElementById("radar-status-txt");(A=document.getElementById("btn-toggle-xray"))==null||A.addEventListener("click",()=>{n=!n,ut.playScanPing(),a()});const _=(N,O)=>{var j;const q=v.getBoundingClientRect(),W=Ce((N-q.left)/q.width*100,5,95),et=Ce((O-q.top)/q.height*100,5,95);p.style.left=`${W}%`,p.style.top=`${et}%`;const k=17+(Number((j=M.techGear)==null?void 0:j.ai_lens)||0)*5;let V=999;for(const nt of t.defects){if(t.discovered.includes(nt))continue;const _t=nn(nt),ct=Math.hypot(W-_t.zone.x,et-_t.zone.y);if(ct<V&&(V=ct),ct<k){l(nt);return}}if(V<900){const nt=Ce(1-(V-15)/52,.08,.98);f&&(f.style.width=`${Math.round(nt*100)}%`),p.classList.toggle("hot",nt>.68),p.classList.toggle("warm",nt>.38&&nt<=.68),y&&(y.textContent=nt>.68?"🔥 RẤT GẦN LỖI ẨN!":nt>.38?"🟡 Tín hiệu ấm dần...":"📡 Đang dò sóng...",y.style.color=nt>.68?"#f87171":nt>.38?"#fde047":"#7dd3fc"),ut.playRadarProximity(nt)}else f&&(f.style.width="100%"),y&&(y.textContent="✅ Thân máy sạch tín hiệu!",y.style.color="#4ade80")};v.addEventListener("pointermove",N=>_(N.clientX,N.clientY)),v.addEventListener("pointerdown",N=>_(N.clientX,N.clientY)),(E=document.getElementById("btn-auto-scan"))==null||E.addEventListener("click",()=>{i.scannedOnce=!0;const N=t.defects.find(O=>!t.discovered.includes(O));N?l(N):(ut.playScanPing(),It("✨ Máy quét xác nhận không còn bệnh ẩn nào khác!"),a())});const x=document.getElementById("haggle-slider"),C=N=>{r=N;const O=Ce(Math.round((N-g*.78)/Math.max(200,g*.28)*100),8,99),q=u-N-m;document.getElementById("lbl-bid-val").textContent=F(N);const W=document.getElementById("lbl-bid-chance");W.textContent=`~${O}%`,W.style.color=O>=65?"#4ade80":O>=38?"#fbbf24":"#f87171",document.getElementById("lbl-bid-profit").textContent=`${q>=0?"+":""}${F(q)}`,document.getElementById("btn-offer-txt").textContent=F(N)};x==null||x.addEventListener("input",()=>C(Number(x.value))),(b=document.getElementById("btn-preset-hard"))==null||b.addEventListener("click",()=>{const N=Ce(Math.round(i.currentAsk*.78/50)*50,Number(x.min),Number(x.max));x.value=N,C(N),ut.playClick()}),(w=document.getElementById("btn-preset-fair"))==null||w.addEventListener("click",()=>{const N=Ce(d,Number(x.min),Number(x.max));x.value=N,C(N),ut.playClick()}),(R=document.getElementById("btn-evidence-press"))==null||R.addEventListener("click",()=>{if(s<=0)return;s--;const N=Math.max(200,Math.round(i.currentAsk*.08/50)*50);i.currentAsk=Math.max(550,i.currentAsk-N),r=Math.max(400,Math.round(i.currentAsk*.88/50)*50),i.mood="sweat",i.line=`Đúng bệnh rành rành không cãi nổi... Thôi tôi bớt thêm còn ${F(i.currentAsk)} đó!`,ut.playSuccess(),It(`⚡ Đòn tâm lý chuẩn xác! Khách cứng họng bớt thêm ${F(N)} không mất kiên nhẫn!`),a()});const T=N=>{var j;const O=Jl(t,e),W=N/Math.max(1,i.currentAsk)<.8,et=(Number((j=M.staff)==null?void 0:j.appraiser)||0)>=2?.8:1,k=Math.round((W?32:18)*e.patienceDropFactor*et);if(i.patience-=k,N>=O){ut.playSuccess(),i.currentAsk=N,r=N,i.mood="happy",i.line=`Ok hợp tình hợp lý! Chốt giá ${F(N)} giao máy cho ông chủ luôn!`,a();return}if(i.patience<=0){ut.playWarn(),Se=Se.filter(nt=>nt.id!==i.id),He(),It(`💢 ${i.name}: "${Ye(e.angryLines)}"`),zt();return}ut.playClick();const V=Math.round((i.currentAsk-Math.max(N,O))*.55/50)*50;i.currentAsk=Math.max(O,i.currentAsk-Math.max(100,V)),r=Math.min(r,i.currentAsk),i.mood=W?"angry":"sweat",i.line=W?`Ép sát ván quá ông chủ! Tôi nhượng bộ xuống ${F(i.currentAsk)} là hết giá rồi!`:`Thôi anh em giao lưu tôi bớt còn ${F(i.currentAsk)}, chốt đơn nhé!`,a()};(B=document.getElementById("btn-offer-slider"))==null||B.addEventListener("click",()=>T(r)),document.getElementById("btn-accept-deal").addEventListener("click",()=>{if(M.money<i.currentAsk){ut.playWarn(),It(`⚠️ Không đủ vốn! Cần ${F(i.currentAsk)} để thu máy này.`);return}M.money-=i.currentAsk,M.dayPurchaseSpend=(M.dayPurchaseSpend||0)+i.currentAsk,M.stats.phonesBought=(M.stats.phonesBought||0)+1,t.costPaid=i.currentAsk,t.discovered=[...t.defects],M.inventory.unshift(t),Se=Se.filter(N=>N.id!==i.id),ut.playPaymentOut(),dn(26,"Thu mua máy cũ"),mo("good_bargains",1),zt(),t.defects.length>0?Lu(t):(He(),go(t))}),document.getElementById("btn-reject-deal").addEventListener("click",()=>{ut.playClick(),Se=Se.filter(N=>N.id!==i.id),He(),zt()})}a()}function go(i){const t=M.shelves.findIndex(e=>e===null);t!==-1?(M.inventory=M.inventory.filter(e=>e.uid!==i.uid),i.shelfTimer=0,M.shelves[t]=i,It(`✨ Máy Zin Keng! Đã đặt ngay lên Bàn Kính #${t+1} chờ khách rước!`),zt()):It(`📦 Đã cất ${i.model.name} vào Kho Máy!`)}function Wy(i){var r,a,l,c;const t=Number((r=M.marketing)==null?void 0:r.vip_lounge_card)||0,e=t>=3?2.25:t>=2?2:1.8,n=(a=M.decor)!=null&&a.red_carpet?1.18:1,s=[];M.inventory.forEach(h=>{h.defects.length===0&&h.model.brand===i.wantedModel.brand&&s.push({phone:h,source:"Kho máy",exact:h.model.id===i.wantedModel.id})}),M.shelves.forEach((h,d)=>{h&&h.defects.length===0&&h.model.brand===i.wantedModel.brand&&s.push({phone:h,source:`Bàn kính #${d+1}`,shelfIdx:d,exact:h.model.id===i.wantedModel.id})});const o=s.length===0?`<div style="background:rgba(239,68,68,0.14);border:1px solid #ef4444;padding:12px;border-radius:12px;font-size:12.5px;">
        Hiện tiệm chưa có máy <strong>${i.wantedBrand.name}</strong> nào đã sửa sạch lỗi (Zin 100%). Bạn có thể giữ khách đợi ngoài quầy, vào Kho sửa máy hoặc đập Thùng Sỉ rồi quay lại giao nhé!
       </div>`:s.map((h,d)=>{const u=Number(((h.exact?e:i.brandOfferMult)*n).toFixed(2)),m=Math.round(h.phone.model.baseValue*u/100)*100;return`
          <div style="display:flex;justify-content:space-between;align-items:center;background:#1a2030;border:1.5px solid var(--gold);border-radius:12px;padding:10px 14px;margin-bottom:8px;">
            <div>
              <div style="font-weight:900;font-size:14px;">${h.phone.model.name} <span style="font-size:11px;color:#4ade80;">(${h.source})</span></div>
              <div style="font-size:11.5px;color:var(--muted);">Vốn: ${F(h.phone.costPaid)} • Thưởng VIP: <strong style="color:#fde047">x${u}</strong></div>
            </div>
            <button class="act-btn btn-gold btn-sell-vip" data-cidx="${d}">
              👑 Bán ${F(m)}
            </button>
          </div>
        `}).join("");fn(`
    <div style="display:grid;grid-template-columns:200px 1fr;gap:18px;align-items:center;">
      <div class="chibi-box">
        ${jn("vip","happy")}
        <span style="font-weight:900;color:#fde047;">${i.name}</span>
      </div>
      <div>
        <span style="background:#eab308;color:#0b0b0d;font-weight:900;font-size:11px;padding:3px 10px;border-radius:999px;">👑 ĐƠN ĐẶT HÀNG VIP ĐẶC BIỆT</span>
        <h3 class="modal-title" style="margin-top:8px;">Săn máy dòng ${i.wantedBrand.icon} ${i.wantedBrand.name} Zin Đẹp!</h3>
        <p class="modal-sub">"Anh đang cần gấp máy <strong>${i.wantedModel.name}</strong> Zin chuẩn 100% để tặng đối tác (trả hẳn <strong>x${Number((e*n).toFixed(2))} giá gốc</strong>), hoặc máy ${i.wantedBrand.name} Zin khác anh cũng thu giá cao!"</p>
        ${o}
        <div style="display:flex;gap:10px;margin-top:12px;">
          <button class="act-btn btn-blue" id="btn-vip-wait">Để khách đợi thêm chút</button>
          <button class="act-btn btn-red" id="btn-vip-decline">Báo hết hàng</button>
        </div>
      </div>
    </div>
  `),Sn.querySelectorAll(".btn-sell-vip").forEach(h=>{h.addEventListener("click",()=>{const d=s[Number(h.dataset.cidx)],u=(d.exact?e:i.brandOfferMult)*n,m=Math.round(d.phone.model.baseValue*u/100)*100;typeof d.shelfIdx=="number"?M.shelves[d.shelfIdx]=null:M.inventory=M.inventory.filter(g=>g.uid!==d.phone.uid),M.money+=m,M.revenue+=m,M.rep=Ce(M.rep+.1,1,5),Se=Se.filter(g=>g.id!==i.id),ut.playCash(),dn(58,"Giao đơn VIP"),mo("phones_sold",1),Et&&Et.spawnCoinBurst(-.6,1.4,-.6,`+${F(m)} VIP!`,!1),He(),It(`👑 Giao đơn VIP thành công! Thu về ${F(m)} & +0.1 ★ Uy tín!`),zt()})}),(l=document.getElementById("btn-vip-wait"))==null||l.addEventListener("click",He),(c=document.getElementById("btn-vip-decline"))==null||c.addEventListener("click",()=>{Se=Se.filter(h=>h.id!==i.id),He(),zt()})}function Lu(i){kr=i.uid;const t=Tu(i),e=Cn({model:i.model,defects:[]});let n=1;const s=[!1,!1,!1,!1],o=new Set;let r=0;function a(c){if(!(!c||!i.defects.includes(c)||o.has(c))){if(o.size===0){if(M.money<t){ut.playWarn(),It(`⚠️ Không đủ ${F(t)} tiền nhập linh kiện Zin!`);return}M.money-=t,M.dayPurchaseSpend=(M.dayPurchaseSpend||0)+t,ut.playPaymentOut(),zt()}o.add(c),ut.playPartSnap(),o.size>=i.defects.length?setTimeout(()=>{n=3,l()},280):l()}}function l(){var d,u,m,g;n===2&&i.defects.length===0&&(n=3);const c=s.filter(Boolean).length,h=["top:24px;left:58px;","top:24px;right:58px;","bottom:24px;left:58px;","bottom:24px;right:58px;"];if(fn(`
      ${Ae("🔧",`Bàn Phẫu Thuật Kỹ Thuật — ${i.model.name}`,`Giá thu vào: ${F(i.costPaid)} • Vật tư Zin: ${F(t)} → Bán kệ Zin: ${F(e)} (Lời +${F(e-i.costPaid-t)})`,M.money)}

      <div class="step-pills" style="margin-bottom:12px;">
        <span class="step-pill ${n===1?"active":n>1?"done":""}">🔩 1. Tháo 4 Ốc Chốt (${c}/4)</span>
        <span class="step-pill ${n===2?"active":n>2?"done":""}">🔌 2. Thay Linh Kiện Lỗi (${o.size}/${i.defects.length})</span>
        <span class="step-pill ${n===3?"active":n>3?"done":""}">✨ 3. Máy Ép Kính Áp Suất (${r}%)</span>
      </div>

      <div class="teardown-grid">
        <!-- BÊN TRÁI: THẢM KỸ THUẬT CHỐNG TĨNH ĐIỆN & SƠ ĐỒ GIẢI PHẪU ĐIỆN THOẠI -->
        <div class="teardown-mat" id="teardown-mat">
          ${Bc(i,n,s,o,r)}
          ${n===1?h.map((v,p)=>`
            <button class="teardown-screw-pin ${s[p]?"removed":""}" data-sidx="${p}" style="${v}" title="Bấm tháo ốc">✚</button>
          `).join(""):""}
        </div>

        <!-- BÊN PHẢI: KHAY NAM CHÂM, KHAY LINH KIỆN ZIN & MÁY ÉP ÁP SUẤT -->
        <div class="lux-card" style="justify-content:space-between;">
          <div>
            <div class="magnetic-tray" style="margin-bottom:12px;">
              <span style="font-weight:900;color:#93c5fd;">🧲 Khay Từ Tính Giữ Ốc:</span>
              ${s.map(v=>`<span class="tray-dot ${v?"filled":""}">${v?"✚":""}</span>`).join("")}
              <span style="margin-left:auto;font-size:11px;color:var(--muted);">Vật tư: <strong style="color:#fde047">${F(t)}</strong></span>
            </div>

            ${n===1?`
              <div style="background:rgba(56,189,248,0.12);border:1.5px solid rgba(56,189,248,0.4);border-radius:14px;padding:16px;text-align:center;">
                <div style="font-size:32px;margin-bottom:6px;">🪛</div>
                <h4 style="font-size:15.5px;font-weight:900;color:#bae6fd;">Công Đoạn 1: Mở 4 Ốc Pentalobe</h4>
                <p style="font-size:12.5px;color:var(--muted);margin:6px 0 12px;">Bấm trực tiếp vào <strong>4 chốt ốc vàng</strong> trên thân máy bên trái (hoặc dùng Súng Vặn Ốc Điện 1 chạm):</p>
                <button class="act-btn btn-blue" id="btn-electric-driver" style="margin:0 auto;">⚡ Súng Vặn Ốc Điện Tháo Nhanh</button>
              </div>
            `:""}

            ${n===2?`
              <div style="display:flex;flex-direction:column;gap:8px;">
                <div style="font-size:12.5px;font-weight:900;color:#fde047;">
                  🔌 Bấm thẳng vào vùng linh kiện nhấp nháy ĐỎ trên bo mạch (hoặc bấm khay linh kiện Zin dưới đây):
                </div>
                ${i.defects.map(v=>{const p=nn(v),f=o.has(v);return`
                    <button class="part-replace-btn ${f?"fixed":""}" data-did="${v}">
                      ${f?`✅ Đã đóng khớp Zin: ${p.partName}`:`${p.icon} Lắp mới: ${p.partName} (Khắc phục ${p.short})`}
                    </button>
                  `}).join("")}
              </div>
            `:""}

            ${n===3?`
              <div style="background:rgba(34,197,94,0.1);border:1.5px solid rgba(74,222,128,0.45);border-radius:14px;padding:16px;text-align:center;">
                <h4 style="font-size:15.5px;font-weight:900;color:#86efac;margin-bottom:6px;">✨ Công Đoạn 3: Quét Laser Ép Kính & Đóng Áp Suất</h4>
                <p style="font-size:12px;color:var(--muted);margin-bottom:12px;">Kéo thanh gạt sang phải để tia Laser ép khít ron kháng nước từ đỉnh xuống đáy máy:</p>
                <input type="range" min="0" max="100" value="${r}" class="laminate-slider" id="laminate-slider" style="width:94%;" />
                <div style="font-size:13.5px;font-weight:900;margin:8px 0;" id="laminate-pct">Độ khít ron áp suất: ${r}%</div>
                <button class="act-btn btn-gold" id="btn-quick-laminate" style="margin:0 auto;">⚡ Buồng Ép Chân Không Tự Động 100%</button>
              </div>
            `:""}
          </div>

          <div style="display:flex;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid rgba(255,255,255,0.08);">
            <button class="act-btn btn-amber" id="btn-skip-repair" style="flex:1;">📦 Cất Kho Dọn Sau</button>
            <button class="act-btn btn-red" id="btn-sell-as-is" style="flex:1.2;" title="Không tốn tiền sửa nhưng khách mua về dễ quay lại bắt đền trừ Sao!">
              ⚠️ Bày Bán Luôn (Giấu Lỗi)
            </button>
          </div>
        </div>
      </div>
    `),n===1&&(Sn.querySelectorAll(".teardown-screw-pin").forEach(v=>{v.addEventListener("click",()=>{const p=Number(v.dataset.sidx);s[p]||(s[p]=!0,v.classList.add("removed"),ut.playScrew(),s.every(Boolean)?setTimeout(()=>{n=2,l()},250):setTimeout(l,180))})}),(d=document.getElementById("btn-electric-driver"))==null||d.addEventListener("click",()=>{s.fill(!0),ut.playScrew(),n=2,l()})),n===2&&(Sn.querySelectorAll(".part-replace-btn").forEach(v=>{v.addEventListener("click",()=>a(v.dataset.did))}),Sn.querySelectorAll(".svg-part-node.clickable-err").forEach(v=>{v.addEventListener("click",()=>a(v.dataset.part))})),n===3){const v=()=>{i.defects=[],i.discovered=[],i.costPaid+=t,M.stats.phonesRepaired=(M.stats.phonesRepaired||0)+1,ut.playSuccess(),dn(30,"Phẫu thuật sửa Zin"),mo("phones_repaired",1),He(),It(`🏆 HOÀN HẢO! ${i.model.name} đã đạt chuẩn ZIN KENG ÁP SUẤT 100%!`),go(i),zt()},p=document.getElementById("laminate-slider");p==null||p.addEventListener("input",()=>{r=Number(p.value),ut.playLaminateTick(r),document.getElementById("laminate-pct").textContent=`Độ khít ron áp suất: ${r}%`;const f=document.getElementById("teardown-mat");f&&(f.innerHTML=Bc(i,3,s,o,r)),r>=98&&v()}),(u=document.getElementById("btn-quick-laminate"))==null||u.addEventListener("click",v)}(m=document.getElementById("btn-skip-repair"))==null||m.addEventListener("click",()=>{He(),It("📦 Đã lưu máy trong Kho! Bạn có thể mở Kho sửa bất cứ lúc nào.")}),(g=document.getElementById("btn-sell-as-is"))==null||g.addEventListener("click",()=>{He(),go(i)})}l()}function ks(i=null){ut.playClick();const t=i!==null&&M.shelves[i]===null?i:M.shelves.findIndex(s=>s===null),e=M.shelves.some(Boolean)?`
    <div style="margin-bottom:14px;">
      <div style="font-size:12px;font-weight:900;color:var(--gold);margin-bottom:6px;">📱 ĐANG TRƯNG BÀY TRÊN TỦ KÍNH 3D (Khách tự động xem & chốt mua)</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;">
        ${M.shelves.map((s,o)=>s?`
          <div style="background:#1c2233;border:1px solid rgba(74,222,128,0.45);border-radius:11px;padding:7px 11px;display:flex;align-items:center;gap:10px;font-size:12px;">
            <span><strong>Bàn #${o+1}:</strong> ${s.model.name} (<strong style="color:#4ade80">${F(Cn(s))}</strong>)</span>
            <button class="act-btn btn-amber btn-unmount" data-sidx="${o}" style="padding:3px 8px;font-size:11px;">Cất vào kho</button>
          </div>
        `:"").join("")}
      </div>
    </div>
  `:"",n=M.inventory.length===0?`<div style="padding:26px;text-align:center;color:var(--muted);background:#151823;border-radius:16px;">
        Kho đang trống! Hãy bấm vào <strong>Khách tại quầy</strong> để thu máy cũ hoặc mở <strong>Nhập Thùng Sỉ</strong> nhé.
       </div>`:`<div class="inv-grid">
        ${M.inventory.map(s=>{const o=s.defects.length===0,r=Cn(s),a=o?0:Tu(s),l=hu(s),c=l>0?`<span style="color:#f87171;font-weight:800;margin-left:4px;">📉 Tồn ${s.ageDays}ng (-${Math.round(l*100)}%)</span>`:"",h=Array.from({length:s.model.cams||2},()=>`<i class="mini-cam-dot" style="background:${s.model.accent}"></i>`).join("");return`
            <div class="inv-card ${o?"zin":""}">
              <div style="display:flex;gap:10px;align-items:center;">
                <div class="mini-phone-thumb" style="background:${s.model.bodyColor};border-color:${s.model.accent}">
                  <div class="mini-cam-box">${h}</div>
                </div>
                <div style="flex:1;">
                  <div class="inv-head">
                    <span class="inv-name">${s.customSkin?"✨ ":""}${s.model.name}</span>
                    <span class="inv-status ${o?"ok":"err"}">${s.customSkin?"🐉 ĐÃ ĐỘ":o?"✨ ZIN 100%":`⚠️ ${s.defects.length} Lỗi`}</span>
                  </div>
                  <div style="font-size:11.5px;color:var(--muted);margin-top:3px;">
                    Vốn: <strong>${F(s.costPaid)}</strong> → Bán kệ: <strong style="color:#4ade80">${F(r)}</strong>${c}
                  </div>
                </div>
              </div>
              ${o?`<div style="font-size:11px;color:#86efac;">${s.customSkinName?`🎨 Bản độ: <strong>${s.customSkinName}</strong> [${s.engraveText||"VIP"}]`:`✨ Lời ròng dự kiến: <strong>+${F(r-s.costPaid)}</strong>!`}</div>`:`
                <div style="font-size:11px;color:#fca5a5;">
                  Bệnh: ${s.defects.map(d=>{var u;return(u=nn(d))==null?void 0:u.short}).join(", ")} (Vật tư: ${F(a)})
                </div>
              `}

              <div style="display:flex;gap:6px;margin-top:auto;">
                ${o?`<button class="act-btn btn-blue btn-inv-custom" data-uid="${s.uid}" style="padding:7px 9px;" title="Đưa vào Xưởng Độ Vỏ Custom 24K">🎨 Độ Vỏ</button>`:`<button class="act-btn btn-blue btn-inv-repair" data-uid="${s.uid}" style="flex:1;padding:7px;">🔧 Tự Sửa</button>`}
                <button class="act-btn ${o?"btn-green":"btn-amber"} btn-inv-shelf" data-uid="${s.uid}" style="flex:1;padding:7px;">
                  ${o?"📱 Lên Kệ 3D":"⚠️ Bán Luôn"}
                </button>
              </div>
            </div>
          `}).join("")}
      </div>`;fn(`
    ${Ae("🛠️",`Kho Máy & Bàn Kỹ Thuật (${M.inventory.length} máy)`,"Tự tay sửa sạch lỗi lên chuẩn Zin 100% trước khi bày lên Tủ Kính 3D hoặc Livestream xả hàng!",M.money)}
    ${e}
    ${n}
  `),Sn.querySelectorAll(".btn-unmount").forEach(s=>{s.addEventListener("click",()=>{const o=Number(s.dataset.sidx),r=M.shelves[o];r&&(M.shelves[o]=null,M.inventory.unshift(r),zt(),ks())})}),Sn.querySelectorAll(".btn-inv-repair").forEach(s=>{s.addEventListener("click",()=>{const o=M.inventory.find(r=>r.uid===s.dataset.uid);o&&Lu(o)})}),Sn.querySelectorAll(".btn-inv-custom").forEach(s=>{s.addEventListener("click",()=>{Wn(Pe(),"custom",s.dataset.uid)})}),Sn.querySelectorAll(".btn-inv-shelf").forEach(s=>{s.addEventListener("click",()=>{const o=M.inventory.find(a=>a.uid===s.dataset.uid);if(!o)return;const r=t!==-1?t:M.shelves.findIndex(a=>a===null);if(r===-1){ut.playWarn(),It("⚠️ Tủ kính 3D đã kín chỗ! Hãy chờ khách mua bớt hoặc Nâng cấp Tiệm mở thêm bàn kính.");return}M.inventory=M.inventory.filter(a=>a.uid!==o.uid),o.shelfTimer=0,M.shelves[r]=o,ut.playClick(),zt(),ks()})})}function tc(){var n;ut.playClick();const i=Number((n=M.techGear)==null?void 0:n.hk_contract)||0,t=i===3?.35:i===2?.22:i===1?.12:0,e=i===3?.9:1;fn(`
    ${Ae("📦","Tổng Kho Lô Hàng Sỉ Đầu Mối","Đập thùng mù 3 máy giá sỉ! Hên nổ thẳng Máy Zin Keng 100% lời đậm, hoặc dọn máy lỗi bán gấp đôi!",M.money)}
    <div class="lux-grid-3">
      ${Dc.map(s=>{const o=M.freeBoxes[s.id]||0,r=Math.min(.92,s.zinChance+t),a=Math.round(s.cost*e/50)*50;return`
          <div class="lux-card" style="border-color:${s.color};text-align:center;">
            <div>
              <div class="box-big-icon">${s.icon}</div>
              <h4 style="font-size:15px;font-weight:900;color:${s.color};margin:6px 0;">${s.name}</h4>
              <p style="font-size:12px;color:var(--muted);line-height:1.4;">${s.desc}</p>
            </div>
            <div>
              <div style="font-size:11.5px;margin-bottom:8px;color:#fde68a;">Tỷ lệ nổ Zin Keng: <strong>${Math.round(r*100)}%</strong> ${i>0?'<span style="color:#4ade80;">(VIP HK)</span>':""}</div>
              <button class="act-btn ${o>0?"btn-gold":"btn-green"} btn-buy-box" data-bid="${s.id}" style="width:100%;">
                ${o>0?`🎁 Mở Thùng Quà (${o})`:`🔨 Khui Thùng ${F(a)}`}
              </button>
            </div>
          </div>
        `}).join("")}
    </div>
  `),Sn.querySelectorAll(".btn-buy-box").forEach(s=>{s.addEventListener("click",()=>{const o=Dc.find(d=>d.id===s.dataset.bid);if(!o)return;const r=Math.round(o.cost*e/50)*50,a=Math.min(.92,o.zinChance+t),l=(M.freeBoxes[o.id]||0)>0;if(!l&&M.money<r){ut.playWarn(),It(`⚠️ Chưa đủ vốn! Cần ${F(r)} để nhập ${o.name}.`);return}l?(M.freeBoxes[o.id]--,ut.playSuccess()):(M.money-=r,ut.playPaymentOut());const c=Ms.filter(d=>d.minTier<=o.maxModelTier),h=[];for(let d=0;d<o.count;d++){const u=Ye(c),m=Math.random()<a,g=Eu(u,m?0:1,m?0:2);g.discovered=[...g.defects],g.costPaid=l?0:Math.round(r/o.count),M.inventory.unshift(g),h.push(g)}dn(34,"Khui thùng hàng sỉ"),zt(),fn(`
        <h3 class="modal-title">🎉 Kết Quả Khui ${o.name}!</h3>
        <p class="modal-sub">Toàn bộ 3 máy đã được chuyển vào <strong>Kho & Sửa Máy</strong> của tiệm:</p>
        <div class="box-grid">
          ${h.map(d=>{const u=d.defects.length===0;return`
              <div class="box-card" style="border-color:${u?"#4ade80":"#f59e0b"}">
                <div style="font-size:32px;">${u?"✨📱✨":"🔧📱"}</div>
                <h4 style="font-size:14.5px;font-weight:900;">${d.model.name}</h4>
                <div style="font-size:12px;font-weight:900;color:${u?"#4ade80":"#fca5a5"};">
                  ${u?"NỔ HŨ ZIN KENG 100%!":`${d.defects.length} lỗi: ${d.defects.map(m=>{var g;return(g=nn(m))==null?void 0:g.short}).join(", ")}`}
                </div>
                <div style="font-size:12px;color:var(--muted);">Giá bán dự kiến: <strong style="color:var(--gold-bright)">${F(Cn({model:d.model,defects:[]}))}</strong></div>
              </div>
            `}).join("")}
        </div>
        <div style="display:flex;justify-content:center;gap:12px;margin-top:16px;">
          <button class="act-btn btn-blue" id="btn-box-again">📦 Khui Tiếp Thùng Khác</button>
          <button class="act-btn btn-gold" id="btn-box-to-inv">🛠️ Mở Kho Sửa & Lên Kệ Ngay</button>
        </div>
      `),document.getElementById("btn-box-again").addEventListener("click",tc),document.getElementById("btn-box-to-inv").addEventListener("click",()=>ks())})})}function Pe(){return{state:M,sound:ut,openModal:fn,closeModal:He,showToast:It,refreshAllUI:zt,calcRetailPrice:Cn,autoPlaceOnFreeShelfOrNotify:go,showroom:Et,triggerThiefEvent:Ru,petLuckyCat:Pu,spawnCustomer:_s,gainExp:dn,renderLuxHero:Ae}}function Pu(){const i=Date.now(),t=Math.ceil(((M.lastCatPetAt||0)+18e3-i)/1e3);if(t>0){ut.playClick(),It(`🐱 Mèo Mướp đang nghỉ xíu! Còn ${t}s nữa mới nhả lộc tiếp nha.`);return}const e=gi[(M.luckyCatLevel||1)-1]||gi[0];M.lastCatPetAt=i,M.money+=e.tapGold,M.revenue+=e.tapGold,ut.playCash(),Et&&Et.spawnCoinBurst(-.98,1.35,.78,`+${F(e.tapGold)} LỘC MÈO!`,!1),It(`🐱 Meow! Xoa đầu ${e.name} rớt ngay +${F(e.tapGold)} Lộc Vàng!`),zt()}function Ru(i=!1){var l,c;let t=M.shelves.findIndex(Boolean);if(t===-1&&i&&(t=0),t===-1||!Et||Et.thiefEntry){i&&It("🚨 Đang có kẻ gian hoặc chưa sẵn sàng kệ!");return}const e=((l=M.security)==null?void 0:l.camera_ai)||0,n=((c=M.security)==null?void 0:c.guard)||0,s=1.65*(e===3?.35:e===2?.48:e===1?.65:1),o=e===3?2:e===2?1.4:1,r=Math.round(7500*M.tier*o);ut.startThiefSiren(),document.body.classList.add("thief-alarm-active"),It("🚨 CÒI BÁO ĐỘNG HÚ VANG! Có đạo chích lẻn vào Showroom! Bấm bắt trộm ngay!");const a=(h=!1)=>{document.body.classList.remove("thief-alarm-active"),Et.clearThief3D(),M.money+=r,M.stats.thievesCaught=(M.stats.thievesCaught||0)+1,M.rep=Ce(M.rep+.05,1,5),ut.playThiefCaught(),dn(65,"Tóm gọn kẻ trộm"),Et.spawnCoinBurst(.6,1.35,1.2,`+${F(r)} THƯỞNG NÓNG!`,!1),It(h?`👮 Chú Bảo Vệ vừa còng tay tên trộm! Nhận thưởng an ninh +${F(r)}!`:`🚨 Bạn đã tóm gọn tên đạo chích tại trận! Phường thưởng nóng +${F(r)}!`),zt()};if(Et.spawnThief3D(t,s,()=>a(!1),()=>{document.body.classList.remove("thief-alarm-active");const h=M.shelves[t];h&&!i?(M.shelves[t]=null,M.rep=Ce(M.rep-.15,1,5),ut.playThiefEscaped(),It(`😱 TOANG RỒI! Kẻ gian đã cuỗm mất chiếc ${h.model.name} trên Bàn kính #${t+1}!`),zt()):(ut.stopThiefSiren(),It("🚨 Buổi diễn tập kết thúc! Lần tới hãy bấm bắt kẻ gian nhanh hơn hoặc thuê Chú Bảo Vệ nhé!"))}),n>0){const h=n>=2?1:.75;Math.random()<=h&&setTimeout(()=>{Et&&Et.thiefEntry&&a(!0)},1650)}}let Fa=0,za=0,Ha=0;function dd(){ci(Pe(),"staff")}function Ky(){Vn(Pe(),"tiers")}function ud(){ut.playClick(),fn(`
    ${Ae("🎁","Trạm Quà Giftcode Thương Hiệu","Nhập mã quà tặng từ kênh TikTok & Website ZELDA PHONE để nhận Vốn & Thùng Hàng Sỉ miễn phí!",M.money)}
    <div style="display:flex;gap:10px;margin-bottom:14px;">
      <input id="input-giftcode" type="text" placeholder="Nhập mã code tại đây (VD: ZELDAPHONE)..."
             style="flex:1;background:#0d1018;border:2px solid var(--gold);border-radius:12px;padding:11px 14px;color:var(--ivory);font-size:14px;font-weight:800;text-transform:uppercase;" />
      <button class="act-btn btn-gold" id="btn-submit-code" style="padding:0 22px;">Nhận Quà</button>
    </div>
    <div style="font-size:12px;color:var(--muted);">
      Đã kích hoạt: ${M.usedCodes.length>0?M.usedCodes.join(", "):"Chưa dùng mã nào"}
    </div>
  `);const i=()=>{const t=(document.getElementById("input-giftcode").value||"").trim().toUpperCase();if(!t)return;if(M.usedCodes.includes(t)){ut.playWarn(),It("⚠️ Mã Giftcode này bạn đã nhận rồi nhé!");return}const e=Uu[t];if(!e){ut.playWarn(),It("❌ Mã Giftcode không hợp lệ! Hãy kiểm tra lại chữ cái nhé.");return}M.usedCodes.push(t),M.money+=e.money,e.freeBox&&(M.freeBoxes[e.freeBox]=(M.freeBoxes[e.freeBox]||0)+1),ut.playSuccess(),Et&&Et.spawnCoinBurst(-1,1.5,-.6,`+${F(e.money)} CODE!`,!1),He(),It(`🎁 ${e.title}: ${e.desc}`),zt()};document.getElementById("btn-submit-code").addEventListener("click",i),document.getElementById("input-giftcode").addEventListener("keydown",t=>{t.key==="Enter"&&i()})}async function fd(){var t;ut.playClick(),fn(`
    <h3 class="modal-title">🏆 Bảng Xếp Hạng Top Đại Gia Doanh Thu</h3>
    <p class="modal-sub">Đang đồng bộ dữ liệu xếp hạng trực tuyến...</p>
  `);const i=await Vv({playerId:M.playerId,shopName:M.shopName,owner:M.ownerName,revenue:M.revenue,tier:M.tier,rep:M.rep});fn(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;padding-right:36px;">
      <div>
        <h3 class="modal-title">🏆 Bảng Xếp Hạng Top Đại Gia Bán Phone</h3>
        <p class="modal-sub" style="margin-bottom:0;">Xếp hạng theo Tổng Doanh Thu tích lũy của cửa hàng</p>
      </div>
      <button class="act-btn btn-amber" id="btn-edit-profile-lb">✏️ Đổi Tên Tiệm</button>
    </div>

    <table class="lb-table">
      <thead>
        <tr>
          <th>Hạng</th>
          <th>Thương Hiệu Tiệm</th>
          <th>Ông Chủ</th>
          <th>Quy Mô</th>
          <th>Uy Tín</th>
          <th>Tổng Doanh Thu</th>
        </tr>
      </thead>
      <tbody>
        ${i.map((e,n)=>{const s=n===0?"🥇":n===1?"🥈":n===2?"🥉":`#${n+1}`,r={1:"Quầy Khởi Nghiệp",2:"Sàn Gỗ Bắc Âu",3:"Siêu Thị Ruby",4:"Flagship Vàng ZP",5:"Cyber Center 🌌"}[e.tier]||"Quầy Khởi Nghiệp";return`
            <tr class="${e.isMe?"me-row":""}">
              <td>${s}</td>
              <td>${e.shopName} ${e.isMe?'<span style="color:var(--gold-bright)">(Bạn)</span>':""}</td>
              <td>${e.owner}</td>
              <td>${r}</td>
              <td style="color:#fde047">${Number(e.rep).toFixed(1)} ★</td>
              <td style="color:#4ade80;font-family:Montserrat,sans-serif;font-weight:900;">${F(e.revenue)}</td>
            </tr>
          `}).join("")}
      </tbody>
    </table>
  `),(t=document.getElementById("btn-edit-profile-lb"))==null||t.addEventListener("click",Nr)}function Nr(){var t,e,n,s,o,r;ut.playClick();const i=ln.getAuth();fn(`
    <h3 class="modal-title">☁️ Tài Khoản ZELDA CLOUD & Biển Hiệu Cửa Hàng</h3>
    <p class="modal-sub">Đổi tên biển hiệu LED 3D của tiệm bất cứ lúc nào & quản lý tài khoản đồng bộ đám mây:</p>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
      <div class="gw-panel">
        <div class="gw-section-tag">🏛️ ĐỔI TÊN BIỂN HIỆU CỬA HÀNG</div>
        <label style="font-size:12px;font-weight:800;color:var(--gold);">Tên Cửa Hiệu (Hiện trên biển LED 3D):</label>
        <input id="inp-shop-name" type="text" maxlength="20" value="${M.shopName||""}" placeholder="Nhập tên cửa hiệu của bạn..."
               style="background:#0d1018;border:1.5px solid var(--gold);border-radius:10px;padding:10px;color:var(--ivory);font-weight:800;" />
        <label style="font-size:12px;font-weight:800;color:var(--gold);">Danh Xưng Ông Chủ:</label>
        <input id="inp-owner-name" type="text" maxlength="20" value="${M.ownerName}"
               style="background:#0d1018;border:1.5px solid var(--gold);border-radius:10px;padding:10px;color:var(--ivory);font-weight:800;" />
        <button class="act-btn btn-gold" id="btn-save-profile" style="margin-top:auto;">💾 Lưu Biển Hiệu Mới</button>
      </div>

      <div class="gw-panel">
        <div class="gw-section-tag">☁️ ĐỒNG BỘ TÀI KHOẢN ZELDA CLOUD</div>
        ${i?`
          <div style="background:rgba(34,197,94,0.12);border:1px solid rgba(74,222,128,0.45);border-radius:12px;padding:12px;font-size:12.5px;">
            <div style="font-weight:900;color:#4ade80;font-size:14px;">✓ Đang đăng nhập: ${i.displayName||i.username}</div>
            <div style="color:var(--muted);margin-top:4px;">Tài khoản: <strong>@${i.username}</strong> • Mã: <strong>${i.gameId}</strong></div>
            <div style="color:var(--muted);margin-top:2px;">Chế độ: ${i.localVault?"Lưu nhanh trên máy (Tự đồng bộ khi thông mạng)":"Đám mây ZELDA CLOUD"}</div>
          </div>
          <div style="display:flex;gap:8px;margin-top:auto;">
            <button class="act-btn btn-blue" id="btn-cloud-sync" style="flex:1;">☁️ Sao Lưu Ngay</button>
            <button class="act-btn btn-red" id="btn-cloud-logout">Đăng Xuất</button>
          </div>
        `:`
          <p style="font-size:12.5px;color:var(--muted);line-height:1.45;">
            Bạn đang chơi ở chế độ Khách (lưu trên trình duyệt máy này). Đăng nhập tài khoản <strong>ZELDA CLOUD</strong> để lưu trữ đám mây và dùng chung tài khoản với <em>Ngư Long Truyền Kỳ</em> & <em>Zombie Phone</em>!
          </p>
          <button class="act-btn btn-blue" id="btn-open-gateway-login" style="margin-top:auto;">🔑 Mở Sảnh Đăng Nhập / Đăng Ký</button>
        `}
      </div>
    </div>

    <div class="lux-card" style="margin-top:12px;padding:11px 15px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
      <div>
        <div style="font-size:12px;font-weight:900;color:var(--gold-bright);">
          🚀 KÊNH CẬP NHẬT TỰ ĐỘNG OTA & PWA — Phiên bản <span style="color:#4ade80;">v${In}</span>
          ${Ni.isNative?`<span style="color:#38bdf8;">(Android APK #${Ni.build||1})</span>`:'<span style="color:#38bdf8;">(Web / PWA Fullscreen)</span>'}
        </div>
        <div style="font-size:11px;color:var(--muted);margin-top:2px;">
          Tự động nhận gói cập nhật mới từ máy chủ ZELDA PHONE mà không mất dữ liệu tiệm!
        </div>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;">
        <button type="button" class="act-btn btn-blue" id="btn-whats-new" style="padding:6px 11px;font-size:11.5px;">📋 Có Gì Mới</button>
        ${Ni.isNative?"":'<button type="button" class="act-btn btn-amber" id="btn-pwa-install" style="padding:6px 11px;font-size:11.5px;">📲 Cài Màn Hình Chính</button>'}
        <button type="button" class="act-btn btn-gold" id="btn-check-update" style="padding:6px 12px;font-size:11.5px;">🔄 Kiểm Tra Cập Nhật</button>
      </div>
    </div>
  `),(t=document.getElementById("btn-check-update"))==null||t.addEventListener("click",()=>{ut.playClick(),Qs(!0)}),(e=document.getElementById("btn-whats-new"))==null||e.addEventListener("click",()=>{ut.playClick(),xu()}),(n=document.getElementById("btn-pwa-install"))==null||n.addEventListener("click",()=>{ut.playClick(),Ry()}),document.getElementById("btn-save-profile").addEventListener("click",()=>{const a=(document.getElementById("inp-shop-name").value||"").trim(),l=(document.getElementById("inp-owner-name").value||"").trim();if(!a){ut.playWarn(),It("⚠️ Hãy nhập tên cửa hiệu bạn muốn đặt cho tiệm nhé!");return}M.shopName=a,M.hasNamedShop=!0,l&&(M.ownerName=l),ut.playSuccess(),He(),zt(),It(`✅ Đã treo biển hiệu LED 3D mới: "${M.shopName.toUpperCase()}"!`)}),(s=document.getElementById("btn-cloud-sync"))==null||s.addEventListener("click",async()=>{ut.playClick(),await ln.syncNow(!0)}),(o=document.getElementById("btn-cloud-logout"))==null||o.addEventListener("click",()=>{ln.logout(),ut.playClick(),zt(),Nr()}),(r=document.getElementById("btn-open-gateway-login"))==null||r.addEventListener("click",()=>{He(),Iu()})}function ku(){var c;const i=xc(M),t=(M.dailyMissions||[]).length>0&&(M.dailyMissions||[]).every(h=>(h.progress||0)>=h.goal);t&&M.lastStreakDay!==M.day?(M.lastStreakDay=M.day,M.dayStreak=(Number(M.dayStreak)||0)+1):!t&&i.estNetOperating<0&&(M.dayStreak=0);let e="";M.money>=i.totalCost?(M.money-=i.totalCost,M.unpaidPayroll=!1,ut.playPaymentOut(),e=` • Quyết toán phí & lương -${F(i.totalCost)}`):(M.money=0,M.unpaidPayroll=!0,M.dayStreak=0,M.rep=Ce(M.rep-.12,1,5),ut.playWarn(),e=" • 🚨 THIẾU VỐN TRẢ LƯƠNG (-35% tốc độ NV & -0.12★)!"),M.dailyHistory=[...(M.dailyHistory||[]).slice(-9),{day:M.day,rev:i.dayRev,cost:i.totalCost,net:i.estNetOperating}],M.inventory.forEach(h=>{h.ageDays=(Number(h.ageDays)||0)+1}),M.day+=1,M.dayStartRevenue=Number(M.revenue)||0,M.dayRevenue=0,M.dayPurchaseSpend=0,bo(M,!0);const n=xr.filter(h=>h.id!==M.marketEventId),s=Ye(n);M.marketEventId=s.id;const o=Number((c=M.staff)==null?void 0:c.accountant)||0;let r="";if(o>=2&&!M.unpaidPayroll&&M.money>1e4){const h=o>=3?.018:.01,d=o>=3?4200:1800,u=Math.min(d,Math.max(400,Math.round(M.money*h/50)*50));M.money+=u,M.revenue+=u,M.stats.staffDebtCollected=(M.stats.staffDebtCollected||0)+1,r=` (📊 Mai Anh tối ưu quỹ +${F(u)})`}const a=["day","sunset","night"],l=(a.indexOf(M.timeOfDay||"sunset")+1)%a.length;M.timeOfDay=a[l],ut.playBell(),It(`🌅 NGÀY ${M.day}${e}! ${s.text}${r}`),Se.length<2&&_s(!1),zt()}let Ga=0,$a=0,Va=0,Wa=0,Ka=0,Xa=0,qa=0,Ya=0,yr=0;function Xy(i){var B,N,O,q,W,et,k,V,j,nt,_t;const t=Ze[M.tier-1]||Ze[0];(M.launchFrenzyLeft||0)>0&&(M.launchFrenzyLeft=Math.max(0,M.launchFrenzyLeft-i),M.launchFrenzyLeft===0&&(It("🎆 Đêm Hội Mở Bán Siêu Phẩm đã khép lại rực rỡ!"),zt()));const e=gi[(M.luckyCatLevel||1)-1]||gi[0],n=Number((B=M.marketing)==null?void 0:B.street_billboard)||0,s=n===3?.5:n===2?.32:n===1?.18:0,o=Number((N=M.staff)==null?void 0:N.promoter)||0,r=o===3?.7:o===2?.45:o===1?.25:0,a=M.timeOfDay==="day"?.1:0,l=Cr.find(ct=>{var $;return ct.id===(($=M.rival)==null?void 0:$.activeTrickId)}),c=l?l.penaltySpeed:0,h=M.unpaidPayroll?.65:1,d=Hr(),u=Number(d.arrivalMult)||1,m=Math.max(.42,(1+(e.speedBoost||0)+s+r*h+a-c)*u);Ga+=i*1e3*m,Ga>=t.customerIntervalMs&&(Ga=0,Se.length<t.maxQueue&&_s(!1));const g=(O=M.decor)!=null&&O.robo_greeter?.28:0,v=((q=M.rival)==null?void 0:q.counterId)==="flash_hour"&&(((W=M.rival)==null?void 0:W.counterLeft)||0)>0?.55:0,p=Math.max(0,(Number(M.level)||1)-1)*.018,f=(M.launchFrenzyLeft||0)>0?2:1,y=ho(M),_=y.id==="premium"&&M.rep<y.minRep?.55:1,x=Number(d.shelfSpeedMult)||1,C=Ls(M).shelfSpeedMult||1,T=(1+(M.staff.sales||0)*.28*h+g+v+p+(M.rep-4)*.14)*f*y.speedMult*_*x*C;let A=!1;if(M.shelves.forEach((ct,$)=>{var J;if(ct&&(ct.shelfTimer=(ct.shelfTimer||0)+i*T,ct.shelfTimer>=13)){const at=Cn(ct),X=ct.defects.length,mt=ct.model.name;M.shelves[$]=null,M.money+=at,M.revenue+=at,(J=M.rival)!=null&&J.duelActive&&(M.rival.myDuelRev+=at),(M.staff.sales||0)>0&&(M.stats.staffSalesCount=(M.stats.staffSalesCount||0)+1),A=!0,ut.playCash(),dn(X===0?28:12,"Bán kệ 3D"),mo("phones_sold",1),Et&&Et.spawnShelfBuyerVisual($,`+${F(at)}`,!1),X===0?(M.rep=Ce(M.rep+.03,1,5),It(`💰 Đã bán ${mt} tại Bàn kính #${$+1} thu về ${F(at)}!`)):(It(`💸 Đã bán lén ${mt} (còn ${X} lỗi) giá ${F(at)}...`),Math.random()<Ce(.45+X*.2,.5,.9)&&setTimeout(()=>{var Ft;const Dt=Number((Ft=M.marketing)==null?void 0:Ft.gold_warranty)||0,Nt=Dt===3?.85:Dt===2?.6:Dt===1?.3:0,te=Math.round(at*.65*(1-Nt)/50)*50;M.money=Math.max(0,M.money-te),M.rep=Ce(M.rep-(Dt>=2?.1:.25),1,5),ut.playWarn(),Et&&Et.spawnCoinBurst(-.6,1.4,-.6,`-${F(te)} ĐỀN BÙ!`,!0),It(`😡 KHÁCH BẮT ĐỀN! ${mt} chưa sửa hết lỗi bị đòi bồi thường ${F(te)} & -0.3 ★ Uy tín!`),zt()},13e3))}}),M.shelves.some(Boolean)&&(M._shelfUiTick=(M._shelfUiTick||0)+i,M._shelfUiTick>=.4&&!A)){M._shelfUiTick=0,Et&&Et.syncShelves(M.shelves,$=>F(Cn($)));const ct=document.getElementById("shelf-mini-list");ct&&M.shelves.forEach(($,J)=>{if(!$)return;const at=Math.min(100,Math.round(($.shelfTimer||0)/13*100)),X=ct.children[J],mt=X==null?void 0:X.querySelector(".shelf-progress-mini i");mt&&(mt.style.width=`${at}%`)})}if(A&&zt(),M.staff.tech>0){const ct=Number((et=M.techGear)==null?void 0:et.express_bench)||0;$a+=i*(ct===3?1.7:ct===2?1.4:ct===1?1.2:1)*h;const J=M.staff.tech===3?8:M.staff.tech===2?12:17;if($a>=J){$a=0;const at=M.staff.tech>=3?3:2,X=M.inventory.find(mt=>mt.uid!==kr&&mt.defects.length>0&&mt.defects.length<=at);if(X){const mt=M.staff.tech===3?.35:M.staff.tech===2?.25:.15,Dt=X.defects[0],Nt=nn(Dt),te=Math.max(100,Math.round(X.model.baseValue*((Nt==null?void 0:Nt.repairCostRate)||.05)*(1-mt)/50)*50);if(M.money>=te){if(M.money-=te,X.costPaid+=te,X.defects.shift(),X.discovered=[...X.defects],M.stats.staffRepairsCount=(M.stats.staffRepairsCount||0)+1,dn(10,"Thợ phụ sửa máy"),X.defects.length===0&&M.staff.tech>=3){const Ft=M.shelves.findIndex(de=>de===null);if(Ft!==-1){M.inventory=M.inventory.filter(de=>de.uid!==X.uid),X.shelfTimer=0,M.shelves[Ft]=X,It(`🧑‍🔧 Thợ Cả đã dọn Zin ${X.model.name} và bày lên Bàn kính #${Ft+1}!`),zt();return}}It(`🧑‍🔧 Thợ phụ vừa sửa xong lỗi ${Nt==null?void 0:Nt.short} cho ${X.model.name}!`),zt()}}}}const E=Number((k=M.staff)==null?void 0:k.streamer)||0;if(E>0&&(Va+=i*h,Va>=(E===3?13:E===2?19:25))){Va=0;const $=E===3?1.24:E===2?1.18:1.12;let J=M.inventory.find(X=>X.uid!==kr&&X.defects.length===0),at=-1;if(J?M.inventory=M.inventory.filter(X=>X.uid!==J.uid):E>=2&&(at=M.shelves.findIndex(X=>X&&X.defects.length===0),at!==-1&&(J=M.shelves[at],M.shelves[at]=null)),J){const X=Math.round(Cn(J)*$/50)*50;M.money+=X,M.revenue+=X,(V=M.rival)!=null&&V.duelActive&&(M.rival.myDuelRev+=X),M.stats.liveSales=(M.stats.liveSales||0)+1,M.stats.staffLiveCount=(M.stats.staffLiveCount||0)+1,ut.playCash(),dn(30,"Ngọc Linh chốt Live"),Et&&!Et.isHubCamera&&Et.spawnCoinBurst(-2,1.55,1.1,`+${F(X)} LIVE!`,!1),It(`🎙️ Idol Ngọc Linh vừa chốt Live chiếc ${J.model.name} giá cao +${F(X)}!`),zt()}}const b=Number((j=M.staff)==null?void 0:j.appraiser)||0;if(b>=2&&Se.length>0&&M.inventory.length<18){Wa+=i;const ct=b>=3?16:24;if(Wa>=ct){Wa=0;const $=Se.find(J=>!J.isVipBuyer&&J.phone);if($){const J=Jl($.phone,$.archetype);M.money>=J+5e3&&(M.money-=J,$.phone.costPaid=J,$.phone.discovered=[...$.phone.defects],M.inventory.unshift($.phone),Se=Se.filter(at=>at.id!==$.id),M.stats.phonesBought=(M.stats.phonesBought||0)+1,M.stats.staffAppraiseCount=(M.stats.staffAppraiseCount||0)+1,ut.playPaymentOut(),dn(16,"Chú Ba thu máy"),$.phone.defects.length===0?go($.phone):(It(`🧐 Chú Ba vừa ép giá thu gọn ${$.phone.model.name} chỉ ${F(J)} cất vào Kho!`),zt()))}}}if(o>0&&(Ka+=i,Ka>=12)){Ka=0;const ct=o===3?1800:o===2?950:450;if(M.money+=ct,M.revenue+=ct,M.stats.staffPromoEarned=(M.stats.staffPromoEarned||0)+ct,Et&&!Et.isHubCamera){const $=Et.roomHalf||4.2;Et.spawnCoinBurst($-.6,1.45,$+.2,`+${F(ct)} RAO!`,!1)}zt()}const w=bc(M);if(w>0&&(Fa+=i,Fa>=4)){Fa=0;const ct=Object.values(M.accessories||{}).reduce((at,X)=>at+(Number(X)||0),0),$=Math.min(8,1.4+ct*.28),J=Number(M.accessoryStock??100);M.accessoryStock=Math.max(0,Number((J-$).toFixed(1))),M.money+=w,M.revenue+=w,J>0&&M.accessoryStock===0&&(ut.playWarn(),It("📦 KHO PHÔI PHỤ KIỆN ĐÃ CẠN (0%)! Mở [Quầy Phụ Kiện] hoặc [Vốn • Tài Chính] nhập lô phôi mới nhé!")),Et&&!Et.isHubCamera&&Et.spawnCoinBurst(Et.roomHalf-1.2,1.5,-Et.roomHalf+.5,`+${F(w)} PK`,!1),zt()}if(M.installments&&M.installments.length>0){const ct=Number((nt=M.staff)==null?void 0:nt.accountant)||0;if(ct>0){let J=!1;for(let at=M.installments.length-1;at>=0;at--){const X=M.installments[at];if(!X.isLate)continue;const mt=Math.round(X.perTerm*1.15/50)*50;X.isLate=!1,X.paidTerms+=1,M.money+=mt,M.revenue+=mt,M.stats.staffDebtCollected=(M.stats.staffDebtCollected||0)+1,J=!0,It(`📊 Kế toán Mai Anh vừa thu hồi nợ trễ hạn ${X.customerName}: +${F(mt)}!`),X.paidTerms>=3&&M.installments.splice(at,1)}J&&zt()}const $=ct===3?11:ct===2?15:20;if(za+=i,za>=$){za=0;let J=!1;for(let at=M.installments.length-1;at>=0;at--){const X=M.installments[at];X.isLate||(Math.random()<X.lateChance?(X.isLate=!0,J=!0,ut.playWarn(),It(`⚠️ Khách trả góp ${X.customerName} đang trễ hạn thanh toán! Mở mục Trả Góp để gọi nhắc nợ!`)):(X.paidTerms+=1,M.money+=X.perTerm,M.revenue+=X.perTerm,J=!0,It(`💳 Thu tự động kỳ trả góp ${X.paidTerms}/3 từ ${X.customerName}: +${F(X.perTerm)}!`),X.paidTerms>=3&&M.installments.splice(at,1)))}J&&zt()}}M.shelves.some(Boolean)&&(Ha+=i,Ha>=48&&(Ha=0,Math.random()<.65&&Ru(!1)));const R=wc(M);if(R>0&&(Xa+=i,Xa>=9&&(Xa=0,M.money+=R,M.revenue+=R,(_t=M.rival)!=null&&_t.duelActive&&(M.rival.myDuelRev+=R),Et&&!Et.isHubCamera&&Et.spawnCoinBurst(-1.5,1.6,-1.4,`+${F(R)} CHI NHÁNH!`,!1),zt())),M.rival=M.rival||{activeTrickId:null,counterLeft:0,counterId:null,wins:0,duelActive:!1,duelLeft:0,myDuelRev:0,rivalDuelRev:0,duelTarget:65e3},(M.rival.counterLeft||0)>0&&(M.rival.counterLeft=Math.max(0,M.rival.counterLeft-i)),M.rival.duelActive){if(M.rival.duelLeft-=i,M.rival.rivalDuelRev+=Math.round(M.rival.duelTarget/36*i),M.rival.myDuelRev>=M.rival.duelTarget||M.rival.duelLeft<=0){const ct=M.rival.myDuelRev>=M.rival.rivalDuelRev||M.rival.myDuelRev>=M.rival.duelTarget;if(M.rival.duelActive=!1,ct){const $=Math.round((45e3+M.tier*22e3)/500)*500;M.money+=$,M.revenue+=$,M.rival.wins=(M.rival.wins||0)+1,M.rep=Ce(M.rep+.15,1,5),ut.playCash(),dn(95,"Thắng đua doanh số"),Et&&Et.spawnCoinBurst(0,1.7,.8,`+${F($)} THẮNG ĐỐI THỦ!`,!1),It(`🏆 ĐẠI THẮNG KHU PHỐ! Bạn đã đè bẹp doanh số Phá Giá Mobile, ẵm Cúp +${F($)} & +0.15 ★!`)}else ut.playWarn(),It("😤 Kèo đua doanh số 30s sát nút! Hãy bày sẵn nhiều máy Zin hoặc bấm Xả Nhanh để phục thù nhé!");zt()}}else if((M.rival.counterLeft||0)<=0&&!M.rival.activeTrickId&&(qa+=i,qa>=62)){qa=0;const ct=Ye(Cr);M.rival.activeTrickId=ct.id,ut.playWarn(),It(`⚔️ TIỆM ĐỐI DIỆN GIỞ TRÒ: "${ct.title}"! Bấm [Đối Thủ Phố] để phản công!`),zt()}if(!M.activeRescueCase&&(Ya+=i,Ya>=68)){Ya=0;const ct=Ye(fu),$=1+(M.tier-1)*.25;M.activeRescueCase={...ct,reward:Math.round(ct.baseReward*$/500)*500,timeLeft:ct.timeLimit,waterCleaned:!ct.hasWater,traces:[!1,!1,!1,!1]},ut.playScanPing(),It(`🚨 CA CẤP CỨU DỮ LIỆU SOS! ${ct.clientName} treo thưởng +${F(M.activeRescueCase.reward)}! Bấm [Cứu Chip Khẩn] ngay!`),zt()}yr+=i,yr>=95&&(yr=0,ku())}let ls="login";function Ln(i="",t=!1){var o,r;const e=document.getElementById("gw-auth-panel");if(!e)return;const n=ln.getAuth();if(n&&n.username){e.innerHTML=`
      <div class="gw-section-tag">☁️ TÀI KHOẢN ZELDA CLOUD ĐÃ KẾT NỐI</div>
      <div style="background:rgba(34,197,94,0.13);border:1.5px solid rgba(74,222,128,0.5);border-radius:14px;padding:14px;display:flex;flex-direction:column;gap:6px;">
        <div style="font-size:16px;font-weight:900;color:#4ade80;">👋 Xin chào, ${n.displayName||n.username}!</div>
        <div style="font-size:12px;color:var(--ivory);">Tài khoản: <strong>@${n.username}</strong> • ID: <strong>${n.gameId}</strong></div>
        <div style="font-size:11.5px;color:var(--muted);">Tiến trình cửa hàng của bạn được tự động lưu trữ & đồng bộ an toàn.</div>
      </div>
      <div style="font-size:12px;color:#d8cfa8;line-height:1.45;margin-top:4px;">
        👉 Bây giờ hãy kiểm tra hoặc đặt <strong>Tên Cửa Hiệu</strong> ở khung bên phải rồi bấm <strong>Mở Cửa Đón Khách</strong>!
      </div>
      <div style="display:flex;gap:8px;margin-top:auto;">
        <button class="act-btn btn-blue" id="gw-btn-sync" style="flex:1;">☁️ Đồng Bộ Lại</button>
        <button class="act-btn btn-red" id="gw-btn-logout">Đổi Tài Khoản</button>
      </div>
    `,(o=document.getElementById("gw-btn-sync"))==null||o.addEventListener("click",async()=>{await ln.syncNow(!0),Ln("Đã đồng bộ dữ liệu mới nhất!",!1)}),(r=document.getElementById("gw-btn-logout"))==null||r.addEventListener("click",()=>{ln.logout(),zt(),Ln()});return}e.innerHTML=`
    <div class="gw-section-tag">🔐 ĐĂNG NHẬP / ĐĂNG KÝ ZELDA CLOUD</div>
    <div class="auth-tabs">
      <button class="auth-tab ${ls==="login"?"active":""}" id="tab-auth-login">Đăng Nhập</button>
      <button class="auth-tab ${ls==="register"?"active":""}" id="tab-auth-reg">Đăng Ký Mới</button>
    </div>

    <div class="gw-field">
      <label>Tên tài khoản (a-z, 0-9, dùng chung hệ sinh thái ZP):</label>
      <input id="gw-user" type="text" maxlength="20" placeholder="VD: ongchuti99" autocomplete="username" />
    </div>

    <div class="gw-field">
      <label>Mật khẩu:</label>
      <input id="gw-pass" type="password" maxlength="32" placeholder="Nhập mật khẩu (tối thiểu 4 ký tự)" autocomplete="current-password" />
    </div>

    <div class="auth-msg ${t?"err":"ok"}" id="gw-auth-msg">${i||"💡 Có thể đăng nhập lưu mây, hoặc đặt tên tiệm bên phải vào chơi ngay!"}</div>

    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:auto;">
      <button class="act-btn btn-blue" id="gw-submit-auth">
        ${ls==="login"?"🔑 Đăng Nhập":"✨ Tạo Tài Khoản"}
      </button>
      <button class="act-btn btn-amber" id="gw-google-auth">
        🌐 Google
      </button>
    </div>
  `,document.getElementById("tab-auth-login").addEventListener("click",()=>{ls="login",Ln()}),document.getElementById("tab-auth-reg").addEventListener("click",()=>{ls="register",Ln()});const s=async()=>{const a=document.getElementById("gw-user").value,l=document.getElementById("gw-pass").value,c=document.getElementById("gw-auth-msg");c.className="auth-msg ok",c.textContent="⏳ Đang kết nối ZELDA CLOUD...";const h=document.getElementById("gw-owner-input"),d=h&&h.value.trim()||a,u=ls==="login"?await ln.login(a,l):await ln.register(a,l,d);if(!u||!u.ok){Ln((u==null?void 0:u.error)||"Không thể xác thực tài khoản.",!0),ut.playWarn();return}ut.playSuccess(),ec(),zt(),Ln("Đăng nhập thành công!",!1)};document.getElementById("gw-submit-auth").addEventListener("click",s),document.getElementById("gw-pass").addEventListener("keydown",a=>{a.key==="Enter"&&s()}),document.getElementById("gw-google-auth").addEventListener("click",async()=>{const a=document.getElementById("gw-auth-msg");a.className="auth-msg ok",a.textContent="⏳ Đang mở đăng nhập Google...";const l=await ln.loginWithGoogle();if(!l||!l.ok){l!=null&&l.cancelled?Ln():Ln((l==null?void 0:l.error)||"Chưa đăng nhập được Google.",!0);return}ut.playSuccess(),ec(),zt(),Ln("Đã kết nối Google!",!1)})}function ec(){const i=document.getElementById("gw-shop-input"),t=document.getElementById("gw-owner-input"),e=document.getElementById("gw-sign-preview");if(!i||!t||!e)return;const n=M.hasNamedShop||M.shopName&&M.shopName!=="ZELDA Mobile"?M.shopName:"";i.value=n,t.value=M.ownerName||"Ông Chủ Tí",e.textContent=(n||"TIỆM MÁY CỦA BẠN").toUpperCase()}function Iu(){zr=!1,document.getElementById("gateway-screen").classList.remove("hidden"),ec(),Ln()}function qy(){const i=document.getElementById("gw-shop-input"),t=document.getElementById("gw-owner-input"),e=document.getElementById("gw-sign-preview");i.addEventListener("input",()=>{const s=(i.value.trim()||"TIỆM MÁY CỦA BẠN").toUpperCase();e.textContent=s,Et&&Et.setCustomShopName(s)}),document.getElementById("btn-enter-showroom").addEventListener("click",()=>{const n=i.value.trim(),s=t.value.trim();if(!n){ut.playWarn(),i.focus(),It("✍️ Hãy tự đặt một Tên Cửa Hiệu thật kêu cho tiệm của bạn trước khi mở cửa nhé!");return}M.shopName=n,M.hasNamedShop=!0,M.ownerName=s||"Ông Chủ Tí",ut.playSuccess(),document.getElementById("gateway-screen").classList.add("hidden"),zr=!0,zt(),It(`🎉 Khai trương hồng phát! Chào mừng đến với "${M.shopName.toUpperCase()}"!`)})}function Yy(){const i=document.getElementById("loading-bar-fill"),t=document.getElementById("loading-step-text"),e=document.getElementById("loading-pct-text"),n=document.getElementById("loading-screen"),s=[{pct:24,text:"Đang lát sàn đá Marble & lắp tủ âm tường 3D..."},{pct:52,text:"Đang hiệu chỉnh Kính Lúp Radar & máy đo sóng bo mạch..."},{pct:78,text:"Đang kết nối cổng tài khoản ZELDA CLOUD..."},{pct:100,text:"Hoàn tất! Sẵn sàng treo biển hiệu khai trương!"}];let o=0;const r=setInterval(()=>{const a=s[o];i.style.width=`${a.pct}%`,t.textContent=a.text,e.textContent=`${a.pct}%`,o++,o>=s.length&&(clearInterval(r),setTimeout(()=>{n.classList.add("fade-out"),M.hasNamedShop&&M.shopName?(zr=!0,zt()):Iu(),setTimeout(()=>n.classList.add("hidden"),460)},320))},340)}function Zy(){var l,c,h,d,u,m,g,v,p,f,y,_,x,C,T,A,E;ln.configure({getState:()=>Su(),applyState:b=>zy(b),onAuthChange:()=>zt(),toast:b=>It(b)});const i=document.getElementById("showroom-canvas"),t=document.getElementById("floating-labels");Et=new Hv(i,t,b=>Au(b),b=>ks(b),b=>{ut.playClick(),b==="wholesale"?tc():b==="staff"?dd():b==="leaderboard"?fd():b==="giftcode"?ud():b==="auction"?Wl(Pe()):b==="rival"&&Wn(Pe(),"rival")}),Et.onLuckyCatClick=()=>Pu(),Et.onStaffClick=b=>{ci(Pe(),b==="guard"?"security":"staff",b)},Et.setCustomShopName((M.shopName||"").trim()||"TIỆM MÁY CỦA BẠN"),Et.buildTierRoom(M.tier),qy();const e=(b,w,R)=>{const B=document.getElementById(b),N=document.getElementById(w),O=document.getElementById(R);!B||!N||N.addEventListener("click",()=>{const q=B.classList.toggle("collapsed");O&&(O.textContent=q?"▸":"▾"),ut.playClick()})};e("customer-queue-panel","header-toggle-queue","btn-toggle-queue"),e("shelf-status-panel","header-toggle-shelves","btn-toggle-shelves"),document.getElementById("btn-call-customer").addEventListener("click",()=>{ut.playClick(),_s(!0)}),document.getElementById("btn-open-inventory").addEventListener("click",()=>ks()),document.getElementById("btn-open-wholesale").addEventListener("click",tc),(l=document.getElementById("btn-open-livestream"))==null||l.addEventListener("click",()=>ay(Pe())),(c=document.getElementById("btn-open-accessories"))==null||c.addEventListener("click",()=>Vl(Pe())),(h=document.getElementById("btn-open-auction"))==null||h.addEventListener("click",()=>Wl(Pe())),(d=document.getElementById("btn-open-installment"))==null||d.addEventListener("click",()=>cs(Pe())),document.getElementById("btn-open-staff").addEventListener("click",dd),(u=document.getElementById("btn-open-mascot"))==null||u.addEventListener("click",()=>hs(Pe())),document.getElementById("btn-open-upgrade").addEventListener("click",Ky),(m=document.getElementById("btn-qf-custom"))==null||m.addEventListener("click",()=>Wn(Pe(),"custom")),(g=document.getElementById("btn-qf-rival"))==null||g.addEventListener("click",()=>Wn(Pe(),"rival")),(v=document.getElementById("btn-qf-rescue"))==null||v.addEventListener("click",()=>Wn(Pe(),"rescue")),(p=document.getElementById("btn-qf-night"))==null||p.addEventListener("click",()=>Wn(Pe(),"night")),(f=document.getElementById("btn-qf-franchise"))==null||f.addEventListener("click",()=>Wn(Pe(),"franchise")),(y=document.getElementById("btn-qf-vipcrm"))==null||y.addEventListener("click",()=>Wn(Pe(),"vipcrm")),document.getElementById("btn-next-day").addEventListener("click",()=>{yr=0,ku()});const n=b=>{var w,R;ut.playClick(),Et.toggleHubView(b),document.body.classList.toggle("hub-mode-active",b),(w=document.getElementById("btn-view-shop"))==null||w.classList.toggle("active",!b),(R=document.getElementById("btn-view-hub"))==null||R.classList.toggle("active",b)};(_=document.getElementById("btn-view-shop"))==null||_.addEventListener("click",()=>n(!1)),(x=document.getElementById("btn-view-hub"))==null||x.addEventListener("click",()=>n(!0));const s=document.getElementById("btn-ui-scale"),o=document.getElementById("hud-scale-lbl");o&&window.__zpGetUiScaleLabel&&(o.textContent=window.__zpGetUiScaleLabel()),s==null||s.addEventListener("click",()=>{if(ut.playClick(),window.__zpCycleUiScale){const b=window.__zpCycleUiScale();o&&(o.textContent=b),It(`🔍 Đã chuyển sang ${b}! Bấm tiếp để thử cỡ khác.`)}}),document.getElementById("btn-account").addEventListener("click",Nr),document.getElementById("btn-giftcode").addEventListener("click",ud),document.getElementById("btn-leaderboard").addEventListener("click",fd),document.getElementById("btn-shop-profile").addEventListener("click",Nr),(C=document.getElementById("level-hud-pill"))==null||C.addEventListener("click",()=>my(Pe())),(T=document.getElementById("btn-open-finance"))==null||T.addEventListener("click",()=>li(Pe())),(A=document.getElementById("btn-daily-missions"))==null||A.addEventListener("click",()=>li(Pe())),document.querySelectorAll("#shelf-pricing-bar .spb-btn").forEach(b=>{b.addEventListener("click",()=>{M.pricingMode=b.dataset.pmode;const w=ho(M);ut.playClick(),It(`🏷️ Đã đổi Chiến lược Tủ Kính 3D: ${w.fullLabel}!`),zt()})}),window.addEventListener("pointerdown",()=>ut.init(),{once:!0}),document.getElementById("btn-sound").addEventListener("click",b=>{const w=ut.toggle();b.currentTarget.textContent=w?"🎵":"🔇"}),(E=document.getElementById("btn-dismiss-rotate"))==null||E.addEventListener("click",()=>{var b;(b=document.getElementById("rotate-hint"))==null||b.classList.add("dismissed")}),_s(!1),_s(!1),zt(),Yy(),Py({openModal:fn,closeModal:He,showToast:It,sound:ut});let r=performance.now();function a(b){const w=Math.min((b-r)/1e3,.1);r=b;const R=b/1e3;zr&&Xy(w),Et.update(w,R),requestAnimationFrame(a)}requestAnimationFrame(a)}Zy();export{od as A,Sc as W};
