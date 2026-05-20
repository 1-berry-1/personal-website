const posts = [
    {
        title: 'The dream',
        image: './images/dreamy.jpg',
        description: 'This article is a true story, an experience that a good friend of mine went through.',
        link: 'the-dream.html'
    },

    {
        title: 'Realization',
        image: './images/dreamy.jpg',
        description: 'The next day, her family was leaving for their hometown. It was for a wedding, a happy celebration.',
        link: 'realization.html'
    },

    {
        title: 'Betrayal',
        image: './images/dreamy.jpg',
        description: 'Three weeks after the event, on one night when she was at Roshni&#39;s house',
        link: 'betrayal.html'
    },

    {
        title: 'Reflections',
        image: './images/dreamy.jpg',
        description: '\'What did I have to do to deserve this?\' was the question that kept reverberating in Aahana\'s head. ',
        link: 'reflections.html'

    }
]

const container = document.getElementById('blog-container');

posts.forEach(post => {
    container.innerHTML += `
    <div class = 'blog-pg-post'>
        <h2>${post.title}</h2>

        <img src=${post.image} width='300' height = '150' alt='image' style='margin-top:1px;margin:5px;'>

        <p>${post.description}</p>

        <a href = './articles-poems/${post.link}' class='read-more'>Read more</a>
    </div> `
})