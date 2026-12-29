---
title: 상관의 아래 끝으로 하는 에르고딕 판정
title_en: Ergodicity from Lower Bounds on Correlations
aliases: [에르고딕 판정, 상관의 하한과 에르고딕성, ergodicity criterion, lower bound on correlations]
kind: theorem
field: dynamical-systems
msc: ["37A25", "37A05"]
level: undergrad
summary: "두 집합의 상관의 평균이 확률의 곱의 일정한 양수 배보다 결국 작지 않으면 보측변환이 에르고딕임을 증명한다. 극한이 정확히 곱과 같다는 것을 확인하지 않아도 되고, 안에서 채우는 간단한 집합들에서만 확인해도 된다."
requires: [ergodic-map, invariant-sets-of-an-ergodic-map, measure-preserving-map, simple-functions-on-a-set-algebra, set-algebra-probability, set-algebra-probability-from-a-measure-space, algebra-of-intervals-in-unit-interval, limit-superior-and-inferior, limits-preserve-inequalities, limit-of-sum-and-product]
proof: full
sources:
  - ref: kocsard-ergodic-theory
    loc: "Theorem 8.1 의 조건 4 (p.43), Exercise 8.2 (p.45); 8.1절 Theorem 8.5 의 증명 (p.47)"
    checked: original
    note: "출처의 조건 4 는 상관의 평균의 극한이 측도의 곱과 같다는 것이고, Exercise 8.2 는 그것을 σ-대수를 생성하는 집합대수에서만 확인해도 된다는 것이다. 이 항목의 (1)은 극한이 같다는 조건을 하극한이 곱의 양의 상수 배 이상이라는 조건으로 바꾼 것이고, (2)와 (3)은 확인할 집합을 줄인 것이다. Theorem 8.5 의 증명은 베르누이 측도에서 기둥집합만 보고, 큰 n 마다 상관이 측도의 곱과 같다는 것으로 에르고딕성을 얻는다. (3)은 이 등식을 곱의 c 배 이상이라는 부등식으로 바꾼 꼴이다. 증명은 이 사이트에서 짠 것이다."
  - ref: shi-ergodic-theory-notes
    loc: "Proposition 1.2 의 (4) (p.3), Lemma 5.4 (p.11)"
    checked: original
    note: "Lemma 5.4 는 상관과 곱의 차의 절댓값의 평균이 0 으로 간다는 조건을 σ-대수를 생성하는 반집합대수의 원소에서만 확인해도 된다는 것으로, (2)와 (3)처럼 확인할 집합을 줄인다. Proposition 1.2 의 (4)는 측도가 양수인 두 집합마다 상관이 양수인 때가 있으면 에르고딕이라는 것이고, 확인 질문 '$\\mathcal{A}$가 σ-대수이면 (1)의 비율 $c$가 $A$와 $B$에 따라 달라도 되는가?'의 답이 이 조건을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
집합대수 확률공간은 [[set-algebra-probability|집합대수와 그 위의 확률]], 보측변환과 $T^{-k}(A)$는 [[measure-preserving-map|보측변환]], 에르고딕은 [[ergodic-map|에르고딕 보측변환]], 유계인 실수열의 하극한은 [[limit-superior-and-inferior]]의 것이다. 아래에서 $(X, \mathcal{A}, \mu)$는 집합대수 확률공간이고 $T$는 그 보측변환이며 $c$는 양의 실수이다. $\mathcal{A}$의 원소 $A$, $B$와 자연수 $n$에 대하여
$$
r_n(A, B) = \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))
$$
로 쓴다. $0 \le r_n(A, B) \le 1$이다.

1. (아래 끝으로 하는 판정) $\mathcal{A}$의 모든 원소 $A$, $B$에서
   $$
   \liminf_{n \to \infty} r_n(A, B) \ge c\,\mu(A)\,\mu(B)
   $$
   이면 $T$는 에르고딕이다. 이때 $c \le 1$이다. 거꾸로 $T$가 에르고딕이면 $c = 1$에서 이 부등식이 성립한다.
