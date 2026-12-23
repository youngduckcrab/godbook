---
title: 아래에서 어림되는 작용소와 닫힌 상
title_en: Operators Bounded Below and Closed Range
aliases: [아래로 유계인 작용소, 아래에서 어림되는 작용소, 닫힌 상, 역이 유계인 작용소, bounded below, operator with closed range]
kind: theorem
field: functional-analysis
msc: ["47A05", "46B20", "47A10"]
level: undergrad
summary: 벡터를 정해진 비율보다 더 줄이지 않는 선형사상은 단사이고 상에서 정의된 역이 유계이다. 정의역이 바나흐 공간이면 그 상이 닫혀 있고, 상이 조밀하기까지 하면 전단사이고 역도 유계 작용소이다. 이 성질은 작용소를 조금 바꾸어도 유지된다.
requires: [bounded-linear-operator, space-of-bounded-operators, normed-space, banach-space, cantor-complete-metric-space, linear-maps-over-a-field, matrices-and-linear-maps-over-a-field, span-and-independence-over-a-field, dense-subset, interior-and-closure, closed-set, inverse-function, injective-surjective-bijective, space-of-bounded-functions-is-banach, order-properties-of-reals]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "3.8 Sesquilinear forms on Hilbert spaces, Theorem 3.19 (Lax-Milgram) 의 증명 (i), (ii) (p.84); 3.9.3 The spectrum of a bounded, self-adjoint operator, Corollary 3.8 과 증명 (p.88–89)"
    checked: original
    note: "강압적인 형식이 정하는 작용소 A 가 단사이고 상이 닫혀 있다는 것을 c‖x‖ ≤ ‖Ax‖ 에서 얻는다. (1)의 단사와 (3)이 그 논법을 일반 노름공간의 진술로 떼어 낸 것이다. 출처는 상의 점으로 수렴하는 상의 수열에서 원상의 코시 수열을 얻는다. 이 항목의 (3)은 상이 바나흐 공간이라는 것에서 닫혀 있다는 것을 얻는다. Corollary 3.8 의 증명은 A − µI 가 가역이면 ‖(A − µI)h‖ 가 단위벡터에서 양의 상수 이상이라는 것을 역의 노름으로 얻는다. (2)의 앞 문장이 이것이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/Normed/Operator/Banach.lean:624–645 (closed_range_of_antilipschitz, bijective_iff_dense_range_and_antilipschitz)"
    checked: original
    note: "'antilipschitz' 는 두 점의 거리가 상의 거리의 상수배 이하라는 뜻이고, 선형사상에서는 이 항목의 '아래에서 어림된다'와 같은 말이다. 앞의 정리는 정의역이 완비이면 상이 닫혀 있다는 것, 뒤의 정리는 두 공간이 완비일 때 전단사인 것이 상이 조밀하고 아래에서 어림되는 것과 같다는 것이다. 뒤의 정리에서 전단사이면 역이 유계라는 쪽은 열린 사상 정리에 기댄다. 이 항목의 (4)는 역이 유계라는 것까지 한쪽 조건에 넣어 그 정리를 쓰지 않는다. 같은 파일의 408–412 줄에 단사인 경우 상이 닫혀 있는 것과 아래에서 어림되는 것이 같다는 정리가 있다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/LaxMilgram.lean:52–81 (bounded_below, antilipschitz, ker_eq_bot, isClosed_range)"
    checked: original
    note: "랙스–밀그램 정리의 증명에서 bounded_below 라는 이름으로 C‖v‖ ≤ ‖Bv‖ 를 얻고, 핵이 영공간이고 상이 닫혀 있다는 것을 차례로 보인다. 이 항목의 (1)과 (3)이 쓰이는 자리이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$, 노름공간, 단위벡터는 [[normed-space|노름공간]]의 것이고, 유계 작용소와 작용소 노름 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 그 공간 $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], 선형사상과 상 $\operatorname{Ran} T$는 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이다. 부분공간에는 노름의 제한을 준다. 아래에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $T : X \to Y$는 선형사상이다.

**아래에서 어림되는 작용소.** 양의 실수 $c$가 있어 모든 $x \in X$에서
$$
c\, \lVert x \rVert_X \le \lVert Tx \rVert_Y
$$
일 때 $T$가 (상수 $c$로) **아래에서 어림된다**(bounded below)고 한다. 이것은 실수의 집합이 아래로 유계라는 말과 다른 말이다.

