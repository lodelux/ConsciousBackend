import * as functions from "firebase-functions";

import db from "./utils/db";


export const getDailyTrivia = functions.https.onRequest(async (req, res) => {
        //return all trivias that are daily
        try {
            const trivia = (await db.trivias.where('isDaily', '==', true).limit(1).get()).docs[0];
            //    return trivia but without isCorrect and comment in answers, and adding doc id to trivia
            const triviaData = trivia.data();
            triviaData.answers.forEach((answer: any) => {
                    delete answer.isCorrect;
                    delete answer.comment;
                }
            );
            triviaData.id = trivia.id;
            res.json(triviaData);
        } catch (e: any) {
            res.status(400).json(`Error: ${e.message}`);
        }
    }
);

export const submitTriviaAnswer = functions.https.onRequest(async (req, res) => {
//    received data is {triviaId: string, answerIndex: int}

    let triviaId: string;
    let answerIndex: number;
    try {
        triviaId = req.body.triviaId;
        answerIndex = req.body.answerIndex;
    } catch (e: any) {
        res.status(400).json(`Error: invalid request`);
        return;
    }

    try {
        const trivia = (await db.trivias.doc(triviaId).get()).data();
        if (!trivia) {
            res.status(400).json(`Error: Trivia not found`);
            return;
        }

        if (trivia.answers[answerIndex].isCorrect) {
            //    TODO: add points to user
        }
        res.json(
            {
                correctAnswerIndex: trivia.answers.findIndex((answer: any) => answer.isCorrect),
                comment: trivia.answers[answerIndex].comment
            }
        );
    } catch (e: any) {
        res.status(400).json(`Error: ${e.message}`);
    }
});
