let hobby = {
    name: "playing video games",
    isIndoor: true,
    weeklyHours: 10,
    tools: ["controller", "headset", "keyboard"],

    getHobbySummary: function () {
        return `I enjoy ${this.name}. It's an ${this.isIndoor ? "indoor" : "outdoor"} hobby. I spend about ${this.weeklyHours} hours per week on it. I play on my PC and use things like: ${this.tools.join(", ")}.`;
    }
};

console.log(hobby.getHobbySummary());