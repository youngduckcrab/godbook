---
title: 기댓값으로 존재를 보이는 원리
title_en: The First Moment Principle
aliases: [일차 적률 방법, 기댓값 논법, 평균 논법, 확률론적 방법, first moment method, averaging argument, union bound, expectation argument]
kind: theorem
field: combinatorics
msc: ["60C05", "05D40"]
level: undergrad
summary: "기댓값이 있는 확률변수는 어떤 결과에서 기댓값 이상이고 어떤 결과에서 기댓값 이하이다. 여기서 세는 확률변수의 기댓값이 1 보다 작으면 세는 것이 하나도 없는 결과가 있다는 것과, 확률의 합이 1 보다 작은 유한 개의 사건을 모두 피하는 결과가 있다는 것을 얻고, 유한집합의 평균 꼴과 두 색칠의 존재 정리를 증명한다."
requires: [set, subset, power-set, function, injective-surjective-bijective, inverse-function, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, image-of-finite-set, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, number-of-functions, discrete-probability-space, uniform-distribution, properties-of-probability, random-variable-and-its-distribution, expectation, linearity-of-expectation, expectation-by-indicators, markov-inequality-for-random-variables]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Applying Probability to Ramsey Theory, source/s_ramsey_probability.ptx:41–47; The Probabilistic Method, source/s_ramsey_girth.ptx:28–43"
    checked: original
    note: "s_ramsey_probability.ptx:47 은 기댓값이 1 보다 작으면 세는 것이 없는 그래프가 'there must exist' 라고 적는다. (2)가 그 문장이다. s_ramsey_girth.ptx:32 는 마르코프 부등식으로 확률을 어림하는데, (2)의 증명도 그 부등식을 쓴다."
  - ref: edmonds-paulson-lovasz-local-lemma
    loc: "4.3절, Theorem 4.1 (Union Bound), p. 7; 6절, Definition 6.1, p. 10; 6.2절 Property B: Uniform Hypergraphs, Theorem 6.2, p. 11"
    checked: original
    note: "Theorem 4.1 의 앞 문장은 합집합의 확률이 확률의 합 이하라는 것이다. 뒤의 보조정리 Union-bound-avoid-fun 은 합이 1 보다 작으면 어느 사건도 일어나지 않을 확률이 0 보다 크다는 것이고, Union-bound-obtain-fun 은 어느 사건에도 들지 않는 원소를 얻는 꼴이다. (3)이 그 진술이다. Theorem 6.2 의 (i)은 (5)와 같은 정리를 모든 변의 크기가 n 인 초그래프로 진술하고, 꼭짓점을 두 색으로 무작위로 칠해 변마다 한 색일 확률을 더한 합이 1 보다 작다는 것에서 얻는다. 이 항목은 유한집합의 부분집합의 모임으로 적는다. 출처는 이 정리를 에르되시가 1963년에 제안했다고 적고, 자명한 초그래프를 빼는 가정이 원래의 진술에서 빠져 있었다고 말한다. (5)는 ℰ 가 공집합인 경우와 k = 1 인 경우를 포함해 증명한다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "7.1. Definition and the Caro–Wei theorem, Remark 7.1.6, p. 324"
    checked: original
    note: "합을 평균으로 바꾸어 확률의 말로 적을 수 있고, 기댓값이 어떤 수 이상이면 그 수 이상인 대상이 적어도 하나 있다고 설명한다. (1)과 (4)의 생각이다. 같은 자리는 평균과 가운데 값이 다르므로 대상의 절반이 평균 이상이라고 말할 수 없다고 적는다. 예시 '값이 치우친 네 수'가 같은 주의를 다룬다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
