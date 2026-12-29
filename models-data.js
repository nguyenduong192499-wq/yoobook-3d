window.YOOBOOK_MODELS = {
  // ================= CẤP 2 (THCS — LỚP 6–9) =================
  solar: {
    level: 'THCS',
    shortName: 'Hệ Mặt Trời',
    title: 'Hệ Mặt Trời (Solar System)',
    meta: 'Cấp 2 · KHTN 6 · Thiên văn',
    desc: 'Quan sát 8 hành tinh quay quanh Mặt Trời theo quỹ đạo elip, so sánh khoảng cách và vành đai Sao Thổ trong không gian 3D.',
    parts: [
      { name: 'Mặt Trời', info: 'Ngôi sao trung tâm chiếm 99,86% tổng khối lượng Hệ Mặt Trời, phát sáng nhờ phản ứng nhiệt hạch chuyển hóa Hydro thành Heli.', cam: { rx: 0.35, ry: 0.2, zoom: 1.3 } },
      { name: 'Trái Đất & Mặt Trăng', info: 'Hành tinh thứ 3 tính từ Mặt Trời, duy nhất có nước lỏng ổn định trên bề mặt và bầu khí quyển giàu oxy nuôi dưỡng sự sống.', cam: { rx: 0.45, ry: 1.1, zoom: 1.2 } },
      { name: 'Sao Hỏa', info: 'Hành tinh Đỏ với bề mặt giàu oxit sắt, sở hữu núi lửa Olympus Mons cao nhất Hệ Mặt Trời (~21,9 km).', cam: { rx: 0.38, ry: 2.1, zoom: 1.1 } },
      { name: 'Sao Mộc', info: 'Hành tinh khí khổng lồ lớn nhất Hệ Mặt Trời, nổi bật với cơn bão Vết Đỏ Lớn tồn tại hàng trăm năm.', cam: { rx: 0.32, ry: 3.4, zoom: 1.0 } },
      { name: 'Sao Thổ & Vành đai', info: 'Sở hữu hệ thống vành đai băng và đá rộng lớn, dễ quan sát nhất trong Hệ Mặt Trời.', cam: { rx: 0.55, ry: 4.8, zoom: 0.95 } }
    ],
    aiSuggestions: ['Tại sao các hành tinh quay quanh Mặt Trời?', 'Vành đai Sao Thổ cấu tạo từ gì?', 'Trái Đất cách Mặt Trời bao xa?'],
    aiAnswers: {
      'quay': 'Các hành tinh quay quanh Mặt Trời nhờ lực hấp dẫn cực lớn của Mặt Trời kết hợp với vận tốc quán tính ban đầu, tạo thành quỹ đạo elip ổn định.',
      'vành đai': 'Vành đai Sao Thổ được cấu tạo từ hàng tỷ mảnh băng nước tinh khiết, bụi và đá vũ trụ.',
      'trái đất': 'Trái Đất cách Mặt Trời trung bình 149,6 triệu km (1 AU). Ánh sáng mất khoảng 8 phút 20 giây để truyền tới Trái Đất.',
      'default': 'Lực hấp dẫn của Mặt Trời giữ 8 hành tinh chuyển động trên quỹ đạo. Hãy kéo thanh Tách lớp 3D để giãn rộng các tầng quỹ đạo!'
    },
    quiz: [
      { q: 'Hành tinh nào có hệ thống vành đai băng nổi bật nhất?', opts: ['Sao Hỏa', 'Sao Thổ', 'Sao Kim'], ans: 1, exp: 'Sao Thổ nổi tiếng với hệ thống vành đai băng và đá rộng lớn nhất.' },
      { q: 'Mặt Trời chiếm khoảng bao nhiêu % khối lượng Hệ Mặt Trời?', opts: ['Khoảng 50%', 'Khoảng 75%', 'Khoảng 99,86%'], ans: 2, exp: 'Mặt Trời chiếm tới 99,86% tổng khối lượng toàn Hệ Mặt Trời.' }
    ]
  },

  earth: {
    level: 'THCS',
    shortName: 'Trái Đất & Địa tầng',
    title: 'Cấu tạo Trái Đất & Các lớp Địa tầng',
    meta: 'Cấp 2 · Địa lý 6 & KHTN · Địa chất',
    desc: 'Kéo thanh Tách lớp 3D để tách rời Vỏ Trái Đất, Lớp Manti, Lõi ngoài lỏng và Lõi trong rắn ở nhiệt độ ~5.500°C.',
    parts: [
      { name: 'Lõi trong (Inner Core)', info: 'Quả cầu hợp kim Sắt – Niken ở trạng thái rắn do áp suất cực lớn, bán kính ~1.220 km, nhiệt độ tới 5.500°C.', cam: { rx: 0.25, ry: 0.3, zoom: 1.3 } },
      { name: 'Lõi ngoài (Outer Core)', info: 'Lớp kim loại Sắt – Niken nóng chảy ở trạng thái lỏng; dòng đối lưu ở đây tạo ra từ trường bảo vệ Trái Đất.', cam: { rx: 0.32, ry: 1.1, zoom: 1.15 } },
      { name: 'Lớp Manti (Mantle)', info: 'Chiếm ~84% thể tích Trái Đất, gồm đá silicat nóng dẻo có dòng đối lưu gây ra sự dịch chuyển mảng kiến tạo.', cam: { rx: 0.38, ry: 2.2, zoom: 1.05 } },
      { name: 'Vỏ Trái Đất (Crust)', info: 'Lớp đá rắn mỏng ngoài cùng (dày 5–70 km) chứa các lục địa và đáy đại dương nơi sinh vật sinh sống.', cam: { rx: 0.45, ry: 3.4, zoom: 1.0 } }
    ],
    aiSuggestions: ['Vì sao lõi trong ở trạng thái rắn?', 'Từ trường Trái Đất sinh ra từ đâu?', 'Lớp nào chiếm thể tích lớn nhất?'],
    aiAnswers: {
      'rắn': 'Dù nhiệt độ lên tới 5.500°C, áp suất khổng lồ từ các lớp phía trên đè xuống khiến sắt và niken ở lõi trong không thể nóng chảy mà tồn tại ở trạng thái rắn.',
      'từ trường': 'Chuyển động đối lưu của kim loại lỏng dẫn điện (Sắt – Niken) trong Lõi ngoài tạo ra hiệu ứng máy phát điện địa từ sinh ra từ trường Trái Đất.',
      'thể tích': 'Lớp Manti dày khoảng 2.900 km và chiếm tới ~84% tổng thể tích của Trái Đất.',
      'default': 'Trái Đất gồm 4 lớp đồng tâm: Vỏ, Manti, Lõi ngoài và Lõi trong. Hãy kéo thanh Tách lớp 3D để tách ngang từng lớp địa tầng!'
    },
    quiz: [
      { q: 'Lớp nào của Trái Đất tạo ra từ trường bảo vệ hành tinh?', opts: ['Vỏ Trái Đất', 'Lõi ngoài (lỏng)', 'Khí quyển'], ans: 1, exp: 'Dòng đối lưu sắt–niken lỏng ở lõi ngoài tạo ra từ trường Trái Đất.' },
      { q: 'Lớp nào chiếm thể tích lớn nhất trong cấu tạo Trái Đất?', opts: ['Vỏ Trái Đất', 'Lớp Manti', 'Lõi trong'], ans: 1, exp: 'Lớp Manti chiếm khoảng 84% thể tích Trái Đất.' }
    ]
  },

  cell: {
    level: 'THCS',
    shortName: 'Tế bào Động vật',
    title: 'Tế bào Động vật (Animal Cell)',
    meta: 'Cấp 2 · KHTN 6 & 8 · Sinh học',
    desc: 'Kéo thanh Tách lớp 3D để mổ xẻ màng sinh chất và quan sát nhân tế bào, ty thể, bộ máy Golgi và lưới nội chất bên trong.',
    parts: [
      { name: 'Nhân tế bào (Nucleus)', info: 'Trung tâm điều khiển mọi hoạt động sống của tế bào, chứa vật chất di truyền ADN quyết định tính trạng sinh vật.', cam: { rx: 0.25, ry: 0.4, zoom: 1.3 } },
      { name: 'Ty thể (Mitochondria)', info: '"Nhà máy năng lượng" của tế bào, thực hiện hô hấp tế bào để tạo ra ATP cung cấp năng lượng.', cam: { rx: 0.4, ry: 1.8, zoom: 1.2 } },
      { name: 'Màng sinh chất', info: 'Lớp màng kép phospholipid bao bọc tế bào, kiểm soát sự trao đổi chất có chọn lọc.', cam: { rx: 0.3, ry: 2.9, zoom: 1.0 } },
      { name: 'Bộ máy Golgi', info: 'Đóng gói, phân loại và vận chuyển protein, lipid đến đúng vị trí trong hoặc ngoài tế bào.', cam: { rx: 0.5, ry: 4.1, zoom: 1.2 } },
      { name: 'Lưới nội chất', info: 'Mạng lưới ống màng tổng hợp protein (lưới nội chất hạt) và lipid (lưới nội chất trơn).', cam: { rx: 0.2, ry: 5.2, zoom: 1.15 } }
    ],
    aiSuggestions: ['Chức năng của Ty thể là gì?', 'Tế bào động vật khác tế bào thực vật thế nào?', 'Nhân tế bào chứa gì?'],
    aiAnswers: {
      'ty thể': 'Ty thể là "nhà máy năng lượng" vì nó phân giải glucose trong hô hấp tế bào để tổng hợp ATP.',
      'thực vật': 'Tế bào động vật KHÔNG có thành tế bào cellulose, không có lục lạp và không có không bào trung tâm lớn.',
      'nhân': 'Nhân tế bào chứa nhiễm sắc thể (ADN) mang thông tin di truyền và nhân con tổng hợp ribosome.',
      'default': 'Tế bào động vật là tế bào nhân thực gồm màng sinh chất, tế bào chất với nhiều bào quan và nhân có màng bao bọc.'
    },
    quiz: [
      { q: 'Bào quan nào là "nhà máy năng lượng" của tế bào?', opts: ['Bộ máy Golgi', 'Ty thể', 'Màng sinh chất'], ans: 1, exp: 'Ty thể sản xuất năng lượng ATP qua quá trình hô hấp tế bào.' },
      { q: 'Thành phần nào KHÔNG có ở tế bào động vật?', opts: ['Nhân tế bào', 'Ty thể', 'Lục lạp'], ans: 2, exp: 'Lục lạp chỉ có ở tế bào thực vật và sinh vật quang hợp.' }
    ]
  },

  plant_cell: {
    level: 'THCS',
    shortName: 'Tế bào Thực vật',
    title: 'Tế bào Thực vật (Plant Cell)',
    meta: 'Cấp 2 · KHTN 6 · Sinh học thực vật',
    desc: 'Khám phá thành tế bào cellulose hình lục giác cứng cáp, không bào trung tâm lớn và các lục lạp thực hiện quang hợp.',
    parts: [
      { name: 'Thành tế bào (Cellulose)', info: 'Lớp vỏ cứng bao ngoài màng sinh chất, tạo hình dạng cố định và bảo vệ tế bào thực vật không bị vỡ khi hút nước.', cam: { rx: 0.35, ry: 0.4, zoom: 1.0 } },
      { name: 'Không bào trung tâm', info: 'Túi dịch lớn chiếm tới 70–80% thể tích tế bào, dự trữ nước, muối khoáng và tạo sức trương giúp cây đứng vững.', cam: { rx: 0.25, ry: 1.4, zoom: 1.2 } },
      { name: 'Lục lạp (Chloroplast)', info: 'Chứa sắc tố diệp lục màu xanh, hấp thụ năng lượng ánh sáng Mặt Trời để quang hợp tổng hợp chất hữu cơ.', cam: { rx: 0.45, ry: 2.5, zoom: 1.25 } },
      { name: 'Nhân tế bào', info: 'Bị đẩy lệch về một phía bởi không bào lớn, chứa ADN điều khiển toàn bộ hoạt động sống của tế bào thực vật.', cam: { rx: 0.3, ry: 3.8, zoom: 1.2 } }
    ],
    aiSuggestions: ['Vì sao lá cây có màu xanh?', 'Không bào trung tâm có vai trò gì?', 'Thành tế bào cấu tạo từ chất gì?'],
    aiAnswers: {
      'xanh': 'Lá cây có màu xanh vì trong lục lạp chứa sắc tố diệp lục (chlorophyll) hấp thụ ánh sáng đỏ và xanh lam, phản xạ ánh sáng xanh lục.',
      'không bào': 'Không bào trung tâm dự trữ nước, chất dinh dưỡng và tạo áp suất trương giúp thân lá cây cứng cáp.',
      'thành': 'Thành tế bào thực vật cấu tạo chủ yếu từ sợi cellulose bền chắc.',
      'default': 'Tế bào thực vật nổi bật với 3 đặc điểm riêng: thành tế bào cellulose, lục lạp quang hợp và không bào trung tâm lớn.'
    },
    quiz: [
      { q: 'Bào quan nào giúp thực vật thực hiện quá trình quang hợp?', opts: ['Ty thể', 'Lục lạp', 'Ribosome'], ans: 1, exp: 'Lục lạp chứa diệp lục hấp thụ ánh sáng Mặt Trời để quang hợp.' },
      { q: 'Thành tế bào thực vật được cấu tạo chủ yếu từ chất nào?', opts: ['Cellulose', 'Protein', 'Lipid'], ans: 0, exp: 'Thành tế bào thực vật cấu tạo từ các sợi cellulose.' }
    ]
  },

  heart: {
    level: 'THCS',
    shortName: 'Tim Người 3D',
    title: 'Hệ Tuần Hoàn — Tim Người 3D',
    meta: 'Cấp 2 · KHTN 8 · Sinh học cơ thể người',
    desc: 'Quan sát cấu trúc 4 ngăn tim đập theo nhịp sinh học và dòng máu giàu oxy (đỏ) / nghèo oxy (xanh) lưu thông liên tục.',
    parts: [
      { name: 'Tâm thất trái', info: 'Ngăn tim có thành cơ dày nhất, co bóp đẩy máu giàu oxy vào động mạch chủ đi nuôi toàn bộ cơ thể.', cam: { rx: 0.2, ry: 0.4, zoom: 1.2 } },
      { name: 'Tâm nhĩ trái', info: 'Tiếp nhận máu giàu oxy từ phổi trở về qua 4 tĩnh mạch phổi rồi đẩy xuống tâm thất trái.', cam: { rx: 0.35, ry: 1.4, zoom: 1.25 } },
      { name: 'Tâm thất phải', info: 'Co bóp đẩy máu nghèo oxy lên động mạch phổi để trao đổi khí tại phổi.', cam: { rx: 0.25, ry: -0.9, zoom: 1.2 } },
      { name: 'Động mạch chủ (Aorta)', info: 'Động mạch lớn nhất cơ thể, dẫn máu giàu oxy áp suất cao từ tâm thất trái phân nhánh đến mọi cơ quan.', cam: { rx: 0.5, ry: 0.2, zoom: 1.1 } }
    ],
    aiSuggestions: ['Vì sao thành tâm thất trái dày nhất?', 'Tim người có mấy ngăn?', 'Máu đỏ tươi và đỏ thẫm khác nhau thế nào?'],
    aiAnswers: {
      'dày': 'Tâm thất trái phải tạo áp lực lớn nhất để bơm máu đi qua vòng tuần hoàn lớn tới tận đầu và các chi, nên thành cơ dày gấp 3 lần tâm thất phải.',
      'ngăn': 'Tim người gồm 4 ngăn: 2 tâm nhĩ ở trên nhận máu về và 2 tâm thất ở dưới bơm máu đi.',
      'máu': 'Máu giàu oxy (đỏ tươi) đi từ phổi qua nửa tim trái nuôi cơ thể; máu giàu CO₂ (đỏ thẫm) trở về nửa tim phải để lên phổi.',
      'default': 'Mô hình tim 3D đập theo nhịp sinh học. Hãy bật chế độ X-Quang hoặc Tách lớp để xem rõ 4 ngăn tim!'
    },
    quiz: [
      { q: 'Ngăn tim nào có thành cơ dày nhất?', opts: ['Tâm nhĩ phải', 'Tâm thất phải', 'Tâm thất trái'], ans: 2, exp: 'Tâm thất trái bơm máu đi toàn cơ thể nên có thành cơ dày nhất.' },
      { q: 'Máu giàu oxy từ phổi trở về ngăn nào đầu tiên?', opts: ['Tâm nhĩ trái', 'Tâm nhĩ phải', 'Tâm thất phải'], ans: 0, exp: 'Tĩnh mạch phổi dẫn máu giàu oxy đổ trực tiếp vào tâm nhĩ trái.' }
    ]
  },

  digestive: {
    level: 'THCS',
    shortName: 'Hệ Tiêu Hóa',
    title: 'Hệ Tiêu Hóa Người 3D',
    meta: 'Cấp 2 · KHTN 8 · Sinh học cơ thể người',
    desc: 'Theo dõi hành trình thức ăn đi qua thực quản, dạ dày, gan, tụy, ruột non và ruột già với quá trình tiêu hóa cơ học & hóa học.',
    parts: [
      { name: 'Thực quản', info: 'Ống cơ dài ~25 cm đẩy thức ăn từ họng xuống dạ dày nhờ các đợt co bóp nhu động nhịp nhàng.', cam: { rx: 0.15, ry: 0.2, zoom: 1.25 } },
      { name: 'Dạ dày (Stomach)', info: 'Túi cơ hình chữ J tiết axit HCl và enzyme pepsin giúp nghiền nhuyễn thức ăn và phân giải sơ bộ protein.', cam: { rx: 0.25, ry: 0.8, zoom: 1.2 } },
      { name: 'Gan & Túi mật', info: 'Tiết dịch mật giúp nhũ tương hóa chất béo (lipid) thành các giọt nhỏ để enzyme tiêu hóa dễ dàng.', cam: { rx: 0.3, ry: -0.7, zoom: 1.2 } },
      { name: 'Ruột non', info: 'Dài ~6 mét với hàng triệu lông ruột, là nơi diễn ra quá trình tiêu hóa hoàn toàn và hấp thụ phần lớn chất dinh dưỡng.', cam: { rx: 0.35, ry: 0.3, zoom: 1.15 } },
      { name: 'Ruột già', info: 'Hấp thụ lại nước, muối khoáng và tạo khuôn chất thải trước khi đào thải ra ngoài.', cam: { rx: 0.2, ry: -0.4, zoom: 1.05 } }
    ],
    aiSuggestions: ['Chất dinh dưỡng hấp thụ chủ yếu ở đâu?', 'Dịch mật của gan có tác dụng gì?', 'Dạ dày tiết ra axit gì?'],
    aiAnswers: {
      'hấp thụ': 'Phần lớn chất dinh dưỡng (đường đơn, axit amin, axit béo, vitamin) được hấp thụ qua hệ thống lông ruột ở Ruột non.',
      'mật': 'Dịch mật do gan sản xuất không chứa enzyme nhưng có muối mật giúp nhũ tương hóa lipid thành các giọt mỡ siêu nhỏ.',
      'axit': 'Dạ dày tiết axit clohiđric (HCl) giúp diệt khuẩn trong thức ăn và tạo môi trường pH axit (pH ~2) để enzyme pepsin hoạt động.',
      'default': 'Hệ tiêu hóa gồm ống tiêu hóa (miệng → thực quản → dạ dày → ruột non → ruột già) và các tuyến tiêu hóa (gan, tụy).'
    },
    quiz: [
      { q: 'Nơi hấp thụ chất dinh dưỡng chủ yếu của cơ thể là cơ quan nào?', opts: ['Dạ dày', 'Ruột non', 'Thực quản'], ans: 1, exp: 'Ruột non có diện tích bề mặt cực lớn nhờ các nếp gấp và lông ruột để hấp thụ dinh dưỡng.' },
      { q: 'Enzyme pepsin trong dạ dày chủ yếu phân giải nhóm chất nào?', opts: ['Protein', 'Tinh bột', 'Chất xơ'], ans: 0, exp: 'Pepsin trong môi trường axit HCl phân giải protein thành chuỗi ngắn hơn.' }
    ]
  },

  // ================= CẤP 3 (THPT — LỚP 10–12) =================
  atom: {
    level: 'THPT',
    shortName: 'Nguyên tử Bohr',
    title: 'Cấu tạo Nguyên tử & Các lớp Electron',
    meta: 'Cấp 3 · Hóa 10 & Vật lý 12 · Lượng tử',
    desc: 'Mô phỏng hạt nhân gồm Proton (+), Neutron và các lớp vỏ electron K, L, M chuyển động trên các mặt phẳng quỹ đạo 3D.',
    parts: [
      { name: 'Hạt nhân (Proton + Neutron)', info: 'Tập trung gần như toàn bộ khối lượng nguyên tử ở tâm, mang điện tích dương (+Z) quyết định số hiệu nguyên tử.', cam: { rx: 0.3, ry: 0.3, zoom: 1.35 } },
      { name: 'Lớp vỏ K (n = 1)', info: 'Lớp electron trong cùng gần hạt nhân nhất, có mức năng lượng thấp nhất và chứa tối đa 2 electron.', cam: { rx: 0.4, ry: 1.2, zoom: 1.2 } },
      { name: 'Lớp vỏ L (n = 2)', info: 'Lớp thứ hai gồm phân lớp 2s và 2p, chứa tối đa 8 electron (2n² = 8).', cam: { rx: 0.45, ry: 2.3, zoom: 1.1 } },
      { name: 'Electron hóa trị (Lớp M)', info: 'Các electron lớp ngoài cùng quyết định tính chất hóa học và khả năng tạo liên kết của nguyên tố.', cam: { rx: 0.55, ry: 3.6, zoom: 1.0 } }
    ],
    aiSuggestions: ['Số electron tối đa ở lớp n là bao nhiêu?', 'Hạt nhân nguyên tử chứa hạt nào?', 'Electron hóa trị có vai trò gì?'],
    aiAnswers: {
      'tối đa': 'Theo quy tắc 2n², lớp thứ n chứa tối đa 2n² electron: lớp K (n=1) tối đa 2e, lớp L (n=2) tối đa 8e, lớp M (n=3) tối đa 18e.',
      'hạt nhân': 'Hạt nhân nguyên tử cấu tạo từ các hạt Proton mang điện tích dương (+) và Neutron không mang điện.',
      'hóa trị': 'Electron hóa trị ở lớp ngoài cùng tham gia trực tiếp vào việc nhường, nhận hoặc góp chung electron tạo liên kết hóa học.',
      'default': 'Nguyên tử trung hòa về điện vì số Proton trong hạt nhân bằng số Electron chuyển động ở lớp vỏ.'
    },
    quiz: [
      { q: 'Lớp electron thứ 2 (lớp L, n = 2) chứa tối đa bao nhiêu electron?', opts: ['2', '8', '18'], ans: 1, exp: 'Áp dụng công thức 2n² với n = 2 ta có 2 × 2² = 8 electron.' },
      { q: 'Hạt nào trong hạt nhân nguyên tử KHÔNG mang điện tích?', opts: ['Proton', 'Electron', 'Neutron'], ans: 2, exp: 'Neutron không mang điện, còn Proton mang điện dương và Electron mang điện âm.' }
    ]
  },

  molecule: {
    level: 'THPT',
    shortName: 'Phân tử CH₄',
    title: 'Cấu trúc Tứ diện Phân tử Metan (CH₄)',
    meta: 'Cấp 3 · Hóa 10 & 11 · Liên kết hóa học',
    desc: 'Mô hình lai hóa sp³ hình tứ diện đều của phân tử Metan (CH₄) với góc liên kết cộng hóa trị chuẩn 109,5°.',
    parts: [
      { name: 'Nguyên tử Cacbon (lai hóa sp³)', info: 'Nằm ở tâm tứ diện với 4 orbital lai hóa sp³ hướng về 4 đỉnh, tạo 4 liên kết đơn σ bền vững.', cam: { rx: 0.35, ry: 0.5, zoom: 1.3 } },
      { name: 'Nguyên tử Hydro (H)', info: '4 nguyên tử Hydro phân bố đối xứng tại 4 đỉnh tứ diện đều để lực đẩy cặp electron là nhỏ nhất.', cam: { rx: 0.5, ry: 1.9, zoom: 1.15 } },
      { name: 'Liên kết cộng hóa trị σ', info: 'Hình thành do sự xen phủ trục giữa orbital sp³ của C và orbital 1s của H, góc H–C–H bằng 109,5°.', cam: { rx: 0.25, ry: 3.1, zoom: 1.25 } },
      { name: 'Mây Electron hóa trị', info: 'Đám mây xác suất electron bao quanh phân tử; tính đối xứng hoàn toàn làm CH₄ không phân cực.', cam: { rx: 0.6, ry: 4.5, zoom: 1.0 } }
    ],
    aiSuggestions: ['Vì sao góc liên kết là 109,5°?', 'Cacbon trong CH₄ lai hóa kiểu gì?', 'Phân tử CH₄ có phân cực không?'],
    aiAnswers: {
      '109': 'Do 4 cặp electron liên kết đẩy nhau mạnh nhất trong không gian 3D (mô hình VSEPR), chúng sắp xếp thành hình tứ diện đều có góc 109,5°.',
      'lai hóa': 'Nguyên tử Cacbon trong CH₄ ở trạng thái lai hóa sp³ tạo 4 orbital tương đương nhau.',
      'phân cực': 'Do cấu trúc tứ diện đối xứng hoàn toàn nên tổng vectơ mômen lưỡng cực bằng 0 — CH₄ không phân cực.',
      'default': 'Mô hình 3D giúp bạn quan sát trực tiếp hình học tứ diện sp³ của Metan trong không gian 3 chiều.'
    },
    quiz: [
      { q: 'Góc liên kết H–C–H trong phân tử Metan (CH₄) bằng bao nhiêu?', opts: ['90°', '109,5°', '120°'], ans: 1, exp: 'Cấu trúc tứ diện đều (lai hóa sp³) có góc liên kết chuẩn là 109,5°.' },
      { q: 'Nguyên tử Cacbon trong CH₄ ở trạng thái lai hóa nào?', opts: ['sp', 'sp²', 'sp³'], ans: 2, exp: 'Cacbon tạo 4 liên kết đơn nên có trạng thái lai hóa sp³.' }
    ]
  },

  benzene: {
    level: 'THPT',
    shortName: 'Vòng Benzen C₆H₆',
    title: 'Vòng Benzen (C₆H₆) & Hệ liên hợp π',
    meta: 'Cấp 3 · Hóa 11 · Hydrocarbon thơm',
    desc: 'Cấu trúc phẳng hình lục giác đều (lai hóa sp², góc 120°) với 2 đám mây electron π giải tỏa nằm phía trên và dưới mặt phẳng vòng.',
    parts: [
      { name: 'Khung 6 nguyên tử Cacbon (sp²)', info: '6 nguyên tử C nằm trên cùng một mặt phẳng tạo thành lục giác đều với góc liên kết C–C–C bằng 120°.', cam: { rx: 0.55, ry: 0.4, zoom: 1.2 } },
      { name: 'Hệ liên hợp 6 electron π', info: '6 orbital p chưa lai hóa xen phủ bên đều nhau tạo thành vòng mây electron π khép kín rất bền vững.', cam: { rx: 0.35, ry: 1.5, zoom: 1.15 } },
      { name: '6 nguyên tử Hydro (H)', info: 'Nằm cùng mặt phẳng với vòng Cacbon, dễ tham gia phản ứng thế (như brom hóa, nitro hóa) hơn phản ứng cộng.', cam: { rx: 0.7, ry: 2.8, zoom: 1.05 } }
    ],
    aiSuggestions: ['Tại sao Benzen dễ thế khó cộng?', 'Góc liên kết trong Benzen là bao nhiêu?', 'Hệ liên hợp π là gì?'],
    aiAnswers: {
      'thế': 'Nhờ hệ liên hợp 6 electron π khép kín cực kỳ bền vững, Benzen ưu tiên phản ứng thế để giữ nguyên vòng thơm hơn là phản ứng cộng phá vỡ vòng.',
      'góc': 'Mỗi nguyên tử Cacbon trong Benzen lai hóa sp² nên tất cả các góc liên kết đều bằng 120°.',
      'liên hợp': '6 electron p tự do giải tỏa đều trên cả 6 nguyên tử C tạo 2 vòng mây electron π song song phía trên và dưới mặt phẳng vòng.',
      'default': 'Vòng Benzen là hydrocarbon thơm tiêu biểu nhất. Hãy kéo thanh Tách lớp 3D để tách rời 2 vòng mây electron π khỏi khung lục giác!'
    },
    quiz: [
      { q: 'Phản ứng hóa học đặc trưng nhất của vòng Benzen là gì?', opts: ['Phản ứng thế giữ nguyên vòng', 'Phản ứng trùng hợp', 'Phản ứng tách nước'], ans: 0, exp: 'Hệ liên hợp π bền vững khiến Benzen dễ tham gia phản ứng thế hơn phản ứng cộng.' },
      { q: 'Góc liên kết trong phân tử Benzen (C₆H₆) bằng bao nhiêu?', opts: ['109,5°', '120°', '180°'], ans: 1, exp: 'Cacbon lai hóa sp² trong hình lục giác đều có góc liên kết 120°.' }
    ]
  },

  dna: {
    level: 'THPT',
    shortName: 'Chuỗi xoắn kép ADN',
    title: 'Cấu trúc Chuỗi xoắn kép ADN (DNA)',
    meta: 'Cấp 3 · Sinh 10 & 12 · Di truyền phân tử',
    desc: 'Mô hình Watson–Crick gồm 2 mạch polynucleotide xoắn đều ngược chiều, liên kết bằng nguyên tắc bổ sung A–T và G–C. Kéo Tách lớp để mô phỏng nhân đôi ADN!',
    parts: [
      { name: 'Khung Đường – Photphat', info: 'Hai mạch xương sống chạy song song ngược chiều (5′→3′ và 3′→5′) tạo bởi đường deoxyribose và nhóm photphat liên kết cộng hóa trị.', cam: { rx: 0.2, ry: 0.3, zoom: 1.1 } },
      { name: 'Cặp bazơ A – T', info: 'Adenin (A) luôn liên kết bổ sung với Timin (T) bằng 2 liên kết hydro.', cam: { rx: 0.3, ry: 1.4, zoom: 1.25 } },
      { name: 'Cặp bazơ G – C', info: 'Guanin (G) luôn liên kết bổ sung với Xitozin (C) bằng 3 liên kết hydro bền vững hơn cặp A–T.', cam: { rx: 0.25, ry: 2.6, zoom: 1.25 } },
      { name: 'Chu kỳ xoắn (3,4 nm)', info: 'Mỗi chu kỳ xoắn hoàn chỉnh cao 34 Å (3,4 nm), gồm đúng 10 cặp nucleotide và có đường kính 20 Å.', cam: { rx: 0.15, ry: 3.9, zoom: 1.0 } }
    ],
    aiSuggestions: ['Nguyên tắc bổ sung trong ADN là gì?', 'Một chu kỳ xoắn ADN có mấy cặp nu?', 'Cặp G–C có mấy liên kết hydro?'],
    aiAnswers: {
      'bổ sung': 'Theo nguyên tắc bổ sung giữa 2 mạch ADN: Adenin (A) liên kết với Timin (T) bằng 2 liên kết hydro, Guanin (G) liên kết với Xitozin (C) bằng 3 liên kết hydro.',
      'chu kỳ': 'Mỗi chu kỳ xoắn ADN gồm 10 cặp nucleotide (20 nucleotide) và có chiều dài 34 Å (3,4 nm).',
      'hydro': 'Cặp G–C có 3 liên kết hydro, còn cặp A–T có 2 liên kết hydro. Vì vậy vùng ADN giàu G–C bền nhiệt hơn.',
      'default': 'Kéo thanh Tách lớp 3D để xem 2 mạch ADN tách nhau giống như khi enzyme Helicase tháo xoắn nhân đôi ADN!'
    },
    quiz: [
      { q: 'Giữa Guanin (G) và Xitozin (C) có bao nhiêu liên kết hydro?', opts: ['1 liên kết', '2 liên kết', '3 liên kết'], ans: 2, exp: 'Cặp G–C liên kết bằng 3 liên kết hydro, còn cặp A–T là 2 liên kết.' },
      { q: 'Mỗi chu kỳ xoắn của phân tử ADN gồm bao nhiêu cặp nucleotide?', opts: ['5 cặp', '10 cặp', '20 cặp'], ans: 1, exp: 'Mỗi chu kỳ xoắn cao 34 Å gồm đúng 10 cặp nucleotide.' }
    ]
  },

  neuron: {
    level: 'THPT',
    shortName: 'Tế bào Thần kinh',
    title: 'Tế bào Thần kinh (Neuron) & Xung điện',
    meta: 'Cấp 3 · Sinh 11 · Cảm ứng ở động vật',
    desc: 'Quan sát thân nơron, sợi nhánh, sợi trục có bao myelin và xung thần kinh lan truyền nhảy cóc qua các eo Ranvier.',
    parts: [
      { name: 'Thân nơron (Soma)', info: 'Chứa nhân và các bào quan, tiếp nhận và tổng hợp thông tin từ hàng trăm sợi nhánh.', cam: { rx: 0.25, ry: 0.3, zoom: 1.25 } },
      { name: 'Sợi nhánh (Dendrites)', info: 'Cấu trúc phân nhánh như cành cây giúp tiếp nhận tín hiệu thần kinh từ tế bào khác truyền về thân.', cam: { rx: 0.35, ry: 1.1, zoom: 1.2 } },
      { name: 'Bao Myelin & Eo Ranvier', info: 'Lớp cách điện bao quanh sợi trục giúp xung thần kinh dẫn truyền nhảy cóc với tốc độ rất cao (~100 m/s).', cam: { rx: 0.2, ry: 2.2, zoom: 1.15 } },
      { name: 'Chùy Xináp (Synapse)', info: 'Đầu tận cùng của sợi trục giải phóng chất trung gian hóa học để truyền tín hiệu sang tế bào tiếp theo.', cam: { rx: 0.3, ry: -0.6, zoom: 1.2 } }
    ],
    aiSuggestions: ['Bao myelin có tác dụng gì?', 'Xung thần kinh truyền theo chiều nào?', 'Xináp hoạt động ra sao?'],
    aiAnswers: {
      'myelin': 'Bao myelin có bản chất lipid cách điện giúp xung thần kinh lan truyền theo lối "nhảy cóc" từ eo Ranvier này sang eo Ranvier khác, tăng tốc độ và tiết kiệm năng lượng.',
      'chiều': 'Xung thần kinh chỉ truyền theo một chiều duy nhất: từ sợi nhánh → thân nơron → sợi trục → chùy xináp.',
      'xináp': 'Tại xináp hóa học, xung điện kích thích giải phóng chất trung gian hóa học (như Acetylcholine) qua khe xináp để kích thích tế bào kế tiếp.',
      'default': 'Bạn đang thấy đốm sáng xung thần kinh truyền dọc theo sợi trục có bao myelin qua các eo Ranvier!'
    },
    quiz: [
      { q: 'Nhờ có bao myelin, xung thần kinh trên sợi trục lan truyền theo kiểu nào?', opts: ['Liên tục chậm', 'Nhảy cóc qua các eo Ranvier', 'Truyền ngược hai chiều'], ans: 1, exp: 'Dẫn truyền nhảy cóc qua eo Ranvier giúp tăng tốc độ gấp nhiều lần.' },
      { q: 'Bộ phận nào tiếp nhận tín hiệu đưa về thân nơron?', opts: ['Sợi nhánh', 'Chùy xináp', 'Bao myelin'], ans: 0, exp: 'Sợi nhánh nhận tín hiệu đầu vào và truyền về thân nơron.' }
    ]
  },

  magnetic: {
    level: 'THPT',
    shortName: 'Từ trường Solenoid',
    title: 'Từ trường Ống dây có dòng điện (Solenoid)',
    meta: 'Cấp 3 · Vật lý 11 & 12 · Điện từ học',
    desc: 'Mô phỏng ống dây đồng dẫn dòng điện sinh ra từ trường đều bên trong lòng ống và các đường sức từ khép kín đi ra cực Bắc (N) vào cực Nam (S).',
    parts: [
      { name: 'Cuộn dây dẫn dòng điện (I)', info: 'Ống dây hình trụ quấn nhiều vòng dây dẫn; cường độ từ trường bên trong tỉ lệ thuận với mật độ vòng dây n và dòng điện I (B = 4π·10⁻⁷·n·I).', cam: { rx: 0.35, ry: 0.5, zoom: 1.15 } },
      { name: 'Từ trường đều trong lòng ống', info: 'Các đường sức từ bên trong lòng ống dây là những đường thẳng song song, cách đều nhau.', cam: { rx: 0.15, ry: 1.4, zoom: 1.25 } },
      { name: 'Đường sức từ khép kín (N → S)', info: 'Bên ngoài ống dây, đường sức từ đi ra từ cực Bắc (N) và đi vào cực Nam (S), tuân theo quy tắc nắm tay phải.', cam: { rx: 0.5, ry: 2.5, zoom: 1.0 } }
    ],
    aiSuggestions: ['Công thức cảm ứng từ trong ống dây?', 'Quy tắc nắm tay phải dùng thế nào?', 'Làm sao tăng sức mạnh nam châm điện?'],
    aiAnswers: {
      'công thức': 'Cảm ứng từ trong lòng ống dây dài: B = 4π × 10⁻⁷ × (N / l) × I (Tesla), trong đó N là số vòng dây, l là chiều dài ống dây (m), I là cường độ dòng điện (A).',
      'nắm tay': 'Nắm bàn tay phải sao cho bốn ngón tay hướng theo chiều dòng điện chạy qua các vòng dây, khi đó ngón cái choãi ra chỉ chiều đường sức từ trong lòng ống (hướng về cực Bắc N).',
      'tăng': 'Để tăng cảm ứng từ của nam châm điện, ta tăng cường độ dòng điện I, tăng số vòng dây trên một đơn vị chiều dài hoặc đặt thêm lõi sắt non vào trong ống dây.',
      'default': 'Các hạt sáng chuyển động dọc theo đường sức từ khép kín đi ra từ cực Bắc (N) và đi vào cực Nam (S) của ống dây Solenoid.'
    },
    quiz: [
      { q: 'Từ trường bên trong lòng một ống dây hình trụ dài mang dòng điện là từ trường gì?', opts: ['Từ trường đều', 'Từ trường bằng 0', 'Từ trường biến thiên hỗn loạn'], ans: 0, exp: 'Trong lòng ống dây dài, các đường sức từ song song và cách đều nhau (từ trường đều).' },
      { q: 'Muốn xác định chiều đường sức từ trong lòng ống dây ta dùng quy tắc nào?', opts: ['Quy tắc bàn tay trái', 'Quy tắc nắm tay phải', 'Định luật Hooke'], ans: 1, exp: 'Quy tắc nắm tay phải xác định chiều đường sức từ do dòng điện trong ống dây sinh ra.' }
    ]
  }
};
