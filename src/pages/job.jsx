import { getSingleJob, updateHiringStatus } from "@/api/apijobs";
import { useUser } from "@clerk/clerk-react";
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { BarLoader } from "react-spinners";
import useFetch from "@/hooks/use-fetch";
import { Briefcase, DoorClosed, DoorOpen, MapPinIcon } from "lucide-react";
import MDEditor from "@uiw/react-md-editor";
import "../index.css";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import ApplyJobDrawer from "@/components/ui/applyjob";
import ApplicationCard from "@/components/ui/applicationCard";

const JobPage = () => {
  const { isLoaded, user } = useUser();
  const { id } = useParams();

  const {
    fn: fnJobs,
    data: job,
    loading: loadingJobs,
  } = useFetch(getSingleJob, {
    job_id: id,
  });

  const { loading: loadingHiringStatus, fn: fnHiringStatus } = useFetch(
    updateHiringStatus,
    {
      job_id: id,
    }
  );

  useEffect(() => {
    if (isLoaded) fnJobs();
  }, [isLoaded, id]);

  const handleStatusChange = async (value) => {
    const isOpen = value === "open";
    await fnHiringStatus({ isOpen });
    fnJobs();
  };

  if (!isLoaded || loadingJobs) {
    return <BarLoader className="mb-4" width={"100%"} color="#36d7b7" />;
  }

  return (
    <div className="flex flex-col gap-8 mt-5">
      <div className="flex flex-col-reverse gap-6 md:flex-row justify-between items-center">
        <h1 className="gradient-title font-extrabold pb-3 text-4xl sm:text-6xl">
          {job?.title}
        </h1>
        <img src={job?.company?.logo_url} className="h-12 mr-2" alt={job?.title} />
      </div>

      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <MapPinIcon /> {job?.location}
        </div>
        <div className="flex gap-2 items-center">
          <Briefcase /> {job?.application?.length || 0} Applicants
        </div>
        <div className="flex gap-2 items-center mr-2">
          {job?.isOpen ? (
            <>
              <DoorOpen /> Open
            </>
          ) : (
            <>
              <DoorClosed /> Closed
            </>
          )}
        </div>
      </div>

      {/* Recruiter only hiring status toggle */}
      {loadingHiringStatus && <BarLoader width={"100%"} color="#36d7b7" />}
      {job?.recruiter_id === user?.id ? (
        <Select onValueChange={handleStatusChange} value={job?.isOpen ? "open" : "close"}>
          <SelectTrigger className={`w-full ${job?.isOpen ? "bg-green-950" : "bg-red-950"}`}>
            <SelectValue placeholder={`Hiring Status (${job?.isOpen ? "open" : "closed"})`} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="close">Closed</SelectItem>
          </SelectContent>
        </Select>
      ) : (
        <div className="text-sm text-gray-400">
          Only the recruiter can change hiring status.
        </div>
      )}

      <h2 className="text-2xl sm:text-3xl font-bold">About the job</h2>
      <p className="sm:text-lg">{job?.description}</p>

      <h2 className="text-2xl sm:text-3xl font-bold">What we are looking for</h2>
      <MDEditor.Markdown
        source={job?.requirements}
        className="bg-transparent text-white bg-blue-950 sm:text-lg"
      />

      {/* Candidate job application drawer */}
      {job?.recruiter_id !== user?.id && (
        <ApplyJobDrawer
          job={job}
          user={user}
          fetchJob={fnJobs}
          applied={!!job?.application?.find((ap) => ap.candidate_id === user?.id)}
        />
      )}

      {/* Recruiter view: application list */}
      {job?.application?.length > 0 && job?.recruiter_id === user?.id && (
        <div className="flex flex-col gap-2">
          <h2 className="text-2xl sm:text-3xl font-bold">Applications</h2>

        {console.log("📦 Job applications data:", job.application)}
          {job.application.map((applications) => (  
            <ApplicationCard key={applications.id} application={applications} />

          ))}
        </div>
      )}
    </div>
  );
};

export default JobPage;
