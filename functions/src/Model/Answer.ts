class Answer {
    public text: string;
    public comment: string;
    public isCorrect: boolean;

    constructor(text: string, comment: string, isCorrect: boolean) {
        this.text = text;
        this.comment = comment;
        this.isCorrect = isCorrect;
    }
}


export default Answer;
