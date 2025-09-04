import { useTranslation } from "react-i18next";
import type { Route } from "../+types";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "~/components/ui/select";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Label } from "~/components/ui/label";
import { useEffect, useState } from "react";
import { RadioGroup, RadioGroupItem } from "~/components/ui/radio-group";
import { Checkbox } from "~/components/ui/checkbox";
import { Textarea } from "~/components/ui/textarea";
import { LargeForm } from "~/components/GoogleTranslateWidget";

const FormSchema = z.object({
  fullName: z.string().min(2).max(50),
  mobileNo: z.string().min(10),
  emailId: z.string().email(),
  genderId: z.string().min(1),
  age: z.string().min(1),
  state: z.string().min(1),
  city: z.string().min(1),
  isConsumeTobacco: z.boolean().optional(),
  isConsumeAlcohol: z.enum(["Regularly", "Occasionally", "Never"]),
  physicalActivity: z.string().min(1),
  sleep: z.string().min(1),
  height: z.string().min(1),
  weight: z.string().min(1),
  disease: z.array(z.string()),
  chronicDisease: z.array(z.string()),
  healthStatus: z.string().min(1),
  isMedication: z.string().optional(),
  healthInfo: z.string().optional(),
  stress: z.string().min(1),
});
export type FormType = z.infer<typeof FormSchema>;

const STATES = {
  California: ["Los Angeles", "San Francisco"],
  Texas: ["Houston", "Dallas"],
  Florida: ["Miami", "Orlando"],
  Other: ["Other"],
};

const DISEASES = [
  "Diabetes",
  "Hypertension",
  "Heart Disease",
  "Asthma",
  "None",
];
const CHRONIC = ["Diabetes", "Hypertension", "Cancer", "Heart Disease", "None"];

