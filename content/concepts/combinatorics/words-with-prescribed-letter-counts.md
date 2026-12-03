---
title: 글자의 개수가 정해진 단어 (격자 경로)
title_en: Words with Prescribed Letter Counts (Lattice Paths)
aliases: [같은 것이 있는 순열, 중복집합의 순열, 다항계수, 격자 경로의 개수, words with prescribed letter counts, permutations of a multiset, multinomial coefficient, lattice paths]
kind: theorem
field: combinatorics
msc: ["05A10"]
level: undergrad
summary: 글자 1, …, r 로 쓴 단어 가운데 글자 i 가 정확히 k_i 번 나오는 것의 개수는, s_i = k_1 + ⋯ + k_i 로 두면 C(s_1, k_1)·C(s_2, k_2)⋯C(s_r, k_r) 이다. 글자가 두 가지이면 C(k_1 + k_2, k_1) 이고, (0, 0) 에서 (a, b) 로 가는 격자 경로는 C(a + b, a) 개이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, function-composition, mathematical-induction, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, well-ordering-principle, even-and-odd, finite-product, number-groups, finite-sums-in-a-ring, binomial-coefficient, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.1 Pascal's Arithmetical Triangle, 소절 'Lattice Paths', 문단 source/sec_counting-pascal.ptx:318–322, 395–401, 436–444, Example 3.1.3, 501–512; 3.6 Combinatorial Proofs, 소절 'More Proofs', 문단 source/sec_counting-proofs.ptx:513–552; 3.6 Additional Exercises 12번, source/exercises/counting-proofs.ptx:512–521; 3 Counting, 장 첫머리, source/ch_counting.ptx:28–32"
    checked: original
    note: "출처는 격자 경로를 격자점 두 개를 가로·세로로만 움직여 잇는 가장 짧은 길로 정의하고(318–322), (0, 0) 에서 (3, 2) 까지의 경로를 x 와 y 의 문자열로 적어 열 개를 나열하며(395–401), 마지막 걸음으로 나누어 파스칼 삼각형과 같은 덧셈 규칙을 보인다(436–444). Example 3.1.3 은 (0, 0) 에서 (4, 7) 까지의 경로를 \\binom{11}{7} = 330 으로 센다. 이 항목은 격자 경로를 처음부터 두 글자의 단어로 정의하고((5)), 개수를 (3)에서 얻는다. 소절 'More Proofs' 는 A 넷, B 셋, C 둘, D 하나로 된 10 글자 단어를 A 의 자리부터 고르는 셈 \\binom{10}{4}\\binom{6}{3}\\binom{3}{2}\\binom{1}{1} 과 D 의 자리부터 고르는 셈 \\binom{10}{1}\\binom{9}{2}\\binom{7}{3}\\binom{4}{4} 로 세어 두 식이 같다고 적는다(513–552). 이 항목의 (3)의 곱은 마지막 글자의 자리부터 고르는 셈이고, 그 단어에 쓰면 둘째 식과 같은 곱이 된다. Additional Exercises 12번은 'rearrange' 의 글자 재배열을 두 방법으로 세게 한다. 예시 '1 이 둘, 2 와 3 이 하나씩인 단어'는 'More Proofs' 의 단어 셈과 같은 발상이고, 예시 '(0, 0) 에서 (2, 2) 로 가는 격자 경로'는 395–401 의 나열과 같은 발상이다. 3장 첫머리(source/ch_counting.ptx:28–32)는 'anagram' 의 애너그램이 몇 개인지 묻는데, 같은 글자가 여러 번 나오는 단어의 글자 재배열로 (3)이 세는 것과 같은 종류의 대상이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.5 Choice with repetition, 다항계수 앞뒤의 문단과 식 (1.5.1), p.28–29; Exercises 1.5 의 2번, p.30; Exercises 1.3 의 1번, p.20"
    checked: original
    note: "출처는 중복집합 {m_1·a_1, …, m_n·a_n} 의 순열의 개수를, 같은 글자의 사본에 색을 칠해 구별한 M! 개의 순열에서 색을 지우면 m_1! 개씩 같아진다는 과대계산으로 M!/(m_1!⋯m_n!) 이라 하고 이것을 다항계수라 부르며, n = 2 이면 \\binom{M}{m_1} 이고 a_1 이 들어갈 m_1 개의 자리를 고르는 것으로도 볼 수 있다고 적는다(식 (1.5.1)). 이 항목은 계승의 나눗셈을 쓰지 않고, 글자 r 의 자리를 먼저 고르는 섬유 셈과 r 에 대한 귀납으로 곱의 꼴 (3)을 얻는다. 출처의 n = 2 인 설명은 이 항목의 (4)와 같은 발상이다. Exercises 1.5 의 2번은 Mississippi 의 글자의 순열을 세게 하고, Exercises 1.3 의 1번은 길거리 격자에서 (0, 0) 에서 (i, j) 로 가는 가장 짧은 길을 세게 한다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(경계 경우 k = 0, n ≤ 0, 하한이 음수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
