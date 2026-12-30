---
title: "콤팩트 집합: 유한 덮개와 가산 합집합"
title_en: "Hausdorff Measure of Compact Sets: Finite Covers and Countable Unions"
aliases: [콤팩트 집합의 하우스도르프 측도, 유계 기저열, Hausdorff measure of compact sets, finite open covers and Hausdorff measure]
kind: theorem
field: measure-theory
msc: ["28A78"]
level: undergrad
summary: "덮개의 집합을 열린집합으로 조금씩 키워도 지름의 거듭제곱의 합은 얼마 늘지 않으므로, 콤팩트 집합의 하우스도르프 측도는 유한 개의 열린집합으로 된 덮개만으로 셈할 수 있다. 그 덮개에 번호를 붙여 가장 작은 번호를 잡으면, 유클리드 공간에서 콤팩트 집합열의 합집합의 측도는 측도의 합 이하이다."
requires: [cartesian-product, finite-set, image-of-finite-set, well-ordering-principle, order-properties-of-reals, maximum-of-finite-set, geometric-series, geometric-sequence-limit, real-power, string-of-symbols, strings-over-countable-alphabet-are-countable, countably-infinite-set, rationals-are-countable, rationals-are-dense, metric-space, open-ball, open-ball-is-open, open-set-in-metric-space, topological-space, compact-space, compact-metric-closed-and-bounded, diameter, euclidean-metric-on-rn, pairing-of-natural-numbers, sequence-of-sets, extended-nonnegative-reals, series-in-extended-nonnegative-reals, hausdorff-measure, hausdorff-measure-of-unions, countable-additivity-of-length]
proof: full
sources:
  - ref: semmes-hausdorff-measure
    loc: "4절 (4.1)–(4.4) (p.6), 7절 (7.7)–(7.8) (p.8), 8절 (8.2)–(8.7) (p.9), (8.11)–(8.13) (p.10), 10절 (10.11) (p.12), 11절 (11.7) (p.13)"
    checked: original
    note: "출처 4절은 E 를 반지름 r 인 열린 공들의 합집합 E(r) 로 키우면 지름이 diam E + 2r 이하이고, 유한 덮개의 지름의 거듭제곱의 합이 r → 0 에서 원래의 합으로 간다고 적는다. 7절은 가산 덮개에서 (7.7)의 합이 원래의 합에 가깝도록 양수 r_i 들을 잡고, 콤팩트성으로 유한 덮개로 줄여 (7.8)을 얻으며, 10절과 11절이 같은 것을 H^α_δ 와 H^α 에 대해 적는다. (1)과 (2)는 이 논법이고, r_i 를 조건을 만족하는 가장 작은 번호로 정했다. 출처는 δ 보다 작은 지름을 써서 (10.11)에서 등식을 얻고, 이 항목은 δ 이하인 지름을 쓰므로 (2)의 (ii)처럼 2δ 를 끼운 부등식으로 적는다. (3)은 출처가 모든 집합열에 대해 적는 가산 준가법성((8.2)와 11절 (11.5) 아래 문단)을 콤팩트 집합열로 좁힌 것이고, 유리수 공의 유한 열에 번호를 붙이는 증명은 이 사이트의 도구로 썼다. 반례 '유한 덮개만으로는 셀 수 없는 유계 집합'은 (8.11)의 집합, 곧 구간의 유리수 전체를 [0, 1] 에서 쓴 것이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
거리공간과 그 열린집합은 [[metric-space]], [[open-set-in-metric-space]]의 것이고, 콤팩트 부분집합(콤팩트 집합)은 [[compact-space]]의 것이며, 유계 집합은 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다. $s$-지름값 $\operatorname{dm}_s$, $\delta$-덮개열, $\mathscr{H}^s_\delta$와 하우스도르프 측도 $\mathscr{H}^s$는 [[hausdorff-measure]]의 것이고, $[0, \infty]$의 유한 합과 원소열의 합은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 아래에서 $(X, d)$는 거리공간이고, $s$는 $0$ 이상인 실수, $\delta$와 $\varepsilon$은 양의 실수이다.

