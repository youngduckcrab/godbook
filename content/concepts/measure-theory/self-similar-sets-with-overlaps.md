---
title: 겹치는 자기닮음 집합
title_en: Self-similar Sets with Overlaps
aliases: [겹치는 자기닮음 집합, 완전한 겹침, exact overlap, overlapping self-similar sets]
kind: theorem
field: measure-theory
msc: ["28A80", "28A78"]
level: undergrad
summary: "조각들이 어떻게 겹치든 자기닮음 집합의 하우스도르프 차원과 상자 차원은 같다. 상자 차원에 얼마든지 가까운 차원을 가지면서 조각들이 떨어져 있는 자기닮음 집합을 그 안에서 찾아 증명한다. 서로 다른 두 낱말의 합성이 같은 사상이 되는 완전한 겹침이 있으면 차원은 축소비의 지수보다 작다."
requires: [moran-hutchinson-theorem, open-set-condition, similarity-exponent, similarity-of-rn, iterated-function-system, attractor-of-an-iterated-function-system, strongly-separated-attractors, hausdorff-measure, hausdorff-dimension, hausdorff-and-box-dimension, box-dimension, box-dimension-by-grids, digit-sets-as-attractors, diameter, real-power, probability-on-infinite-sequences]
proof: full
sources:
  - ref: shmerkin-projections-of-fractals
    loc: "2절 (p.2–3), Lemma 4.2 와 그 증명의 첫 문단 (p.8), 5.2절 (p.10)"
    checked: original
    note: "출처는 하우스도르프 차원이 similarity dimension 보다 작아지게 하는 두 까닭으로 similarity dimension 이 공간의 차원보다 큰 것과 F^k 의 두 사상이 같은 것을 들고, 뒤의 것을 exact overlap 이라 부른다. 출처는 길이가 같은 두 낱말을 견주고, 이 항목은 길이가 달라도 되게 적은 뒤 증명에서 길이가 같은 경우로 바꾼다. 수직선에서 까닭이 이 둘뿐인지는 출처에서 추측으로 적는다. 이 항목은 그 물음을 다루지 않는다. (1)–(4)의 증명은 이 사이트의 도구로 썼다. (2)는 출처의 Lemma 4.2 의 증명이 첫머리에서 줄거리로 적는 사실, 곧 자기닮음 집합의 차원을 안에 든 강한 분리 조건을 만족하는 자기닮음 집합의 차원으로 얼마든지 가깝게 어림할 수 있다는 것과 같은 생각이다. 출처는 서로소인 공을 많이 잡고 공마다 그 안에 드는 조각을 고른다. 예시 '3진법에서 숫자 0, 1, 3 을 쓰기'의 세 사상은 출처의 5.2절에 나오는 x/3, (x+1)/3, (x+u)/3 에서 u = 3 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$E$는 $\mathbb{R}^n$이거나, $\mathbb{R}$이거나($n = 1$), $\mathbb{C}$이다($n = 2$). $N$은 자연수이고, $f_1, \dots, f_N$은 닮음비 $r_1, \dots, r_N$이 모두 $1$보다 작은 $E$의 [[similarity-of-rn|닮음사상]]이다. $\mathbb{R}$의 닮음사상과 $\mathbb{C}$의 부분집합의 상자 차원은 [[open-set-condition|열린집합 조건]]에서 정한 것이다. $K$는 이들의 [[attractor-of-an-iterated-function-system|끌개]]이고, $s$는 $r_1, \dots, r_N$의 [[similarity-exponent|지수]]이며, $f_u$와 $r_u$는 낱말 $u$의 것이다. $\mathscr{H}^s$, $\dim_{\mathrm H}$, 상자 차원은 [[hausdorff-measure]], [[hausdorff-dimension]], [[box-dimension]]의 것이다. 조각들이 떨어져 있다거나 열린집합 조건이 성립한다는 가정은 하지 않는다.

1. (**두 차원은 언제나 같다**) $K$의 상자 차원이 있고
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K \le \min\{n, s\}
   $$
   이다.
2. (안에 든 떨어진 집합) $t$가 $0 \le t < \overline{\dim}_{\mathrm B} K$인 실수이면, 자연수 $M$과 낱말 $w_1, \dots, w_M$이 있어 $f_{w_1}, \dots, f_{w_M}$은 [[strongly-separated-attractors|강한 분리 조건]]을 만족하고, 그 끌개 $K'$은 $K' \subseteq K$이고 $\dim_{\mathrm H} K' \ge t$이다.