이산 확률공간, 사건, 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 확률변수는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값 $\mathbb{E}$, $0$ 이상인 확률변수, 기댓값이 있다는 것은 [[expectation|기댓값]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다. 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이고, 함수 전체의 집합 $B^A$는 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$, $\mathbb{E}$는 그 확률과 기댓값이다.

1. (기댓값 이상인 결과와 이하인 결과) $X$가 기댓값이 있는 확률변수라 하자.
   - (i) $m(\omega) > 0$이고 $X(\omega) \ge \mathbb{E}(X)$인 $\omega \in \Omega$가 있고, $m(\omega') > 0$이고 $X(\omega') \le \mathbb{E}(X)$인 $\omega' \in \Omega$가 있다.
   - (ii) $m(\omega) > 0$이고 $X(\omega) < \mathbb{E}(X)$인 $\omega$가 있으면, $m(\omega') > 0$이고 $X(\omega') > \mathbb{E}(X)$인 $\omega'$이 있다. 두 부등호를 함께 뒤집은 문장도 성립한다.
2. (세는 것이 하나도 없는 결과) $X$의 값이 모두 $0$ 이상인 정수이면 $[0, \infty]$에서 $P(X \ge 1) \le \mathbb{E}(X)$이다. 이에 더해 $\mathbb{E}(X) < 1$이면 $P(X = 0) \ge 1 - \mathbb{E}(X) > 0$이고, $m(\omega) > 0$이고 $X(\omega) = 0$인 $\omega \in \Omega$가 있다.
3. (유한 개의 사건을 모두 피하기) $I$가 유한집합이고 $i \in I$마다 사건 $A_i$가 정해져 있으며
   $$
   \sum_{i \in I} P(A_i) < 1
   $$
   이라 하자. 그러면 모든 $i \in I$에서 $\omega \notin A_i$이고 $m(\omega) > 0$인 $\omega \in \Omega$가 있다. $I = \emptyset$이어도 된다.
4. (유한집합의 평균) $T$가 공집합이 아닌 유한집합이고 $f : T \to \mathbb{R}$가 함수이며
   $$
   a = \frac{1}{|T|} \sum_{t \in T} f(t)
   $$
   라 하자. $T$ 위의 균등 확률공간에서 $\mathbb{E}(f) = a$이고, $f(t) \ge a$인 $t \in T$와 $f(t') \le a$인 $t' \in T$가 있다. $f(t) < a$인 $t \in T$가 있으면 $f(t') > a$인 $t' \in T$가 있다.
5. (어느 부분집합도 한 색이 아닌 두 색칠) $A$가 유한집합이고 $k$가 자연수이며 $\mathcal{E} \subseteq \mathscr{P}(A)$라 하자. $\mathcal{E}$의 모든 원소가 원소를 $k$개 갖고
   $$
   |\mathcal{E}| < 2^{k - 1}
   $$
   이면, 함수 $c : A \to \{0, 1\}$ 가운데 모든 $F \in \mathcal{E}$에서 $c(x) = 0$인 $x \in F$와 $c(y) = 1$인 $y \in F$가 둘 다 있는 것이 있다.
:::

:::english
Discrete probability spaces, events and probabilities are as in the entry on discrete probability spaces, and random variables as in the entry on random variables and their distributions. The expectation $\mathbb{E}$, nonnegative random variables, and having an expectation are as in the entry on expectation, and uniform probability spaces as in the entry on the uniform distribution. Sums over a finite set are as in the entry on sums over a finite set, and the set $B^A$ of all functions is as in the entry on the number of functions. Below, $(\Omega, m)$ is a discrete probability space, and $P$, $\mathbb{E}$ are its probability and expectation.

1. (Outcomes at or above the mean, and at or below it) Let $X$ be a random variable that has an expectation.
   - (i) There is $\omega \in \Omega$ with $m(\omega) > 0$ and $X(\omega) \ge \mathbb{E}(X)$, and there is $\omega' \in \Omega$ with $m(\omega') > 0$ and $X(\omega') \le \mathbb{E}(X)$.
   - (ii) If there is $\omega$ with $m(\omega) > 0$ and $X(\omega) < \mathbb{E}(X)$, then there is $\omega'$ with $m(\omega') > 0$ and $X(\omega') > \mathbb{E}(X)$. The sentence with both inequalities reversed also holds.
2. (An outcome where nothing is counted) If all values of $X$ are nonnegative integers, then $P(X \ge 1) \le \mathbb{E}(X)$ in $[0, \infty]$. If moreover $\mathbb{E}(X) < 1$, then $P(X = 0) \ge 1 - \mathbb{E}(X) > 0$, and there is $\omega \in \Omega$ with $m(\omega) > 0$ and $X(\omega) = 0$.
3. (Avoiding finitely many events) Let $I$ be a finite set, let an event $A_i$ be given for each $i \in I$, and suppose
   $$
   \sum_{i \in I} P(A_i) < 1.
   $$
   Then there is $\omega \in \Omega$ with $m(\omega) > 0$ and $\omega \notin A_i$ for every $i \in I$. The set $I$ may be empty.
4. (The average over a finite set) Let $T$ be a nonempty finite set, $f : T \to \mathbb{R}$ a function, and
   $$
   a = \frac{1}{|T|} \sum_{t \in T} f(t).
   $$
   On the uniform probability space on $T$ we have $\mathbb{E}(f) = a$, and there are $t \in T$ with $f(t) \ge a$ and $t' \in T$ with $f(t') \le a$. If there is $t \in T$ with $f(t) < a$, then there is $t' \in T$ with $f(t') > a$.
5. (Two-colorings in which no given subset has one color) Let $A$ be a finite set, $k$ a natural number and $\mathcal{E} \subseteq \mathscr{P}(A)$. If every element of $\mathcal{E}$ has $k$ elements and
   $$
   |\mathcal{E}| < 2^{k - 1},
   $$
   then there is a function $c : A \to \{0, 1\}$ such that every $F \in \mathcal{E}$ contains both an $x$ with $c(x) = 0$ and a $y$ with $c(y) = 1$.
:::

## 직관

시험 점수의 평균이 $70$점이면 $70$점 이상을 받은 사람이 적어도 한 명 있습니다. 모두가 $70$점보다 낮았다면 평균도 $70$점보다 낮았을 것이기 때문입니다. (1)은 이 말을 확률공간에서 한 것입니다. 누가 $70$점 이상인지는 알려 주지 않지만 그런 사람이 있다는 것은 확실합니다.

이 말이 쓸모 있는 까닭은 평균을 구하는 일이 한 사람을 찾는 일보다 쉬울 때가 많기 때문입니다. 원하는 성질을 가진 그래프나 색칠을 직접 만들기 어려울 때, 후보 전체를 확률공간으로 만들고 "나쁜 것의 개수"를 확률변수 $X$로 둡니다. $\mathbb{E}(X)$는 기댓값의 선형성 덕분에 나쁜 것 하나하나의 확률을 더하기만 하면 나옵니다. 그 값이 $1$보다 작으면, 개수는 정수이므로 $X$가 $0$인 후보가 있습니다. 이것이 (2)와 (3)이고, 이런 논법을 확률론적 방법이라 부릅니다. 확률은 증명의 도구일 뿐이고 결론에는 우연이 남지 않습니다.

기댓값이 $1$ 이상이면 이 방법으로는 아무 말도 할 수 없습니다. 그때도 나쁜 것이 없는 후보가 있을 수 있습니다.

(1)의 (ii)는 확률이 양수인 결과 가운데 평균보다 진짜로 작은 값이 하나라도 있으면 진짜로 큰 값도 있다는 것입니다. 값이 정수일 때 이 작은 차이가 결론을 하나 올려 주기도 합니다.

## 증명

:::idea
모든 결과에서 $X$가 기댓값 이하라면 기댓값과의 차 $\mathbb{E}(X) - X$는 $0$ 이상이고 그 기댓값은 $0$이다. 기댓값이 $0$이고 $0$ 이상인 확률변수는 확률이 양수인 결과에서 모두 $0$이다. (2)는 마르코프 부등식이고, (3)은 일어나는 사건의 개수에 (2)를 쓴 것이며, (5)는 색칠 전체의 균등 확률공간에 (3)을 쓴 것이다.
:::

:::hint
(1)의 (ii)에서 결론을 부정하면 $m(\omega) > 0$인 모든 $\omega$에서 $\mathbb{E}(X) - X(\omega) \ge 0$입니다. 이 확률변수의 기댓값은 얼마인가요?
:::

:::hint
(5)에서 원소가 $k$개인 $F$가 모두 $0$으로 칠해질 확률과 모두 $1$로 칠해질 확률을 구해 보세요. $F$ 밖의 원소는 어떻게 칠해도 됩니다.
:::

:::proof
**(1)의 증명.** 먼저 다음을 보인다.

**(가)** $m(\omega) > 0$인 모든 $\omega \in \Omega$에서 $X(\omega) \le \mathbb{E}(X)$이면, 그런 모든 $\omega$에서 $X(\omega) = \mathbb{E}(X)$이다.

$\mu = \mathbb{E}(X)$라 하고 $Y = \mu - X$로 두자. [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 [[expectation|기댓값]]의 (4)에 의해 $Y$의 기댓값이 있고 $\mathbb{E}(Y) = 0$이다. $\omega$에서의 값이 $\max\{Y(\omega), 0\}$인 확률변수 $Y^+$는 $0$ 이상이고, 가정에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $Y(\omega) \ge 0$, 곧 $Y^+(\omega) = Y(\omega)$이다. 기댓값의 (5)에 의해 $\mathbb{E}(Y^+) = \mathbb{E}(Y) = 0$이고, 기댓값의 (1)의 (ii)에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $Y^+(\omega) = 0$이다. 따라서 그런 $\omega$에서 $X(\omega) = \mu$이다.

(ii) $m(\omega) > 0$이고 $X(\omega) < \mathbb{E}(X)$인 $\omega$가 있다고 하자. $m(\omega') > 0$이고 $X(\omega') > \mathbb{E}(X)$인 $\omega'$이 없으면 (가)의 가정이 성립하고, (가)의 결론은 처음의 $\omega$에서 거짓이다. 따라서 그런 $\omega'$이 있다. 부등호를 뒤집은 문장은 $-X$에 이것을 쓴 것이다($\mathbb{E}(-X) = -\mathbb{E}(X)$).

(i) $\sum_{\omega \in \Omega} m(\omega) = 1$이므로 $m(\omega_0) > 0$인 $\omega_0$이 있다([[discrete-probability-space|이산 확률공간]]의 (2)에서 $P(\Omega) = 1 \ne 0$). $X(\omega_0) \ge \mathbb{E}(X)$이면 $\omega = \omega_0$으로 두고, $X(\omega_0) < \mathbb{E}(X)$이면 (ii)의 $\omega'$을 $\omega$로 둔다. 둘째 결론은 $-X$에 첫째 결론을 쓴 것이다.

**(2)의 증명.** $X$는 $0$ 이상인 확률변수이므로 [[markov-inequality-for-random-variables|마르코프 부등식]]의 (1)에 $1$을 넣으면 $P(X \ge 1) \le \mathbb{E}(X)$이다. $X$의 값은 $0$ 이상인 정수이므로 $\{X = 0\}$은 $\{X \ge 1\}$의 여집합이고, $\mathbb{E}(X) < 1$이면 [[properties-of-probability|확률의 기본 성질]]의 (2)에 의해
$$
\begin{aligned}
P(X = 0) &= 1 - P(X \ge 1) \\
&\ge 1 - \mathbb{E}(X) > 0
\end{aligned}
$$
이다. 확률이 $0$이 아닌 사건에는 $m(\omega) > 0$인 $\omega$가 있다(이산 확률공간의 (2)).

**(3)의 증명.** $\omega$에서의 값이 $|\{i \in I : \omega \in A_i\}|$인 확률변수를 $X$라 하자. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $\mathbb{E}(X) = \sum_{i \in I} P(A_i) < 1$이다. (2)에 의해 $m(\omega) > 0$이고 $X(\omega) = 0$인 $\omega$가 있고, $X(\omega) = 0$이라는 것은 모든 $i \in I$에서 $\omega \notin A_i$라는 것이다.

**(4)의 증명.** $T$ 위의 균등 확률공간에서 $m(t) = 1/|T| > 0$이고, 기댓값의 (3)의 (iii)에 의해 $f$의 기댓값이 있으며 $\mathbb{E}(f) = \sum_{t \in T} f(t) \cdot (1/|T|) = a$이다. 나머지는 (1)이다.

**(5)의 증명.** $\Omega_A = \{0, 1\}^A$ 위의 균등 확률공간을 생각하고 그 확률을 $P$라 하자. $F \in \mathcal{E}$와 $j \in \{0, 1\}$에 대하여 $D_{F,j}$를 모든 $x \in F$에서 $c(x) = j$인 $c \in \Omega_A$ 전체의 집합이라 하자. $c \in D_{F,j}$를 $A - F$로의 [[adding-or-removing-an-element|제한]] $c|_{A - F}$로 보내는 함수는 $D_{F,j}$에서 $\{0, 1\}^{A - F}$로의 전단사이다. $F$에서의 값은 $j$로 정해져 있고 $A - F$에서의 값은 마음대로 줄 수 있기 때문이다. [[number-of-functions|함수의 개수]]의 (3)과 $|A - F| = |A| - k$에 의해 $|D_{F,j}| = 2^{|A| - k}$, $|\Omega_A| = 2^{|A|}$이고, [[uniform-distribution|균등 분포]]의 (2)와 지수법칙에 의해
$$
P(D_{F,j}) = \frac{2^{|A| - k}}{2^{|A|}} = \frac{1}{2^k}
$$
이다. $F \in \mathcal{E}$마다 $A_F = D_{F,0} \cup D_{F,1}$로 두면 확률의 기본 성질의 (4)에 의해 $P(A_F) \le 2/2^k = 1/2^{k-1}$이다. $\mathcal{E}$는 유한집합이고
$$
\sum_{F \in \mathcal{E}} P(A_F) \le \frac{|\mathcal{E}|}{2^{k - 1}} < 1
$$
이므로 (3)에 의해 어느 $A_F$에도 들지 않는 $c$가 있다. $F \in \mathcal{E}$이면 $c \notin D_{F,1}$이므로 $c(x) = 0$인 $x \in F$가 있고, $c \notin D_{F,0}$이므로 $c(y) = 1$인 $y \in F$가 있다.
:::

## 예시와 반례

:::example[원소가 셋인 부분집합 세 개]
$k = 3$이면 $2^{k-1} = 4$이므로, 원소가 셋인 부분집합을 셋 이하로 주면 (5)에 의해 어느 것도 한 색이 아닌 두 색칠이 있습니다. $A = \{1, 2, 3, 4, 5\}$이고 $\mathcal{E} = \{\{1, 2, 3\}, \{1, 4, 5\}, \{2, 3, 4\}\}$이면 $c(1) = 0$, $c(2) = 1$, $c(3) = 0$, $c(4) = 1$, $c(5) = 0$이 그런 색칠입니다. 정리는 있다고만 말하고, 찾는 일은 따로 해야 합니다.
:::

:::example[값이 치우친 네 수]
$T = \{1, 2, 3, 4\}$에서 $f$의 값이 차례로 $0$, $0$, $0$, $8$이면 평균은 $2$입니다. 평균 이상인 $t$는 $4$ 하나뿐입니다. (4)는 평균 이상인 것이 적어도 하나 있다고 말할 뿐, 절반이 그렇다고 말하지 않습니다.
:::

:::counterexample[기댓값이 1 인 개수]
원소가 하나인 표본공간에서 $X$의 값이 $1$이면 $\mathbb{E}(X) = 1$이고 $X = 0$인 결과는 없습니다. (2)의 가정 $\mathbb{E}(X) < 1$을 $\mathbb{E}(X) \le 1$로 바꿀 수 없다는 예입니다.
:::

:::counterexample[값이 정수가 아닌 확률변수]
원소가 하나인 표본공간에서 $X$의 값이 $1/2$이면 $X \ge 0$이고 $\mathbb{E}(X) = 1/2 < 1$이지만 $X = 0$인 결과가 없습니다. (2)에서 값이 정수라는 가정을 뺄 수 없다는 예입니다.
:::

:::counterexample[원소가 둘인 부분집합 세 개]
$k = 2$이면 $2^{k-1} = 2$입니다. $A = \{1, 2, 3\}$이고 $\mathcal{E}$가 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ 셋이면 (5)의 가정이 성립하지 않고, 결론도 성립하지 않습니다. 세 원소를 두 색으로 칠하면 색이 같은 두 원소가 있기 때문입니다.
:::

## 확인 질문

:::check[원소가 하나인 부분집합]
(5)에서 $k = 1$이면 무엇을 말하나요?

---

$2^{k-1} = 1$이므로 가정은 $|\mathcal{E}| < 1$, 곧 $\mathcal{E} = \emptyset$입니다. 확인할 $F$가 없으므로 아무 $c$나 됩니다. 원소가 하나인 집합은 두 색을 함께 가질 수 없으므로, $\mathcal{E}$에 원소가 하나라도 있으면 결론이 거짓입니다.
:::

:::check[사건의 확률의 합이 1 인 경우]
(3)의 가정을 $\sum_{i \in I} P(A_i) \le 1$로 바꾸어도 될까요?

---

안 됩니다. 앞면과 뒷면의 확률이 $1/2$씩인 동전에서 $A_1$을 앞면, $A_2$를 뒷면으로 두면 합은 $1$이고, 두 사건을 모두 피하는 결과가 없습니다.
:::
