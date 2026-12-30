---
title: 다항사상과 좌표환의 당김
title_en: Polynomial Maps and the Pullback on Coordinate Rings
aliases: [다항사상, 좌표환의 당김, 대수적 집합의 동형, 동형인 대수적 집합, polynomial map, regular map of affine varieties, morphism of affine varieties, pullback, isomorphism of algebraic sets]
kind: definition
field: algebraic-geometry
msc: ["14A10", "13A99"]
level: undergrad
summary: 좌표가 모두 다항함수인 두 대수적 집합 사이의 함수를 다항사상이라 한다. 다항사상마다 좌표환 사이의 준동형이 거꾸로 나오고, 이 대응은 전단사이다. 따라서 두 대수적 집합이 동형인 것은 좌표환이 동형인 것과 같다.
requires: [function, injective-surjective-bijective, inverse-function, field, ring-homomorphism, ideal, maximal-and-prime-ideals, algebraically-closed-field, polynomial-ring-in-several-variables, substitution-in-several-variables, algebraic-set, vanishing-ideal, finitely-generated-algebra, continuous-map, homeomorphism, zariski-topology, coordinate-ring-of-an-algebraic-set]
sources:
  - ref: chen-napkin
    loc: "Morphisms of varieties 장: Pulling back 절의 당김과 사상의 정의 (tex/alg-geom/quasi-proj.tex:55–78), 아핀 다양체의 사상은 다항식으로 주어진다는 정리와 증명 (161–185), The hyperbola effect 절의 쌍곡선의 예 (357–371), 장 끝의 문제 (430–436)"
    checked: original
    note: "출처는 복소수체 위에서 사상을, 정칙함수의 당김이 정칙함수인 연속함수로 정하고, 아핀 다양체 사이의 사상이 다항식 P₁, …, P_n 으로 주어진다는 것을 정리로 증명한다. 이 항목은 그 정리의 결론을 다항사상의 정의로 삼고 아무 체에서 말한다. 좌표함수를 당겨서 사상의 좌표를 얻는 출처의 방법을 (2)의 증명에서 쓴다. 출처는 당김을 f♯ 로 쓴다. 반례 '전단사인 다항사상이 동형사상이 아닌 경우'의 사상은 장 끝의 문제의 것이고, 반례 '다항사상의 상이 닫혀 있지 않은 경우'의 쌍곡선은 The hyperbola effect 절의 예와 같은 도형이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절 Remark 3.8 (p.11), 12절 각주 12.1 (p.53)"
    checked: original
    note: "Remark 3.8 은 Z(I) ⊆ ℂⁿ 과 Z(J) ⊆ ℂᵐ 이 동형인 것과 두 몫환 ℂ[x₁, …, x_n]/I, ℂ[x₁, …, x_m]/J 가 동형인 것이 같은 말이라고 증명 없이 적는다. 이 항목의 (4)이다. 각주 12.1 은 t 를 (t², t³) 으로 보내는 사상이 단사이지만 복소다양체의 매장이 아니라고 적는다. 반례 '전단사인 다항사상이 동형사상이 아닌 경우'와 같은 사상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[field|체]]이고 $n, m \ge 0$이라 하자. $V \subseteq k^n$과 $W \subseteq k^m$은 공집합이 아닌 [[algebraic-set|대수적 집합]]이다. 좌표환 $k[V]$, 좌표함수, $\mathbf{Z}_V$, $D_V$, $\mathfrak{m}_p$는 [[coordinate-ring-of-an-algebraic-set|좌표환]]의 것이고, $V$의 좌표함수를 $x_1, \dots, x_n$, $W$의 좌표함수를 $y_1, \dots, y_m$으로 쓴다. $k$-대수 준동형은 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 것이고, 위상은 [[zariski-topology|자리스키 위상]]의 부분공간 위상이다.

