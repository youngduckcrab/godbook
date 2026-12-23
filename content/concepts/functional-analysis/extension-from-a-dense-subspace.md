---
title: 조밀한 부분집합에서의 연장
title_en: Extension from a Dense Subset
aliases: [조밀한 부분공간에서의 연장, 유계 작용소의 연장, 고르게 연속인 사상의 연장, 연속인 연장, extension by continuity, bounded linear transformation theorem]
kind: theorem
field: functional-analysis
msc: ["46B20", "47A20", "54E35", "03E25"]
level: undergrad
summary: 조밀한 부분집합에서 정해진 고르게 연속인 사상은, 도착하는 공간이 칸토어 완비이면 전체로 단 한 가지 방법으로 연장된다. 유계 작용소는 노름이 같은 유계 작용소로 연장되고, 거리나 내적을 보존하는 성질도 유지된다. 점마다 값의 범위를 한 점으로 좁히므로 근사하는 점을 고르지 않는다.
requires: [normed-space, banach-space, cantor-complete-metric-space, bounded-linear-operator, space-of-bounded-operators, metric-space, dense-subset, interior-and-closure, closed-set, diameter, open-ball, continuous-map, continuity-in-metric-spaces, uniformly-continuous-map, lipschitz-map, metric-completion, extension-to-the-completion, image-and-preimage, archimedean-property, vector-space-over-a-field, span-and-independence-over-a-field, linear-maps-over-a-field, orthogonal-map, unitary-map, space-of-bounded-functions-is-banach, riemann-integral, order-properties-of-reals]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "1.0.3 Corollary (p.5), 2.0.7 Proposition 과 그 뒤 문단 (p.6)"
    checked: original
    note: "1.0.3 은 거리공간의 완비화의 존재와, 거리를 보존하는 사상이 완비화로 하나뿐인 방법으로 연장된다는 것, 완비화의 유일성이다. (3)의 (ii)와 (7)이 이에 해당한다. 2.0.7 은 힐베르트 공간의 조밀한 부분공간에서 정한 등거리 선형사상이 하나뿐인 등거리 선형사상으로 연장되고, 상이 조밀하면 연장이 전사라는 것이며, 뒤 문단은 유계인 선형사상도 고르게 연속이므로 연장된다고 적는다. (4)와 (6)이다. 출처의 완비가 이 사이트의 칸토어 완비에 해당한다. 출처는 2.0.7 의 증명을 따로 적지 않고 1.0.3 의 결과라고 한다."
  - ref: arcozzi-functional-analysis
    loc: "3.3 The dual of a Banach space, Exercise 3.5 (p.60)"
    checked: original
    note: "조밀한 부분공간에서 정한 연속사상이 완비인 공간으로의 연속사상으로 하나뿐인 방법으로 연장되고, 선형이면 연장도 선형이며 작용소 노름이 같다는 연습문제이다. 뒤의 선형인 경우가 (4)이다. 앞의 거리공간의 문장에는 고르게 연속이라는 가정이 없다. '고르게 연속이 아니면 연장되지 않을 수 있다'의 1/t 는 연속이고 [0, 1] 의 조밀한 부분집합에서 정해졌지만 연장되지 않으므로, (2)는 고르게 연속인 사상에 대하여 진술한다."
  - ref: arcozzi-functional-analysis
    loc: "3.2 The Hahn-Banach Theorem and some of its consequences, Exercise 3.1 (p.57), Exercise 3.2 (i) (p.59)"
    checked: original
    note: "힐베르트 공간의 닫힌 부분공간에서 정한 유계인 범함수를 노름을 지키며 전체로 연장하는 연습문제이다. (5)는 아무 부분공간에서 그 폐포까지만 연장하는 단계이다. Exercise 3.2 (i)은 실벡터공간의 부분공간에서 정한 유계인 범함수를 같은 상수로 그 폐포까지 하나뿐인 방법으로 연장하는 문제이고, (5)에서 도착하는 공간이 실수인 경우이다."
  - ref: lebl-basic-analysis
    loc: "3.4 Uniform continuity, Lemma 3.4.5 (p.139), Proposition 3.4.6 (p.140)"
    checked: original
    note: "열린구간에서 정한 함수가 고르게 연속인 것과 닫힌구간의 연속함수로 연장되는 것이 같다는 명제이다. 한쪽이 (2)에서 X 가 닫힌구간이고 D 가 열린구간인 경우이다. 출처는 끝점으로 가는 수열을 잡아 극한으로 값을 정한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