집합, 함수와 그 같음, 역상 $w^{-1}(Y)$, 전단사, 역함수, 합성은 [[set]], [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[inverse-function|역관계와 역함수]], [[function-composition]]의 것이다. 유한집합, $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|X|$는 [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$와 길이 $n$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 합의 기호 $\sum_{i=1}^{r}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이고, 정수의 열의 곱은 [[finite-product|유한 곱]]의 것이다.

**단어.** $r$가 자연수이고 $n$이 $0$ 이상인 정수일 때, 글자 $1, \dots, r$로 쓴 **길이 $n$인 단어**(word)는 $\{1, \dots, r\}$의 원소의 길이 $n$인 열, 곧 함수 $w : \{1, \dots, n\} \to \{1, \dots, r\}$이다. $w(j)$를 $w$의 $j$번째 글자라 하고, 글자 $i$가 $w$에 **나오는 횟수**는 $|w^{-1}(\{i\})|$이다.

**글자의 개수가 정해진 단어.** $r$가 자연수이고 $k_1, \dots, k_r$가 $0$ 이상인 정수의 열이라 하자. $1 \le i \le r$이면 $s_i = \sum_{j=1}^{i} k_j$로 두고 $n = s_r$라 한다. 길이 $n$인 단어 $w$ 가운데 모든 $i \in \{1, \dots, r\}$에서 $|w^{-1}(\{i\})| = k_i$인 것 전체의 집합을 $W(k_1, \dots, k_r)$로 쓴다. 이 기호는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다. 아래에서 $r$, $k_1, \dots, k_r$, $s_i$, $n$은 위와 같다.

1. (부분합) $1 \le i \le r$이면 $s_i \ge 0$이고 $s_i \ge k_i$이다. $i \ge 2$이면 $s_i = s_{i-1} + k_i$이다. $s_1 = k_1$이다.
2. (마지막 글자의 자리로 나누기) $r \ge 2$이면 $W(k_1, \dots, k_r)$는 유한집합이고
   $$
   \begin{aligned}
   &|W(k_1, \dots, k_r)| = C(n, k_r) \\
   &\quad \cdot |W(k_1, \dots, k_{r-1})|
   \end{aligned}
   $$
   이다. 오른쪽의 $W(k_1, \dots, k_{r-1})$은 글자 $1, \dots, r - 1$로 쓴 길이 $s_{r-1}$인 단어의 집합이다. $r = 1$이면 $W(k_1)$은 모든 글자가 $1$인 단어 하나만을 원소로 갖는다.
3. (곱의 꼴) $W(k_1, \dots, k_r)$는 유한집합이고, 그 원소의 개수는 $i$번째 항이 $C(s_i, k_i)$인 길이 $r$인 정수의 열의 곱
   $$
   C(s_1, k_1)\, C(s_2, k_2) \cdots C(s_r, k_r)
   $$
   이다. 첫째 항은 $C(s_1, k_1) = C(k_1, k_1) = 1$이다.
4. (글자가 두 가지) $|W(k_1, k_2)| = C(k_1 + k_2, k_2) = C(k_1 + k_2, k_1)$이다.
5. (격자 경로) $a$, $b$가 $0$ 이상인 정수일 때, $(0, 0)$에서 $(a, b)$로 가는 **격자 경로**(lattice path)는 $W(a, b)$의 원소, 곧 글자 $1$이 $a$번, 글자 $2$가 $b$번 나오는 길이 $a + b$인 단어이다. 글자 $1$은 $x$ 방향으로 $1$만큼, 글자 $2$는 $y$ 방향으로 $1$만큼 가는 걸음으로 읽는다. $(0, 0)$에서 $(a, b)$로 가는 격자 경로는 $C(a + b, a)$개이다.

증명에서 정수의 계산과 부등식에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z6), (Z7)을, 정수끼리의 합, 차, 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, functions and their equality, the preimage $w^{-1}(Y)$, bijections, inverse functions and composition are as in the items on sets, functions, images and preimages, injections, surjections and bijections, inverse relations and inverse functions, and composition. Finite sets and $\{1, \dots, n\}$ are as in the item on finite sets, and the number of elements $|X|$ is as in the item on the uniqueness of the number of elements. The set of functions $B^A$ and sequences of length $n$ are those of the item on the number of functions, and the binomial coefficient $C(n, k)$ is that of the item on binomial coefficients. The summation symbol $\sum_{i=1}^{r}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (item (1) of the item on number groups), and the product of a sequence of integers is that of the item on finite products.

