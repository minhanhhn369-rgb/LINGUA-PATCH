/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  ChevronRight, 
  Mic, 
  Headphones, 
  Cpu, 
  RotateCcw, 
  Users, 
  Settings, 
  FileText, 
  X, 
  Plus, 
  Minus,
  Check,
  Globe,
  Phone,
  Mail,
  MapPin,
  Clock,
  Star,
  Quote,
  ShieldCheck,
  Eye,
  Lock,
  HelpCircle,
  ChevronDown
} from 'lucide-react';

// --- Types & Data ---

interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  type: 'patch' | 'accessory';
  generation?: string;
  image: string;
}

const PRODUCTS: Product[] = [
  {
    id: 'patch-gen1',
    name: 'Lingua Patch Gen 1',
    price: 149,
    description: 'Phiên bản tiêu chuẩn đồng hành cùng bạn. Dịch tức thì, thiết kế tối giản, thời lượng pin 6h, độ trễ ~1.5s.',
    type: 'patch',
    generation: 'Gen 1',
    image: '/src/assets/images/lingua_patch_device_1782902703646.jpg'
  },
  {
    id: 'patch-gen2',
    name: 'Lingua Patch Gen 2',
    price: 249,
    description: 'Phiên bản tối ưu với công nghệ lọc tiếng ồn chủ động ANC, dịch thuật ngữ chuyên ngành chuẩn, độ trễ ~0.8s, thời lượng pin 12h.',
    type: 'patch',
    generation: 'Gen 2',
    image: '/src/assets/images/lingua_patch_device_1782902703646.jpg'
  },
  {
    id: 'patch-gen3',
    name: 'Lingua Patch Gen 3',
    price: 399,
    description: 'Đỉnh cao công nghệ phiên bản cao cấp. Nhận diện giọng nói cực nhạy, độ trễ chưa tới 0.3s, lọc ồn thông minh, pin lên đến 24h kèm dock sạc.',
    type: 'patch',
    generation: 'Gen 3',
    image: '/src/assets/images/lingua_patch_device_1782902703646.jpg'
  },
  {
    id: 'acc-charging',
    name: 'Vòng Đeo Cổ & Đeo Tay Cao Cấp (2-in-1)',
    price: 35,
    description: 'Bộ phụ kiện silicon cao cấp tích hợp nam châm cực kỳ thời trang. Tự do thay đổi kiểu dáng đeo tay hoặc đeo cổ linh hoạt.',
    type: 'accessory',
    image: '/src/assets/images/lingua_accessories_1782902668697.jpg'
  },
  {
    id: 'acc-gels',
    name: 'Gel Dán Thay Thế Cao Cấp (9-Pack)',
    price: 15,
    description: 'Bộ 9 miếng gel hydrogel y tế cao cấp bám dính chắc chắn, an toàn tuyệt đối cho da và không gây kích ứng.',
    type: 'accessory',
    image: '/src/assets/images/lingua_gel_pads_1782902687725.jpg'
  }
];

interface CartItem extends Product {
  quantity: number;
}

// --- Components ---