다음이 성립한다.

1. (단사와 역) $T$가 상수 $c$로 아래에서 어림되면 $T$는 단사이다. $T$를 $X$에서 $\operatorname{Ran} T$로의 전단사로 볼 때 그 역함수 $S : \operatorname{Ran} T \to X$는 유계 작용소이고 $\lVert S \rVert_{\mathrm{op}} \le c^{-1}$이다. 여기서 $T$가 유계 작용소일 필요는 없다.
2. (거꾸로) $T$가 단사이고 역함수 $S : \operatorname{Ran} T \to X$가 유계 작용소이면 $T$는 아래에서 어림된다. 또 $T$가 상수 $c > 0$으로 아래에서 어림되는 것은 정확히 모든 단위벡터 $u \in X$에서 $c \le \lVert Tu \rVert_Y$일 때이다.
3. (닫힌 상) $X$가 바나흐 공간이고 $T$가 아래에서 어림되는 유계 작용소이면, $\operatorname{Ran} T$는 바나흐 공간이고 $Y$의 닫힌집합이다. $Y$는 바나흐 공간이 아니어도 된다.
4. (전단사의 판정) $X$가 바나흐 공간이고 $T \in \mathscr{L}(X, Y)$이면 다음 둘은 서로 같은 말이다.
   - (a) $T$는 전단사이고 역함수 $T^{-1} : Y \to X$는 유계 작용소이다.
   - (b) $T$는 아래에서 어림되고 $\operatorname{Ran} T$는 $Y$에서 조밀하다.

   이때 $Y$는 바나흐 공간이고, $T$가 상수 $c$로 아래에서 어림되면 $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$이다.
5. (조금 바꾸기) $T \in \mathscr{L}(X, Y)$가 상수 $c$로 아래에서 어림되고 $R \in \mathscr{L}(X, Y)$가 $\lVert T - R \rVert_{\mathrm{op}} < c$를 만족하면, $R$는 상수 $c - \lVert T - R \rVert_{\mathrm{op}}$로 아래에서 어림된다.
:::

:::english
The field $\mathbb{K}$, normed spaces and unit vectors are as in the entry on normed spaces, bounded operators and the operator norm $\lVert \cdot \rVert_{\mathrm{op}}$ are as in the entry on bounded operators and the operator norm, their space $\mathscr{L}(X, Y)$ is as in the entry on the space of bounded operators, Banach spaces are as in the entry on Banach spaces, linear maps and the range $\operatorname{Ran} T$ are as in the entry on linear maps over a field and their kernels, and density is as in the entry on dense subsets. Subspaces carry the restriction of the norm. Below, $X$ and $Y$ are normed spaces over $\mathbb{K}$ and $T : X \to Y$ is a linear map.

**Operators bounded below.** When there is a positive real number $c$ such that
$$
c\, \lVert x \rVert_X \le \lVert Tx \rVert_Y
$$
for all $x \in X$, we say that $T$ is **bounded below** (with constant $c$). This is not the same notion as a set of real numbers being bounded below.

The following hold.

1. (Injectivity and the inverse) If $T$ is bounded below with constant $c$, then $T$ is injective. Regarding $T$ as a bijection from $X$ to $\operatorname{Ran} T$, its inverse $S : \operatorname{Ran} T \to X$ is a bounded operator and $\lVert S \rVert_{\mathrm{op}} \le c^{-1}$. Here $T$ need not be a bounded operator.
2. (Conversely) If $T$ is injective and the inverse $S : \operatorname{Ran} T \to X$ is a bounded operator, then $T$ is bounded below. Moreover, $T$ is bounded below with constant $c > 0$ exactly when $c \le \lVert Tu \rVert_Y$ for all unit vectors $u \in X$.
3. (Closed range) If $X$ is a Banach space and $T$ is a bounded operator that is bounded below, then $\operatorname{Ran} T$ is a Banach space and a closed set of $Y$. $Y$ need not be a Banach space.
4. (A criterion for bijectivity) If $X$ is a Banach space and $T \in \mathscr{L}(X, Y)$, the following two are equivalent.
   - (a) $T$ is bijective and the inverse $T^{-1} : Y \to X$ is a bounded operator.
   - (b) $T$ is bounded below and $\operatorname{Ran} T$ is dense in $Y$.

   In this case $Y$ is a Banach space, and if $T$ is bounded below with constant $c$ then $\lVert T^{-1} \rVert_{\mathrm{op}} \le c^{-1}$.
