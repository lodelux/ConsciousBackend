import Answer from "./Answer";

class Trivia {

    public question: string;
    public answers: Answer[];
    public topicID: String;
    public isDaily: boolean;
    id: string | undefined;

    constructor( question: string, answers: Answer[], topicID: string, isDaily: boolean) {

        this.question = question;
        this.answers = answers;
        this.topicID = topicID;
        this.isDaily = isDaily;
    }
}


export default Trivia;