2. (안에서 채우는 집합들) $\mathcal{G} \subseteq \mathcal{A}$이고, 모든 $A \in \mathcal{A}$와 모든 양의 실수 $\varepsilon$에 대하여 $A$에 포함되는 $\mathcal{G}$의 서로소인 유한 개의 원소로서 확률의 합이 $\mu(A) - \varepsilon$보다 큰 것들이 있다고 하자. (1)의 부등식이 $\mathcal{G}$의 모든 원소 $A$, $B$에서 성립하면 $T$는 에르고딕이다.
3. (항마다의 부등식) $\mathcal{G}$가 (2)의 조건을 만족한다고 하자. $\mathcal{G}$의 모든 원소 $A$, $B$에 대하여 자연수 $K$가 있어 $K$ 이상인 모든 자연수 $k$에서
   $$
   \mu(A \cap T^{-k}(B)) \ge c\,\mu(A)\,\mu(B)
   $$
   이면 $T$는 에르고딕이다. $K$는 $A$와 $B$에 따라 달라도 된다.

$\mathcal{A}$의 모든 원소가 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이면 $\mathcal{G}$는 (2)의 조건을 만족한다. 특히 $\mathcal{G} = \mathcal{A}$로 두어도 된다.
:::

:::english
Set-algebra probability spaces, measure-preserving maps and $T^{-k}(A)$, ergodic maps, and the limit inferior of a bounded real sequence are as defined earlier on this site. Below, $(X, \mathcal{A}, \mu)$ is a set-algebra probability space, $T$ is a measure-preserving map of it, and $c$ is a positive real number. For $A, B \in \mathcal{A}$ and a natural number $n$ we write
$$
r_n(A, B) = \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B)).
$$
We have $0 \le r_n(A, B) \le 1$.

1. (Criterion by a lower bound) If
   $$
   \liminf_{n \to \infty} r_n(A, B) \ge c\,\mu(A)\,\mu(B)
   $$
   for all $A, B \in \mathcal{A}$, then $T$ is ergodic. In this case $c \le 1$. Conversely, if $T$ is ergodic, then this inequality holds with $c = 1$.
2. (Sets that fill from inside) Let $\mathcal{G} \subseteq \mathcal{A}$ be such that for every $A \in \mathcal{A}$ and every positive real number $\varepsilon$ there are finitely many pairwise disjoint elements of $\mathcal{G}$ contained in $A$ whose probabilities have sum greater than $\mu(A) - \varepsilon$. If the inequality of (1) holds for all $A, B \in \mathcal{G}$, then $T$ is ergodic.
3. (Termwise inequality) Let $\mathcal{G}$ satisfy the condition of (2). If for all $A, B \in \mathcal{G}$ there is a natural number $K$ such that
   $$
   \mu(A \cap T^{-k}(B)) \ge c\,\mu(A)\,\mu(B)
   $$
   for every natural number $k \ge K$, then $T$ is ergodic. Here $K$ may depend on $A$ and $B$.

If every element of $\mathcal{A}$ is a union of finitely many pairwise disjoint elements of $\mathcal{G}$, then $\mathcal{G}$ satisfies the condition of (2). In particular one may take $\mathcal{G} = \mathcal{A}$.
:::

## 직관

카드를 섞는 기계가 고르게 섞는지 알고 싶다고 합시다. 모든 카드가 모든 자리에 꼭 제 몫만큼 간다는 것을 확인하기는 어렵습니다. 그런데 "어느 카드든 어느 자리에든 적어도 제 몫의 절반만큼은 간다"는 것은 거친 계산으로도 확인할 수 있을 때가 많습니다. 이 정리는 그것으로 충분하다고 말합니다. 절반이 아니라 백분의 일이어도 됩니다. 모든 $A$와 $B$에 같은 비율 $c$가 통하기만 하면 됩니다.

까닭은 되풀이에 있습니다. 적분이 $0$인 함수 $g$의 양의 부분과 음의 부분을 시간 평균으로 퍼뜨리면, 두 부분이 저마다 전체에 적어도 비율 $c$만큼은 고르게 깔립니다. 고르게 깔린 몫은 양과 음이 서로 지우므로 평균의 크기는 처음의 $1 - c$배 이하로 줄어듭니다. 그런데 이미 오래 평균한 함수에서 시작해도 똑같이 $1 - c$배 이하로 줄어야 합니다. 더 줄어들 수 없는 극한의 크기가 다시 줄어야 하니, 그 크기는 $0$입니다.

