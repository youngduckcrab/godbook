---
title: 무작위 그래프가 연결되는 문턱
title_en: The Connectivity Threshold of a Random Graph
aliases: [연결성의 문턱, 무작위 그래프의 연결성, 연결 그래프일 확률, connectivity threshold, connectedness of random graphs]
kind: theorem
field: combinatorics
msc: ["05C80", "05C40", "60C05"]
level: undergrad
summary: "그래프가 연결 그래프가 아닌 것은 꼭짓점의 절반 이하로 이루어지고 밖으로 나가는 변이 없는 집합이 있다는 것과 같다. 이것으로 무작위 그래프가 연결 그래프가 아닐 확률을 어림하고, 변의 확률이 c·ln n/n 일 때 연결 그래프일 확률이 c < 1 이면 0 으로, c > 1 이면 1 로 간다는 것을 증명한다."
requires: [set, subset, set-operations, finite-set, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, binomial-coefficient, number-of-functions, number-of-injections, number-of-subsets-of-given-size, combinations-and-permutations, graph, components-of-a-graph, random-graph, isolated-vertices-in-random-graphs, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, geometric-series, sequence-diverges-to-infinity, function-diverges-to-infinity, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, limits-of-exponential-logarithm-and-powers, discrete-probability-space, properties-of-probability, expectation-by-indicators, first-moment-principle]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_ramsey_exercises.ptx:23–32"
    checked: original
    note: "28–32 줄은 앞 문제(고립된 꼭짓점)의 뜻에서 그래프가 연결일 문턱 확률을 구하라는 연습문제이다. 답은 적혀 있지 않다. 앞 문제가 log n/n 의 상수배를 쓰는 것을 따라 (4)를 진술했고, (1)–(4)의 증명은 이 항목이 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이고, 변의 확률이 $p$인 무작위 그래프와 $G_E$는 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이다. $C(n, k)$는 [[binomial-coefficient|이항계수]], 유한집합 위의 합은 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. $\ln$은 [[natural-logarithm|자연로그]], $\exp$는 [[exponential-function|지수함수]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]]의 것이고, 지수가 $0$ 이상인 정수인 거듭제곱은 [[power-of-a-real-number]]의 것이다. 자연수 $n$에 대하여 $\sum_{1 \le k \le n/2}$는 $1 \le k \le n/2$인 정수 $k$ 전체의 유한집합 위의 합이다. $n = 1$이면 그런 $k$가 없으므로 이 합은 빈 합 $0$이다.

1. (밖으로 나가는 변이 없는 작은 집합) $G = (V, E)$가 꼭짓점이 $n$개인 그래프라 하자. $G$가 연결 그래프가 아닌 것은 정확히, $1 \le |S|$, $2|S| \le n$이고 $u \in S$, $w \in V - S$인 변 $\{u, w\} \in E$가 하나도 없는 $S \subseteq V$가 있을 때이다.
2. (연결 그래프가 아닐 확률의 어림) $n$이 자연수이고 $0 \le p \le 1$이면, 꼭짓점이 $n$개이고 변의 확률이 $p$인 무작위 그래프가 연결 그래프가 아닐 확률은
   $$
   \sum_{1 \le k \le n/2} C(n, k)(1 - p)^{k(n - k)}
   $$
   이하이다.
3. (명시적인 어림) $c > 1$이 실수이고 $\beta = \frac{c - 1}{2}$이라 하자. $n \ge 2$인 자연수 $n$에서 $\frac{c \ln n}{n} \le 1$이고 $p = \frac{c \ln n}{n}$이면, 꼭짓점이 $n$개이고 변의 확률이 $p$인 무작위 그래프가 연결 그래프가 아닐 확률은
   $$
   \begin{aligned}
   &\frac{n^{-\beta}}{1 - n^{-\beta}} \\
   &\quad + \exp\Bigl(n\Bigl(\ln 2 - \frac{\beta \ln n}{2}\Bigr)\Bigr)
   \end{aligned}
   $$
   이하이다.
