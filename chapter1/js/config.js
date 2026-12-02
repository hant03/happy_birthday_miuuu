/* ============================================================
   THIỆP KỶ NIỆM CỦA MIUU – chỉ cần sửa file này
   - Ảnh lấy trực tiếp từ Google Drive (thư mục đã chia sẻ công khai).
     Thêm ảnh: tải ảnh lên thư mục Drive, lấy ID trong link
     https://drive.google.com/file/d/<ID>/view rồi thêm 1 dòng vào album:
     { id: "<ID>", caption: "Chú thích", tags: "be", ratio: 0.75 }
     tags: "be" (Bé Miuu) · "nha" (Cả nhà) · "sinhnhat" (Sinh nhật) · "dichoi" (Đi chơi)
     ratio = chiều rộng / chiều cao (ảnh dọc 3:4 là 0.75)
   - Nhạc nền: xem mục music ở cuối file.
   ============================================================ */
window.MIUU = {
  nickname: "Miuu",
  fullName: "Nguyễn Thị Ánh Dương",
  age: 2,
  birthDate: "25/01/2025",
  birthDateShort: "25.01.2025",
  dad: "Nguyễn Trung Hiếu",
  mom: "Nguyễn Thúy Hiền",

  heroNote: "Cảm ơn con đã đến với thế giới này!",
  tagline: "Miuu – cô công chúa nhỏ đáng yêu của gia đình ta!",
  description:
    "Miuu là một cô bé thông minh, lanh lợi, ngoan ngoãn và khéo léo với mọi người. Con luôn biết cách mang lại niềm vui, nụ cười và sự ấm áp cho cả gia đình.",
  hobby: "Đọc sách",
  favoriteWord: "Mẹ Hiền ơi",

  loveTitle: "Lớn lên trong tình yêu thương",
  loveText:
    "Miuu luôn được yêu thương, che chở và đồng hành bởi bố, mẹ và tất cả mọi người. Đó là động lực để con luôn mạnh khỏe, vui vẻ và hạnh phúc mỗi ngày!",

  photos: {
    hero: "https://lh3.googleusercontent.com/d/1RF0XOdJmgtUsWVVBNqYvca22bg9C_07F=w1000",
    about: "https://lh3.googleusercontent.com/d/1SUSTgf9OARl4d2kwkgluUOq-NgLYKXv0=w800",
    hobby: "https://lh3.googleusercontent.com/d/1LzZFTSkaO2bluV4dSA3PGtUJYmYXA9WN=w700",
    love: "https://lh3.googleusercontent.com/d/1KUsQJZHMDYBfQweiMDctZy1N_caNJbfo=w900"
  },

  albumFilters: [
    { id: "all", label: "Tất cả" },
    { id: "sinhnhat", label: "Sinh nhật" },
    { id: "be", label: "Bé Miuu" },
    { id: "nha", label: "Cả nhà" },
    { id: "dichoi", label: "Đi chơi" }
  ],
  // Ảnh đầu tiên là ảnh bìa album (ảnh thôi nôi)
  album: [
    { id: "1RF0XOdJmgtUsWVVBNqYvca22bg9C_07F", caption: "Ngày thôi nôi của Miuu", tags: "sinhnhat", ratio: 0.750 },
    { id: "15bW-h9aVokNQgULWAPrmIqG9X-UAfnrN", caption: "Bốc đồ thôi nôi", tags: "sinhnhat", ratio: 0.750 },
    { id: "1D3Jt_0t5Q4XIFq-CL9J022EaFrcBrGkI", caption: "Chuẩn bị thôi nôi", tags: "sinhnhat", ratio: 0.750 },
    { id: "1eB-W9GOL8-7_pH6x6rp-6AtinfN5jQHm", caption: "Tiệc thôi nôi ở nhà", tags: "sinhnhat", ratio: 0.750 },
    { id: "1mhXoelDBIIU8kHsw38ZUN9V-vOw8Rbja", caption: "Happy Birthday", tags: "sinhnhat", ratio: 0.750 },
    { id: "11dY2GNAiHV2CCqG43bCBryJewqceJD_i", caption: "Tiệc sinh nhật", tags: "sinhnhat", ratio: 0.461 },
    { id: "158_wlYN1xNVCxIIKVlOY7o4i74tPvwFF", caption: "Bánh kem và váy ren", tags: "sinhnhat", ratio: 0.748 },
    { id: "1bYhgXh7PDD7ChcC0d5MdcuAs8spseuu8", caption: "Bánh kem sinh nhật", tags: "sinhnhat nha", ratio: 0.750 },
    { id: "1zQ87a_FSBIBjDjth2MnoK9PnulEKI1R8", caption: "Thổi nến cùng mọi người", tags: "sinhnhat nha", ratio: 0.750 },
    { id: "14vkrQD2G4W5a6RpeMgBIE_egB0b_DFqt", caption: "Ôm bánh kem", tags: "sinhnhat nha", ratio: 0.750 },
    { id: "1xwzEXt96KPDgwJHTWpLa0uEP62q35_9n", caption: "Bên bánh kem", tags: "sinhnhat nha", ratio: 0.750 },
    { id: "1LvmHTPBMu5EmrPqbS5-xgfbIC7xUbr4O", caption: "Mũ sinh nhật xinh xinh", tags: "sinhnhat", ratio: 0.750 },
    { id: "1n7juPg0t5qcCog_VgG6FQedQRRUy2Spa", caption: "Cô bé sinh nhật", tags: "sinhnhat", ratio: 0.750 },
    { id: "15NkQ_x4DJGbqG4dEkQWnF2A7ySSj0v9R", caption: "Những ngày bé xíu", tags: "be", ratio: 0.750 },
    { id: "15jaKymKzlSKryH5HtcQJTykUbxWpN75z", caption: "Ngắm nghía thế giới", tags: "be", ratio: 0.750 },
    { id: "1UwzmdKSbo3Yfs3f4a6SWcJ_mmE4ScouT", caption: "Ngủ ngon nhé", tags: "be", ratio: 1.333 },
    { id: "1ULzTedI6FnVx2xhZRiR8TKRP8Rme0utj", caption: "Mũ hồng đáng yêu", tags: "be", ratio: 0.750 },
    { id: "1D91lL-xNtE8kSsaug3hHvlIjtl_9k9k7", caption: "Mếu máo một chút", tags: "be", ratio: 0.563 },
    { id: "1d2yqJ-48qB-sazr1cLiCyr04oA85TPns", caption: "Bò khắp nhà", tags: "be", ratio: 0.750 },
    { id: "1OAhZEamaV2RxNf7WFWyMASB0ZJgUN2bp", caption: "Cưỡi ngựa gỗ", tags: "be", ratio: 0.750 },
    { id: "1thDJ0GOLz5nugwxObLAv93W3261uXa9g", caption: "Cười híp mắt", tags: "be", ratio: 0.750 },
    { id: "1BDXE8S4ymwNYa0RHZhKQhXYjdUEUvufd", caption: "Công chúa váy ren", tags: "be", ratio: 0.750 },
    { id: "1-cfnq95x81KFz_d50y56EHveNdYOlR0d", caption: "Uống nước ngoan", tags: "be", ratio: 0.750 },
    { id: "1j9p6Xa1QAfGHr9BkyXD7EOjLJvLG4aDu", caption: "Uống nước bằng cốc", tags: "be", ratio: 0.750 },
    { id: "1DwcpF6F3gq3rGxOiKOkAOxCTFxr8uP81", caption: "Bé mũ xanh", tags: "be", ratio: 0.750 },
    { id: "18lKnpvZp5w1w77qkbhA3k8uk2EklQ_R7", caption: "Khám phá đồ ăn", tags: "be", ratio: 0.461 },
    { id: "1nAI6C8bUiqH809-M6tdqxZPgPTPxFQGY", caption: "Ngồi chơi ngoan", tags: "be", ratio: 0.750 },
    { id: "1pjw3Q1hdwro0h-h3LNoNvUWmmMu1iiOB", caption: "Tò mò khám phá", tags: "be", ratio: 0.750 },
    { id: "1DK4yxWPtP7uPnzlrTTN64oKXy15-VIvd", caption: "Chơi trên thảm", tags: "be", ratio: 0.750 },
    { id: "1PU_Z1JykHjO_n0oXu_WJw6vo35tQtkSI", caption: "Giờ chơi đồ chơi", tags: "be", ratio: 0.750 },
    { id: "1SUSTgf9OARl4d2kwkgluUOq-NgLYKXv0", caption: "Tập tô vẽ", tags: "be", ratio: 0.750 },
    { id: "1LzZFTSkaO2bluV4dSA3PGtUJYmYXA9WN", caption: "Mọt sách nhí", tags: "be", ratio: 0.564 },
    { id: "1KUsQJZHMDYBfQweiMDctZy1N_caNJbfo", caption: "Bố mẹ và Miuu", tags: "nha", ratio: 0.748 },
    { id: "146vwZ-FpTpuUZliSq0hclGUWkeSAyUfN", caption: "Đi biển cùng bố mẹ", tags: "nha dichoi", ratio: 0.750 },
    { id: "1Wr7axvgW6VLHtdPU_kb-THNb8d_J38_A", caption: "Nắm tay bố mẹ", tags: "nha dichoi", ratio: 0.750 },
    { id: "1tziuX5MvuOcORuXMDlC-3foDKB5OUSLR", caption: "Tự đi một mình", tags: "nha dichoi", ratio: 0.750 },
    { id: "18CekqfgDi8m6SHCoaVG3ALi1UNMpO7Zp", caption: "Cả nhà đi chơi", tags: "nha dichoi", ratio: 0.750 },
    { id: "1d8zrdYT4eGbDDTgyEwR_8Xvs7To8ztHy", caption: "Dạo chơi buổi sáng", tags: "nha dichoi", ratio: 0.750 },
    { id: "1C-6zdAvnlYBEw3v-1Tj2cF3_vw0D1HI0", caption: "Cười thật tươi", tags: "nha", ratio: 0.750 },
    { id: "1ehVoOHZUCngDzjvgG4nHTjWrh3lP8QMH", caption: "Được bế bồng", tags: "nha", ratio: 0.750 },
    { id: "1vlgzAOnnHR4FFOwdvrKI96XO89bk579-", caption: "Được ôm ấp", tags: "nha", ratio: 0.563 },
    { id: "1WqR3gUbUQN0wnspxeQVpVavr_A4sGQi0", caption: "Cùng mẹ đi chơi", tags: "nha dichoi", ratio: 0.750 },
    { id: "1bgmsr_NsZ-ANWan3bKnL4_P0qEeidYU_", caption: "Đi chơi cùng mẹ", tags: "nha dichoi", ratio: 0.750 },
    { id: "14nMKgEhWzKN55macnP3gayvQyQlVpvYd", caption: "Dạo phố bằng xe máy", tags: "dichoi", ratio: 0.750 },
    { id: "1UueDXk61Ms6JuVqM6twUaOqZDBg3eOSm", caption: "Dạo phố buổi tối", tags: "dichoi", ratio: 0.750 },
    { id: "1MWrs9AQyeHg7pcWbiZpN3ySzVc_klawz", caption: "Dạo đêm cùng mẹ", tags: "nha dichoi", ratio: 0.461 },
    { id: "1T3Ow4G9nlsFvGlHUC6jY9TByM7gOb9Iv", caption: "Đứng vững rồi nè", tags: "dichoi", ratio: 0.750 },
    { id: "1TPNgngMDU5dfq84Tz-Z7QnR9eQQ0CnOl", caption: "Xe đạp hồng", tags: "dichoi", ratio: 0.750 },
    { id: "1xKmZ9N30VnYWntDpX7LGhe2XEGSF2_AV", caption: "Nghỉ chân", tags: "dichoi", ratio: 0.750 },
    { id: "1E9JLLb6BP4R_QDcfpaodm42BnyjsIkLm", caption: "Được bế đi ăn cưới", tags: "nha dichoi", ratio: 0.750 },
    { id: "1y1YqoDE8x5pKUoGgDvZzLGjChZ7HCM0q", caption: "Nắm tay đi ăn cưới", tags: "nha dichoi", ratio: 0.750 },
    { id: "1IfPG0gXA0i0xYUh7UYOCivYiUOrAmPjK", caption: "Diện váy trắng", tags: "nha", ratio: 0.750 },
    { id: "1WsdwaQHQK-ayh8lkLoPA2w45-Yy33VwT", caption: "Cô bé nơ xinh", tags: "nha", ratio: 0.750 },
    { id: "1FgnJKH9rEP6W8Z7cMkAV3CHFm-GLohOV", caption: "Áo dài xanh và Miuu", tags: "nha", ratio: 0.750 },
    { id: "1MHi8hLs54zo-NicbZvyO3ICad1c3M39x", caption: "Váy trắng đi ăn cưới", tags: "dichoi", ratio: 0.750 },
    { id: "1ho9h-kMumjfO-IzF9OyJT1fRzm5fPMxr", caption: "Đi ăn cưới", tags: "dichoi", ratio: 0.750 },
    { id: "1APCHvU7QxueaKzAMnGfl_CvWt9ifObcr", caption: "Cô dâu nhí", tags: "nha", ratio: 0.748 },
    { id: "1Vo2_bvuvLxFS0f9Z4LAjrxTj9eO_Ojds", caption: "Chụp ảnh kỷ niệm", tags: "nha", ratio: 0.748 },
    { id: "1wRezKA1X51QS07SCXEc-QFVAT2b3MVvJ", caption: "Cả nhà mình", tags: "nha", ratio: 0.750 },
    { id: "1vhyaquES0IHF6yLX9biKnYImg-UTUrcy", caption: "Váy trắng nơ xinh", tags: "nha", ratio: 0.667 }
  ],

  thanks: {
    title: "Cảm ơn con – Miuu yêu dấu!",
    wish: "Chúc con luôn mạnh khỏe, hạnh phúc, ngoan ngoãn và lớn lên rực rỡ nhé!",
    sign: "Bố Mẹ yêu con thật nhiều!"
  },

  // Nhạc nền "Câu Chuyện Của Mẹ" – Bảo Thy.
  // - drive: ID file mp3 trên Google Drive (đã chia sẻ "Bất kỳ ai có liên kết").
  //   Có ID này thì nhạc phát ngầm khi mở thiệp, KHÔNG hiện khung video.
  //   ID nằm trong link https://drive.google.com/file/d/<ID>/view
  // - youtube: MV chính thức (kênh Bảo Thy Official), chỉ dùng khi chưa có mp3;
  //   khung MV chỉ hiện khi khách chạm vào mèo.
  music: { drive: "", youtube: "KXfx666O-ME", start: 0, title: "Câu Chuyện Của Mẹ – Bảo Thy" }
};
