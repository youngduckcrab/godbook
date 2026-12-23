---
title: 무작위 그래프에 삼각형이 나타나는 문턱
title_en: The Threshold for Triangles in a Random Graph
aliases: [삼각형의 문턱, 삼각형의 개수의 분산, 무작위 그래프의 삼각형, threshold for triangles, triangle threshold, number of triangles in a random graph]
kind: theorem
field: combinatorics
msc: ["05C80", "60C05"]
level: undergrad
summary: "변의 확률이 p 인 무작위 그래프에서 삼각형의 개수의 기댓값과 분산을 구한다. 꼭짓점이 n 개일 때의 변의 확률 p_n 에 대하여, np_n 이 0 으로 가면 삼각형이 있을 확률이 0 으로 가고 np_n 이 무한대로 발산하면 그 확률이 1 로 간다는 것을 증명한다."
requires: [set, subset, set-operations, cartesian-product, number-of-elements-is-unique, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, factorial, sum-over-a-finite-set, binomial-coefficient, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, graph, mantel-theorem, random-graph, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, sequence-diverges-to-infinity, discrete-probability-space, properties-of-probability, independent-events, mutually-independent-events, expectation, expectation-by-indicators, first-moment-principle, variance, second-moment-method]
proof: full
sources:
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Random_Graph_Subgraph_Threshold/Ugraph_Properties.thy:19–32; Subgraph_Threshold.thy:11–26, 27–230, 231–788"
    checked: original
    note: "출처의 정리는 정해진 그래프 H 를 품는다는 성질의 문턱이 n^(−1/ρ′(H)) 라는 일반형이고, ρ′(H) 는 부분그래프의 (변의 개수)/(꼭짓점의 개수)의 최댓값이다. H 가 삼각형이면 이 비가 1 이므로 문턱은 n^(−1) 이고, 이 항목의 (5)는 그 경우이다. 출처는 모든 n 에서 0 < p(n) < 1 이라고 가정하고 이 항목은 0 과 1 을 허락한다. 증명의 길은 같다(기댓값의 어림으로 0 쪽을, 세는 확률변수의 분산으로 1 쪽을 보인다). 출처는 분산에서 꼭짓점을 함께 갖는 쌍을 모두 어림하고, 이 항목은 삼각형에서만 되는 분산의 식 (3)을 직접 셈한다. Ugraph_Properties.thy:29 의 is_threshold 가 '문턱'의 정의이고, 이 항목은 그 정의를 싣지 않고 두 수렴을 그대로 적는다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_probability_exercises.ptx:38–49"
    checked: original
    note: "꼭짓점이 10개이고 변의 확률이 1/2 인 무작위 그래프에서, 원소가 셋인 집합 S 가 완전 부분그래프일 확률이 1/8 이라는 것과 |S ∩ T| ≤ 1 이면 두 사건이 독립이라는 것을 설명하라는 연습문제이다. (1)의 첫 식과 (2)의 (ii)의 특별한 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
변의 확률이 $p$인 무작위 그래프, 그 확률 $P_{n,p}$와 $G_E$, 쌍의 집합으로 정해지는 사건은 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이고, 삼각형은 [[mantel-theorem|만텔 정리]]의 것이다. $\mathscr{P}_k(V)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이다. 기댓값과 분산은 [[expectation|기댓값]]과 [[variance|분산]]의 것이고, 두 사건의 독립은 [[independent-events|두 사건의 독립]]의 것이다. 수열이 $\infty$로 발산한다는 것은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다.

$n$을 자연수, $p$를 $0 \le p \le 1$인 실수, $V = \{1, \dots, n\}$이라 하고, 꼭짓점이 $n$개이고 변의 확률이 $p$인 무작위 그래프를 생각한다. $T \in \mathscr{P}_3(V)$마다 $A_T$를 $T$가 $G_E$의 삼각형인 $E$ 전체의 사건이라 하고, $X$를 $E$에서의 값이 $G_E$의 삼각형의 개수인 확률변수라 하자.

