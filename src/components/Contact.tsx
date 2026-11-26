import { Mail, MessageSquare } from "lucide-react";
import { useState } from "react";
import { useToast } from "../hooks/use-toast";

const Contact = () => {
    const { toast } = useToast();
    const [emailinp, setEmailinp] = useState('');
    const handleSubmit = async (e: any)=>{
        e.preventDefault();
        const formData = {
            email: emailinp
        };
        try {
            // Send the data using a fetch POST request
            const res = await fetch('/backend/subscribe.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });

            const response = await res.json();

            if (response.success) {
                toast({
                    title: "تم الاشتراك بنجاح",
                    description: "تم اشتراكك بنجاح في النشرة البريدية "
                });
                setEmailinp('');
            } else if (response.message == 'Error Subscribing: Email Found') {
                toast({
                    title: "هذا البريد الالكتروني مشترك بالفعل",
                    description: "حدثت مشكلة اثناء الاشتراك هذا البريد الالكتروني مشترك بالفعل"
                });
            }
        } catch (error) {
            // Handle network errors or issues with the fetch request
            console.error('POST error:', error);
            toast({
                title: "حدثت مشكلة اثناء الاشتراك",
                description: "حدثت مشكلة اثناء الاشتراك من فضلك حاول مرة اخري"
            });
        }

    }
    return (
        <section id="subscribe" className="py-20 bg-background">
            <div className="container block mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                        اشترك في النشرة البريدية
                    </h2>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        احصل على أحدث المقالات والنصائح مباشرة في بريدك الإلكتروني
                    </p>
                </div>

                <div className="max-w-2xl mx-auto">
                    {/* Newsletter Signup */}
                    <div className="bg-card border border-border rounded-2xl p-8 mb-12">
                        <h3 className="text-2xl font-semibold text-foreground mb-6 text-center">
                            اشترك الآن ولا تفوت أي مقال جديد
                        </h3>

                        <form id="formsubscr" onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                            <input
                                type="email"
                                className="flex-1 px-4 py-3 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary bg-background"
                                id="emailsubscr"
                                value={emailinp}
                                required
                                onChange={(e)=>setEmailinp(e.target.value)}
                                placeholder="أدخل بريدك الإلكتروني"
                            />
                            <button className="px-8 py-3 bg-gradient-primary text-white rounded-xl hover:opacity-90 transition-all transform hover:scale-105 whitespace-nowrap">
                                اشترك الآن
                            </button>
                        </form>

                        <p className="text-sm text-muted-foreground text-center mt-4">
                            نحترم خصوصيتك ولن نرسل لك إلا المحتوى المفيد
                        </p>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-2xl font-semibold text-foreground mb-8 text-center">أو تواصل معنا مباشرة</h3>


                        <div className="grid sm:grid-cols-2 gap-6">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <Mail className="w-8 h-8 text-white" />
                                </div>
                                <h4 className="font-semibold text-foreground mb-2">البريد الإلكتروني</h4>
                                <p className="text-muted-foreground">info@talkamo.com</p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                    <MessageSquare className="w-8 h-8 text-white" />
                                </div>
                                <h4 className="font-semibold text-foreground mb-2">وسائل التواصل</h4>
                                <p className="text-muted-foreground">تابعنا على مواقع التواصل الاجتماعي</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;