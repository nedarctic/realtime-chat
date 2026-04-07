"use client"

import { TextareaButton } from "@/components/textarea-button";
import { Button } from "@/components/ui/button";
import { FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import React, { useEffect, useState, useTransition } from "react";

export default function Home() {

  const [data, setData] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [isPending, startTransition] = useTransition();

  async function getGreeting() {
    const res = await fetch("/api/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
          query {
            greetings
          }
        `,
      }),
    })

    const json = await res.json();
    console.log('JSON', json);
    setData(json.data.greetings)
  }

  async function createAuthor(name: string) {
    const res = await fetch('api/graphql', {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
        mutation {
          createAuthor(name: "${name}") {
            id
            name
          }
        }
      `
      })
    });

    const json = await res.json();
    console.log("Successfully created author:", json.data)
    return json.data;
    
  }

  async function getAuthors() {
    const res = await fetch("/api/graphql", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        query: `
          query {
            authors
          }
        `
      })
    });

    const json = await res.json()
    return json.data.authors;
  }

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {

    e.preventDefault();

    startTransition(async () => {
      try {
        await createAuthor(name);
      } catch (error) {
        console.log(error)
      }
    });
  }

  // useEffect(() => {
  //   getGreeting();
  // }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full gap-6">
      <div className="flex flex-col items-start justify-center w-11/12 md:w-1/3 px-4">
        {/* <TextareaButton /> */}
        {/* {data && <p className="font-medium text-sm dark:text-white text-black">{data}</p>} */}

        {/* create author */}
        <form onSubmit={handleSubmit} className="w-full flex flex-col items-start justify-center gap-2">
          <FieldLabel htmlFor="name">Name</FieldLabel>
          <Input onChange={e => setName(e.target.value)} name="name" id="name" placeholder="Enter author name eg. John Doe" />
          <Button disabled={isPending} type="submit" className="w-full">{isPending ? "Creating..." : "Create author"}</Button>
        </form>
      </div>
    </div>
  );
}