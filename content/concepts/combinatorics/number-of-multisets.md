---
title: 중복집합의 개수 (별과 막대)
title_en: Number of Multisets (Stars and Bars)
aliases: [별과 막대, 중복조합, 방정식의 0 이상인 정수해의 개수, 하한이 있는 정수해, stars and bars, sticks and stones, number of multisets, combinations with repetition]
kind: theorem
field: combinatorics
msc: ["05A10", "05A15"]
level: undergrad
summary: k 가 자연수이고 n 이 0 이상인 정수이면 x_1 + ⋯ + x_k = n 인 0 이상인 정수의 열은 C(n + k − 1, k − 1) 개이고, 원소가 k 개인 유한집합 위의 크기가 n 인 중복집합도 그만큼 있다. 하한 x_i ≥ c_i 가 있으면 C(n − c + k − 1, k − 1) 개(c 는 하한의 합, n ≥ c 일 때)이고, 모두 1 이상이면 C(n − 1, k − 1) 개이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, inverse-function, function-composition, mathematical-induction, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, well-ordering-principle, even-and-odd, number-groups, finite-sums-in-a-ring, binomial-coefficient, sum-over-a-finite-set, counting-by-fibres, number-of-functions, number-of-subsets-of-given-size, binomial-coefficient-identities, multiset]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "3.5 Counting Multisets, 소절 'Have Some Cookies', 문단 source/sec_counting-multisets.ptx:271–302, 333–352, 소절 'Representing Multisets with Bit Strings', 444–495, Example 3.5.5, 500–532, Example 3.5.6, 534–559, Example 3.5.7, 561–632; 3.5 Additional Exercises 3번, source/exercises/counting-multisets.ptx:137–162; 3 Counting, 장 첫머리, source/ch_counting.ptx:22–26"
    checked: original
    note: "출처는 쿠키 일곱 개를 아이 넷에게 나누는 방법을 세면서 4⁷ 이 틀린 답인 까닭을 적고(283–302), 결과를 합이 7 인 0 이상인 수 네 개의 열로 적은 뒤(342–347), 돌(stone)과 막대(stick)의 그림으로 바꾸어 길이 10, 무게 3 인 비트열로 \\binom{10}{3} = 120 을 얻는다(444–477, 'stars and bars' 라는 이름도 적는다). 모두 하나 이상 받는 경우는 돌 사이의 빈자리에 막대를 놓는 셈과 먼저 하나씩 나누어 주는 셈으로 \\binom{6}{3} 을 얻는다(482–492). Example 3.5.7 은 x_1 + ⋯ + x_5 = 13 의 정수해를 x_i ≥ 0, x_i > 0, x_i ≥ 2 의 세 경우로 센다. 출처는 중복집합과 그림 사이의 대응이 전단사라는 것을 Additional Exercises 3번에서 연습문제로 둔다. 이 항목의 (1)은 그 대응을 쓰지 않고, 마지막 항의 값으로 섬유를 나누는 귀납과 하키 스틱 항등식으로 증명한다. (4)의 하한 옮기기는 482–492 의 '먼저 하나씩 나누어 주기'와 Example 3.5.7 의 셋째 경우와 같은 발상이고, 예시 '모두 1 이상인 해'는 Example 3.5.7 의 둘째 경우와 같은 발상이다. 반례 '함수로 센 중복집합'은 283–302 의 틀린 답 4⁷ 과 같은 발상이다. 예시 '세 가지 맛에서 네 개 고르기'는 Example 3.5.5(맛 열 가지에서 여섯 숟가락)와 같은 발상이다. 3장 첫머리(source/ch_counting.ptx:22–26)는 쿠키 10 개를 7 명에게 나누는 방법의 수를 묻는데, 소절 'Have Some Cookies' 가 쿠키 일곱 개와 아이 넷으로 푸는 것과 같은 꼴의 물음이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "1.5 Choice with repetition, 부분중복집합의 개수를 세는 문단, p.28, Example 1.5.1, p.29, Example 1.5.2, p.30"
    checked: original
    note: "출처는 {∞·a_1, …, ∞·a_n} 의 크기 k 인 부분중복집합을, k + n − 1 개의 빈칸에 표시 n − 1 개를 놓는 방법과 대응시켜 \\binom{k+n−1}{n−1} 개라고 적는다. Example 1.5.1 은 x_1 + x_2 + x_3 + x_4 = 20 의 0 이상인 정수해가 그런 부분중복집합과 일대일로 대응한다고 하여 \\binom{20+4−1}{20} 을 얻고, 일반 꼴 Σ_{i=1}^{n} x_i = k 의 해가 \\binom{k+n−1}{k} 개라고 적는다. Example 1.5.2 는 하한 x_1 ≥ 0, x_2 ≥ 1, x_3 ≥ 2, x_4 ≥ −1 을 y_i = x_i − (하한) 으로 옮겨 0 이상인 해로 바꾼다. 이 항목의 (4)는 같은 옮기기를 정수인 하한 일반에 대해 진술하고, 하한의 합이 n 보다 큰 경우도 적는다. 확인 질문 '$x_1 + x_2 + x_3 = 6$이고 $x_1 \\ge 2$, $x_2 \\ge 0$, $x_3 \\ge 0$인 정수해는 몇 개인가?'는 Example 1.5.2 와 같은 발상이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(경계 경우 k = 0, n ≤ 0, 하한이 음수). 독립 검토 없음."
