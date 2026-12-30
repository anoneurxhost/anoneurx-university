import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import BreadcrumbTrail from "@/components/site/BreadcrumbTrail";
import Page, { primaryButton, quietLink } from "@/components/site/Page";
import { courses } from "@/data/courses";

/** /courses/:courseId/enroll. Applications have not opened, so this page says so and offers what is open. */
const Applications = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(({ id }) => id === courseId);
  if (!course || course.soon) return <Navigate to="/courses" replace />;

  return (
    <Page className="space-y-8 pt-10">
      <BreadcrumbTrail items={[{ name: "Courses", to: "/courses" }, { name: course.title, to: `/courses/${course.id}` }, { name: "Applications" }]} />
      <h1 className="max-w-[18ch] text-balance text-5xl tracking-tight sm:text-6xl">Applications are not open yet</h1>
      <p className="max-w-[56ch] text-xl leading-relaxed">
        You can't apply for {course.title} at the moment. We will publish the date of the first intake on our home page. Until then, the Blood programming course is free and open to everyone.
      </p>
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <Link to="/courses/blood-language" className={primaryButton}>Start the Blood course <ArrowRight className="h-4 w-4" /></Link>
        <Link to="/university/contact" className={quietLink}>Ask a question</Link>
      </div>
    </Page>
  );
};

export default Applications;