export function meta({}: Route.MetaArgs) {
  return [
    { title: "HRA HEALTH SUPPORT" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  const { t, i18n } = useTranslation();
  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
  });

  const languages = [
    { code: "en", label: "English" },
    { code: "fr", label: "Français" },
    { code: "es", label: "Español" },
    { code: "hi", label: "हिन्दी" },
  ];
  const watchState = form.watch("state");
  const [cities, setCities] = useState<string[]>([]);

  useEffect(() => {
    if (watchState && STATES[watchState as keyof typeof STATES]) {
      setCities(STATES[watchState as keyof typeof STATES]);
    } else {
      setCities([]);
    }
  }, [watchState]);

  function onSubmit(data: z.infer<typeof FormSchema>) {
    console.log(data);
  }

  return (
    <div className='container mx-auto p-4'>
      <LargeForm />
      {/* <h1>{t('welcome')}</h1>
      
     

      <button onClick={() => i18n.changeLanguage('en')}>English</button>
      <button onClick={() => i18n.changeLanguage('fr')}>Français</button> */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className=' '>
          <div className='flex flex-col'>
            <h2 className='text-xl font-semibold my-4'>1 Personal Details</h2>
            <div className='grid grid-cols-2 gap-4 gap-x-12 border p-8 rounded-md bg-white shadow-sm'>
              {/* Full Name */}
              <FormField
                control={form.control}
                name='fullName'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder='John Doe' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Mobile Number */}
              <FormField
                control={form.control}
                name='mobileNo'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Mobile Number</FormLabel>
                    <FormControl>
                      <Input placeholder='1234567890' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email ID */}
              <FormField
                control={form.control}
                name='emailId'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input
                        type='email'
                        placeholder='email@example.com'
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Gender */}
              <FormField
                control={form.control}
                name='genderId'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Gender</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className='flex'
                      >
                        {["Male", "Female", "Other"].map((val) => (
                          <FormItem
                            key={val}
                            className='flex  items-center space-x-2'
                          >
                            <FormControl>
                              <RadioGroupItem value={val} />
                            </FormControl>
                            <FormLabel>{val}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Age */}
              <FormField
                control={form.control}
                name='age'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Age</FormLabel>
                    <FormControl>
                      <Input type='number' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* State */}
              <FormField
                control={form.control}
                name='state'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>State</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl className='w-full'>
                        <SelectTrigger>
                          <SelectValue placeholder='Select a state' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className='w-full'>
                        {Object?.keys(STATES)?.map((state) => (
                          <SelectItem key={state} value={state}>
                            {state}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* City */}
              <FormField
                control={form.control}
                name='city'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>City</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl className='w-full'>
                        <SelectTrigger>
                          <SelectValue placeholder='Select a city' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {cities.map((city) => (
                          <SelectItem key={city} value={city}>
                            {city}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <h2 className='text-xl font-semibold my-4'>2 Lifestyle & Habits</h2>
            <div className='grid grid-cols-2 gap-y-8 gap-x-12 border p-8 rounded-md bg-white shadow-sm'>
              {/* Tobacco Consumption */}
              <FormField
                control={form.control}
                name='isConsumeTobacco'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Do you smoke or consume tobacco?</FormLabel>
                    <FormControl
                      className='flex flex-col mt-2
                    '
                    >
                      <RadioGroup
                        onValueChange={(val) => field.onChange(val === "Yes")}
                        value={field.value ? "Yes" : "No"}
                      >
                        {["Yes", "No"].map((opt) => (
                          <FormItem
                            key={opt}
                            className='flex items-center space-x-2'
                          >
                            <FormControl>
                              <RadioGroupItem value={opt} />
                            </FormControl>
                            <FormLabel>{opt}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Alcohol Consumption */}
              <FormField
                control={form.control}
                name='isConsumeAlcohol'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Do you consume alcohol?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        value={field.value}
                        className='flex'
                      >
                        {["Regularly", "Occasionally", "Never"].map((opt) => (
                          <FormItem
                            key={opt}
                            className='flex items-center space-x-2'
                          >
                            <FormControl>
                              <RadioGroupItem value={opt} />
                            </FormControl>
                            <FormLabel>{opt}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Physical Activity */}
              <FormField
                control={form.control}
                name='physicalActivity'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Physical Activity</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl className='w-full'>
                        <SelectTrigger>
                          <SelectValue placeholder='Select activity level' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {["Daily", "2–3 times a week", "Rarely", "Never"].map(
                          (opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Sleep */}
              <FormField
                control={form.control}
                name='sleep'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Sleep (hrs)</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl className='w-full'>
                        <SelectTrigger>
                          <SelectValue placeholder='Select sleep duration' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {["Less than 5", "5–7", "7–9", "More than 9"].map(
                          (opt) => (
                            <SelectItem key={opt} value={opt}>
                              {opt}
                            </SelectItem>
                          )
                        )}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          <h2 className='text-xl font-semibold my-4'>3 Health Parameters</h2>
          <div className='grid grid-cols-2 gap-4 gap-x-12 border p-8 rounded-md bg-white'>
            {/* Height & Weight */}

            <FormField
              control={form.control}
              name='height'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>Height (cm)</FormLabel>
                  <FormControl>
                    <Input type='text' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='weight'
              render={({ field }) => (
                <FormItem className='w-full'>
                  <FormLabel>Weight (kg)</FormLabel>
                  <FormControl>
                    <Input type='text' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Diseases */}
            <FormField
              control={form.control}
              name='disease'
              render={() => (
                <FormItem>
                  <FormLabel>
                    Do you have any of the following conditions?
                  </FormLabel>
                  <div className='flex flex-col gap-x-4 gap-y-2'>
                    {DISEASES.map((disease) => (
                      <FormField
                        key={disease}
                        control={form.control}
                        name='disease'
                        render={({ field }) => (
                          <FormItem className='flex items-center space-x-2'>
                            <Checkbox
                              checked={field.value?.includes(disease)}
                              onCheckedChange={(checked) => {
                                // const newVal = checked
                                //   ? [...field.value, disease]
                                //   : field.value.filter((v) => v !== disease);
                                // field.onChange(newVal);
                              }}
                            />
                            <FormLabel>{disease}</FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Chronic Diseases */}
            <FormField
              control={form.control}
              name='chronicDisease'
              render={() => (
                <FormItem>
                  <FormLabel>Family history of chronic diseases?</FormLabel>
                  <div className='flex flex-col gap-y-2 gap-x-4'>
                    {CHRONIC.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name='chronicDisease'
                        render={({ field }) => (
                          <FormItem className='flex items-center space-x-2'>
                            <Checkbox
                              checked={field.value?.includes(item)}
                              onCheckedChange={(checked) => {
                                // const newVal = checked
                                //   ? [...field.value, item]
                                //   : field.value.filter((v) => v !== item);
                                // field.onChange(newVal);
                              }}
                            />
                            <FormLabel>{item}</FormLabel>
                          </FormItem>
                        )}
                      />
                    ))}
                  </div>

                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Health Status */}
            <FormField
              control={form.control}
              name='healthStatus'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='w-full'>Overall Health</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl className='w-full'>
                      <SelectTrigger>
                        <SelectValue placeholder='Select health status' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {["Excellent", "Good", "Fair", "Poor"].map((opt) => (
                        <SelectItem className='w-full' key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>
          <h2 className='text-xl font-semibold my-4'>
            4 General Health & Wellness
          </h2>

          <div className='grid grid-cols-2 gap-4 gap-x-12 border rounded-md bg-white p-8'>
            {/* Stress */}
            <FormField
              control={form.control}
              name='stress'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Do you feel stressed frequently?</FormLabel>
                  <FormControl>
                    <RadioGroup
                      onValueChange={field.onChange}
                      value={field.value}
                    >
                      <div className='flex gap-x-4'>
                        {["Yes", "No"].map((opt) => (
                          <FormItem
                            key={opt}
                            className='flex items-center space-x-2'
                          >
                            <FormControl>
                              <RadioGroupItem value={opt} />
                            </FormControl>
                            <FormLabel>{opt}</FormLabel>
                          </FormItem>
                        ))}
                      </div>
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* Medication */}
            <FormField
              control={form.control}
              name='isMedication'
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Are you currently on any medication?</FormLabel>
                  <FormControl>
                    <Input placeholder='Optional' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className='col-span-2'>
              {/* Additional Health Info */}
              <FormField
                control={form.control}
                name='healthInfo'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Other health concerns</FormLabel>
                    <FormControl>
                      <Textarea placeholder='Optional' {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </div>

          {/* Submit Button */}
          <div className='mt-6 flex justify-end items-end'>
            <Button className='bg-blue-500 px-12' type='submit'>
              Submit
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
