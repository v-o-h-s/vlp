import { Composition } from "remotion";
import { MyVideo } from "./MyVideo";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="MainVideo"
        component={MyVideo}
        durationInFrames={500} // Total project duration
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