**다항사상.** 함수 $\varphi : V \to W$가 **다항사상**(polynomial map)인 것은 정확히, $\varphi_1, \dots, \varphi_m \in k[V]$가 있어 모든 $p \in V$에서
$$
\varphi(p) = (\varphi_1(p), \dots, \varphi_m(p))
$$
일 때이다. $\varphi_j = y_j \circ \varphi$를 $\varphi$의 $j$번째 좌표라 한다.

**당김.** $\varphi : V \to W$가 다항사상일 때 $g \in k[W]$에 합성 $g \circ \varphi$를 대응시키는 함수를 $\varphi^*$로 쓰고, $\varphi$가 주는 좌표환의 **당김**(pullback)이라 한다. (1)에 의해 $\varphi^* : k[W] \to k[V]$이다.

**동형.** 다항사상 $\varphi : V \to W$에 대하여 $\psi \circ \varphi$와 $\varphi \circ \psi$가 각각 $V$와 $W$의 항등함수인 다항사상 $\psi : W \to V$가 있으면 $\varphi$를 **동형사상**(isomorphism)이라 한다. 동형사상 $V \to W$가 있으면 $V$와 $W$가 **동형**이라 하고 $V \cong W$로 쓴다.

다음이 성립한다. (5)의 마지막 문장에서만 $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라고 가정한다.

1. (연속과 당김) $\varphi : V \to W$가 다항사상이라 하자. $\varphi^*$는 $k[W]$에서 $k[V]$로의 $k$-대수 준동형이고, $f$가 $k$ 위의 $m$변수 다항식이면 $\varphi^*(f|_W) = f(\varphi_1, \dots, \varphi_m)$이다. $S \subseteq k[W]$와 $h \in k[W]$에 대하여
   $$
   \begin{aligned}
   \varphi^{-1}(\mathbf{Z}_W(S)) &= \mathbf{Z}_V(\varphi^*(S)), \\
   \varphi^{-1}(D_W(h)) &= D_V(\varphi^*(h))
   \end{aligned}
   $$
   이다. 특히 $\varphi$는 [[continuous-map|연속]]이다.
