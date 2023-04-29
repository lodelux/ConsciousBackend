class Topic {
    public id: string;
    public title: string;
    public color: string;
    public imageLink: string;

    constructor( id: string, title: string, color: string, imageLink: string) {
        this.id = id;
        this.title = title;
        this.color = color;
        this.imageLink = imageLink;
    }
}

export default Topic;
