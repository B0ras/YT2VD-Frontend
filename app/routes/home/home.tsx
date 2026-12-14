import type { Route } from "../+types/home";
import VideoContainer from "~/components/VideoContainer/VideoContainer";
import "./home.css";
import SkeletonLoader from "~/components/VideoContainer/SkeletonLoader";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "My List" }
  ];
}


export async function clientLoader(){
    const content = []
    for (let i = 0; i < 6; i++) {
        let text = "Lorem ipsum dolor, sit amet consectetur adipisicing elit. Cumque vitae odio quos illo veritatis dicta, eum dignissimos quae tenetur repellendus, similique sequi officiis soluta nulla tempore molestiae quod earum reiciendis!"
        content.push({title: `Video No. ${i}`,description: text})        
    }
    await new Promise(resolve => setTimeout(resolve, 5000))
    return content
}


export function  HydrateFallback(){
    const content = []
    for (let i = 0; i < 10; i++) {
        content.push(<SkeletonLoader/>)        
    }
    return content
}

export default function Home({loaderData}:Route.ComponentProps) {
    return(
        <>
            {loaderData.map(item=>{
                const {title, description} = item
                return <VideoContainer title={title} description={description}/>
            })}            
        </>
    );
}