[[ergodic-map|에르고딕 보측변환]]의 (2)의 (b)는 $A = B$일 때만 확인해도 된다고 했습니다. 거기서는 극한이 정확히 $\mu(B)^2$이어야 했습니다. 이 항목처럼 부등식만 확인할 때는 서로 다른 $A$와 $B$를 모두 보아야 합니다. 아래 반례가 그 차이를 보여 줍니다.

## 증명

:::idea
적분이 $0$인 단순함수 $g$에서 $\lim_n \lVert \operatorname{Av}_n g \rVert_1 \le (1 - c) \lVert g \rVert_1$임을 보인다. 이것을 $g = \operatorname{Av}_m f_0$에 쓰고 $m$을 키우면 극한의 크기 $a$가 $a \le (1 - c)a$를 만족한다.
:::

:::hint
$\lVert \operatorname{Av}_n g \rVert_1$을 $\int s \operatorname{Av}_n g\,d\mu$로 바꾸고 싶다. $s$가 $n$에 따라 달라지지 않게 하려면 무엇을 쓸 수 있는가? $(\operatorname{Av}_n g)$는 코시 열이다.
:::

:::hint
$g = g^+ - g^-$로 나누고 $s\,(u - v) = (u + v) - (1 - s)u - (1 + s)v$를 써 보라. $1 - s$와 $1 + s$는 $0$ 이상이다.
:::

:::proof
[[simple-functions-on-a-set-algebra|집합대수 위의 단순함수와 적분]]의 번호는 "단순함수의 (n)"으로, [[ergodic-map|에르고딕 보측변환]]의 번호는 "에르고딕의 (n)"으로, [[measure-preserving-map|보측변환]]의 번호는 "보측변환의 (n)"으로 인용한다. 유계인 실수열 $(x_n)$과 실수 $L$에 대하여 $\liminf_{n \to \infty} x_n \ge L$인 것은 정확히, 모든 양의 실수 $\eta$에 대하여 자연수 $M$이 있어 $M$ 이상인 모든 자연수 $n$에서 $x_n \ge L - \eta$일 때이다. 실제로 하극한은 $b_j = \inf\{x_n : n \ge j\}$의 상한이므로([[limit-superior-and-inferior|상극한과 하극한]]의 (4)), 하극한이 $L$ 이상이면 $b_M > L - \eta$인 $M$이 있다. 거꾸로 뒤의 조건이 성립하면 하극한은 $b_M \ge L - \eta$ 이상이고 $\eta$는 임의의 양수이다.

**(1)** 부등식이 $\mathcal{A}$의 모든 원소에서 성립한다고 하자. $A = B = X$이면 모든 $n$에서 $r_n(X, X) = 1$이므로 $1 \ge c$이다.

*첫째 단계.* $p$, $q$가 값이 $0$ 이상인 단순함수이고 $\delta > 0$이면, 충분히 큰 모든 $n$에서
$$
\begin{aligned}
&\int p \operatorname{Av}_n q\,d\mu \\
&\quad \ge c \int p\,d\mu \int q\,d\mu - \delta
\end{aligned}
$$
임을 보인다. $p = \sum_{s \in p(X)} s\,\chi_{\{p = s\}}$, $q = \sum_{t \in q(X)} t\,\chi_{\{q = t\}}$이므로 단순함수의 (3)의 (i)과 에르고딕의 (1)의 (v)에 의해
$$
\begin{aligned}
&\int p \operatorname{Av}_n q\,d\mu \\
&\quad = \sum_{s, t} st\,r_n(\{p = s\}, \{q = t\})
\end{aligned}
$$
이다. $C = \sum_{s, t} st$라 하고 $C\eta \le \delta$인 양의 실수 $\eta$를 잡자. 짝 $(s, t)$는 유한 개이므로 충분히 큰 모든 $n$에서 모든 짝에 대하여 $r_n(\{p = s\}, \{q = t\}) \ge c\,\mu(\{p = s\})\,\mu(\{q = t\}) - \eta$이다. $st \ge 0$을 곱해 더하면 오른쪽의 합은 $c \int p\,d\mu \int q\,d\mu - C\eta$ 이상이다.