4. (문턱 $\ln n/n$) $c \ge 0$이 실수이고 모든 자연수 $n$에서
   $$
   p_n = \min\Bigl\{1, \frac{c \ln n}{n}\Bigr\}
   $$
   이라 하자. $g_n$을 꼭짓점이 $n$개이고 변의 확률이 $p_n$인 무작위 그래프가 연결 그래프일 확률이라 하자. 확률공간은 $n$마다 다르다.
   - (i) $c < 1$이면 $\lim_{n \to \infty} g_n = 0$이다.
   - (ii) $c > 1$이면 $\lim_{n \to \infty} g_n = 1$이다.

제목의 "문턱"은 (4)의 두 문장을 함께 가리키는 말이다. $c = 1$인 경우에 관해서는 이 항목이 아무것도 말하지 않는다.
:::

:::english
Connected graphs are as in the entry on the components of a graph, and the random graph with edge probability $p$ and $G_E$ are as in the entry on the random graph. The binomial coefficient $C(n, k)$ and sums over a finite set are as in their entries. The functions $\ln$ and $\exp$ and real powers of positive numbers are as in their entries, and powers whose exponent is an integer at least $0$ are as in the entry on powers of a real number. For a natural number $n$, $\sum_{1 \le k \le n/2}$ is the sum over the finite set of all integers $k$ with $1 \le k \le n/2$. If $n = 1$ there is no such $k$, so this sum is the empty sum $0$.

1. (Small sets with no edge going out) Let $G = (V, E)$ be a graph with $n$ vertices. Then $G$ is not a connected graph exactly when there is a set $S \subseteq V$ with $1 \le |S|$ and $2|S| \le n$ such that there is no edge $\{u, w\} \in E$ with $u \in S$ and $w \in V - S$.
2. (A bound for the probability of not being connected) If $n$ is a natural number and $0 \le p \le 1$, the probability that the random graph on $n$ vertices with edge probability $p$ is not a connected graph is at most
   $$
   \sum_{1 \le k \le n/2} C(n, k)(1 - p)^{k(n - k)}.
   $$
3. (An explicit bound) Let $c > 1$ be a real number and $\beta = \frac{c - 1}{2}$. If $n \ge 2$ is a natural number with $\frac{c \ln n}{n} \le 1$ and $p = \frac{c \ln n}{n}$, the probability that the random graph on $n$ vertices with edge probability $p$ is not a connected graph is at most
   $$
   \begin{aligned}
   &\frac{n^{-\beta}}{1 - n^{-\beta}} \\
   &\quad + \exp\Bigl(n\Bigl(\ln 2 - \frac{\beta \ln n}{2}\Bigr)\Bigr).
   \end{aligned}
   $$
4. (The threshold $\ln n/n$) Let $c \ge 0$ be a real number and let
   $$
   p_n = \min\Bigl\{1, \frac{c \ln n}{n}\Bigr\}
   $$
   for every natural number $n$. Let $g_n$ be the probability that the random graph on $n$ vertices with edge probability $p_n$ is a connected graph. The probability space is a different one for each $n$.
   - (i) If $c < 1$, then $\lim_{n \to \infty} g_n = 0$.
   - (ii) If $c > 1$, then $\lim_{n \to \infty} g_n = 1$.

The word "threshold" in the title refers to the two sentences of (4) together. This entry says nothing about the case $c = 1$.
:::

## 직관

섬이 $n$개 있고 두 섬마다 확률 $p$로 다리를 놓는다고 합시다. 모든 섬이 이어질까요? 이어지지 않는 가장 쉬운 방법은 다리가 하나도 없는 외딴 섬이 있는 것입니다. [[isolated-vertices-in-random-graphs|무작위 그래프의 고립된 꼭짓점]]의 (4)에 의하면 $c < 1$일 때 그런 섬이 있을 확률이 $1$로 가므로, 연결될 확률은 $0$으로 갑니다.

$c > 1$이면 $n$이 클 때 외딴 섬은 거의 없습니다. 하지만 섬 두 개나 열 개가 저희끼리만 이어져 따로 떨어질 수도 있으므로, 외딴 섬이 없다는 것만으로는 전체가 이어졌다고 말할 수 없습니다. 그래서 떨어져 나갈 수 있는 모든 크기 $k$를 한꺼번에 살핍니다. 둘로 갈라지면 작은 쪽은 절반 이하이므로 $k$는 $n/2$까지만 보면 됩니다.