added: 2026-12-02
---

:::statement
함수와 그 같음, 제한, 전단사, 합성은 [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[function-composition]]의 것이고, 유한집합과 원소의 개수 $|X|$는 [[finite-set]], [[number-of-elements-is-unique]]의 것이다. 함수 전체의 집합 $B^A$와 길이 $k$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 중복집합, 그 크기, $\mathbb{Z}_{\ge 0}$은 [[multiset|중복집합]]의 것이다. 합의 기호 $\sum_{i=1}^{k}$는 덧셈군 $(\mathbb{Z}, +)$([[number-groups|수로 이루어진 군]]의 (1))에서의 [[finite-sums-in-a-ring|환의 유한 합]]이다.

$k$가 $0$ 이상인 정수이고 $n$이 정수일 때, $0$ 이상인 정수의 길이 $k$인 열 가운데 합이 $n$인 것 전체의 집합을
$$
\begin{aligned}
\mathcal{X}(k, n) = \Bigl\{x \in {}&\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}} : \\
&\sum_{i=1}^{k} x_i = n\Bigr\}
\end{aligned}
$$
로 쓴다. 곧 방정식 $x_1 + \cdots + x_k = n$의 $0$ 이상인 정수해 전체이다. 이 기호는 이 항목 안에서 쓰는 이름이다.

다음이 성립한다.

1. (별과 막대) $k$가 자연수이고 $n$이 $0$ 이상인 정수이면 $\mathcal{X}(k, n)$은 유한집합이고
   $$
   \begin{aligned}
   &|\mathcal{X}(k, n)| \\
   &\quad = C(n + k - 1, k - 1)
   \end{aligned}
   $$
   이다.
2. (경계) $n < 0$이면 모든 $k \ge 0$에서 $\mathcal{X}(k, n) = \emptyset$이다. $\mathcal{X}(0, 0)$은 빈 열 하나만을 원소로 갖고, $n \ne 0$이면 $\mathcal{X}(0, n) = \emptyset$이다.
3. (중복집합의 개수) $A$가 원소를 $k$개 갖는 집합이고 $k \ge 1$이며 $n \ge 0$이면, $A$ 위의 중복집합 가운데 크기가 $n$인 것은 정확히 $C(n + k - 1, k - 1)$개이다.
4. (하한 옮기기) $k$가 자연수이고 $c_1, \dots, c_k$가 정수의 열이며 $c = \sum_{i=1}^{k} c_i$, $n$이 정수라 하자. 정수의 길이 $k$인 열 $x$ 가운데 모든 $i$에서 $x_i \ge c_i$이고 $\sum_{i=1}^{k} x_i = n$인 것 전체의 집합은 $n \ge c$이면 원소를 $C(n - c + k - 1, k - 1)$개 갖고, $n < c$이면 공집합이다.
5. (모두 $1$ 이상) $k$가 자연수이면, 정수의 길이 $k$인 열 $x$ 가운데 모든 $i$에서 $x_i \ge 1$이고 $\sum_{i=1}^{k} x_i = n$인 것은 $n \ge 1$이면 $C(n - 1, k - 1)$개이고 $n \le 0$이면 하나도 없다.

