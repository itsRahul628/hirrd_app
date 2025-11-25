import { getJobs } from "@/api/apijobs";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { BarLoader } from "react-spinners";
import JobCard from "@/components/ui/job-card";
import { getCompanies } from "@/api/apiCompanies";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectGroup,
  SelectLabel,
  SelectItem,
} from "@/components/ui/select";
import { State } from "country-state-city";



const JobListing = () => {

  const {isLoaded} = useUser();
  const [searchQuery, setSearchQuery] = useState("");
  const [location, setLocation] = useState("");
  const [company_id, setCompany_id] = useState("")
 
  const {
    fn: fnJobs,
    data: Jobs,
    loading: loadingJobs,
  } = useFetch(getJobs, {
    location,
    company_id,
    searchQuery,
  });

  const {
    fn: fnCompanies,
    data: companies,
  } = useFetch(getCompanies);

  
  useEffect(() => {
    if(isLoaded) fnCompanies();
  }, [isLoaded]);

  useEffect(() => {
    if(isLoaded) fnJobs();
  }, [isLoaded, location, company_id, searchQuery]);

  const handleSearch= (e)=>{
    e.preventDefault();
    let formData = new FormData(e.target);

    let query = formData.get("search-query");
    if(query) setSearchQuery(query);
  }

  const clearFilters = () => {
    setSearchQuery("");
    setCompany_id("");
    setLocation("");
  }

  if(!isLoaded) {
    return <BarLoader className='mb-4' width={"100%"} color="#36d7b7" />
  }

return (
  <div>
    <h1 className="gradient-title font-extrabold text-6xl sm:text-7xl text-center pb-8">
      Latest Jobs
    </h1>
    
    
    <form
  onSubmit={handleSearch}
  className="h-16 flex items-center w-[90%] mx-auto gap-3 mb-4 px-4 rounded-xl"
>
  <Input
    type="text"
    placeholder="search jobs by title..."
    name="search-query"
    className="h-11 flex-1 px-4 text-md bg-gray-900"
  />
  <Button
    type="submit"
    className="h-11 sm:w-28"
    variant="blue"
  >
    Search
  </Button>
</form>

<div className="flex flex-col sm:flex-row gap-2">
   <Select value={location} onValueChange={(value) => setLocation(value)}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Filter by location" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {State.getStatesOfCountry("IN").map(({name})=>{
            return (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
            )
          })}
          
        </SelectGroup>
      </SelectContent>
    </Select>

   <Select value={company_id} onValueChange={(value) => setCompany_id(value)}>
      <SelectTrigger className="w-[180px]">
        <SelectValue placeholder="Filter by Company" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {companies?.map(({name,id})=>{
            return (
            <SelectItem key={name} value={id}>
              {name}
            </SelectItem>
            )
          })}
          
        </SelectGroup>
      </SelectContent>
    </Select>
    <Button onClick={clearFilters} variant='destructive' className='sm:w-1/2'>
    Clear Filters
    </Button>
</div>



    {loadingJobs && (
      <BarLoader className="mt-4" width={"100%"} color="#36d7b7" />
    )}

    {loadingJobs === false && (
      <div className="mt-8 grid md:grid-cols-2 lg:grid-cols-3 mx-9">
        {Jobs?.length ? (
          Jobs.map((job) => (
            <JobCard key={job.id} job={job} 
            savedInit={job.saved?.length > 0}
            />
          ))
        ) : (
          <div>No Jobs found</div>
        )}
      </div>
    )}
    

  </div>
);
};

export default JobListing