크기 $k$인 무리를 고르는 방법은 $C(n, k)$가지이고, 그 무리가 떨어져 나가려면 밖으로 가는 쌍 $k(n - k)$개에 모두 다리가 없어야 합니다. $k$가 작을 때는 무리를 고르는 방법이 $n^k$가지 이하로 적고, $k$가 $n$에 비례할 만큼 클 때는 없어야 하는 다리가 $n^2$에 비례할 만큼 많습니다. 어느 쪽이든 고르는 방법의 수보다 확률이 작아지는 속도가 이깁니다. 두 경우에 이기는 까닭이 달라서 증명도 둘로 나눕니다.

(3)의 첫 항은 작은 무리의 몫이고 둘째 항은 큰 무리의 몫입니다. 둘째 항은 $n$이 작으면 $1$보다 훨씬 클 수 있습니다. 어림이 쓸모 있어지는 것은 $n$이 충분히 클 때부터입니다.

## 증명

:::idea
연결 그래프가 아니면 연결 성분 하나와 그 여집합 가운데 작은 쪽이 밖으로 나가는 변이 없는 집합이다. 그런 집합의 개수의 기댓값을 크기 $k$마다 어림하는데, $k \le \varepsilon n$이면 등비합으로, $k > \varepsilon n$이면 부분집합 전체의 개수 $2^n$으로 누른다.
:::

:::hint
연결 성분 $C$의 꼭짓점의 이웃은 모두 $C$ 안에 있습니다. $C$와 $V - C$ 가운데 하나는 원소가 $n/2$개 이하입니다.
:::

:::hint
$k \le \varepsilon n$이면 $n - k \ge (1 - \varepsilon)n$입니다. $C(n, k) \le n^k$과 $1 - p \le \exp(-p)$를 쓰면 $k$번째 항은 어떤 수의 $k$제곱 이하가 됩니다. 그 수가 $n$의 음의 거듭제곱이 되려면 $\varepsilon$은 어떤 조건을 만족해야 하나요?
:::

:::hint
$\varepsilon n < k \le n/2$이면 $k(n - k)$는 얼마 이상인가요? 이때 $C(n, k)$를 모두 더한 것은 $2^n$ 이하입니다.
:::

