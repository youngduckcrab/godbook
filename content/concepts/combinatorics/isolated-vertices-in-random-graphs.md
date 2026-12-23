---
title: 무작위 그래프의 고립된 꼭짓점
title_en: Isolated Vertices in Random Graphs
aliases: [고립점, 고립된 꼭짓점의 문턱, 이웃이 없는 꼭짓점, isolated vertex, isolated vertices, threshold for isolated vertices]
kind: theorem
field: combinatorics
msc: ["05C80", "60C05"]
level: undergrad
summary: "변의 확률이 p 인 무작위 그래프에서 이웃이 하나도 없는 꼭짓점의 개수의 기댓값과 분산을 구한다. 기댓값이 0 으로 가면 고립된 꼭짓점이 있을 확률이 0 으로, 기댓값이 무한대로 발산하면 1 로 간다. 변의 확률이 c·ln n/n 이면 c > 1 일 때 앞의 경우, c < 1 일 때 뒤의 경우이다."
requires: [set, set-operations, finite-set, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, number-of-subsets-of-given-size, graph, degree-and-handshake-lemma, random-graph, limit-of-sequence, limit-of-sum-and-product, squeeze-lemma, sequence-diverges-to-infinity, function-diverges-to-infinity, natural-logarithm, exponential-function, laws-of-exponential-function, real-power, limits-of-exponential-logarithm-and-powers, discrete-probability-space, properties-of-probability, expectation, expectation-by-indicators, first-moment-principle, variance, second-moment-method]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_ramsey_exercises.ptx:23–27"
    checked: original
    note: "이 줄들은 연습문제이다. 변의 확률이 10·log n/n 이면 고립된 꼭짓점이 거의 확실히 없고 log n/(10n) 이면 거의 확실히 하나 이상 있다는 것을 보이라고 한다. (4)는 10 과 1/10 을 1 보다 큰 상수와 작은 상수로 바꾼 것이다. 출처는 문제만 내고, 아래의 증명과 (1)–(3)은 이 항목이 쓴 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
변의 확률이 $p$인 무작위 그래프와 $G_E$는 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이고, 이웃은 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 기댓값과 분산은 [[expectation|기댓값]]과 [[variance|분산]]의 것이고, 수열이 $\infty$로 발산한다는 것은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 것이다. 실수의 거듭제곱은 [[power-of-a-real-number]]의 것이고($0^0 = 1$), $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

**고립된 꼭짓점.** $G$가 그래프일 때, 이웃이 하나도 없는 꼭짓점, 곧 차수가 $0$인 꼭짓점을 $G$의 **고립된 꼭짓점**(isolated vertex)이라 한다. 위상수학의 고립점과는 다른 말이다.

$n$을 자연수, $p$를 $0 \le p \le 1$인 실수라 하고 $q = 1 - p$, $V = \{1, \dots, n\}$으로 두자. 꼭짓점이 $n$개이고 변의 확률이 $p$인 무작위 그래프에서, $E$에서의 값이 $G_E$의 고립된 꼭짓점의 개수인 확률변수를 $X$라 하자.

1. (기댓값과 분산)
   - (i) $v \in V$가 고립된 꼭짓점일 확률은 $q^{n-1}$이고 $\mathbb{E}(X) = n q^{n-1}$이다.
   - (ii) $n \ge 2$이고 $u$, $v$가 서로 다른 꼭짓점이면, $u$와 $v$가 둘 다 고립된 꼭짓점일 확률은 $q^{2n-3}$이다.
   - (iii) $n \ge 2$이면
     $$
     \begin{aligned}
     &\operatorname{Var}(X) \\
     &\quad = n q^{n-1} \\
     &\qquad + n(n - 1)\,q^{2n-3} \\
     &\qquad - n^2 q^{2n-2}
     \end{aligned}
     $$
     이다.
