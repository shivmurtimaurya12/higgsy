import express from "express";
import { prisma } from "./lib/prisma"
import { CreateUserSchema, CreateAvatarSchema } from "./types";
import createAvatar from './image'
import { generateVideo } from "./video";
import cors from 'cors';


const app = express();
const PORT = 8080;
app.use(cors());


app.use(express.json());

//AUTH

//Post request

app.post("/api/v1/signup", async (req, res) => {

    //data validation using zod 
    const { success, data } = CreateUserSchema.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            message: "incorrect credentials"
        })
        return;

    }

    const User = await prisma.user.create({
        data: {
            username: req.body.username,
            password: req.body.password
        }

    })
    res.json({
        id: User.id,
        username: User.username,
        password: User.password
    });
})

//Singin left for later
app.post("/api/v1/signin", async (req, res) => {
    const { success, data } = CreateUserSchema.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            message: "incorrect credentials"
        })
        return;
    }
    const { username, password } = data;
    const User = await prisma.user.findUnique({
        where: {
            username, password
        }
    });

    if (!User) {
        return res.json({ msg: "Incorrect credentials !" });
    }

    return res.json({ User });

})




//Avatar creation
app.post("/api/v1/avatar", async (req, res) => {

    //data validation using zod  
    const { success, data } = CreateAvatarSchema.safeParse(req.body);
    if (!success) {
        res.status(411).json({
            message: "incorrect"
        })
        return;
    }

    // await Promise.all([
    //       createAvatar("left side profile face")
    // ])
    const avatar = await prisma.avatar.create({
        data: {
            userId: "1",
            name: data.name
        }
    })




    return res.json({
        msg: "done !",
        avatar
    });

})



// Post  Video Creation
app.post("/api/v1/video", async (req, res) => {
    res.json({});

})


//get request
app.get("/api/v1/video/:videoId", async (req, res) => {
    res.json({});

})


app.get("/api/v1/videos", async (req, res) => {
    res.json({});

})


app.get("/api/v1/credits", async (req, res) => {
    res.json({});

})

app.get("/api/v1/models", async (req, res) => {
    res.json({});

})


app.get("/api/v1/avatar/:avatarId", async (req, res) => {

    const avatars = await prisma.avatar.findMany({
        where: {
            userId: "1",
        }
    })
    console.log(avatars);
    res.json({ avatars });
});

app.get("/api/v1/avatars", async (req, res) => {
    const avatars = await prisma.avatar.findMany({
        where: {
            userId: "1",
        }
    })
    res.json({ avatars });
});

// Video
app.post("/api/v1/video", async (req, res) => {
    await generateVideo("The video opens with a medium, eye-level shot of a beautiful man with dark hair and warm brown eyes. She wears a magnificent, high-fashion flamingo dress with layers of pink and fuchsia feathers, complemented by whimsical pink, heart-shaped sunglasses. She walks with serene confidence through the crystal-clear, shallow turquoise water of a sun-drenched lagoon. The camera slowly pulls back to a medium-wide shot, revealing the breathtaking scene as the dress's long train glides and floats gracefully on the water's surface behind her. The cinematic, dreamlike atmosphere is enhanced by the vibrant colors of the dress against the serene, minimalist landscape, capturing a moment of pure elegance and high-fashion fantasy.",
        ["https://raw.githubusercontent.com/100xdevs-bootcamp-1/higgsy/refs/heads/main/apps/backend/assets/09578560-870f-4b23-a1cb-b549aa38a23f.png",
            "https://raw.githubusercontent.com/100xdevs-bootcamp-1/higgsy/refs/heads/main/apps/backend/assets/a9d55f96-bc90-45e6-b078-7593b8bc3b11.png",
            "https://raw.githubusercontent.com/100xdevs-bootcamp-1/higgsy/refs/heads/main/apps/backend/assets/8106a04c-bed5-4ac4-94ef-970c5aee1518.png"
        ], "./output/video.mp4")
    res.json({});

})


//getting avatars GET request
app.get("/api/v1/avatars", async (req, res) => {

    const avatars = await prisma.avatar.findMany({
        where: {
            userId: "1"
        }
    })
    return res.json({ avatars });

})

app.get("/api/v1/me", async (req, res) => {

    res.json({});

})






app.listen(PORT, () => {
    console.log(`server is listening at port no:${PORT}`);
})