*둘째 단계.* $g$가 $\int g\,d\mu = 0$인 단순함수이면
$$
\lim_{n \to \infty} \lVert \operatorname{Av}_n g \rVert_1 \le (1 - c) \lVert g \rVert_1
$$
임을 보인다(극한은 에르고딕의 (1)의 (iii)에 의해 있다). $\varepsilon > 0$이라 하자. 에르고딕의 (1)의 (ii)에 의해 자연수 $N$이 있어 $n \ge N$인 모든 $n$에서 $\lVert \operatorname{Av}_n g - \operatorname{Av}_N g \rVert_1 < \varepsilon$이다. $\operatorname{Av}_N g(x)$가 양수이면 $s(x) = 1$, $0$이면 $s(x) = 0$, 음수이면 $s(x) = -1$이라 하자. $s$는 단순함수이고(단순함수의 (1)의 (ii)) $s \operatorname{Av}_N g = |\operatorname{Av}_N g|$이며 $|s| \le 1$이다. $n \ge N$이면
$$
\begin{aligned}
\lVert \operatorname{Av}_n g \rVert_1 &\le \lVert \operatorname{Av}_N g \rVert_1 + \varepsilon \\
&= \int s \operatorname{Av}_N g\,d\mu + \varepsilon \\
&\le \int s \operatorname{Av}_n g\,d\mu + 2\varepsilon
\end{aligned}
$$
이다.

$g^+ = \max\{g, 0\}$, $g^- = \max\{-g, 0\}$이라 하자. $g = g^+ - g^-$이고 $|g| = g^+ + g^-$이며 $\int g\,d\mu = 0$이므로, $\int g^+\,d\mu = \int g^-\,d\mu = m$이고 $2m = \lVert g \rVert_1$이다. $u_n = \operatorname{Av}_n g^+$, $v_n = \operatorname{Av}_n g^-$로 두면 $\operatorname{Av}_n g = u_n - v_n$이고
$$
\begin{aligned}
&s\,(u_n - v_n) \\
&\quad = (u_n + v_n) \\
&\qquad - (1 - s)\,u_n - (1 + s)\,v_n
\end{aligned}
$$
이다. $\int u_n\,d\mu = \int v_n\,d\mu = m$이다(보측변환의 (6)의 (iii)). $1 - s$와 $1 + s$는 값이 $0$ 이상인 단순함수이므로 첫째 단계에 의해 충분히 큰 모든 $n$에서
$$
\begin{aligned}
&\int (1 - s)\,u_n\,d\mu + \int (1 + s)\,v_n\,d\mu \\
&\quad \ge cm \int (1 - s)\,d\mu \\
&\qquad + cm \int (1 + s)\,d\mu - 2\varepsilon \\
&\quad = 2cm - 2\varepsilon
\end{aligned}
$$
이다. 따라서 충분히 큰 모든 $n$에서
$$
\begin{aligned}
\lVert \operatorname{Av}_n g \rVert_1 &\le 2m - 2cm + 4\varepsilon \\
&= (1 - c) \lVert g \rVert_1 + 4\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의의 양수이므로 원하는 부등식을 얻는다.

*셋째 단계.* $f$를 단순함수라 하고 $f_0 = f - \int f\,d\mu$, $a = \lim_{n \to \infty} \lVert \operatorname{Av}_n f_0 \rVert_1$이라 하자. $m$이 자연수이면 $g = \operatorname{Av}_m f_0$은 단순함수이고 $\int g\,d\mu = \int f_0\,d\mu = 0$이다. 에르고딕의 (1)의 (iii)에 의해 $\lim_{n \to \infty} \lVert \operatorname{Av}_n g \rVert_1 = a$이므로 둘째 단계에 의해 모든 자연수 $m$에서
$$
a \le (1 - c) \lVert \operatorname{Av}_m f_0 \rVert_1
$$
이다. $m$을 키우면 [[limits-preserve-inequalities|극한과 부등식]]에 의해 $a \le (1 - c)a$, 곧 $ca \le 0$이다. $c > 0$이고 $a \ge 0$이므로 $a = 0$이다. $\operatorname{Av}_n f_0 = \operatorname{Av}_n f - \int f\,d\mu$이므로 에르고딕의 (2)의 (d)가 성립하고 $T$는 에르고딕이다.

거꾸로 $T$가 에르고딕이면 $r_n(A, B)$가 $\mu(A)\,\mu(B)$로 수렴하므로 하극한도 이 값이다.

