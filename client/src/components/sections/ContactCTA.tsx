import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number is required"),
  message: z.string().min(10, "Please tell us about your project"),
});

export function ContactCTA() {
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    console.log(values);
    toast({
      title: "Request Sent",
      description: "We'll get back to you shortly with your quote.",
    });
  }

  return (
    <section id="contact" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            
            <div className="bg-primary p-12 lg:p-16 text-white flex flex-col justify-center">
              <h2 className="text-4xl font-heading font-bold uppercase mb-6">Start Your Project</h2>
              <p className="text-blue-100 text-lg mb-8 leading-relaxed">
                Ready to upgrade your property? Get a free, no-obligation quote today. 
                Our experts are ready to help you choose the right materials and design.
              </p>
              
              <div className="space-y-6">
                <div className="border-l-4 border-secondary pl-6 py-2">
                  <div className="text-sm uppercase tracking-widest text-secondary font-bold mb-1">Call Us Directly</div>
                  <div className="text-2xl font-bold">(555) 123-4567</div>
                </div>
                <div className="border-l-4 border-secondary pl-6 py-2">
                  <div className="text-sm uppercase tracking-widest text-secondary font-bold mb-1">Visit Our Showroom</div>
                  <div className="text-xl font-bold">123 Industrial Park Dr<br/>Miami, FL 33101</div>
                </div>
              </div>
            </div>

            <div className="p-12 lg:p-16 bg-white">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Full Name</FormLabel>
                        <FormControl>
                          <Input placeholder="John Doe" className="bg-muted/30 border-muted-foreground/20 h-12" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Email</FormLabel>
                          <FormControl>
                            <Input placeholder="john@example.com" className="bg-muted/30 border-muted-foreground/20 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Phone</FormLabel>
                          <FormControl>
                            <Input placeholder="(555) 123-4567" className="bg-muted/30 border-muted-foreground/20 h-12" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="uppercase text-xs font-bold tracking-wider text-muted-foreground">Project Details</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="I'm interested in a Durafence for my backyard..." 
                            className="bg-muted/30 border-muted-foreground/20 min-h-[120px]" 
                            {...field} 
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button type="submit" size="lg" className="w-full bg-secondary hover:bg-secondary/90 text-white font-bold uppercase tracking-widest h-14">
                    Request Quote
                  </Button>
                </form>
              </Form>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}