2. (정해진 $n$에서의 어림) $P(X \ge 1) \le n q^{n-1}$이다. $n \ge 2$이고 $p < 1$이면
   $$
   P(X = 0) \le \frac{1}{n q^{n-1}} + \frac{p}{1 - p}
   $$
   이다.
3. (기댓값으로 가르기) 자연수 $n$마다 $0 \le p_n \le 1$인 실수 $p_n$이 정해져 있다고 하자. $h_n$을 꼭짓점이 $n$개이고 변의 확률이 $p_n$인 무작위 그래프에 고립된 꼭짓점이 있을 확률이라 하고, $e_n = n(1 - p_n)^{n-1}$으로 두자. 확률공간은 $n$마다 다르다.
   - (i) $(e_n)$이 $0$으로 수렴하면 $\lim_{n \to \infty} h_n = 0$이다.
   - (ii) $(e_n)$이 $\infty$로 발산하면 $\lim_{n \to \infty} h_n = 1$이다.
4. (문턱 $\ln n/n$) $c \ge 0$이 실수이고 모든 자연수 $n$에서
   $$
   p_n = \min\Bigl\{1, \frac{c \ln n}{n}\Bigr\}
   $$
   이라 하자. $h_n$은 (3)의 것이다.
   - (i) $c > 1$이면 $\lim_{n \to \infty} h_n = 0$이다.
   - (ii) $c < 1$이면 $\lim_{n \to \infty} h_n = 1$이다.

"문턱"은 (4)의 두 문장을 함께 가리키는 말이다. $c = 1$인 경우에 관해서는 이 항목이 아무것도 말하지 않는다.
:::

:::english
The random graph with edge probability $p$ and the graph $G_E$ are as in the entry on the random graph; neighbours are as in the entry on graphs and degrees as in the entry on degrees and the handshake lemma. Expectation and variance are as in their entries, and divergence of a sequence to $\infty$ is as in the entry on sequences diverging to infinity. Powers of real numbers are as in their entry (with $0^0 = 1$), and $\ln$ is as in the entry on the natural logarithm.

**Isolated vertices.** When $G$ is a graph, a vertex with no neighbours at all, that is, a vertex of degree $0$, is called an **isolated vertex** of $G$. This is a different notion from the isolated points of topology.

Let $n$ be a natural number and $p$ a real number with $0 \le p \le 1$, and put $q = 1 - p$ and $V = \{1, \dots, n\}$. In the random graph on $n$ vertices with edge probability $p$, let $X$ be the random variable whose value at $E$ is the number of isolated vertices of $G_E$.

1. (Expectation and variance)
   - (i) The probability that $v \in V$ is an isolated vertex is $q^{n-1}$, and $\mathbb{E}(X) = n q^{n-1}$.
   - (ii) If $n \ge 2$ and $u$, $v$ are distinct vertices, the probability that both $u$ and $v$ are isolated vertices is $q^{2n-3}$.
   - (iii) If $n \ge 2$, then
     $$
     \begin{aligned}
     &\operatorname{Var}(X) \\
     &\quad = n q^{n-1} \\
     &\qquad + n(n - 1)\,q^{2n-3} \\
     &\qquad - n^2 q^{2n-2}.
     \end{aligned}
     $$
2. (Bounds for a given $n$) We have $P(X \ge 1) \le n q^{n-1}$. If $n \ge 2$ and $p < 1$, then
   $$
   P(X = 0) \le \frac{1}{n q^{n-1}} + \frac{p}{1 - p}.
   $$
3. (Deciding by the expectation) For each natural number $n$ let a real number $p_n$ with $0 \le p_n \le 1$ be given. Let $h_n$ be the probability that the random graph on $n$ vertices with edge probability $p_n$ has an isolated vertex, and put $e_n = n(1 - p_n)^{n-1}$. The probability space is a different one for each $n$.
   - (i) If $(e_n)$ converges to $0$, then $\lim_{n \to \infty} h_n = 0$.
   - (ii) If $(e_n)$ diverges to $\infty$, then $\lim_{n \to \infty} h_n = 1$.