**(2)** $A, B \in \mathcal{A}$와 $\varepsilon > 0$이 주어졌다고 하자. $A$에 포함되는 $\mathcal{G}$의 서로소인 원소 $A_i$($i \in I$)와 $B$에 포함되는 $\mathcal{G}$의 서로소인 원소 $B_j$($j \in J$)를, $I$와 $J$가 유한집합이고 $\alpha = \sum_{i} \mu(A_i) > \mu(A) - \varepsilon$, $\beta = \sum_{j} \mu(B_j) > \mu(B) - \varepsilon$이도록 잡자. 집합 $A_i \cap T^{-k}(B_j)$들은 서로소이고 $A \cap T^{-k}(B)$에 포함되므로 $r_n(A, B) \ge \sum_{i, j} r_n(A_i, B_j)$이다. 가정에 의해 충분히 큰 모든 $n$에서 오른쪽은 $\sum_{i, j} c\,\mu(A_i)\,\mu(B_j) - \varepsilon = c\alpha\beta - \varepsilon$ 이상이다. $\alpha \le \mu(A) \le 1$이고 $\beta \le \mu(B) \le 1$이므로
$$
\begin{aligned}
&\mu(A)\,\mu(B) - \alpha\beta \\
&\quad = (\mu(A) - \alpha)\,\mu(B) \\
&\qquad + \alpha\,(\mu(B) - \beta) \le 2\varepsilon
\end{aligned}
$$
이다. 그러므로 충분히 큰 모든 $n$에서 $r_n(A, B) \ge c\,\mu(A)\,\mu(B) - (2c + 1)\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 (1)의 부등식이 $A$, $B$에서 성립하고, (1)에 의해 $T$는 에르고딕이다.

**(3)** $A, B \in \mathcal{G}$이고 $K$가 가정의 자연수라 하자. $n > K$이면
$$
\begin{aligned}
r_n(A, B) &\ge \frac{1}{n} \sum_{k=K}^{n-1} \mu(A \cap T^{-k}(B)) \\
&\ge \frac{n - K}{n}\,c\,\mu(A)\,\mu(B)
\end{aligned}
$$
이고, 오른쪽은 $n$이 커질 때 $c\,\mu(A)\,\mu(B)$로 수렴한다([[limit-of-sum-and-product|극한의 사칙연산]]). 따라서 (1)의 부등식이 $\mathcal{G}$의 모든 원소에서 성립하고 (2)를 쓸 수 있다.

끝 문단의 첫 문장은 $A$를 이루는 원소들을 그대로 쓰면 확률의 합이 $\mu(A)$라는 것이다.
:::

## 예시와 반례

:::example[길이가 다른 두 조각을 늘이는 변환]
$([0, 1), \mathcal{I}, \lambda)$를 [[algebra-of-intervals-in-unit-interval|단위구간의 구간들의 집합대수]]의 확률공간이라 하고, $[0, \tfrac{1}{3})$에서 $T(x) = 3x$, $[\tfrac{1}{3}, 1)$에서 $T(x) = \tfrac{3x - 1}{2}$이라 합시다. $0 \le c \le d \le 1$이면
$$
\begin{aligned}
&T^{-1}([c, d)) \\
&\quad = \Bigl[\frac{c}{3}, \frac{d}{3}\Bigr) \cup \Bigl[\frac{1 + 2c}{3}, \frac{1 + 2d}{3}\Bigr)
\end{aligned}
$$
이고 두 구간의 길이의 합은 $\tfrac{d - c}{3} + \tfrac{2(d - c)}{3} = d - c$입니다. [[measure-preserving-map|보측변환]]의 (2)에 의해 $T$는 보측변환입니다.

$[0, 1)$은 길이가 $(\tfrac{2}{3})^k$ 이하인 $2^k$개의 구간으로 나뉘고, 그 각각에서 $T^k$은 $[0, 1)$ 위로 가는 증가하는 일차함수입니다. $k = 0$이면 $[0, 1)$ 하나이고, $k$에서 성립하면 각 구간을 $T^k$의 값이 $\tfrac{1}{3}$보다 작은 곳과 그렇지 않은 곳으로 자른 것이 $k + 1$에서의 구간들입니다. 잘린 두 조각의 길이는 처음의 $\tfrac{1}{3}$배와 $\tfrac{2}{3}$배입니다.