**Words.** For a natural number $r$ and an integer $n \ge 0$, a **word** of length $n$ in the letters $1, \dots, r$ is a sequence of length $n$ of elements of $\{1, \dots, r\}$, that is, a function $w : \{1, \dots, n\} \to \{1, \dots, r\}$. We call $w(j)$ the $j$th letter of $w$, and the **number of occurrences** of the letter $i$ in $w$ is $|w^{-1}(\{i\})|$.

**Words with prescribed letter counts.** Let $r$ be a natural number and $k_1, \dots, k_r$ a sequence of integers $\ge 0$. For $1 \le i \le r$ put $s_i = \sum_{j=1}^{i} k_j$, and let $n = s_r$. The set of all words $w$ of length $n$ with $|w^{-1}(\{i\})| = k_i$ for every $i \in \{1, \dots, r\}$ is written $W(k_1, \dots, k_r)$. This symbol is a name used only in this item.

The following hold. Below, $r$, $k_1, \dots, k_r$, $s_i$ and $n$ are as above.

1. (Partial sums) If $1 \le i \le r$, then $s_i \ge 0$ and $s_i \ge k_i$. If $i \ge 2$, then $s_i = s_{i-1} + k_i$. Also $s_1 = k_1$.
2. (Splitting by the positions of the last letter) If $r \ge 2$, then $W(k_1, \dots, k_r)$ is finite and
   $$
   \begin{aligned}
   &|W(k_1, \dots, k_r)| = C(n, k_r) \\
   &\quad \cdot |W(k_1, \dots, k_{r-1})|,
   \end{aligned}
   $$
   where $W(k_1, \dots, k_{r-1})$ on the right is the set of words of length $s_{r-1}$ in the letters $1, \dots, r - 1$. If $r = 1$, then $W(k_1)$ has as its only element the word all of whose letters are $1$.
3. (Product form) $W(k_1, \dots, k_r)$ is finite, and its number of elements is the product
   $$
   C(s_1, k_1)\, C(s_2, k_2) \cdots C(s_r, k_r)
   $$
   of the sequence of integers of length $r$ whose $i$th term is $C(s_i, k_i)$. The first term is $C(s_1, k_1) = C(k_1, k_1) = 1$.
4. (Two letters) $|W(k_1, k_2)| = C(k_1 + k_2, k_2) = C(k_1 + k_2, k_1)$.
5. (Lattice paths) For integers $a, b \ge 0$, a **lattice path** from $(0, 0)$ to $(a, b)$ is an element of $W(a, b)$, that is, a word of length $a + b$ in which the letter $1$ occurs $a$ times and the letter $2$ occurs $b$ times. The letter $1$ is read as a step of length $1$ in the $x$ direction and the letter $2$ as a step of length $1$ in the $y$ direction. There are $C(a + b, a)$ lattice paths from $(0, 0)$ to $(a, b)$.