**완전한 겹침.** 서로 다른 두 낱말 $u$, $v$가 있어 $f_u = f_v$이면 $f_1, \dots, f_N$에 **완전한 겹침**(exact overlap)이 있다고 한다.

3. (완전한 겹침이 있으면 차원이 떨어진다) 서로 다른 두 낱말 $u$, $v$에서 $f_u = f_v$라 하고 $m$을 두 낱말의 길이의 합이라 하자. 그러면 $uv$와 $vu$는 길이가 $m$인 서로 다른 낱말이고 $f_{uv} = f_{vu}$이다. $vu$를 뺀 길이 $m$인 낱말 $w$ 전체에 걸친 $r_w$들의 지수를 $s'$이라 하면 $s' < s$이고 $\dim_{\mathrm H} K \le s'$이다.
4. (지수보다 작을 때) $\dim_{\mathrm H} K < s$이면 $\mathscr{H}^s(K) = 0$이고, $f_1, \dots, f_N$은 어떤 $V$로도 열린집합 조건을 만족하지 않는다. $s > n$이거나 완전한 겹침이 있으면 그렇다.
:::

:::english
Let $E$ be $\mathbb{R}^n$, or $\mathbb{R}$ (with $n = 1$), or $\mathbb{C}$ (with $n = 2$). Let $N$ be a natural number and let $f_1, \dots, f_N$ be similarities of $E$ whose ratios $r_1, \dots, r_N$ are all less than $1$. Similarities of $\mathbb{R}$ and box dimensions of subsets of $\mathbb{C}$ are as defined in the entry on the open set condition. Let $K$ be the attractor, $s$ the exponent of $r_1, \dots, r_N$, and $f_u$, $r_u$ the map and the ratio of a word $u$. The Hausdorff measure $\mathscr{H}^s$, the Hausdorff dimension $\dim_{\mathrm H}$ and the box dimensions are those of the entries of those names. We do not assume that the pieces are separated or that the open set condition holds.

1. (**The two dimensions always agree**) The box dimension of $K$ exists and
   $$
   \dim_{\mathrm H} K = \dim_{\mathrm B} K \le \min\{n, s\}.
   $$
2. (Separated sets inside) If $t$ is a real number with $0 \le t < \overline{\dim}_{\mathrm B} K$, then there are a natural number $M$ and words $w_1, \dots, w_M$ such that $f_{w_1}, \dots, f_{w_M}$ satisfy the strong separation condition and their attractor $K'$ satisfies $K' \subseteq K$ and $\dim_{\mathrm H} K' \ge t$.

**Exact overlaps.** If $f_u = f_v$ for two distinct words $u$, $v$, we say that $f_1, \dots, f_N$ have an **exact overlap**.

3. (An exact overlap makes the dimension drop) Let $f_u = f_v$ for two distinct words $u$, $v$, and let $m$ be the sum of the lengths of the two words. Then $uv$ and $vu$ are distinct words of length $m$ and $f_{uv} = f_{vu}$. If $s'$ is the exponent of the numbers $r_w$, where $w$ ranges over all words of length $m$ except $vu$, then $s' < s$ and $\dim_{\mathrm H} K \le s'$.
4. (When the dimension is smaller than the exponent) If $\dim_{\mathrm H} K < s$, then $\mathscr{H}^s(K) = 0$ and $f_1, \dots, f_N$ do not satisfy the open set condition with any $V$. This happens if $s > n$ or if there is an exact overlap.
:::

## 직관

조각이 겹치면 축소비의 지수로 차원을 읽을 수 없습니다. 같은 자리를 두 번 세기 때문입니다. 실제 차원이 얼마인지는 겹침의 모양에 달려 있고, 알아내기 어려울 때가 많습니다. 그런데도 (1)은 겹침을 전혀 모르는 채로 두 차원이 같다고 말합니다. 하우스도르프 차원과 상자 차원은 일반의 콤팩트 집합에서는 다를 수 있으므로, 이것은 자기닮음이 주는 성질입니다.

