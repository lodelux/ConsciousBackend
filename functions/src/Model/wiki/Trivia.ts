import Answer from "./Answer";

class Trivia {
    public id: string;
    public question: string;
    public answers: Answer[];
    public topicID: String;
    public isDaily: boolean;

    constructor(id: string, question: string, answers: Answer[], topicID: string, isDaily: boolean) {
        this.id = id;
        this.question = question;
        this.answers = answers;
        this.topicID = topicID;
        this.isDaily = isDaily;
    }
}


export default Trivia;