증명에서 정수의 계산과 부등식에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Functions and their equality, restriction, bijections and composition are as in the items on functions, injections, surjections and bijections, and composition, and finite sets and the number of elements $|X|$ are as in the items on finite sets and the uniqueness of the number of elements. The set of functions $B^A$ and sequences of length $k$ are those of the item on the number of functions, and the binomial coefficient $C(n, k)$ is that of the item on binomial coefficients. Multisets, their size and $\mathbb{Z}_{\ge 0}$ are those of the item on multisets. The summation symbol $\sum_{i=1}^{k}$ is the finite sum in a ring taken in the additive group $(\mathbb{Z}, +)$ (item (1) of the item on number groups).

For an integer $k \ge 0$ and an integer $n$, the set of all sequences of length $k$ of integers $\ge 0$ whose sum is $n$ is written
$$
\begin{aligned}
\mathcal{X}(k, n) = \Bigl\{x \in {}&\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}} : \\
&\sum_{i=1}^{k} x_i = n\Bigr\},
\end{aligned}
$$
that is, the set of all nonnegative integer solutions of the equation $x_1 + \cdots + x_k = n$. This symbol is a name used only in this item.

The following hold.

1. (Stars and bars) If $k$ is a natural number and $n$ is an integer with $n \ge 0$, then $\mathcal{X}(k, n)$ is finite and
   $$
   \begin{aligned}
   &|\mathcal{X}(k, n)| \\
   &\quad = C(n + k - 1, k - 1).
   \end{aligned}
   $$
2. (Boundary cases) If $n < 0$, then $\mathcal{X}(k, n) = \emptyset$ for every $k \ge 0$. $\mathcal{X}(0, 0)$ has the empty sequence as its only element, and $\mathcal{X}(0, n) = \emptyset$ if $n \ne 0$.
3. (Number of multisets) If $A$ is a set with $k$ elements, $k \ge 1$ and $n \ge 0$, then exactly $C(n + k - 1, k - 1)$ multisets on $A$ have size $n$.
4. (Shifting lower bounds) Let $k$ be a natural number, $c_1, \dots, c_k$ a sequence of integers, $c = \sum_{i=1}^{k} c_i$, and $n$ an integer. The set of all sequences $x$ of length $k$ of integers with $x_i \ge c_i$ for every $i$ and $\sum_{i=1}^{k} x_i = n$ has $C(n - c + k - 1, k - 1)$ elements if $n \ge c$, and is empty if $n < c$.
5. (All at least $1$) If $k$ is a natural number, then the number of sequences $x$ of length $k$ of integers with $x_i \ge 1$ for every $i$ and $\sum_{i=1}^{k} x_i = n$ is $C(n - 1, k - 1)$ if $n \ge 1$, and there are none if $n \le 0$.

In the proofs, for computations and inequalities with integers we use the arithmetic laws accepted in the statement of the well-ordering principle together with (Z5)–(Z7), and the accepted fact that sums and differences of integers are integers.
:::

## 직관

같은 사탕 $n$개를 아이 $k$명에게 나누는 방법을 셉니다. 아이 $i$가 받는 개수가 $x_i$이고, 사탕은 서로 구별되지 않으므로 나누는 방법은 열 $x_1, \dots, x_k$로 정해집니다. 아이의 집합이 $A$, 나누는 방법이 크기 $n$인 중복집합, 사탕의 수가 크기입니다. 사탕 $n$개를 한 줄로 늘어놓고 아이 사이의 경계로 막대 $k - 1$개를 끼우면 $n + k - 1$개의 자리 가운데 막대의 자리 $k - 1$개를 고르는 것이 되어 $C(n + k - 1, k - 1)$이 나옵니다. 이것이 "별과 막대"라는 이름의 그림입니다.

이 항목의 증명은 그림의 대응 대신 마지막 아이가 받는 개수 $j$로 경우를 나눕니다. 마지막 아이가 $j$개를 받으면 나머지 $n - j$개를 $k - 1$명이 나누므로, 아이 수에 대한 귀납과 이항계수의 하키 스틱 항등식으로 같은 수를 얻습니다. 하한이 있으면 먼저 하한만큼씩 나누어 주고 남은 것을 나누면 됩니다.