1. (기댓값) $P(A_T) = p^3$이고
   $$
   \begin{aligned}
   &P(X \ge 1) \le \mathbb{E}(X) \\
   &\quad = C(n, 3)\,p^3 \le \frac{(np)^3}{6}
   \end{aligned}
   $$
   이다.
2. (두 삼각형) $S$, $T$가 $\mathscr{P}_3(V)$의 서로 다른 원소라 하자.
   - (i) $|S \cap T| = 2$이면 $P(A_S \cap A_T) = p^5$이다. 이런 순서쌍 $(S, T)$는 $12\,C(n, 4)$개이다.
   - (ii) $|S \cap T| \le 1$이면 $A_S$와 $A_T$는 독립이고 $P(A_S \cap A_T) = p^6$이다.
3. (분산)
   $$
   \begin{aligned}
   &\operatorname{Var}(X) \\
   &\quad = C(n, 3)(p^3 - p^6) \\
   &\qquad + 12\,C(n, 4)(p^5 - p^6)
   \end{aligned}
   $$
   이다.
4. (삼각형이 없을 확률) $n \ge 3$이고 $p > 0$이면
   $$
   P(X = 0) \le \frac{27}{(np)^3} + \frac{81}{n^2 p}
   $$
   이다.
5. (문턱) 자연수 $n$마다 $0 \le p_n \le 1$인 실수 $p_n$이 정해져 있다고 하자. $t_n$을 꼭짓점이 $n$개이고 변의 확률이 $p_n$인 무작위 그래프에 삼각형이 있을 확률이라 하자. 확률공간은 $n$마다 다르다.
   - (i) $n$번째 항이 $np_n$인 수열이 $0$으로 수렴하면 $\lim_{n \to \infty} t_n = 0$이다.
   - (ii) $n$번째 항이 $np_n$인 수열이 $\infty$로 발산하면 $\lim_{n \to \infty} t_n = 1$이다.

제목의 "문턱"은 (5)의 두 문장을 함께 가리키는 말이다. $np_n$의 수열이 $0$으로 수렴하지도 $\infty$로 발산하지도 않는 경우에 관해서는 (5)가 아무것도 말하지 않는다.
:::

:::english
The random graph with edge probability $p$, its probability $P_{n,p}$, the graph $G_E$ and events determined by a set of pairs are as in the entry on the random graph, and triangles are as in the entry on Mantel's theorem. The set $\mathscr{P}_k(V)$ is as in the entry on the number of subsets of a given size, and $C(n, k)$ as in the entry on binomial coefficients. Expectation and variance are as in their entries, and independence of two events as in its entry. Divergence of a sequence to $\infty$ is as in the entry on sequences diverging to infinity.

Let $n$ be a natural number, $p$ a real number with $0 \le p \le 1$, and $V = \{1, \dots, n\}$, and consider the random graph on $n$ vertices with edge probability $p$. For each $T \in \mathscr{P}_3(V)$ let $A_T$ be the event consisting of all $E$ such that $T$ is a triangle of $G_E$, and let $X$ be the random variable whose value at $E$ is the number of triangles of $G_E$.

1. (Expectation) We have $P(A_T) = p^3$ and
   $$
   \begin{aligned}
   &P(X \ge 1) \le \mathbb{E}(X) \\
   &\quad = C(n, 3)\,p^3 \le \frac{(np)^3}{6}.
   \end{aligned}
   $$
2. (Two triangles) Let $S$ and $T$ be distinct elements of $\mathscr{P}_3(V)$.
   - (i) If $|S \cap T| = 2$, then $P(A_S \cap A_T) = p^5$. There are $12\,C(n, 4)$ such ordered pairs $(S, T)$.
   - (ii) If $|S \cap T| \le 1$, then $A_S$ and $A_T$ are independent and $P(A_S \cap A_T) = p^6$.
3. (Variance)
   $$
   \begin{aligned}
   &\operatorname{Var}(X) \\
   &\quad = C(n, 3)(p^3 - p^6) \\
   &\qquad + 12\,C(n, 4)(p^5 - p^6).
   \end{aligned}
   $$