:::proof
**(1)의 증명.** $G$가 연결 그래프가 아니라 하자. $v \in V$를 하나 잡고 $C = [v]_G$로 두자. [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $C \ne V$이고, (2)에 의해 $v \in C$이다. 따라서 $C$와 $V - C$는 둘 다 공집합이 아니고 $|C| + |V - C| = n$이다. 두 집합 가운데 원소가 더 많지 않은 쪽을 $S$라 하면 $1 \le |S|$이고 $2|S| \le n$이다. 그 항목의 (4)의 (ii)에 의해 $C$의 꼭짓점의 이웃은 모두 $C$에 있으므로, 한 끝이 $C$에 있고 다른 끝이 $V - C$에 있는 변은 없다. $S = C$이든 $S = V - C$이든 이것은 $S$와 $V - S$ 사이에 변이 없다는 말이다.

거꾸로 그런 $S$가 있다고 하자. $|S| \ge 1$이므로 $v \in S$가 있고, $2|S| \le n$이고 $n \ge 1$이므로 $|S| < n$이다. $S$의 꼭짓점의 이웃은 모두 $S$에 있으므로 같은 항목의 (4)의 (i)에 의해 $[v]_G \subseteq S$이고, 따라서 $[v]_G \ne V$이다. (5)에 의해 $G$는 연결 그래프가 아니다.

**(2)의 증명.** $V = \{1, \dots, n\}$이라 하고, $1 \le |S|$이고 $2|S| \le n$인 $S \subseteq V$ 전체의 집합을 $\mathcal{I}$라 하자. $S \in \mathcal{I}$마다
$$
\begin{aligned}
F_S = \{\{u, w\} : {} & u \in S, \\
& w \in V - S\}
\end{aligned}
$$
로 두면, $(u, w)$를 $\{u, w\}$로 보내는 함수는 $S \times (V - S)$에서 $F_S$로의 전단사이다. $F_S$의 쌍에서 $S$에 있는 원소가 $u$ 하나로 정해지기 때문이다. $k = |S|$이면 $|F_S| = k(n - k)$이다([[sum-over-a-finite-set|유한집합 위의 합]]의 (7)). $A_S$를 $F_S \cap E = \emptyset$인 $E$ 전체의 사건이라 하면 [[random-graph|무작위 그래프]]의 (3)에 의해 $P(A_S) = (1 - p)^{k(n - k)}$이다.

$E$에서의 값이 $E \in A_S$인 $S \in \mathcal{I}$의 개수인 확률변수를 $Y$라 하자. (1)에 의해 $G_E$가 연결 그래프가 아닌 것은 정확히 $Y(E) \ge 1$일 때이다. [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (2)와 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해
$$
P(Y \ge 1) \le \mathbb{E}(Y) = \sum_{S \in \mathcal{I}} P(A_S)
$$
이다. $\mathcal{I}$를 원소의 개수 $k$로 나누어 더하면(유한집합 위의 합의 (6)) 크기가 $k$인 $S$는 $C(n, k)$개이므로([[number-of-subsets-of-given-size|부분집합의 개수]]의 (1)) 오른쪽은 (2)의 합이다.

**(3)의 증명.** $\varepsilon = \frac{c - 1}{2c}$로 두자. $c > 1$이므로 $0 < \varepsilon < \frac{1}{2}$이고
$$
\begin{aligned}
c(1 - \varepsilon) &= c - \frac{c - 1}{2} = 1 + \beta, \\
c\,\varepsilon &= \beta
\end{aligned}
$$
이다. $n \ge 2$이고 $\frac{c \ln n}{n} \le 1$이라 하고 $p = \frac{c \ln n}{n}$으로 두자. $np = c \ln n$이고 $0 < p \le 1$이다.

$1 \le k \le n/2$인 정수 $k$에 대하여 $a_k = C(n, k)(1 - p)^{k(n - k)}$으로 쓰자. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4), (3)에 의해 $0 \le 1 - p \le \exp(-p)$이고
$$
a_k \le C(n, k)\exp\bigl(-p\,k(n - k)\bigr)
$$
이다. 이 $k$들을 $k \le \varepsilon n$인 것과 $k > \varepsilon n$인 것으로 나눈다. 어느 쪽은 공집합일 수 있고, 그때 그쪽의 합은 $0$이다.

**(가) $k \le \varepsilon n$인 항.** 먼저 $C(n, k) \le n^k$이다. [[combinations-and-permutations|조합의 수와 순열의 수]]의 (1)의 (ii)에 의해 $C(n, k) \cdot P(k, k) = P(n, k)$이고, [[number-of-injections|단사의 개수와 순열의 수]]의 (3), (7)에 의해 $P(k, k) \ge 1$이며 $P(n, k)$는 $\{1, \dots, k\}$에서 $V$로의 단사의 개수이다. 단사의 개수는 함수의 개수 $n^k$ 이하이다([[number-of-functions|함수의 개수]]의 (3)). 여기서 $P(n, k)$는 순열의 수이고 확률이 아니다.

$n - k \ge (1 - \varepsilon)n$이므로 $p(n - k) \ge (1 - \varepsilon)np = c(1 - \varepsilon)\ln n = (1 + \beta)\ln n$이다. 따라서
$$
\begin{aligned}
a_k &\le n^k \exp\bigl(-k(1 + \beta)\ln n\bigr) \\
&= \Bigl(n \exp\bigl(-(1 + \beta)\ln n\bigr)\Bigr)^k \\
&= (n^{-\beta})^k
\end{aligned}
$$
이다. $r = n^{-\beta}$으로 두면 $n \ge 2$이고 $\beta > 0$이므로 $0 < r < 1$이다. 이 경우의 $k$는 모두 $1$ 이상 $n$ 이하인 정수이고 항 $r^k$은 양수이므로, [[geometric-series|등비급수]]의 (1)에 의해
$$
\begin{aligned}
\sum_{\substack{1 \le k \le n/2 \\ k \le \varepsilon n}} a_k &\le \sum_{k=1}^{n} r^k = \frac{r(1 - r^n)}{1 - r} \\
&\le \frac{r}{1 - r}
\end{aligned}
$$
이다.

**(나) $k > \varepsilon n$인 항.** $2k \le n$이므로 $n - k \ge \frac{n}{2}$이고 $k(n - k) \ge \frac{\varepsilon n^2}{2}$이다. 그러므로
$$
\begin{aligned}
p\,k(n - k) &\ge \frac{\varepsilon n}{2} \cdot np = \frac{\varepsilon c\, n \ln n}{2} \\
&= \frac{\beta\, n \ln n}{2}
\end{aligned}
$$
이다. 부분집합의 개수 항목의 (3)에 의해 $C(n, k)$를 이 경우의 $k$에서 모두 더한 것은 $2^n = \exp(n \ln 2)$ 이하이므로
$$
\begin{aligned}
\sum_{\substack{1 \le k \le n/2 \\ k > \varepsilon n}} a_k &\le 2^n \exp\Bigl(-\frac{\beta\, n \ln n}{2}\Bigr) \\
&= \exp\Bigl(n\Bigl(\ln 2 - \frac{\beta \ln n}{2}\Bigr)\Bigr)
\end{aligned}
$$
이다. (가)와 (나)를 더하고 (2)를 쓰면 (3)이 된다.

**(4)의 증명.** (i) $c < 1$이라 하자. $h_n$을 같은 무작위 그래프에 고립된 꼭짓점이 있을 확률이라 하자. $n \ge 2$이고 $v$가 $G_E$의 고립된 꼭짓점이면, $v$의 이웃이 없으므로 $S = \{v\}$는 (1)의 조건을 만족하고($2|S| = 2 \le n$) $G_E$는 연결 그래프가 아니다. 따라서 $n \ge 2$이면 $0 \le g_n \le 1 - h_n$이다. [[isolated-vertices-in-random-graphs|고립된 꼭짓점]] 항목의 (4)의 (ii)에 의해 $h_n$은 $1$로 수렴하므로 $1 - h_n$은 $0$으로 수렴하고, [[squeeze-lemma|조임 정리]]의 (2)에 의해 $g_n$은 $0$으로 수렴한다.

(ii) $c > 1$이라 하고 $\beta = \frac{c - 1}{2}$로 두자. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]과 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (7)에 의해, $n$번째 항이 $\frac{\ln n}{n}$, $n^{-\beta}$, $\exp(-n)$인 수열은 $0$으로 수렴하고((5), (3), (6)) $n$번째 항이 $\ln n$인 수열은 $\infty$로 발산한다((2)). 그러므로 $2$ 이상인 자연수 $N$이 있어 $n \ge N$이면 다음 셋이 모두 성립한다.
$$
\begin{gathered}
\frac{c \ln n}{n} \le 1, \qquad n^{-\beta} \le \frac{1}{2}, \\
\ln n \ge \frac{2(\ln 2 + 1)}{\beta}
\end{gathered}
$$
$n \ge N$이라 하자. 첫째 부등식에 의해 $p_n = \frac{c \ln n}{n}$이므로 (3)을 쓸 수 있다. 둘째에 의해 (3)의 첫 항은 $2n^{-\beta}$ 이하이다. 셋째에 의해 $\ln 2 - \frac{\beta \ln n}{2} \le -1$이므로 둘째 항은 $\exp(-n)$ 이하이다. 따라서
$$
0 \le 1 - g_n \le 2n^{-\beta} + \exp(-n)
$$
이다($n \ge N$). 오른쪽은 $0$으로 수렴하므로([[limit-of-sum-and-product]]의 (1), (5)) 조임 정리의 (2)에 의해 $1 - g_n$은 $0$으로, $g_n$은 $1$로 수렴한다.
:::