5. (Small changes) If $T \in \mathscr{L}(X, Y)$ is bounded below with constant $c$ and $R \in \mathscr{L}(X, Y)$ satisfies $\lVert T - R \rVert_{\mathrm{op}} < c$, then $R$ is bounded below with constant $c - \lVert T - R \rVert_{\mathrm{op}}$.
:::

## 직관

유계 작용소는 벡터를 정해진 배수보다 더 늘이지 않는 사상입니다. 여기서는 반대쪽의 조건, 곧 정해진 비율보다 더 줄이지 않는다는 조건을 봅니다. $Tx$를 알 때 $x$의 크기를 짐작할 수 있다는 뜻이기도 합니다. $Tx$가 작으면 $x$도 작아야 합니다.

이런 어림은 방정식 $Tx = y$를 풀 때 쓰입니다. 유한차원에서는 정사각행렬이 단사이면 저절로 전사였습니다. 무한차원에서는 그렇지 않아서 전사를 따로 보여야 하는데, (4)는 그 일을 둘로 나눕니다. 어림 하나로 단사와 "상이 닫혀 있다"를 얻고, 나머지는 상이 조밀하다는 것만 보이면 됩니다. 조밀하다는 것은 $y$를 상의 원소로 얼마든지 가깝게 만들 수 있다는 것이어서 정확히 푸는 것보다 보이기 쉬운 경우가 많습니다.

(3)에서 $X$가 바나흐 공간이라는 가정이 하는 일은 분명합니다. 상은 $X$를 두 방향으로 크기를 어림할 수 있게 옮겨 놓은 것이므로 $X$처럼 빈틈이 없고, 빈틈이 없는 부분공간은 어디에 놓여도 닫혀 있습니다.

## 증명