In the proofs, for computations and inequalities with integers we use the arithmetic laws accepted in the statement of the well-ordering principle together with (Z6) and (Z7), and the accepted fact that sums, differences and products of integers are integers.
:::

## 직관

글자 카드 $n$장을 한 줄로 놓는데, 카드에 적힌 글자 $i$가 $k_i$장씩 있다고 합시다. 먼저 맨 마지막 글자 $r$의 카드를 놓을 자리 $k_r$개를 $n$개의 자리 가운데서 고르면 $C(n, k_r)$가지입니다. 남은 $n - k_r$개의 자리를 차례대로 다시 번호 매기면, 나머지 카드를 놓는 일은 글자가 하나 적은 같은 문제입니다. 카드를 놓은 줄이 단어, 글자 $r$의 자리 집합이 증명의 섬유를 가르는 값 $w^{-1}(\{r\})$, 남은 자리를 다시 번호 매기는 것이 전단사 $h$입니다.

자리를 고르는 순서는 어느 글자부터여도 같은 답을 주어야 하므로, 곱의 꼴은 글자를 늘어놓는 순서만큼 여러 가지로 쓸 수 있습니다. 이 항목은 마지막 글자부터 고르는 꼴 하나를 진술합니다. 글자가 두 가지일 때는 한 글자의 자리를 고르면 나머지가 정해지므로 이항계수 하나가 됩니다. 격자 경로는 $x$ 방향 걸음과 $y$ 방향 걸음을 늘어놓은 순서이므로 이 경우입니다.

## 증명

:::idea
단어 $w$에 글자 $r$가 나오는 자리의 집합 $w^{-1}(\{r\})$을 대응시키면 그 값은 원소 $k_r$개인 부분집합이다. 같은 자리 집합 $S$를 갖는 단어는, 남은 자리 $\{1, \dots, n\} - S$를 $\{1, \dots, n - k_r\}$과 짝짓는 전단사로, 글자가 $r - 1$개인 단어와 하나씩 짝지어진다. 섬유의 크기가 같으므로 섬유로 나누어 세기로 (2)가 나오고, $r$에 대한 귀납으로 (3)이 나온다.
:::

:::hint
$S$를 정하면 $w$의 값이 $S$ 위에서는 모두 $r$이고 $S$ 밖에서는 $r$이 아닙니다. 그러니 $w$를 $S$ 밖으로 제한한 것만 알면 $w$가 정해집니다.
:::

:::proof
**(1)의 증명.** [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 $s_1 = k_1$이고, $i \ge 2$이면 같은 항목의 (2)에 의해 $s_i = s_{i-1} + k_i$이다. $s_i \ge 0$이고 $s_i \ge k_i$임을 $i$에 대한 [[mathematical-induction]]으로 보인다. $i = 1$이면 $s_1 = k_1 \ge 0$이다. $s_{i-1} \ge 0$이면 (Z7)에 의해 $s_i = s_{i-1} + k_i \ge 0 + k_i = k_i \ge 0$이고, (Z6)에 의해 $s_i \ge 0$이다.

**(2)의 증명.** 먼저 $r = 1$이라 하자. 그러면 $n = s_1 = k_1$이고, 길이 $n$인 단어는 $\{1, \dots, n\}$에서 $\{1\}$로의 함수이다. 그런 함수는 모든 자리에서 값이 $1$인 함수 $u$ 하나뿐이다(함수의 같음). $u^{-1}(\{1\}) = \{1, \dots, n\}$은 [[finite-set]]의 (F2)에 의해 원소를 $n = k_1$개 가지므로 $u \in W(k_1)$이다.

$r \ge 2$라 하고 $W = W(k_1, \dots, k_r)$, $W' = W(k_1, \dots, k_{r-1})$로 쓴다. (1)에 의해 $n - k_r = s_{r-1} \ge 0$이다. $N = \{1, \dots, n\}$으로 둔다.

*자리 집합으로 가는 함수.* $w \in W$이면 $w^{-1}(\{r\}) \subseteq N$이고 원소를 $k_r$개 가지므로 $w^{-1}(\{r\}) \in \mathscr{P}_{k_r}(N)$이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 기호). [[recursion-theorem|재귀 정리]]의 (1)에 의해 $p(w) = w^{-1}(\{r\})$로 정한 함수 $p : W \to \mathscr{P}_{k_r}(N)$이 있다. 그 항목의 (1)과 (F2)에 의해 $\mathscr{P}_{k_r}(N)$은 원소를 $C(n, k_r)$개 갖는 유한집합이다.