## 예시와 반례

:::example[꼭짓점 셋과 넷에서 어림과 정확한 값]
$n = 3$이면 $k = 1$뿐이고 (2)의 어림은 $3q^2$입니다($q = 1 - p$). 연결 그래프가 아닌 것은 변이 하나 이하인 그래프이므로 정확한 확률은 $q^3 + 3pq^2 = q^2(q + 3p)$이고, $q + 3p = 3 - 2q \le 3$이므로 어림이 맞습니다. $p = 1$이면 둘 다 $0$입니다.

$n = 4$이고 $p = 1/2$이면 어림은 $4 \cdot \frac{1}{8} + 6 \cdot \frac{1}{16} = \frac{7}{8}$입니다. 꼭짓점이 넷인 그래프 $64$개 가운데 연결 그래프는 $38$개이므로 정확한 확률은 $\frac{26}{64} = \frac{13}{32}$입니다. 변이 없는 그래프처럼 떨어져 나가는 집합이 여럿인 그래프를 어림이 여러 번 세기 때문에 차이가 납니다.
:::

:::example[꼭짓점 100개에서 상수를 2로 두기]
$n = 100$, $c = 2$이면 $p$는 약 $0.0921$입니다. (2)의 합을 셈하면 $0.0071$보다 작고, 그 대부분은 $k = 1$인 항(고립된 꼭짓점의 개수의 기댓값) 약 $0.0070$입니다. 그러므로 연결 그래프일 확률은 $0.99$보다 큽니다. (3)에서는 $\beta = \frac{1}{2}$이고 첫 항이 $\frac{1/10}{1 - 1/10} = \frac{1}{9}$, 둘째 항은 $10^{-19}$보다 작습니다. (3)은 (2)보다 거칠지만 $n$이 커질 때 어떻게 되는지를 한눈에 보여 줍니다.
:::

