import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import emailjs from "@emailjs/browser";


const Contact = () => {
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;

    setLoading(true);

    try {
      await emailjs.send(
        "service_6o7z7zj",
        "template_097af4s",
        { message },
        "HfdKVnke4lczJzRO8"
      );

      toast({
        title: "Message sent 🚀",
        description: "Thanks for reaching out! I’ll get back to you soon.",
      });

      setMessage("");
    } catch (error) {
      toast({
        title: "Something went wrong 😕",
        description: "Please try again later.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-16 md:py-24 relative">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10 md:mb-12">
            <p className="section-title">Get In Touch</p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold flex items-center justify-center gap-2">
            <span className="text-gradient">Let's Build Something Ridiculous Together</span>
          </h2>
          <br/>
            <p className="text-muted-foreground text-sm md:text-base">
              Drop a message below and it’ll land straight in my inbox 👇
            </p>
          </div>

          {/* Message Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Textarea
              placeholder="Write your message here..."
              rows={6}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="glass border-border/50 focus:border-primary resize-none"
              required
            />

            <Button
              type="submit"
              size="lg"
              disabled={loading}
              className="w-full glow-box hover-glow"
            >
              {loading ? "Sending..." : "Send Message"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