**유계 기저열.** $X$의 집합열 $(B_l)$이 $X$의 **유계 기저열**(sequence of bounded basic open sets)이라는 것은, 모든 $B_l$이 유계인 열린집합이고, $X$의 모든 열린집합 $V$와 모든 점 $x \in V$에 대하여 $x \in B_l \subseteq V$인 자연수 $l$이 있다는 것이다.

**열린 유한 덮개로 잡은 하한.** $K$가 $X$의 콤팩트 부분집합일 때, $0$ 이상인 정수 $N$과 $X$의 유계인 열린집합 $V_1, \dots, V_N$이 $K \subseteq V_1 \cup \dots \cup V_N$이고 $V_i \ne \emptyset$인 모든 $i$에서 $\operatorname{diam} V_i \le \delta$를 만족하면, $V_1, \dots, V_N$을 $K$의 **열린 유한 $\delta$-덮개**(finite open $\delta$-cover)라 한다. $N = 0$이면 오른쪽 합집합은 $\emptyset$이다. $K$의 모든 열린 유한 $\delta$-덮개에 대한 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i)$ 전체의 집합의 하한을 이 항목에서 $\mathscr{F}^s_\delta(K)$로 쓴다.

다음이 성립한다.

1. (열린집합으로 키우기) $(U_i)$가 $E \subseteq X$의 $\delta$-덮개열이면, $(U_i)$, $s$, $\delta$, $\varepsilon$만으로 정해지는 집합열 $(V_i)$가 있어 모든 자연수 $i$에서 $V_i$는 $X$의 열린집합이고 $U_i \subseteq V_i$이며, $U_i = \emptyset$이면 $V_i = \emptyset$이다. 또 $(V_i)$는 $E$의 $2\delta$-덮개열이고 모든 $i$에서 $\operatorname{dm}_s(V_i) \le \operatorname{dm}_s(U_i) + \varepsilon (1/2)^i$이며
   $$
   \sum_{i=1}^{\infty} \operatorname{dm}_s(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon
   $$
   이다.
2. (콤팩트 집합과 유한 덮개) $K$가 $X$의 콤팩트 부분집합이라 하자.
   - (i) $(U_i)$가 $K$의 $\delta$-덮개열이면 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon$인 $K$의 열린 유한 $2\delta$-덮개 $V_1, \dots, V_N$이 있다.
   - (ii) $\mathscr{H}^s_{2\delta}(K) \le \mathscr{F}^s_{2\delta}(K) \le \mathscr{H}^s_\delta(K)$이고 $\mathscr{H}^s_\delta(K) \le \mathscr{F}^s_\delta(K) < \infty$이다. 또 $\mathscr{H}^s(K) = \sup\{\mathscr{F}^s_\delta(K) : \delta \in \mathbb{R},\ 0 < \delta\}$이다.
   - (iii) (측도가 $0$일 판정) 다음 셋은 서로 같은 말이다.
     - (a) $\mathscr{H}^s(K) = 0$이다.
     - (b) 모든 양의 실수 $\varepsilon$에 대하여, $K \subseteq V_1 \cup \dots \cup V_N$이고 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) < \varepsilon$인 $0$ 이상의 정수 $N$과 $X$의 유계인 열린집합 $V_1, \dots, V_N$이 있다.
     - (c) (b)에서 "열린집합"을 "부분집합"으로 바꾼 조건이 성립한다.