:::counterexample[고립된 꼭짓점이 없는데 연결 그래프가 아닌 그래프]
꼭짓점 집합이 $\{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$와 $\{3, 4\}$인 그래프에는 고립된 꼭짓점이 없지만 연결 그래프가 아닙니다. (1)의 $S$로 $\{1, 2\}$를 잡을 수 있습니다. 그래서 (4)의 (ii)는 고립된 꼭짓점이 있을 확률이 $0$으로 간다는 것에서 바로 나오지 않고, 크기가 $2$ 이상인 $S$까지 모두 살펴야 합니다.
:::

## 확인 질문

:::check[변의 확률이 2분의 1로 정해져 있을 때]
모든 $n$에서 $p_n = \frac{1}{2}$이면 연결 그래프일 확률은 $1$로 가나요? (2)만으로 보일 수 있나요?

---

그렇습니다. $1 \le k \le n/2$이면 $n - k \ge \frac{n}{2}$이므로 $k$번째 항은
$$
\begin{aligned}
C(n, k)\,2^{-k(n - k)} &\le n^k\,2^{-kn/2} \\
&= (n\,2^{-n/2})^k
\end{aligned}
$$
이하입니다. $r_n = n\,2^{-n/2} = n \exp\bigl(-\frac{\ln 2}{2}n\bigr)$은 $0$으로 수렴하므로, $r_n \le \frac{1}{2}$인 큰 $n$에서 합은 $\frac{r_n}{1 - r_n} \le 2r_n$ 이하이고 $0$으로 갑니다. $n = 20$이면 $r_n = \frac{20}{1024}$이어서 연결 그래프가 아닐 확률은 이미 $0.02$보다 작습니다. 변의 확률이 $n$과 상관없는 양수이면 큰 무리와 작은 무리를 나눌 필요도 없습니다.
:::

:::check[상수가 1일 때 증명이 멈추는 곳]
$c = 1$로 두고 (4)의 (ii)의 증명을 그대로 따라가면 어디에서 멈추나요? 그것은 $c = 1$일 때 $g_n$이 수렴하지 않는다는 뜻인가요?

---

$c = 1$이면 $\beta = 0$이고 $\varepsilon = 0$입니다. 그러면 $r = n^{-\beta} = 1$이 되어 등비합의 어림 $\frac{r}{1 - r}$을 쓸 수 없고, 둘째 항도 $\exp(n \ln 2)$이 되어 커지기만 합니다. 이것은 이 증명이 $c = 1$에서 아무 정보도 주지 않는다는 뜻일 뿐입니다. $g_n$이 수렴하는지, 어떤 수로 수렴하는지는 이 항목의 어림으로는 알 수 없고 따로 따져야 하는 문제입니다.
:::
