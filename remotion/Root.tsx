import { Composition } from "remotion";
import { MyVideo } from "./MyVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MyVideo}
        durationInFrames={200} // Total project duration (60 seconds at 30fps)
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