까닭은 이렇습니다. 상자 차원이 크다는 것은 어떤 눈금 $\delta$에서 서로 떨어진 점을 많이 잡을 수 있다는 뜻입니다. 점마다 그 점을 품은 크기 $\delta$쯤의 조각을 하나씩 고르면, 조각들도 서로 떨어져 있습니다. 이 조각들을 만드는 사상만 남기고 나머지는 버립니다. 남은 사상들로 새로 만든 끌개는 원래 끌개의 일부이고, 이번에는 조각이 겹치지 않으므로 [[moran-hutchinson-theorem|모란–허친슨 정리]]로 하우스도르프 차원을 정확히 압니다. 조각이 많았으므로 그 차원은 상자 차원에 가깝습니다. 눈금 하나에서 본 많은 점을, 자기닮음이 모든 눈금에서 되풀이해 주는 것입니다.

(3)의 완전한 겹침은 가장 단순한 낭비입니다. 두 낱말이 같은 사상을 주면 하나를 버려도 끌개는 그대로이고, 사상이 하나 줄었으니 지수도 줄어듭니다. 겹치지만 완전한 겹침은 없는 경우가 어렵습니다. 수직선에서 차원이 $\min\{1, s\}$보다 작아지는 까닭이 완전한 겹침뿐인지 묻는 추측이 있고, 이 항목은 그 물음을 다루지 않습니다.

## 증명

:::idea
(2)가 핵심이다. 떨어진 점의 개수로 센 상자 차원에서 서로 떨어진 조각을 많이 얻고, 그 조각들의 사상만으로 된 축소사상계에 모란–허친슨 정리를 쓴다. (1)은 (2)에서 $t$를 위 상자 차원으로 보내 얻는다.
:::

:::hint
서로 다른 두 점의 거리가 언제나 $2^{-k}$보다 큰 $K$의 유한 부분집합을 잡고, 점마다 그 점을 품은 지름 $\frac12 \cdot 2^{-k}$ 이하인 조각을 고르면 조각들은 만날 수 있습니까?
:::

:::hint
(3)에서 $u$가 $v$로 시작하거나 $v$가 $u$로 시작할 수 있습니까? 닮음비를 견주어 보십시오.
:::

:::proof
열린집합 조건의 (1)에 의해 (1), (2), (4)는 $E = \mathbb{R}^n$일 때 증명하면 된다. 강한 분리 조건과 낱말의 합성도 거리를 보존하는 전단사로 그대로 옮겨진다.

