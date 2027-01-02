---
title: 정렬된 첨자 위의 곱의 콤팩트성
title_en: Compactness of a Product over a Well-Ordered Index Set
aliases: [정렬집합 위의 티호노프 정리, 구간의 곱의 콤팩트성, 점마다 수렴하는 위상의 콤팩트집합, 사전식 최소점, Tychonoff theorem for a well-ordered index set, product of compact intervals, lexicographically least point]
kind: theorem
field: functional-analysis
msc: ["54D30", "54B10", "03E25"]
level: grad
summary: 정렬집합에서 정의되고 점마다 정해진 유계 닫힌구간에서 값을 갖는 함수 전체의 집합은 점마다 수렴하는 위상에서 콤팩트이다. 그 공집합이 아닌 닫힌 부분집합에는 사전식 순서로 가장 작은 점이 하나씩 있어서 점을 고르는 함수를 얻는다. 복소 원판을 늘어놓은 곱에서도 같다.
requires: [locally-convex-topology, well-ordered-set, transfinite-recursion-theorem, chain-and-initial-segment, compact-space, closed-subset-of-compact, compact-subset-of-hausdorff-is-closed, continuous-image-of-compact, extreme-value-theorem-for-compact-spaces, closed-interval-is-compact, choice-function, hausdorff-space, closed-set, well-orderably-separable-space, normed-space, homeomorphism, basis-of-a-given-topology, continuity-criteria]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.4.2.1 Tychonoff's theorem, Theorem 3.9 와 증명 (pp.67–68)"
    checked: original
    note: "콤팩트 공간들의 임의의 곱이 콤팩트라는 정리이다. 출처의 증명은 유한 개의 열린집합으로 덮이지 않게 하는 부분함수들 가운데 극대인 것을 초른의 보조정리로 얻는다. 이 항목은 첨자를 정렬집합으로, 인자를 유계 닫힌구간으로 좁히고, 각 단계에서 가능한 값 가운데 가장 작은 것을 골라 초한 재귀로 그 함수를 만든다."
  - ref: karagila-zornian-functional-analysis
    loc: "4.2절 Theorem 53, Theorem 54 (pp.24–25)"
    checked: original
    note: "바나흐–알라오글루 정리를 이런 곱의 콤팩트성에서 얻고, 그 정리가 불 소 아이디얼 정리(BPI)와 동치라고 적는다."
  - ref: blackadar-farah-absoluteness-for-analysts
    loc: "2절, Proposition 2.0.1 의 증명 (2) (p.4)"
    checked: original
    note: "단위 구간의 가산 곱이 콤팩트라는 데에 선택이 필요 없다고 적고, 원판의 가산 곱이 콤팩트라는 것을 그것에서 얻는다((4))."
  - ref: ramesh-weak-topologies
    loc: "1절의 (11) (p.5)"
    checked: original
    note: "임의의 곱에 대한 티호노프 정리의 진술이 증명 없이 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
정렬집합 $(W, \preceq)$와 그 엄격한 부분 $\prec$, 최소 원소는 [[well-ordered-set|정렬집합]], $W_{\prec w} = \{v \in W : v \prec w\}$와 $W_{\preceq w}$는 [[chain-and-initial-segment|사슬과 시작 마디]]의 것이고, $\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $S$가 집합이면 $\mathbb{K}^S$는 $S$에서 $\mathbb{K}$로의 함수 전체의 벡터공간이다.

**점마다 수렴하는 위상.** $\mathbb{K}^S$에는 값 매기기 $\mathrm{ev}_s(x) = x(s)$($s \in S$) 전체가 [[locally-convex-topology|정하는 위상]]을 준다. 이것을 **점마다 수렴하는 위상**(topology of pointwise convergence)이라 한다. $\mathbb{K}^S$는 하우스도르프 공간이다.

$(W, \preceq)$가 정렬집합이라 하자. 다음이 성립한다.

