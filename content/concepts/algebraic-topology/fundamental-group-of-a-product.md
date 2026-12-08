---
title: 곱공간의 기본군
title_en: Fundamental Group of a Product
aliases: [곱의 기본군, 곱공간의 단일연결, fundamental group of a product space, product of fundamental groups]
kind: theorem
field: algebraic-topology
msc: ["55"]
level: undergrad
summary: 두 위상공간의 곱공간에서 연속 경로는 두 성분의 연속 경로를 짝지은 것이고, 두 연속 경로가 경로 호모토픽인 것은 성분마다 경로 호모토픽일 때이다. 그 결과 두 사영이 유도하는 준동형을 짝지은 함수가 곱공간의 기본군에서 두 기본군의 직곱으로 가는 동형사상이 된다. 두 단일연결 공간의 곱도 단일연결이다.
requires: [set, function, cartesian-product, homomorphism-kernel-and-image, function-composition, injective-surjective-bijective, inverse-function, interval, group, group-homomorphism, group-isomorphism, external-direct-product, topological-space, continuous-map, composition-of-continuous-maps, product-topology, maps-into-a-product, path-connected-space, product-of-path-connected-spaces, continuous-path, path-homotopy, homotopy-is-an-equivalence-relation, fundamental-group, induced-homomorphism, simply-connected-space, circle-from-interval, fundamental-group-of-convex-sets]
proof: full
sources:
  - ref: fuglede-basic-topology
    loc: "Introduction to homotopy theory 절의 The fundamental group 소절, 두 군의 곱 문단과 Proposition product-fundamental-group (content/homotopy.tex:276–286), Covering spaces and fundamental groups of spheres 소절의 Corollary (307–312); exercises.tex 의 Set #4, 연습문제 4.8 (150)"
    checked: original
    note: "출처는 두 군의 곱집합에 성분마다의 곱을 준 군 G × H 를 적고(homotopy.tex:276–279), Proposition product-fundamental-group(280–283)에서 π₁(X × Y, (x, y)) 가 π₁(X, x) × π₁(Y, y) 와 동형이라고 진술한다. 출처의 증명은 연습문제로 미룬다는 한 줄(284–286)이고, 연습문제 4.8 은 이 명제를 증명하라고만 한다. 출처는 동형사상을 적지 않는다. 이 항목의 (3)은 두 사영이 유도하는 준동형을 짝지은 것을 동형사상으로 적고, (1), (2)로 증명한다. 두 군의 곱은 이 사이트에서는 군론 2 의 두 군의 직곱이다. 출처 Corollary(homotopy.tex:307–312)는 이 명제로 π₁(T^m) 을 ℤ 의 m 겹 곱이라 하고, 확인 질문의 𝕋 × 𝕋 는 그 m = 2 인 T² 와 같은 대상이다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "Corollary 1.8 과 증명 (cc.tex:424–441, p. 3)"
    checked: original
    note: "출처 Corollary 1.8 은 사영 p_X, p_Y 가 유도한 (p_X)_* × (p_Y)_* 가 π₁(X × Y, x₀ × y₀) 에서 π₁(X, x₀) × π₁(Y, y₀) 로 가는 동형사상이라고 진술한다. 이 항목의 사영 기호 p_X, p_Y 와 (3)의 Φ 는 그것과 같다. 출처의 증명은 X × Y 의 고리가 X 와 Y 의 고리 u, v 로 u × v 꼴이라는 것을 다른 강의록(General Topology, 2.63)에서 가져오고, 역준동형 [u] × [v] ↦ [u × v] 에 대해서는 잘 정의된다는 데 주의하라고만 적는다. 이 항목은 그 둘을 (1)과 (2)로 증명한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
위상공간은 [[topological-space]]의 것이고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이며, 곱집합 $X \times Y$ 위의 곱위상과 사영은 [[product-topology|두 공간의 곱위상]]의 것이다. 연속 경로와 상수 연속 경로는 [[continuous-path]]의 것이고, 경로 호모토피, 경로 호모토픽, 경로류 $[\gamma]$는 [[path-homotopy]]의 것이며, 닫힌 연속 경로와 기본군 $\pi_1(X, x_0)$은 [[fundamental-group]]의 것이다. 유도 준동형 $f_*$는 [[induced-homomorphism]]의 것이고, 군의 직곱 $G \times H$는 [[external-direct-product|두 군의 직곱]]의 것이며, 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다. 단일연결 공간은 [[simply-connected-space]]의 것이다. 아래에서 $X$, $Y$는 위상공간이고 $X \times Y$에는 곱위상을 준다.