4. (The threshold $\ln n/n$) Let $c \ge 0$ be a real number and let
   $$
   p_n = \min\Bigl\{1, \frac{c \ln n}{n}\Bigr\}
   $$
   for every natural number $n$. Let $h_n$ be as in (3).
   - (i) If $c > 1$, then $\lim_{n \to \infty} h_n = 0$.
   - (ii) If $c < 1$, then $\lim_{n \to \infty} h_n = 1$.

The word "threshold" refers to the two sentences of (4) together. This entry says nothing about the case $c = 1$.
:::

## 직관

파티에 $n$명이 모였고, 두 사람씩 확률 $p$로 서로 아는 사이라고 합시다. 아는 사람이 한 명도 없는 외톨이가 있을까요? 한 사람이 외톨이이려면 나머지 $n - 1$명과 모두 모르는 사이여야 하므로 그 확률은 $(1 - p)^{n-1}$입니다. $p$가 $\ln n/n$ 정도로 작으면 이 수는 $\exp(-pn)$과 비슷합니다. 외톨이의 평균 수는 $n \exp(-pn)$쯤이고, 이것이 $1$이 되는 곳이 $p = \ln n/n$입니다. 그래서 $\ln n/n$에 곱하는 상수 $c$가 $1$보다 큰지 작은지에 따라 결과가 갈립니다.

$c > 1$이면 평균이 $n^{1-c}$쯤이어서 $0$으로 가고, 평균이 $0$에 가까우면 외톨이가 있을 확률도 작습니다. $c < 1$이면 평균이 $n^{1-c}$쯤이어서 얼마든지 커집니다. 이때 실제로 외톨이가 있다는 것을 보이려면 두 사람이 함께 외톨이일 확률까지 알아야 합니다.

두 사람 $u$, $v$가 함께 외톨이이려면 없어야 하는 변은 $u$에서 $n - 1$개, $v$에서 $n - 1$개인데, $u$와 $v$ 사이의 변 하나를 두 번 세었으므로 모두 $2n - 3$개입니다. 두 사건이 독립이라면 지수가 $2n - 2$였을 테니, 완전히 독립은 아니지만 어긋나는 정도가 변 하나뿐입니다. (2)의 어림에서 그 어긋남이 $p/(1 - p)$라는 항으로 남고, $p$가 작으면 이 항도 작습니다.

## 증명

:::idea
고립된 꼭짓점의 개수는 꼭짓점마다 정해진 사건 가운데 일어나는 것의 개수이다. 기댓값이 작은 쪽은 기댓값만으로, 큰 쪽은 분산까지 써서 보인다. 기댓값이 $1$ 이상이면 $p$가 $\ln n/(n - 1)$ 이하라는 것을 써서 남는 항 $p/(1 - p)$를 처리한다.
:::

:::hint
$v$가 고립된 꼭짓점이라는 것은 $v$를 품는 쌍이 모두 변이 아니라는 것입니다. 그런 쌍은 몇 개인가요?
:::

:::hint
(4)의 (ii)에는 $1 - p$를 아래에서 누르는 부등식이 필요합니다. $1 + x \le \exp(x)$에 $x = p/(1 - p)$를 넣어 보세요.
:::

:::proof
$v \in V$마다 $F_v = \{e \in \mathscr{P}_2(V) : v \in e\}$로 두고, $B_v$를 $v$가 $G_E$의 고립된 꼭짓점인 $E$ 전체의 사건이라 하자. $v$가 고립된 꼭짓점인 것은 $v$에 붙은 변이 없는 것, 곧 $F_v \cap E = \emptyset$인 것과 같다. $F_v$는 $V$ 위의 완전그래프에서 $v$에 붙은 변 전체이고 그 그래프에서 $v$의 이웃 집합은 $V - \{v\}$이므로, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|F_v| = n - 1$이다.

