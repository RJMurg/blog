#import "blog/lib.typ": *
#import "blog/theme.typ": *

#show: theme
#show: article.with(
  title: "Typst Blog",
  desc: [I've been using Typst for all my docs for a while, time to finally move the blog over.],
  published: true,
  publish_date: datetime(year: 2026, month: 5, day: 19),
  tags: ("Programming",),
)

#notice[
  This post is out of date, and since its publication, the site has been rewritten to use #link("https://github.com/chinzhening/tyquire-template")[Tyquire].
  The body of this post is still mostly relevant.
]

#link("https://typst.app/home/")[Typst] is a typesetter that is commonly called a modern version of #link("https://www.latex-project.org/")[LaTeX].
Unlike Microsoft Word, Google Docs or Apple Notes, typesetters are written in standard text and all of the markup is done through functions or short-hand.

= Why Move the Blog?
#link("https://ghost.org/")[Ghost] is a great platform for blogging and content creation.
It is SUPER powerful and incredibly easy to self-host. I loved it! I've been using it since 2024.

But with Typst adding preliminary HTML support, I thought it would be really cool and kinda fun to move my blog over to it.
I used Typst most recently in my 17,000 word Final Year Project Report, a document I am immensely proud of.
So much so that I now own the semi-official #link("https://github.com/RJMurg/Neat-TU-Dublin")[TU Dublin Typst report template]!

I'm slowly moving everything I write over to Typst with standardised templates for docs,
presentations (Until I roll my own presentation software... look out PowerPoint!), and now I want to do that to my blog.

Initial manual attempts went *very* poorly,
and I accidentally ran into #link("https://www.myriad-dreamin.com/")[Myriad Dreamin's blog] when looking at Typst things and realised it is exactly what I want.

= Thank you Myriad Dreamin!

Using Typst allows me to use a language I am very familiar with as opposed to fumbling with Ghost's post writer.
It allows me to keep my blog as Source Code and change how I consume it if I ever decide to roll my own blog.

= Isn't This Just a Nothingburger?

Yeah, pretty much. I wanted to explicity thank Myriad Dreamin for open-sourcing such a lovely system that just #emph("works") out of the box,
while also explaining why my blog looks different for those curious.