4. (The probability of having no triangle) If $n \ge 3$ and $p > 0$, then
   $$
   P(X = 0) \le \frac{27}{(np)^3} + \frac{81}{n^2 p}.
   $$
5. (Threshold) For each natural number $n$ let a real number $p_n$ with $0 \le p_n \le 1$ be given. Let $t_n$ be the probability that the random graph on $n$ vertices with edge probability $p_n$ has a triangle. The probability space is a different one for each $n$.
   - (i) If the sequence whose $n$th term is $np_n$ converges to $0$, then $\lim_{n \to \infty} t_n = 0$.
   - (ii) If the sequence whose $n$th term is $np_n$ diverges to $\infty$, then $\lim_{n \to \infty} t_n = 1$.

The word "threshold" in the title refers to the two sentences of (5) together. When the sequence $np_n$ neither converges to $0$ nor diverges to $\infty$, (5) says nothing.
:::

## 직관

물을 데우면 어느 온도까지는 잠잠하다가 그 온도를 지나면 끓습니다. 무작위 그래프에서 변의 확률을 키울 때도 비슷한 일이 생깁니다. 꼭짓점이 $n$개일 때 변의 확률이 $1/n$보다 훨씬 작으면 삼각형이 거의 나타나지 않고, $1/n$보다 훨씬 크면 거의 틀림없이 나타납니다. "훨씬 작다"와 "훨씬 크다"를 정확히 적은 것이 (5)의 "$np_n$이 $0$으로 수렴한다"와 "$\infty$로 발산한다"입니다.

왜 $1/n$일까요? 꼭짓점 셋을 고르는 방법은 $n^3/6$가지쯤이고, 셋이 삼각형이 될 확률은 $p^3$입니다. 그래서 삼각형은 평균 $(np)^3/6$개쯤 있습니다. $np$가 아주 작으면 평균이 $0$에 가까우므로 삼각형이 있을 확률도 작습니다. 이쪽은 기댓값만으로 됩니다.

반대쪽은 기댓값이 크다는 것만으로는 부족합니다. 삼각형이 드물게 한꺼번에 많이 나타나서 평균만 큰 것일 수도 있기 때문입니다. 그래서 분산을 셈합니다. 두 삼각형이 변을 함께 갖지 않으면 서로 다른 동전만 보므로 독립이고 분산에 아무것도 보태지 않습니다. 변 하나를 함께 가진 쌍만 문제가 되는데, 그런 순서쌍은 네 꼭짓점의 묶음마다 $12$개뿐이라 분산이 기댓값의 제곱보다 훨씬 작습니다.

## 증명

:::idea
삼각형의 개수는 사건 $A_T$ 가운데 일어나는 것의 개수이다. 0 쪽은 기댓값의 어림으로, 1 쪽은 이차 적률 방법으로 보인다. 분산에서는 변을 함께 갖는 쌍만 남고, 그 쌍은 꼭짓점 넷의 집합마다 똑같은 개수씩 있다.
:::

:::hint
$T$가 삼각형이라는 사건은 어떤 쌍의 집합으로 정해지나요? 두 삼각형의 그 집합이 겹치는 것은 언제인가요?
:::

:::hint
$|S| = |T| = 3$이고 $|S \cap T| = 2$이면 $S \cup T$는 원소가 몇 개인가요? 거꾸로 원소가 네 개인 집합 안에서 $S$와 $T$를 고르는 방법은 몇 가지인가요?
:::