## 증명

:::idea
$\mathcal{X}(k + 1, n)$의 원소를 마지막 항 $x_{k+1} = j$의 값으로 나누면, 각 섬유는 앞 $k$개 항으로 이루어진 $\mathcal{X}(k, n - j)$와 짝지어진다. 귀납 가정으로 섬유의 크기를 넣고 $j$를 $n - j$로 바꾸어 더하면 하키 스틱 항등식의 꼴이 된다. 하한은 $x_i - c_i$로 옮겨 없앤다.
:::

:::hint
$j$가 $0$부터 $n$까지 움직일 때 $C(n - j + k - 1, k - 1)$을 더하는 것은 $C(i + k - 1, k - 1)$을 $i = 0$부터 $n$까지 더하는 것과 같습니다. 첨자를 $k - 1$만큼 옮기면 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)를 쓸 수 있습니다.
:::

:::proof
**(2)의 증명.** $x \in \mathbb{Z}_{\ge 0}^{\{1, \dots, k\}}$이면 $x$는 $\{1, \dots, k\}$ 위의 중복집합이므로, [[multiset|중복집합]]의 (2)와 (3)에 의해 $\sum_{i=1}^{k} x_i$는 그 크기와 같은 $0$ 이상인 정수이다. 따라서 $n < 0$이면 (Z5)에 의해 $\mathcal{X}(k, n) = \emptyset$이다. $k = 0$이면 [[finite-set]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이고 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 $\mathbb{Z}_{\ge 0}^{\emptyset} = \{\emptyset\}$이며, [[finite-sums-in-a-ring|환의 유한 합]]의 (1)에 의해 빈 열의 합은 $0$이다. 따라서 $\mathcal{X}(0, 0) = \{\emptyset\}$이고 $n \ne 0$이면 $\mathcal{X}(0, n) = \emptyset$이다.

**(1)의 증명.** 자연수 $k$에 대하여 $T(k)$를 "$0$ 이상인 모든 정수 $n$에 대하여 $\mathcal{X}(k, n)$은 원소를 $C(n + k - 1, k - 1)$개 갖는 유한집합이다"로 두고 [[mathematical-induction]]으로 보인다.

*기초 단계.* 환의 유한 합의 (1)에 의해 $\sum_{i=1}^{1} x_i = x_1$이므로 $\mathcal{X}(1, n)$은 $1$에서의 값이 $n$인 함수 $\{(1, n)\}$ 하나만을 원소로 갖는다($n \ge 0$이므로 $n \in \mathbb{Z}_{\ge 0}$). [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n, 0) = 1$이므로 $T(1)$이 참이다.

*귀납 단계.* $T(k)$가 참이라 하고 $n \ge 0$이라 하자. $x \in \mathcal{X}(k + 1, n)$이면 [[adding-or-removing-an-element|제한]] $x' = x|_{\{1, \dots, k\}}$는 $\mathbb{Z}_{\ge 0}^{\{1, \dots, k\}}$의 원소이고 환의 유한 합의 (2)에 의해
$$
n = \sum_{i=1}^{k} x_i + x_{k+1}
$$
이다. (2)의 증명에서처럼 $\sum_{i=1}^{k} x_i \ge 0$이므로 (Z7)에 의해 $x_{k+1} \le n$이고, $x_{k+1} \ge 0$이다. 따라서 $x_{k+1} \in \{0, \dots, n\}$이고([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 정수 구간), [[recursion-theorem|재귀 정리]]의 (1)에 의해 $p(x) = x_{k+1}$로 정한 함수 $p : \mathcal{X}(k + 1, n) \to \{0, \dots, n\}$이 있다.

$j \in \{0, \dots, n\}$이면 섬유 $p^{-1}(\{j\})$와 $\mathcal{X}(k, n - j)$ 사이에 전단사가 있다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)를 $A = \{1, \dots, k\}$, 새 원소 $k + 1$, $B = \mathbb{Z}_{\ge 0}$에 쓰면 $x$에 $(x|_{\{1, \dots, k\}}, x_{k+1})$을 대응시키는 $\Phi$는 전단사이고 $\Phi(y \cup \{(k + 1, j)\}) = (y, j)$이다. $x \in p^{-1}(\{j\})$이면 위의 등식과 (Z7)에 의해 $x' \in \mathcal{X}(k, n - j)$이다. 거꾸로 $y \in \mathcal{X}(k, n - j)$이면 $x = y \cup \{(k + 1, j)\}$는 $x' = y$, $x_{k+1} = j$이므로 합이 $(n - j) + j = n$이어서 $x \in p^{-1}(\{j\})$이다. $\Phi$가 단사이므로 $x$를 $x'$으로 보내는 함수 $p^{-1}(\{j\}) \to \mathcal{X}(k, n - j)$는 단사이고, 방금 본 것으로 전사이다. $n - j \ge 0$이므로 $T(k)$에 의해 $p^{-1}(\{j\})$는 원소를 $C(n - j + k - 1, k - 1)$개 갖는 유한집합이다([[finite-set]]의 (F3), (F4)).

원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 $\{0, \dots, n\}$은 유한집합이므로 [[counting-by-fibres|섬유로 나누어 세기]]의 (2)에 의해 $\mathcal{X}(k + 1, n)$은 유한집합이고
$$
\begin{aligned}
&|\mathcal{X}(k + 1, n)| \\
&\quad = \sum_{j \in \{0, \dots, n\}} C(n - j + k - 1, \\
&\qquad\qquad\qquad k - 1)
\end{aligned}
$$
이다. $\sigma(i) = n - i$로 정한 $\sigma : \{0, \dots, n\} \to \{0, \dots, n\}$은 $\sigma(\sigma(i)) = i$이므로 전단사이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (3)에 의해 오른쪽은 $\sum_{i \in \{0, \dots, n\}} C(i + k - 1, k - 1)$이다($n - (n - i) = i$). 이 함수의 값은 정수이므로 원소의 개수가 정해진 부분집합의 개수의 (4)에 의해 이것은 $(\mathbb{Z}, +)$에서의 합 $\sum_{i=0}^{n} C(i + k - 1, k - 1)$과 같고, 환의 유한 합의 (5)(첨자를 $k - 1$만큼 옮기기)에 의해
$$
\begin{aligned}
&\sum_{i=0}^{n} C(i + k - 1, k - 1) \\
&\quad = \sum_{j=k-1}^{n+k-1} C(j, k - 1)
\end{aligned}
$$
이다. $k - 1 \ge 0$이고 $k - 1 \le n + k - 1$이므로 [[binomial-coefficient-identities|이항계수의 항등식]]의 (2)의 둘째 등식에 의해 이것은 $C(n + k, k) = C(n + (k + 1) - 1, (k + 1) - 1)$이다. 따라서 $T(k + 1)$이 참이다.

**(3)의 증명.** $A$가 원소를 $k$개 가지므로 전단사 $h : \{1, \dots, k\} \to A$가 있다. [[multiset|중복집합]]의 (3)에 의해 $m$에 $m \circ h$를 대응시키는 함수는 $A$ 위의 중복집합 전체에서 $\{1, \dots, k\}$ 위의 중복집합 전체로의 전단사이고 크기를 바꾸지 않는다. 같은 항목의 (2)에 의해 $\{1, \dots, k\}$ 위의 중복집합 가운데 크기가 $n$인 것 전체는 $\mathcal{X}(k, n)$이다. 따라서 이 전단사를 크기가 $n$인 것으로 제한하면 $\mathcal{X}(k, n)$으로의 전단사이고, (1)과 (F3), (F4)에 의해 그 개수는 $C(n + k - 1, k - 1)$이다.

**(4)의 증명.** 조건을 만족하는 열 전체의 집합을 $X$라 하자. $x \in X$이면 $y_i = x_i - c_i$로 정한 열 $y$는 (Z7)에 의해 $y_i \ge 0$이고, 환의 유한 합의 (6)의 (ii)에 의해 $\sum_{i=1}^{k} y_i = n - c$이므로 $y \in \mathcal{X}(k, n - c)$이다. 거꾸로 $y \in \mathcal{X}(k, n - c)$이면 $x_i = y_i + c_i$로 정한 열은 $x_i \ge c_i$이고 같은 항목의 (6)의 (i)에 의해 합이 $(n - c) + c = n$이므로 $x \in X$이다. 두 대응은 서로의 역이므로 $X$에서 $\mathcal{X}(k, n - c)$로의 전단사가 있다. $n \ge c$이면 $n - c \ge 0$이므로 (1)에 의해 $X$는 원소를 $C(n - c + k - 1, k - 1)$개 갖고, $n < c$이면 $n - c < 0$이므로 (2)에 의해 $\mathcal{X}(k, n - c) = \emptyset$이어서 $X = \emptyset$이다.

**(5)의 증명.** (4)를 모든 $c_i = 1$에 쓰면 환의 유한 합의 (6)의 (iv)에 의해 $c = k$이다. $n \ge k$이면 개수는 $C(n - k + k - 1, k - 1) = C(n - 1, k - 1)$이다. $n < k$이면 그런 열이 없다. 이때 $1 \le n$이면 $0 \le n - 1 < k - 1$이므로 [[binomial-coefficient|이항계수]]의 (2)에 의해 $C(n - 1, k - 1) = 0$이어서 첫 문장과 맞는다. $n \le 0$이면 $n < 1 \le k$이므로 그런 열이 없다. $\blacksquare$
:::

## 예시와 반례

:::example[세 가지 맛에서 네 개 고르기]
맛 세 가지 아이스크림에서 같은 맛을 되풀이해도 되게 네 숟가락을 고르는 방법은 크기가 $4$인 원소 셋 위의 중복집합이므로 (3)에 의해 $C(6, 2) = 15$가지입니다. 증명대로 셋째 맛의 숟가락 수 $j$로 나누면 $j = 0, 1, 2, 3, 4$일 때 앞의 두 맛이 나머지 $4 - j$개를 나누는 방법이 $5, 4, 3, 2, 1$가지이고, 합은 $15$입니다.
:::

:::example[모두 1 이상인 해]
$x_1 + x_2 + x_3 = 5$이고 모든 $x_i \ge 1$인 정수해는 (5)에 의해 $C(4, 2) = 6$개이고, 차례로 적으면 $(3, 1, 1)$, $(1, 3, 1)$, $(1, 1, 3)$, $(2, 2, 1)$, $(2, 1, 2)$, $(1, 2, 2)$입니다.
:::

:::counterexample[함수로 센 중복집합]
원소 셋 $\{a, b, c\}$ 위의 크기 $2$인 중복집합을 "첫째를 $3$가지, 둘째를 $3$가지로 골라 $3^2 = 9$개"라고 세면 틀립니다. $9$는 $\{1, 2\}$에서 $\{a, b, c\}$로의 함수의 개수이고, 예컨대 $(a, b)$와 $(b, a)$는 같은 중복집합($a$와 $b$의 중복 횟수가 $1$)을 줍니다. (3)에 의해 중복집합은 $C(4, 2) = 6$개이고, 교재의 표기로 $\{a, a\}$, $\{b, b\}$, $\{c, c\}$, $\{a, b\}$, $\{a, c\}$, $\{b, c\}$입니다.
:::

## 확인 질문

:::check[$k = 2$이면 $\mathcal{X}(2, n)$은 무엇이고 몇 개의 원소를 갖는가? ($n \ge 0$)]
$x_1 + x_2 = n$인 $0$ 이상인 정수의 쌍은 $x_1 = 0, 1, \dots, n$마다 $x_2 = n - x_1$ 하나씩이므로 $(0, n), (1, n - 1), \dots, (n, 0)$의 $n + 1$개이고, (1)의 $C(n + 1, 1) = n + 1$과 같습니다.
:::

:::check[$x_1 + x_2 + x_3 = 6$이고 $x_1 \ge 2$, $x_2 \ge 0$, $x_3 \ge 0$인 정수해는 몇 개인가?]
(4)에서 $c = 2 + 0 + 0 = 2$이고 $6 \ge 2$이므로 $C(6 - 2 + 3 - 1, 2) = C(6, 2) = 15$개입니다.
:::