1. (구간의 곱) $a, b \in \mathbb{R}^W$이고 모든 $w \in W$에서 $a(w) \le b(w)$이면
   $$
   \begin{aligned}
   &P = \{x \in \mathbb{R}^W : \\
   &\quad \text{모든 } w \in W \text{에서} \\
   &\quad a(w) \le x(w) \le b(w)\}
   \end{aligned}
   $$
   는 $\mathbb{R}^W$의 콤팩트 부분집합이고 닫힌집합이다.
2. (사전식 최소점) $E$가 (1)의 $P$에 포함되는 $\mathbb{R}^W$의 공집합이 아닌 닫힌집합이면, 다음을 만족하는 $x \in E$가 정확히 하나 있다: $y \in E$이고 $y \ne x$이면, $x(w) \ne y(w)$인 가장 작은 $w$에서 $x(w) < y(w)$이다. 이 $x$를 $E$의 **사전식 최소점**(lexicographically least point)이라 한다. 따라서 이런 $E$마다 $E$의 점을 하나씩 주는 함수가 $\preceq$로 정해진다.
3. (원판의 곱) $r \in \mathbb{R}^W$이고 모든 $w$에서 $r(w) \ge 0$이면
   $$
   \begin{aligned}
   &Q = \{x \in \mathbb{K}^W : \\
   &\quad \text{모든 } w \in W \text{에서} \\
   &\quad |x(w)| \le r(w)\}
   \end{aligned}
   $$
   는 $\mathbb{K}^W$의 콤팩트 부분집합이고 닫힌집합이다. $Q$에 포함되는 공집합이 아닌 닫힌집합마다 그 점을 하나씩 주는 함수가 $\preceq$로 정해진다.
4. (첨자가 자연수인 경우) $W = \mathbb{N}$이면 보통 순서로 (1)–(3)이 아무 가정 없이 성립한다.
:::

:::english
Well-ordered sets $(W, \preceq)$ with strict part $\prec$, least elements, the initial segments $W_{\prec w} = \{v \in W : v \prec w\}$ and $W_{\preceq w}$, and $\mathbb{K}$ are as in their entries. For a set $S$, $\mathbb{K}^S$ is the vector space of all functions from $S$ to $\mathbb{K}$.

**The topology of pointwise convergence.** $\mathbb{K}^S$ carries the topology defined by all evaluations $\mathrm{ev}_s(x) = x(s)$ ($s \in S$). It is called the **topology of pointwise convergence**. $\mathbb{K}^S$ is a Hausdorff space.

Let $(W, \preceq)$ be a well-ordered set. The following hold.

1. (Products of intervals) If $a, b \in \mathbb{R}^W$ and $a(w) \le b(w)$ for all $w \in W$, then
   $$
   \begin{aligned}
   &P = \{x \in \mathbb{R}^W : \\
   &\quad a(w) \le x(w) \le b(w) \\
   &\quad \text{for all } w \in W\}
   \end{aligned}
   $$
   is a compact subset of $\mathbb{R}^W$ and a closed set.
2. (Lexicographically least points) If $E$ is a nonempty closed subset of $\mathbb{R}^W$ contained in the set $P$ of (1), there is exactly one $x \in E$ with the following property: if $y \in E$ and $y \ne x$, then $x(w) < y(w)$ at the least $w$ with $x(w) \ne y(w)$. This $x$ is called the **lexicographically least point** of $E$. Hence $\preceq$ determines a function assigning to each such $E$ one of its points.
3. (Products of discs) If $r \in \mathbb{R}^W$ and $r(w) \ge 0$ for all $w$, then
   $$
   \begin{aligned}
   &Q = \{x \in \mathbb{K}^W : |x(w)| \le r(w) \\
   &\qquad \text{for all } w \in W\}
   \end{aligned}
   $$
   is a compact subset of $\mathbb{K}^W$ and a closed set. The order $\preceq$ determines a function assigning to each nonempty closed set contained in $Q$ one of its points.
