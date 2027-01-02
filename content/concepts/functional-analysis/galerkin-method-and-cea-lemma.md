---
title: 갤러킨 방법과 세아의 보조정리
title_en: The Galerkin Method and Céa's Lemma
aliases: [갤러킨 근사, 갤러킨 직교성, 세아의 보조정리, 리츠–갤러킨 방법, Galerkin method, Galerkin approximation, Galerkin orthogonality, Cea's lemma]
kind: theorem
field: functional-analysis
msc: ["65N30", "46C05", "47A07"]
level: undergrad
summary: 강압적인 쌍선형 형식으로 쓴 방정식을 닫힌 부분공간에서만 풀어 얻는 갤러킨 근사는 정확히 하나 있고, 그 오차는 부분공간에서 낼 수 있는 가장 작은 오차의 상수배 이하이다. 부분공간을 늘려 전체를 조밀하게 채우면 근사는 해로 수렴한다.
requires: [normed-space, hilbert-space, lax-milgram-theorem, bounded-linear-operator, space-of-bounded-operators, distance-to-a-set, dense-subset, linear-maps-over-a-field, span-and-independence-over-a-field, norms-on-finite-dimensional-spaces, matrix-vector-product, invertible-matrix, injective-iff-surjective-equal-dimension, positive-definite-matrix, sequence-in-a-space, separable-normed-space, lp-space-on-a-set]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "3 Galerkin approach for elliptic problems, Theorem 3.1 (p.25), Lemma 3.2 와 식 (3.3), 증명 (p.26), Theorem 3.3 과 증명, 그 뒤의 문단 (pp.26–27)"
    checked: original
    note: "출처의 방정식은 모든 v 에서 a(u, v) = F(v) 로, 미지의 u 가 첫째 자리에 있다. 이 항목은 랙스–밀그램 정리의 꼴에 맞추어 둘째 자리에 둔다. 출처는 a(v, v) ≥ c₁‖v‖² 를 가정하고, 이 항목의 (1), (2)는 |a(v, v)| ≥ c‖v‖² 만 쓴다. (1)은 Theorem 3.1 과 식 (3.3), (2)는 Lemma 3.2 이고 증명도 같은 길이다. Theorem 3.3 은 대칭인 경우 해가 이차식의 최솟값을 주는 벡터라는 것으로, (3)의 (iii)에 해당한다. 그 뒤의 문단은 이 경우 갤러킨 근사가 에너지 노름으로 가장 가까운 원소라고 적으며 (3)의 (i)에 해당한다."
  - ref: clason-finite-element-methods
    loc: "1.2 Ritz–Galerkin approximation (pp.4–5), 식 (1.1), (1.2) (p.5)"
    checked: original
    note: "한 변수의 경계값 문제에서 유한차원 부분공간의 기저로 연립방정식 KU = F 를 세우고, KV = 0 이면 V = 0 임을 보여 풀 수 있음을 얻는다. 이 항목의 (5)를 일반의 형식에서 같은 방법으로 증명한다. 출처는 K 가 대칭인 양의 정부호 행렬이라고도 적으며, (5)의 마지막 문장에 해당한다. 식 (1.2)는 대칭인 경우 형식이 정하는 노름으로 갤러킨 근사가 가장 가까운 벡터라는 것이고 (3)의 (i)에 해당한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
스칼라는 실수이고 $H$는 $\mathbb{R}$ 위의 [[hilbert-space|힐베르트 공간]]이다. 반쌍선형 형식과 그것이 상수 $C$로 유계라는 것, 상수 $c$로 강압적이라는 것은 [[lax-milgram-theorem|랙스–밀그램 정리]]의 것이다. 스칼라가 실수이므로 반쌍선형 형식은 두 자리 각각에 대하여 선형인 함수이고, 이 항목에서는 **쌍선형 형식**이라 한다. $\operatorname{dist}(x, V)$는 [[distance-to-a-set|점과 집합 사이의 거리]], $\mathscr{L}(H, \mathbb{R})$은 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다.

$a$는 $H$ 위의 쌍선형 형식으로 상수 $C$로 유계이고 상수 $c$로 강압적이며, $\varphi \in \mathscr{L}(H, \mathbb{R})$이라 하자. $u \in H$는 모든 $v \in H$에서
$$
a(v, u) = \varphi(v)
$$
인 하나뿐인 벡터이다(랙스–밀그램 정리의 (3)).

**갤러킨 근사.** $V$가 $H$의 닫힌 부분공간일 때, $w \in V$가 $V$에서의 **갤러킨 근사**(Galerkin approximation)인 것은 정확히 모든 $v \in V$에서 $a(v, w) = \varphi(v)$일 때이다. 아래 (1)에 의해 그런 $w$는 정확히 하나 있고, 그것을 $u_V$로 쓴다.

다음이 성립한다. $V$는 $H$의 닫힌 부분공간이다.

1. (근사의 존재와 직교성) $V$에서의 갤러킨 근사 $u_V$는 정확히 하나 있고 $\lVert u_V \rVert \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$이다. 모든 $v \in V$에서
   $$
   a(v, u - u_V) = 0
   $$
   이다(**갤러킨 직교성**). $u_V = u$인 것은 정확히 $u \in V$일 때이다.
2. (**세아의 보조정리**, Céa's lemma)
   $$
   \lVert u - u_V \rVert \le \frac{C}{c}\, \operatorname{dist}(u, V)
   $$
   이다.
3. (대칭인 경우) 모든 $v, w \in H$에서 $a(v, w) = a(w, v)$이고 $a(v, v) \ge c\, \lVert v \rVert^2$이라 하자.
   - (i) 모든 $v \in V$에서
     $$
     \begin{aligned}
     &a(u - u_V, u - u_V) \\
     &\quad \le a(u - v, u - v)
     \end{aligned}
     $$
     이고, 등호는 $v = u_V$일 때만 성립한다.
   - (ii) $\lVert u - u_V \rVert \le \sqrt{C/c}\, \operatorname{dist}(u, V)$이고
     $$
     \begin{aligned}
     &a(u, u) \\
     &\quad = a(u_V, u_V) \\
     &\qquad + a(u - u_V, u - u_V)
     \end{aligned}
     $$
     이다.
   - (iii) $Q(v) = \frac{1}{2}\, a(v, v) - \varphi(v)$로 두면, $v \ne u_V$인 모든 $v \in V$에서 $Q(u_V) < Q(v)$이다.
4. (수렴) $(V_m)$이 $H$의 닫힌 부분공간의 수열이고 $\operatorname{dist}(u, V_m)$이 $0$으로 수렴하면, $u_{V_m}$은 $u$로 수렴한다. 특히 모든 $m$에서 $V_m \subseteq V_{m+1}$이고 $\bigcup_{m \in \mathbb{N}} V_m$이 $H$에서 [[dense-subset|조밀]]하면 그렇다.
5. (연립방정식) $N$이 자연수이고 $b_1, \dots, b_N$이 $H$의 [[span-and-independence-over-a-field|일차독립]]인 벡터의 열이며 $V$가 그 생성이라 하자. $V$는 닫힌 부분공간이다. $A$를 $(i, j)$ 성분이 $a(b_i, b_j)$인 $N \times N$ 행렬, $y \in \mathbb{R}^N$을 $y_i = \varphi(b_i)$인 벡터라 하자. $A$는 [[invertible-matrix|가역]]이고, $x \in \mathbb{R}^N$에 대하여
   $$
   u_V = \sum_{j=1}^{N} x_j b_j
   $$
   인 것은 정확히 [[matrix-vector-product|행렬과 벡터의 곱]]으로 $Ax = y$일 때이다. $a$가 (3)의 가정을 만족하면 $A$는 [[positive-definite-matrix|양의 정부호 행렬]]이다.
6. (벡터의 수열로 만드는 근사) $(s_n)$이 $H$의 수열이고 $\{s_n : n \in \mathbb{N}\}$의 생성이 $H$에서 조밀하다고 하자. $V_m$을 $s_1, \dots, s_m$의 생성이라 하면 $V_m$은 유한차원 닫힌 부분공간이고 $u_{V_m}$은 $u$로 수렴한다. $H$가 [[separable-normed-space|가분]]이면 그런 수열이 있다.
:::

:::english
The scalars are real and $H$ is a Hilbert space over $\mathbb{R}$. Sesquilinear forms, and what it means for one to be bounded with constant $C$ and coercive with constant $c$, are as in the entry on the Lax–Milgram theorem. Since the scalars are real, a sesquilinear form is a function that is linear in each slot, and in this entry we call it a **bilinear form**. $\operatorname{dist}(x, V)$ is as in the entry on the distance to a set, and $\mathscr{L}(H, \mathbb{R})$ is as in the entry on the space of bounded operators.

Let $a$ be a bilinear form on $H$, bounded with constant $C$ and coercive with constant $c$, and let $\varphi \in \mathscr{L}(H, \mathbb{R})$. Let $u \in H$ be the only vector with
$$
a(v, u) = \varphi(v)
$$
for all $v \in H$ (part (3) of the Lax–Milgram theorem).

**Galerkin approximation.** Let $V$ be a closed subspace of $H$. An element $w \in V$ is the **Galerkin approximation** in $V$ exactly when $a(v, w) = \varphi(v)$ for all $v \in V$. By (1) below there is exactly one such $w$, and it is written $u_V$.

The following hold. Here $V$ is a closed subspace of $H$.

1. (Existence and orthogonality) There is exactly one Galerkin approximation $u_V$ in $V$, and $\lVert u_V \rVert \le c^{-1} \lVert \varphi \rVert_{\mathrm{op}}$. For all $v \in V$,
   $$
   a(v, u - u_V) = 0
   $$
   (**Galerkin orthogonality**). We have $u_V = u$ exactly when $u \in V$.
2. (**Céa's lemma**) We have
   $$
   \lVert u - u_V \rVert \le \frac{C}{c}\, \operatorname{dist}(u, V).
   $$
3. (The symmetric case) Suppose that $a(v, w) = a(w, v)$ and $a(v, v) \ge c\, \lVert v \rVert^2$ for all $v, w \in H$.
   - (i) For all $v \in V$,
     $$
     \begin{aligned}
     &a(u - u_V, u - u_V) \\
     &\quad \le a(u - v, u - v),
     \end{aligned}
     $$
     with equality only for $v = u_V$.
   - (ii) We have $\lVert u - u_V \rVert \le \sqrt{C/c}\, \operatorname{dist}(u, V)$ and
     $$
     \begin{aligned}
     &a(u, u) \\
     &\quad = a(u_V, u_V) \\
     &\qquad + a(u - u_V, u - u_V).
     \end{aligned}
     $$
   - (iii) Put $Q(v) = \frac{1}{2}\, a(v, v) - \varphi(v)$. Then $Q(u_V) < Q(v)$ for all $v \in V$ with $v \ne u_V$.
4. (Convergence) If $(V_m)$ is a sequence of closed subspaces of $H$ and $\operatorname{dist}(u, V_m)$ converges to $0$, then $u_{V_m}$ converges to $u$. In particular this holds if $V_m \subseteq V_{m+1}$ for all $m$ and $\bigcup_{m \in \mathbb{N}} V_m$ is dense in $H$.
5. (A system of linear equations) Let $N$ be a natural number, let $b_1, \dots, b_N$ be a linearly independent list of vectors of $H$, and let $V$ be its span. Then $V$ is a closed subspace. Let $A$ be the $N \times N$ matrix with $(i, j)$ entry $a(b_i, b_j)$, and let $y \in \mathbb{R}^N$ be the vector with $y_i = \varphi(b_i)$. The matrix $A$ is invertible, and for $x \in \mathbb{R}^N$ we have
   $$
   u_V = \sum_{j=1}^{N} x_j b_j
   $$
   exactly when $Ax = y$. If $a$ satisfies the assumptions of (3), then $A$ is a positive definite matrix.
6. (Approximations from a sequence of vectors) Let $(s_n)$ be a sequence in $H$ such that the span of $\{s_n : n \in \mathbb{N}\}$ is dense in $H$. If $V_m$ is the span of $s_1, \dots, s_m$, then $V_m$ is a finite-dimensional closed subspace and $u_{V_m}$ converges to $u$. If $H$ is separable, there is such a sequence.
:::

## 직관

랙스–밀그램 정리는 해 $u$가 있다고 말해 주지만 $u$를 계산하는 방법은 주지 않습니다. 갤러킨 방법은 방정식을 그대로 두고 무대만 줄입니다. 미지의 벡터도 시험하는 벡터 $v$도 작은 부분공간 $V$에서만 고릅니다. $V$가 유한차원이면 남는 것은 연립일차방정식 하나이고, 이것은 컴퓨터로 풀 수 있습니다.

줄인 문제의 답이 원래의 해와 얼마나 다른지는 세아의 보조정리가 답합니다. $V$의 어떤 벡터를 골라도 $u$와의 거리는 $\operatorname{dist}(u, V)$보다 작을 수 없습니다. 갤러킨 근사의 오차는 이 피할 수 없는 오차의 $C/c$배를 넘지 않습니다. 그래서 방정식의 오차를 어림하는 일이, $u$를 $V$의 벡터로 얼마나 잘 흉내 낼 수 있는지를 재는 일로 바뀝니다.

대칭인 경우에는 그림이 더 뚜렷합니다. $a$를 새 내적으로 삼으면 갤러킨 직교성은 오차가 $V$와 직교한다는 말이고, $u_V$는 그 내적으로 $u$를 $V$에 내린 수선의 발입니다.

## 증명

:::idea
$V$도 힐베르트 공간이고 $a$는 $V$ 위에서도 같은 상수로 유계이고 강압적이므로 랙스–밀그램 정리를 $V$에서 쓴다. 두 방정식을 빼면 오차 $e = u - u_V$는 $a(v, e) = 0$을 만족한다. 그래서 $a(e, e)$의 첫째 자리에 있는 $u_V$를 $V$의 아무 벡터로 바꿀 수 있다.
:::

:::hint
$v \in V$이면 $a(e, e)$와 $a(u - v, e)$의 차는 얼마인가?
:::

:::hint
(3)에서는 $u - v = e - (v - u_V)$로 쓰고 $a(u - v, u - v)$를 전개하라.
:::

:::hint
(5)에서는 $Ax = 0$인 $x$로 $w = \sum_{j=1}^{N} x_j b_j$를 만들고 $a(w, w)$를 계산하라.
:::

:::proof
**(1).** [[hilbert-space|힐베르트 공간]]의 (2)의 (i)에 의해 $V$는 $H$의 내적으로 힐베르트 공간이다. $a$를 $V$의 벡터에서만 생각한 것은 $V$ 위의 쌍선형 형식이고 상수 $C$로 유계이며 상수 $c$로 강압적이다. $\varphi$의 $V$로의 제한은 유계 범함수이고 그 노름은 $\lVert \varphi \rVert_{\mathrm{op}}$ 이하이다. 랙스–밀그램 정리의 (3)을 $V$에서 쓰면 갤러킨 근사가 정확히 하나 있고 노름의 어림도 성립한다.

$v \in V$이면 $a(v, u) = \varphi(v) = a(v, u_V)$이므로 $a(v, u - u_V) = 0$이다. $u \in V$이면 $u$가 갤러킨 근사의 조건을 만족하므로 $u_V = u$이다. 거꾸로 $u_V = u$이면 $u_V \in V$이므로 $u \in V$이다.

**(2).** $e = u - u_V$라 하자. $v \in V$이면 $v - u_V \in V$이므로 (1)에 의해 $a(v - u_V, e) = 0$이고
$$
\begin{aligned}
a(e, e) &= a(u - v, e) + a(v - u_V, e) \\
&= a(u - v, e)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
c\, \lVert e \rVert^2 &\le |a(e, e)| = |a(u - v, e)| \\
&\le C\, \lVert u - v \rVert\, \lVert e \rVert
\end{aligned}
$$
이다. $e \ne 0_H$이면 $c\, \lVert e \rVert$로 나누어 $\lVert e \rVert \le \frac{C}{c} \lVert u - v \rVert$를 얻고, $e = 0_H$이면 이 부등식은 당연하다. $v$는 $V$의 아무 벡터이므로 오른쪽의 하한을 취하면 (2)이다.

**(3).** $e = u - u_V$이고 $v \in V$, $w = v - u_V$라 하자. $w \in V$이므로 (1)과 대칭성에 의해 $a(w, e) = a(e, w) = 0$이다. $u - v = e - w$이므로
$$
\begin{aligned}
&a(u - v, u - v) \\
&\quad = a(e, e) + a(w, w)
\end{aligned}
$$
이다. $a(w, w) \ge c\, \lVert w \rVert^2 \ge 0$이고 등호는 $w = 0_H$일 때만 성립하므로 (i)이 증명되었다. 이 식에 $v = 0_H$를 넣으면 $w = -u_V$이므로 (ii)의 둘째 식이다. 또
$$
\begin{aligned}
c\, \lVert e \rVert^2 &\le a(e, e) \\
&\le a(u - v, u - v) \\
&\le C\, \lVert u - v \rVert^2
\end{aligned}
$$
이므로 $\lVert e \rVert \le \sqrt{C/c}\, \lVert u - v \rVert$이고, $v \in V$에 대한 하한을 취하면 (ii)의 첫째 식이다. (iii)은 랙스–밀그램 정리의 (4)를 힐베르트 공간 $V$에서 쓴 것이다. 그 정리는 모든 $v \in V$에서 $Q(v) \ge Q(u_V) + \frac{c}{2} \lVert v - u_V \rVert^2$임을 준다.

**(4).** (2)에 의해 $\lVert u - u_{V_m} \rVert \le \frac{C}{c} \operatorname{dist}(u, V_m)$이므로 앞 문장이 성립한다. $V_m \subseteq V_{m+1}$이고 합집합이 조밀하다고 하자. $\varepsilon$이 양의 실수이면 $\lVert u - v \rVert < \varepsilon$인 $v \in \bigcup_{m \in \mathbb{N}} V_m$이 있다. $v \in V_M$이라 하면 $m \ge M$인 모든 $m$에서 $v \in V_m$이므로 $\operatorname{dist}(u, V_m) \le \lVert u - v \rVert < \varepsilon$이다. 따라서 $\operatorname{dist}(u, V_m)$은 $0$으로 수렴한다.

**(5).** $V$는 유한차원이므로 [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (3)에 의해 닫혀 있다. $x \in \mathbb{R}^N$이고 $w = \sum_{j=1}^{N} x_j b_j$라 하자. $w \in V$이고 모든 $i$에서
$$
\begin{aligned}
a(b_i, w) &= \sum_{j=1}^{N} a(b_i, b_j)\, x_j \\
&= (Ax)_i
\end{aligned}
$$
이다. $a$와 $\varphi$는 첫째 자리와 변수에 대하여 선형이므로, 모든 $v \in V$에서 $a(v, w) = \varphi(v)$인 것은 정확히 모든 $i$에서 $a(b_i, w) = \varphi(b_i)$일 때, 곧 $Ax = y$일 때이다. 갤러킨 근사는 $u_V$ 하나이므로 이것은 $w = u_V$와 같은 말이다.

같은 계산에서
$$
a(w, w) = \sum_{i=1}^{N} x_i\, (Ax)_i
$$
이다. $Ax = 0$이면 $c\, \lVert w \rVert^2 \le |a(w, w)| = 0$이므로 $w = 0_H$이고, $b_1, \dots, b_N$이 일차독립이므로 $x = 0$이다. 그러므로 $x$를 $Ax$로 보내는 선형사상 $\mathbb{R}^N \to \mathbb{R}^N$은 단사이고, [[injective-iff-surjective-equal-dimension|차원이 같은 공간 사이의 선형사상]]에 의해 동형사상이다. [[invertible-matrix|가역행렬과 역행렬]]의 (2)에 의해 $A$는 가역이다.

$a$가 (3)의 가정을 만족하면 $a(b_i, b_j) = a(b_j, b_i)$이므로 $A$는 대칭행렬이다. $x \ne 0$이면 $w \ne 0_H$이고 $\sum_{i=1}^{N} x_i (Ax)_i = a(w, w) \ge c\, \lVert w \rVert^2 > 0$이므로 $A$는 양의 정부호이다.

**(6).** $V_m$은 유한차원이므로 유한차원 공간의 노름의 (3)에 의해 닫혀 있고 $V_m \subseteq V_{m+1}$이다. $\{s_n : n \in \mathbb{N}\}$의 생성의 벡터는 유한 개의 $s_n$의 일차결합이므로 어떤 $V_m$에 든다. 곧 $\bigcup_{m \in \mathbb{N}} V_m$은 그 생성이고 조밀하다. (4)에 의해 $u_{V_m}$은 $u$로 수렴한다. $H$가 가분이면 $H$에서 조밀한 수열 $(s_n)$이 있고, 그 생성은 조밀한 집합을 포함하므로 조밀하다.
:::

## 예시와 반례

:::example[평면에서 한 직선 위의 근사]
$H = \mathbb{R}^2$이고 $a(x, y) = x_1y_1 + 4x_2y_2$라 합시다. $a$는 대칭이고 $C = 4$, $c = 1$로 가정을 만족합니다. $\varphi(x) = x_1$이면 $u = (1, 0)$입니다. $V$가 $b_1 = (1, 1)$의 생성이면 $A$는 성분이 $a(b_1, b_1) = 5$ 하나인 행렬이고 $y_1 = 1$이므로 $u_V = \frac{1}{5}(1, 1)$입니다.

$u - u_V = \frac{1}{5}(4, -1)$의 노름은 $\frac{\sqrt{17}}{5} \approx 0.825$이고 $\operatorname{dist}(u, V) = \frac{1}{\sqrt{2}} \approx 0.707$입니다. 갤러킨 근사는 $V$에서 $u$에 가장 가까운 점 $\frac{1}{2}(1, 1)$이 아니지만, 두 수의 비는 약 $1.17$로 $\sqrt{C/c} = 2$ 이하입니다. 또 $a(u, u) = 1$, $a(u_V, u_V) = \frac{1}{5}$, $a(u - u_V, u - u_V) = \frac{4}{5}$이므로 (3)의 (ii)의 식이 맞습니다.
:::

:::example[세아의 보조정리에서 등호가 성립하는 형식]
$H = \mathbb{R}^2$이고 $k$가 실수일 때
$$
\begin{aligned}
a(x, y) = {}&x_1y_1 + x_2y_2 \\
&+ k(x_1y_2 - x_2y_1)
\end{aligned}
$$
로 둡시다. $a$는 상수 $C = \sqrt{1 + k^2}$으로 유계이고 상수 $c = 1$로 강압적입니다. $V$가 $e_1 = (1, 0)$의 생성이고 해가 $u = (p, q)$이면, $a(e_1, u) = p + kq$이고 $a(e_1, e_1) = 1$이므로 $u_V = (p + kq,\ 0)$입니다. 오차는 $(-kq,\ q)$이고 그 노름은 $\sqrt{1 + k^2}\, |q|$입니다. $\operatorname{dist}(u, V) = |q|$이므로 (2)에서 등호가 성립합니다.

$k \ne 0$이고 $q \ne 0$이면 이 오차는 $\sqrt{C/c}\, \operatorname{dist}(u, V)$보다 큽니다. (3)의 (ii)의 더 좋은 상수는 대칭이라는 가정이 있어야 나옵니다.
:::

:::example[좌표마다 무게를 준 형식과 자르기]
실수값 함수의 [[lp-space-on-a-set|집합 위의 ℓᵖ 공간]] $\ell^2(\mathbb{N})$에서 $a(x, y) = \sum_{n=1}^{\infty} \bigl(1 + \frac{1}{n}\bigr)\, x(n)\, y(n)$이라 합시다. $C = 2$, $c = 1$입니다. $V_m$을 $n > m$에서 값이 $0$인 함수 전체의 집합이라 하면, $u_{V_m}$은 $u$의 값을 $n > m$에서 $0$으로 바꾼 함수입니다. 실제로 이 함수를 $w$라 하면 $v \in V_m$일 때 $a(v, w) = a(v, u) = \varphi(v)$입니다. $\lVert u - u_{V_m} \rVert^2 = \sum_{n > m} u(n)^2$은 $0$으로 갑니다.
:::

:::counterexample[강압적이 아닌 형식]
$\mathbb{R}^2$에서 $a(x, y) = x_1y_2 + x_2y_1$이라 합시다. $\varphi(x) = w_1x_1 + w_2x_2$이면 모든 $x$에서 $a(x, u) = \varphi(x)$인 $u$는 $(w_2, w_1)$ 하나입니다. 곧 전체 문제는 늘 풀립니다. 그러나 $V$가 $e_1 = (1, 0)$의 생성이면 $a(e_1, e_1) = 0$이므로 (5)의 행렬은 성분이 $0$ 하나뿐입니다. $w_1 \ne 0$이면 $V$에서 푸는 문제에는 해가 없고, $w_1 = 0$이면 $V$의 모든 벡터가 해입니다. $a(e_1, e_1) = 0$이므로 $a$는 강압적이 아닙니다.
:::

## 확인 질문

:::check[$V = \{0_H\}$이면 정리는 무엇을 말하는가?]
$u_V = 0_H$이고 $\operatorname{dist}(u, V) = \lVert u \rVert$입니다. (2)는 $\lVert u \rVert \le \frac{C}{c} \lVert u \rVert$라는 말이고, $u \ne 0_H$이면 $c\, \lVert u \rVert^2 \le |a(u, u)| \le C\, \lVert u \rVert^2$에서 $c \le C$이므로 맞습니다.
:::

:::check[(3)의 가정에서 $V \subseteq V'$인 두 닫힌 부분공간을 쓰면 $a(u - u_{V'}, u - u_{V'})$은 $a(u - u_V, u - u_V)$ 이하인가?]
그렇습니다. $u_V \in V'$이므로 (3)의 (i)을 $V'$과 $v = u_V$에 쓰면 됩니다.
:::

:::check[$V$가 닫혀 있지 않은 부분공간이면 갤러킨 근사의 조건을 만족하는 벡터가 없을 수 있는가?]
있습니다. 실수값 함수의 $\ell^2(\mathbb{N})$에서 $a(x, y) = \langle x, y \rangle$이고 $V$가 유한 개의 점 밖에서 $0$인 함수 전체의 집합이라 합시다. $V$는 조밀한 부분공간입니다. $w \in V$가 모든 $v \in V$에서 $\langle v, w \rangle = \langle v, u \rangle$를 만족하면 $v$에 한 점의 함수를 넣어 $w = u$를 얻습니다. 그래서 $u \notin V$이면, 예컨대 $u(n) = \frac{1}{n}$이면 그런 $w$가 없습니다.
:::
