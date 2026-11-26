import { Menu, X, Search } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <header className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50 shadow-sm">
            <div className="container block mx-auto px-4">
                {/* Top bar with contact info */}
                <div className="hidden md:flex items-center justify-between py-2 text-sm text-muted-foreground border-b border-border/50">
                    <div className="flex items-center space-x-4">
                        <a href="/login">تسجيل الدخول للمؤلف</a>
                    </div>
                    <div className="flex items-center space-x-4" dir="rtl">
                        <span className="ml-2">تابعنا:</span>
                        <a href="#" className="hover:text-primary transition-colors">فيسبوك</a>
                        <a href="#" className="hover:text-primary transition-colors">تويتر</a>
                        <a href="#" className="hover:text-primary transition-colors">يوتيوب</a>
                    </div>
                </div>

                {/* Main header */}
                <div className="py-4 flex items-center justify-between">
                    <a href="/" className="flex items-center space-x-2 mb-4">
                        <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-lg">T</span>
                        </div>
                        <span className="text-xl font-bold text-foreground">Talkamo</span>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        <a href="/" className="text-foreground hover:text-primary transition-colors font-medium">الرئيسية</a>
                        <a href="/blog" className="text-foreground hover:text-primary transition-colors font-medium">المقالات</a>
                        <a href="/sections" className="text-foreground hover:text-primary transition-colors font-medium">الأقسام</a>
                        <a href="/about" className="text-foreground hover:text-primary transition-colors font-medium">حولنا</a>
                        <a href="/contact" className="text-foreground hover:text-primary transition-colors font-medium">اتصل بنا</a>
                    </nav>

                    <div className="flex items-center space-x-4">
                        {/* Search Icon */}
                        <Link to={'/'} reloadDocument>
                            <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                <Search className="w-5 h-5 text-muted-foreground" />
                            </button>
                        </Link>

                        {/* Subscribe Button */}
                        <Link to={'/'+'#subscribe'}>
                            <button className="hidden md:block px-6 py-2 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity font-medium">
                                اشترك مجاناً
                            </button>
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            className="lg:hidden p-2"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                        >
                            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="lg:hidden bg-background border-t border-border">
                    <nav className="container block mx-auto px-4 py-6 space-y-4">
                        <a href="/" className="block text-foreground hover:text-primary transition-colors font-medium py-2">الرئيسية</a>
                        <a href="/blog" className="block text-foreground hover:text-primary transition-colors font-medium py-2">المقالات</a>
                        <a href="/sections" className="block text-foreground hover:text-primary transition-colors font-medium py-2">الأقسام</a>
                        <a href="/about" className="block text-foreground hover:text-primary transition-colors font-medium py-2">حولنا</a>
                        <a href="/contact" className="block text-foreground hover:text-primary transition-colors font-medium py-2">اتصل بنا</a>
                        <Link to={'/'+'#subscribe'} reloadDocument>
                            <button className="w-full mt-4 px-6 py-3 bg-gradient-primary text-white rounded-lg hover:opacity-90 transition-opacity font-medium">
                                اشترك مجاناً
                            </button>
                        </Link>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;