$A = [a, b)$, $B = [c, d)$라 합시다. $k$번째 구간 $J$ 하나에서 $\lambda(J \cap T^{-k}(B)) = \lambda(J)\,\lambda(B)$이고, $A$와 만나면서 $A$에 포함되지 않는 $J$는 많아야 두 개이므로
$$
\begin{aligned}
&\lambda(A \cap T^{-k}(B)) \\
&\quad \ge \bigl(\lambda(A) - 2(\tfrac{2}{3})^k\bigr)\,\lambda(B)
\end{aligned}
$$
입니다. $\lambda(A) > 0$이면 충분히 큰 모든 $k$에서 오른쪽은 $\tfrac{1}{2} \lambda(A)\,\lambda(B)$ 이상이고, $\lambda(A) = 0$이면 부등식 $0 \ge 0$입니다. $\mathcal{I}$의 원소는 이런 구간의 서로소인 유한 합집합이므로 (3)에 의해 $T$는 에르고딕입니다. $A$의 양 끝에 걸친 구간들을 정확히 셈하지 않고 버려도 된다는 것이 이 판정의 편한 점입니다.
:::

:::counterexample[같은 집합끼리만 보면 모자란다]
$X = \{0, 1\}$에 고른 확률 $P$를 주고([[set-algebra-probability-from-a-measure-space|집합대수 확률공간과 측도공간의 일치]]의 (6)) $T$를 항등함수라 합시다. 모든 $A$에서 $r_n(A, A) = P(A) \ge P(A)^2$이므로, $A = B$일 때만 보면 (1)의 부등식이 $c = 1$로 성립합니다. 그러나 $T$는 에르고딕이 아닙니다. $A = \{0\}$은 $T^{-1}(A) = A$이고 확률이 $\tfrac{1}{2}$이기 때문입니다. $A = \{0\}$, $B = \{1\}$이면 $r_n(A, B) = 0$이고 $P(A)\,P(B) = \tfrac{1}{4}$이므로 어떤 양수 $c$로도 (1)의 부등식이 성립하지 않습니다.
:::

:::counterexample[에르고딕이어도 (3)의 조건은 성립하지 않을 수 있다]
같은 확률공간에서 $T$가 $0$과 $1$을 맞바꾼다고 합시다. $r_n(A, B)$가 모든 $A$, $B$에서 $P(A)\,P(B)$로 수렴하므로 $T$는 에르고딕입니다([[ergodic-map|에르고딕 보측변환]]의 첫 예시에서 점 $2$를 뺀 것입니다). 그러나 $A = B = \{0\}$이면 홀수인 모든 $k$에서 $P(A \cap T^{-k}(B)) = 0$이므로 $\mathcal{G}$가 모든 부분집합의 집합일 때 (3)의 조건을 만족하는 양수 $c$는 없습니다. (3)은 충분조건입니다.
:::

## 확인 질문

:::check[(1)의 가정이 $c = \tfrac{1}{100}$로 성립하면 $c = 1$로도 성립하는가?]
그렇습니다. (1)에 의해 $T$는 에르고딕이고, 그러면 $r_n(A, B)$는 $\mu(A)\,\mu(B)$로 수렴합니다. 작은 비율로라도 모든 짝에서 한꺼번에 성립하면 정확한 극한까지 따라옵니다. $c$가 $1$보다 클 수는 없습니다. $A = B = X$에서 $r_n(X, X) = 1$이기 때문입니다.
:::

:::check[$\mathcal{A}$가 σ-대수이면 (1)의 비율 $c$가 $A$와 $B$에 따라 달라도 되는가?]
됩니다. $\mu(A) > 0$, $\mu(B) > 0$인 모든 $A$, $B$에서 $\liminf_{n \to \infty} r_n(A, B) > 0$이라고만 합시다. 모든 자연수 $k$에서 $\mu(A \cap T^{-k}(B)) = 0$이면 $r_n(A, B) \le \tfrac{1}{n}$이어서 하극한이 $0$이 됩니다. 따라서 $\mu(A \cap T^{-k}(B)) > 0$인 자연수 $k$가 있고, [[invariant-sets-of-an-ergodic-map|σ-대수에서의 불변집합과 에르고딕성]]의 (3)의 (e)에 의해 $T$는 에르고딕입니다. 이 항목의 증명은 모든 짝에 같은 $c$를 쓰고, 그 대신 $\mathcal{A}$가 σ-대수가 아니어도 통합니다.
:::
