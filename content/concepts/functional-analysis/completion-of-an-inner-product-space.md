---
title: 내적공간의 완비화
title_en: Completion of an Inner Product Space
aliases: [내적공간을 힐베르트 공간에 넣기, 힐베르트 공간으로의 완비화, 완비화의 유일성, Hilbert space completion, completion of a pre-Hilbert space]
kind: theorem
field: functional-analysis
msc: ["46C05", "46B99", "54E50"]
level: undergrad
summary: 모든 내적공간은 내적을 지키면서 어떤 힐베르트 공간의 조밀한 부분공간으로 들어간다. 벡터를 단위공 위의 함수로 바꾸어 유계 함수의 공간에 넣고 상의 폐포를 잡아 만들며, 그런 힐베르트 공간은 내적을 지키는 전단사까지 하나뿐임을 증명한다.
requires: [normed-space, hilbert-space, jordan-von-neumann-theorem, metric-completion, extension-from-a-dense-subspace, space-of-bounded-functions-is-banach, banach-space, bounded-linear-operator, space-of-bounded-operators, linear-maps-over-a-field, orthogonal-map, unitary-map, inner-product-space, complex-inner-product-space, separable-normed-space, dense-subset, interior-and-closure, injective-surjective-bijective, function-composition, inverse-function, lp-space-on-a-set, completeness-of-lp-spaces, finitely-supported-and-null-functions, cantor-complete-metric-space, normed-space-examples]
proof: full
sources:
  - ref: blackadar-farah-karagila-hilbert-spaces
    loc: "1.0.3 Corollary (p.5), 2.0.1 Definition 뒤 문단 (p.5), 2.0.7 Proposition 과 그 뒤 문장 (p.6)"
    checked: original
    note: "출처는 'Every (complex) inner product space has a canonical σ-completion (1.0.3).' 이라고 적고, 1.0.3 에서 거리공간의 완비화가 있고 그 점을 고정하는 등거리까지 하나뿐이라고 진술한다. 완비화에 내적을 주는 방법은 적지 않는다. 2.0.7 은 힐베르트 공간의 조밀한 부분공간에서 정해진 노름을 지키는 선형사상의 연장이고, (2)와 (3)이 이와 같은 내용이다."
  - ref: mathlib4-functional-analysis
    loc: "Mathlib/Analysis/InnerProductSpace/Completion.lean, inner_coe :66, continuous_inner :70, innerProductSpace :89"
    checked: original
    note: "완비화(Completion) 위에 내적을 연속으로 연장해 준다. 이 항목은 노름에 평행사변형 법칙이 남는다는 것에서 내적을 얻는다."
  - ref: arcozzi-functional-analysis
    loc: "1.1 The definition of Banach space, Theorem 1.1 과 증명 (pp.3–5), Proposition 1.1 (p.5); 5장 Intermezzo의 첫 문단 (p.117)"
    checked: original
    note: "출처는 코시 수열의 동치류로 거리공간의 완비화를 만들고 노름공간의 완비화에 벡터공간의 연산과 노름을 준다. 출처의 완비는 모든 코시 수열이 수렴한다는 뜻이다. 유일성의 꼴이 (2)와 같다. 5장 첫머리 (p.117)는 완비가 아닌 내적공간의 완비화가 힐베르트 공간이라고 괄호 안에 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
스칼라의 약속 $\mathbb{K}$와 $\mathbb{K}$ 위의 내적공간은 [[normed-space|노름공간]]의 것이고, 힐베르트 공간은 [[hilbert-space|힐베르트 공간]]의 것이다. 바나흐 공간은 [[banach-space|바나흐 공간]], $\mathscr{L}(X, Y)$는 [[space-of-bounded-operators|유계 작용소의 공간]], 조밀하다는 것은 [[dense-subset|조밀한 부분집합]]의 것이다.

$V$가 $\mathbb{K}$ 위의 내적공간이라 하자. $\mathbb{K}$ 위의 힐베르트 공간 $H$와 선형사상 $J : V \to H$의 쌍 $(H, J)$가 **내적공간 $V$의 완비화**인 것은 정확히 다음 두 조건이 성립할 때이다.

- (i) 모든 $x, y \in V$에서 $\langle Jx, Jy \rangle = \langle x, y \rangle$이다.
- (ii) 상 $J(V)$는 $H$에서 조밀하다.

이때 $J$는 거리를 보존하고 $H$는 완비이므로 $(H, J)$는 [[metric-completion|거리공간의 완비화]]의 뜻으로도 거리공간 $V$의 완비화이다. 다만 이 항목은 $H$에 완비가 아니라 칸토어 완비를 요구한다.

