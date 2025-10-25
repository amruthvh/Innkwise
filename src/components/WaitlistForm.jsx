import { useEffect, useState } from "react";
import { Button } from "./UI/Button";
import { Input } from "./UI/Input";
import { Label } from "./UI/Label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./UI/Select";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./UI/Card";
import { useNavigate } from "react-router-dom";

export function WaitlistForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    platform: "",
    creatorType: "",
  });
  const [formErrors, setFormErrors] = useState({});
  const navigate = useNavigate();
  const validate = () => {
    const errors = {};

    if (!formData.name.trim()) {
      errors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      errors.email = "Email is required.";
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      errors.email = "Please enter a valid email address.";
    }
    if (
      !formData?.contact ||
      formData?.contact.length < 9 ||
      formData?.contact.length > 10
    ) {
      errors.contact = "Please enter a valid contact number.";
    }
    if (!formData.platform) {
      errors.platform = "Please select a platform.";
    }

    if (!formData.creatorType) {
      errors.creatorType = "Please select a creator type.";
    }

    setFormErrors(errors);
    console.log("err", errors);
    return Object.keys(errors).length === 0;
  };
  //   const handleSubmit = (e) => {
  //     e.preventDefault();
  //     if (validate()) {
  //       fetch(process.env.REACT_APP_API_URL + "userRegistration", {
  //         method: "POST",
  //         headers: {
  //           "Content-Type": "application/json",
  //         },
  //         body: JSON.stringify({
  //           name: formData?.name,
  //           email: formData?.email,
  //           mobile_no: formData?.contact,
  //           creator_type: formData?.creatorType,
  //           platform: formData?.platform,
  //         }),
  //       })
  //         .then((response) => response.json())
  //         .then((data) => {
  //           if (data?.success) {
  //             navigate("/success");
  //           }
  //         })
  //         .catch((error) => {
  //           console.error("Error:", error);
  //         });
  //     }
  //   };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      console.log("Sending payload:", formData);

      fetch(
        "https://script.google.com/macros/s/AKfycbzKEvtmZMUzeqBw-cLLs6zHGsAk9uHBo6ZwxDfyC5W-ZId4x8ECLEdCF3BsF7CMgBGH/exec",

        {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            contact: formData.contact,
            platform: formData.platform,
            creatorType: formData.creatorType,
          }),
        }
      )
        .then((res) => res.json())
        .then((data) => {
          console.log("Success:", data);
          navigate("/success");
        })
        .catch((err) => console.error("Error:", err));
    }
  };
  return (
    <section className="py-20 lg:py-32 bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <Card className="shadow-xl border-0">
            <CardHeader className="text-center space-y-4 pb-8">
              <CardTitle className="text-3xl lg:text-4xl">
                Join the Waitlist for Early Access
              </CardTitle>
              <CardDescription className="text-lg">
                Be among the first creators to try Innkwise-AI and shape the
                future of AI-powered content creation.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="h-12"
                  />
                  {formErrors.name && (
                    <p className="text-sm text-red-600">{formErrors.name}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your.email@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="h-12"
                  />
                  {formErrors.email && (
                    <p className="text-sm text-red-600">{formErrors.email}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="name">Contact</Label>
                  <Input
                    id="contact"
                    type="number"
                    placeholder="Your contact number"
                    value={formData.contact}
                    onChange={(e) =>
                      setFormData({ ...formData, contact: e.target.value })
                    }
                    className="h-12"
                  />
                  {formErrors.contact && (
                    <p className="text-sm text-red-600">{formErrors.contact}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="platform">Platform</Label>
                  <Select
                    onValueChange={(value) =>
                      setFormData({ ...formData, platform: value })
                    }
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select your platform" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="youtube">YouTube</SelectItem>
                      <SelectItem value="instagram">Instagram</SelectItem>
                      <SelectItem value="both">Both</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.platform && (
                    <p className="text-sm text-red-600">
                      {formErrors.platform}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="creator-type">Creator Type</Label>
                  <Select
                    onValueChange={(value) =>
                      setFormData({ ...formData, creatorType: value })
                    }
                  >
                    <SelectTrigger className="h-12">
                      <SelectValue placeholder="Select creator type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="educator">Educator</SelectItem>
                      <SelectItem value="vlogger">Vlogger</SelectItem>
                      <SelectItem value="influencer">Influencer</SelectItem>
                      <SelectItem value="marketer">Marketer</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  {formErrors.creatorType && (
                    <p className="text-sm text-red-600">
                      {formErrors.creatorType}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  className="w-full h-14 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700"
                >
                  Join the Waitlist Now
                </Button>
              </form>

              <p className="text-sm text-muted-foreground text-center pt-4 border-t border-border">
                We respect your privacy. No spam — only product updates and
                early access invites.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
