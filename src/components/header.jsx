import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Button } from "./ui/button";
import {
  SignedIn,
  SignedOut,
  UserButton,
  SignIn,
  useUser,
} from "@clerk/clerk-react";
import { BriefcaseBusiness, Heart, PenBox } from "lucide-react";

const Header = () => {
  const [showSignIn, setshowSignIn] = useState(false);

  const [search, setsearch] = useSearchParams();
  const { user, isLoaded } = useUser();

  useEffect(() => {
    if (search.get("sign-in")) {
      setshowSignIn(true);
    }
  }, [search]);

  const handleOverClick = (e) => {
    if (e.target === e.currentTarget) {
      setshowSignIn(false);
      setsearch({});
    }
  };

  return (
    <>
      <nav className="py-4 flex justify-between items-center px-8">
        <Link>
          <img src="/logo.png" className="h-10" />
        </Link>

        <div className="flex gap-8">
          <SignedOut>
            <Button variant="outline" onClick={() => setshowSignIn(true)}>
              Login
            </Button>
          </SignedOut>

          <SignedIn>
            {user?.unsafeMetadata?.role === "recruiter" && (
              <Link to="/postjob">
                <Button variant="destructive" className="rounded-full">
                  <PenBox size={20} className="mr-2" />
                  Post a job
                </Button>
              </Link>
            )}

            <UserButton
              appearance={{
                elements: {
                  avatarBox: "w-10 h-10",
                },
              }}
            >
              <UserButton.MenuItems>
                <UserButton.Link
                  label="My Jobs"
                  labelIcon={<BriefcaseBusiness size={15} />}
                  href="/myjob"
                />
                <UserButton.Link
                  label="SaveJob"
                  labelIcon={<Heart size={15} />}
                  href="/savejob"
                />
              </UserButton.MenuItems>
            </UserButton>
          </SignedIn>
        </div>
      </nav>

      {showSignIn && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50"
          onClick={handleOverClick}
        >
          <SignIn
            signUpForceRedirectUrl="/Onboarding"
            fallbackRedirectUrl="/Onboarding"
          />
        </div>
      )}
    </>
  );
};

export default Header;