**(1)의 증명.** (i) [[random-graph|무작위 그래프]]의 (3)에 $F = \emptyset$, $F' = F_v$를 넣으면 $P(B_v) = q^{n-1}$이다. $X(E)$는 $E \in B_v$인 $v \in V$의 개수이므로 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $\mathbb{E}(X) = n q^{n-1}$이다.

(ii) $u \ne v$이면 $u$와 $v$를 모두 품는 쌍은 $\{u, v\}$뿐이므로 $F_u \cap F_v = \{\{u, v\}\}$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $|F_u \cup F_v| = 2(n - 1) - 1 = 2n - 3$이다. $B_u \cap B_v$는 $(F_u \cup F_v) \cap E = \emptyset$이라는 사건이므로 무작위 그래프의 (3)에 의해 확률은 $q^{2n-3}$이다.

(iii) [[second-moment-method|이차 적률 방법]]의 (2)의 (i)에 의해 $\mathbb{E}(X^2)$은 $(u, v) \in V \times V$에서 $P(B_u \cap B_v)$를 더한 것이다. $u = v$인 순서쌍은 $n$개이고 항은 $q^{n-1}$이며, $u \ne v$인 순서쌍은 $n^2 - n = n(n - 1)$개이고 항은 $q^{2n-3}$이다. [[variance|분산]]의 (2)에 의해 여기서 $\mathbb{E}(X)^2 = n^2 q^{2n-2}$을 뺀 것이 분산이다.

**(2)의 증명.** 첫째 부등식은 [[first-moment-principle|기댓값으로 존재를 보이는 원리]]의 (2)와 (1)의 (i)이다. $n \ge 2$이고 $p < 1$이라 하자. $q > 0$이므로 $\mathbb{E}(X) = n q^{n-1} > 0$이다. 이차 적률 방법의 (1)과 위의 (1)의 (iii)에 의해
$$
\begin{aligned}
P(X = 0) &\le \frac{\operatorname{Var}(X)}{n^2 q^{2n-2}} \\
&= \frac{1}{n q^{n-1}} + \frac{n - 1}{n q} - 1 \\
&\le \frac{1}{n q^{n-1}} + \frac{1}{q} - 1
\end{aligned}
$$
이고 $\frac{1}{q} - 1 = \frac{p}{1 - p}$이다.

**(3)의 증명.** $h_n$은 변의 확률이 $p_n$일 때의 $P(X \ge 1)$이다.

(i) (2)에 의해 $0 \le h_n \le e_n$이므로 [[squeeze-lemma|조임 정리]]의 (1)에서 나온다.

(ii) $\frac{\ln n}{n}$은 $0$으로 수렴한다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/x$가 $\infty$에서 $0$으로 수렴하고, $n$번째 항이 $n$인 수열이 $\infty$로 발산하므로 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (7)을 쓸 수 있기 때문이다. $(e_n)$은 $\infty$로 발산한다. 따라서 $2$ 이상인 자연수 $N$이 있어 $n \ge N$이면 $e_n \ge 1$이고 $\frac{2 \ln n}{n} \le \frac{1}{2}$이다.