4. (The natural numbers as index set) If $W = \mathbb{N}$ with its usual order, (1)–(3) hold without any assumption.
:::

## 직관

$P$의 점은 자리 $w$마다 구간 $[a(w), b(w)]$에서 값을 하나씩 정한 것입니다. 열린집합들이 $P$를 덮는데 유한 개로는 덮지 못한다고 해 봅시다. 그러면 어딘가에 "유한 개로 덮기 어려운 곳"이 몰려 있을 것입니다. 그곳을 자리마다 하나씩 좁혀 갑니다.

미로에서 막다른 길을 피하는 규칙을 떠올리면 됩니다. 갈림길마다 아직 막히지 않은 길 가운데 가장 왼쪽 길로 갑니다. 첫 자리에서 덮기 어려움이 남는 값 가운데 가장 작은 것을 고르고, 그 값을 지킨 채 다음 자리로 갑니다. 이렇게 모든 자리의 값이 정해지면 점이 하나 나오는데, 그 점도 어떤 열린집합 하나에 들어 있습니다. 그 열린집합은 자리를 유한 개만 보므로, 지나온 어느 단계에서 덮기 어려움이 이미 사라졌어야 합니다.

가장 왼쪽 길이라는 규칙이 정해져 있으므로 길을 고를 일이 없습니다. 자리들이 정렬되어 있어 다음 자리가 무엇인지 늘 정해진다는 것도 여기에 쓰입니다.

## 증명

:::idea
덮개에 대하여 "유한 개로 덮이지 않는" 성질이 유지되도록 값을 가장 작은 것으로 정해 초한 재귀로 점을 만든다. (2)는 콤팩트성이 나온 뒤 자리마다 최솟값을 정하는 재귀이다.
:::

:::hint
$w$보다 앞의 값이 정해졌다고 하자. 모든 $t \in [a(w), b(w)]$가 나쁘지 않다면, 구간의 콤팩트성에서 무엇이 나오는가?
:::

:::hint
기본 근방은 유한 개의 자리만 본다. 그 가운데 가장 큰 자리의 단계를 본다.
:::

:::proof
$\mathbb{K}^S$가 하우스도르프인 것은 $x \ne 0$이면 $x(s) \ne 0$인 $s$가 있어 반노름이 정하는 위상의 (3)의 조건이 성립하기 때문이다.

**(1).** 닫힌집합인 것은 $P$가 닫힌집합 $\{x : a(w) \le x(w) \le b(w)\}$들의 교집합($W = \emptyset$이면 $\mathbb{R}^W$ 전체)이기 때문이다. 콤팩트임을 보인다. $\mathcal{U}$가 $\mathbb{R}^W$의 열린집합들의 집합족이고 $P \subseteq \bigcup \mathcal{U}$라 하자. [[compact-space|열린 덮개와 콤팩트 공간]]의 (3)에 의해 $P$가 $\mathcal{U}$의 유한 부분족으로 덮임을 보이면 된다. 그렇지 않다고 하자.

*표기.* $x$가 $W$의 어떤 시작 마디에서 정의된 실숫값 함수이고 $F$가 그 정의역의 유한 부분집합이며 $\varepsilon > 0$일 때
$$
\begin{aligned}
&P(x; F, \varepsilon) = \{y \in P : \\
&\quad \text{모든 } v \in F \text{에서} \\
&\quad |y(v) - x(v)| < \varepsilon\}
\end{aligned}
$$
이라 하자. $F$가 커지거나 $\varepsilon$이 작아지면 이 집합은 작아진다. 유한 부분족으로 덮이는 집합의 부분집합은 유한 부분족으로 덮이고, 그런 집합 유한 개의 합집합도 그렇다(열린 덮개와 콤팩트 공간의 (2)).

