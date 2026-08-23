import * as admin from "firebase-admin";

const projectId = process.env.FIREBASE_PROJECT_ID;
const triviaTopicId = process.env.TRIVIA_TOPIC_ID;

if (!projectId || !triviaTopicId) {
    throw new Error("FIREBASE_PROJECT_ID and TRIVIA_TOPIC_ID are required");
}

admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    projectId,
});

const main = async () => {
    const db = admin.firestore();
    const trivias = await db.collection("trivias").get();
    const batch = db.batch();

    trivias.docs.forEach((doc) => {
        batch.update(doc.ref, {topicID: triviaTopicId});
    });

    await batch.commit();
};

main()
    .then(() => console.log("done"))
    .catch((error) => console.error(error));