**사영의 기호.** 기본군 $\pi_1$과 겹치지 않도록, 이 항목에서는 [[product-topology|두 공간의 곱위상]]의 사영 $\pi_1 : X \times Y \to X$와 $\pi_2 : X \times Y \to Y$를 각각 $p_X$, $p_Y$로 쓴다. 곧 $p_X(x, y) = x$이고 $p_Y(x, y) = y$이다.

**짝지은 연속 경로.** $\alpha$가 $X$의 연속 경로이고 $\beta$가 $Y$의 연속 경로일 때, $s \in [0, 1]$에서의 값이 $(\alpha(s), \beta(s))$인 함수 $[0, 1] \to X \times Y$를 $\alpha$와 $\beta$를 **짝지은 연속 경로**라 한다.

다음이 성립한다.

1. (곱공간의 연속 경로)
   - (i) 함수 $\gamma : [0, 1] \to X \times Y$가 $X \times Y$의 연속 경로인 것은 정확히 $p_X \circ \gamma$와 $p_Y \circ \gamma$가 각각 $X$와 $Y$의 연속 경로일 때이다. 이때 $\gamma$는 $p_X \circ \gamma$와 $p_Y \circ \gamma$를 짝지은 연속 경로이다.
   - (ii) $\alpha$가 $x$에서 $x'$으로 가는 $X$의 연속 경로이고 $\beta$가 $y$에서 $y'$으로 가는 $Y$의 연속 경로이면, $\alpha$와 $\beta$를 짝지은 연속 경로 $\omega$는 $(x, y)$에서 $(x', y')$으로 가는 $X \times Y$의 연속 경로이고, $p_X \circ \omega = \alpha$, $p_Y \circ \omega = \beta$이다.
2. (경로 호모토피) $\gamma$, $\delta$가 $(x, y)$에서 $(x', y')$으로 가는 $X \times Y$의 연속 경로이면, $\gamma$가 $\delta$와 경로 호모토픽인 것은 정확히 $p_X \circ \gamma$가 $X$에서 $p_X \circ \delta$와 경로 호모토픽이고 $p_Y \circ \gamma$가 $Y$에서 $p_Y \circ \delta$와 경로 호모토픽일 때이다. 이때 $F$가 $p_X \circ \gamma$에서 $p_X \circ \delta$로의, $G$가 $p_Y \circ \gamma$에서 $p_Y \circ \delta$로의 경로 호모토피이면, $(s, t)$에서의 값이 $(F(s, t), G(s, t))$인 함수가 $\gamma$에서 $\delta$로의 경로 호모토피이다.
3. (기본군) $x_0 \in X$, $y_0 \in Y$이고, $(p_X)_*$와 $(p_Y)_*$는 $(x_0, y_0)$에서의 유도 준동형이라 하자. 각 $a \in \pi_1(X \times Y, (x_0, y_0))$에서의 값이
   $$
   \Phi(a) = \bigl((p_X)_*(a), (p_Y)_*(a)\bigr)
   $$
   인 함수
   $$
   \begin{aligned}
   \Phi : {} &\pi_1(X \times Y, (x_0, y_0)) \\
   &\to \pi_1(X, x_0) \times \pi_1(Y, y_0)
   \end{aligned}
   $$
   는 동형사상이다. 그 역함수는 $([\alpha], [\beta])$를 $\alpha$와 $\beta$를 짝지은 연속 경로의 경로류로 보낸다. 따라서 $\pi_1(X \times Y, (x_0, y_0)) \cong \pi_1(X, x_0) \times \pi_1(Y, y_0)$이다.
4. (원소가 하나뿐인 경우) $x_0 \in X$, $y_0 \in Y$이면, $\pi_1(X \times Y, (x_0, y_0))$의 원소가 하나뿐인 것은 정확히 $\pi_1(X, x_0)$과 $\pi_1(Y, y_0)$의 원소가 각각 하나뿐일 때이다.
5. (단일연결)
   - (i) $X$와 $Y$가 단일연결 공간이면 $X \times Y$는 단일연결 공간이다.
   - (ii) $X \ne \emptyset$, $Y \ne \emptyset$이고 $X \times Y$가 단일연결 공간이면 $X$와 $Y$는 단일연결 공간이다.