*재귀.* $h$가 $W_{\prec w}$에서 정의된 실숫값 함수이고 $t \in [a(w), b(w)]$일 때, 모든 유한집합 $F \subseteq W_{\prec w}$와 $\varepsilon > 0$에 대하여
$$
\{y \in P(h; F, \varepsilon) : |y(w) - t| < \varepsilon\}
$$
이 $\mathcal{U}$의 유한 부분족으로 덮이지 않으면 $t$를 $h$에 대하여 **나쁜 값**이라 하자. 나쁜 값 전체에 최소 원소가 있으면 그것을 $G(h)$로, 없으면 $G(h) = a(w)$로 둔다. 정의역이 $W$인 $h$에서는 $G(h) = 0$으로 둔다. [[transfinite-recursion-theorem|초한 재귀 정리]]에 의해 모든 $w$에서 $x(w) = G(x|_{W_{\prec w}})$인 $x \in \mathbb{R}^W$가 있다.

*주장.* 모든 $w \in W$에서 $x(w) \in [a(w), b(w)]$이고, 모든 유한집합 $F \subseteq W_{\preceq w}$와 $\varepsilon > 0$에서 $P(x; F, \varepsilon)$은 유한 부분족으로 덮이지 않는다.

주장이 성립하지 않는 $w$가 있다고 하고 그런 가장 작은 $w$를 잡자. 먼저 모든 유한집합 $F \subseteq W_{\prec w}$와 $\varepsilon > 0$에서 $P(x; F, \varepsilon)$은 덮이지 않는다. $F = \emptyset$이면 $P$ 자신이고, $F \ne \emptyset$이면 $v = \max F$에 대한 주장이다. $h = x|_{W_{\prec w}}$라 하고 나쁜 값 전체를 $B$라 하자.

$B \ne \emptyset$이다. $B = \emptyset$이라 하자. 열린구간 $J = (t - \varepsilon, t + \varepsilon)$ 가운데, 어떤 유한집합 $F \subseteq W_{\prec w}$에 대하여 $\{y \in P(x; F, \varepsilon) : y(w) \in J\}$가 유한 부분족으로 덮이는 것 전체를 $\mathcal{J}$라 하자. 가정에 의해 $\mathcal{J}$의 합집합은 $[a(w), b(w)]$를 포함한다. [[closed-interval-is-compact|유계 닫힌구간은 콤팩트]]이므로 $J_1, \dots, J_m \in \mathcal{J}$가 $[a(w), b(w)]$를 덮는다. 구간이 공집합이 아니므로 $m \ge 1$이다. 유한 개의 $J_i$마다 위의 $F_i$를 하나씩 잡고([[choice-function|선택함수]]의 (5)) $J_i$의 길이의 반을 $\varepsilon_i$라 하자. $F = F_1 \cup \dots \cup F_m$, $\varepsilon = \min_i \varepsilon_i$로 두면 $y \in P(x; F, \varepsilon)$의 값 $y(w)$는 어떤 $J_i$에 들고 $y \in P(x; F_i, \varepsilon_i)$이다. 따라서 $P(x; F, \varepsilon)$이 유한 부분족으로 덮여 모순이다.

$B$는 닫힌집합이다. $t \in [a(w), b(w)]$가 나쁜 값이 아니면 $\{y \in P(x; F, \varepsilon) : |y(w) - t| < \varepsilon\}$이 덮이는 $F$와 $\varepsilon$이 있다. $|t' - t| < \varepsilon/2$이면 $\{y \in P(x; F, \varepsilon/2) : |y(w) - t'| < \varepsilon/2\}$는 이 집합의 부분집합이므로 $t'$도 나쁜 값이 아니다.