**2의 증명.** $D = \operatorname{diam} K$라 하자. $\overline{\dim}_{\mathrm B} K > t \ge 0$이고 한 점 집합의 상자 차원은 $0$이므로 $D > 0$이다. $t < t' < \overline{\dim}_{\mathrm B} K$인 실수 $t'$을 잡는다. $2^{k(t' - t)}\left(\frac{r_{\min}}{2D}\right)^t$은 $k$가 커질 때 한없이 커지고 $2^{-k}$은 $0$으로 가므로, 어떤 자연수 $k_0$ 이상인 모든 $k$에서
$$
\begin{gathered}
2^{-k} < 2D, \\
2^{k(t' - t)} \Bigl(\frac{r_{\min}}{2D}\Bigr)^t \ge 1
\end{gathered}
$$
이다. [[box-dimension-by-grids|격자, 공, 떨어진 점으로 세기]]의 (5)의 (iii)을 $b = 2$로 쓰면, $k \ge k_0$인 $k$와 $K$의 유한 부분집합 $F$가 있어 $F$의 서로 다른 두 점의 거리는 $2^{-k}$보다 크고 $M = |F|$는 $M > 2^{kt'}$이다.

$\delta = \frac{2^{-k}}{2D}$로 두면 $0 < \delta < 1$이다. 축소비의 지수의 (3)의 (i)에 의해 $K$는 $f_w(K)$($w \in W_\delta$)들의 합집합이고 각각의 지름은 $\delta D = \frac12 \cdot 2^{-k}$ 이하이다. $W_\delta$는 유한집합이므로 원소에 번호를 붙여 두고, $F$의 점 $x_j$($1 \le j \le M$)마다 $x_j \in f_w(K)$인 가장 앞 번호의 $w \in W_\delta$를 $w_j$로 정한다.

$j \ne l$일 때 $f_{w_j}(K)$와 $f_{w_l}(K)$가 점 $p$를 공유하면 $\lVert x_j - x_l \rVert \le \lVert x_j - p \rVert + \lVert p - x_l \rVert \le 2^{-k}$이 되어 $F$를 잡은 것에 어긋난다. 따라서 $f_{w_1}(K), \dots, f_{w_M}(K)$는 어느 둘도 만나지 않고, 낱말 $w_1, \dots, w_M$은 서로 다르다. $f_{w_1}, \dots, f_{w_M}$은 닮음비가 $1$보다 작은 닮음사상이다. 그 끌개를 $K'$이라 하자. $f_{w_j}(K) \subseteq K$이므로 끌개의 (4)에 의해 $K' \subseteq K$이고, $f_{w_j}(K') \subseteq f_{w_j}(K)$이므로 이 사상들은 강한 분리 조건을 만족한다.

$s_0$을 $r_{w_1}, \dots, r_{w_M}$의 지수라 하자. 축소비의 지수의 (2)의 (ii)에 의해 $r_{w_j} > r_{\min}\,\delta$이고 $t \ge 0$이므로
$$
\begin{aligned}
\sum_{j=1}^{M} r_{w_j}^t &\ge M (r_{\min}\,\delta)^t \\
&\ge 2^{kt'} \Bigl(\frac{r_{\min}\, 2^{-k}}{2D}\Bigr)^t \\
&= 2^{k(t' - t)} \Bigl(\frac{r_{\min}}{2D}\Bigr)^t \ge 1
\end{aligned}
$$
이다. 축소비의 지수의 (1)의 (ii)에 의해 $s_0 \ge t$이다. 열린집합 조건의 (6)과 모란–허친슨 정리의 (2)에 의해 $\dim_{\mathrm H} K' = s_0 \ge t$이다.

**1의 증명.** [[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (2)의 (ii)에 의해 $\dim_{\mathrm H} K \le \underline{\dim}_{\mathrm B} K \le \overline{\dim}_{\mathrm B} K$이다. $\dim_{\mathrm H} K < \overline{\dim}_{\mathrm B} K$라 하고 그 사이의 실수 $t$를 잡자. $t \ge 0$이므로 (2)에 의해 $\dim_{\mathrm H} K' \ge t$인 $K' \subseteq K$가 있고, [[hausdorff-dimension|하우스도르프 차원]]의 (3)의 (i)에 의해 $\dim_{\mathrm H} K \ge t$이다. 이것은 $t$를 잡은 것에 어긋난다. 따라서 세 수는 같다. $\min\{n, s\}$ 이하라는 것은 축소비의 지수의 (3)의 (ii)이다.

**3의 증명.** $f_u = f_v$이므로 닮음비도 같아 $r_u = r_v$이다. $v = uw$이고 $w$가 길이 $1$ 이상인 낱말이면 $r_v = r_u r_w < r_u$이므로 $v$는 $u$로 시작하지 않는다. 마찬가지로 $u$도 $v$로 시작하지 않는다. 그러므로 $u$와 $v$는 둘 다 글자가 있는 어떤 자리에서 글자가 다르고, 같은 자리에서 $uv$와 $vu$의 글자도 다르다. 곧 $uv \ne vu$이다. $f_{uv} = f_u \circ f_v = f_v \circ f_u = f_{vu}$이다. 가운데 등식은 $f_u = f_v$이기 때문이다.

$S = \{1, \dots, N\}$이라 하고 $T$를 $S^m$에서 $vu$를 뺀 집합이라 하자. $uv \in T$이므로 $T$는 공집합이 아니다. 끌개의 (5)와 $f_{vu} = f_{uv}$에 의해
$$
\begin{aligned}
K = \bigcup_{w \in S^m} f_w(K) = \bigcup_{w \in T} f_w(K)
\end{aligned}
$$
이므로, 끌개의 (1)에 의해 $K$는 $f_w$($w \in T$)들의 끌개이다. 한편 $\sum_{w \in S^m} r_w^s = \bigl(\sum_{i=1}^{N} r_i^s\bigr)^m = 1$이므로
$$
\sum_{w \in T} r_w^s = 1 - r_{vu}^s < 1
$$
이고, 축소비의 지수의 (1)의 (ii)에 의해 $s' < s$이다. 모란–허친슨 정리의 (1)에 의해 $\dim_{\mathrm H} K \le s'$이다.

**4의 증명.** $\dim_{\mathrm H} K < s$이면 하우스도르프 차원의 (1)에 의해 $\mathscr{H}^s(K) = 0$이다. 열린집합 조건이 성립하면 모란–허친슨 정리의 (2)에 의해 $\dim_{\mathrm H} K = s$이어야 하므로 성립하지 않는다. $s > n$이면 $\dim_{\mathrm H} K \le n < s$이고, 완전한 겹침이 있으면 (3)에 의해 $\dim_{\mathrm H} K \le s' < s$이다.
:::

## 예시와 반례

:::example[3진법에서 숫자 0, 1, 3 을 쓰기]
$\mathbb{R}$에서 $d \in \{0, 1, 3\}$마다 $g_d(x) = \frac{x + d}{3}$로 정합시다. 비 $\frac13$이 셋이므로 지수는 $1$입니다. 그런데
$$
\begin{aligned}
g_1(g_0(x)) &= \frac{x}{9} + \frac13, \\
g_0(g_3(x)) &= \frac{x}{9} + \frac13
\end{aligned}
$$
이므로 완전한 겹침이 있습니다. 길이 $2$인 낱말은 아홉 개이지만 서로 다른 사상은 여덟 개입니다. 하나를 빼고 지수를 구하면 $\dim_{\mathrm H} K \le \frac{\ln 8}{\ln 9} = 0.9463\cdots$입니다. 길이 $3$인 낱말 스물일곱 개가 주는 서로 다른 사상은 스물한 개이고, 겹치는 것을 모두 빼면 한계는 $\frac{\ln 21}{\ln 27} = 0.9237\cdots$로 더 내려갑니다. (1)에 의해 상자 차원도 이 수 이하입니다.
:::

:::example[구간이 되는 겹친 끌개]
$f_1(x) = \frac{x}{2}$, $f_2(x) = \frac{x}{2} + \frac14$, $f_3(x) = \frac{x + 1}{2}$의 끌개는 $[0, 1]$이고 지수는 $\frac{\ln 3}{\ln 2} > 1$입니다. (4)에 의해 $\frac{\ln 3}{\ln 2}$차원 측도는 $0$입니다. 이때도 두 차원은 $1$로 같습니다. (2)가 말하는 떨어진 집합은 여기서 손으로 찾을 수 있습니다. 큰 자연수 $k$에 대하여 $[0, 1]$을 $2^k$등분한 구간을 하나씩 건너뛰며 고르고, 고른 구간으로 $[0, 1]$을 옮기는 사상들로 끌개를 만듭니다. 고른 구간은 $2^{k-1}$개이므로 차원은 $\frac{k - 1}{k}$이고, $1$에 얼마든지 가깝습니다.
:::

:::example[모든 사상이 같을 때]
$N \ge 2$이고 $f_1 = \cdots = f_N$이면 $K$는 고정점 하나로 된 집합입니다. 두 차원은 $0$이고 지수 $s$는 양수입니다. $1$과 $2$라는 길이 $1$인 두 낱말이 이미 같은 사상을 줍니다. (2)는 $0 \le t < 0$인 $t$가 없으므로 아무 말도 하지 않습니다.
:::

:::counterexample[자기닮음이 아닌 콤팩트 집합]
(1)은 콤팩트 집합 일반의 성질이 아닙니다. $P = \{0\} \cup \{1/i : i \in \mathbb{N}\}$은 콤팩트이고 하우스도르프 차원이 $0$이지만 아래 상자 차원이 $\frac12$ 이상입니다([[hausdorff-and-box-dimension|하우스도르프 차원과 상자 차원의 비교]]의 (4)). 그래서 (1)에 의해 $P$는 어떤 닮음사상들의 자기닮음 집합도 아닙니다.
:::

## 확인 질문

:::check[사상이 하나뿐이면 완전한 겹침이 있을 수 있는가?]
$N = 1$일 때 서로 다른 두 낱말 $u$, $v$에서 $f_u = f_v$일 수 있을까요?

---

없습니다. 낱말은 길이만으로 정해지고, 길이가 $a$인 낱말의 닮음비는 $r_1^a$입니다. $0 < r_1 < 1$이므로 길이가 다르면 닮음비가 다릅니다.
:::

:::check[(2)의 $K'$이 $K$ 전체일 수 있는가?]
강한 분리 조건을 만족하는 $f_1, \dots, f_N$에서 (2)를 생각해 보세요.

---

그럴 수 있습니다. 이 경우 낱말을 한 글자 낱말 $1, \dots, N$으로 잡으면 $K' = K$이고 차원은 $s$입니다. 조각이 겹치는 경우에는 $K'$이 $K$보다 작을 수 있습니다. 끌개가 $[0, 1]$이면 강한 분리 조건을 만족하는 닮음사상들의 끌개는 완전 비연결이므로 $K'$은 결코 $[0, 1]$ 전체가 아닙니다.
:::