거리공간 사이의 연속은 [[continuous-map|위상공간 사이의 연속함수]], 고르게 연속인 사상은 [[uniformly-continuous-map|거리공간 사이의 고르게 연속인 사상]], $L$-립시츠는 [[lipschitz-map|거리공간 사이의 립시츠 사상]], 거리를 보존한다는 것은 [[metric-completion|거리공간의 완비화]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이고, 칸토어 완비는 [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 것이다. $\mathbb{K}$와 노름공간은 [[normed-space|노름공간]], 바나흐 공간은 [[banach-space|바나흐 공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. 부분집합에는 부분공간 거리를, 부분공간에는 노름의 제한을 준다.

(1)–(3)에서 $X$, $Z$는 거리공간, $D$는 $X$의 조밀한 부분집합, $f : D \to Z$는 사상이다. $F : X \to Z$가 $f$의 **연장**이라는 것은 모든 $a \in D$에서 $F(a) = f(a)$라는 뜻이다.

1. (유일성) $f$의 연속인 연장 $X \to Z$는 많아야 하나이다.
2. (존재) $Z$가 칸토어 완비이고 $f$가 고르게 연속이면, $f$의 연속인 연장 $F : X \to Z$가 정확히 하나 있고 $F$는 고르게 연속이다. $x \in X$이면 $F(x)$는 모든 자연수 $n$에서 $\overline{f(D \cap B(x, 1/n))}$에 드는 하나뿐인 점이다.
3. (유지되는 성질) (2)의 가정에서 다음이 성립한다.
   - (i) $f$가 $L$-립시츠이면 $F$도 $L$-립시츠이다.
   - (ii) $f$가 거리를 보존하면 $F$도 거리를 보존한다.
   - (iii) $X$가 칸토어 완비이고 $f$가 거리를 보존하며 $f(D)$가 $Z$에서 조밀하면, $F$는 거리를 보존하는 전단사이다.

(4)–(6)에서 $X$, $Y$는 $\mathbb{K}$ 위의 노름공간이고 $Y$는 바나흐 공간이며 $W$는 $X$의 부분공간이고 $T \in \mathscr{L}(W, Y)$이다.

4. (유계 작용소의 연장) $W$가 $X$에서 조밀하면 $T$의 연속인 연장 $\overline{T} : X \to Y$가 정확히 하나 있다. $\overline{T} \in \mathscr{L}(X, Y)$이고 $\lVert \overline{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이다. 모든 $w \in W$에서 $\lVert Tw \rVert_Y = \lVert w \rVert_X$이면 모든 $x \in X$에서 $\lVert \overline{T} x \rVert_Y = \lVert x \rVert_X$이다. 여기에 더해 $X$가 바나흐 공간이고 $T(W)$가 $Y$에서 조밀하면 $\overline{T}$는 전단사이다.
5. (폐포까지의 연장) $W$가 조밀하지 않아도, $W$의 폐포 $\overline{W}$에서 정의되고 $T$를 연장하는 $\mathscr{L}(\overline{W}, Y)$의 원소가 정확히 하나 있고 그 작용소 노름은 $\lVert T \rVert_{\mathrm{op}}$이다.
6. (내적) $X$, $Y$가 $\mathbb{K}$ 위의 내적공간이고 $W$가 $X$에서 조밀하며, 모든 $v, w \in W$에서 $\langle Tv, Tw \rangle = \langle v, w \rangle$이라 하자. 그러면 모든 $x, y \in X$에서 $\langle \overline{T}x, \overline{T}y \rangle = \langle x, y \rangle$이다.
7. (완비화와의 관계) $X$, $Y$, $Z$가 거리공간이고 $e : X \to Y$가 거리를 보존하며 $e(X)$가 $Y$에서 조밀하다고 하자.
   - (i) $Z$가 칸토어 완비이고 $f : X \to Z$가 고르게 연속이면, $F \circ e = f$인 연속 사상 $F : Y \to Z$가 정확히 하나 있다.
   - (ii) $Y$와 $Z$가 칸토어 완비이고 $e' : X \to Z$도 거리를 보존하며 $e'(X)$가 $Z$에서 조밀하면, $F \circ e = e'$인 연속 사상 $F : Y \to Z$가 정확히 하나 있고 $F$는 거리를 보존하는 전단사이다.
:::

:::english
Continuity between metric spaces is as in the entry on continuous maps between topological spaces, uniformly continuous maps are as in the entry on uniformly continuous maps between metric spaces, $L$-Lipschitz is as in the entry on Lipschitz maps between metric spaces, preserving distances is as in the entry on the completion of a metric space, density is as in the entry on dense subsets, and Cantor completeness is as in the entry on Cantor complete metric spaces. The field $\mathbb{K}$ and normed spaces are as in the entry on normed spaces, Banach spaces are as in the entry on Banach spaces, and $\mathscr{L}(X, Y)$ is as in the entry on the space of bounded operators. Subsets carry the subspace metric, and subspaces carry the restriction of the norm.

In (1)–(3), $X$ and $Z$ are metric spaces, $D$ is a dense subset of $X$, and $f : D \to Z$ is a map. To say that $F : X \to Z$ is an **extension** of $f$ means that $F(a) = f(a)$ for all $a \in D$.

1. (Uniqueness) There is at most one continuous extension $X \to Z$ of $f$.
2. (Existence) If $Z$ is Cantor complete and $f$ is uniformly continuous, then there is exactly one continuous extension $F : X \to Z$ of $f$, and $F$ is uniformly continuous. If $x \in X$, then $F(x)$ is the only point lying in $\overline{f(D \cap B(x, 1/n))}$ for all natural numbers $n$.
3. (Properties that persist) Under the assumptions of (2), the following hold.
   - (i) If $f$ is $L$-Lipschitz, then so is $F$.
   - (ii) If $f$ preserves distances, then so does $F$.
   - (iii) If $X$ is Cantor complete, $f$ preserves distances and $f(D)$ is dense in $Z$, then $F$ is a distance-preserving bijection.

In (4)–(6), $X$ and $Y$ are normed spaces over $\mathbb{K}$, $Y$ is a Banach space, $W$ is a subspace of $X$, and $T \in \mathscr{L}(W, Y)$.

4. (Extending bounded operators) If $W$ is dense in $X$, then there is exactly one continuous extension $\overline{T} : X \to Y$ of $T$. It satisfies $\overline{T} \in \mathscr{L}(X, Y)$ and $\lVert \overline{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$. If $\lVert Tw \rVert_Y = \lVert w \rVert_X$ for all $w \in W$, then $\lVert \overline{T} x \rVert_Y = \lVert x \rVert_X$ for all $x \in X$. If in addition $X$ is a Banach space and $T(W)$ is dense in $Y$, then $\overline{T}$ is bijective.
5. (Extending to the closure) Even if $W$ is not dense, there is exactly one element of $\mathscr{L}(\overline{W}, Y)$ defined on the closure $\overline{W}$ of $W$ and extending $T$, and its operator norm is $\lVert T \rVert_{\mathrm{op}}$.
6. (Inner products) Let $X$ and $Y$ be inner product spaces over $\mathbb{K}$, let $W$ be dense in $X$, and let $\langle Tv, Tw \rangle = \langle v, w \rangle$ for all $v, w \in W$. Then $\langle \overline{T}x, \overline{T}y \rangle = \langle x, y \rangle$ for all $x, y \in X$.
7. (Relation to completions) Let $X$, $Y$, $Z$ be metric spaces, let $e : X \to Y$ preserve distances, and let $e(X)$ be dense in $Y$.
   - (i) If $Z$ is Cantor complete and $f : X \to Z$ is uniformly continuous, then there is exactly one continuous map $F : Y \to Z$ with $F \circ e = f$.
   - (ii) If $Y$ and $Z$ are Cantor complete, $e' : X \to Z$ also preserves distances and $e'(X)$ is dense in $Z$, then there is exactly one continuous map $F : Y \to Z$ with $F \circ e = e'$, and $F$ is a distance-preserving bijection.
:::

## 직관

연속함수는 조밀한 곳에서의 값으로 정해집니다. 그렇다면 조밀한 곳에서만 값을 정해 놓고 나머지는 저절로 정해지게 할 수 있을까요? 다항함수에서만 공식을 정하고 모든 연속함수로 넓히는 일이 그런 예입니다.

$x$에서의 값을 정하려면 $x$에 가까운 $D$의 점들에서 $f$의 값이 어디로 모이는지 보면 됩니다. $f$가 고르게 연속이면 $x$에 가까운 점들의 값은 서로 가깝습니다. 보통은 $x$로 가는 $D$의 점의 수열을 하나 골라 그 값의 극한을 잡습니다. 그런데 $x$마다 수열을 고르는 것은 한꺼번에 너무 많은 선택입니다. 여기서는 $x$에서 $1/n$ 안에 있는 $D$의 점 전부를 보냅니다. 그 상은 $n$이 커질수록 줄어드는 집합이고 지름이 $0$으로 가므로, 칸토어 완비가 바로 한 점을 줍니다. 고른 것이 없으니 값은 $x$만으로 정해집니다.

이미 [[extension-to-the-completion|완비화로의 연장과 유일성]]에서 비슷한 결과를 보았습니다. 거기서는 도착하는 공간에 완비만 가정하는 대신 $X$의 점에 번호가 붙어 있어야 했습니다. 여기서는 도착하는 공간에 칸토어 완비를 가정하고 번호를 요구하지 않습니다(7).

## 증명

:::hint
(2)에서 $x$마다 $A_n = f(D \cap B(x, 1/n))$이라 두고, [[cantor-complete-metric-space|칸토어 완비인 거리공간]]의 (1)을 쓸 수 있는지 확인한다.
:::

:::proof
**(1).** $F, G : X \to Z$가 $f$의 연속인 연장이고 $x \in X$라 하자. $\varepsilon > 0$이면 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해, $d_X(a, x) < \delta$이면 $d_Z(F(a), F(x)) < \varepsilon$이고 $d_Z(G(a), G(x)) < \varepsilon$인 $\delta > 0$이 있다. $D$가 조밀하므로 이런 $a \in D$가 있고, $F(a) = G(a)$이므로 $d_Z(F(x), G(x)) < 2\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $F(x) = G(x)$이다.

**(2).** $x \in X$와 자연수 $n$에 대하여 $A_n(x) = f(D \cap B(x, 1/n))$이라 하자. $D$가 조밀하므로 $A_n(x) \ne \emptyset$이고, $A_{n+1}(x) \subseteq A_n(x)$이다. $\varepsilon > 0$이라 하고, $D$의 점 $a$, $a'$이 $d_X(a, a') < \delta$이면 $d_Z(f(a), f(a')) \le \varepsilon$인 $\delta > 0$을 잡자. $2/n < \delta$이면 $D \cap B(x, 1/n)$의 두 점의 거리는 $\delta$보다 작으므로, $A_n(x)$는 유계이고
$$
\operatorname{diam} A_n(x) \le \varepsilon \qquad (\ast)
$$
이다. 양수 $\varepsilon$은 임의로 잡을 수 있으므로 칸토어 완비인 거리공간의 (1)에 의해 모든 $n$에서 $\overline{A_n(x)}$에 드는 점이 정확히 하나 있다. 이것을 $F(x)$로 정하면 함수 $F : X \to Z$가 정해진다. 같은 (1)의 (ii)에 의해, $A_n(x)$가 유계이면 $A_n(x)$의 모든 점과 $F(x)$의 거리는 $\operatorname{diam} A_n(x)$ 이하이다. $x \in D$이면 $f(x)$는 모든 $A_n(x)$에 들므로 $F(x) = f(x)$이다.

$F$가 고르게 연속임을 보이자. $\varepsilon > 0$에 대하여 $D$에서 $d_X(a, a') < \delta$이면 $d_Z(f(a), f(a')) \le \varepsilon/4$인 $\delta > 0$을 잡고, $x, x' \in X$가 $d_X(x, x') < \delta/2$라 하자. $2/n < \delta/2$인 자연수 $n$을 잡고 $a \in D \cap B(x, 1/n)$, $a' \in D \cap B(x', 1/n)$이라 하자. $d_X(a, a') < \delta/2 + 2/n < \delta$이고 $2/n < \delta$이므로 $(\ast)$에 의해
$$
\begin{aligned}
&d_Z(F(x), F(x')) \\
&\quad \le d_Z(F(x), f(a)) \\
&\qquad + d_Z(f(a), f(a')) \\
&\qquad + d_Z(f(a'), F(x')) \\
&\quad \le 3\varepsilon/4 < \varepsilon
\end{aligned}
$$
이다. 따라서 $F$는 고르게 연속이고, 특히 연속이다. 유일성은 (1)이다.

**(3).** $x, x' \in X$이고 $\varepsilon > 0$이라 하자. $F$가 연속이고 $D$가 조밀하므로, $x$에 가까운 $a \in D$와 $x'$에 가까운 $a' \in D$를 $d_X(x, a)$, $d_X(x', a')$, $d_Z(F(x), f(a))$, $d_Z(F(x'), f(a'))$이 모두 $\varepsilon$보다 작게 잡을 수 있다.

(i) $d_Z(F(x), F(x')) \le d_Z(f(a), f(a')) + 2\varepsilon \le L\, d_X(a, a') + 2\varepsilon \le L\, d_X(x, x') + 2(L + 1)\varepsilon$이다. $\varepsilon$은 임의의 양수이므로 $F$는 $L$-립시츠이다.

(ii) $d_Z(F(x), F(x'))$과 $d_Z(f(a), f(a'))$의 차, $d_X(x, x')$과 $d_X(a, a')$의 차는 [[metric-space|거리공간]]의 (4)에 의해 각각 $2\varepsilon$보다 작고 $d_Z(f(a), f(a')) = d_X(a, a')$이다. 따라서 $d_Z(F(x), F(x'))$과 $d_X(x, x')$의 차는 $4\varepsilon$보다 작다.

(iii) (ii)에 의해 $F$는 거리를 보존하고 단사이다. $F$는 $X$에서 $F(X)$로의 전단사이고 양쪽 방향으로 $1$-립시츠이므로, 칸토어 완비인 거리공간의 (8)에 의해 $F(X)$는 칸토어 완비이고 (5)의 (ii)에 의해 $Z$의 닫힌집합이다. $f(D) \subseteq F(X)$이고 $f(D)$가 조밀하므로 $F(X) = Z$이다.

**(4).** $L = \lVert T \rVert_{\mathrm{op}}$라 하자. [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 (2)의 (iii)에 의해 $T$는 $L$-립시츠이고 고르게 연속이다. $Y$는 칸토어 완비이므로 (1), (2), (3)의 (i)에 의해 연속인 연장 $\overline{T}$가 정확히 하나 있고 $L$-립시츠이다.

$\overline{T}$가 선형임을 보이자. $x, y \in X$, $\alpha, \beta \in \mathbb{K}$, $\varepsilon > 0$이라 하고, $\lVert x - v \rVert_X < \varepsilon$, $\lVert y - w \rVert_X < \varepsilon$인 $v, w \in W$를 잡자. $\overline{T}(\alpha v + \beta w) = \alpha \overline{T}v + \beta \overline{T}w$이고 $\overline{T}$가 $L$-립시츠이므로
$$
\begin{aligned}
&\lVert \overline{T}(\alpha x + \beta y) - \alpha \overline{T}x - \beta \overline{T}y \rVert_Y \\
&\quad \le \lVert \overline{T}(\alpha x + \beta y) - \overline{T}(\alpha v + \beta w) \rVert_Y \\
&\qquad + |\alpha| \lVert \overline{T}v - \overline{T}x \rVert_Y \\
&\qquad + |\beta| \lVert \overline{T}w - \overline{T}y \rVert_Y \\
&\quad \le 2L(|\alpha| + |\beta|)\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 임의의 양수이므로 왼쪽은 $0$이다. 따라서 $\overline{T}$는 선형이고, 유계 작용소와 작용소 노름의 (2)의 (iii)에 의해 유계 작용소이며 $\lVert \overline{T} \rVert_{\mathrm{op}} \le L$이다. $\overline{T}|_W = T$이므로 그 항목의 (6)에 의해 $L \le \lVert \overline{T} \rVert_{\mathrm{op}}$이다.

$T$가 노름을 지키면 $\lVert Tv - Tw \rVert_Y = \lVert v - w \rVert_X$이므로 $T$는 거리를 보존하고, (3)의 (ii)에 의해 $\overline{T}$도 거리를 보존한다. $\overline{T}0_X = 0_Y$이므로 $\overline{T}$는 노름을 지킨다. 마지막 문장은 (3)의 (iii)이다.

**(5).** 노름공간의 (5)의 (ii)에 의해 $\overline{W}$는 $X$의 부분공간이고, $W$는 $\overline{W}$에서 조밀하다. $X$ 대신 $\overline{W}$에 (4)를 쓴다.

**(6).** $v = w$를 넣으면 $T$는 노름을 지키고, (4)에 의해 $\overline{T}$도 노름을 지킨다. $\overline{T}$는 내적공간 사이의 선형사상이므로 $\mathbb{K} = \mathbb{R}$이면 [[orthogonal-map|직교사상]]의 (1), $\mathbb{K} = \mathbb{C}$이면 [[unitary-map|유니터리 사상]]의 (1)에 의해 내적을 보존한다.

**(7).** $e$는 단사이므로 $e(x)$를 $f(x)$로 보내는 사상 $g : e(X) \to Z$가 정해진다. $d_Y(e(x), e(x')) = d_X(x, x')$이므로 $f$가 고르게 연속이면 $g$도 고르게 연속이고, $f$가 거리를 보존하면 $g$도 거리를 보존한다. $F \circ e = f$라는 것은 $F$가 $g$의 연장이라는 것이므로 (i)은 (2)를 조밀한 부분집합 $e(X) \subseteq Y$와 $g$에 쓴 것이다. (ii)는 $f = e'$으로 둔 (i)과 (3)의 (iii)이다.
:::

## 예시와 반례

:::example[거듭제곱의 적분으로 정해지는 작용소]
$X = C([0, 1], \mathbb{R})$에 [[space-of-bounded-functions-is-banach|고른 노름]]을 주고, $P$를 다항식으로 주어지는 함수 전체라 합시다. $P$는 $X$에서 조밀합니다. $P$에서
$$
T\Bigl(\sum_{k=0}^{n} \alpha_k t^k\Bigr) = \sum_{k=0}^{n} \frac{\alpha_k}{k + 1}
$$
로 둡시다. 오른쪽은 $[0, 1]$ 위의 적분값이므로 $|Tf| \le \lVert f \rVert_\infty$이고, $f = 1$에서 값이 $1$이므로 $\lVert T \rVert_{\mathrm{op}} = 1$입니다. (4)에 의해 $T$를 연장하는 연속 사상 $X \to \mathbb{R}$는 하나뿐이고, 적분이 바로 그것입니다. 곧 $0$ 이상인 모든 정수 $k$에서 $t^k$을 $1/(k + 1)$로 보내는 $\mathscr{L}(X, \mathbb{R})$의 원소는 적분뿐입니다.
:::

:::counterexample[고르게 연속이 아니면 연장되지 않을 수 있다]
$D = (0, 1]$은 $X = [0, 1]$에서 조밀합니다. $f(t) = 1/t$는 $D$에서 연속이지만, $[0, 1]$의 연속함수로 연장되지 않습니다. $[0, 1]$의 연속함수는 유계인데 $f$는 유계가 아니기 때문입니다. $\mathbb{R}$는 칸토어 완비이므로 모자란 것은 고른 연속입니다.
:::

:::counterexample[도착하는 공간이 칸토어 완비가 아닌 경우]
$X = \mathbb{R}$, $D = Z = \mathbb{Q}$이고 $f$가 $\mathbb{Q}$의 항등함수라 합시다. $f$는 거리를 보존합니다. 연속인 연장 $F : \mathbb{R} \to \mathbb{Q}$가 있다면, $F$를 $\mathbb{R}$로 가는 사상으로 볼 때 $\mathbb{R}$의 항등함수와 $\mathbb{Q}$에서 같으므로 (1)에 의해 둘이 같습니다. 그런데 $F(\sqrt{2})$는 유리수이므로 $\sqrt{2}$일 수 없습니다. 따라서 연속인 연장은 없습니다.
:::

## 확인 질문

:::check[(4)에서 $T$가 단사이면 $\overline{T}$도 단사인가?]
그렇지 않을 수 있습니다. $X = C([0, 1], \mathbb{R})$에 고른 노름을 주고 $g(t) = |t - 1/2|$, $Sf = f - 2f(0)g$로 둡시다. $S \in \mathscr{L}(X)$이고 $g(0) = 1/2$이므로 $Sg = 0$입니다. $Sf = 0$이면 $f$는 $g$의 상수배입니다. $g$의 $0$ 아닌 상수배는 $1/2$에서 미분가능하지 않으므로 다항함수가 아닙니다. 따라서 $S$를 다항함수의 공간 $P$로 제한한 $T$는 단사입니다. $P$가 조밀하므로 $T$의 연장은 $S$이고, 단사가 아닙니다. $T$가 노름을 지키면 (4)에 의해 이런 일이 생기지 않습니다.
:::

:::check[$X = \{0_X\}$이면 (4)는 무엇을 말하는가?]
영공간의 조밀한 부분공간은 영공간 자신뿐이므로 $W = X$이고 $\overline{T} = T = o$입니다. 새로 말하는 것은 없습니다.
:::
