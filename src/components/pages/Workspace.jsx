import WorkspaceHero from "../views/workspace/WorkspaceHero";
import ResourceManager from "../views/workspace/ResourceManager";
import CommunityPosts from "../views/workspace/CommunityPosts";

const Workspace = () => {
  return (
    <main className="flex-grow">
      <WorkspaceHero />
      <ResourceManager />
      <CommunityPosts />
    </main>
  );
};

export default Workspace;