따라서 $B$는 공집합이 아닌 유계 닫힌집합이므로 최소 원소를 갖고 $x(w) = \min B$이다. $F \subseteq W_{\preceq w}$가 유한집합이고 $\varepsilon > 0$이면 $x(w)$가 나쁜 값이므로
$$
\begin{aligned}
&\{y \in P(x; F - \{w\}, \varepsilon) : \\
&\quad |y(w) - x(w)| < \varepsilon\}
\end{aligned}
$$
은 덮이지 않는다. 이것은 $P(x; F, \varepsilon)$의 부분집합이므로 $P(x; F, \varepsilon)$도 덮이지 않는다. 그러면 $w$에서 주장이 성립하여 모순이다.

*마무리.* 주장에 의해 $x \in P$이므로 $x \in U$인 $U \in \mathcal{U}$가 있다. $U$는 열린집합이므로 유한집합 $F \subseteq W$와 $\varepsilon > 0$이 있어 $P(x; F, \varepsilon) \subseteq U$이다. 곧 $P(x; F, \varepsilon)$은 원소가 하나인 부분족으로 덮인다. $F = \emptyset$이면 $P$가 덮이지 않는다는 가정에, $F \ne \emptyset$이면 $\max F$에 대한 주장에 어긋난다.

**(2).** [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 $E$는 콤팩트이다. $h$가 $W$의 시작 마디 $S$에서 정의된 실숫값 함수일 때 $E_h = \{y \in E : y|_S = h\}$라 하자. $E_h$는 닫힌집합들의 교집합이므로 닫혀 있고 콤팩트이다. $S = W_{\prec w}$이고 $E_h \ne \emptyset$이면 연속인 $\mathrm{ev}_w$는 $E_h$에서 최솟값을 갖고([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]의 (2)), 그것을 $G(h)$라 한다. 그 밖의 $h$에서는 $G(h) = 0$으로 둔다. 초한 재귀로 모든 $w$에서 $x(w) = G(x|_{W_{\prec w}})$인 $x$를 정한다.

모든 $w$에서 $E'_w = \{y \in E : y|_{W_{\preceq w}} = x|_{W_{\preceq w}}\}$가 공집합이 아님을 보인다. 그렇지 않은 가장 작은 $w$를 잡자. $E'_v$($v \prec w$)들은 공집합이 아닌 콤팩트 집합이고 $v$가 커지면 작아진다. 이들과 $E$의 교집합은 $h = x|_{W_{\prec w}}$의 $E_h$이다. $E_h = \emptyset$이라 하자. 그러면 열린집합 $\mathbb{R}^W - E'_v$($v \prec w$)들이 $E$를 덮으므로 그 가운데 유한 개가 $E$를 덮는다. 그 유한 개가 하나도 없으면 $E = \emptyset$이고, 있으면 그 가운데 가장 큰 $v$에서 $E'_v = \emptyset$이므로 모순이다. 따라서 $E_h \ne \emptyset$이고 $x(w)$는 $E_h$에서 $\mathrm{ev}_w$의 최솟값이므로 $E'_w \ne \emptyset$이다. 모순이다. 같은 논법으로 모든 $w$에 대한 $E'_w$와 $E$의 교집합도 공집합이 아니고, 그 원소는 $x$뿐이므로 $x \in E$이다.

$y \in E$, $y \ne x$이고 $w$가 $x(w) \ne y(w)$인 가장 작은 원소이면 $y \in E_h$($h = x|_{W_{\prec w}}$)이므로 $x(w) \le y(w)$이고 값이 다르므로 $x(w) < y(w)$이다. 두 점 $x$, $x'$이 이 성질을 갖고 서로 다르면 처음 다른 자리에서 $x(w) < x'(w)$이고 $x'(w) < x(w)$가 되어 모순이다.

**(3).** $\mathbb{K} = \mathbb{R}$이면 $a = -r$, $b = r$로 둔 (1)과 (2)이다. $\mathbb{K} = \mathbb{C}$라 하자. [[well-orderably-separable-space|정렬 가분 공간]]의 (4)에 의해 $W' = W \times \{1, 2\}$를 정렬할 수 있다. 순서는 첫 좌표를, 같으면 둘째 좌표를 비교하는 것으로 정한다. 공집합이 아닌 부분집합에서는 첫 좌표가 가장 작은 원소들 가운데 둘째 좌표가 가장 작은 것이 최소 원소이므로 이것은 정렬 순서이다. $\theta(x)(w, 1) = \operatorname{Re} x(w)$, $\theta(x)(w, 2) = \operatorname{Im} x(w)$로 정한 $\theta : \mathbb{C}^W \to \mathbb{R}^{W'}$은 전단사이고, 반노름이 정하는 위상의 (5)의 (iv)와 (iii)에 의해 위상동형사상이다. $\theta(Q)$는 모든 $w$에서 $y(w, 1)^2 + y(w, 2)^2 \le r(w)^2$인 $y$ 전체이므로 닫힌집합이고, 모든 $w$와 $i$에서 $|y(w, i)| \le r(w)$인 $y$ 전체의 콤팩트 집합에 포함된다. 따라서 $\theta(Q)$는 콤팩트이고 (2)의 함수가 있으며, $\theta^{-1}$로 옮기면 된다.