:::proof
**(1).** $Tx = 0_Y$이면 $c\, \lVert x \rVert_X \le 0$이므로 $x = 0_X$이고, [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $T$는 단사이다. 같은 항목의 (4)에 의해 $S$는 선형이다. $y = Tx \in \operatorname{Ran} T$이면 $\lVert Sy \rVert_X = \lVert x \rVert_X \le c^{-1} \lVert y \rVert_Y$이므로 유계 작용소와 작용소 노름의 (2)의 (ii)에 의해 $\lVert S \rVert_{\mathrm{op}} \le c^{-1}$이다.

**(2).** $a = \lVert S \rVert_{\mathrm{op}} + 1$이라 하면 $a > 0$이고 모든 $x \in X$에서 $\lVert x \rVert_X = \lVert S(Tx) \rVert_X \le a\, \lVert Tx \rVert_Y$이다. 따라서 $T$는 상수 $a^{-1}$로 아래에서 어림된다. 둘째 문장에서 한쪽은 단위벡터를 넣은 것이다. 거꾸로 $x \ne 0_X$이면 $u = \lVert x \rVert_X^{-1} x$에 대하여 $\lVert Tx \rVert_Y = \lVert x \rVert_X \lVert Tu \rVert_Y \ge c\, \lVert x \rVert_X$이고, $x = 0_X$이면 양쪽이 $0$이다.

**(3).** $C = \lVert T \rVert_{\mathrm{op}} + 1$이라 하면 모든 $x$에서 $c\, \lVert x \rVert_X \le \lVert Tx \rVert_Y \le C\, \lVert x \rVert_X$이다. $T$는 $X$에서 $\operatorname{Ran} T$로의 전단사인 선형사상이므로 바나흐 공간의 (6)에 의해 $\operatorname{Ran} T$는 바나흐 공간이고, 바나흐 공간의 (3)의 (ii)에 의해 $Y$의 닫힌집합이다.

**(4).** (a)이면 (2)에 의해 $T$는 아래에서 어림되고, $\operatorname{Ran} T = Y$는 $Y$에서 조밀하다. (b)이면 (3)에 의해 $\operatorname{Ran} T$는 닫힌집합이므로 $\operatorname{Ran} T = \overline{\operatorname{Ran} T} = Y$이다. (1)에 의해 $T$는 전단사이고 역함수는 노름이 $c^{-1}$ 이하인 유계 작용소이다. 또 $Y = \operatorname{Ran} T$는 (3)에 의해 바나흐 공간이다.

**(5).** 모든 $x \in X$에서
$$
\begin{aligned}
&\lVert Rx \rVert_Y \\
&\quad \ge \lVert Tx \rVert_Y - \lVert (T - R)x \rVert_Y \\
&\quad \ge \bigl(c - \lVert T - R \rVert_{\mathrm{op}}\bigr) \lVert x \rVert_X
\end{aligned}
$$
이고 괄호 안은 양수이다.
:::

## 예시와 반례

:::example[함수를 곱하는 작용소]
$X = C([0, 1], \mathbb{K})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주고 $(Tf)(t) = (1 + t) f(t)$로 둡시다. $1 \le 1 + t \le 2$이므로 $\lVert f \rVert_\infty \le \lVert Tf \rVert_\infty \le 2 \lVert f \rVert_\infty$입니다. $T$는 상수 $1$로 아래에서 어림됩니다. $g \in X$이면 $f(t) = (1 + t)^{-1} g(t)$가 $Tf = g$를 만족하므로 $T$는 전단사이고, (4)에 의해 역의 노름은 $1$ 이하입니다. $g(0) = 1$인 상수함수 $g = 1$을 $T^{-1}$로 보내면 $0$에서 값이 $1$이므로 역의 노름은 정확히 $1$입니다.
:::

:::counterexample[단사이지만 상이 닫혀 있지 않은 작용소]
같은 $X$에서 $(Tf)(t) = t f(t)$로 둡시다. $\lVert Tf \rVert_\infty \le \lVert f \rVert_\infty$이므로 유계 작용소입니다. $Tf = 0$이면 $t > 0$에서 $f(t) = 0$이고, 연속이므로 $f(0) = 0$입니다. 따라서 $T$는 단사입니다.

$g(t) = \sqrt{t}$는 상에 들지 않습니다. $t f(t) = \sqrt{t}$이면 $t > 0$에서 $f(t) = 1/\sqrt{t}$인데, 이 값은 $t$가 $0$에 가까워지면 한없이 커지므로 $f$가 연속함수일 수 없습니다. 그런데 $f_n(t) = \sqrt{t}\, (t + 1/n)^{-1}$로 두면 $f_n \in X$이고
$$
g(t) - (Tf_n)(t) = \frac{\sqrt{t}}{nt + 1}
$$
입니다. $nt + 1 \ge 2\sqrt{nt}$이므로 이 값은 $0$ 이상 $1/(2\sqrt{n})$ 이하입니다. 곧 $g$는 상의 원소로 얼마든지 가깝게 만들어지고, 상은 닫힌집합이 아닙니다. (3)에 의해 $T$는 아래에서 어림되지 않습니다. 직접 보아도, $[0, 1/n]$ 밖에서 $0$인 단위벡터 $f$는 $\lVert Tf \rVert_\infty \le 1/n$입니다.
:::

:::counterexample[정의역이 바나흐 공간이 아닌 경우]
$P$를 $[0, 1]$에서 다항식으로 주어지는 함수 전체라 하고 $C([0, 1], \mathbb{K})$의 부분공간으로 봅시다. 포함함수 $P \to C([0, 1], \mathbb{K})$는 노름을 지키므로 상수 $1$로 아래에서 어림됩니다. 그 상 $P$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)의 (ii)에 의해 조밀합니다. 그러나 $\lvert t - 1/2 \rvert$은 $1/2$에서 미분가능하지 않아 $P$에 들지 않으므로 $P$는 전체가 아니고, 조밀하면서 전체가 아니므로 닫힌집합도 아닙니다. (3)과 (4)에서 $X$가 바나흐 공간이라는 가정을 그냥 뺄 수는 없습니다.
:::

## 확인 질문

:::check[$T \in \mathscr{L}(X, Y)$와 $R \in \mathscr{L}(Y, Z)$가 각각 상수 $c$, $c'$으로 아래에서 어림되면 $RT$도 아래에서 어림되는가?]
그렇습니다. $\lVert RTx \rVert_Z \ge c' \lVert Tx \rVert_Y \ge c'c\, \lVert x \rVert_X$이므로 상수 $c'c$로 아래에서 어림됩니다.
:::

:::check[$\{0_X\}$에서 나가는 선형사상 $o : \{0_X\} \to Y$는 아래에서 어림되는가?]
그렇습니다. 모든 양수 $c$에서 $c \cdot 0 \le 0$이 성립합니다. 상 $\{0_Y\}$는 (3)이 말하는 대로 닫힌집합이고, (4)의 (b)가 성립하는 것은 $Y = \{0_Y\}$일 때뿐입니다.
:::