:::

:::english
Topological spaces and continuity are as in the corresponding entries, and the product topology on $X \times Y$ and its projections as in the entry on the product topology of two spaces. Paths and constant paths are as in the entry on paths in a topological space; path homotopies, "path homotopic" and path classes $[\gamma]$ as in the entry on path homotopies; loops and the fundamental group $\pi_1(X, x_0)$ as in the entry on the fundamental group. Induced homomorphisms $f_*$ are as in the corresponding entry, the direct product $G \times H$ of groups as in the entry on direct products of two groups, and isomorphisms and $\cong$ as in the entry on group isomorphisms. Simply connected spaces are as in the corresponding entry. Below, $X$ and $Y$ are topological spaces and $X \times Y$ carries the product topology.

**Notation for projections.** To avoid a clash with the fundamental group $\pi_1$, this entry writes the projections $\pi_1 : X \times Y \to X$ and $\pi_2 : X \times Y \to Y$ of the product topology as $p_X$ and $p_Y$; that is, $p_X(x, y) = x$ and $p_Y(x, y) = y$.

**Paired paths.** If $\alpha$ is a path in $X$ and $\beta$ is a path in $Y$, the function $[0, 1] \to X \times Y$ whose value at $s \in [0, 1]$ is $(\alpha(s), \beta(s))$ is called the **paired path** of $\alpha$ and $\beta$.

The following hold.

1. (Paths in a product)
   - (i) A function $\gamma : [0, 1] \to X \times Y$ is a path in $X \times Y$ exactly when $p_X \circ \gamma$ and $p_Y \circ \gamma$ are paths in $X$ and $Y$ respectively. Then $\gamma$ is the paired path of $p_X \circ \gamma$ and $p_Y \circ \gamma$.
   - (ii) If $\alpha$ is a path in $X$ from $x$ to $x'$ and $\beta$ is a path in $Y$ from $y$ to $y'$, then the paired path $\omega$ of $\alpha$ and $\beta$ is a path in $X \times Y$ from $(x, y)$ to $(x', y')$, and $p_X \circ \omega = \alpha$, $p_Y \circ \omega = \beta$.
2. (Path homotopies) If $\gamma$, $\delta$ are paths in $X \times Y$ from $(x, y)$ to $(x', y')$, then $\gamma$ is path homotopic to $\delta$ exactly when $p_X \circ \gamma$ is path homotopic in $X$ to $p_X \circ \delta$ and $p_Y \circ \gamma$ is path homotopic in $Y$ to $p_Y \circ \delta$. In that case, if $F$ is a path homotopy from $p_X \circ \gamma$ to $p_X \circ \delta$ and $G$ one from $p_Y \circ \gamma$ to $p_Y \circ \delta$, then the function with value $(F(s, t), G(s, t))$ at $(s, t)$ is a path homotopy from $\gamma$ to $\delta$.
3. (Fundamental groups) Let $x_0 \in X$, $y_0 \in Y$, and let $(p_X)_*$ and $(p_Y)_*$ be the induced homomorphisms taken at $(x_0, y_0)$. The function
   $$
   \begin{aligned}
   \Phi : {} &\pi_1(X \times Y, (x_0, y_0)) \\
   &\to \pi_1(X, x_0) \times \pi_1(Y, y_0)
   \end{aligned}
   $$
   with value
   $$
   \Phi(a) = \bigl((p_X)_*(a), (p_Y)_*(a)\bigr)
   $$
   at each $a \in \pi_1(X \times Y, (x_0, y_0))$ is an isomorphism. Its inverse function sends $([\alpha], [\beta])$ to the path class of the paired path of $\alpha$ and $\beta$. Hence $\pi_1(X \times Y, (x_0, y_0)) \cong \pi_1(X, x_0) \times \pi_1(Y, y_0)$.
4. (One element) For $x_0 \in X$ and $y_0 \in Y$, $\pi_1(X \times Y, (x_0, y_0))$ has exactly one element exactly when each of $\pi_1(X, x_0)$ and $\pi_1(Y, y_0)$ has exactly one element.
5. (Simple connectedness)
   - (i) If $X$ and $Y$ are simply connected, then so is $X \times Y$.
   - (ii) If $X \ne \emptyset$, $Y \ne \emptyset$ and $X \times Y$ is simply connected, then $X$ and $Y$ are simply connected.