3. (콤팩트 집합열의 합집합)
   - (i) $\mathbb{R}$과, 모든 자연수 $n$에 대한 $\mathbb{R}^n$은 유계 기저열을 갖는다.
   - (ii) $X$가 유계 기저열을 갖고 $(K_j)$가 모든 항이 $X$의 콤팩트 부분집합인 집합열이면
     $$
     \begin{aligned}
     &\mathscr{H}^s_{2\delta}\Bigl( \bigcup_{j=1}^{\infty} K_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \mathscr{H}^s_\delta(K_j), \\
     &\mathscr{H}^s\Bigl( \bigcup_{j=1}^{\infty} K_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \mathscr{H}^s(K_j)
     \end{aligned}
     $$
     이다. 특히 모든 $j$에서 $\mathscr{H}^s(K_j) = 0$이면 $\mathscr{H}^s\bigl( \bigcup_{j=1}^{\infty} K_j \bigr) = 0$이다.
:::

:::english
Metric spaces and their open sets are as in the entries on metric spaces and on open sets in metric spaces, compact subsets (compact sets) are as in the entry on compact spaces, and bounded sets are as in the entry on boundedness and compactness in metric spaces. The $s$-diameter value $\operatorname{dm}_s$, $\delta$-covers, $\mathscr{H}^s_\delta$ and the Hausdorff measure $\mathscr{H}^s$ are as in the entry on Hausdorff measure, and finite sums and sums of sequences in $[0, \infty]$ are as in the entry on sums in $[0, \infty]$. We give $\mathbb{R}$ the standard metric and $\mathbb{R}^n$ the Euclidean metric. Below, $(X, d)$ is a metric space, $s$ is a real number $\ge 0$, and $\delta$ and $\varepsilon$ are positive real numbers.

**Sequences of bounded basic open sets.** A sequence $(B_l)$ of subsets of $X$ is a **sequence of bounded basic open sets** of $X$ if every $B_l$ is a bounded open set and, for every open set $V$ of $X$ and every point $x \in V$, there is a natural number $l$ with $x \in B_l \subseteq V$.

**The infimum over finite open covers.** Let $K$ be a compact subset of $X$. If an integer $N \ge 0$ and bounded open sets $V_1, \dots, V_N$ of $X$ satisfy $K \subseteq V_1 \cup \dots \cup V_N$ and $\operatorname{diam} V_i \le \delta$ for every $i$ with $V_i \ne \emptyset$, then $V_1, \dots, V_N$ is called a **finite open $\delta$-cover** of $K$. For $N = 0$ the union on the right is $\emptyset$. In this entry, the infimum of the set of all $\sum_{i=1}^{N} \operatorname{dm}_s(V_i)$ over the finite open $\delta$-covers of $K$ is written $\mathscr{F}^s_\delta(K)$.

The following hold.

1. (Enlarging to open sets) If $(U_i)$ is a $\delta$-cover of $E \subseteq X$, then there is a sequence of sets $(V_i)$, determined by $(U_i)$, $s$, $\delta$ and $\varepsilon$ alone, such that for every natural number $i$ the set $V_i$ is open in $X$, $U_i \subseteq V_i$, and $V_i = \emptyset$ if $U_i = \emptyset$. Moreover $(V_i)$ is a $2\delta$-cover of $E$, $\operatorname{dm}_s(V_i) \le \operatorname{dm}_s(U_i) + \varepsilon (1/2)^i$ for every $i$, and
   $$
   \sum_{i=1}^{\infty} \operatorname{dm}_s(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon.
   $$
2. (Compact sets and finite covers) Let $K$ be a compact subset of $X$.
   - (i) If $(U_i)$ is a $\delta$-cover of $K$, then there is a finite open $2\delta$-cover $V_1, \dots, V_N$ of $K$ with $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_s(U_i) + \varepsilon$.
   - (ii) $\mathscr{H}^s_{2\delta}(K) \le \mathscr{F}^s_{2\delta}(K) \le \mathscr{H}^s_\delta(K)$ and $\mathscr{H}^s_\delta(K) \le \mathscr{F}^s_\delta(K) < \infty$. Also $\mathscr{H}^s(K) = \sup\{\mathscr{F}^s_\delta(K) : \delta \in \mathbb{R},\ 0 < \delta\}$.
   - (iii) (A criterion for measure $0$) The following are equivalent.
     - (a) $\mathscr{H}^s(K) = 0$.
     - (b) For every positive real number $\varepsilon$ there are an integer $N \ge 0$ and bounded open sets $V_1, \dots, V_N$ of $X$ with $K \subseteq V_1 \cup \dots \cup V_N$ and $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) < \varepsilon$.
     - (c) The condition obtained from (b) by replacing "open sets" with "subsets" holds.
3. (Unions of sequences of compact sets)
   - (i) $\mathbb{R}$, and $\mathbb{R}^n$ for every natural number $n$, have a sequence of bounded basic open sets.
   - (ii) If $X$ has a sequence of bounded basic open sets and $(K_j)$ is a sequence of sets all of whose terms are compact subsets of $X$, then
     $$
     \begin{aligned}
     &\mathscr{H}^s_{2\delta}\Bigl( \bigcup_{j=1}^{\infty} K_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \mathscr{H}^s_\delta(K_j), \\
     &\mathscr{H}^s\Bigl( \bigcup_{j=1}^{\infty} K_j \Bigr) \\
     &\quad \le \sum_{j=1}^{\infty} \mathscr{H}^s(K_j).
     \end{aligned}
     $$
     In particular, if $\mathscr{H}^s(K_j) = 0$ for every $j$, then $\mathscr{H}^s\bigl( \bigcup_{j=1}^{\infty} K_j \bigr) = 0$.
:::

## 직관

하우스도르프 측도의 정의에는 아무 모양의 집합이나, 그것도 끝없이 많이 쓸 수 있습니다. 증명에서 다루기에는 너무 자유롭습니다. 이 정리는 콤팩트 집합에서는 유한 개의 열린집합만 보아도 된다고 말합니다.

먼저 덮는 집합을 열린집합으로 바꿉니다. 집합 $U_i$의 둘레에 아주 얇은 옷을 입히면 열린집합이 되고 지름은 옷 두께의 두 배까지만 늡니다. 옷이 얇을수록 지름의 거듭제곱도 조금만 늘므로, $i$번째 집합에서 늘어나는 양을 $\varepsilon(1/2)^i$ 이하로 해 두면 모두 더해도 $\varepsilon$을 넘지 않습니다. 이제 덮개가 열린집합들이므로 콤팩트성이 그 가운데 유한 개만 남겨 줍니다.

유한 개의 열린집합으로 덮을 수 있다는 것은 또 다른 이득을 줍니다. $\mathbb{R}^n$에서는 유리수 좌표의 점을 중심으로 하는 작은 공들만으로 열린집합을 안에서부터 채울 수 있고, 콤팩트성을 한 번 더 쓰면 그런 공 유한 개로 충분합니다. 공들의 목록은 유한한 자료이므로 그런 목록 전체에 $1$번, $2$번, …으로 번호를 붙일 수 있습니다. 그래서 콤팩트 집합 $K_j$가 끝없이 많아도, $K_j$마다 "좋은 덮개 가운데 번호가 가장 작은 것"이라고 말하면 덮개가 한꺼번에 정해집니다. (3)은 이렇게 얻은 덮개들을 이어 붙인 것입니다.

## 증명

:::idea
(1)은 옷의 두께를 조건을 만족하는 가장 작은 번호로 정하는 것이고, (2)는 거기에 콤팩트성을 쓴 것이다. (3)은 유계 기저열의 원소들의 유한 목록을 기호열로 적어 번호를 붙이고, $j$마다 가장 작은 번호의 덮개를 잡아 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (2)를 쓴다.
:::

:::hint
$0 < s$이고 $a = \operatorname{dm}_s(U)$, $0 < \varepsilon'$이면 $\operatorname{diam} U < (a + \varepsilon')^{1/s}$이다. 지름이 이 수를 넘지 않게 키우면 지름값은 $a + \varepsilon'$ 이하이다.
:::

:::hint
(3)의 (ii)에서 기호 $(i, l)$을 "$i$번째 덮는 집합에 공 $B_l$을 넣어라"로 읽는다. 알파벳 $\mathbb{N} \times \mathbb{N}$ 위의 기호열 하나가 유한 덮개 하나를 적는다.
:::

:::proof
"측도 (n)"은 [[hausdorff-measure]]의 번호, "확장 (n)"은 [[extended-nonnegative-reals]]의 번호, "합 (n)"은 [[series-in-extended-nonnegative-reals|확장된 실수의 합]]의 번호, "거듭제곱 (n)"은 [[real-power]]의 번호이다.

**(1).** 자연수 $i$를 하나 정한다. $U_i = \emptyset$이면 $V_i = \emptyset$으로 둔다. $U_i \ne \emptyset$이면 $c_i = \operatorname{diam} U_i$로 두고, 자연수 $m$에 대한 다음 조건을 생각한다.

- $2(1/2)^m \le \delta$이다.
- $0 < s$이면 $c_i + 2(1/2)^m \le \bigl(\operatorname{dm}_s(U_i) + \varepsilon(1/2)^i\bigr)^{1/s}$이다.

$0 < s$일 때 $c_i$는 둘째 조건의 오른쪽 수 $b_i$보다 작다. $c_i = 0$이면 $0 < b_i$이기 때문이고, $0 < c_i$이면 거듭제곱 (4)의 (iii)과 (6)의 (ii)에 의해 $c_i = (c_i^s)^{1/s} < b_i$이기 때문이다. 따라서 [[geometric-sequence-limit|등비수열의 극한]]의 1에 의해 두 조건을 만족하는 $m$이 있고, 그 가운데 가장 작은 것을 $m_i$라 한다. $r_i = (1/2)^{m_i}$로 두고
$$
\begin{aligned}
V_i = \{&x \in X : d(u, x) < r_i\text{인} \\
&u \in U_i\text{가 있다}\}
\end{aligned}
$$
로 정한다. $V_i$는 열린 공 $B(u, r_i)$($u \in U_i$)들의 합집합이므로 [[open-ball-is-open|열린 공은 열린집합이다]]의 1에 의해 열린집합이고, $U_i \subseteq V_i$이다. $x, y \in V_i$이면 $d(u, x) < r_i$, $d(v, y) < r_i$인 $u, v \in U_i$가 있고, [[metric-space]]의 (3)에 의해
$$
\begin{aligned}
d(x, y) &\le d(x, u) + d(u, v) + d(v, y) \\
&\le c_i + 2r_i
\end{aligned}
$$
이다. 따라서 [[diameter]]의 (1)과 (2)의 (iii)에 의해 $V_i$는 유계이고 $\operatorname{diam} V_i \le c_i + 2r_i \le \delta + \delta = 2\delta$이다. $s = 0$이면 $\operatorname{dm}_0(V_i) = 1 = \operatorname{dm}_0(U_i)$이고, $0 < s$이면 $\operatorname{diam} V_i \le b_i$이므로 측도 (1)의 (iii)에 의해 $\operatorname{dm}_s(V_i) \le b_i^s = \operatorname{dm}_s(U_i) + \varepsilon(1/2)^i$이다. $U_i = \emptyset$이면 $\operatorname{dm}_s(V_i) = 0$이므로 이 부등식이 성립한다.

$V_i$가 $i$마다 정해졌으므로 집합열 $(V_i)$가 있고, 이것은 $E$의 $2\delta$-덮개열이다. $\sum_{i=1}^{\infty} \varepsilon(1/2)^i = \varepsilon$([[geometric-series]]의 2, 합 (3)의 (i))이므로 합 (5)에 의해 마지막 부등식이 성립한다.

**(2).** (i) (1)로 $(V_i)$를 잡는다. 열린집합들의 집합족 $\{V_i : i \in \mathbb{N}\}$은 $K$를 덮으므로 [[compact-space]]의 (3)에 의해 $K \subseteq \bigcup \mathcal{F}$인 유한 부분족 $\mathcal{F}$가 있다. $V \in \mathcal{F}$마다 $V_i = V$인 가장 작은 자연수 $i$를 짝지으면 그 값 전체의 집합은 [[image-of-finite-set]]의 1에 의해 유한집합이므로, $\mathcal{F} \ne \emptyset$이면 그 최댓값을 $N$, $\mathcal{F} = \emptyset$이면 $N = 0$으로 둔다. $K \subseteq V_1 \cup \dots \cup V_N$이고, 합 (2)에 의해 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) \le \sum_{i=1}^{\infty} \operatorname{dm}_s(V_i)$이므로 (1)의 부등식에서 결론이 나온다.

(ii) $K$의 열린 유한 $\delta$-덮개 뒤에 $\emptyset$을 이어 붙인 것은 $K$의 $\delta$-덮개열이고 지름값의 합이 같으므로 $\mathscr{H}^s_\delta(K) \le \mathscr{F}^s_\delta(K)$이다. $2\delta$에서도 그렇다. $\mathscr{F}^s_{2\delta}(K) \le \mathscr{H}^s_\delta(K)$를 보이자. 오른쪽이 $\infty$이면 분명하다. 실수이면, $\mathscr{H}^s_\delta(K) < a$인 실수 $a$마다 지름값의 합이 $a$보다 작은 $K$의 $\delta$-덮개열 $(U_i)$가 있고, 그 합과 $a$의 차를 $\varepsilon$으로 하여 (i)을 쓰면 $\mathscr{F}^s_{2\delta}(K) \le a$이다. $a$가 임의이므로 부등식이 성립한다.

$\mathscr{F}^s_\delta(K) < \infty$인 것은 다음과 같다. $\{B(x, \delta/2) : x \in K\}$는 $K$를 덮는 열린집합들의 집합족이고 그 원소는 [[diameter]]의 (5)에 의해 유계이며 지름이 $\delta$ 이하이다. 콤팩트성에 의해 그 유한 부분족이 $K$를 덮고, 유한 부분족의 원소를 $V_1, \dots, V_N$으로 늘어놓으면 $K$의 열린 유한 $\delta$-덮개이며 그 지름값의 합은 실수이다.

모든 $\delta$에서 $\mathscr{H}^s_\delta(K) \le \mathscr{F}^s_\delta(K)$이고 $\mathscr{F}^s_\delta(K) \le \mathscr{H}^s_{\delta/2}(K) \le \mathscr{H}^s(K)$이므로, 상한을 잡으면 $\mathscr{H}^s(K)$는 $\mathscr{F}^s_\delta(K)$들의 상한이다.

(iii) (a)이고 $\varepsilon$이 양의 실수이면, $\mathscr{H}^s_1(K) = 0$이므로 지름값의 합이 $\varepsilon/2$보다 작은 $K$의 $1$-덮개열이 있고, $\varepsilon/2$로 (i)을 쓰면 (b)이다. (b)이면 (c)인 것은 분명하다. (c)이면 유한 덮개 뒤에 $\emptyset$을 이어 붙인 집합열이 측도 (7)의 (b)를 만족하므로 (a)이다.

**(3).** (i) $n$을 자연수라 하고 $Q$를 모든 $k$에서 $x_k$가 유리수인 $x \in \mathbb{R}^n$ 전체의 집합이라 하자. $Q$의 원소는 $\{1, \dots, n\}$에서 $\mathbb{Q}$로의 함수이므로 $Q$는 $\mathbb{Q}$ 위의 길이 $n$인 기호열로 이루어진 $\mathbb{Q}^*$의 부분집합이다. [[rationals-are-countable|유리수의 가산성]]의 (5)에 의해 $\mathbb{Q}$는 가산이므로 [[strings-over-countable-alphabet-are-countable|기호열의 가산성]]의 (2)에 의해 $Q$는 가산이고, 영벡터를 원소로 가지므로 [[rationals-are-countable|유리수의 가산성]]의 (2)에 의해 전사 $p : \mathbb{N} \to Q$가 있다. 자연수 $l$에 대하여 $B_l = B\bigl(p(\kappa_1(l)), (1/2)^{\kappa_2(l)}\bigr)$로 둔다. 여기서 $\kappa_1$, $\kappa_2$는 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 것이다. $B_l$은 유계인 열린집합이다. $V$가 열린집합이고 $x \in V$라 하자. $B(x, r) \subseteq V$인 양수 $r$과 $2(1/2)^k \le r$인 자연수 $k$가 있다. $\rho = (1/2)^k$로 두면 [[rationals-are-dense]]의 2에 의해 $1 \le j \le n$인 모든 $j$에서 $|q_j - x_j| < \rho/n$인 유리수 $q_j$가 있고, 이것을 성분으로 하는 $q \in Q$는 [[euclidean-metric-on-rn]]의 (3)의 (iii)에 의해 $d(q, x) < \rho$이다. $p(a) = q$인 자연수 $a$를 잡고 $l = \pi(a, k)$로 두면 $B_l = B(q, \rho)$이고 $x \in B_l$이며, $y \in B_l$이면 $d(x, y) \le d(x, q) + d(q, y) < 2\rho \le r$이므로 $B_l \subseteq B(x, r) \subseteq V$이다. $\mathbb{R}$에서는 $Q$ 대신 $\mathbb{Q}$를 쓰고 $|q - x| < \rho$인 유리수 $q$를 잡으면 나머지가 같다.

(ii) $(B_l)$을 $X$의 유계 기저열이라 하고 $A = \mathbb{N} \times \mathbb{N}$으로 둔다. $A$ 위의 기호열 $w \in A^*$와 자연수 $i$에 대하여
$$
\begin{aligned}
&W_i(w) = \{x \in X : x \in B_l\text{이고} \\
&\quad \text{기호 } (i, l)\text{이 } w\text{에 나오는} \\
&\quad \text{자연수 } l\text{이 있다}\}
\end{aligned}
$$
로 정한다. $w$에 나오는 기호는 유한 개이므로([[string-of-symbols|기호열]]의 (6)) $W_i(w)$는 유한 개의 $B_l$의 합집합이고, [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 (1)의 (iii)에 의해 유계이다. $i$번째 항이 $W_i(w)$인 집합열을 $w$의 **집합열**이라 부르자. $A$는 공집합이 아닌 가산집합이므로 [[strings-over-countable-alphabet-are-countable|기호열의 가산성]]의 (3)에 의해 전단사 $\sigma : \mathbb{N} \to A^*$가 있다.

다음을 주장한다. $K$가 콤팩트이고 $\varepsilon'$이 양의 실수이면, $w$의 집합열이 $K$의 $2\delta$-덮개열이고 $\sum_{i=1}^{\infty} \operatorname{dm}_s(W_i(w)) < \mathscr{H}^s_\delta(K) + \varepsilon'$인 $w \in A^*$가 있다. (2)의 (ii)에 의해 $\mathscr{H}^s_\delta(K)$는 실수이므로 지름값의 합이 $\mathscr{H}^s_\delta(K) + \varepsilon'/2$보다 작은 $K$의 $\delta$-덮개열이 있고, (2)의 (i)에서 $\varepsilon$을 $\varepsilon'/2$로 하면 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i) < \mathscr{H}^s_\delta(K) + \varepsilon'$인 $K$의 열린 유한 $2\delta$-덮개 $V_1, \dots, V_N$이 있다. $B_l \subseteq V_i$인 $i \le N$이 있는 $B_l$ 전체의 집합족은 유계 기저열의 정의에 의해 $K$를 덮으므로, 그 유한 부분족 $\mathcal{F}$가 $K$를 덮는다. $B \in \mathcal{F}$마다 $B_l = B$인 가장 작은 $l$과, $B \subseteq V_i$인 가장 작은 $i \le N$으로 만든 순서쌍 $(i, l)$을 짝지으면 그 값 전체의 집합 $T \subseteq A$는 유한집합이다. $T$의 원소를 늘어놓은 기호열을 $w$라 하자. $i \le N$이면 $W_i(w) \subseteq V_i$이고 $N < i$이면 $W_i(w) = \emptyset$이다. $K \subseteq \bigcup \mathcal{F}$이므로 $w$의 집합열은 $K$를 덮는다. [[diameter]]의 (4)와 측도 (1)의 (ii)에 의해 이것은 $K$의 $2\delta$-덮개열이고, 합 (4)에 의해 지름값의 합은 $\sum_{i=1}^{N} \operatorname{dm}_s(V_i)$ 이하이다.

이제 자연수 $j$마다, $\sigma(m)$의 집합열이 $K_j$의 $2\delta$-덮개열이고 그 지름값의 합이 $\mathscr{H}^s_\delta(K_j) + \varepsilon(1/2)^j$보다 작은 자연수 $m$ 가운데 가장 작은 것을 $m_j$라 한다. 주장에 의해 그런 $m$이 있으므로 $m_j$는 $j$만으로 정해진다. $U(j, i) = W_i(\sigma(m_j))$로 두고 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (2)의 (i)을 $2\delta$로 쓰면, 합 (5)에 의해
$$
\begin{aligned}
&\mathscr{H}^s_{2\delta}\Bigl( \bigcup_{j=1}^{\infty} K_j \Bigr) \\
&\quad \le \sum_{j=1}^{\infty} \bigl( \mathscr{H}^s_\delta(K_j) + \varepsilon(1/2)^j \bigr) \\
&\quad = \sum_{j=1}^{\infty} \mathscr{H}^s_\delta(K_j) + \varepsilon
\end{aligned}
$$
이다. $\varepsilon$이 임의이므로 첫째 부등식이 성립한다. 그 오른쪽은 $\sum_{j=1}^{\infty} \mathscr{H}^s(K_j)$ 이하이고, 모든 양의 실수는 어떤 $\delta$의 $2\delta$이므로 상한을 잡으면 둘째 부등식이 성립한다. 마지막 문장은 그 특별한 경우이다.
:::

## 예시와 반례

:::example[단위 구간을 짧은 열린구간 하나씩으로 키우기]
$K = [0, 1] \subseteq \mathbb{R}$, $s = 1$이라 하고 자연수 $m$에 대하여 $K$를 길이 $1/m$인 닫힌구간 $m$개로 덮읍시다. 이 덮개의 지름값의 합은 $1$입니다. 각 구간을 양쪽으로 $\varepsilon/(2m)$씩 늘린 열린구간 $m$개도 $K$를 덮고, 지름은 하나마다 $\varepsilon/m$씩 늘어 지름값의 합은 $1 + \varepsilon$입니다. (1)이 하는 일이 이것입니다. 덮는 집합이 끝없이 많을 때는 고르게 나누어 늘릴 수 없으므로 $i$번째 집합에 $\varepsilon(1/2)^i$을 배정합니다.
:::

:::counterexample[유한 덮개만으로는 셀 수 없는 유계 집합]
(2)의 (iii)에서 콤팩트라는 가정을 빼면 (a)에서 (b)가 나오지 않을 수 있습니다. $E = \mathbb{Q} \cap [0, 1]$은 가산이므로 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (3)에 의해 $\mathscr{H}^1(E) = 0$입니다. $E$가 유계인 열린집합 $V_1, \dots, V_N$으로 덮인다고 합시다. 공집합인 것을 빼고 $\alpha_i = \inf V_i$, $\beta_i = \sup V_i$로 두면, 유한 개의 닫힌구간 $[\alpha_i, \beta_i]$의 합집합은 $E$를 포함하는 닫힌집합입니다. $[0, 1]$의 모든 점은 $E$의 폐포에 속하므로 이 합집합은 $[0, 1]$을 포함합니다. [[countable-additivity-of-length]]의 (1)을 각 구간을 양쪽으로 아주 조금 늘린 열린구간들에 쓰면 $1 \le \sum_{i} (\beta_i - \alpha_i)$이고, $\beta_i - \alpha_i = \operatorname{diam} V_i$이므로 지름값의 합은 $1$보다 작아질 수 없습니다.
:::

## 확인 질문

:::check[(2)의 (iii)의 (b)에는 덮는 집합의 지름이 작아야 한다는 말이 없다. 왜 없어도 되는가?]
$0 < s$이면 지름값의 합이 $\varepsilon$보다 작을 때 공집합이 아닌 각 $V_i$의 지름이 $\varepsilon^{1/s}$보다 작습니다([[hausdorff-measure]]의 (1)의 (v)). $\varepsilon$을 줄이면 지름은 저절로 작아집니다. $s = 0$이면 합이 $1$보다 작은 덮개는 공집합들로만 이루어지므로 $K = \emptyset$일 때뿐입니다.
:::

:::check[(3)의 (ii)의 증명에서 $K_j$마다 덮개를 하나씩 "잡는다"고 하지 않고 번호 $m_j$를 쓴 까닭은 무엇인가?]
끝없이 많은 $j$에 대해 덮개를 하나씩 정하려면 어느 것을 고르는지 규칙이 있어야 덮개열들이 함수 하나로 묶입니다. 후보가 되는 덮개들을 기호열로 적어 번호를 붙여 두었으므로 "조건을 만족하는 가장 작은 번호"가 그 규칙이 됩니다. 이렇게 하면 [[hausdorff-measure-of-unions|합집합의 하우스도르프 측도]]의 (2)가 요구하는 함수 $U$가 식으로 정해집니다.
:::
