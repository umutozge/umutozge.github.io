var store = [{
        "title": "`collatz`",
        "excerpt":"View / copy raw utils.py 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 from funcutils import proc_seq def collatz(n): \"\"\"The...","categories": [],
        "tags": [],
        "url": "/code/python/modules/collatz/",
        "teaser": null
      },{
        "title": "`funcutils`",
        "excerpt":"View / copy funcutils.py 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 33 34 35 36 37 38 39 40 def proc_seq(n, seq, alive, update, init,...","categories": [],
        "tags": ["funprog"],
        "url": "/code/python/modules/funcutils/",
        "teaser": null
      },{
        "title": "Files",
        "excerpt":"In Python, you can work with files using the built-in open() function. Below is an example of how to read from and write to a file. # Writing to a file with open(\"example.txt\", \"w\") as file: file.write(\"Hello, World!\\n\") file.write(\"This is a sample file.\\n\") # Reading from a file with open(\"example.txt\",...","categories": [],
        "tags": ["i/o"],
        "url": "/code/python/snippets/files/",
        "teaser": null
      },{
        "title": "Lists",
        "excerpt":"Construction and indexing of lists is similar to tuples: &gt;&gt;&gt; x = [1, 2, 3, 4, 5] &gt;&gt;&gt; x [1, 2, 3, 4, 5] &gt;&gt;&gt; x[0] # first element 1 &gt;&gt;&gt; x[3] # fourth element 4 &gt;&gt;&gt; x[-1] # last element 5 &gt;&gt;&gt; x[1:] # all but the first element...","categories": [],
        "tags": ["python","list"],
        "url": "/code/python/snippets/lists/",
        "teaser": null
      },{
        "title": "Plotting",
        "excerpt":"The most basic way to create plots in Python is by using the matplotlib library. Below is an example of how to create a simple line plot. import matplotlib.pyplot as plt x = [1, 2, 3, 4, 5] y = [1, 4, 9, 16, 25] plt.plot(x, y) plt.xlabel(\"X-axis\") plt.ylabel(\"Y-axis\") plt.title(\"Simple...","categories": [],
        "tags": ["python","plotting"],
        "url": "/code/python/snippets/plotting/",
        "teaser": null
      },{
        "title": "A sequence processor",
        "excerpt":"def proc_seq(n, sequencer, alive, update, init): \"\"\"Process a sequence of items. sequencer: function that produces the next item in the sequence alive: function that tests whether to continue processing update: function that updates the state init: initial state &gt;&gt;&gt; def sequencer(n): return n - 1 &gt;&gt;&gt; def alive(n): return n...","categories": [],
        "tags": ["funprog"],
        "url": "/code/python/snippets/proc_seq/",
        "teaser": null
      },{
        "title": "Python project setup",
        "excerpt":"First make sure that you have uv on your system. If you don’t have it, see this for installation instructions for your system. For very simple tasks, mkdir my_project cd my_project uv init --no-package uv python pin 3.13 uv add --dev pyright ruff This will create a file named main.py...","categories": [],
        "tags": [],
        "url": "/code/python/snippets/pyproject/",
        "teaser": null
      },{
        "title": "Randomization",
        "excerpt":"There are two relevant modules. random is for basic general purpose randomization; numpy.random is for more advanced randomization for scientific computing, statistics, machine learning, etc. Generate random integer: random.randint(a,b) # Returns a random integer in the range [a,b], # including both end points. Basic random choice: random.choice(seq) # Choose a...","categories": [],
        "tags": [],
        "url": "/code/python/snippets/randomization/",
        "teaser": null
      },{
        "title": "Scientific computing",
        "excerpt":"math At the stage where we work with simple lists rather than tensors, using built-in math module is often sufficient for basic mathematical operations. from math import exp, log, sqrt and, so on. These are not vectorized functions, therefore you need to do the mapping of a list of values...","categories": [],
        "tags": ["numerical","scientific"],
        "url": "/code/python/snippets/scientific/",
        "teaser": null
      },{
        "title": "Sorting",
        "excerpt":"Basic non-mutating sorting is done with the built-in sorted() function: numbers = [5, 2, 9, 1, 5, 6] sorted_numbers = sorted(numbers) print(sorted_numbers) # Output: [1, 2, 5, 5, 6, 9] If you have a more complex data structure that you need to sort, you can handle it with the key...","categories": [],
        "tags": ["python","sorting"],
        "url": "/code/python/snippets/sorting/",
        "teaser": null
      },{
        "title": "Strings",
        "excerpt":"Strings in Python are sequences of characters and come with a variety of built-in methods for manipulation and analysis. Here are some common operations: # Creating a string my_string = \"Hello, World!\" # Accessing characters first_char = my_string[0] # 'H' last_char = my_string[-1] # '!' # Slicing substring = my_string[0:5]...","categories": [],
        "tags": ["python","strings"],
        "url": "/code/python/snippets/strings/",
        "teaser": null
      },{
        "title": "Tokenization",
        "excerpt":"The simplest built-in tokenization method in Python is the split() method, which splits a string into words based on whitespace. text = \"Ali ile Ayşe okula gitti. Sonra eve döndüler.\" words = text.split() print(words) # ['Ali', 'ile', 'Ayşe', 'okula', 'gitti', '.', 'Sonra', 'eve', 'döndüler', '.'] Tokenization with NLTK import nltk...","categories": [],
        "tags": ["strings","language"],
        "url": "/code/python/snippets/tokenization/",
        "teaser": null
      },{
        "title": "Tuples",
        "excerpt":"A tuple is an immutable ordered sequence. It can contain items of any type, including tuples themselves. Another sequence data structure is the list. Tuples and lists have some impoartant differences. Tuples are generally advised to be used for heterogenous (items of different types) and fixed-length data (RGB coordinates, or...","categories": [],
        "tags": ["python","tuple"],
        "url": "/code/python/snippets/tuples/",
        "teaser": null
      },{
        "title": "Introduction",
        "excerpt":"Your text, custom theorem blocks, and exercises go here. Define a function takewhile(alive, seq) that takes elements from the front of the sequence seq as long as the predicate function alive returns True. The function should return a new list containing the taken elements. Also define the dropwhile(alive, seq) variant...","categories": [],
        "tags": [],
        "url": "/csbook/01-intro/",
        "teaser": null
      },{
        "title": "COGS 502 Quiz",
        "excerpt":"[2pt] You roll a 6-sided dice once; only if the outcome is even, you roll it for a second time. What is the probability that you roll a 6 on the second roll? [2pts] A six-sided die is loaded in a way that each even face is twice as likely...","categories": [],
        "tags": [],
        "url": "/exams/2026-02-26-502-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-03-05-502-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-03-12-502-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-03-18-543-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-03-26-502-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-04-02-502-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-04-16-502-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-04-29-543-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-04-30-502-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-05-07-502-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-05-20-543-quiz/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-05-21-502-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-06-03-543-quiz/",
        "teaser": null
      },{
        "title": "543 Final",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-06-10-543-final/",
        "teaser": null
      },{
        "title": "502 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-06-04-502-quiz/",
        "teaser": null
      },{
        "title": "502 Final",
        "excerpt":"Given a set \\(A\\), a partition of \\(A\\) is a set of sets \\(\\{A_1, A_2, \\ldots, A_k\\}\\) such that, \\(\\bigcup_{i=1}^k A_i = A\\) and \\(A_i \\cap A_j = \\emptyset\\) for all \\(i \\neq j\\). Define a function random_partition(s) that takes a set s and returns a random partition of it....","categories": [],
        "tags": [],
        "url": "/exams/2026-06-11-502-final/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-10-19-501-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-10-26-501-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-10-27-543-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-11-02-501-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-11-09-501-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-11-16-501-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-11-24-543-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-11-30-501-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":"               @@item       eg-model-prof@@          ","categories": [],
        "tags": [],
        "url": "/exams/2026-12-01-543-quiz/",
        "teaser": null
      },{
        "title": "543 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-12-08-543-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-12-07-501-quiz/",
        "teaser": null
      },{
        "title": "501 Quiz",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/exams/2026-12-14-501-quiz/",
        "teaser": null
      },{
        "title": "Basic probability",
        "excerpt":"Define flip(p) that returns True with probability p and False with probability (1-p). The only built-in you can use is random.random: &gt;&gt;&gt; import random &gt;&gt;&gt; random.random() # returns a number in [0,1) 0.4013560344771465 which returns a uniformly distributed number in the interval [0,1). You cannot specify any parameters to random.random()....","categories": [],
        "tags": ["probability"],
        "url": "/exercises/basic-probability/",
        "teaser": null
      },{
        "title": "CCG",
        "excerpt":"Here is a basic lexicon: Let \\(\\sysm{G}\\) be an abbreviation for \\(\\sysm{(S\\fs(S\\bs NP))}\\) \\[\\begin{align} \\textit{donkey} &amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.donkey'x} &amp;::&amp; et\\\\ \\textit{student}&amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.student'x} &amp;::&amp; et\\\\ \\textit{John} &amp;:=&amp; \\sysm{S\\fs(S\\bs NP)} &amp;:&amp; \\sysm{\\lam p.p\\cnct{}john'} &amp;::&amp; ett\\\\ \\quad \\nonumber\\\\ \\textit{sleeps} &amp;:=&amp; \\sysm{S\\bs NP} &amp;:&amp; \\sysm{\\lam x.sleeps'x} &amp;::&amp; et\\\\ \\textit{walk(s)}...","categories": [],
        "tags": ["language"],
        "url": "/exercises/ccg/",
        "teaser": null
      },{
        "title": "Counting",
        "excerpt":"How many positive integers are there less than 1000000 (a million), such that: its digits are all distinct; it is even; have exactly 3 identical digits. Handle each condition independently. 🗝️ How many ways are there for eight men and five women to stand in a line so that no...","categories": [],
        "tags": ["counting"],
        "url": "/exercises/combinatorics/",
        "teaser": null
      },{
        "title": "First-order logic",
        "excerpt":"\\(\\mathcal{M} = \\langle E, \\{0,1\\}, \\lexf\\rangle\\) with domain: \\[\\begin{align*} E &amp;= \\{a,b,c,d,e\\}\\\\ \\lexf(\\con{anna}) &amp;= a\\\\ \\lexf(\\con{ben}) &amp;= b\\\\ \\lexf(\\con{cara}) &amp;= c\\\\ \\lexf(\\con{student}) &amp;= \\{a,b\\}\\\\ \\lexf(\\con{linguist}) &amp;= \\{b,c\\}\\\\ \\lexf(\\con{book}) &amp;= \\{d,e\\}\\\\ \\lexf(\\con{admire}) &amp;= \\{(a,b),(b,c),(c,d)\\}\\\\ \\lexf(\\con{read}) &amp;= \\{(a,d),(b,e),(c,d),(a,e)\\}\\\\ \\lexf(\\con{recommend}) &amp;= \\{(a,d),(c,a),(c,d)\\}\\\\ \\end{align*}\\] Environment: \\[\\begin{align*} g=\\lbrace (x,a), (y,b)\\rbrace \\end{align*}\\] State whether each atomic...","categories": [],
        "tags": ["language","semantics","logic"],
        "url": "/exercises/first-order-logic/",
        "teaser": null
      },{
        "title": "First steps",
        "excerpt":"Convert a given nonnegative integer representing seconds into minutes and seconds. Use % and // operators in your solution. 🗝️ Given an integer print whether its “Negative”, “Positive” or “Zero”. Use if, elif and else in your solution. 🗝️ Take two arguments. First is a float and the second is...","categories": [],
        "tags": ["programming"],
        "url": "/exercises/firststeps/",
        "teaser": null
      },{
        "title": "First-order logic (semantics)",
        "excerpt":"Notation: Constants carry a prime: \\(\\mathit{student}'\\), \\(\\mathit{read}'\\), \\(a'\\). Variables are single characters: \\(x, y, z\\). Application is Montagovian and left-associative, so \\(\\mathit{read}'yx\\) abbreviates \\(((\\mathit{read}'\\,y)\\,x)\\). Arguments are in reverse order: the object comes first and the subject last. So \\(\\mathit{like}'yx\\) means “\\(x\\) likes \\(y\\)”. A dot marks the scope of a...","categories": [],
        "tags": ["language","semantics","logic"],
        "url": "/exercises/fol-semantics/",
        "teaser": null
      },{
        "title": "Higher-order functions",
        "excerpt":"Define a function apply_twice that takes a function f and a value x, and returns the result of applying f to x two times. def sqr(x): return x * x def apply_twice(f, x): \"\"\"apply f to x twice. &gt;&gt;&gt; apply_twice(sqr, 3) 81 \"\"\" Define a function applier that applies a...","categories": [],
        "tags": ["python","funprog"],
        "url": "/exercises/higher-order-functions/",
        "teaser": null
      },{
        "title": "Iteration",
        "excerpt":"The factorial function is defined over the non-negative integers as:1 \\[n! = \\begin{cases} 1, &amp; \\text{if } n = 0;\\\\ n \\times (n - 1)!, &amp; \\text{if } n &gt; 0. \\end{cases}\\] Define a function that computes the factorial of a given non-negative integer \\(n\\) using iteration by while. def...","categories": [],
        "tags": ["python","iteration","programming"],
        "url": "/exercises/iteration/",
        "teaser": null
      },{
        "title": "Lambda calculus",
        "excerpt":"Remember that application associates to left, \\(a\\, b\\, c\\) means \\(((a b) c)\\); and stacked lambdas associate to right, \\((\\lambda x\\lambda y. x\\,y\\,y)\\) means \\((\\lambda x.(\\lambda y. x\\,y\\,y))\\). Restore the parentheses and dots in the following: \\(\\lambda f \\lambda g \\lambda h \\lambda x.(f(g(h x)))\\) \\(xxxx\\) \\(\\lambda x.x\\lambda y.y\\) \\(\\lambda...","categories": [],
        "tags": ["language","semantics"],
        "url": "/exercises/lambda-calculus/",
        "teaser": null
      },{
        "title": "Linear Algebra",
        "excerpt":"Define a function dot_product(v, w) that takes two equal-length lists of numbers v and w and returns their dot product. Criteria The dot product is defined as the sum of the products of the corresponding elements of the two sequences. For example, the dot product of [1, 2, 3] and...","categories": [],
        "tags": ["linear algebra"],
        "url": "/exercises/linalg/",
        "teaser": null
      },{
        "title": "Basic number theory",
        "excerpt":"Prove the following: Theorem (Some properties of divisibility) Let \\(a,b,c \\in \\mathbb{Z}\\) and \\(a \\neq 0\\). Then: i. if \\(a \\mid b\\) and \\(a \\mid c\\), then \\(a \\mid (b+c)\\); ii. if \\(a \\mid b\\), then \\(a \\mid kb\\) for any integer \\(k\\); iii. if \\(a \\mid b\\) and \\(b...","categories": [],
        "tags": ["discrete","proof","number theory"],
        "url": "/exercises/numbers/",
        "teaser": null
      },{
        "title": "Peano Arithmetic",
        "excerpt":"How many natural numbers are there? In one sense, there are infinitely many of them. In this sense we think in particular objects like \\(1,2,3,\\ldots\\). In another, more abstract, sense, number is a concept rather than a collection of entities. If you insist on concreteness, then it can be said...","categories": [],
        "tags": ["discrete","number theory","recursion","typing"],
        "url": "/exercises/peano-arithmetic/",
        "teaser": null
      },{
        "title": "Phrase Structure Grammars",
        "excerpt":"In some of the exercises below you are asked to use the Python module nltk to build and use phrase structure grammars. All necessary modules and helpers can be obtained via coursepy. You can directly use nltk itself if you like. The imports needed: from coursepy.lang.parsing import make_parser, make_cfg Here...","categories": [],
        "tags": ["language","parsing","grammar"],
        "url": "/exercises/psg/",
        "teaser": null
      },{
        "title": "Basic Recursion",
        "excerpt":"Given an item and a sequence, tell whether the item is in the sequence or not. Use recursion. 🗝️ Find the length of a given sequence. Use recursion. 🗝️ Given a possibly nested sequence and an item, count the occurrences of the item in the sequence. For instance given, [1,...","categories": [],
        "tags": ["recursion"],
        "url": "/exercises/recursion/",
        "teaser": null
      },{
        "title": "Sequence operations",
        "excerpt":"In the following exercises, you can treat sequences as lists or tuples, unless explicitly stated otherwise. Define a function mysum(seq) that returns the sum of all numbers in the list seq. def mysum(seq): \"\"\"Return the sum of all numbers in seq. In: seq - a sequnce of summable items Out:...","categories": [],
        "tags": ["python","sequence","lists","tuples"],
        "url": "/exercises/sequence-operations/",
        "teaser": null
      },{
        "title": "Sets",
        "excerpt":"Unless otherwise specified, you may use Python lists to represent sets. Given a set \\(A\\), the powerset of \\(A\\), denoted by \\(\\mathcal{P}(A)\\), is the set of all subsets of \\(A\\). Given a set of items provided as a list, write a function that returns the power set of the given...","categories": [],
        "tags": ["sets"],
        "url": "/exercises/sets/",
        "teaser": null
      },{
        "title": "Zipf's Law",
        "excerpt":"Assume we have a collection of texts (corpus) with \\(n\\) words. We pair each unique word \\(w\\) with its frequency of occurrence in the corpus, designated as \\(f(w)\\). The rank \\(r(w)\\) of a word \\(w\\), with \\(1 \\leq r(w) \\leq n\\) is defined as its position in the list of...","categories": [],
        "tags": ["probability","language"],
        "url": "/exercises/zipfs-law/",
        "teaser": null
      },{
        "title": "Functional application notation",
        "excerpt":"Given a function \\(f\\) and an argument \\(a\\), \\(f(a)\\) will be notated as \\((f\\cnct a)\\). Parentheses will be eliminated in a left associative fashion.  ","categories": [],
        "tags": [],
        "url": "/items/df-app-notation/",
        "teaser": null
      },{
        "title": "Characteristic function",
        "excerpt":"For every set \\(A\\), there exists a unique function \\(f_A\\), called the characteristic function of \\(A\\), defined as follows:   \\[f_A(x) = \\begin{cases} 1,  \\text{ if } x \\in A \\\\ 0,  \\text{ otherwise } \\end{cases}\\] ","categories": [],
        "tags": [],
        "url": "/items/df-char-func/",
        "teaser": null
      },{
        "title": "Currying",
        "excerpt":"Given any \\(n-1\\) place function \\(f: A_1 \\times A_2\\times, \\ldots, \\times A_{n-1} \\mapsto A_n\\), with \\(n&gt;1\\), there exists a function, \\[g:(A_1 \\mapsto (A_2 \\mapsto\\ldots(A_{n-1}\\mapsto A_n)\\ldots)) \\nonumber\\] such that for any, \\((x_1,x_2,\\dots,x_{n-1})\\in A_1 \\times A_2 \\times, \\ldots, \\times A_{n-1}\\), \\[f(x_1,x_2,\\dots,x_{n-1}) = g(x_1)(x_2)\\ldots(x_{n-1})\\nonumber\\] The function \\(g\\) is called the curried version of...","categories": [],
        "tags": [],
        "url": "/items/df-currying/",
        "teaser": null
      },{
        "title": "Set exponents",
        "excerpt":"Given two sets \\(A\\) and \\(B\\), \\(B^A\\) denotes the set of all possible functions from \\(A\\) to \\(B\\).1                    The notation is motivated by the fact that given two sets \\(X\\) and \\(Y\\) with cardinalities \\(m\\) and \\(n\\), respectively. There exists \\(n^m\\) functions from \\(X\\) to \\(Y\\). &#8617;           ","categories": [],
        "tags": [],
        "url": "/items/df-funcset/",
        "teaser": null
      },{
        "title": "Environment extension",
        "excerpt":"Given an environment \\(g\\), a variable \\(x\\), and a constant \\(c\\), an extension of \\(g\\) is the function denoted as \\(\\fnex{g}{x}{c}\\) which is exactly like \\(g\\) possibly except that it maps \\(x\\) to \\(c\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-mt-env-ext/",
        "teaser": null
      },{
        "title": "Semantics of L",
        "excerpt":"\\(\\interpp{\\alpha} = g(\\alpha)\\), if \\(\\alpha \\in V\\) \\(\\interpp{\\alpha} = I(\\alpha)\\), if \\(\\alpha \\in C \\cup K\\) \\( \\interpp{(\\alpha\\beta)} = \\interpp{\\alpha}(\\interpp{\\beta}) \\) \\(\\interpp{(\\forall \\alpha_{\\pi} \\beta)} = 1\\) iff for all \\(d \\in D_{\\pi}\\), \\(\\interp{\\beta}_{\\mathcal{M},\\fnex{g}{\\alpha}{d}} = 1\\) \\(\\interpp{(\\exists \\alpha_{\\pi} \\beta)} = 1\\) iff there is at least one \\(d \\in D_{\\pi}\\), \\(\\interp{\\beta}_{\\mathcal{M},\\fnex{g}{\\alpha}{d}}...","categories": [],
        "tags": [],
        "url": "/items/df-mt-l0-sem/",
        "teaser": null
      },{
        "title": "The language of LFs (syntax)",
        "excerpt":"Given the sets \\(C\\), \\(K\\), \\(V\\) be the sets of typed non-logical constants, logical constants, and variables, respectively, the language \\(L\\) is the smallest set such that: \\(C\\cup K\\cup V \\subseteq L\\) (atoms). If \\(\\pi_{(\\alpha\\beta)}, \\sigma_{\\alpha} \\in L\\), then \\((\\pi\\sigma)_\\beta \\in L\\) (function application). If \\(\\pi_\\beta \\in L\\) and \\(\\chi_\\alpha...","categories": [],
        "tags": [],
        "url": "/items/df-mt-l0/",
        "teaser": null
      },{
        "title": "Partition",
        "excerpt":"Given a set \\(A\\), a partition of \\(A\\) is a set of sets \\(\\{A_1, A_2, \\ldots, A_k\\}\\) such that, \\(\\bigcup_{i=1}^k A_i = A\\) and \\(A_i \\cap A_j = \\emptyset\\) for all \\(i \\neq j\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-partition/",
        "teaser": null
      },{
        "title": "Meaning of an LF sentence",
        "excerpt":"Given a language \\(L = (C\\cup V,r)\\) (with constants \\(C\\) each from the set of types \\(\\tau\\) and variables \\(V\\)), domains \\(D_e, D_t\\), and a \\(t\\) type expression \\(\\psi \\in L\\), the meaning of \\(\\psi\\), denoted by \\(\\interp{\\psi}\\), is the set of models, \\[\\lbrace \\mathcal{M} | \\exists I. I \\in...","categories": [],
        "tags": [],
        "url": "/items/df-proposition-semantics/",
        "teaser": null
      },{
        "title": "Type lookup",
        "excerpt":"Given a language \\(L=(B,r)\\), the function \\(\\mathrm{typ}: B \\mapsto T\\) maps the basic expressions \\(B\\) to their semantic types in the set of semantic types \\(T\\) ().  ","categories": [],
        "tags": [],
        "url": "/items/df-sem-type-lookup/",
        "teaser": null
      },{
        "title": "Semantic types",
        "excerpt":"Let \\(A\\) be the set of basic semantic types, the set \\(T\\) of semantic types is the smallest set such that,      \\(A\\subset T\\)   If \\(t_1, t_2\\in T\\) , then \\((t_1t_2)\\in T\\)  ","categories": [],
        "tags": [],
        "url": "/items/df-sem-types/",
        "teaser": null
      },{
        "title": "Semantic objects",
        "excerpt":"Let \\(E = \\lbrace e_1,e_2,\\ldots\\rbrace\\) be a set of individuals.1 The set of semantic objects \\(O\\) is the smallest set such that, \\(E\\subseteq O\\); \\(\\emptyset\\in O\\); If \\(\\omega\\in O\\), then so is \\(\\lbrace \\omega \\rbrace\\); If \\(\\omega_1,\\omega_2,\\ldots,\\omega_k\\in O\\) with \\(k &gt; 1\\), then so are \\(\\lbrace\\omega_1,\\omega_2,\\ldots,\\omega_k\\rbrace\\) and \\((\\omega_1,\\omega_2,\\ldots,\\omega_k)\\). “Individual” is...","categories": [],
        "tags": [],
        "url": "/items/df-semantic-objects-stage/",
        "teaser": null
      },{
        "title": "The unvierse of semantic objects",
        "excerpt":"A universe of semantic objects \\(U\\) is constructed on the basis of an infinite set \\(E\\) of individuals,1 and the set \\(T= \\lbrace 0, 1\\rbrace\\)2 disjoint with \\(E\\) as follows, \\(U_0 = E \\cup T\\); \\(U_{n+1} = U_n \\cup \\mathcal{P}(U_n) \\cup \\lbrace\\langle x_1, x_2,\\ldots,x_k\\rangle\\mid k \\geq 2 \\text{ and }...","categories": [],
        "tags": [],
        "url": "/items/df-semantic-objects/",
        "teaser": null
      },{
        "title": "Semantic model",
        "excerpt":"A model \\(\\mathcal{M}\\) for a language \\(L= (B, r, \\mathrm{typ})\\) is a triple \\((D_e,D_t, I)\\) where \\(D_e\\) is the domain of individuals (type \\(e\\)),1 \\(D_t\\) is the domain of truth values (type \\(t\\)), usually \\(\\lbrace 0,1\\rbrace\\) or \\(\\lbrace \\bot,\\top\\rbrace\\), \\(I\\) is a function (dictionary) that maps the set \\(B\\) of...","categories": [],
        "tags": [],
        "url": "/items/df-semantic-model/",
        "teaser": null
      },{
        "title": "Standard deck of 52",
        "excerpt":"A standard deck has 52 cards, divided into 4 suits (hearts ♥️, diamonds ♦️, clubs ♣️, spades ♠️), each with 13 ranks (A(ce), 2, …, 10, J(ack), Q(ueen), K(ing)). The cards J, Q, and K are called face cards. Suits are broken into two colors: red and black. Each color...","categories": [],
        "tags": [],
        "url": "/items/df-standard-deck/",
        "teaser": null
      },{
        "title": "True set of a boolean function",
        "excerpt":"Given any boolean function \\(f: A \\mapsto \\lbrace 0,1\\rbrace\\),  \\(\\mathrm{tset}(f) = \\lbrace a\\in A\\mid f(a) = 1 \\rbrace\\) is called the true set of \\(f\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-true-set/",
        "teaser": null
      },{
        "title": "Type domains",
        "excerpt":"The function \\(\\mathrm{dom}: T \\mapsto O\\), where \\(T\\) is the set of semantic types () and \\(O\\) the set of semantic values (), is defined as,      \\(\\mathrm{dom}(\\tau)=D_\\tau\\), for \\(\\tau \\in \\lbrace e, t\\rbrace\\),   \\(\\mathrm{dom}(\\smtyp{\\alpha}{\\beta})=\\mathrm{dom}(\\beta)^{\\mathrm{dom}(\\alpha)}\\), for \\(\\alpha,\\beta \\in T\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-type-domains/",
        "teaser": null
      },{
        "title": "Typed language",
        "excerpt":"A typed language \\(L\\) is a triple \\((B,r,\\mathrm{typ}\\) where;     \\(B\\) is the set of basic expressions of \\(L\\);   \\(r\\) the set of production rules of \\(L\\);   \\(\\mathrm{typ}: B \\mapsto T\\) is a function that maps \\(B\\) to the set of semantic types \\(T\\) ().  ","categories": [],
        "tags": [],
        "url": "/items/df-typed-lang/",
        "teaser": null
      },{
        "title": "Dot product",
        "excerpt":"The dot product of two vectors $u$ and $v$ in $\\mathbb{R}^n$ is defined as:   \\[u \\cdot v = u_{1}v_{1} + \\dots + u_{n}v_{n}.\\]  Another common notation for the dot product is \\(\\langle u, v \\rangle\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-dot-product/",
        "teaser": null
      },{
        "title": "Matrix addition",
        "excerpt":"Let \\(\\mathbf{A}\\) and \\(\\mathbf{B}\\) be two \\(m \\times n\\) matrices. The sum of \\(\\mathbf{A}\\) and \\(\\mathbf{B}\\), denoted by \\(\\mathbf{A} + \\mathbf{B}\\), is the \\(m \\times n\\) matrix defined by,   \\[(\\mathbf{A} + \\mathbf{B})_{i,j} = \\mathbf{A}_{i,j} + \\mathbf{B}_{i,j}, \\quad 1 \\leq i \\leq m, \\quad 1 \\leq j \\leq n\\] ","categories": [],
        "tags": [],
        "url": "/items/df-matrix-add/",
        "teaser": null
      },{
        "title": "Identity matrix",
        "excerpt":"Let \\(\\mathbf{I}_n\\) be the \\(n \\times n\\) matrix defined by, \\[\\mathbf{I}_n = \\begin{bmatrix} 1 &amp; 0 &amp; 0 &amp; \\cdots &amp; 0 \\\\ 0 &amp; 1 &amp; 0 &amp; \\cdots &amp; 0 \\\\ 0 &amp; 0 &amp; 1 &amp; \\cdots &amp; 0 \\\\ \\vdots &amp; \\vdots &amp; \\vdots &amp; \\ddots...","categories": [],
        "tags": [],
        "url": "/items/df-matrix-id/",
        "teaser": null
      },{
        "title": "Matrix multiplication",
        "excerpt":"Let \\(\\mathbf{A}\\) be an \\(m \\times n\\) matrix and \\(\\mathbf{B}\\) be an \\(n \\times p\\) matrix. The product of \\(\\mathbf{A}\\) and \\(\\mathbf{B}\\), denoted by \\(\\mathbf{AB}\\), is the \\(m \\times p\\) matrix defined by,   \\[[\\mathbf{AB}]_{i,j} = \\sum_{r=1}^{n} a_{i,r}b_{r,j}, \\quad 1 \\leq i \\leq m, \\quad 1 \\leq j \\leq p\\nonumber\\] ","categories": [],
        "tags": [],
        "url": "/items/df-matrix-mul/",
        "teaser": null
      },{
        "title": "Transpose of a matrix",
        "excerpt":"Let \\(\\mathbf{A}\\) be an \\(m \\times n\\) matrix. The transpose of \\(\\mathbf{A}\\), denoted by \\(\\mathbf{A}^{\\mathrm{T}}\\), is the \\(n \\times m\\) matrix defined by,   \\[\\left(\\mathbf{A}^{\\mathrm{T}}\\right)_{i,j} = \\mathbf{A}_{j,i}\\] ","categories": [],
        "tags": [],
        "url": "/items/df-matrix-trans/",
        "teaser": null
      },{
        "title": "Properties of a norm function",
        "excerpt":"   Non-negativity: \\(\\|x\\| \\ge 0\\).   Zero only at the zero vector: \\(\\|x\\| = 0\\) exactly when \\(x=0\\).   Homogeneity: \\(\\|a x\\| = \\lvert a\\rvert \\,\\|x\\|\\) for any scalar \\(a\\).   Triangle inequality: \\(\\|x+y\\| \\le \\|x\\| + \\|y\\|\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-norm-function/",
        "teaser": null
      },{
        "title": "Addition",
        "excerpt":"   \\(\\forall x. x+0=x\\).   \\(\\forall x,y. x+s(y) = s(x + y)\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-addition/",
        "teaser": null
      },{
        "title": "Multiplication",
        "excerpt":"   \\(\\forall x. x\\cdot 0=x\\).   \\(\\forall x,y. x\\cdot s(y) = x\\cdot y + x\\).  ","categories": [],
        "tags": [],
        "url": "/items/df-multiplication/",
        "teaser": null
      },{
        "title": "The Peano type",
        "excerpt":"A Python object p is of type peano if,     it is None, or,   it is a 1-tuple whose sole member is of peano type.  ","categories": [],
        "tags": [],
        "url": "/items/df-peano-type/",
        "teaser": null
      },{
        "title": "Conditional independence",
        "excerpt":"Given three events \\(A\\), \\(B\\), and \\(C\\), we say that \\(A\\) and \\(B\\) are conditionally independent given \\(C\\) if the occurrence of one event does not affect the probability of the other event occurring, given that \\(C\\) has occurred. This can be expressed mathematically as: \\[P(A \\cap B \\given C)...","categories": [],
        "tags": [],
        "url": "/items/df-cond-ind/",
        "teaser": null
      },{
        "title": "Conditional probability",
        "excerpt":"The conditional probability of an event \\(A\\) given an event \\(B\\) is the probability of \\(A\\) occurring given that \\(B\\) has occurred. It is denoted as \\(P(A\\given B)\\) and can be calculated using the formula:   \\[P(A\\given B) = \\frac{P(A \\cap B)}{P(B)}\\] ","categories": [],
        "tags": [],
        "url": "/items/df-cond-prob/",
        "teaser": null
      },{
        "title": "A simple model",
        "excerpt":"\\(M = \\langle E,\\lbrace 0, 1\\rbrace, \\mathrm{lex}\\rangle\\) with domain:   \\[\\begin{align*} \\begin{aligned} E &amp;= \\{a,b,c,d,e\\}\\\\ \\mathrm{lex}(\\sign{John}) &amp;= a\\\\ \\mathrm{lex}(\\sign{Mary}) &amp;= c\\\\ \\mathrm{lex}(\\sign{loves}) &amp;= \\lbrace (a,b), (c,a), (c,c)\\rbrace\\ \\end{aligned} \\end{align*}\\] ","categories": [],
        "tags": [],
        "url": "/items/eg-model-jlm/",
        "teaser": null
      },{
        "title": "A simple model",
        "excerpt":"Domain \\(D = \\{a, b, c, p, q\\}\\) where \\(a\\) = Ayşe, \\(b\\) = Burak, \\(c\\) = Can, \\(p\\) = a novel, \\(q\\) = a dictionary. The individual constants \\(a', b', c', p', q'\\) denote \\(a, b, c, p, q\\) respectively. Constant Meaning Extension in \\(\\mathcal{M}\\) \\(\\mathit{student}'\\) is a student...","categories": [],
        "tags": [],
        "url": "/items/eg-model-prof/",
        "teaser": null
      },{
        "title": "A simple model",
        "excerpt":"\\(\\mathcal{M} = \\langle E, \\{0,1\\}, \\lexf\\rangle\\) with domain:   \\[\\begin{align*} E &amp;= \\{a,b,c,d,e\\}\\\\ \\lexf(\\con{anna}) &amp;= a\\\\ \\lexf(\\con{ben}) &amp;= b\\\\ \\lexf(\\con{cara}) &amp;= c\\\\ \\lexf(\\con{student}) &amp;= \\{a,b\\}\\\\ \\lexf(\\con{linguist}) &amp;= \\{b,c\\}\\\\ \\lexf(\\con{book}) &amp;= \\{d,e\\}\\\\ \\lexf(\\con{admire}) &amp;= \\{(a,b),(b,c),(c,d)\\}\\\\ \\lexf(\\con{read}) &amp;= \\{(a,d),(b,e),(c,d),(a,e)\\}\\\\ \\lexf(\\con{recommend}) &amp;= \\{(a,d),(c,a),(c,d)\\}\\\\ \\end{align*}\\]  Environment:   \\[\\begin{align*} g=\\lbrace (x,a), (y,b)\\rbrace \\end{align*}\\] ","categories": [],
        "tags": [],
        "url": "/items/eg-simple-model/",
        "teaser": null
      },{
        "title": "Ace each",
        "excerpt":"A well-shuffled 52-card deck is dealt to 4 players. Find the probability that each of the players gets an ace.  ","categories": [],
        "tags": [],
        "url": "/items/ex-ace-each/",
        "teaser": null
      },{
        "title": "Count sentences",
        "excerpt":"How many 6-word sentences can be made using each of the 26 letters of the alphabet exactly once? A word is defined as a nonempty (possibly jibberish) sequence of letters.  ","categories": [],
        "tags": [],
        "url": "/items/ex-count-sentences/",
        "teaser": null
      },{
        "title": "Counting integers",
        "excerpt":"How many positive integers are there less than 1000000 (a million), such that:      its digits are all distinct;   it is even;   have exactly 3 identical digits.   Handle each condition independently.  ","categories": [],
        "tags": [],
        "url": "/items/ex-counting-integers/",
        "teaser": null
      },{
        "title": "Curriculum",
        "excerpt":"An academic department offers 8 lower level courses: \\(\\lbrace L_1, L_2,\\ldots, L_8\\rbrace\\) and 10 higher level courses: \\(\\lbrace H_1, H_2,\\ldots, H_{10}\\rbrace\\). A valid curriculum consists of 4 lower level courses. and 3 higher level courses. How many different curricula are possible? Suppose that \\(\\lbrace H_1, \\ldots, H_5\\rbrace\\) have \\(L_1\\) as...","categories": [],
        "tags": [],
        "url": "/items/ex-curriculum/",
        "teaser": null
      },{
        "title": "Lemons",
        "excerpt":"A parking lot contains 100 cars, \\(k\\) of which happen to be lemons (=in a bad unreliable condition). We select \\(m\\) of these cars at random and take them for a test drive. Find the probability that \\(n\\) of the cars tested turn out to be lemons.  ","categories": [],
        "tags": [],
        "url": "/items/ex-lemons/",
        "teaser": null
      },{
        "title": "Men and women",
        "excerpt":"How many ways are there for eight men and five women to stand in a line so that no two women stand next to each other?   Interpret “way” in two different ways:      Number of sequences of people.   Number of arrangements of people; e.g. ‘WMMW…’, ‘MWM…’, etc.  ","categories": [],
        "tags": [],
        "url": "/items/ex-men-women/",
        "teaser": null
      },{
        "title": "Ninety students",
        "excerpt":"Ninety students, including Joe and Jane, are to be split into three classes of equal size, and this is to be done at random. What is the probability that Joe and Jane end up in the same class?  ","categories": [],
        "tags": [],
        "url": "/items/ex-ninety-students/",
        "teaser": null
      },{
        "title": "Top seven",
        "excerpt":"We draw the top 7 cards from a well-shuffled standard 52-card deck. Find the probability that: The 7 cards include exactly 3 aces. The 7 cards include exactly 2 kings. The probability that the 7 cards include exactly 3 aces. or exactly 2 kings, or both. Check here the definiton...","categories": [],
        "tags": [],
        "url": "/items/ex-top-seven/",
        "teaser": null
      },{
        "title": "Grammar for arithmetic",
        "excerpt":"Consider simple arithmetic expressions involving addition and multiplication, such as: 3 + 4 3 + 4 * 2 ( 3 + 4 ) * 2 Write a CFG over the terminals \\(\\lbrace +, *, (, ),2,3,4\\)} that generates such expressions. Your grammar should assign more than one phrase structure to...","categories": [],
        "tags": [],
        "url": "/items/ex-arithmetic-grammar/",
        "teaser": null
      },{
        "title": "Completion",
        "excerpt":"You are given the lexicon: Let \\(\\sysm{G}\\) be an abbreviation for \\(\\sysm{(S\\fs(S\\bs NP))}\\) \\[\\begin{align} \\textit{donkey} &amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.donkey'x} &amp;::&amp; et\\\\ \\textit{student}&amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.student'x} &amp;::&amp; et\\\\ \\textit{John} &amp;:=&amp; \\sysm{S\\fs(S\\bs NP)} &amp;:&amp; \\sysm{\\lam p.p\\cnct{}john'} &amp;::&amp; ett\\\\ \\quad \\nonumber\\\\ \\textit{sleeps} &amp;:=&amp; \\sysm{S\\bs NP} &amp;:&amp; \\sysm{\\lam x.sleeps'x} &amp;::&amp; et\\\\ \\textit{walk(s)}...","categories": [],
        "tags": [],
        "url": "/items/ex-ccg-complete/",
        "teaser": null
      },{
        "title": "Logical form to lexicon and derivation",
        "excerpt":"Write the needed lexical categories (phon, syn, sem) and derive the logical forms of the following sentences: @@math_item content=\\(\\interp{\\text{Every man and John walk}} = (\\forall x. man'x \\to walk'x) \\land walk'j'\\)@@ @@math_item content=\\(\\text{Every woman who loves John walks} = \\forall x. woman'x \\land love'j'x \\to walk'x\\)@@. @@math_item content=\\(\\text{Every woman whom...","categories": [],
        "tags": [],
        "url": "/items/ex-ccg-derivation-2/",
        "teaser": null
      },{
        "title": "Lexicon to derivation",
        "excerpt":"Derive the meaning of the following sentences specifying their order of combination, syntactic categories, semantic interpretations and semantic types in each step, based on the lexicon given in :      Every donkey sleeps.   John walks slowly.   A lazy donkey walks.   Every student and a lazy donkey walk.  ","categories": [],
        "tags": [],
        "url": "/items/ex-ccg-derivation/",
        "teaser": null
      },{
        "title": "English to FOL",
        "excerpt":"Translate the following to FOL using the vocabulary of @@xref eg-model-prof@@ Every student reads some book. Some book is read by every student. How does it differ from item 1? No student likes every professor. Only students read dictionaries. Exactly one student likes Can. (Use the constant \\(c'\\).) At least...","categories": [],
        "tags": [],
        "url": "/items/ex-eng2fol-prof/",
        "teaser": null
      },{
        "title": "Countermodels and entailment",
        "excerpt":"A formula \\(\\phi\\) entails a formula \\(\\psi\\), denoted by \\(\\phi\\models\\psi\\), if and only if every model that satisfies \\(\\phi\\) also satisfies \\(\\psi\\). Otherwise, \\(\\phi\\) does not entail \\(\\psi\\), denoted by \\(\\phi\\not\\models\\psi\\). Give a model falsifying \\(\\forall x.{student}'x \\to \\exists y.{book}'y \\land {read}'yx\\). Show that \\(\\forall x.\\exists y.{read}'yx \\not\\models \\exists y.\\forall...","categories": [],
        "tags": [],
        "url": "/items/ex-countermodels/",
        "teaser": null
      },{
        "title": "FOL basics",
        "excerpt":"State whether each atomic formula is true or false in @@xref eg-simple-model@@: \\[\\begin{gather*} \\con{student}\\con{anna}\\\\ \\con{book}\\con{anna}\\\\ \\con{linguist}\\con{cara}\\\\ \\con{admire}\\con{ben}\\con{anna}\\\\ \\con{admire}\\con{anna}\\con{ben}\\\\ \\end{gather*}\\] Evaluate the following formulas in @@xref eg-simple-model@@. \\[\\begin{gather*} \\exists x.\\con{student}x\\\\ \\forall x.\\con{student}x \\rightarrow \\con{linguist}x\\\\ \\exists x.\\con{student}x \\land \\con{linguist}x\\\\ \\forall x.\\con{book}x \\rightarrow \\con{student}x\\\\ \\exists x\\forall y. \\con{admire}y\\cnct x\\\\ \\con{student}x\\\\ \\con{linguist}x\\\\ \\exists x.\\con{admire}x\\cnct...","categories": [],
        "tags": [],
        "url": "/items/ex-fol-basics/",
        "teaser": null
      },{
        "title": "FOL to English",
        "excerpt":"               Express the following in English, using @@xref       eg-model-prof@@              \\(\\exists x.\\,\\mathit{student}'x \\land \\forall y.\\,\\mathit{book}'y \\to \\mathit{read}'yx\\);   \\(\\forall x.\\,\\mathit{prof}'x \\to \\lnot\\exists y.\\,\\mathit{student}'y \\land \\mathit{like}'yx \\land \\lnot \\mathit{like}'xy\\);   \\(\\forall x.\\,\\forall y.\\,\\mathit{like}'yx \\to \\lnot \\mathit{read}'yx\\).   \\(\\forall x. prof’x \\to \\exists y. stu’y \\land \\neg like’xy \\)  ","categories": [],
        "tags": [],
        "url": "/items/ex-fol2eng-prof/",
        "teaser": null
      },{
        "title": "Basics",
        "excerpt":"State the type of the whole expression; there are partial type decorations: \\[\\begin{gather*} \\lambda x.\\con{student}_{et}x\\\\ \\lambda x.\\con{read}_{e(et)}x\\,\\con{anna}_{e}\\\\ \\lambda p\\exists x. p_{et}\\, x\\\\ \\lambda y\\lambda x.\\con{admire}_{e(et)}y\\, x\\\\ \\lambda f\\lambda g\\lambda x.f_{e(tt)}\\,x(gx) \\end{gather*}\\] Identify bound and free variables in: \\[\\begin{gather*} \\lambda x.\\con{student}x\\\\ \\lambda x.\\con{admire}y\\cnct x\\\\ \\lambda p\\lambda x.p\\cnct x\\land \\con{student}x q\\cnct x\\\\...","categories": [],
        "tags": [],
        "url": "/items/ex-lambda-basics/",
        "teaser": null
      },{
        "title": "Notational conventions",
        "excerpt":"Restore the parentheses and dots in the following: @@math_item content=\\(\\lambda f \\lambda g \\lambda h \\lambda x.(f(g(h x)))\\)@@ @@math_item content=\\(xxxx\\)@@ @@math_item content=\\(\\lambda x.x\\lambda y.y\\)@@ @@math_item content=\\(\\lambda x.(x\\lambda y.yxx)x\\)@@ Simplify the parentheses and dots in the following: @@math_item content=\\((xy)\\)@@ @@math_item content=\\((x(yz))\\)@@ @@math_item content=\\(((xy)z)\\)@@ @@math_item content=\\((\\lambda x.x)\\)@@ @@math_item content=\\((\\lambda y.(\\lambda x.x))\\)@@ @@math_item...","categories": [],
        "tags": [],
        "url": "/items/ex-lambda-conventions/",
        "teaser": null
      },{
        "title": "Infer a term",
        "excerpt":"Give the lambda term that needs to replace \\(\\alpha\\) so that the reduction results as given. @@math_item content=\\(\\alpha \\cnct a \\cnct b = b \\cnct a\\)@@ @@math_item content=\\(\\alpha \\cnct a \\cnct b \\cnct c = a \\cnct c \\cnct b\\)@@ @@math_item content=\\(\\alpha \\cnct a \\cnct b \\cnct c = a...","categories": [],
        "tags": [],
        "url": "/items/ex-lambda-inference/",
        "teaser": null
      },{
        "title": "Reduction",
        "excerpt":"Reduce each expression as far as possible. @@math_item content=\\((\\lambda x. (m\\,\\, x))\\,\\,j\\)@@ @@math_item content=\\((\\lambda y. (y\\,\\, j))\\,\\,m\\)@@ @@math_item content=\\(((\\lambda x.(\\lambda y. (y\\,\\,(y\\,\\, x))))\\,\\, j)\\,\\,m\\)@@ @@math_item content=\\((\\lambda y.(y\\cnct{}j))(\\lambda x.(m\\cnct{}x))\\)@@ @@math_item content=\\((\\lambda z.z) (\\lambda y . y\\,\\, y) (\\lambda x.x\\,\\, a)\\)@@ @@math_item content=\\((\\lambda x\\lambda y.x\\,\\, y\\,\\, y) (\\lambda a.a) b\\)@@ @@math_item content=\\((\\lambda...","categories": [],
        "tags": [],
        "url": "/items/ex-lambda-reduction/",
        "teaser": null
      },{
        "title": "Translation",
        "excerpt":"Translate to first-order logic: No one speaks French. (Note: you can take \\emph{speak French} as a single lexical item. But, if you like, try to take the two words separately.) No one speaks French or Arabic. Every student is happy. Every student is happy and tired. Every student is happy,...","categories": [],
        "tags": [],
        "url": "/items/ex-logic-translation/",
        "teaser": null
      },{
        "title": "Logical relations",
        "excerpt":"For each pair, determine the logical relation between the left and right formulas (implies, contradicts, or independent): \\[\\begin{gather} \\forall x.\\con{p}x\\rightarrow \\con{q}x&amp; \\exists x.\\con{p}x\\\\ \\forall x.\\con{p}x\\rightarrow \\con{q}x&amp; \\exists x.\\con{q}x\\\\ \\exists x.\\con{p}x\\wedge \\con{q}x&amp; \\exists x.\\con{p}x\\\\ \\forall x.\\con{p}x &amp;\\exists x.\\con{p}x\\\\ \\neg\\exists x\\,\\con{r}x&amp; \\forall x.\\neg\\con{r}x\\\\ \\forall x.\\con{p}x\\land\\con{r}x&amp; \\forall x.\\con{p}x\\rightarrow \\con{r}x\\\\ \\forall x.\\con{p}x\\land\\con{r}x&amp; \\forall x.\\con{p}x...","categories": [],
        "tags": [],
        "url": "/items/ex-logical-relations/",
        "teaser": null
      },{
        "title": "Model building",
        "excerpt":"Build a model with exactly three individuals where the following are all true: \\(\\exists x\\,\\con{student}x\\); \\(\\exists x\\,\\con{linguist}x\\); \\(\\neg\\forall x\\,\\con{student}x\\); \\(\\exists x(\\con{student}x\\wedge \\con{linguist}x)\\); \\(\\exists x\\exists y\\, \\con{admire}(x,y)\\). Build a model where the following set is inconsistent, and explain why: \\(\\forall x(\\con{student}x\\rightarrow \\con{read}(x,b))\\); \\(\\exists x\\,\\con{student}x\\); \\(\\forall x\\,\\neg \\con{read}(x,b)\\). Build a model where...","categories": [],
        "tags": [],
        "url": "/items/ex-model-building/",
        "teaser": null
      },{
        "title": "Model manipulation",
        "excerpt":"Evaluate the following formula in :   \\[\\exists x.\\con{student}x\\land \\con{admire}x\\con{cara}\\land [\\exists z. book'z \\land \\con{recommend} z\\, x \\to \\forall y. \\con{linguist}y \\to \\con{read}z\\, y]\\]  If the model does not satisfy the formula, suggest an alteration to the model, so that the formula is satisfied. Try to find a minimal alteration.  ","categories": [],
        "tags": [],
        "url": "/items/ex-model-manipulation/",
        "teaser": null
      },{
        "title": "Model manipulation",
        "excerpt":"Use . Formula \\(\\forall x.{student}'x \\to \\exists y.\\mathit{prof}'y \\land \\mathit{like}'yx \\land \\lnot \\mathit{like}'xy\\) is false. Change only \\({like}'\\) to make it true. Formula \\(\\exists x.\\,\\mathit{student}'x \\land \\forall y.\\,\\mathit{book}'y \\to \\mathit{read}'yx\\) is true. Remove one pair from \\({read}'\\) to make it false. Which single removals do not work, and why? Change...","categories": [],
        "tags": [],
        "url": "/items/ex-model-manipulation-prof/",
        "teaser": null
      },{
        "title": "Model theory basics",
        "excerpt":"State whether each atomic formula is true or false in : \\( \\con{student}\\con{anna} \\) \\( \\con{book}\\con{anna} \\) \\(\\con{linguist}\\con{cara}\\) \\(\\con{admire}\\con{ben}\\con{anna}\\) \\(\\con{admire}\\con{anna}\\con{ben}\\) Evaluate the following formulas in . \\[\\begin{gather*} \\exists x.\\con{student}x\\\\ \\forall x.\\con{student}x \\rightarrow \\con{linguist}x\\\\ \\exists x.\\con{student}x \\land \\con{linguist}x\\\\ \\forall x.\\con{book}x \\rightarrow \\con{student}x\\\\ \\exists x\\forall y. \\con{admire}y\\cnct x\\\\ \\con{student}x\\\\ \\con{linguist}x\\\\ \\exists x.\\con{admire}x\\cnct...","categories": [],
        "tags": [],
        "url": "/items/ex-model-theory-basics/",
        "teaser": null
      },{
        "title": "PL parentheses",
        "excerpt":"Given that, \\(\\neg\\) binds most tightly, \\(\\land\\) and \\(\\lor\\) bind more tightly than \\(\\rightarrow\\), and their binding power is the same, Outermost parentheses are eliminable, \\(\\land\\) and \\(\\lor\\) are both associative. Restore the full parentheses in the following formulas: \\[\\neg p \\lor q \\rightarrow r\\] \\[p \\rightarrow q \\land r\\]...","categories": [],
        "tags": [],
        "url": "/items/ex-pl-parens/",
        "teaser": null
      },{
        "title": "The dark room",
        "excerpt":"Assume you are interested in a room with a light bulb as the only source of light and a single door. The light bulb can be on or off, and the door can be open or closed. The room counts as occupied if there is at least one person at...","categories": [],
        "tags": [],
        "url": "/items/ex-pl-room/",
        "teaser": null
      },{
        "title": "Rock, paper, scissors",
        "excerpt":"Let \\(A = \\{R,P,S\\}\\), representing rock, paper, stone, respectively. Juxtaposition of two elements of \\(A\\) is the function \\(f\\) for “fight” with type \\(A\\times A\\mapsto A\\) working according to the universal rules of the game, with one exception: when there is a tie the fight is not repeated, but one...","categories": [],
        "tags": [],
        "url": "/items/ex-rock-paper-scissors/",
        "teaser": null
      },{
        "title": "&quot;Telescope&quot; sentences",
        "excerpt":"You are given the following grammar: S -&gt; NP VP NP -&gt; Det N | Det N PP VP -&gt; V NP | VP PP PP -&gt; P NP Det -&gt; 'the' | 'a' N -&gt; 'dog' | 'owner' | 'leash' V -&gt; 'found' P -&gt; 'with' Draw all the...","categories": [],
        "tags": [],
        "url": "/items/ex-simple-pst/",
        "teaser": null
      },{
        "title": "Subcategorization",
        "excerpt":"You are given the following grammar: S -&gt; NP VP NP -&gt; Det N VP -&gt; V VP -&gt; V NP Det -&gt; 'every' | 'a' | 'the' | 'some' N -&gt; 'student' | 'professor' | 'dog' V -&gt; 'walks' | 'saw' | 'talks' Extend your grammar so that you...","categories": [],
        "tags": [],
        "url": "/items/ex-subcat/",
        "teaser": null
      },{
        "title": "Truth in a model",
        "excerpt":"Check the truth of the following in . \\(\\forall x.{student}’x \\to \\exists y.{book}’y \\land {read}’yx\\) \\(\\exists y.{book}’y \\land \\forall x.{student}’x \\to {read}’yx\\) \\(\\exists x.{student}’x \\land \\forall y.{book}’y \\to {read}’yx\\) \\(\\forall y.{book}’y \\to \\exists x.{student}’x \\land {read}’yx\\) \\(\\exists x.\\exists y.{like}’yx \\land {like}’xy\\) \\(\\forall x.{student}’x \\to \\exists y.{prof}’y \\land {like}’yx \\land \\lnot...","categories": [],
        "tags": [],
        "url": "/items/ex-truth-in-model-prof/",
        "teaser": null
      },{
        "title": "Peano comparison",
        "excerpt":"Define functions peano_eq and peano_lt for equality and less-than comparison of peano objects.  ","categories": [],
        "tags": [],
        "url": "/items/ex-peano-comp/",
        "teaser": null
      },{
        "title": "Peano Division",
        "excerpt":"Define a function divmod which takes two peano objects a and b and returns a pair of peano objects (q, r) such that q is the quotient of a divided by b and r is the remainder. You can assume that b is not zero.  ","categories": [],
        "tags": [],
        "url": "/items/ex-peano-div/",
        "teaser": null
      },{
        "title": "A module for Peano arithmetic",
        "excerpt":"Write a module1 peano which implements the following functions: Name and type Description zero :: -&gt; peano Constructor for the zero of the system, i.e., returns None succ :: peano -&gt; peano Constructor for the rest zerop :: peano -&gt; bool Check whether the given peano object is zero (in...","categories": [],
        "tags": [],
        "url": "/items/ex-peano-module/",
        "teaser": null
      },{
        "title": "Peano power",
        "excerpt":"Define a function peano_power that raises its first argument to the power of the second, all in peano type.  ","categories": [],
        "tags": [],
        "url": "/items/ex-peano-pow/",
        "teaser": null
      },{
        "title": "Peano subtraction",
        "excerpt":"Define two function pred and sub for predecessor and subtraction, respectively. As we are modeling the natural numbers, the predecessor of zero is zero, and subtraction is truncated at zero. For example, sub(from_int(3), from_int(5)) should return from_int(0), not from_int(-2).  ","categories": [],
        "tags": [],
        "url": "/items/ex-peano-sub/",
        "teaser": null
      },{
        "title": "Four spades out",
        "excerpt":"Four people around a table are randomly dealt a standard deck of 52, each receiving 13 cards. You are paired with the person sitting opposite you. You know that you and your partner jointly hold 9 of the ♠️’s. Which is more likely: the remaining 4 ♠️’s are distributed evenly...","categories": [],
        "tags": [],
        "url": "/items/ex-four-spades-out/",
        "teaser": null
      },{
        "title": "Eight rooks",
        "excerpt":"Eight rooks are placed in distinct squares of an \\(8 \\times 8\\) chessboard, with all possible placements being equally likely. Find the probability that all the rooks are safe from one another, i.e. that there is no row or column with more than one rook.  ","categories": [],
        "tags": [],
        "url": "/items/ex-eight-rooks/",
        "teaser": null
      },{
        "title": "Emilio's violin",
        "excerpt":"Emilio found an old violin in his grand-grandmother’s attic. He wonders if it is one of those instruments hand-made by the 17th century Italian family Stradivari, which are extremely valuable today. He knows this is highly improbable, but since he is in Italy, it is relatively higher, say 3%. In...","categories": [],
        "tags": [],
        "url": "/items/ex-emilios-violin/",
        "teaser": null
      },{
        "title": "Flip",
        "excerpt":"Define flip(p) that returns True with probability p and False with probability (1-p). The only built-in you can use is random.random: &gt;&gt;&gt; import random &gt;&gt;&gt; random.random() # returns a number in [0,1) 0.4013560344771465 which returns a uniformly distributed number in the interval [0,1). You cannot specify any parameters to random.random()....","categories": [],
        "tags": [],
        "url": "/items/ex-flip/",
        "teaser": null
      },{
        "title": "Geometric",
        "excerpt":"Define a recursive function geometric(p) that flips with probability p until it succeeds and returns the number of failed trials before that.  ","categories": [],
        "tags": [],
        "url": "/items/ex-geometric-rec/",
        "teaser": null
      },{
        "title": "Inspection batch",
        "excerpt":"A batch of one hundred items is inspected by testing four randomly selected items. If one of the four is defective, the batch is rejected. What is the probability that the batch is accepted if it contains five defectives?  ","categories": [],
        "tags": [],
        "url": "/items/ex-inspection-batch/",
        "teaser": null
      },{
        "title": "King's sibling",
        "excerpt":"The king has only one sibling. What is the probability that the sibling is male? Assume that every birth results in a boy with probability 1/2, independent of other births. Be careful to state any additional assumptions you have to make in order to arrive at an answer.  ","categories": [],
        "tags": [],
        "url": "/items/ex-kings-sibling/",
        "teaser": null
      },{
        "title": "Optimum order",
        "excerpt":"You enter a special kind of chess tournament, in which you play one game with each of three opponents, but you get to choose the order in which you play your opponents, knowing the probability of a win against each. You win the tournament if you win two games in...","categories": [],
        "tags": [],
        "url": "/items/ex-middle-best/",
        "teaser": null
      },{
        "title": "More heads for Bob",
        "excerpt":"Alice and Bob have \\(2 n + 1\\) coins, each coin with probability of heads equal to \\(1/2\\). Bob tosses \\(n+1\\) coins, while Alice tosses the remaining \\(n\\) coins. Assuming independent coin tosses, show that the probability that after all coins have been tossed, Bob will have gotten more heads...","categories": [],
        "tags": [],
        "url": "/items/ex-more-heads/",
        "teaser": null
      },{
        "title": "Parking cars",
        "excerpt":"Twenty distinct cars park in the same parking lot every day. Ten of these cars are US-made. while the other ten are foreign-made. The parking lot has exactly twenty spaces, all in a row, so the cars park side by side. However, the drivers have varying schedules, so the position...","categories": [],
        "tags": [],
        "url": "/items/ex-parking-cars/",
        "teaser": null
      },{
        "title": "The prisoner's dilemma",
        "excerpt":"The release of two out of three prisoners has been announced, but their identity is kept secret. One of the prisoners considers asking a friendly guard to tell him who is the prisoner other than himself that will be released, but hesitates based on the following rationale: at the prisoner’s...","categories": [],
        "tags": [],
        "url": "/items/ex-prisoners-dilemma/",
        "teaser": null
      },{
        "title": "A question of independence",
        "excerpt":"You are given the following state space with the probabilities of the corresponding events:      If you receive the information that event \\(A\\) and \\(B\\) are independent, what can you say, if anything, about the relation between the probability mass terms \\(x,y,z,t\\)?  ","categories": [],
        "tags": [],
        "url": "/items/ex-question-of-independence/",
        "teaser": null
      },{
        "title": "Recursive jar",
        "excerpt":"Two players take turns removing a ball from a jar that initially contains \\(m\\) white and \\(n\\) black balls. The first player to remove a white ball wins. Develop a recursive formula that allows the convenient computation of the probability that the starting player wins.  ","categories": [],
        "tags": [],
        "url": "/items/ex-recursive-jar/",
        "teaser": null
      },{
        "title": "Recursive jars",
        "excerpt":"Each of k jars contains m white and n black balls. A ball is randomly chosen from jar 1 and transferred to jar 2, then a ball is randomly chosen from jar 2 and transferred to jar 3, etc. Finally, a ball is randomly chosen from jar k. Show that...","categories": [],
        "tags": [],
        "url": "/items/ex-recursive-jars/",
        "teaser": null
      },{
        "title": "Rolex",
        "excerpt":"Suppose that we have found that the word “Rolex” occurs in 250 of 2000 messages known to be spam and in 5 of 1000 messages known not to be spam. Estimate the probability that an incoming message containing the word “Rolex” is spam, assuming that it is equally likely that...","categories": [],
        "tags": [],
        "url": "/items/ex-rolex/",
        "teaser": null
      },{
        "title": "Second roll",
        "excerpt":"You roll a 6-sided dice once; only if the outcome is even, you roll it for a    second time. What is the probability that you roll a 6 on the second roll?  ","categories": [],
        "tags": [],
        "url": "/items/ex-second-throw/",
        "teaser": null
      },{
        "title": "Strange Bob",
        "excerpt":"Bob has a peculiar pair of three-sided dice. When he rolls the dice, the probability of any particular outcome is proportional to the product of the outcome of each die. All outcomes that result in a particular product are equally likely. a. What is the probability of the product being...","categories": [],
        "tags": [],
        "url": "/items/ex-strange-bob/",
        "teaser": null
      },{
        "title": "Swap game",
        "excerpt":"We have two jars, each initially containing an equal number of balls. We perform four successive ball exchanges. In each exchange, we pick simultaneously and at random a ball from each jar and move it to the other jar. What is the probability that at the end of the four...","categories": [],
        "tags": [],
        "url": "/items/ex-swap-game/",
        "teaser": null
      },{
        "title": "Two envelopes",
        "excerpt":"You are handed two envelopes, and you know that each contains a positive integer dollar amount and that the two amounts are different. The values of these two amounts are modeled as constants that are unknown. Without knowing what the amounts are, you select at random one of the two...","categories": [],
        "tags": [],
        "url": "/items/ex-two-envelopes/",
        "teaser": null
      },{
        "title": "The unfair coin",
        "excerpt":"You need to make a toss with equal chance for heads and tails, but you have a coin that you know is biased, but don’t know by how much and in which way. Using only this biased coin, design an experiment that is equivalent to making a fair toss. You...","categories": [],
        "tags": [],
        "url": "/items/ex-unfair-coin/",
        "teaser": null
      },{
        "title": "Definitons over Venn",
        "excerpt":"Here is the depiction of the sample space of a probabilistic model, where the reals \\(x,y,z,t &gt; 0\\) indicate the probability mass of the corresponding regions. Note that they are not probabilities themselves, they are only proportional to the probabilities of the corresponding events. Indicate the following probabilities in terms...","categories": [],
        "tags": [],
        "url": "/items/ex-venn-for-cond/",
        "teaser": null
      },{
        "title": "Count item",
        "excerpt":"Define a function count(x, seq) that returns the number of occurrences of x in the sequence seq.  ","categories": [],
        "tags": [],
        "url": "/items/ex-count-item/",
        "teaser": null
      },{
        "title": "Bubbling",
        "excerpt":"Bubbling a sequence is to scan the sequence from left to right element-by-element and swap the current element with the next one if the current element is greater than the next one. Define a function that bubbles a sequence of integers. Use reduce in your implementation.  ","categories": [],
        "tags": [],
        "url": "/items/ex-bubble/",
        "teaser": null
      },{
        "title": "Deep count",
        "excerpt":"Given a possibly nested sequence and an item, count the occurrences of the item in the sequence.   For instance given,  [1, [2, 3], 4, [5, [6, 4]]]   you should be able to count 2 occurrences of 4.  ","categories": [],
        "tags": [],
        "url": "/items/ex-deep-count/",
        "teaser": null
      },{
        "title": "Dropping",
        "excerpt":"Define a function drop(n, seq) that returns a new sequence with the first n elements of seq removed. If n &gt; len(seq), return an empty sequence. If n is negative, drop from the end. You must drop from the end in a single pass (i.e. no reversing, no length calculation)....","categories": [],
        "tags": [],
        "url": "/items/ex-drop/",
        "teaser": null
      },{
        "title": "Enumerating",
        "excerpt":"Define a function myenumerate(seq) that takes a sequence seq and returns a list of tuples, where each tuple contains an index and the corresponding element from the sequence. def myenumerate(seq): \"\"\"Enumerate seq into a list of (index, item) tuples. &gt;&gt;&gt; myenumerate(['a', 'b', 'c']) [(0, 'a'), (1, 'b'), (2, 'c')] &gt;&gt;&gt;...","categories": [],
        "tags": [],
        "url": "/items/ex-enumerate/",
        "teaser": null
      },{
        "title": "Filtering",
        "excerpt":"Define a function myfilter(test, seq) that removes items in seq that return False for test. def myfilter(test, seq): \"\"\"Filter seq by test. &gt;&gt;&gt; myfilter(lambda x: x % 2 == 0, [1, 2, 3, 4, 5, 6]) [2, 4, 6] \"\"\" Notes Solve it with while and also with proc_seq or...","categories": [],
        "tags": [],
        "url": "/items/ex-filter/",
        "teaser": null
      },{
        "title": "Flatten",
        "excerpt":"Map a possibly nested sequence to its flattened version, which comprises only the ground element. For example, the sequence   [1, [2, 3], 4, [5, [6, 7]]]   should be mapped to   [1, 2, 3, 4, 5, 6, 7]  ","categories": [],
        "tags": [],
        "url": "/items/ex-flatten/",
        "teaser": null
      },{
        "title": "Modulo by while",
        "excerpt":"Implement the modulo operation using iteration by while. The modulo operation \\(a \\bmod b\\) returns the remainder of the division of \\(a\\) by \\(b\\). You can assume that \\(a \\geq 0\\) and \\(b &gt; 0\\). ```python def modulo(a, b): \"\"\"Return a mod b (a&gt;=0, b&gt;0). &gt;&gt;&gt; modulo(10, 3) 1 &gt;&gt;&gt;...","categories": [],
        "tags": [],
        "url": "/items/ex-iter-mod/",
        "teaser": null
      },{
        "title": "Power by while",
        "excerpt":"Define a function that takes two numbers b (base) and e (exponent) and returns the value of raising b to the power e (e many bs multiplied). No built-in power functions or operators are allowed, use while.  ","categories": [],
        "tags": [],
        "url": "/items/ex-iter-power/",
        "teaser": null
      },{
        "title": "Frequency count",
        "excerpt":"Define a function freqcount(seq) that takes a sequence seq and returns a dictionary mapping each unique element in the sequence to its frequency of occurrence. def freqcount(seq): \"\"\"Count frequencies of items in seq. &gt;&gt;&gt; freqcount(['a', 'b', 'a', 'c', 'b', 'a']) {'a': 3, 'b': 2, 'c': 1} &gt;&gt;&gt; freqcount([1, 2, 2,...","categories": [],
        "tags": [],
        "url": "/items/ex-freq-count/",
        "teaser": null
      },{
        "title": "Length",
        "excerpt":"Find the length of a given sequence.  ","categories": [],
        "tags": [],
        "url": "/items/ex-length/",
        "teaser": null
      },{
        "title": "Map tree",
        "excerpt":"Take a possibly nested list of items, a test function, and a transformation function, Return a list identical to the input list except that the items passing the test functions are altered with the transformation function. For example, if the input list is [[1, 2], [3, 4]], the test function...","categories": [],
        "tags": [],
        "url": "/items/ex-maptree/",
        "teaser": null
      },{
        "title": "Mapping",
        "excerpt":"Define a function mymap(func, seq) that applies the function func to each element of the sequence seq and returns a new list containing the results. def mymap(func, seq): \"\"\"Map func over seq. &gt;&gt;&gt; mymap(lambda x: x * 2, [1, 2, 3]) [2, 4, 6] &gt;&gt;&gt; mymap(str, [1, 2, 3]) ['1',...","categories": [],
        "tags": [],
        "url": "/items/ex-map/",
        "teaser": null
      },{
        "title": "Deep Max",
        "excerpt":"Define a recursive procedure that finds the maximum integer in a possibly nested list of integers.  ","categories": [],
        "tags": [],
        "url": "/items/ex-max/",
        "teaser": null
      },{
        "title": "Maximum depth",
        "excerpt":"Given a possibly nested list, compute the deepest level of embedding in the list. The ground level counts as 0 depth. For example, the list T  [1, [2, 3], 4, [5, [6, 7]]]   should return 2.  ","categories": [],
        "tags": [],
        "url": "/items/ex-maxdepth/",
        "teaser": null
      },{
        "title": "Index",
        "excerpt":"Write a function that takes an object and a sequence and returns the index of the item in the sequence, starting from 0. If the item does not occur in the sequence, return -1.  ","categories": [],
        "tags": [],
        "url": "/items/ex-member-index/",
        "teaser": null
      },{
        "title": "Member",
        "excerpt":"Given an item and a sequence, tell whether the item is in the sequence or not.  ","categories": [],
        "tags": [],
        "url": "/items/ex-member/",
        "teaser": null
      },{
        "title": "Negative, Positive, or Zero",
        "excerpt":"Given an integer print whether its “Negative”, “Positive” or “Zero”. Use if, elif and else in your solution.  ","categories": [],
        "tags": [],
        "url": "/items/ex-negpos/",
        "teaser": null
      },{
        "title": "Random partition",
        "excerpt":"Define a function random_partition that takes a set (can be a Python list) and returns a random partition of it (as a list of lists). You are granted access to a function named rand that generates a random number between 0 and 1 every time it is called. Each call...","categories": [],
        "tags": [],
        "url": "/items/ex-partition/",
        "teaser": null
      },{
        "title": "Permutation",
        "excerpt":"Compute the permutations of a list or string.  ","categories": [],
        "tags": [],
        "url": "/items/ex-permutation/",
        "teaser": null
      },{
        "title": "Power set",
        "excerpt":"Given a set of items provided as a list, write a function that returns the power set of the given set.  ","categories": [],
        "tags": [],
        "url": "/items/ex-powerset/",
        "teaser": null
      },{
        "title": "print",
        "excerpt":"Complete the missing parts:   &gt;&gt;&gt; x = abs(-3) &gt;&gt;&gt; print(x) 3 &gt;&gt;&gt; y = print(-3) # WHAT DO YOU EXPECT TO SEE HERE? &gt;&gt;&gt; print(y) # WHAT DO YOU EXPECT TO SEE HERE?  ","categories": [],
        "tags": [],
        "url": "/items/ex-print/",
        "teaser": null
      },{
        "title": "Second largest",
        "excerpt":"Take three integers and return the second largest of them. You may not use any built-in functions like min, max, or sorted.  ","categories": [],
        "tags": [],
        "url": "/items/ex-second-largest/",
        "teaser": null
      },{
        "title": "Seconds to minutes",
        "excerpt":"Convert a given nonnegative integer representing seconds into minutes and seconds. Use % and // operators in your solution.  ","categories": [],
        "tags": [],
        "url": "/items/ex-secs2mins/",
        "teaser": null
      },{
        "title": "Temperature unit conversion",
        "excerpt":"Take two arguments. First is a float and the second is a string. The second argument will be a keyword argument named unit with the default value \"c\". Another possible value of unit is \"f\". If unit is \"c\", take the first argument to be degrees Celsius and convert to...","categories": [],
        "tags": [],
        "url": "/items/ex-temperature-conversion/",
        "teaser": null
      },{
        "title": "Pride of an integer",
        "excerpt":"An integer is happy if it divides the sum of the numbers in its collatz sequence. The pride of an integer is the total number of happy integers in its collatz sequence, excluding itself if it is happy. Define a function pride(n) that returns the pride of n. Assume you...","categories": [],
        "tags": [],
        "url": "/items/ex-pride-of-integers/",
        "teaser": null
      },{
        "title": "Sum of digits",
        "excerpt":"Define a function that takes a positive integer and returns the sum of its digits (e.g. 4096 is mapped to 19). Two mathematical operations that might be useful here are modulo (%) and integer division (//).  ","categories": [],
        "tags": [],
        "url": "/items/ex-sum-of-digits/",
        "teaser": null
      },{
        "title": "Proc seq",
        "excerpt":"You are given the function: def procseq(n, sequencer, alive, update, init): \"\"\"Return the accumulated value in the sequence seeded by n using sequencer function. \"\"\" store = init while alive(n): store = update(store, n) n = sequencer(n) return store Also a function collatz(n) that computes the next number in the...","categories": [],
        "tags": [],
        "url": "/items/ex-procseq/",
        "teaser": null
      },{
        "title": "Reversing",
        "excerpt":"Define a function myreverse that reverses a given sequence. Write 3 versions: using while,for, and  proc from funcutils.  ","categories": [],
        "tags": [],
        "url": "/items/ex-reverse/",
        "teaser": null
      },{
        "title": "Taking",
        "excerpt":"Define a function takewhile(alive, seq) that takes elements from the front of the sequence seq as long as the predicate function alive returns True. The function should return a new list containing the taken elements. Also define the dropwhile(alive, seq) variant that drops elements from the front of the sequence...","categories": [],
        "tags": [],
        "url": "/items/ex-takewhile/",
        "teaser": null
      },{
        "title": "Remove",
        "excerpt":"Define three functions that remove the first, all, and last occurrence of a given element from a sequence. You are allowed to use only proc, no length, no indexing, no reversing.  ","categories": [],
        "tags": [],
        "url": "/items/ex-remove-last/",
        "teaser": null
      },{
        "title": "Reducing",
        "excerpt":"Define a function myreduce(seq, func, initial) that reduces the elements of seq using the binary function func, starting with the value initial. def myreduce(func, seq, initial): \"\"\"Aggregate elements of seq using func starting with initial. &gt;&gt;&gt; myaggregate(lambda x, y: x + y, [1, 2, 3], 0) 6 &gt;&gt;&gt; myaggregate(lambda x,...","categories": [],
        "tags": [],
        "url": "/items/ex-reduce/",
        "teaser": null
      },{
        "title": "Shuffling",
        "excerpt":"Define a function shuffle(seq) that returns a randomly shuffled version of the input sequence seq without modifying the original sequence. Use the random module. import random def shuffle(seq): \"\"\"Return a randomly shuffled version of seq. &gt;&gt;&gt; shuffle([1, 2, 3]) [2, 1, 3] # example output; actual output will vary &gt;&gt;&gt;...","categories": [],
        "tags": [],
        "url": "/items/ex-shuffle/",
        "teaser": null
      },{
        "title": "Zipping",
        "excerpt":"Define a function myzip(seq1, seq2) that takes two sequences seq1 and seq2 and returns a list of tuples, where each tuple contains one element from seq1 and the corresponding element from seq2. The length of the returned list should be equal to the length of the shorter input sequence. def...","categories": [],
        "tags": [],
        "url": "/items/ex-zip/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-1/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-2/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-3-1/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-3/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-4/",
        "teaser": null
      },{
        "title": "",
        "excerpt":"         ","categories": [],
        "tags": [],
        "url": "/items/tr-mts-5/",
        "teaser": null
      },{
        "title": "Basic",
        "excerpt":"Let \\(\\sysm{G}\\) be an abbreviation for \\(\\sysm{(S\\fs(S\\bs NP))}\\) \\[\\begin{align} \\textit{donkey} &amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.donkey'x} &amp;::&amp; et\\\\ \\textit{student}&amp;:=&amp; \\sysm{N} &amp;:&amp; \\sysm{\\lam x.student'x} &amp;::&amp; et\\\\ \\textit{John} &amp;:=&amp; \\sysm{S\\fs(S\\bs NP)} &amp;:&amp; \\sysm{\\lam p.p\\cnct{}john'} &amp;::&amp; ett\\\\ \\quad \\nonumber\\\\ \\textit{sleeps} &amp;:=&amp; \\sysm{S\\bs NP} &amp;:&amp; \\sysm{\\lam x.sleeps'x} &amp;::&amp; et\\\\ \\textit{walk(s)} &amp;:=&amp; \\sysm{S\\bs NP} &amp;:&amp; \\sysm{\\lam...","categories": [],
        "tags": [],
        "url": "/items/lx-basic/",
        "teaser": null
      },{
        "title": "Zero property of multiplication",
        "excerpt":"Given any number \\(n\\) you can write it as an addition of \\(n\\) number of \\(1\\)’s: \\[n = 1 + 1 + \\cdots + 1 (n\\text{ times})\\] Therefore, we have: \\[n\\times 0 = (1 + 1 + \\cdots + 1)\\times 0\\] By distributivity of multiplication over addition, we have: \\[n\\times...","categories": [],
        "tags": [],
        "url": "/items/pr-mult-zero/",
        "teaser": null
      },{
        "title": "Zero property of multiplication",
        "excerpt":"For any number \\(n\\), we have \\(n \\times 0 = 0\\).  ","categories": [],
        "tags": [],
        "url": "/items/th-mult-zero/",
        "teaser": null
      },{
        "title": "Insertion",
        "excerpt":"Define a function myinsert(seq,index,item) that inserts item at position index of the list seq and returns the new list. def myinsert(seq, index, item): \"\"\"Insert item at index of seq. &gt;&gt;&gt; myinsert([1, 2, 3], 1, 4) [1, 4, 2, 3] &gt;&gt;&gt; myinsert([1, 2, 3], 5, 4) [1, 2, 3] &gt;&gt;&gt; myinsert([True,...","categories": [],
        "tags": [],
        "url": "/items/ex-insert/",
        "teaser": null
      },{
        "title": "Summation",
        "excerpt":"Define a function mysum(seq) that returns the sum of all numbers in the list seq. def mysum(seq): \"\"\"Return the sum of all numbers in seq. In: seq - a sequnce of summable items Out: sum of all items in seq \"\"\" Library x = [1,2,3,4] sum = sum(x) print(sum) #...","categories": [],
        "tags": [],
        "url": "/items/ex-sum/",
        "teaser": null
      },{
        "title": "Total Probability",
        "excerpt":"Given that the collection \\(A_i\\) is a parition of \\(\\Omega\\), for any set \\(B\\subseteq \\Omega\\), \\[B = \\bigcup_{i}^{} A_i \\cap B\\] Also thanks to \\(A_i\\)’s partitioning \\(\\Omega\\), the sets that constitue \\(B\\) as above are mutually exclusive. Given this, by the additivity axiom of probability, we have: \\[P(B) = \\sum_{i}^{}...","categories": [],
        "tags": [],
        "url": "/items/pr-total-probability/",
        "teaser": null
      },{
        "title": "Peano Axioms",
        "excerpt":"The set of natural numbers \\(\\mathbb{N}\\) is defined as follows:1 \\(0 \\in \\mathbb{N}\\). \\(\\forall x. x\\in \\mathbb{N} \\to s(x) \\in \\mathbb{N}\\). \\(\\neg\\exists x\\in\\mathbb{N}. s(x) = 0\\). \\(\\forall x,y\\in\\mathbb{N}. s(x) = s(y) \\to x = y\\). Let \\(\\phi\\) be a unary predicate: \\[\\begin{align*} [\\phi(0)\\land \\forall x\\in\\mathbb{N}. \\phi(x)\\to\\phi(s(x))] \\to \\forall y\\in \\mathbb{N}.\\phi(y)...","categories": [],
        "tags": [],
        "url": "/items/ax-peano-0/",
        "teaser": null
      },{
        "title": "Number",
        "excerpt":"\\(1\\) is a number. If \\(n\\) is a number, then so is \\(s(n)\\). There is no number \\(n\\) such that \\(s(n) = 1\\). Given any two numbers \\(n\\) and \\(m\\), if \\(s(n) = s(m)\\) then \\(n = m\\). If a set \\(X\\) of numbers contains \\(1\\) and is closed1 under...","categories": [],
        "tags": [],
        "url": "/items/ax-peano-1/",
        "teaser": null
      },{
        "title": "The law of cosines",
        "excerpt":" ","categories": [],
        "tags": [],
        "url": "/items/ex-law-of-cosines/",
        "teaser": null
      },{
        "title": "Bayes' Theorem",
        "excerpt":"Given a sample space \\(\\Omega\\), with events \\(A_1,...,A_n \\subseteq \\Omega\\) forming a partition of \\(\\Omega\\), with \\(P(A_i) &gt; 0\\) for all \\(i\\leq n\\), and an event \\(B \\subseteq \\Omega\\), such that \\(P(B) &gt; 0\\): \\[\\begin{align*} P(A_i\\given B) &amp;= \\frac{P(A_i)P(B\\given A_i)}{P(B)} \\\\ &amp; = \\frac{P(A_i)P(B\\given A_i)}{P(A_1)P(B\\given A_1) + \\cdots + P(A_n)P(B\\given...","categories": [],
        "tags": [],
        "url": "/items/th-bayes/",
        "teaser": null
      },{
        "title": "The division algorithm (alternative form)",
        "excerpt":"Given integers \\(a,b\\in \\mathbb{Z}\\) with \\(b\\not =0\\), there exists a unique integer \\(q\\) such that \\(qb\\) is the largest integer \\(\\leq a\\). # Terminology: \\(a\\) is the dividend, \\(b\\) is the divisor, \\(q\\) is the quotient and \\(r=a - qb\\) is the remainder.  ","categories": [],
        "tags": [],
        "url": "/items/th-division-algorithm-alt/",
        "teaser": null
      },{
        "title": "The division algorithm",
        "excerpt":"Given integers \\(a,b\\in \\mathbb{Z}\\) with \\(b\\not =0\\), there are unique integers \\(q\\) and \\(r\\) such that \\(a = bq + r\\) and \\(0 \\leq r &lt; \\mid\\! b\\!\\mid\\). Terminology: \\(a\\) is the dividend, \\(b\\) is the divisor, \\(q\\) is the quotient and \\(r\\) is the remainder. Other notations for quotient...","categories": [],
        "tags": [],
        "url": "/items/th-division-algorithm/",
        "teaser": null
      },{
        "title": "The law of cosines",
        "excerpt":"Given a triangle with sides of lengths \\(a\\), \\(b\\), and \\(c\\), and an angle \\(\\theta\\) opposite the side of length \\(c\\), the law of cosines states that:   \\[c^2 = a^2 + b^2 - 2ab \\cos(\\theta) \\nonumber\\] ","categories": [],
        "tags": [],
        "url": "/items/th-law-of-cosines/",
        "teaser": null
      },{
        "title": "Total Probability",
        "excerpt":"Let a collection of sets \\(\\mathcal{A}= \\lbrace A_i:A_i \\subseteq \\Omega\\rbrace\\) be such that,      each \\(x\\in \\Omega\\) occurs in exactly one \\(A_i \\in \\mathcal{A}\\) (partition);   and  \\(P(A_i) &gt; 0\\) for each \\(A_i\\in\\mathcal{A}\\),   then for any event \\(B\\subseteq \\Omega\\):   \\[P(B) = \\sum_{i}^{} P(A_i \\cap B) = \\sum_{i}^{}{P(B\\given A_i) P(A_i)}\\] ","categories": [],
        "tags": [],
        "url": "/items/th-total-probability/",
        "teaser": null
      },{
        "title": "Iteration by `while`",
        "excerpt":"Let’s start with a simple function defined over integers called the Collatz function \\(C\\). \\[C(n) = \\begin{cases} \\frac{n}{2} &amp; \\text{if } n \\text{ is even}\\\\ 3n + 1 &amp; \\text{if } n \\text{ is odd} \\end{cases}\\] Collatz’ conjecture states that for any positive integer1 \\(n\\), repeated application of \\(C\\) will...","categories": ["course"],
        "tags": ["iteration"],
        "url": "/posts/course/iteration-by-while/",
        "teaser": null
      },{
        "title": "Higher order functions",
        "excerpt":"Remember our earlier discussion of Collatz function and sequences. Here is our task: Task: Given a positive integer \\(n\\), find the largest integer in the Collatz sequence seeded by \\(n\\).1 By now, the task should be a piece of cake for you. Is it? Try and see before proceeding. Here...","categories": ["course"],
        "tags": ["programming","funprog"],
        "url": "/posts/course/higher-order-functions/",
        "teaser": null
      },{
        "title": "Euclid's Algorithm",
        "excerpt":"Check: Make sure you are fine with very basic number theory. Definition (greatest common divisor) Given two integers \\(a\\) and \\(b\\), the greatest common divisor (GCD) of \\(a\\) and \\(b\\), denoted by \\(\\gcd(a,b)\\), is the largest integer that divides both \\(a\\) and \\(b\\). Euclid’s algorithm (300 BC) which computes the...","categories": ["course"],
        "tags": ["algorithms","iteration","proof","discrete","number theory"],
        "url": "/posts/course/euclids-algorithm/",
        "teaser": null
      },{
        "title": "Very basic number theory",
        "excerpt":"This is a healthy minimum dose of number theory to make you feel comfortable with the concepts we will be using in this course. We do not start from the absolute beginning. We take for granted integers and arithmetic operations. We start by some terminology. The set of integers, denoted...","categories": ["course"],
        "tags": ["discrete","proof","number theory"],
        "url": "/posts/course/intro-number-theory/",
        "teaser": null
      },{
        "title": "The power of the state",
        "excerpt":"Computation can be thought of as a sequence of states, where there is a meaningful relation between the initial and the final state. Think of summing the first \\(n\\) positive integers. One strategy is to start with an empty store (or accumulator), and (i) either adding \\(n\\), then \\(n-1\\), and...","categories": ["course"],
        "tags": ["programming","tuples"],
        "url": "/posts/course/state-power/",
        "teaser": null
      },{
        "title": "The way of lambda",
        "excerpt":"When I say “Call a plumber”, you need to know the meaning of “plumber” and “call”, and enough English syntax to be able to execute the command. In case you know what “call” means but not “plumber”, you consult a dictionary before you are ready to execute the command. I...","categories": ["course"],
        "tags": ["programming","lambda","if expression","funprog"],
        "url": "/posts/course/way-of-lambda/",
        "teaser": null
      },{
        "title": "More state power",
        "excerpt":"Prerequisites: The power of the state and The way of lambda We fortified our proc_seq with tuples to keep track of multiple state variables. We scan through a sequence of numbers that proceeds according to a given rule, keeping track of various properties of the sequence, like what is the...","categories": ["course"],
        "tags": ["programming","dictionary","lists"],
        "url": "/posts/course/more-state-power/",
        "teaser": null
      },{
        "title": "Assignment in lambda expressions",
        "excerpt":"We closed the post More state power with a function that collects n random numbers between start and end into a list. Here is the function again: def n_uniq_random(n, start, end): \"\"\"Return a list of n unique random numbers between start and end. \"\"\" from random import randint from funcutils...","categories": ["course"],
        "tags": ["programming","functional programming","cogs501","lambda"],
        "url": "/posts/course/walrus-operator/",
        "teaser": null
      },{
        "title": "Vectors",
        "excerpt":"When we model the world through mathematics, we frequently find ourselves talking about magnitudes. Mass, length, price, and so on, are all examples of quantities that we use numbers to represent. We build our mathematical models in such a way that these numbers and operations involving them has some, largely...","categories": ["course"],
        "tags": ["continuous","linear algebra"],
        "url": "/posts/course/vectors/",
        "teaser": null
      },{
        "title": "Why do we have 501 and 502?",
        "excerpt":"Why should anyone take pains to learn programming in the Fall of 2026? Humans are now ranked second among the autonomous intelligent organisms that compose computer code in the known universe; and the gap separating us and machines is so swiftly widening that even the comparison might stop making sense...","categories": ["course"],
        "tags": ["python"],
        "url": "/posts/course/why-5012/",
        "teaser": null
      },{
        "title": "Language primer",
        "excerpt":"This is a quick start on langugage for cognitive science students. A simple formal system Douglas Hofstadter1 has this tiny formal system called pq-System. In defining formal systems, we start with a set of symbols, called the alphabet. This dictates that any expression of the system must be made by...","categories": ["course"],
        "tags": ["language","cogsci"],
        "url": "/posts/course/language-primer/",
        "teaser": null
      },{
        "title": "Natural language semantics",
        "excerpt":"The meaning of traffic lights The language of traffic lights, call it \\(T\\), is simply the set \\(\\{red, yellow, green\\}\\). The three expressions of \\(T\\) are associated with three distinct things that have nothing to do with colors. Those who are aware of this association are said to know the...","categories": ["course"],
        "tags": ["language","semantics"],
        "url": "/posts/course/natural-language-semantics/",
        "teaser": null
      },{
        "title": "Prisoners Dilemma",
        "excerpt":"\\begin{tikzpicture}[ every node/.style={inner sep=2pt}, edge/.style={draw, -latex} ] % Root \\node (root) at (0,0) {}; % Level 1 nodes \\node (A) at (2, -3) {$C$}; \\node (B) at (2, 0) {$B$}; \\node (C) at (2, 3) {$A$}; % Level 2 nodes under A \\node (AgB) at (4, -3.75) {$G_C$}; \\node (AgC)...","categories": [],
        "tags": [],
        "url": "/tikz/prisoners-dilemma/",
        "teaser": null
      },{
        "title": "Tr Mts 1",
        "excerpt":"\\begin{tikzpicture}[scale=1.5] \t\\Tree [.\\sysm{(loves'\\cnct x)_{\\Tet}}    \t\t\t\t$\\tcon{loves}{\\Teet}$  \t\t\t\t$x_{e}$ ] \\end{tikzpicture}","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-1/",
        "teaser": null
      },{
        "title": "Tr Mts 2",
        "excerpt":"\\begin{tikzpicture}[scale=1.5]  \t\\Tree [.\\sysm{((loves'\\cnct x)\\cnct mary')_{t}} [.\\sysm{(loves'\\cnct x)_{\\Tet}}    \t\t\t\t$\\tcon{loves}{\\Teet}$  \t\t\t\t$x_{e}$ ]  \t\t\t  [.\\sysm{\\tcon{mary}{e}} ] \t] \\end{tikzpicture}","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-2/",
        "teaser": null
      },{
        "title": "Tr Mts 3 1",
        "excerpt":"\\begin{tikzpicture}[scale=1.5] \\Tree [.\\sysm{(\\forall x ((loves'\\cnct x)\\cnct mary'))_{t}}        $\\forall x_e$        [.\\sysm{((loves'\\cnct x)\\cnct mary')_{t}}        [.\\sysm{(loves'\\cnct x)_{\\Tet}} $\\tcon{loves}{\\Teet}$ $x_{e}$ ]         [.\\sysm{\\tcon{mary}{e}} ]        ] ] \\end{tikzpicture}","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-3-1/",
        "teaser": null
      },{
        "title": "Tr Mts 3",
        "excerpt":"\\begin{tikzpicture}[scale=1.5] \\Tree [.\\sysm{(\\forall x ((loves'\\cnct x)\\cnct mary'))_{t}}        $\\forall$        [.\\sysm{(\\lambda x ((loves'\\cnct x)\\cnct mary'))_{et}}        [.\\sysm{\\lambda x_{e}} ]         [.\\sysm{((loves'\\cnct x)\\cnct mary')_{t}}        [.\\sysm{(loves'\\cnct x)_{\\Tet}} $\\tcon{loves}{\\Teet}$ $x_{e}$ ]         [.\\sysm{\\tcon{mary}{e}} ]        ]        ] ] \\end{tikzpicture}","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-3/",
        "teaser": null
      },{
        "title": "Tr Mts 4",
        "excerpt":"\\begin{tikzpicture} \\Tree [.\\sysm{(\\forall x ((\\cond ((loves'\\cnct x)\\cnct mary')) (\\exists y (broken'\\cnct y))))_{t}} \\sysm{\\forall x_e} [.\\sysm{((\\cond ((loves'\\cnct x)\\cnct mary')) (\\exists y (broken'\\cnct y)))_{t}} [.\\sysm{(\\cond ((loves'\\cnct x)\\cnct mary'))_{\\smtyp{t}{t}}} \\sysm{\\cond_{\\smtyp{t}{\\smtyp{t}{t}}}} [.\\sysm{((loves'\\cnct x)\\cnct mary')_{t}} [.\\sysm{(loves'\\cnct x)_{\\Tet}} $\\tcon{loves}{\\Teet}$ $x_{e}$ ] [.\\sysm{\\tcon{mary}{e}} ] ] ] [.\\sysm{(\\exists y (broken'\\cnct y))_{t}} \\sysm{\\exists y_e} [.\\sysm{(broken'\\cnct y)_{t}} \\sysm{\\tcon{broken}{\\Tet}} \\sysm{y_{e}} ]...","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-4/",
        "teaser": null
      },{
        "title": "Tr Mts 5",
        "excerpt":"\\begin{tikzpicture} \\Tree [.\\sysm{\\forall x (\\cond (loves' x\\cnct mary')\\cnct (\\exists y (broken' y)))} \\sysm{\\forall x_e} [.\\sysm{\\cond (loves' x\\cnct mary')\\cnct (\\exists y (broken' y))} [.\\sysm{\\cond (loves' x\\cnct mary')} \\sysm{\\cond_{\\smtyp{t}{\\smtyp{t}{t}}}} [.\\sysm{loves'\\cnct x\\cnct mary'} [.\\sysm{loves' x} $\\tcon{loves}{\\Teet}$ $x_{e}$ ] [.\\sysm{\\tcon{mary}{e}} ] ] ] [.\\sysm{\\exists y (broken' y)} \\sysm{\\exists y_e} [.\\sysm{broken'\\cnct y} \\sysm{\\tcon{broken}{\\Tet}} \\sysm{y_{e}} ]...","categories": [],
        "tags": [],
        "url": "/tikz/tr-mts-5/",
        "teaser": null
      },{
        "title": "Two Envelopes",
        "excerpt":"\\begin{tikzpicture}[x=2.2cm,y=1.3cm,>=latex] % Root \\node (R) at (0,0) {}; % Level 1: 2 branches \\node (A1) at (1, 1.5) {$S$}; \\node (A2) at (1, -1.5) {$\\neg S$}; \\draw[->] (R) -- (A1) node[midway, sloped, above] {$\\frac{1}{2}$}; \\draw[->] (R) -- (A2) node[midway, sloped, above] {$\\frac{1}{2}$}; % Level 2: each of the above has...","categories": [],
        "tags": [],
        "url": "/tikz/two-envelopes/",
        "teaser": null
      },{
        "title": "Venn For Cond",
        "excerpt":"\\begin{tikzpicture}[scale=1.0] % Rectangle and its label inside, top-left \\draw (-3,-2) rectangle (3,2); \\node[anchor=north west] at (-3,2) {$U$}; % Circles \\draw (-1,0) circle (1.5); \\draw ( 1,0) circle (1.5); % Labels A and B outside using polar-style coordinates % radius 1.6, angle 140° for A (10 o'clock-ish) \\node at ({-1 +...","categories": [],
        "tags": [],
        "url": "/tikz/venn-for-cond/",
        "teaser": null
      },{
    "title": "Page Not Found",
    "excerpt":"Sorry, but the page you were trying to view does not exist.  ","url": "https://umutozge.github.io/404.html"
  },{
    "title": "About",
    "excerpt":"Tempor velit sint sunt ipsum tempor enim ad qui ullamco. Est dolore anim ad velit duis dolore minim sunt aliquip amet commodo labore. Ut eu pariatur aute ea aute excepteur laborum. Esse ea esse excepteur minim mollit qui cillum excepteur ex dolore magna. Labore deserunt fugiat incididunt incididunt sint ea....","url": "https://umutozge.github.io/about/"
  },{
    "title": "Posts by Category",
    "excerpt":" ","url": "https://umutozge.github.io/categories/"
  },{
    "title": "Code browser",
    "excerpt":"Language: Any Python Haskell Type: Any Module Snippet collatz python · module Various goodies related to Collatz conjecture. funcutils python · module A utility module for functional abstractions. Files python · snippet Working with files in Python. Lists python · snippet lists in Python. Plotting python · snippet Plotting in...","url": "https://umutozge.github.io/code/browser/"
  },{
    "title": "Workbook browser",
    "excerpt":"counting 1 discrete 2 funprog 1 grammar 1 iteration 1 language 6 linear algebra 1 lists 1 logic 2 number theory 2 parsing 1 probability 2 programming 2 proof 1 python 3 recursion 2 semantics 3 sequence 1 sets 1 tuples 1 typing 1 Basic probability Probability exercises. CCG Exercises...","url": "https://umutozge.github.io/exercise/browser/"
  },{
    "title": "COGS 501",
    "excerpt":"Fall 2026 Umut Özge (✉️) , İlteriş Bozkurt (TA, ✉️) ⏰ M 2:40-5:30, II04 Check the current syllabus for course information and policies. Make sure you are on odtuclass to get announcements and updates. 📖: reading | 📝: exercise | 🧩: optional/advanced material Week Content 1&nbsp;(28/9) 📖 Why do we...","url": "https://umutozge.github.io/prelim/schedule/"
  },{
    "title": "COGS 543",
    "excerpt":"Fall 2026 Umut Özge (✉️) , Anıl Öğdül (TA, ✉️) ⏰ T 2:40-5:30, II04 Check the current syllabus for course information and policies. Make sure you are on odtuclass to get announcements and updates. 📖: reading | 📝: exercise | 🧩: optional/advanced material Week Content 1&nbsp;(29/9) 📖 Language primer (Just...","url": "https://umutozge.github.io/cl/schedule/"
  },{
    "title": "COGS 526",
    "excerpt":"Spring 2026 Umut Özge (✉️), Anıl Öğdül (TA, ✉️) 🕐 W 2:40-5:30, II04 Check the current syllabus for course information and policies. Make sure you are on odtuclass to get announcements and updates. ✳️ marks optional material. Week Content 1&nbsp;(18/2) Why logic is still relevant for cognitive science and AI...","url": "https://umutozge.github.io/courses/lccm/schedule/"
  },{
    "title": "COGS 526 Meaning and Logic",
    "excerpt":"Course information The course aims to provide fundamental knowledge and skills for applying logic in computational cognitive modeling. Prerequisites The course is open, without any prerequisites, to any graduate student, with Cogsci first, Informatics second, and the rest third priority. Material The relevant material on this site. Weekly reading assignments....","url": "https://umutozge.github.io/lccm/syllabus/"
  },{
    "title": "COGS 543 Computational Semantics",
    "excerpt":"Course information The course is an introduction to computational approaches to representing and processing meaning in natural language. The course takes a scientific perspective on the subject and focuses on interpretable models that potentially have cognitive plausiblity. If you are interested rather in the engineering field of NLP and state-of-the-art...","url": "https://umutozge.github.io/cl/syllabus/"
  },{
    "title": "Syllabus for COGS 501/2",
    "excerpt":"Course Information These two courses aim to introduce graduate students in cognitive science to the mathematical and computational foundations that are necessary for advanced study in cognitive science. The mathematical topics covered at a basic level are, sets, relations, functions, logic, combinatorics, number theory, probability, linear algebra, and calculus. A...","url": "https://umutozge.github.io/prelim/syllabus/"
  },{
    "title": "Posts by Tag",
    "excerpt":" ","url": "https://umutozge.github.io/tags-old/"
  },{
    "title": "Posts by Year",
    "excerpt":" ","url": "https://umutozge.github.io/posts/"
  },{
    "title": "Symbolic Logic",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/thomason-symbolic/"
  },{
    "title": "Composing Programs",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/composing-programs/"
  },{
    "title": "davis-etal",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/davis-etal/"
  },{
    "title": "Modelling meaning composition from formalism to mechanism",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/martin-baggio/"
  },{
    "title": "Computational linguistics and deep learning",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/manning-computational/"
  },{
    "title": "A pendulum swung too far",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/church-pendulum/"
  },{
    "title": "The truth about English Grammar",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/pullum-truth/"
  },{
    "title": "OCaml CEB",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/ocaml-ceb/"
  },{
    "title": "Vector review",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/vector_review/"
  },{
    "title": "Calculus Review",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/calculus_review/"
  },{
    "title": "A very short introduction to CCG",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/shortccg/"
  },{
    "title": "Lambda Calculator",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/lambdacalculator/"
  },{
    "title": "Discrete Mathematics and Its Applications",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/rosen/"
  },{
    "title": "A repo for course related code",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/coursepy/"
  },{
    "title": "Probabilistic Systems Analysis and Applied Probability",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/bertsekas-course/"
  },{
    "title": "I don\\'t believe in word senses",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/kilgarriff/"
  },{
    "title": "Mathematics: A Very Short Introduction",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/gowers-math/"
  },{
    "title": "Word meaning in minds and machines",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/lake-word-meaning/"
  },{
    "title": "Introduction to Natural Language Processing",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/eisenstein/"
  },{
    "title": "The great number crunch",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/yang-crunch/"
  },{
    "title": "No Free Lunch in Linguistics Or Machine Learning: Response to Pater",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/rawski-heins/"
  },{
    "title": "Generative Linguistics and Neural Networks at 60: Foundation, Friction, and Fusion",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/pater-2019/"
  },{
    "title": "Statistical Modeling: The Two Cultures",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/breiman-2001/"
  },{
    "title": "Probabilistic Modeling in Psycholinguistics: Linguistic Comprehension and Production",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/jurafsky-psycho/"
  },{
    "title": "Probabilistic Syntax",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/manning-prob/"
  },{
    "title": "Chomsky and the Two Cultures of Statistical Learning",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/norvig-chomsky/"
  },{
    "title": "Machine learning theory and practice as a source of insightinto universal grammar",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/lappin-shieber/"
  },{
    "title": "Linguistic Fundamentals for Natural Language Processing",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/bender-fundamentals/"
  },{
    "title": "The softmax function: Properties, motivation, and interpretation",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/softmax/"
  },{
    "title": "SEP: Computational Linguistics",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/stanford-cl/"
  },{
    "title": "Syntactic Structures",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/chomsky-ss/"
  },{
    "title": "Formal grammar and information theory: together again?",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/pereira/"
  },{
    "title": "Introduction to Probability",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/bertsekas/"
  },{
    "title": "Building Machines That Learn and Think like People",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/lake/"
  },{
    "title": "Neuro-symbolic artificial intelligence: a survey",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/bhuyan/"
  },{
    "title": "Artificial Intelligence: A Modern Approach",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/aima/"
  },{
    "title": "Logic in Computer Science: Modelling and Reasoning about Systems",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/huth-ryan/"
  },{
    "title": "Reasoning with quantifiers",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/geurts-logic/"
  },{
    "title": "Some philosophical problems from the standpoint of artificial intelligence",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/mccarthy-hayes/"
  },{
    "title": "Circumscription: a form of non-monotonic reasoning",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/circum/"
  },{
    "title": "A logic for default reasoning",
    "excerpt":"        {{ page.title }}        ","url": "https://umutozge.github.io/p/reiter-default/"
  },{
    "title": "Solution: Ace each",
    "excerpt":"Let's deal the cards 13 by 13. The number of possible hands (as a set rather than a sequence) for the first player is $$\\binom{52}{13}$$, for the second player is $$\\binom{39}{13}$$, for the third player is $$\\binom{26}{13}$$, and for the fourth player is $$\\binom{13}{13}$$. The product is the total number...","url": "https://umutozge.github.io/solutions/ex-ace-each/"
  },{
    "title": "Solution: Count sentences",
    "excerpt":"I would go as follows: the 26 letters can be laid out as a sequence in 26! ways. For each sequence, we can split it into 6 words by placin 5 dividers in 25 possible places. So the total number of sentences is $$26! \\cdot {25 \\choose 5 }$$. Back...","url": "https://umutozge.github.io/solutions/ex-count-sentences/"
  },{
    "title": "Solution: Counting integers",
    "excerpt":"How many positive integers are there less than 1000000 (a million), such that: 1. its digits are all distinct; **Solution:** A positive integer less than 1000000 has at most 6 digits. To count those that do not repeat any digit, we need to handle the cases of 1, 2, 3,...","url": "https://umutozge.github.io/solutions/ex-counting-integers/"
  },{
    "title": "Solution: Curriculum",
    "excerpt":"The total count of curricula: $${8 \\choose 4}\\cdot{10 \\choose 3}$$ To handle the prerequisites we need to consider the problem case by case. It needs some care to organize the cases. Let's agree on a scheme where a 3-tuple of 0's and 1's represents the absence and presence of low-level...","url": "https://umutozge.github.io/solutions/ex-curriculum/"
  },{
    "title": "Solution: Lemons",
    "excerpt":"The number of all possible selections in $${100 \\choose m}$$. Now we will count how many of those have $$n$$ lemons. First we choose $$n$$ out of $$k$$ lemons by $${k \\choose n}$$; and then decide on the remaining cars on the batch. The batch size is $$m$$, of which...","url": "https://umutozge.github.io/solutions/ex-lemons/"
  },{
    "title": "Solution: Men and women",
    "excerpt":"Let's first tackle the arrangment problem. Fix 8 men into the line. There are 9 slots where you can place a woman. Therefore the number of arrangments is $${9 \\choose 5}$$. For each such arrangment, there are $$5!$$ and $$8!$$ ways to arrange the women and the men among themselves,...","url": "https://umutozge.github.io/solutions/ex-men-women/"
  },{
    "title": "Solution: Ninety students",
    "excerpt":"The elegant solution is to randomly assign a number from between 1 and 90 inclusive to Jane, where groups are defined by the numbers (1-30, 31-60, 61-90). Now the probability that Joe is assigned to the same group as Jane is $$\\frac{29}{89}$$. The more complicated solution is to think of...","url": "https://umutozge.github.io/solutions/ex-ninety-students/"
  },{
    "title": "Solution: Top seven",
    "excerpt":"**Exactly three aces:** First pick the three aces out of four aces in the deck and then pick the remaning 4 cards from the remaining 48 cards. This, divided by the total number of possible selections of top 7 cards, gives the answer, $$ \\frac{ {4 \\choose 3} \\cdot {48...","url": "https://umutozge.github.io/solutions/ex-top-seven/"
  },{
    "title": "Solution: Grammar for arithmetic",
    "excerpt":"```python from coursepy.lang.parsing import make_parser, make_cfg grammar_text=\"\"\" E -> E O E E -> LP E RP E -> '1'|'2'|'3'|'4' O -> '+'|'*' LP -> '(' RP -> ')' \"\"\" parser = make_parser(make_cfg(grammar_text)) for e in \"3 + 4,3 + 4 * 2,( 3 + 4 ) * 2\".split(\",\"): print(f\"Parse(s)...","url": "https://umutozge.github.io/solutions/ex-arithmetic-grammar/"
  },{
    "title": "Solution: Completion",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-ccg-complete/"
  },{
    "title": "Solution: Logical form to lexicon and derivation",
    "excerpt":"               Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-ccg-derivation-2/"
  },{
    "title": "Solution: Lexicon to derivation",
    "excerpt":"@@svg|ex-ccg-derivation-1@@ @@svg|ex-ccg-derivation-2@@ @@svg|ex-ccg-derivation-3@@ @@svg|ex-ccg-derivation-4@@            Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-ccg-derivation/"
  },{
    "title": "Solution: English to FOL",
    "excerpt":"1. \\\\(\\forall x. stu'x\\to \\exists y. book'y \\land read'yx\\\\) 1. \\\\(\\exists x. book'x \\land \\forall y. stu'y \\to read'xy\\\\) 1. \\\\(\\neg\\exists x. stu'x \\land \\forall y. prof'y \\to like'yx  \\\\) 1. \\\\(\\forall x\\forall y. dict'x \\land read'xy \\to stu'y\\\\)           Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-eng2fol-prof/"
  },{
    "title": "Solution: Countermodels and entailment",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-countermodels/"
  },{
    "title": "Solution: FOL basics",
    "excerpt":"1. You have two predicates $p$ and $q$. Express the following situations in first order logic: 1. there is no $$p$$ that is not also $$q$$. @@math_item|content=$$\\forall x.px\\cond qx$$@@ 1. there is exactly one $$p$$. @@math_item|content=$$\\exists x.px\\land \\forall y. py \\cond y = x$$@@ 1. there are exactly two $p$s....","url": "https://umutozge.github.io/solutions/ex-fol-basics/"
  },{
    "title": "Solution: FOL to English",
    "excerpt":"1. _There is at least one student who read every book._ 1. _No professor is disliked by a student s/he likes._ 1. _Nothing reads what it likes._           Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-fol2eng-prof/"
  },{
    "title": "Solution: Basics",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-lambda-basics/"
  },{
    "title": "Solution: Notational conventions",
    "excerpt":"1. Restoration: 1. @@math_item|content=$$\\lambda f \\lambda g \\lambda h \\lambda x.(f(g(h x)))$$@@ $$\\equiv (\\lambda f.(\\lambda g.(\\lambda h.(\\lambda x.(f(g(h x)))))))$$ 1. @@math_item|content=$$xxxx$$@@ $$\\equiv (((xx)x)x)$$ 1. @@math_item|content=$$\\lambda x.x\\lambda y.y$$@@ $$\\equiv (\\lambda x.(x(\\lambda y.y)))$$ 1. @@math_item|content=$$\\lambda x.(x\\lambda y.yxx)x$$@@ $$\\equiv (\\lambda x.(x(\\lambda y.((yx)x)))x)$$ 1. Elimination: 1. @@math_item|content=$$(xy)$$@@ @@math_item|content=$$\\equiv xy$$@@ 1. @@math_item|content=$$(x(yz))$$@@ @@math_item|content=$$\\equiv x(yz)$$@@ 1....","url": "https://umutozge.github.io/solutions/ex-lambda-conventions/"
  },{
    "title": "Solution: Infer a term",
    "excerpt":"1. @@math_item|content=$$\\alpha (\\lambda x. walks'x) john' \\equiv_{\\beta} slow'(walks'john')$$@@ @@math_item|content=$$\\lambda p\\lambda x.slow'(p\\cnct{x})$$@@ 1. @@math_item|content=$$\\alpha (\\lambda x. walks'x) john' \\equiv_{\\beta} slow'walks'john'$$@@ @@math_item|content=$$\\lambda p\\lambda x.slow'p\\cnct{}x$$@@ Note that, first one obtains: @@math_item|content=$$slow'(\\lambda x.walks'x)john'$$@@ then, after $$\\eta-$$reduction, you get: @@math_item|content=$$slow'walks'john'$$@@ 1. @@math_item|content=$$\\alpha\\cnct{mary'}john'(\\lambda x.walks'x) \\equiv_{\\beta} walks'john' \\land walks'mary'$$@@ @@math_item|content=$$\\lambda x\\lambda y\\lambda p. p\\cnct{y} \\land p\\cnct{x}$$@@ 1....","url": "https://umutozge.github.io/solutions/ex-lambda-inference/"
  },{
    "title": "Solution: Reduction",
    "excerpt":"1. @@math_item|content=$$(\\lambda x. (m\\,\\, x))\\,\\,j$$@@ $$ \\begin{align*} \\equiv_\\beta &\\,\\, m\\,\\, j \\end{align*} $$ 1. @@math_item|content=$$(\\lambda y. (y\\,\\, j))\\,\\,m$$@@ $$ \\begin{align*} \\equiv_\\beta &\\,\\, m\\,\\, j \\end{align*} $$ 1. @@math_item|content=$$((\\lambda x.(\\lambda y. (y\\,\\,(y\\,\\, x))))\\,\\, j)\\,\\,m$$@@ $$ \\begin{align*} \\equiv_\\beta &\\,\\, (\\lambda y. (y\\,\\,(y\\,\\, j)))\\,\\, m \\\\ \\equiv_\\beta &\\,\\, m\\,\\,(m\\,\\, j) \\end{align*} $$ 1....","url": "https://umutozge.github.io/solutions/ex-lambda-reduction/"
  },{
    "title": "Solution: Translation",
    "excerpt":"1. No one speaks French. (Note: you can take _speak French_ as a single lexical item. But, if you like, try to take the two words separately.) @@math_item|content=$$\\neg\\exists x.sf'x$$@@ Decomposing _speak French_: @@math_item|content=$$\\neg\\exists y. speak'french'y$$@@ 1. No one speaks French or Arabic: @@math_item|content=$$\\neg\\exists x. sf'x \\lor sa'x$$@@\\\\ No one speaks...","url": "https://umutozge.github.io/solutions/ex-logic-translation/"
  },{
    "title": "Solution: Logical relations",
    "excerpt":"All the answers are given under the assumption that no model can have an empty domain. $$ \\begin{gather} \\forall x.\\con{p}x\\rightarrow \\con{q}x&\\not\\models &\\exists x.\\con{p}x\\\\ \\forall x.\\con{p}x\\rightarrow \\con{q}x&\\not\\models & \\exists x.\\con{q}x\\\\ \\exists x.\\con{p}x\\wedge \\con{q}x&\\models & \\exists x.\\con{p}x\\\\ \\forall x.\\con{p}x &\\models &\\exists x.\\con{p}x\\\\ \\neg\\exists x\\,\\con{r}x&\\models & \\forall x.\\neg\\con{r}x\\\\ \\forall x.\\con{p}x\\land\\con{r}x&\\not\\models & \\forall x.\\con{p}x\\rightarrow...","url": "https://umutozge.github.io/solutions/ex-logical-relations/"
  },{
    "title": "Solution: Model building",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-model-building/"
  },{
    "title": "Solution: Model manipulation",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-model-manipulation/"
  },{
    "title": "Solution: Model manipulation",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-model-manipulation-prof/"
  },{
    "title": "Solution: Model theory basics",
    "excerpt":"1. State whether each atomic formula is true or false in @@xref|eg-simple-model@@: $$ \\begin{gather*} \\con{student}\\con{anna}\\quad\\checkmark \\\\ \\con{book}\\con{anna}\\quad\\times\\\\ \\con{linguist}\\con{cara}\\quad\\checkmark\\\\ \\con{admire}\\con{ben}\\con{anna}\\quad\\checkmark\\\\ \\con{admire}\\con{anna}\\con{ben}\\quad\\times\\\\ \\end{gather*} $$ 1. Evaluate the following formulas in @@xref|eg-simple-model@@. $$ \\begin{gather*} \\interp{\\exists x.\\con{student}x} = 1\\\\ \\interp{\\forall x.\\con{student}x \\rightarrow \\con{linguist}x} = 0\\\\ \\interp{\\exists x.\\con{student}x \\land \\con{linguist}x} = 1\\\\ \\interp{\\forall x.\\con{book}x \\rightarrow...","url": "https://umutozge.github.io/solutions/ex-model-theory-basics/"
  },{
    "title": "Solution: PL parentheses",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-pl-parens/"
  },{
    "title": "Solution: The dark room",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-pl-room/"
  },{
    "title": "Solution: Rock, paper, scissors",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-rock-paper-scissors/"
  },{
    "title": "Solution: &quot;Telescope&quot; sentences",
    "excerpt":"```python from coursepy.lang.parsing import make_parser, make_cfg grammar_text = \"\"\" S -> NP VP NP -> Det N | Det N PP VP -> V NP | VP PP PP -> P NP Det -> 'the' | 'a' N -> 'dog' | 'owner' | 'leash' V -> 'found' P -> 'with'...","url": "https://umutozge.github.io/solutions/ex-simple-pst/"
  },{
    "title": "Solution: Subcategorization",
    "excerpt":"```python from coursepy.lang.parsing import make_parser, make_cfg ``` **Part 1:** Extend your grammar so that you can parse sentences like _Every student saw a dog with a telescope_, with its two readings (i.e., the one in which the dog has a telescope, and the one in which the student has a...","url": "https://umutozge.github.io/solutions/ex-subcat/"
  },{
    "title": "Solution: Truth in a model",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-truth-in-model-prof/"
  },{
    "title": "Solution: Peano comparison",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-peano-comp/"
  },{
    "title": "Solution: Peano Division",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-peano-div/"
  },{
    "title": "Solution: A module for Peano arithmetic",
    "excerpt":"It must be fairly straightforward to decide to start with the constructors. Define what is the base element in your system, and define how to construct other elements from this unique seed. One must, however, do this with some care. The correct approach is to first define the base element...","url": "https://umutozge.github.io/solutions/ex-peano-module/"
  },{
    "title": "Solution: Peano power",
    "excerpt":"  ```python from coursepy.math.peano import * ```    ```python def peano_pow(base, power):     assert peanop(base) and peanop(power)     if zerop(power):         return succ(zero())     else:         return  peano_mult(base, peano_pow(base, power[0])) ```           Back to exercise      Download .ipynb   Download .py   ","url": "https://umutozge.github.io/solutions/ex-peano-pow/"
  },{
    "title": "Solution: Peano subtraction",
    "excerpt":"  ```python from coursepy.math.peano import * ```    ```python def pred(a):     assert peanop(a)     if zerop(a):         return zero()     else:         return a[0] ```    ```python def peano_sub(a, b):     assert peanop(a) and peanop(b)     if zerop(b) or zerop(a):         return a     else:         return peano_sub(pred(a),pred(b)) ```           Back to exercise      Download .ipynb   Download .py   ","url": "https://umutozge.github.io/solutions/ex-peano-sub/"
  },{
    "title": "Solution: Four spades out",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-four-spades-out/"
  },{
    "title": "Solution: Eight rooks",
    "excerpt":"**Solution 1:** Let's place the rooks one by one, indexing them starting with 0. Let $$P(n)$$ denote the probabiity that the rook $$n$$ drops to a safe square given that the previous $$n-1$$ rooks were placed safely. Obviously $$P(0)$$ is 1. For $$P(1)$$, we have $$64 - 15$$ safe squares...","url": "https://umutozge.github.io/solutions/ex-eight-rooks/"
  },{
    "title": "Solution: Emilio's violin",
    "excerpt":"Let $$S$$ be the event that the violin is a Strad, and $$L$$ be the event that the violin has the label Emilio found. The probability we are interested in is $$P(S\\given L)$$. The Bayes' theorem (@@xref|th-bayes@@) says, $$ P(S\\given L) = \\frac{P(L\\given S)P(S)}{P(L\\given S)P(S)+P(L\\given \\neg S)P(\\neg S)} $$ The...","url": "https://umutozge.github.io/solutions/ex-emilios-violin/"
  },{
    "title": "Solution: Flip",
    "excerpt":"All you can expect from Python is to generate for you a random number in $$[1,0)$$. In an unbiased `flip` all the shots of `random` below 0.5 would be `True` and above would be `False`, or vice versa. Now you can adjust the bias of the `flip` with the parameter...","url": "https://umutozge.github.io/solutions/ex-flip/"
  },{
    "title": "Solution: Geometric",
    "excerpt":"Assuming you have a flipping function like: ```python def flip(p): \"\"\"Return True with probability p\"\"\" from random import random return random() we can define a recursive function like: ```python def geometric(p): return 1 if flip(p) else 1 + geometric(p) ``` Let's play a little with our creation: ```python def test_geometric(p,...","url": "https://umutozge.github.io/solutions/ex-geometric-rec/"
  },{
    "title": "Solution: Inspection batch",
    "excerpt":"The batch gets accepted if the randomly selected four items are all from the 95 non-defective items. Thinking in terms of a sequential model avails us of using the multiplication rule. The probability we are interested in is, $$ P(\\text{accept}) = \\frac{95}{100} \\cdot \\frac{94}{99} \\cdot \\frac{93}{98} \\cdot \\frac{92}{97} \\approx 0.814...","url": "https://umutozge.github.io/solutions/ex-inspection-batch/"
  },{
    "title": "Solution: King's sibling",
    "excerpt":"Not an easy one.[^wiki] The answer depends on the way you clarify the underlying process. Is the process that produces the data equivalent to \"two tosses of a fair coin\"? If so, what is the equivalent of the information we have in the present problem in the coin-tossing experiment? Is...","url": "https://umutozge.github.io/solutions/ex-kings-sibling/"
  },{
    "title": "Solution: Optimum order",
    "excerpt":"Let's name the three opponents as 1, 2, and 3, and let $$p_i$$ be the probability of winning against opponent $$i$$. Let's also take, without loss of generality, $$p_1 \\leq p_2 \\leq p_3$$, meaning that opponent 3 is the weakest. For a given order of opponents $$o_1, o_2 , o_3...","url": "https://umutozge.github.io/solutions/ex-middle-best/"
  },{
    "title": "Solution: More heads for Bob",
    "excerpt":"There is an elegant solution to the problem, which is, at least for me, not easy to come by. I'll come back to it after I discuss my not-so-elegant solution. If you already discovered the \"harder\" solution, congratulate yourself, and feel free to ignore the rest of this page. There...","url": "https://umutozge.github.io/solutions/ex-more-heads/"
  },{
    "title": "Solution: Parking cars",
    "excerpt":"The cars can line up in $$20!$$ different ways, too many variations for a simple parking space. There are 2 arrangments of the cars that alternate: starting with US-made and starting with foreign-made. The total number of arrangments is $${ 20 \\choose 10} $$, since a specific arrangment is about...","url": "https://umutozge.github.io/solutions/ex-parking-cars/"
  },{
    "title": "Solution: The prisoner's dilemma",
    "excerpt":"Let's name the prisoners $$A$$, $$B$$ and $$C$$, where ours is $$A$$. The two possible responses of the guard are $$G_B$$ and $$G_C$$. The prisoner $$A$$ thinks that the probability that he will be released is $$P(A_r)=2/3$$. He also thinks that the probability that his chances of being released gets...","url": "https://umutozge.github.io/solutions/ex-prisoners-dilemma/"
  },{
    "title": "Solution: A question of independence",
    "excerpt":"Here is the state space again: ![State space]({% tikz_img venn-for-cond %}){:.centered-image} One common mistake is to infer that $$y=0$$, thinking that independent events do not intersect. The definition of independence is: $$P(A\\cap B) = P(A)\\cdot P(B)$$ Therefore the independence of $$A$$ and $$B$$ entails that: $$y\\cdot t = x\\cdot z$$...","url": "https://umutozge.github.io/solutions/ex-question-of-independence/"
  },{
    "title": "Solution: Recursive jar",
    "excerpt":"The critical point to recognize is that we need to look at the exact same event from different perspectives. Conceptually, there appears to be a single event, which is described as \"the starting player wins with initially $$m$$ white, and $$n$$ black balls\". The probability of this event can be...","url": "https://umutozge.github.io/solutions/ex-recursive-jar/"
  },{
    "title": "Solution: Recursive jars",
    "excerpt":"Let's concentrate what happens when we move from one jar to the next. Symbolically, $$ p(w,k+1) = p(w,k) \\cdot \\frac{m+1}{m+n+1} + (1 - p(w,k)) \\cdot \\frac{m}{m+n+1} $$ where $$p(w,k)$$ is the probability of drawing a white ball from the jar numbered $$k$$. We know that, $$ p(w,1) = \\frac{m}{m+n} $$...","url": "https://umutozge.github.io/solutions/ex-recursive-jars/"
  },{
    "title": "Solution: Rolex",
    "excerpt":"Suppose that we have found that the word “Rolex” occurs in 250 of 2000 messages known to be spam and in 5 of 1000 messages known not to be spam. Estimate the probability that an incoming message containing the word “Rolex” is spam, assuming that it is equally likely that...","url": "https://umutozge.github.io/solutions/ex-rolex/"
  },{
    "title": "Solution: Second roll",
    "excerpt":"The exercise can be solved by using the definition of the conditional probability, or we can also compute the probability of the \"6 on second role\" event directly over the sample space using the fundamental axioms and theorems of probability. ### Without conditional probabiilty The sample space consists of the...","url": "https://umutozge.github.io/solutions/ex-second-throw/"
  },{
    "title": "Solution: Strange Bob",
    "excerpt":"The sample space has the following 9 outcomes, with the corresponding products: | Outcome | Product | |---------|---------| | (1,1) | 1 | | (1,2) | 2 | | (1,3) | 3 | | (2,1) | 2 | | (2,2) | 4 | | (2,3) | 6 | | (3,1)...","url": "https://umutozge.github.io/solutions/ex-strange-bob/"
  },{
    "title": "Solution: Swap game",
    "excerpt":"First let us get clear about the process that we are aiming to build a probabilistic model for, leaning a little on what we bring from programming, especially how we took computation to be a succession of states. To help with mental consolidation of the process, think of two jars...","url": "https://umutozge.github.io/solutions/ex-swap-game/"
  },{
    "title": "Solution: Two envelopes",
    "excerpt":"A tough problem. Let's call the unknown amounts $$a_1$$ and $$a_2$$ with $$a_1  d_2$$, a max $$X$$, call this event $$A$$.     - $$d_1 1$$ (by problem definition), $$P(B) > 0$$; therefore $$P(W) > \\frac{1}{2}$$, with the suggested strategy.           Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-two-envelopes/"
  },{
    "title": "Solution: The unfair coin",
    "excerpt":"The example is due to [John von Neumann](https://en.wikipedia.org/wiki/John_von_Neumann), taken from his 1951 paper [Various Techniques Used in Connection with Random Digits](https://mcnp-green.lanl.gov/pdf_files/InBook_Computing_1961_Neumann_JohnVonNeumannCollectedWorks_VariousTechniquesUsedinConnectionwithRandomDigits.pdf) The experiment consists of two tosses of the biased coin. If the result is `HT` you agree to count it as \"heads\"; if the result is `TH` you agree...","url": "https://umutozge.github.io/solutions/ex-unfair-coin/"
  },{
    "title": "Solution: Definitons over Venn",
    "excerpt":"{% capture img_url %}{% tikz_img venn-for-cond %}{% endcapture %} {% include figure-row.html src=img_url alt=\"Conditional Probability\" content=\" 1. \\\\( P(A\\given B) = \\frac{y}{y + z}\\\\) 1. \\\\( P(A\\given \\neg B) = \\frac{x}{x+t} \\\\) 1. \\\\( P(A\\cap \\neg B) = \\frac{x}{x+y+z+t}\\\\) 1. \\\\( P(B\\given A\\cap B) = 1 \\\\) 1. \\\\( P(A\\cup...","url": "https://umutozge.github.io/solutions/ex-venn-for-cond/"
  },{
    "title": "Solution: Count item",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-count-item/"
  },{
    "title": "Solution: Bubbling",
    "excerpt":"```python from functools import reduce from coursepy.typing import Sequence ``` ```python def bubble(seq: list[int]) -> list[int]: \"\"\"single pass bubble\"\"\" return\\ (seq if not seq else reduce( lambda store, it: store[:-1] + ([store[-1],it,] if store[-1] ```python bubble([3, 2, 1]) ``` ```output [2, 1, 3] ``` ```python bubble([3]) ``` ```output [3] ```...","url": "https://umutozge.github.io/solutions/ex-bubble/"
  },{
    "title": "Solution: Deep count",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-deep-count/"
  },{
    "title": "Solution: Dropping",
    "excerpt":"The solution for dropping from the front is trivial. For dropping from back, we first construct a table of size n+1 times n. For instance for dropping 3 items from the back of [1,2,3,4,5] we have: ``` None None None 1 None None 1 2 None 1 2 3 ```...","url": "https://umutozge.github.io/solutions/ex-drop/"
  },{
    "title": "Solution: Enumerating",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-enumerate/"
  },{
    "title": "Solution: Filtering",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-filter/"
  },{
    "title": "Solution: Flatten",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-flatten/"
  },{
    "title": "Solution: Modulo by while",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-iter-mod/"
  },{
    "title": "Solution: Power by while",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-iter-power/"
  },{
    "title": "Solution: Frequency count",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-freq-count/"
  },{
    "title": "Solution: Length",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-length/"
  },{
    "title": "Solution: Map tree",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-maptree/"
  },{
    "title": "Solution: Mapping",
    "excerpt":"With `proc`: ```python def mymap(func, seq): return proc(([],seq), lambda s: s[1], lambda s: (s[0]+func(s[1][0]))) ``` ```python mymap(lambda x:x,[1,2,3]) ``` ---------------------------------------------------------------------------NameError Traceback (most recent call last)Cell In[4], line 1 ----> 1 mymap(lambda x:x,[1,2,3])Cell In[3], line 2, in mymap(func, seq) 1 def mymap(func, seq): ----> 2 return proc(([],seq), lambda s: s[1], lambda...","url": "https://umutozge.github.io/solutions/ex-map/"
  },{
    "title": "Solution: Deep Max",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-max/"
  },{
    "title": "Solution: Maximum depth",
    "excerpt":"This is the shortest I could get.    ```python def maxdepth(seq):     \"\"\"Find the maximum nesting level in seq     In: list     Out: int     \"\"\"     if isinstance(seq, list):         return 0 if not seq else max(maxdepth(seq[0]) + 1, maxdepth(seq[1:]))     elif not isinstance(seq, list):         return -1 ```           Back to exercise      Download .ipynb   Download .py   ","url": "https://umutozge.github.io/solutions/ex-maxdepth/"
  },{
    "title": "Solution: Index",
    "excerpt":"```python def index(item, seq): return -1 if not seq else (0 if item == seq[0] else (1 + index(item, seq[1:]))) ``` might look like a good attempt, but it is not. You cannot return -1 for unsuccesful tries in this way. You must interfere in the \"upward\" flow of the...","url": "https://umutozge.github.io/solutions/ex-member-index/"
  },{
    "title": "Solution: Member",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-member/"
  },{
    "title": "Solution: Negative, Positive, or Zero",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-negpos/"
  },{
    "title": "Solution: Random partition",
    "excerpt":"Let's first load our randomization gun. ```python import random random.seed(42) rand = lambda : random.uniform(0, 1) ``` ### Random integer generation I prepared this solution shortly before I gave the final exam for COGS 502 on Spring 2026. I was able to realize the embarrassing complexity of my solution only...","url": "https://umutozge.github.io/solutions/ex-partition/"
  },{
    "title": "Solution: Permutation",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-permutation/"
  },{
    "title": "Solution: Power set",
    "excerpt":"  ```python def pset(seq):     if not seq:         return [[]]     else:         rest = pset(seq[1:])         return [[seq[0]] + x for x in rest] + rest ```           Back to exercise      Download .ipynb   Download .py   ","url": "https://umutozge.github.io/solutions/ex-powerset/"
  },{
    "title": "Solution: print",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-print/"
  },{
    "title": "Solution: Second largest",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-second-largest/"
  },{
    "title": "Solution: Seconds to minutes",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-secs2mins/"
  },{
    "title": "Solution: Temperature unit conversion",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-temperature-conversion/"
  },{
    "title": "Solution: Pride of an integer",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-pride-of-integers/"
  },{
    "title": "Solution: Sum of digits",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-sum-of-digits/"
  },{
    "title": "Solution: Proc seq",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-procseq/"
  },{
    "title": "Solution: Reversing",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-reverse/"
  },{
    "title": "Solution: Taking",
    "excerpt":"```python from coursepy.funcy.utils import proc, first, rest from coursepy.typing import Pred, Fn, Sequence ``` ```python def takewhile[T](alive: Pred[T], seq: Sequence[T], invert: bool = False, debug: bool = False) -> Sequence[T]: \"\"\"Return items from seq while alive(item) is true.\"\"\" def shift(state: tuple[Sequence[T], Sequence[T]]) -> tuple[Sequence[T], Sequence[T]]: return (*state[0], state[1][0]), state[1][1:] def...","url": "https://umutozge.github.io/solutions/ex-takewhile/"
  },{
    "title": "Solution: Remove",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-remove-last/"
  },{
    "title": "Solution: Reducing",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-reduce/"
  },{
    "title": "Solution: Shuffling",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-shuffle/"
  },{
    "title": "Solution: Zipping",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-zip/"
  },{
    "title": "Proof of Zero property of multiplication",
    "excerpt":"Proof not written yet.          Back to statement      ","url": "https://umutozge.github.io/proofs/th-mult-zero/"
  },{
    "title": "Solution: Insertion",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-insert/"
  },{
    "title": "Solution: Summation",
    "excerpt":"With `while`: ```python def mysum(seq): total = 0 while seq: total += seq[0] seq = seq[1:] return total ``` With `for`: ```python def mysum(seq): total = 0 for x in seq: total += x return total ``` With `proc`: ```python from funcutils import proc mysum = lambda seq: proc((0,seq), lambda...","url": "https://umutozge.github.io/solutions/ex-sum/"
  },{
    "title": "Solution: The law of cosines",
    "excerpt":"Solution not written yet.          Back to exercise      ","url": "https://umutozge.github.io/solutions/ex-law-of-cosines/"
  },{
    "title": "Proof of The division algorithm (alternative form)",
    "excerpt":"Proof not written yet.          Back to statement      ","url": "https://umutozge.github.io/proofs/th-division-algorithm-alt/"
  },{
    "title": "Proof of The division algorithm",
    "excerpt":"Proof not written yet.          Back to statement      ","url": "https://umutozge.github.io/proofs/th-division-algorithm/"
  },{
    "title": "Proof of The law of cosines",
    "excerpt":"Proof not written yet.          Back to statement      ","url": "https://umutozge.github.io/proofs/th-law-of-cosines/"
  },{
    "title": "Proof of Total Probability",
    "excerpt":"Proof not written yet.          Back to statement      ","url": "https://umutozge.github.io/proofs/th-total-probability/"
  },{
    "title": "Tags",
    "excerpt":"","url": "https://umutozge.github.io/tags/"
  }]