*섬유의 크기.* $S \in \mathscr{P}_{k_r}(N)$을 하나 정한다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $N - S$는 원소를 $n - k_r = s_{r-1}$개 가지므로, 전단사 $h : \{1, \dots, s_{r-1}\} \to N - S$가 하나 있다. $w \in p^{-1}(\{S\})$이면 $x \in N - S$에서 $w(x) \ne r$이므로 $w(x) \in \{1, \dots, r - 1\}$이고, 따라서 합성 $w \circ h$는 $\{1, \dots, s_{r-1}\}$에서 $\{1, \dots, r - 1\}$로의 함수이다. $1 \le i \le r - 1$이면 $w^{-1}(\{i\}) \subseteq N - S$이고
$$
(w \circ h)^{-1}(\{i\}) = h^{-1}\bigl(w^{-1}(\{i\})\bigr)
$$
이다. $h$는 전단사이므로 그 역 $h^{-1}$을 $w^{-1}(\{i\})$로 제한한 함수는 단사이고 상이 $h^{-1}(w^{-1}(\{i\}))$이다. [[image-of-finite-set|유한집합의 상]]의 (2)에 의해 이 집합은 $w^{-1}(\{i\})$와 같은 $k_i$개의 원소를 갖는다. 따라서 $w \circ h \in W'$이고, $\Lambda(w) = w \circ h$로 정한 함수 $\Lambda : p^{-1}(\{S\}) \to W'$이 있다.

거꾸로 $v \in W'$이면 $x \in S$에서 값이 $r$이고 $x \in N - S$에서 값이 $v(h^{-1}(x))$인 함수 $\Theta(v) : N \to \{1, \dots, r\}$을 정한다(재귀 정리의 (1)). $\Theta(v)^{-1}(\{r\}) = S$이다($v$의 값은 $r - 1$ 이하이다). $1 \le i \le r - 1$이면 $\Theta(v)^{-1}(\{i\}) = h(v^{-1}(\{i\}))$이고, $h$가 단사이므로 유한집합의 상의 (2)에 의해 원소가 $k_i$개이다. 따라서 $\Theta(v) \in p^{-1}(\{S\})$이다.

$x \in N - S$이면 $h(y) = x$인 $y = h^{-1}(x)$에서 $\Theta(\Lambda(w))(x) = (w \circ h)(h^{-1}(x)) = w(x)$이고, $x \in S$이면 둘 다 $r$이므로 $\Theta(\Lambda(w)) = w$이다. $y \in \{1, \dots, s_{r-1}\}$이면 $h(y) \in N - S$이므로 $\Lambda(\Theta(v))(y) = \Theta(v)(h(y)) = v(y)$이고, $\Lambda(\Theta(v)) = v$이다. 그러므로 $\Lambda$는 전단사이다($\Lambda(w) = \Lambda(w')$이면 $w = \Theta(\Lambda(w)) = \Theta(\Lambda(w')) = w'$이고, $v = \Lambda(\Theta(v))$이다).

*유한성.* $W'$의 원소는 $\{1, \dots, r - 1\}^{\{1, \dots, s_{r-1}\}}$의 원소이고, 이 집합은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 유한집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $W'$은 유한집합이다. 앞 문단에 의해 모든 섬유가 원소를 $|W'|$개 가지므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (3)에 의해 $W$는 유한집합이고 $|W| = C(n, k_r) \cdot |W'|$이다.