$n \ge N$이라 하자. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)에 의해 $0 \le 1 - p_n \le \exp(-p_n)$이므로, 그 항목의 (3)과 거듭제곱의 순서([[power-of-a-real-number]]의 (6)의 (ii))에 의해
$$
\begin{aligned}
1 \le e_n &= n(1 - p_n)^{n-1} \\
&\le n \exp\bigl(-(n - 1)p_n\bigr)
\end{aligned}
$$
이다. 양변에 $\exp((n - 1)p_n)$을 곱하면 $\exp((n - 1)p_n) \le n$이고, $\ln$이 순증가이므로 $(n - 1)p_n \le \ln n$이다. $n \ge 2$이면 $n - 1 \ge \frac{n}{2}$이므로
$$
p_n \le \frac{\ln n}{n - 1} \le \frac{2 \ln n}{n} \le \frac{1}{2}
$$
이다. 따라서 $1 - p_n \ge \frac{1}{2}$이고 $\frac{p_n}{1 - p_n} \le 2p_n \le \frac{4 \ln n}{n}$이다. (2)의 둘째 부등식에 의해
$$
1 - h_n \le \frac{1}{e_n} + \frac{4 \ln n}{n} \quad (n \ge N)
$$
이다. $e_n$을 $n < N$에서 $1$로 바꾼 수열은 항이 모두 양수이고 여전히 $\infty$로 발산하므로([[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (8)) 그 역수는 $0$으로 수렴한다(같은 항목의 (10)의 (iii)). 그러므로 오른쪽은 $0$으로 수렴한다([[limit-of-sum-and-product]]의 (1), (5)). $h_n \le 1$이므로 조임 정리의 (2)에 의해 $h_n$은 $1$로 수렴한다.

**(4)의 증명.** $\ln 1 = 0$이고 $n \ge 2$이면 $\ln n > 0$이므로 모든 $n$에서 $0 \le p_n \le 1$이다. $\frac{c \ln n}{n}$은 $0$으로 수렴하므로 자연수 $N \ge 2$가 있어 $n \ge N$이면 $\frac{c \ln n}{n} \le 1$, 곧 $np_n = c \ln n$이다. 아래에서 $n \ge N$이다.

(i) $c > 1$이라 하자. $1 - p_n \le \exp(-p_n)$과 $p_n \le 1$에 의해
$$
\begin{aligned}
e_n &\le n \exp(-np_n)\exp(p_n) \\
&\le n \exp(-c \ln n) \cdot \exp(1) \\
&= \exp(1) \cdot n^{1 - c}
\end{aligned}
$$
이다. 마지막 등식은 $n = \exp(\ln n)$과 [[real-power|양수의 실수 거듭제곱]]의 정의에서 나온다. $1 - c < 0$이므로 $n^{1-c}$은 $0$으로 수렴하고(극한 항목의 (3)과 위의 (7)), 조임 정리의 (2)에 의해 $e_n$도 $0$으로 수렴한다. (3)의 (i)을 쓴다.

(ii) $0 \le c < 1$이라 하자. $c = 0$이면 모든 $n$에서 $p_n = 0$이고 $e_n = n$이므로 (3)의 (ii)에서 나온다. $c > 0$이라 하자. $\frac{1 - c}{1 + c} > 0$이고 $p_n$은 $0$으로 수렴하므로, $N$을 더 크게 잡아 $n \ge N$이면 $p_n \le \frac{1 - c}{1 + c}$라 해도 된다. 그러면
$$
\begin{gathered}
1 - p_n \ge \frac{2c}{1 + c} > 0, \\
\frac{c}{1 - p_n} \le \frac{1 + c}{2}
\end{gathered}
$$
이다. $x = \frac{p_n}{1 - p_n}$으로 두면 $1 + x = (1 - p_n)^{-1} \le \exp(x)$이므로 $1 - p_n \ge \exp(-x)$이다. $x \ge 0$이고 $n - 1 \le n$이므로
$$
\begin{aligned}
e_n &\ge n \exp\bigl(-(n - 1)x\bigr) \\
&\ge n \exp(-nx) \\
&= n \exp\Bigl(-\frac{c}{1 - p_n} \ln n\Bigr) \\
&\ge n \exp\Bigl(-\frac{1 + c}{2} \ln n\Bigr) \\
&= n^{(1 - c)/2}
\end{aligned}
$$
이다. $\frac{1 - c}{2} > 0$이므로 $n^{(1-c)/2}$은 $\infty$로 발산하고(극한 항목의 (3)), 무한대로 발산하는 수열의 (8)에 의해 $(e_n)$도 그렇다. (3)의 (ii)를 쓴다.
:::

## 예시와 반례

:::example[꼭짓점 1000개에서 상수를 2와 2분의 1로 두기]
$n = 1000$이면 $\ln n$은 약 $6.908$입니다.

$c = 2$이면 $p$는 약 $0.0138$이고 고립된 꼭짓점의 개수의 기댓값은 약 $0.00092$입니다. (2)에 의해 고립된 꼭짓점이 있을 확률은 $0.001$보다 작습니다.

$c = 1/2$이면 $p$는 약 $0.00345$이고 기댓값은 약 $31.5$입니다. (2)의 오른쪽은 $1/31.5$쯤과 $0.0035$쯤의 합으로 $0.036$보다 작으므로, 고립된 꼭짓점이 있을 확률은 $0.96$보다 큽니다.
:::

:::example[꼭짓점이 하나이거나 둘일 때]
$n = 1$이면 하나뿐인 꼭짓점에는 이웃이 있을 수 없으므로 늘 고립된 꼭짓점이고 $X = 1$입니다. (1)의 (i)도 $1 \cdot q^0 = 1$을 줍니다. $p = 1$일 때는 $0^0 = 1$로 읽는 경우입니다. (1)의 (iii)은 $n \ge 2$에서만 말합니다.

$n = 2$이면 두 꼭짓점은 함께 고립되거나 함께 고립되지 않습니다. $X$는 확률 $q$로 $2$, 확률 $p$로 $0$이므로 $\mathbb{E}(X) = 2q$이고 분산은 $4q - 4q^2$입니다. (1)의 (iii)은 $2q + 2q - 4q^2$으로 같은 값을 줍니다.
:::

:::counterexample[평균 차수가 끝없이 커지는데 고립된 꼭짓점이 남는 열]
$c = 1/2$, $n \ge 2$라 합시다. $\ln n \le n - 1$이므로 $p_n = \frac{\ln n}{2n}$입니다. 꼭짓점 하나의 차수의 기댓값은 $(n - 1)p_n = \frac{n - 1}{2n}\ln n$이고 이것은 $\frac{\ln n}{4}$ 이상이므로 $\infty$로 발산합니다. 그런데도 (4)의 (ii)에 의해 고립된 꼭짓점이 있을 확률은 $1$로 갑니다. 꼭짓점마다 이웃이 평균적으로 아주 많아도, 꼭짓점의 수가 함께 많아지므로 이웃이 하나도 없는 것이 어딘가에는 있게 됩니다. $n = 1000$이면 평균 차수가 약 $3.45$이고 고립된 꼭짓점은 평균 약 $31.5$개입니다.
:::

## 확인 질문

:::check[한 꼭짓점이 고립되었다는 것을 알 때]
$n \ge 2$이고 $0 < p < 1$이라 합시다. $u$가 고립된 꼭짓점이라는 것을 알면 $v \ne u$가 고립된 꼭짓점일 확률은 커지나요, 작아지나요?

---

커집니다. (1)에 의해 둘 다 고립될 확률은 $q^{2n-3}$이고 $u$가 고립될 확률은 $q^{n-1}$이므로, 조건부 확률은 $q^{2n-3}/q^{n-1} = q^{n-2}$입니다. $0 < q < 1$이므로 이것은 원래의 확률 $q^{n-1}$보다 큽니다. $u$가 고립되었다는 것이 $\{u, v\}$가 변이 아니라는 것을 이미 알려 주기 때문에 $v$에는 확인할 쌍이 하나 줄어듭니다.
:::

:::check[변의 확률이 1인 항이 있을 때]
(3)의 (ii)를 증명할 때 (2)의 둘째 부등식을 쓰려면 $p_n < 1$이어야 합니다. 가정에는 $p_n = 1$인 $n$이 없다는 말이 없는데 왜 괜찮은가요?

---

$n \ge 2$이고 $p_n = 1$이면 $e_n = n \cdot 0^{n-1} = 0$입니다. $(e_n)$이 $\infty$로 발산하면 어떤 번호부터 $e_n \ge 1$이므로 그 번호부터는 $p_n = 1$일 수 없습니다. 증명에서는 더 나아가 $p_n \le \frac{1}{2}$까지 얻습니다. 그 앞의 유한 개의 항은 극한에 영향을 주지 않습니다.
:::