1. (존재) 모든 내적공간 $V$에 완비화가 있다.
2. (유일성) $(H, J)$와 $(H', J')$이 $V$의 완비화이면, $U \circ J = J'$인 연속 사상 $U : H \to H'$이 정확히 하나 있다. $U$는 선형인 전단사이고 모든 $h, k \in H$에서 $\langle Uh, Uk \rangle = \langle h, k \rangle$이다.
3. (작용소의 연장) $(H, J)$가 $V$의 완비화이고 $Y$가 $\mathbb{K}$ 위의 바나흐 공간이며 $T \in \mathscr{L}(V, Y)$이면, $\widetilde{T} \circ J = T$인 $\widetilde{T} \in \mathscr{L}(H, Y)$가 정확히 하나 있고 $\lVert \widetilde{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$이다.
4. (이미 완비인 경우) $(H, J)$가 $V$의 완비화이면, $V$가 힐베르트 공간인 것은 정확히 $J$가 전사일 때이다. $V$가 힐베르트 공간이면 항등함수 $i_V$에 대하여 $(V, i_V)$는 $V$의 완비화이다.
5. (힐베르트 공간 안에서) $H$가 힐베르트 공간이고 $W$가 $H$의 부분공간이며 $\overline{W}$가 그 폐포이면, $w$를 $w$로 보내는 사상 $W \to \overline{W}$와 $\overline{W}$의 쌍은 $W$의 완비화이다.
6. (가분) $V$가 가분이고 $(H, J)$가 $V$의 완비화이면 $H$는 가분이다.
:::

:::english
The convention on scalars $\mathbb{K}$ and inner product spaces over $\mathbb{K}$ are as in the entry on normed spaces, and Hilbert spaces are as in the entry on Hilbert spaces. Banach spaces are as in the entry on Banach spaces, $\mathscr{L}(X, Y)$ is as in the entry on the space of bounded operators, and density is as in the entry on dense subsets.

Let $V$ be an inner product space over $\mathbb{K}$. A pair $(H, J)$ of a Hilbert space $H$ over $\mathbb{K}$ and a linear map $J : V \to H$ is a **completion of the inner product space $V$** exactly when the following two conditions hold.

- (i) $\langle Jx, Jy \rangle = \langle x, y \rangle$ for all $x, y \in V$.
- (ii) The image $J(V)$ is dense in $H$.

In this case $J$ preserves distances and $H$ is complete, so $(H, J)$ is also a completion of the metric space $V$ in the sense of the entry on completions of metric spaces. Here, however, we require $H$ to be Cantor complete, not merely complete.

1. (Existence) Every inner product space $V$ has a completion.
2. (Uniqueness) If $(H, J)$ and $(H', J')$ are completions of $V$, then there is exactly one continuous map $U : H \to H'$ with $U \circ J = J'$. The map $U$ is a linear bijection, and $\langle Uh, Uk \rangle = \langle h, k \rangle$ for all $h, k \in H$.
3. (Extension of operators) If $(H, J)$ is a completion of $V$, $Y$ is a Banach space over $\mathbb{K}$, and $T \in \mathscr{L}(V, Y)$, then there is exactly one $\widetilde{T} \in \mathscr{L}(H, Y)$ with $\widetilde{T} \circ J = T$, and $\lVert \widetilde{T} \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$.
4. (The case of a space that is already complete) If $(H, J)$ is a completion of $V$, then $V$ is a Hilbert space exactly when $J$ is surjective. If $V$ is a Hilbert space, then $(V, i_V)$ is a completion of $V$, where $i_V$ is the identity function.
5. (Inside a Hilbert space) If $H$ is a Hilbert space, $W$ is a subspace of $H$, and $\overline{W}$ is its closure, then $\overline{W}$ together with the map $W \to \overline{W}$ sending $w$ to $w$ is a completion of $W$.
6. (Separability) If $V$ is separable and $(H, J)$ is a completion of $V$, then $H$ is separable.
:::

## 직관

적분으로 내적을 준 연속함수의 공간에는 구멍이 있었습니다. 구멍을 메우려면 빠진 점을 어디선가 가져와야 합니다. 유리수에서 실수를 만들 때처럼 점점 가까워지는 열 자체를 새 점으로 삼는 방법이 널리 쓰입니다. 여기서는 다른 길을 갑니다. 구멍이 없는 큰 공간 안에 $V$를 먼저 넣고, 그 안에서 폐포를 잡습니다.

큰 공간으로는 유계 함수의 공간을 씁니다. 벡터 $x$를 "길이가 $1$ 이하인 벡터 $y$마다 $\langle x, y \rangle$를 답하는 함수"로 바꾸면, 이 함수의 가장 큰 절댓값이 바로 $x$의 길이입니다. 그래서 길이를 잃지 않고 $V$가 함수들 사이로 들어갑니다. 폐포는 바나흐 공간이고, 평행사변형 법칙은 폐포까지 이어지므로 폐포의 노름도 내적에서 옵니다.

이렇게 만든 공간의 원소는 단위공 위의 함수이지만, 그 모습은 중요하지 않습니다. (2)는 어떤 방법으로 만들어도 $V$의 점을 제자리에 두고 겹칠 수 있다고 말합니다. 그래서 완비화는 만드는 방법이 아니라 조건 (i)과 (ii)로 기억하면 됩니다.

## 증명

:::idea
$x \in V$를 단위공 위의 함수 $\langle x, \cdot \rangle$로 보내면 고른 노름이 $\lVert x \rVert$가 된다. 상의 폐포는 바나흐 공간이고 조밀한 부분공간에서 평행사변형 법칙이 성립하므로, 요르단–폰 노이만 정리가 내적을 준다. 유일성은 조밀한 부분공간에서의 연장이다.
:::

:::hint
$B = \{y \in V : \lVert y \rVert \le 1\}$에서 $|\langle x, y \rangle|$의 최댓값은 무엇인가?
:::

:::hint
폐포에서 평행사변형 법칙이 성립하는지는 조밀한 부분집합에서만 확인하면 된다.
:::

:::hint
(2)에서 $Jx$를 $J'x$로 보내는 $J(V)$ 위의 사상을 $H$까지 연장하라.
:::

:::proof
**(1).** $B = \{y \in V : \lVert y \rVert \le 1\}$이라 하자. $x \in V$에 대하여 $y \in B$에서의 값이 $\langle x, y \rangle$인 함수를 $J_x : B \to \mathbb{K}$라 하자. 힐베르트 공간의 (6)에 의해 $|J_x|$의 최댓값은 $\lVert x \rVert$이다. 따라서 $J_x \in \operatorname{Bd}(B, \mathbb{K})$이고 $\lVert J_x \rVert_\infty = \lVert x \rVert$이다. 내적은 첫째 자리에 대하여 선형이므로 $x$를 $J_x$로 보내는 사상 $V \to \operatorname{Bd}(B, \mathbb{K})$는 선형이다.

그 상을 $D$, $\operatorname{Bd}(B, \mathbb{K})$에서의 $D$의 폐포를 $H$라 하자. $D$는 부분공간이고 $H$도 부분공간이다(노름공간의 (5)의 (ii)). $\operatorname{Bd}(B, \mathbb{K})$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (3)에 의해 바나흐 공간이므로 그 닫힌 부분공간 $H$는 바나흐 공간의 (3)의 (i)에 의해 고른 노름으로 바나흐 공간이다.

$x, y \in V$이면 $J_x \pm J_y = J_{x \pm y}$이므로 $V$의 평행사변형 법칙에서 $D$의 평행사변형 법칙이 나온다. $D$는 $H$에서 조밀하므로 [[jordan-von-neumann-theorem|요르단–폰 노이만 정리]]의 (3)에 의해 $H$에서 평행사변형 법칙이 성립하고, 그 (4)에 의해 $H$는 고른 노름을 주는 내적으로 힐베르트 공간이다.

$x$를 $J_x$로 보내는 사상을 $J : V \to H$라 하면 $J$는 선형이고 노름을 지킨다. [[orthogonal-map|직교사상]]의 (1)과 [[unitary-map|유니터리 사상]]의 (1)에 의해 $J$는 내적을 지킨다. $J(V) = D$는 $H$에서 조밀하다. 그러므로 $(H, J)$는 $V$의 완비화이다.

**(3).** $W = J(V)$라 하자. $J$는 노름을 지키므로 단사이고, $S : W \to V$를 그 역함수라 하면 $T \circ S \in \mathscr{L}(W, Y)$이고 $\lVert T(Sw) \rVert_Y \le \lVert T \rVert_{\mathrm{op}} \lVert w \rVert$이다. $\lVert T \circ S \rVert_{\mathrm{op}} = \lVert T \rVert_{\mathrm{op}}$인 것은 모든 $x \in V$에서 $\lVert Tx \rVert_Y = \lVert (T \circ S)(Jx) \rVert_Y \le \lVert T \circ S \rVert_{\mathrm{op}} \lVert x \rVert$이기 때문이다. $\widetilde{T} \circ J = T$라는 것은 $\widetilde{T}$가 $T \circ S$의 연장이라는 말이다. 따라서 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 그런 $\widetilde{T}$가 정확히 하나 있고 노름이 같다.

**(2).** $J$와 $J'$은 거리를 보존하고 $H$와 $H'$은 칸토어 완비이다. 조밀한 부분집합에서의 연장의 (7)의 (ii)에 의해 $U \circ J = J'$인 연속 사상 $U : H \to H'$이 정확히 하나 있고 $U$는 전단사이다. 한편 (3)을 $T = J'$에 쓰면 $\widetilde{T} \circ J = J'$인 유계 작용소 $\widetilde{T}$가 있고, 이것은 연속이므로 $U = \widetilde{T}$이다. 따라서 $U$는 선형이다. $J(V)$의 원소에서는
$$
\begin{aligned}
&\langle U(Jx), U(Jy) \rangle \\
&\quad = \langle J'x, J'y \rangle = \langle x, y \rangle \\
&\quad = \langle Jx, Jy \rangle
\end{aligned}
$$
이므로, 같은 항목의 (6)에 의해 $H$ 전체에서 $\langle Uh, Uk \rangle = \langle h, k \rangle$이다.

**(4).** $V$가 힐베르트 공간이라 하자. $J$를 $V$에서 $J(V)$로의 사상으로 보면 노름을 지키는 전사 선형사상이므로 힐베르트 공간의 (8)에 의해 $J(V)$는 힐베르트 공간이고, 그 (2)의 (ii)에 의해 $H$의 닫힌집합이다. $J(V)$는 조밀하므로 $J(V) = H$이다. 거꾸로 $J$가 전사이면 같은 (8)에 의해 $V$는 힐베르트 공간이다. 마지막 문장은 정의에서 분명하다.

**(5).** $\overline{W}$는 $H$의 닫힌 부분공간이므로 힐베르트 공간의 (2)의 (i)에 의해 힐베르트 공간이다. 이 사상은 내적을 지키는 선형사상이고, 그 상 $W$는 $\overline{W}$에서 조밀하다.

**(6).** $J$는 연속이고 $J(V)$는 $H$에서 조밀하므로 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (3)의 (i)에 의해 $H$는 가분이다.
:::

## 예시와 반례

:::example[유한 개의 점 밖에서 $0$인 함수의 공간]
$I$가 집합일 때 $\mathrm{c}_{00}(I)$에 내적 $\langle x, y \rangle = \sum_{s \in I} x(s)\, \overline{y(s)}$를 줍시다. [[finitely-supported-and-null-functions|유한 개의 점 밖에서 0 인 함수와 0 으로 가는 함수]]의 (4)에 의해 $\mathrm{c}_{00}(I)$는 힐베르트 공간 $\ell^2(I)$에서 조밀합니다. 그래서 (5)에 의해 $\ell^2(I)$가 그 완비화입니다. (1)의 증명이 만드는 공간은 단위공 위의 함수로 이루어져 있어 모습이 다르지만, (2)에 의해 둘 사이에는 내적을 지키는 전단사가 있습니다. $I$가 유한집합이면 처음부터 $\mathrm{c}_{00}(I) = \ell^2(I)$입니다.
:::

:::example[연속함수의 공간의 완비화]
$C([a, b], \mathbb{K})$에 내적 $\langle f, g \rangle = \int_a^b f(t)\, \overline{g(t)}\, dt$를 주면 힐베르트 공간이 아닙니다. (1)에 의해 이 공간은 힐베르트 공간 $H$의 조밀한 부분공간으로 들어가고, (4)에 의해 $H$에는 연속함수에서 오지 않은 원소가 있습니다. 부분구간 위의 적분 $\varphi(f) = \int_a^c f(t)\, dt$($a < c < b$)는 $|\varphi(f)| \le \sqrt{b - a}\, \lVert f \rVert$이므로 유계입니다. 그래서 (3)에 의해 $H$ 전체로 하나뿐인 방법으로 연장됩니다.
:::

:::counterexample[조밀하다는 조건을 빼면]
$V = \mathbb{K}$, $H = \mathbb{K}^2$이고 $Jx = (x, 0)$이면 $J$는 내적을 지키는 선형사상이고 $H$는 힐베르트 공간입니다. 그러나 $J(V)$는 닫힌 진부분공간이라 조밀하지 않습니다. 이때 유일성도 깨집니다. $|\omega| = 1$인 스칼라 $\omega$마다 $(x_1, x_2)$를 $(x_1, \omega x_2)$로 보내는 사상 $U : H \to H$는 연속이고 $U \circ J = J$입니다.
:::

## 확인 질문

:::check[$V = \{0_V\}$의 완비화는 무엇인가?]
원소가 하나인 힐베르트 공간입니다. $J(V)$는 영벡터 하나로 이루어진 닫힌집합이므로, 조밀하려면 $H = \{0_H\}$여야 합니다. (1)의 증명에서도 $B = \{0_V\}$이고 $J_{0_V}$는 영함수이므로 같은 것이 나옵니다.
:::

:::check[$(H, J)$가 $V$의 완비화이고 $V$가 유한차원이면 $J$는 전사인가?]
그렇습니다. 유한차원 내적공간은 힐베르트 공간의 (3)에 의해 힐베르트 공간이므로 (4)를 쓸 수 있습니다. 그래서 완비화가 새 원소를 더하는 일은 무한차원에서만 일어납니다.
:::