:::

## 직관

곱공간 $X \times Y$의 점은 $X$의 점과 $Y$의 점의 짝이므로, $X \times Y$ 안에서 움직이는 것은 $X$ 안에서의 움직임과 $Y$ 안에서의 움직임을 동시에 하는 것입니다. 곱위상은 두 성분이 모두 연속일 때 짝도 연속이 되게 하는 위상이므로, 연속 경로도 연속 경로의 짝이고 경로 호모토피도 경로 호모토피의 짝입니다. 그래서 곱공간에서 닫힌 연속 경로를 줄이는 일은 두 성분에서 따로 줄이는 일과 같고, 두 성분은 서로를 방해하지 않습니다. 이것이 기본군이 두 기본군의 직곱이 되는 까닭입니다.

이 동형사상은 두 사영이 유도하는 준동형을 짝지은 것입니다. 곱공간의 닫힌 연속 경로를 $X$ 쪽 그림자와 $Y$ 쪽 그림자로 나누면, 그 두 그림자의 경로류가 곧 원래 경로류를 정합니다. 한쪽이 공집합이면 곱공간도 공집합이어서 다른 쪽에 대해 아무것도 알려 주지 않으므로 (5)의 (ii)에는 두 공간이 공집합이 아니라는 가정이 붙습니다.

## 증명

:::idea
곱공간으로 가는 함수가 연속인 것은 두 성분이 연속일 때라는 것을 연속 경로와 경로 호모토피에 쓴다. 그러면 경로류가 두 성분의 경로류로 정해지고, 짝지은 연속 경로가 역함수를 준다.
:::

