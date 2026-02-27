import { BuilderComponent, builder, useIsPreviewing } from "@builder.io/react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

builder.init("6e13f35c15ce4a01ab35b1b4e475bf48"); // <-- paste your key

export default function BuilderPage() {
  const location = useLocation();
  const [content, setContent] = useState(null);
  const isPreviewing = useIsPreviewing();

  useEffect(() => {
    builder
      .get("page", {
        userAttributes: { urlPath: location.pathname },
      })
      .promise()
      .then(setContent);
  }, [location.pathname]);

  if (!content && !isPreviewing) {
    return <div className="p-10">Page not found</div>;
  }

  return <BuilderComponent model="page" content={content} />;
}