**(3)의 증명.** $r$에 대한 귀납법으로 "모든 $0$ 이상인 정수의 열 $k_1, \dots, k_r$에 대하여 $W(k_1, \dots, k_r)$는 원소를 $q_r = C(s_1, k_1) \cdots C(s_r, k_r)$개 갖는다"를 보인다. $r = 1$이면 (2)에 의해 원소가 하나이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 $q_1 = C(k_1, k_1) = 1$이다. $r - 1$에서 성립하면 (2)와 귀납 가정에 의해 $|W(k_1, \dots, k_r)| = C(s_r, k_r) \cdot q_{r-1}$이고, [[finite-product|유한 곱]]의 정의와 정수의 곱셈의 교환법칙에 의해 이것은 $q_r$이다. 열 $k_1, \dots, k_{r-1}$의 부분합은 원래 열의 $s_1, \dots, s_{r-1}$과 같다(같은 항의 합이다).

**(4)의 증명.** (3)을 $r = 2$에 쓰면 $|W(k_1, k_2)| = C(k_1, k_1) \cdot C(k_1 + k_2, k_2) = C(k_1 + k_2, k_2)$이다. [[binomial-coefficient|이항계수]]의 (3)에 의해 $C(k_1 + k_2, k_2) = C(k_1 + k_2, k_1)$이다.

**(5)의 증명.** (4)를 $k_1 = a$, $k_2 = b$에 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[1 이 둘, 2 와 3 이 하나씩인 단어]
$r = 3$, $(k_1, k_2, k_3) = (2, 1, 1)$이면 $s_1 = 2$, $s_2 = 3$, $s_3 = 4$이고 (3)에 의해 단어는 $C(2, 2) \cdot C(3, 1) \cdot C(4, 1) = 1 \cdot 3 \cdot 4 = 12$개입니다. (2)대로 글자 $3$의 자리로 나누면, 자리가 $4$가지이고 자리마다 남은 세 자리에 $1, 1, 2$를 놓는 단어가 $3$개($112$, $121$, $211$)씩입니다. 예컨대 글자 $3$이 둘째 자리에 오는 단어는 $1312$, $1321$, $2311$입니다.
:::

:::example[(0, 0) 에서 (2, 2) 로 가는 격자 경로]
(5)에 의해 $C(4, 2) = 6$개이고, 단어로 적으면 $1122$, $1212$, $1221$, $2112$, $2121$, $2211$입니다. 단어 $1221$은 $(0, 0) \to (1, 0) \to (1, 1) \to (1, 2) \to (2, 2)$로 가는 길입니다.
:::

:::counterexample[이미 쓴 자리를 빼지 않은 곱]
"글자 $1$의 자리를 $C(n, k_1)$가지, 글자 $2$의 자리를 $C(n, k_2)$가지로 고르므로 $C(n, k_1) \cdot C(n, k_2)$개"라고 하면 틀립니다. $k_1 = k_2 = 1$, $n = 2$에서 이 곱은 $2 \cdot 2 = 4$이지만 단어는 $12$와 $21$의 두 개뿐이고, (4)는 $C(2, 1) = 2$를 줍니다. 둘째 글자의 자리는 첫째 글자가 쓰고 남은 자리에서 골라야 합니다.
:::

## 확인 질문

:::check[글자 $1$이 한 번, $2$와 $3$이 두 번씩 나오는 길이 $5$인 단어는 몇 개인가?]
$s_1 = 1$, $s_2 = 3$, $s_3 = 5$이므로 (3)에 의해 $C(1, 1) \cdot C(3, 2) \cdot C(5, 2) = 1 \cdot 3 \cdot 10 = 30$개입니다.
:::

:::check[$W(0, 3)$의 원소는 무엇인가?]
$s_2 = 3$이고 (4)에 의해 원소는 $C(3, 3) = 1$개이며, 글자 $2$만 세 번 쓴 단어 $222$입니다. 글자 $1$이 나오는 횟수가 $0$인 것도 허락됩니다.
:::