:::proof
아래에서 "곱사상 (4)의 (i)"처럼 쓴 것은 [[maps-into-a-product|곱공간으로 가는 사상]]의 번호이고, "경로 호모토피 (3)"은 [[path-homotopy]]의, "동치 (5)의 (ii)"는 [[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의, "기본군 (1)"은 [[fundamental-group]]의, "직곱 (5)"는 [[external-direct-product|두 군의 직곱]]의 번호이다. $[0, 1] \times [0, 1]$에는 곱위상을 준다.

**(1).** (i) 곱사상 (2)를 $Z = [0, 1]$, $f = \gamma$로 쓰면 $\gamma$가 연속인 것은 정확히 $p_X \circ \gamma$와 $p_Y \circ \gamma$가 연속일 때이다. $s \in [0, 1]$이면 $\gamma(s) = \bigl(p_X(\gamma(s)), p_Y(\gamma(s))\bigr)$이므로 $\gamma$는 두 함수를 짝지은 것이다.

(ii) 곱사상 (4)의 (i)을 $Z = [0, 1]$, $g_1 = \alpha$, $g_2 = \beta$로 쓰면 $\omega$는 연속이고 $p_X \circ \omega = \alpha$, $p_Y \circ \omega = \beta$이다. $\omega(0) = (\alpha(0), \beta(0)) = (x, y)$이고 $\omega(1) = (x', y')$이다.

**(2).** $\gamma$가 $\delta$와 경로 호모토픽이라 하자. 곱사상 (1)의 (i)에 의해 $p_X$와 $p_Y$는 연속이므로, 경로 호모토피 (3)에 의해 $p_X \circ \gamma$는 $p_X \circ \delta$와, $p_Y \circ \gamma$는 $p_Y \circ \delta$와 경로 호모토픽이다.

거꾸로 $F$가 $p_X \circ \gamma$에서 $p_X \circ \delta$로의, $G$가 $p_Y \circ \gamma$에서 $p_Y \circ \delta$로의 경로 호모토피라 하고, $H(s, t) = (F(s, t), G(s, t))$로 정한 함수 $H : [0, 1] \times [0, 1] \to X \times Y$를 보자. $F$, $G$는 연속이므로 곱사상 (4)의 (i)을 $Z = [0, 1] \times [0, 1]$로 쓰면 $H$는 연속이다. $s \in [0, 1]$이면 $H(s, 0) = (p_X(\gamma(s)), p_Y(\gamma(s))) = \gamma(s)$이고, 같은 방식으로 $H(s, 1) = \delta(s)$이다. $t \in [0, 1]$이면 $F$, $G$가 경로 호모토피이므로 $F(0, t) = x$, $G(0, t) = y$이고 $F(1, t) = x'$, $G(1, t) = y'$이어서 $H(0, t) = (x, y)$, $H(1, t) = (x', y')$이다. 따라서 $H$는 $\gamma$에서 $\delta$로의 경로 호모토피이다.

**(3).** 곱사상 (1)의 (i)에 의해 $p_X$, $p_Y$는 연속이고 $p_X(x_0, y_0) = x_0$, $p_Y(x_0, y_0) = y_0$이므로, [[induced-homomorphism]]의 (2)에 의해 $(p_X)_* : \pi_1(X \times Y, (x_0, y_0)) \to \pi_1(X, x_0)$과 $(p_Y)_*$는 준동형이다. 직곱 (5)에 의해 $\Phi$는 준동형이다.

단사: $a$, $b \in \pi_1(X \times Y, (x_0, y_0))$이고 $\Phi(a) = \Phi(b)$라 하자. 기본군 (1)에 의해 $\gamma \in a$, $\delta \in b$인 $(x_0, y_0)$에서의 닫힌 연속 경로가 있고 $a = [\gamma]$, $b = [\delta]$이다. $\Phi(a) = \Phi(b)$이면 $[p_X \circ \gamma] = [p_X \circ \delta]$이고 $[p_Y \circ \gamma] = [p_Y \circ \delta]$이므로, 동치 (5)의 (ii)에 의해 $p_X \circ \gamma$는 $p_X \circ \delta$와, $p_Y \circ \gamma$는 $p_Y \circ \delta$와 경로 호모토픽이다. (2)에 의해 $\gamma$는 $\delta$와 경로 호모토픽이고, 동치 (5)의 (ii)에 의해 $a = [\gamma] = [\delta] = b$이다.

전사: $(c, d) \in \pi_1(X, x_0) \times \pi_1(Y, y_0)$이라 하자. 기본군 (1)에 의해 $\alpha \in c$, $\beta \in d$인 $x_0$과 $y_0$에서의 닫힌 연속 경로가 있고 $c = [\alpha]$, $d = [\beta]$이다. (1)의 (ii)에 의해 $\alpha$와 $\beta$를 짝지은 연속 경로 $\omega$는 $(x_0, y_0)$에서의 닫힌 연속 경로이고, $\Phi([\omega]) = ([p_X \circ \omega], [p_Y \circ \omega]) = ([\alpha], [\beta]) = (c, d)$이다.

따라서 $\Phi$는 전단사인 준동형, 곧 [[group-isomorphism|군의 동형]]의 정의에 의해 동형사상이다. 전사의 계산이 $\Phi$의 역함수가 $([\alpha], [\beta])$를 짝지은 연속 경로의 경로류로 보낸다는 것을 보여 준다. 이 값은 $\alpha$, $\beta$를 경로류 안에서 어떻게 골라도 같은 원소 $\Phi^{-1}([\alpha], [\beta])$이다.

**(4).** $\Phi$가 전단사이므로 $\pi_1(X \times Y, (x_0, y_0))$의 원소가 하나뿐인 것은 정확히 직곱 $\pi_1(X, x_0) \times \pi_1(Y, y_0)$의 원소가 하나뿐일 때이다. 두 군 $G$, $H$는 항등원을 가지므로 공집합이 아니다. $G$와 $H$의 원소가 각각 하나뿐이면 $G \times H$의 원소는 하나뿐이다. 거꾸로 $G \times H$의 원소가 하나뿐이고 $g$, $g' \in G$이면, $H$의 항등원 $e'$에 대하여 $(g, e')$와 $(g', e')$는 $G \times H$의 원소이므로 같고, [[cartesian-product|순서쌍과 곱집합]]에 의해 $g = g'$이다. $H$도 같다.

**(5).** (i) [[product-of-path-connected-spaces|경로연결 공간의 곱]]의 (1)에 의해 $X \times Y$는 경로연결 공간이다. $X \times Y$의 점은 $(x_0, y_0)$ 꼴이고, $\pi_1(X, x_0)$과 $\pi_1(Y, y_0)$의 원소가 각각 하나뿐이므로 (4)에 의해 $\pi_1(X \times Y, (x_0, y_0))$의 원소도 하나뿐이다.

(ii) [[product-of-path-connected-spaces|경로연결 공간의 곱]]의 (2)에 의해 $X$와 $Y$는 경로연결 공간이다. $x_0 \in X$라 하자. $Y \ne \emptyset$이므로 점 $y_0 \in Y$가 있고, $\pi_1(X \times Y, (x_0, y_0))$의 원소가 하나뿐이므로 (4)에 의해 $\pi_1(X, x_0)$의 원소도 하나뿐이다. $Y$도 같다.
:::

## 예시와 반례

:::example[원기둥 𝕋 × ℝ]
$\mathbb{T}$는 [[circle-from-interval]]의 원이고 $\mathbb{R}$에는 보통 위상을 준다. (3)에 의해
$$
\begin{aligned}
&\pi_1(\mathbb{T} \times \mathbb{R}, (1, 0)) \\
&\quad \cong \pi_1(\mathbb{T}, 1) \times \pi_1(\mathbb{R}, 0)
\end{aligned}
$$
이다. [[fundamental-group-of-convex-sets|선분을 품는 집합의 기본군]]의 (3)의 (ii)와 (1)에 의해 $\pi_1(\mathbb{R}, 0) = \{[c]\}$이다($c$는 $0$의 상수 연속 경로). [[external-direct-product|두 군의 직곱]]의 (4)의 (i)에 의해 첫째 성분의 사영 $\pi_1(\mathbb{T}, 1) \times \{[c]\} \to \pi_1(\mathbb{T}, 1)$은 전사인 준동형이고 그 핵은 항등원 하나만의 집합이므로, [[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (3)에 의해 단사이기도 하여 동형사상이다. 그래서 $(p_{\mathbb{T}})_*$ 하나가 동형사상 $\pi_1(\mathbb{T} \times \mathbb{R}, (1, 0)) \to \pi_1(\mathbb{T}, 1)$이다. 원기둥의 닫힌 연속 경로는 높이 방향의 움직임을 모두 잊고 원 위의 그림자만으로 경로류가 정해진다.
:::

:::counterexample[한쪽이 공집합인 곱]
$X = \emptyset$이고 $Y = \{0, 1\}$에 이산위상을 주자. [[product-topology|두 공간의 곱위상]]의 (9)의 (i)에 의해 $X \times Y = \emptyset$이고, [[simply-connected-space]]의 (4)의 (i)에 의해 $X \times Y$는 단일연결 공간이다. 그러나 $Y$는 [[path-connected-space|경로연결 공간]]의 (4)의 (iii)에 의해 경로연결 공간이 아니므로 단일연결 공간이 아니다. 그래서 (5)의 (ii)에서 $X \ne \emptyset$, $Y \ne \emptyset$이라는 가정을 뺄 수 없다.
:::

## 확인 질문

:::check[$\mathbb{T} \times \mathbb{T}$에서 $s$를 $(e_0(s), e_0(s))$로 보내는 닫힌 연속 경로 $\gamma$의 경로류에 대해 $\Phi([\gamma])$는 무엇인가? $e_0$은 [[circle-from-interval]]의 것이다.]
이 항목의 $p_X$, $p_Y$에서 $X = Y = \mathbb{T}$로 둔 첫째 성분의 사영과 둘째 성분의 사영을 $\gamma$와 합성하면 둘 다 $e_0$이다. 따라서 $\Phi([\gamma]) = ([e_0], [e_0])$이다. (1)의 (i)에 의해 $\gamma$는 $e_0$과 $e_0$을 짝지은 연속 경로이고, $(1, 1)$에서의 닫힌 연속 경로이다.
:::

:::check[$Y = \{q\}$가 한 점 공간이면 $\pi_1(X \times Y, (x_0, q))$와 $\pi_1(X, x_0)$은 어떤 관계인가?]
동형이다. (3)에 의해 $\pi_1(X \times Y, (x_0, q)) \cong \pi_1(X, x_0) \times \pi_1(Y, q)$이고, [[simply-connected-space]]의 (4)의 (i)에 의해 $\pi_1(Y, q)$의 원소는 하나뿐이다. [[external-direct-product|두 군의 직곱]]의 (4)의 (iii)에 의해 $G \times \{e'\} \cong G$이므로 $\pi_1(X \times Y, (x_0, q)) \cong \pi_1(X, x_0)$이다. 위 원기둥의 예와 같이 직곱의 첫째 성분의 사영이 동형사상이므로, $(p_X)_*$ 하나가 동형사상이다.
:::
