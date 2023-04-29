import * as functions from "firebase-functions";

import db from "./utils/db";


export const getDailyTrivia = functions.https.onRequest(async (req, res) => {
        //return all trivias that are daily
        try {
            const trivia = (await db.trivias.where('isDaily', '==', true).limit(1).get()).docs[0];

            //    return trivia but without isCorrect and comment in answers
            const triviaData = trivia.data();
            triviaData.answers.forEach((answer: any) => {
                    delete answer.isCorrect;
                    delete answer.comment;
                }
            );
            res.json(triviaData);
        } catch (e: any) {
            res.status(400).json(`Error: ${e.message}`);
        }
    }
);
