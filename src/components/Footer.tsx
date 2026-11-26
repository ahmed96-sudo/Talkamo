import { Facebook, Twitter, Instagram, Youtube } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-card border-t border-border">
            <div className="container block mx-auto px-4 py-12">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Company Info */}
                    <div>
                        <a href="/" className="flex items-center space-x-2 mb-4">
                            <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">T</span>
                            </div>
                            <span className="text-xl font-bold text-foreground">Talkamo</span>
                        </a>
                        <p className="text-muted-foreground mb-4 leading-relaxed">
                            مدونة تعليمية شاملة لتعلم اللغة الإنجليزية مع محتوى مفيد ونصائح عملية
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                <Twitter className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="w-5 h-5" />
                            </a>
                            <a href="#" className="w-10 h-10 bg-muted rounded-lg flex items-center justify-center hover:bg-primary hover:text-white transition-colors">
                                <Youtube className="w-5 h-5" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">روابط سريعة</h4>
                        <ul className="space-y-2">
                            <a href="/" className="text-muted-foreground hover:text-primary transition-colors block">الرئيسية</a>
                            <a href="/blog" className="text-muted-foreground hover:text-primary transition-colors block">المقالات</a>
                            <a href="/sections" className="text-muted-foreground hover:text-primary transition-colors block">الأقسام</a>
                            <a href="/contact" className="text-muted-foreground hover:text-primary transition-colors block">اتصل بنا</a>
                        </ul>
                    </div>

                    {/* Popular Topics */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">المواضيع الشائعة</h4>
                        <ul className="space-y-2">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">قواعد اللغة</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">المفردات</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">المحادثة</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">النطق</a>
                        </ul>
                    </div>

                    {/* Resources */}
                    <div>
                        <h4 className="font-semibold text-foreground mb-4">موارد مفيدة</h4>
                        <ul className="space-y-2">
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">دليل المبتدئين</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">مصادر تعلم</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">نصائح يومية</a>
                            <a href="#" className="text-muted-foreground hover:text-primary transition-colors block">تجارب ناجحة</a>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border mt-8 pt-8 text-center">
                    <p className="text-muted-foreground">
                        © 2025 Talkamo. جميع الحقوق محفوظة.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;