**(4).** $(\mathbb{N}, \le)$는 정렬집합이다.
:::

## 예시와 반례

:::example[0 과 1 의 수열]
$W = \mathbb{N}$이라 하고 모든 $n$에서 $a(n) = 0$, $b(n) = 1$이라 합시다. $n$번째 항만 $1$이고 나머지가 $0$인 수열을 $e_n$이라 하면, $\{e_n : n \in \mathbb{N}\}$의 폐포는 여기에 모든 항이 $0$인 수열을 더한 것이고 그 수열이 사전식 최소점입니다. $e_{n+1}$은 $e_n$보다 사전식으로 작으므로, 폐포를 취하기 전의 집합에는 사전식 최소점이 없습니다.
:::

:::example[복소수의 원판 하나]
$W$가 한 점 집합이면 $Q$는 원판 $\{z \in \mathbb{C} : |z| \le r\}$이고, (3)의 증명이 주는 점은 닫힌 부분집합의 원소 가운데 실수부가 가장 작은 것이며 그런 것이 여럿이면 허수부가 가장 작은 것입니다. 단위원에서는 $-1$입니다.
:::

:::counterexample[유계가 아닌 구간]
구간을 $[0, \infty)$로 바꾸면 한 자리만 있어도 콤팩트가 아닙니다. 자리마다 유계이기만 하면 되고, 길이가 자리에 따라 얼마든지 커져도 됩니다. $W = \mathbb{N}$에서 $b(n) = n$이어도 (1)이 성립합니다.
:::

:::counterexample[고른 거리에서의 콤팩트성]
$W = \mathbb{N}$이라 하고 모든 $n$에서 $a(n) = 0$, $b(n) = 1$이라 합시다. $P$에 거리 $\sup_n |x(n) - y(n)|$을 주면 콤팩트가 아닙니다. 한 점의 함수 $e_1, e_2, \dots$의 서로의 거리가 모두 $1$이기 때문입니다. 점마다 수렴하는 위상에서는 이 수열이 $0$으로 수렴합니다.
:::

## 확인 질문

:::check[$W = \emptyset$이면 $P$는 무엇인가?]
공집합에서 정의된 함수는 하나뿐이므로 $\mathbb{R}^{\emptyset}$은 한 점이고 $P$도 그 점 하나입니다. 콤팩트이고, 그 점이 사전식 최소점입니다.
:::

:::check[증명에서 나쁜 값 전체가 닫힌집합이라는 것은 어디에 쓰이는가?]
가장 작은 나쁜 값이 있다는 데 쓰입니다. 공집합이 아니고 아래로 유계인 실수의 집합이라도 닫혀 있지 않으면 최소 원소가 없을 수 있습니다. 최소 원소가 있어야 값을 하나로 정할 수 있습니다.
:::