function Navbar({ cartCount, onCartClick }: { cartCount: number; onCartClick: () => void }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Globe className="w-8 h-8 text-brand-accent" />
          <span className="text-2xl font-bold tracking-tighter uppercase">Lingua Patch™</span>
        </div>
        
        <div className="hidden md:flex items-center gap-10 font-medium text-sm tracking-wide uppercase">
          <a href="#features" className="hover:text-brand-accent transition-colors">Tính năng</a>
          <a href="#how-it-works" className="hover:text-brand-accent transition-colors">Cách hoạt động</a>
          <a href="#about" className="hover:text-brand-accent transition-colors">Về chúng tôi</a>
          <a href="#reviews" className="hover:text-brand-accent transition-colors">Đánh giá</a>
          <a href="#shop" className="hover:text-brand-accent transition-colors">Sản phẩm</a>
          <a href="#policies" className="hover:text-brand-accent transition-colors">Chính sách</a>
          <a href="#faq" className="hover:text-brand-accent transition-colors">Hỏi đáp</a>
          <a href="#contact" className="hover:text-brand-accent transition-colors">Liên hệ</a>
        </div>

        <button 
          onClick={onCartClick}
          className="relative p-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ShoppingBag className="w-6 h-6" />
          {cartCount > 0 && (
            <span className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-50 via-white to-white -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Real-time Translation Technology
          </span>
          <h1 className="text-6xl md:text-8xl font-bold tracking-tighter leading-tight mb-6">
            Một giọng nói.<br />
            <span className="text-gray-400">Mọi ngôn ngữ.</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-lg mb-10 leading-relaxed font-light">
            Lingua Patch™ xóa bỏ rào cản ngôn ngữ vĩnh viễn. Miếng dán siêu mỏng tích hợp AI dịch thuật đa ngôn ngữ tức thì ngay trên cơ thể bạn.
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#shop" className="bg-brand-primary text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform flex items-center gap-2">
              Mua hàng ngay <ChevronRight className="w-5 h-5" />
            </a>
            <button className="border border-gray-200 px-8 py-4 rounded-full font-bold hover:bg-gray-50 transition-colors">
              Xem Video Demo
            </button>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="w-full aspect-square bg-gray-50 rounded-[4rem] overflow-hidden shadow-2xl relative">
            <img 
              src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop" 
              alt="Người đeo Lingua Patch" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            {/* Overlay simulation of the patch */}
            <div className="absolute top-1/4 right-1/4 bg-white/90 backdrop-blur p-2 rounded-xl border border-white/50 shadow-lg text-[10px] font-bold uppercase">
              Connected: VN ↔ EN
            </div>
            <div className="absolute bottom-10 left-10 bg-black/80 backdrop-blur-md p-6 rounded-3xl text-white max-w-sm">
              <div className="flex gap-4 items-center">
                <div className="w-10 h-10 bg-brand-accent rounded-full flex items-center justify-center animate-pulse">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-brand-accent font-bold">LIVE TRANSLATION</p>
                  <p className="text-sm italic">"Chào mừng bạn đến với tương lai..."</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SectionHeading({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div className="text-center mb-20">
      <h2 className="text-4xl font-bold tracking-tight mb-4 uppercase">{title}</h2>
      <p className="text-gray-500 max-w-2xl mx-auto">{subtitle}</p>
    </div>
  );
}

function Features() {
  const features = [
    { icon: RotateCcw, title: "Dịch 2 Chiều", desc: "Giao tiếp mượt mà không độ trễ giữa 100+ ngôn ngữ." },
    { icon: Users, title: "Đa Hội Thoại", desc: "Tự động nhận diện và phân biệt nhiều người nói cùng lúc." },
    { icon: Settings, title: "3 Chế Độ", desc: "Tùy chỉnh: Casual talk | Business meeting | Travel mode." },
    { icon: FileText, title: "Lưu Transcript", desc: "Tự động ghi lại và chuyển văn bản cuộc hội thoại vào app." },
  ];

  return (
    <section id="features" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="Tính Năng Cốt Lõi" 
          subtitle="Công nghệ tối tân thu gọn trong kích thước của một miếng dán nhỏ bé." 
        />
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {features.map((f, i) => (
            <div key={i} className="bg-white p-10 rounded-3xl tech-shadow hover:-translate-y-2 transition-transform">
              <div className="w-12 h-12 bg-purple-50 text-brand-accent rounded-2xl flex items-center justify-center mb-8">
                <f.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-4 uppercase">{f.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          title="How It Works" 
          subtitle="Quy trình xử lý AI thời gian thực đẳng cấp thế giới." 
        />
        <div className="grid md:grid-cols-3 gap-0 border border-gray-100 rounded-[3rem] overflow-hidden">
          <div className="p-16 border-r border-gray-100 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-8 text-3xl font-bold">1</div>
            <h3 className="text-xl font-bold mb-4">LISTEN</h3>
            <p className="text-gray-500">Lingua Patch lắng nghe ngôn ngữ của người đối diện thông qua mic định hướng siêu nhạy.</p>
          </div>
          <div className="p-16 border-r border-gray-100 flex flex-col items-center text-center bg-gray-50">
            <div className="w-20 h-20 bg-brand-accent text-white rounded-full flex items-center justify-center mb-8">
              <Cpu className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-bold mb-4">PROCESS</h3>
            <p className="text-gray-500">AI Engine xử lý ngữ nghĩa, bối cảnh và cảm xúc để dịch sang ngôn ngữ mẹ đẻ của bạn.</p>
          </div>
          <div className="p-16 flex flex-col items-center text-center">
            <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mb-8 text-3xl font-bold">2</div>
            <h3 className="text-xl font-bold mb-4">SPEAK</h3>
            <p className="text-gray-500">Sóng âm được truyền trực tiếp qua xương (bone conduction) hoặc tai nghe bluetooth đồng bộ.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutUs() {
  return (
    <section id="about" className="py-32 bg-white border-y border-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32">
            <span className="inline-block px-4 py-1.5 bg-purple-50 text-brand-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
              About Us
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase mb-6 leading-tight">
              Lingua Patch™
            </h2>
            <p className="text-lg font-medium text-gray-800 mb-8 leading-relaxed">
              Giải pháp công nghệ đeo AI wearable tech đột phá, xóa bỏ hoàn toàn rào cản ngôn ngữ, định hình phong cách sống toàn cầu cho thế hệ trí thức và chuyên gia trẻ năng động.
            </p>
            <div className="border-t border-gray-100 pt-8 mt-8">
              <p className="text-xl font-bold tracking-tight text-brand-primary uppercase mb-2">
                SPEAK FREELY. CONNECT TRULY.
              </p>
              <p className="text-gray-500 font-light italic">
                Đừng để vài giây ngập ngừng giới hạn trải nghiệm của bạn.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7 space-y-8 text-gray-600 font-light leading-relaxed text-base md:text-lg">
            <p>
              Chúng ta đang sống trong một giai đoạn mà ranh giới giữa các quốc gia ngày càng bị xóa mờ bởi công nghệ, Internet và nền kinh tế số. Đối với thế hệ trẻ hiện đại, việc tiếp cận môi trường quốc tế, theo đuổi các công việc remote toàn cầu hay xây dựng hình ảnh cá nhân theo hướng <strong className="font-semibold text-gray-950">"công dân toàn cầu"</strong> không còn là mụcé tiêu xa vời mà đã trở thành một kỳ vọng phổ biến trong sự nghiệp và phong cách sống. Tuy nhiên, chính bối cảnh này lại tạo ra một nghịch lý: Con người ngày càng kết nối toàn cầu hơn, nhưng lại chưa đủ tự tin để thực sự giao tiếp toàn cầu.
            </p>
            <p>
              Nhận thấy khoảng cách lớn giữa nhu cầu hội nhập ngày càng tăng và rào cản phản xạ tức thời của người dùng, ý tưởng về <strong className="font-semibold text-gray-950">Lingua Patch™</strong> đã được hình thành. Chúng tôi tin rằng, rào cản ngôn ngữ không nên là lý do khiến bạn bỏ lỡ bất kỳ cơ hội việc làm, kết nối hay trải nghiệm văn hóa trong cuộc sống.
            </p>
            <p>
              Lingua Patch™ đồng hành cùng các bạn sinh viên cởi mở bước ra những cơ hội quốc tế đầu đời; tiếp sức cho những người đi du lịch tự túc có thể đi sâu hơn, thấu hiểu và trải nghiệm trọn vẹn văn hóa bản địa thay vì chỉ quan sát trên bề mặt; và đứng phía sau nâng tầm vị thế cho những chuyên gia, nhân viên văn phòng tự tin đàm phán, khẳng định năng lực chuyên môn trong môi trường toàn cầu mà không bị giới hạn bởi môi trường giao tiếp hiện tại.
            </p>
            <p className="text-gray-900 font-medium text-lg border-l-4 border-brand-accent pl-6 py-2 bg-purple-50/50 rounded-r-2xl">
              Sở hữu Lingua Patch™, bạn đang sở hữu một giải pháp công nghệ đáng tin cậy giúp bạn bước vào mọi không gian quốc tế với một tâm thế nhẹ nhàng, làm chủ tình huống và tự tin là chính mình.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  const reviews = [
    {
      content: "Đợt đi Nhật vừa rồi nhờ có Lingua Patch mà mình tự tin hẳn. Thiết bị dịch siêu nhanh, đeo như một cái tai nghe nhỏ gọn, không cần cúi xuống nhìn điện thoại. Pin dùng cả ngày thoải mái.",
      author: "Anh Trung Kiên",
      info: "26 tuổi, Nhân viên văn phòng",
      rating: 5,
      className: "md:col-span-6"
    },
    {
      content: "Mình dùng trong các buổi họp với đối tác nước ngoài. Khả năng dịch thuật ngữ chuyên ngành khá chuẩn, độ trễ chưa tới 0.5 giây. Đáng đồng tiền bát gạo.",
      author: "Chị Lê Thy",
      info: "32 tuổi, Giám đốc Kinh doanh",
      rating: 5,
      className: "md:col-span-6"
    },
    {
      content: "Lúc đầu mình khá e ngại về việc thiết bị thu âm có làm rò rỉ thông tin cuộc họp hay không. Nhưng sau khi tìm hiểu về cam kết mã hóa dữ liệu của Lingua Patch thì hoàn toàn yên tâm. Thiết bị nhận diện giọng nói cực nhạy, dịch thuật ngữ kinh tế, hợp đồng rất mượt. Giờ tháp tùng sếp ký kết với đối tác nước ngoài không còn áp lực như trước nữa.",
      author: "Anh Minh Quân",
      info: "30 tuổi, Nhân viên Phòng Kinh Doanh",
      rating: 5,
      className: "md:col-span-12 lg:col-span-7"
    },
    {
      content: "Mình mua cái này tặng bố mẹ sang Mỹ thăm gia đình người thân. Ban đầu sợ ông bà không biết dùng đồ công nghệ, nhưng may quá thiết bị này thiết kế rất tối giản, kết nối một lần là xong. Bố mẹ mình qua bển tự đi siêu thị, bắt taxi vèo vèo không cần con cháu đi cùng nữa. Đáng đầu tư lắm ạ!",
      author: "Chị Mỹ Khanh",
      info: "29 tuổi, Kinh doanh tự do",
      rating: 5,
      className: "md:col-span-6 lg:col-span-5"
    },
    {
      content: "Mình vừa có chuyến du lịch tự túc 10 ngày qua mấy vùng quê ở Ý và Pháp. Ở những chỗ này người dân hầu như không nói tiếng Anh. May mà có Lingua Patch cứu! Thiết bị đeo rất nhẹ, không bị đau tai, pin trâu dùng từ sáng đến tối mịt về khách sạn sạc vẫn kịp. Thích nhất là tính năng lọc tiếng ồn, đứng giữa ga tàu điện ngầm ồn ào mà máy vẫn bắt tiếng rất chuẩn để dịch cho mình hỏi đường với mua vé. Đi du lịch nước ngoài một mình mà có cái này thì tự tin như người bản địa luôn.",
      author: "Chị Thùy Linh",
      info: "26 tuổi, Travel Blogger tự do",
      rating: 5,
      className: "md:col-span-12"
    }
  ];

  return (
    <section id="reviews" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-50 text-brand-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Review
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">Khách Hàng Nói Về Chúng Tôi</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            Khám phá những trải nghiệm chân thực từ thế hệ trẻ năng động, các chuyên gia và tín đồ xê dịch toàn cầu cùng Lingua Patch™.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          {reviews.map((rev, idx) => (
            <div 
              key={idx} 
              className={`bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100/50 tech-shadow flex flex-col justify-between relative overflow-hidden group hover:bg-purple-50/20 transition-all duration-300 ${rev.className}`}
            >
              <Quote className="absolute -right-4 -top-4 w-32 h-32 text-purple-100/10 group-hover:text-purple-100/20 transition-colors pointer-events-none" />
              <div>
                <div className="flex gap-1 mb-6 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 text-base md:text-lg font-light leading-relaxed mb-8 relative z-10 italic">
                  "{rev.content}"
                </p>
              </div>
              <div className="border-t border-gray-100 pt-6 mt-auto">
                <p className="font-bold text-gray-900 text-base">{rev.author}</p>
                <p className="text-gray-400 text-xs mt-1 uppercase tracking-wider font-semibold">{rev.info}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PoliciesSection() {
  const policies = [
    {
      title: "Chính sách bảo hành",
      icon: ShieldCheck,
      items: [
        "Thời gian bảo hành chính hãng 12 tháng áp dụng cho thân máy LINGUA PATCH và dock sạc thông minh (kể từ ngày khách hàng nhận được sản phẩm) và hỗ trợ cập nhật phần mềm trọn đời.",
        "Chính sách 1 đổi 1: Miễn phí 1 đổi 1 trong vòng 30 ngày đầu tiên nếu thiết bị gặp lỗi kỹ thuật từ nhà sản xuất (lỗi kết nối Bluetooth, lỗi microphone, lỗi pin).",
        "Hỗ trợ sửa chữa, thay thế linh kiện đối với các lỗi phần cứng thuộc nhà sản xuất."
      ]
    },
    {
      title: "Chính sách đồng kiểm",
      icon: Eye,
      items: [
        "Nhằm bảo vệ quyền lợi tối đa khi nhận hàng, khách hàng được quyền mở hộp lịch sự để kiểm tra ngoại quan sản phẩm.",
        "Lưu ý: Vui lòng không tự ý bật nguồn, kết nối Bluetooth với điện thoại hoặc bóc seal nilon bảo vệ máy trước khi thanh toán cho shipper. Nếu phát hiện sai sót, quý khách có quyền từ chối nhận hàng ngay lập tức mà không mất bất kỳ chi phí nào."
      ]
    },
    {
      title: "Chính sách bảo mật",
      icon: Lock,
      items: [
        "Mã hóa dữ liệu: Toàn bộ âm thanh, giọng nói được thu âm qua LINGUA PATCH để xử lý dịch thuật đều được mã hóa đầu-cuối theo tiêu chuẩn quốc tế.",
        "Cam kết không lưu trữ: Hệ thống AI đám mây chỉ xử lý chuyển đổi ngôn ngữ theo thời gian thực và không lưu trữ bất kỳ nội dung hội thoại nào của khách hàng trên máy chủ sau khi phiên dịch kết thúc.",
        "Quyền kiểm soát lịch sử: Khách hàng có toàn quyền bật/tắt tính năng lưu lịch sử dịch thuật trên ứng dụng di động cá nhân và có thể xóa vĩnh viễn dữ liệu này bất cứ lúc nào."
      ]
    }
  ];

  return (
    <section id="policies" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-50 text-brand-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Policies
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">Chính Sách & Cam Kết</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            Đảm bảo quyền lợi tối đa, trải nghiệm an tâm tuyệt đối và bảo mật thông tin toàn diện cho khách hàng.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {policies.map((policy, idx) => (
            <div 
              key={idx} 
              className="bg-gray-50/50 p-10 rounded-[2.5rem] border border-gray-100 tech-shadow hover:border-purple-200 transition-all duration-300 flex flex-col"
            >
              <div className="w-12 h-12 bg-purple-50 text-brand-accent rounded-2xl flex items-center justify-center mb-8">
                <policy.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-6">{policy.title}</h3>
              <ul className="space-y-4 flex-1">
                {policy.items.map((item, itemIdx) => (
                  <li key={itemIdx} className="flex gap-3 text-gray-600 text-sm md:text-base leading-relaxed">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-accent mt-2 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      question: "LINGUA PATCH hỗ trợ bao nhiêu ngôn ngữ?",
      answer: "Hỗ trợ dịch real-time hai chiều lên đến 108 ngôn ngữ và phương ngữ khác nhau (bao gồm Tiếng Việt, Anh, Trung, Hàn, Nhật, Pháp...)"
    },
    {
      question: "Thiết bị này có kết nối được với cả iPhone và điện thoại Android không?",
      answer: "Có. Ứng dụng quản lý của LINGUA PATCH tương thích tốt với cả hệ điều hành iOS (iPhone) và Android."
    },
    {
      question: "Thiết bị có cần kết nối Internet/Wifi không?",
      answer: "LINGUA PATCH hoạt động tối ưu khi kết nối App qua Bluetooth (dùng mạng 4G/Wifi). Tuy nhiên, thiết bị có hỗ trợ dịch ngoại tuyến (Offline) cho 10 ngôn ngữ phổ biến nhất khi bạn đi đến vùng không có sóng."
    },
    {
      question: "Độ trễ khi dịch là bao lâu?",
      answer: "Nhờ công nghệ AI đám mây tối ưu, độ trễ chỉ từ 0.2 đến 0.5 giây tùy thuộc vào tốc độ mạng, gần như tương đương với trò chuyện trực tiếp."
    },
    {
      question: "Pin của thiết bị dùng được trong bao lâu?",
      answer: "Thiết bị có thể hoạt động liên tục trong 5–6 giờ dịch liên tiếp và lên đến 24 giờ nếu kèm hộp sạc thông minh."
    },
    {
      question: "Có lọc được tiếng ồn ở nơi công cộng (sân bay, hội chợ) không?",
      answer: "Có. LINGUA PATCH tích hợp công nghệ khử tiếng ồn chủ động và micro định hướng, giúp nhận diện giọng nói chính xác ngay cả trong môi trường ồn ào."
    },
    {
      question: "Đeo LINGUA PATCH lâu có bị đau tai hoặc dễ rơi khi vận động không?",
      answer: "LINGUA PATCH được thiết kế công thái học với trọng lượng siêu nhẹ (chỉ khoảng vài gram). Thiết bị bám tai rất chắc chắn nhưng không gây áp lực lên ống tai, giúp bạn thoải mái đeo liên tục suốt 4–5 tiếng làm việc hoặc đi bộ."
    },
    {
      question: "Sản phẩm có khả năng chống nước không? Nhỡ đi mưa hoặc đổ mồ hôi khi dùng thì sao?",
      answer: "LINGUA PATCH được trang bị chuẩn kháng nước và bụi bẩn. Thiết bị an toàn tuyệt đối trước mồ hôi khi đeo thời gian dài, các tia nước bắn hoặc khi bạn gặp những cơn mưa rào nhẹ khi đang đi du lịch ngoài trời."
    },
    {
      question: "Gel lót dán thay thế có an toàn cho da hay không?",
      answer: "Gel lót dán của Lingua Patch được làm từ chất liệu silicone y tế cao cấp, cực kỳ êm ái, bám dính chắc chắn và không gây bất kỳ kích ứng nào ngay cả với làn da nhạy cảm nhất."
    },
    {
      question: "Làm thế nào để vệ sinh thiết bị sau khi sử dụng?",
      answer: "Bạn chỉ cần tháo miếng gel lót cũ ra, dùng khăn giấy ẩm lau nhẹ bề mặt của thiết bị và dán miếng gel mới để tiếp tục sử dụng một cách vệ sinh nhất."
    }
  ];

  return (
    <section id="faq" className="py-32 bg-gray-50/50 border-t border-gray-100">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-50 text-brand-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">Câu Hỏi Thường Gặp</h2>
          <p className="text-gray-500 mt-4">
            Giải đáp mọi thắc mắc của bạn về sản phẩm, tính năng và ứng dụng đi kèm.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx} 
                className="bg-white rounded-3xl border border-gray-100/80 tech-shadow overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  className="w-full flex justify-between items-center p-8 text-left hover:text-brand-accent transition-colors group"
                >
                  <span className="text-lg font-bold text-gray-900 group-hover:text-brand-accent transition-colors pr-4">
                    {faq.question}
                  </span>
                  <div className={`w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-purple-50 group-hover:text-brand-accent transition-all duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5" />
                  </div>
                </button>
                
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-8 pb-8 text-gray-600 font-light leading-relaxed border-t border-gray-50 pt-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section id="contact" className="py-32 bg-gray-50 border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="inline-block px-4 py-1.5 bg-purple-50 text-brand-accent rounded-full text-xs font-bold uppercase tracking-widest mb-6">
            Contact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight uppercase">Liên Hệ với chúng tôi</h2>
          <p className="text-gray-500 max-w-2xl mx-auto mt-4">
            Đội ngũ Lingua Patch™ luôn sẵn sàng lắng nghe, hỗ trợ và đồng hành cùng bạn trên hành trình hội nhập.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Hotline Box */}
          <div className="bg-white p-10 rounded-[2.5rem] tech-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-50 text-brand-accent rounded-2xl flex items-center justify-center mb-8">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-6">Hotline Hỗ Trợ</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">Tổng đài</p>
                  <p className="text-2xl font-black text-brand-accent font-mono">1900-xxxx</p>
                </div>
                <div className="flex items-start gap-2 text-gray-600 text-sm">
                  <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="font-semibold text-gray-900">Giờ hoạt động:</p>
                    <p>08:00 – 22:00, Thứ 2 – Chủ Nhật</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 bg-purple-50/50 -mx-10 -mb-10 p-10 rounded-b-[2.5rem]">
              <p className="text-xs text-brand-accent font-bold uppercase tracking-wider mb-1">Hỗ trợ kỹ thuật</p>
              <p className="text-sm font-semibold text-gray-900">» Phím tắt 2, hỗ trợ 24/7</p>
            </div>
          </div>

          {/* Email Box */}
          <div className="bg-white p-10 rounded-[2.5rem] tech-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-50 text-brand-accent rounded-2xl flex items-center justify-center mb-8">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-6">Email Liên Hệ</h3>
              <div className="space-y-6">
                <div>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Hỗ trợ khách hàng</p>
                  <a href="mailto:support@linguapatch.vn" className="text-lg font-bold text-gray-900 hover:text-brand-accent transition-colors font-mono">
                    support@linguapatch.vn
                  </a>
                </div>
                <div>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-wider mb-1">Hợp tác kinh doanh</p>
                  <a href="mailto:corporate@linguapatch.vn" className="text-lg font-bold text-gray-900 hover:text-brand-accent transition-colors font-mono">
                    corporate@linguapatch.vn
                  </a>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 bg-purple-50/50 -mx-10 -mb-10 p-10 rounded-b-[2.5rem]">
              <p className="text-xs text-gray-500 font-light italic">
                Chúng tôi sẽ phản hồi email của bạn trong vòng 24 giờ làm việc.
              </p>
            </div>
          </div>

          {/* Showroom Box */}
          <div className="bg-white p-10 rounded-[2.5rem] tech-shadow flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 bg-purple-50 text-brand-accent rounded-2xl flex items-center justify-center mb-8">
                <MapPin className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold uppercase tracking-tight mb-6">Showroom Trải Nghiệm</h3>
              <p className="text-sm text-gray-500 mb-6">
                Hãy đến các showroom của chúng tôi để được trực tiếp trải nghiệm thử miếng dán chuyển ngữ thực tế:
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
                  <span className="font-bold text-gray-900 text-sm md:text-base">TP. Hồ Chí Minh</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-brand-accent animate-pulse" />
                  <span className="font-bold text-gray-900 text-sm md:text-base">Hà Nội</span>
                </div>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-gray-100 bg-purple-50/50 -mx-10 -mb-10 p-10 rounded-b-[2.5rem]">
              <div className="flex items-start gap-2 text-gray-600 text-xs">
                <Clock className="w-4 h-4 text-gray-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold text-gray-900 uppercase tracking-wide">Thời gian mở cửa:</p>
                  <p>8:30 - 20:30, Thứ 2 – Chủ Nhật</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      layout
      className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100/50 tech-shadow group"
    >
      <div className="h-64 overflow-hidden relative">
        <img 
          src={product.image} 
          alt={product.name} 
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
        />
        {product.generation && (
          <div className="absolute top-6 left-6 px-4 py-1 bg-black/80 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase">
            {product.generation}
          </div>
        )}
      </div>
      <div className="p-8">
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold tracking-tight">{product.name}</h3>
          <span className="text-lg font-bold">${product.price}</span>
        </div>
        <p className="text-gray-500 text-sm mb-8 line-clamp-2">{product.description}</p>
        <button 
          onClick={() => onAddToCart(product)}
          className="w-full py-4 bg-gray-50 text-gray-900 border border-gray-100 rounded-2xl font-bold hover:bg-brand-primary hover:text-white transition-all flex items-center justify-center gap-2"
        >
          Thêm vào giỏ hàng <Plus className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}

function CartDrawer({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
  items: CartItem[]; 
  onUpdateQty: (id: string, delta: number) => void 
}) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-[60]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white z-[70] shadow-2xl p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-3">
                <ShoppingBag className="w-6 h-6" />
                <h2 className="text-2xl font-bold uppercase tracking-tight">Giỏ hàng</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto -mx-2 px-2">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 gap-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p>Giỏ hàng của bạn đang trống</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0">
                        <img src={item.image} alt={item.name} referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-sm mb-1">{item.name}</h4>
                        <p className="text-gray-400 text-xs mb-2">${item.price}</p>
                        <div className="flex items-center gap-3">
                          <button 
                            onClick={() => onUpdateQty(item.id, -1)}
                            className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center hover:bg-gray-100"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-sm font-medium w-4 text-center">{item.quantity}</span>
                          <button 
                            onClick={() => onUpdateQty(item.id, 1)}
                            className="w-6 h-6 rounded-lg bg-gray-50 flex items-center justify-center hover:bg-gray-100"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className="font-bold font-mono text-sm">${item.price * item.quantity}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="mt-8 pt-8 border-t border-gray-100">
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-500 font-medium">Tổng thanh toán</span>
                <span className="text-3xl font-bold font-mono">${total}</span>
              </div>
              <button 
                disabled={items.length === 0}
                className="w-full py-5 bg-brand-primary text-white rounded-[2rem] font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
              >
                Tiến hành đặt hàng
              </button>
              <div className="flex items-center justify-center gap-4 mt-6 text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Bảo mật SSL</span>
                <span className="flex items-center gap-1"><Check className="w-3 h-3" /> Free Shipping</span>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  return (
    <div className="min-h-screen selection:bg-brand-accent selection:text-white">
      <Navbar cartCount={cart.reduce((s, i) => s + i.quantity, 0)} onCartClick={() => setIsCartOpen(true)} />
      
      <main>
        <Hero />
        
        <Features />
        
        <HowItWorks />

        <AboutUs />

        <ReviewsSection />

        {/* Product Tiers */}
        <section id="shop" className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <SectionHeading 
              title="Cửa Hàng Trực Tuyến" 
              subtitle="Lựa chọn phiên bản phù hợp với nhu cầu của bạn." 
            />
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {PRODUCTS.filter(p => p.type === 'patch').map(p => (
                <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
              ))}
            </div>

            <div className="bg-gray-50 rounded-[4rem] p-12 md:p-20">
              <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-12">
                <div>
                  <h3 className="text-3xl font-bold mb-4 uppercase tracking-tight">Hệ sinh thái phụ kiện</h3>
                  <p className="text-gray-500">Tối ưu trải nghiệm với trọn bộ phụ kiện chính hãng.</p>
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {PRODUCTS.filter(p => p.type === 'accessory').map(p => (
                  <ProductCard key={p.id} product={p} onAddToCart={addToCart} />
                ))}
              </div>
            </div>
          </div>
        </section>
        
        <PoliciesSection />
        
        <FAQSection />

        <ContactSection />

        {/* Newsletter / CTA */}
        <section className="py-32 bg-brand-primary text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 blur-[100px] -mr-48 -mt-48 rounded-full" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-10 leading-none">
                ĐỪNG CHỈ DỊCH,<br />
                <span className="text-brand-accent">HÃY CHUYỂN HÓA.</span>
              </h2>
              <p className="text-xl text-gray-400 mb-12 max-w-xl">
                Tham gia cùng hàng nghìn người dùng đang xóa bỏ rào cản ngôn ngữ mỗi ngày. Nhận ngay 10% giảm giá cho đơn hàng đầu tiên.
              </p>
              <div className="flex flex-col md:flex-row gap-4">
                <input 
                  type="email" 
                  placeholder="Email của bạn..." 
                  className="bg-white/10 border border-white/10 px-8 py-5 rounded-full text-lg focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all flex-1"
                />
                <button className="bg-white text-brand-primary px-10 py-5 rounded-full font-bold text-lg hover:scale-105 active:scale-95 transition-all">
                  Đăng ký ngay
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-20 border-t border-gray-100 text-sm">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <Globe className="w-5 h-5 text-brand-accent" />
              <span className="text-lg font-bold tracking-tighter uppercase">Lingua Patch™</span>
            </div>
            <p className="text-gray-400 max-w-sm mb-8 leading-relaxed">
              Giải pháp dịch thuật vật lý đầu tiên trên thế giới mang lại sự kết nối thực thụ giữa con người.
            </p>
            <div className="flex gap-4">
              <div className="w-10 h-10 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-50 cursor-pointer">IG</div>
              <div className="w-10 h-10 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-50 cursor-pointer">X</div>
              <div className="w-10 h-10 border border-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-50 cursor-pointer">LI</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-[10px]">Sản phẩm</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-brand-accent">Thế hệ 2</a></li>
              <li><a href="#" className="hover:text-brand-accent">Thế hệ 3</a></li>
              <li><a href="#" className="hover:text-brand-accent">Phụ kiện</a></li>
              <li><a href="#" className="hover:text-brand-accent">Bản giới hạn</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-[10px]">Công nghệ</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-brand-accent">AI Engine</a></li>
              <li><a href="#" className="hover:text-brand-accent">Bảo mật dữ liệu</a></li>
              <li><a href="#" className="hover:text-brand-accent">Transcript App</a></li>
              <li><a href="#" className="hover:text-brand-accent">API Dev</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-[10px]">Hỗ trợ</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-brand-accent">Trung tâm trợ giúp</a></li>
              <li><a href="#" className="hover:text-brand-accent">Vận chuyển</a></li>
              <li><a href="#" className="hover:text-brand-accent">Đổi trả 30 ngày</a></li>
              <li><a href="#" className="hover:text-brand-accent">Liên hệ</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-20 pt-10 border-t border-gray-50 flex flex-col md:flex-row justify-between text-[10px] text-gray-400 font-bold uppercase tracking-[0.2em]">
          <span>© 2026 Lingua Industries. All rights reserved.</span>
          <div className="flex gap-8 mt-4 md:mt-0">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Legal</span>
          </div>
        </div>
      </footer>

      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart}
        onUpdateQty={updateQty}
      />
    </div>
  );
}