2. (사상과 준동형) $\varphi$에 $\varphi^*$를 대응시키는 함수는 다항사상 $V \to W$ 전체에서 $k$-대수 준동형 $k[W] \to k[V]$ 전체로 가는 전단사이다. 준동형 $\theta : k[W] \to k[V]$에 대응하는 다항사상의 좌표는 $\theta(y_1), \dots, \theta(y_m)$이다.
3. (합성) $\varphi : V \to W$와 $\psi : W \to U$가 다항사상이면 $\psi \circ \varphi : V \to U$도 다항사상이고 $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$이다. 항등함수 $V \to V$는 다항사상이고 그 당김은 $k[V]$의 항등함수이다.
4. (동형) 다항사상 $\varphi : V \to W$가 동형사상인 것은 정확히 $\varphi^*$가 전단사일 때이다. $V \cong W$인 것은 정확히 $k[V]$와 $k[W]$가 $k$-대수로 동형일 때이다. 동형사상은 [[homeomorphism|위상동형사상]]이다.
5. (점) $\varphi : V \to W$가 다항사상이고 $p \in V$, $q \in W$이면, $\varphi(p) = q$인 것은 정확히 $(\varphi^*)^{-1}(\mathfrak{m}_p) = \mathfrak{m}_q$일 때이다. $k$가 대수적으로 닫혀 있으면 $k[V]$의 모든 극대 아이디얼 $M$에서 $(\varphi^*)^{-1}(M)$은 $k[W]$의 극대 아이디얼이다.
6. (함수와 제한) 다항사상 $V \to k^1$은 정확히 $k[V]$의 원소이다. $V' \subseteq V$가 공집합이 아닌 닫힌집합이면 포함함수 $V' \to V$는 다항사상이고 그 당김은 제한 $k[V] \to k[V']$이다. $\varphi : V \to W$가 다항사상이고 $W' \subseteq W$가 $\varphi(V') \subseteq W'$인 닫힌집합이면, $\varphi$를 $V'$에서 $W'$으로의 함수로 본 것도 다항사상이다.
:::

:::english
Let $k$ be a field and let $n, m \ge 0$. Let $V \subseteq k^n$ and $W \subseteq k^m$ be nonempty algebraic sets. The coordinate ring $k[V]$, the coordinate functions, $\mathbf{Z}_V$, $D_V$ and $\mathfrak{m}_p$ are those of the item on the coordinate ring; we write $x_1, \dots, x_n$ for the coordinate functions of $V$ and $y_1, \dots, y_m$ for those of $W$. A $k$-algebra homomorphism is that of the item on finitely generated algebras, and the topology is the subspace topology of the Zariski topology.

**Polynomial maps.** A function $\varphi : V \to W$ is a **polynomial map** if and only if there are $\varphi_1, \dots, \varphi_m \in k[V]$ such that
$$
\varphi(p) = (\varphi_1(p), \dots, \varphi_m(p))
$$
for all $p \in V$. We call $\varphi_j = y_j \circ \varphi$ the $j$th coordinate of $\varphi$.

**The pullback.** When $\varphi : V \to W$ is a polynomial map, we write $\varphi^*$ for the function sending $g \in k[W]$ to the composition $g \circ \varphi$, and call it the **pullback** on coordinate rings given by $\varphi$. By (1), $\varphi^* : k[W] \to k[V]$.

**Isomorphisms.** A polynomial map $\varphi : V \to W$ is called an **isomorphism** if there is a polynomial map $\psi : W \to V$ such that $\psi \circ \varphi$ and $\varphi \circ \psi$ are the identity functions of $V$ and $W$. If there is an isomorphism $V \to W$, we say that $V$ and $W$ are **isomorphic** and write $V \cong W$.

The following hold. Only in the last sentence of (5) do we assume that $k$ is an algebraically closed field.

1. (Continuity and pullback) Let $\varphi : V \to W$ be a polynomial map. Then $\varphi^*$ is a $k$-algebra homomorphism from $k[W]$ to $k[V]$, and $\varphi^*(f|_W) = f(\varphi_1, \dots, \varphi_m)$ for every polynomial $f$ over $k$ in $m$ variables. For $S \subseteq k[W]$ and $h \in k[W]$ we have
   $$
   \begin{aligned}
   \varphi^{-1}(\mathbf{Z}_W(S)) &= \mathbf{Z}_V(\varphi^*(S)), \\
   \varphi^{-1}(D_W(h)) &= D_V(\varphi^*(h)).
   \end{aligned}
   $$
   In particular, $\varphi$ is continuous.
2. (Maps and homomorphisms) The function sending $\varphi$ to $\varphi^*$ is a bijection from the set of polynomial maps $V \to W$ to the set of $k$-algebra homomorphisms $k[W] \to k[V]$. The polynomial map corresponding to a homomorphism $\theta : k[W] \to k[V]$ has coordinates $\theta(y_1), \dots, \theta(y_m)$.
3. (Composition) If $\varphi : V \to W$ and $\psi : W \to U$ are polynomial maps, then $\psi \circ \varphi : V \to U$ is a polynomial map and $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$. The identity function $V \to V$ is a polynomial map, and its pullback is the identity function of $k[V]$.
4. (Isomorphism) A polynomial map $\varphi : V \to W$ is an isomorphism if and only if $\varphi^*$ is bijective. We have $V \cong W$ if and only if $k[V]$ and $k[W]$ are isomorphic as $k$-algebras. An isomorphism is a homeomorphism.
5. (Points) If $\varphi : V \to W$ is a polynomial map, $p \in V$ and $q \in W$, then $\varphi(p) = q$ if and only if $(\varphi^*)^{-1}(\mathfrak{m}_p) = \mathfrak{m}_q$. If $k$ is algebraically closed, then $(\varphi^*)^{-1}(M)$ is a maximal ideal of $k[W]$ for every maximal ideal $M$ of $k[V]$.
6. (Functions and restrictions) The polynomial maps $V \to k^1$ are exactly the elements of $k[V]$. If $V' \subseteq V$ is a nonempty closed subset, then the inclusion $V' \to V$ is a polynomial map whose pullback is the restriction $k[V] \to k[V']$. If $\varphi : V \to W$ is a polynomial map and $W' \subseteq W$ is a closed subset with $\varphi(V') \subseteq W'$, then $\varphi$ regarded as a function from $V'$ to $W'$ is also a polynomial map.
:::

## 직관

외국 돈으로 적힌 가격표를 우리 돈으로 읽는 일을 생각해 봅시다. 물건을 저쪽 가게로 보내는 규칙이 있으면, 저쪽 가게의 가격표를 이쪽 물건에 붙일 수 있습니다. 이쪽 물건의 가격은 그 물건을 보낸 자리에 붙은 가격입니다. 물건은 이쪽에서 저쪽으로 가지만 가격표는 저쪽에서 이쪽으로 옵니다. 당김 $\varphi^*$가 거꾸로 가는 까닭이 이것입니다.

(2)가 말하는 것은 가격표의 이동만 알아도 물건의 이동을 되찾을 수 있다는 사실입니다. $W$의 점은 좌표 $y_1, \dots, y_m$의 값으로 정해지므로, 이 $m$개의 함수가 $V$의 어떤 함수로 당겨지는지만 알면 됩니다. 이때 도착한 점이 정말 $W$에 있는지가 문제인데, $W$에서 $0$인 다항식은 $k[W]$에서 $0$이고 준동형은 $0$을 $0$으로 보내므로 저절로 해결됩니다.

그래서 대수적 집합이 어떤 공간 안에 어떻게 놓여 있는지는 중요하지 않습니다. 좌표환이 같으면 같은 도형입니다.

## 성질의 증명

:::proof
$k$ 위의 $n$변수와 $m$변수의 [[polynomial-ring-in-several-variables|다항식환]]을 $P$와 $Q$로 쓴다. $k[V]$의 원소 $g_1, \dots, g_m$과 $f \in Q$, $p \in V$에 대하여
$$
\begin{aligned}
&f(g_1, \dots, g_m)(p) \\
&\quad = f(g_1(p), \dots, g_m(p))
\end{aligned}
$$
이다. $k[V]$에서 $p$에서의 값을 읽는 함수가 $k$-대수 준동형 $k[V] \to k$이기 때문이다([[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (1)). $(\dagger)$

**1의 증명.** $g = f|_W \in k[W]$이고 $p \in V$이면 $(\dagger)$에 의해
$$
\begin{aligned}
g(\varphi(p)) &= f(\varphi_1(p), \dots, \varphi_m(p)) \\
&= f(\varphi_1, \dots, \varphi_m)(p)
\end{aligned}
$$
이므로 $\varphi^*(g) = f(\varphi_1, \dots, \varphi_m) \in k[V]$이다. 두 함수의 합과 곱은 점마다 정하므로 $\varphi^*$는 합과 곱을 지키고, 상수 함수를 같은 값의 상수 함수로 보낸다. 곧 $\varphi^*$는 $k$-대수 준동형이다. $\varphi(p) \in \mathbf{Z}_W(S)$인 것은 모든 $g \in S$에서 $\varphi^*(g)(p) = g(\varphi(p)) = 0$이라는 말이고, $\varphi(p) \in D_W(h)$인 것은 $\varphi^*(h)(p) \ne 0$이라는 말이다. $W$의 닫힌집합은 모두 $\mathbf{Z}_W(S)$ 꼴이고 $\mathbf{Z}_V(\varphi^*(S))$는 $V$의 닫힌집합이므로([[coordinate-ring-of-an-algebraic-set|좌표환]]의 (3)의 (i)) $\varphi$는 연속이다. 여기서 $\varphi^*(S)$의 공통 영점은 $\varphi^*(S)$를 품는 가장 작은 아이디얼의 공통 영점과 같다.

**2의 증명.** $\varphi_j = \varphi^*(y_j)$이므로 $\varphi$는 $\varphi^*$로 정해진다. 곧 단사이다. $\theta : k[W] \to k[V]$가 $k$-대수 준동형이라 하고 $\varphi_j = \theta(y_j)$라 하자. $f \in Q$이면 준동형은 다항식의 대입을 보존하므로(가환환 위의 유한생성 대수의 (1))
$$
\begin{aligned}
f(\varphi_1, \dots, \varphi_m) &= \theta(f(y_1, \dots, y_m)) \\
&= \theta(f|_W)
\end{aligned}
$$
이다. 마지막 등식은 좌표환의 (1)이다. $f \in \operatorname{Van}(W)$이면 $f|_W = 0$이므로 $f(\varphi_1, \dots, \varphi_m) = 0$이고, $(\dagger)$에 의해 모든 $p \in V$에서 $f(\varphi_1(p), \dots, \varphi_m(p)) = 0$이다. 그러므로 점 $(\varphi_1(p), \dots, \varphi_m(p))$은 $\mathbf{Z}(\operatorname{Van}(W)) = W$에 속하고([[vanishing-ideal|점집합의 소멸 아이디얼]]의 (3)), 이 점을 $p$에 대응시키는 함수 $\varphi : V \to W$는 다항사상이다. (1)과 위의 등식에서 $\varphi^*(f|_W) = \theta(f|_W)$이므로 $\varphi^* = \theta$이다.

**3의 증명.** $\psi$의 $l$번째 좌표가 $\psi_l \in k[W]$이면 $\psi \circ \varphi$의 $l$번째 좌표는 $\psi_l \circ \varphi = \varphi^*(\psi_l) \in k[V]$이므로 $\psi \circ \varphi$는 다항사상이다. $g \in k[U]$이면 $g \circ (\psi \circ \varphi) = (g \circ \psi) \circ \varphi$이므로 $(\psi \circ \varphi)^*(g) = \varphi^*(\psi^*(g))$이다. 항등함수의 좌표는 $x_1, \dots, x_n$이고, $g$와 항등함수의 합성은 $g$이다.

**4의 증명.** $\varphi$가 동형사상이고 $\psi$가 정의의 것이면 (3)에 의해 $\varphi^* \circ \psi^*$와 $\psi^* \circ \varphi^*$는 항등함수이므로 $\varphi^*$는 전단사이다. 거꾸로 $\varphi^*$가 전단사이면 그 역함수도 $k$-대수 준동형 $k[V] \to k[W]$이므로, (2)에 의해 $\psi^* = (\varphi^*)^{-1}$인 다항사상 $\psi : W \to V$가 있다. (3)에 의해 $(\psi \circ \varphi)^* = \varphi^* \circ \psi^*$는 항등함수의 당김과 같고, (2)의 단사성에 의해 $\psi \circ \varphi$는 $V$의 항등함수이다. $\varphi \circ \psi$도 같다. 둘째 문장의 한 방향은 첫 문장에서 나온다. 거꾸로 $k$-대수 동형사상 $\theta : k[W] \to k[V]$가 있으면 $\theta = \varphi^*$인 $\varphi$가 있고((2)) $\varphi$는 동형사상이다. $\varphi$와 $\psi$가 모두 연속이므로((1)) 동형사상은 위상동형사상이다([[homeomorphism|위상동형사상]]의 (5)).

**5의 증명.** $g \in k[W]$에 대하여 $\varphi^*(g) \in \mathfrak{m}_p$인 것은 $g(\varphi(p)) = 0$이라는 말이므로
$$
(\varphi^*)^{-1}(\mathfrak{m}_p) = \mathfrak{m}_{\varphi(p)}
$$
이다. $\mathfrak{m}_q = \mathfrak{m}_{q'}$이면 $q$의 $j$번째 좌표 $q_j$에 대하여 $y_j - q_j \in \mathfrak{m}_{q'}$이므로 $q$와 $q'$의 좌표가 모두 같고 $q = q'$이다. 따라서 첫 문장이 성립한다. $k$가 대수적으로 닫혀 있으면 $M = \mathfrak{m}_p$인 $p \in V$가 있고, $\mathfrak{m}_{\varphi(p)}$는 극대 아이디얼이다(좌표환의 (5)의 (iii)).

**6의 증명.** 첫 문장은 정의이다. 포함함수의 좌표는 $x_1, \dots, x_n$을 $V'$으로 제한한 것이고 이것은 $k[V']$의 원소이다(좌표환의 (4)). $g \in k[V]$와 포함함수의 합성은 $g|_{V'}$이다. $\varphi$를 $V'$에서 $W'$으로의 함수로 본 것의 좌표는 $\varphi_j|_{V'} \in k[V']$이다.
:::

## 예시와 반례

:::example[포물선은 직선과 동형이다]
$V = k^1$이고 $W = \mathbf{Z}(Y - X^2) \subseteq k^2$이라 합시다. $t$를 $(t, t^2)$으로 보내는 함수 $\varphi : k^1 \to W$와 $(a, b)$를 $a$로 보내는 함수 $\psi : W \to k^1$은 모두 다항사상이고, $W$의 점은 $(a, a^2)$이므로 두 합성은 항등함수입니다. $W$의 좌표함수를 $x$, $y$라 하면 $\varphi^*(x) = x_1$, $\varphi^*(y) = x_1^2$입니다.
:::

:::example[준동형에서 사상 되찾기]
$k$가 무한집합일 때 $k[k^2] = k[X, Y]$에서 $k[k^1] = k[T]$로 가는 $k$-대수 준동형 $\theta$가 $\theta(X) = T^2$, $\theta(Y) = T^2 - 1$이라 합시다. (2)에 의해 대응하는 다항사상은 $t$를 $(t^2, t^2 - 1)$로 보냅니다. $X - Y - 1$은 $\theta$에 의해 $0$이 되고, 실제로 상은 직선 $\mathbf{Z}(X - Y - 1)$에 들어갑니다.
:::

:::counterexample[전단사인 다항사상이 동형사상이 아닌 경우]
$k$가 무한집합이고 $W = \mathbf{Z}(Y^2 - X^3)$이라 합시다. $t$를 $(t^2, t^3)$으로 보내는 함수 $\varphi : k^1 \to W$는 다항사상이고 전단사입니다. 그러나 $f(x, y) \in k[W]$의 당김은 $f(T^2, T^3)$이고 여기에는 $1$차항이 없으므로 $\varphi^*$의 상에 $T$가 없습니다. (4)에 의해 $\varphi$는 동형사상이 아닙니다. 역함수는 원점이 아닌 점 $(a, b)$에서 $ba^{-1}$이지만 이 함수는 $k[W]$에 속하지 않습니다.
:::

:::counterexample[다항사상의 상이 닫혀 있지 않은 경우]
$k$가 무한집합이고 $W = \mathbf{Z}(XY - 1) \subseteq k^2$이면 $(a, b)$를 $a$로 보내는 다항사상 $W \to k^1$의 상은 $k^1$에서 원점을 뺀 것입니다. (1)이 말하는 것은 닫힌집합의 역상이 닫힌집합이라는 것이고, 상에 대해서는 말하지 않습니다.
:::

## 확인 질문

:::check[V 가 한 점 집합이면 V 에서 W 로의 다항사상은 어떤 것이 있는가?]
$W$의 점마다 하나씩 있습니다. $k[V] = k$이므로 좌표는 상수이고, 모든 상수를 쓸 수 있습니다. (2)로 보면 $k$-대수 준동형 $k[W] \to k$가 $W$의 점과 하나씩 짝지어진다는 말입니다.
:::

:::check[당김 φ^* 가 전사이면 φ 는 단사인가?]
단사입니다. $\varphi(p) = \varphi(p')$이면 모든 $g \in k[W]$에서 $\varphi^*(g)$의 $p$와 $p'$에서의 값이 같습니다. $\varphi^*$가 전사이면 좌표함수 $x_1, \dots, x_n$의 값도 같으므로 $p = p'$입니다.
:::