:::proof
$P = P_{n,p}$로 쓴다. $T \in \mathscr{P}_3(V)$가 $G_E$의 삼각형인 것은 $\mathscr{P}_2(T) \subseteq E$와 같은 조건이고, $|\mathscr{P}_2(T)| = C(3, 2) = 3$이다. 특히 $A_T$는 $\mathscr{P}_2(T)$로 정해지는 사건이다. $X(E)$는 $E \in A_T$인 $T \in \mathscr{P}_3(V)$의 개수이고, $\mathscr{P}_3(V)$는 유한집합이며 $|\mathscr{P}_3(V)| = C(n, 3)$이다([[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)).

**(가)** 다음이 성립한다.
$$
\begin{aligned}
6\,C(n, 3) &= n(n - 1)(n - 2), \\
4\,C(n, 4) &= (n - 3)\,C(n, 3)
\end{aligned}
$$
[[combinations-and-permutations|조합의 수와 순열의 수]]의 (2)에 의해 $3! \cdot C(n, 3)$과 $4! \cdot C(n, 4)$는 순열의 수 $P(n, 3)$, $P(n, 4)$이다. [[number-of-injections|단사의 개수와 순열의 수]]의 (1)에 의해 앞의 것은 $n(n - 1)(n - 2)$이고 뒤의 것은 앞의 것에 $n - 3$을 곱한 수이다. $4! = 4 \cdot 3!$이므로 둘째 등식도 나온다.

**(1)의 증명.** [[random-graph|무작위 그래프]]의 (3)에 $F = \mathscr{P}_2(T)$, $F' = \emptyset$을 넣으면 $P(A_T) = p^3$이다. [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $\mathbb{E}(X) = C(n, 3)\,p^3$이고, [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (2)에 의해 $P(X \ge 1) \le \mathbb{E}(X)$이다. $n \ge 3$이면 (가)와 $0 \le n - 2 \le n - 1 \le n$에 의해 $C(n, 3) \le n^3/6$이고, $n \le 2$이면 $C(n, 3) = 0$이다. $p^3 \ge 0$이므로 마지막 부등식이 성립한다.

**(2)의 증명.** $S \cap T$의 원소를 둘 갖는 부분집합 전체가 $\mathscr{P}_2(S) \cap \mathscr{P}_2(T)$이다. 곧 $\mathscr{P}_2(S) \cap \mathscr{P}_2(T) = \mathscr{P}_2(S \cap T)$이다. $S \ne T$이고 $|S| = |T| = 3$이므로 $|S \cap T| \le 2$이다.

(i) $|S \cap T| = 2$이면 두 쌍의 집합은 원소 하나를 함께 가지므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $|\mathscr{P}_2(S) \cup \mathscr{P}_2(T)| = 3 + 3 - 1 = 5$이다. $A_S \cap A_T$는 $\mathscr{P}_2(S) \cup \mathscr{P}_2(T) \subseteq E$라는 사건이므로 무작위 그래프의 (3)에 의해 확률은 $p^5$이다.

개수를 세자. $|S \cap T| = 2$이면 $|S \cup T| = 3 + 3 - 2 = 4$이므로, $(S, T)$를 $S \cup T$로 보내는 것은 이런 순서쌍 전체의 집합에서 $\mathscr{P}_4(V)$로의 함수이다. $U \in \mathscr{P}_4(V)$를 정하자. $S$, $T$가 $\mathscr{P}_3(U)$의 서로 다른 원소이면 $S \cup T$는 $S$를 포함하고 $S$와 다르므로 $U$이고, 다시 같은 계산으로 $|S \cap T| = 3 + 3 - 4 = 2$이다. 그러므로 $U$로 가는 순서쌍은 정확히 $\mathscr{P}_3(U)$의 서로 다른 두 원소의 순서쌍이고, $|\mathscr{P}_3(U)| = C(4, 3) = 4$이므로 $4 \cdot 4 - 4 = 12$개이다. 유한집합을 조각으로 나누어 세면([[sum-over-a-finite-set|유한집합 위의 합]]의 (6)을 값이 $1$인 함수에 쓴다) 모두 $12\,|\mathscr{P}_4(V)| = 12\,C(n, 4)$개이다.

(ii) $|S \cap T| \le 1$이면 $\mathscr{P}_2(S) \cap \mathscr{P}_2(T) = \emptyset$이다. 무작위 그래프의 (4)의 (ii)에 의해 $A_S$, $A_T$는 서로 독립이고, 사건이 둘일 때 이것은 두 사건이 독립이라는 것이다([[mutually-independent-events|여러 사건의 독립]]의 (1)). 따라서 $P(A_S \cap A_T) = p^3 \cdot p^3 = p^6$이다.

**(3)의 증명.** $D$를 $|S \cap T| = 2$인 $(S, T) \in \mathscr{P}_3(V) \times \mathscr{P}_3(V)$ 전체의 집합이라 하자. $(S, T) \in D$이면 $S \ne T$이고, (2)의 (ii)에 의해 $S \ne T$이고 $(S, T) \notin D$이면 $A_S$와 $A_T$는 독립이다. [[second-moment-method|이차 적률 방법]]의 (2)의 (iii)의 등식에 의해
$$
\begin{aligned}
&\operatorname{Var}(X) \\
&\quad = C(n, 3)\,p^3(1 - p^3) \\
&\qquad + 12\,C(n, 4)(p^5 - p^3 \cdot p^3)
\end{aligned}
$$
이고, 이것이 (3)이다.

**(4)의 증명.** $n \ge 3$이면 $n - 1 \ge \frac{2n}{3}$이고 $n - 2 \ge \frac{n}{3}$이다. (가)에 의해
$$
C(n, 3) \ge \frac{1}{6} \cdot n \cdot \frac{2n}{3} \cdot \frac{n}{3} = \frac{n^3}{27}
$$
이고, 또 $C(n, 4) \le \frac{n}{4}\,C(n, 3)$이다. $p > 0$이므로 $\mathbb{E}(X) = C(n, 3)\,p^3 > 0$이다. (3)의 $D$에 대하여 이차 적률 방법의 (3)을 쓰면
$$
\begin{aligned}
&P(X = 0) \\
&\quad \le \frac{1}{C(n, 3)\,p^3} + \frac{12\,C(n, 4)\,p^5}{C(n, 3)^2\,p^6} \\
&\quad \le \frac{1}{C(n, 3)\,p^3} + \frac{3n}{C(n, 3)\,p} \\
&\quad \le \frac{27}{n^3 p^3} + \frac{81}{n^2 p}
\end{aligned}
$$
이다.

**(5)의 증명.** $t_n$은 꼭짓점이 $n$개이고 변의 확률이 $p_n$일 때의 $P(X \ge 1)$이다.

(i) (1)에 의해 모든 $n$에서 $0 \le t_n \le (np_n)^3/6$이다. $np_n$이 $0$으로 수렴하므로 [[limit-of-sum-and-product]]의 (6)과 (5)에 의해 오른쪽은 $0$으로 수렴한다. [[squeeze-lemma|조임 정리]]의 (1)에 의해 $t_n$도 $0$으로 수렴한다.

(ii) $\infty$로 발산한다는 것의 정의에 의해 $3$ 이상인 자연수 $N$이 있어 $n \ge N$이면 $np_n > 1$이다. $n \ge N$이라 하자. $p_n > 0$이고, $np_n > 1$이므로 $(np_n)^3 \ge np_n$이며, $n \ge 1$이므로 $n^2 p_n \ge np_n$이다. (4)에 의해
$$
\begin{aligned}
1 - t_n &= P(X = 0) \\
&\le \frac{27 + 81}{np_n} = \frac{108}{np_n}
\end{aligned}
$$
이다. $y_n$을 $n \ge N$이면 $np_n$, $n < N$이면 $1$로 정하면, 모든 $n$에서 $y_n > 0$이고 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (8)에 의해 $(y_n)$은 $\infty$로 발산한다. 그 항목의 (10)의 (iii)에 의해 $y_n^{-1}$은 $0$으로 수렴하고, 따라서 $108\,y_n^{-1}$도 $0$으로 수렴한다. $n \ge N$이면 $1 - 108\,y_n^{-1} \le t_n \le 1$이므로 조임 정리의 (2)에 의해 $t_n$은 $1$로 수렴한다.
:::

## 예시와 반례

:::example[꼭짓점 100개에서 두 확률을 견주기]
$n = 100$이면 $C(100, 3) = 161700$이고 $C(100, 4) = 3921225$입니다.

$p = 1/1000$이면 $np = 1/10$입니다. 삼각형의 개수의 기댓값은 $161700 \cdot 10^{-9} = 0.0001617$이므로 (1)에 의해 삼각형이 있을 확률은 $0.0002$보다 작습니다.

$p = 1/10$이면 $np = 10$이고 기댓값은 $161.7$입니다. 분산은 (3)에 의해 $161700(10^{-3} - 10^{-6}) + 12 \cdot 3921225(10^{-5} - 10^{-6})$이고 약 $585.03$입니다. 이차 적률 방법의 (1)을 바로 쓰면 삼각형이 없을 확률은 $585.04/161.7^2$보다 작고, 이 값은 $0.0224$보다 작습니다. (4)의 간단한 식은 $27/1000 + 81/1000 = 0.108$을 줍니다. 정확한 분산을 쓰는 쪽이 더 낫지만 극한을 보이는 데는 (4)로 충분합니다.
:::

:::example[변은 많아지는데 삼각형은 사라지는 열]
$n \ge 1$에서 $p_n = n^{-3/2}$으로 둡시다. $np_n = n^{-1/2}$이 $0$으로 수렴하므로 (5)의 (i)에 의해 삼각형이 있을 확률은 $0$으로 갑니다. 그런데 변의 개수의 기댓값은 $C(n, 2)\,p_n = \frac{n - 1}{2n}\sqrt{n}$이고, $n \ge 2$이면 이 값은 $\frac{\sqrt{n}}{4}$ 이상이므로 $\infty$로 발산합니다. 변이 많이 생긴다고 해서 곧바로 삼각형이 생기는 것은 아닙니다. 변의 확률이 $1/n$보다 훨씬 작으면 변들이 넓게 흩어져서 셋이 맞물리는 일이 드뭅니다.
:::

:::counterexample[np가 늘 1인 열]
$p_n = 1/n$으로 두면 모든 $n$에서 $np_n = 1$입니다. (1)에 의해 삼각형이 있을 확률은 $n$이 무엇이든 $1/6$ 이하이므로 $1$로 수렴하지 않습니다. (5)의 (ii)에서 "$\infty$로 발산한다"를 "어떤 양수보다 늘 크거나 같다"로 바꿀 수 없다는 예입니다. 가정에서 요구하는 것은 $np_n$이 $0$에서 떨어져 있는 것이 아니라 어떤 실수보다도 커지는 것입니다.
:::

## 확인 질문

:::check[꼭짓점 하나만 함께 갖는 쌍의 몫]
$n = 5$일 때 서로 다른 $S, T \in \mathscr{P}_3(V)$의 순서쌍은 모두 몇 개이고, 그 가운데 꼭짓점 하나만 함께 갖는 것은 몇 개인가요? 이 쌍들은 분산에 얼마를 보태나요?

---

$C(5, 3) = 10$이므로 순서쌍은 $10 \cdot 9 = 90$개입니다. (2)의 (i)에 의해 $|S \cap T| = 2$인 것은 $12 \cdot C(5, 4) = 60$개입니다. 꼭짓점이 다섯뿐이라 $S \cap T = \emptyset$일 수는 없으므로 나머지 $30$개가 꼭짓점 하나만 함께 갖습니다. 이 쌍들은 변을 함께 갖지 않아 독립이고, $P(A_S \cap A_T) - P(A_S)P(A_T) = p^6 - p^6 = 0$이므로 분산에 보태는 것이 없습니다.
:::

:::check[p가 0이거나 1일 때의 분산]
$p = 0$과 $p = 1$에서 (3)의 분산은 얼마인가요? 왜 그래야 하나요? $n = 2$이면 어떤가요?

---

두 경우 모두 $p^3 = p^5 = p^6$이므로 분산은 $0$입니다. $p = 0$이면 확률 $1$로 변이 없는 그래프이고 $p = 1$이면 확률 $1$로 완전그래프이므로, 삼각형의 개수가 확률 $1$로 $0$이거나 $C(n, 3)$으로 정해져 있기 때문입니다. $n = 2$이면 $C(2, 3) = C(2, 4) = 0$이라 $p$와 상관없이 분산이 $0$입니다. 꼭짓점이 둘뿐이면 삼각형이 있을 수 없습니다.
:::
