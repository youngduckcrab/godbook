---
title: 브라우어 고정점 정리
title_en: Brouwer Fixed Point Theorem
aliases: [n차원 브라우어 고정점 정리, 닫힌 공의 고정점 정리, Brouwer's fixed-point theorem]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55M20", "54H25"]
level: undergrad
summary: n 이 자연수일 때 ℝⁿ 의 닫힌 단위 공에서 자기 자신으로 가는 연속함수는 고정점을 갖는다. 닫힌 단위 공과 위상동형인 공간과 그 수축에서도 그렇다. n 이 1 인 경우는 닫힌구간의 경우와, n 이 2 인 경우는 복소평면의 닫힌 원판에 관한 2차원 정리와 같은 말이다.
requires: [open-ball, unit-sphere-in-rn, sphere-is-not-a-retract-of-ball, contraction-mapping, banach-fixed-point-theorem, retraction, homeomorphism, homotopy-of-maps, homotopy-is-an-equivalence-relation, composition-of-continuous-maps, subspace-topology, subspace-and-continuity, maps-into-a-product, max-metric-and-product-topology, euclidean-metric-on-rn, continuity-of-maps-into-rn, norm-in-inner-product-space, interval, intermediate-value-theorem, continuity-agrees-with-analysis, continuity-of-sum-and-product, absolute-value, plane-and-complex-plane, brouwer-fixed-point-theorem-dim-2]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.31 과 그 증명, p.68; Definition 4.1.32, Theorem 4.1.33, p.69"
    checked: original
    note: "(1)과 그 증명의 근거이다. 출처는 연속함수 φ : B^n → B^n 이 고정점을 갖는다고 진술한다. 고정점이 없다고 하고 h(x) = (x − φ(x))/||x − φ(x)|| 의 구면으로의 제한 f 를 두 가지로 본다. f 는 공으로 연장되므로 사상도가 0 이고, H(u, t) = (u − tφ(u))/||u − tφ(u)|| 가 f 와 항등함수 사이의 호모토피이므로 사상도가 1 이라는 것이 어긋난다. 이 항목은 같은 두 가지를 사상도 없이 말한다. 곧 f 가 상수함수와 호모토픽하고 항등함수와도 호모토픽하다는 것에서 구면의 항등함수가 상수함수와 호모토픽하다는 어긋남을 얻는다. 반례 '구면에서 반대쪽 점으로 보내는 함수' 는 Definition 4.1.32 의 대척점을 주는 함수이고, Theorem 4.1.33 은 S^n 의 자기 사상의 사상도가 이 함수의 사상도 (−1)^{n+1} 과 다르면 고정점이 있다고 적는다."
  - ref: ivanov-alexander-sperner
    loc: "5. Brouwer's fixed-point theorem 절, Brouwer's fixed-point theorem 과 그 증명, p.21; A proof of Brouwer's fixed-point theorem by KKM argument, p.22"
    checked: original
    note: "출처는 단체 δ 에 대하여 연속함수 δ → δ 가 고정점을 갖는다고 진술하고, 단체가 공과 위상동형이라는 것으로 공의 경우에 옮긴다. 고정점이 없는 f 가 있으면 f(x) 에서 x 로 가는 반직선이 구면과 만나는 점으로 수축사상을 정해 어긋남을 얻는다. 이 항목의 증명은 만나는 점을 쓰지 않는다. p.22 에는 무게중심 좌표와 KKM 정리로 하는 다른 증명도 있다."
  - ref: bjorner-brouwer
    loc: "1.2절, Theorem 1.4 와 그 증명과 그 뒤 문단, p.8; 1장 연습문제 1, 2, p.12; 4.1절, Theorem 4.2 와 그 뒤의 문장, p.40"
    checked: original
    note: "출처 Theorem 1.4 는 공의 자기 사상, 공에서 구면으로 가는 함수, 구면의 영호모토픽한 자기 사상이 각각 고정점을 갖는다는 세 진술이 동치이고 참이라고 적는다. 뒤 문단은 공과 위상동형인 정의역의 자기 사상에도 정리가 적용된다고 적는다((2)의 근거). 연습문제 1 은 저은 커피의 표면에 속도가 0 인 점이 있음을, 연습문제 2 는 구겨서 공책 위에 놓은 종이에 처음 자리 바로 위에 놓인 점이 있음을 보이게 한다. 확인 질문 '고정점은 하나뿐인가?' 는 연습문제 2 의 둘째 물음(그런 점이 정확히 둘일 수 있는가)과 관계있다. Theorem 4.2 는 레프셰츠 고정점 정리이고, 뒤의 문장은 공을 삼각분할한 복합체의 경우가 브라우어 고정점 정리라고 적는다."
  - ref: lebl-basic-analysis
    loc: "3.3절 Extreme and intermediate value theorems, 3.3.3소절 Exercises, Exercise 3.3.10, p.137"
    checked: original
    note: "(4)의 구간의 경우와 관계있다. 출처는 연속함수 f : [0, 1] → [0, 1] 이 고정점을 갖는다는 것을 증명하게 한다."
  - ref: moller-fundamental-group-covering-spaces
    loc: "3절 The fundamental group of the circle, spheres, and lense spaces, 3.4 Applications of π₁(S¹), Theorem 3.6 의 (2), p.9"
    checked: original
    note: "(5)의 원판의 경우이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이다. $C(p, r)$는 [[open-ball|열린 공]]에서 정한 $\mathbb{R}^n$의 닫힌 공 $\{x \in \mathbb{R}^n : \lVert x - p \rVert \le r\}$이고, $\mathbb{R}^n$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]의 위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 함수 $f : X \to X$의 고정점은 [[contraction-mapping|축소 사상과 고정점]]에서와 같이 $f(x) = x$인 $x \in X$이고, 여기서는 $X$가 위상공간일 때도 같은 말을 쓴다. 위상동형은 [[homeomorphism|위상동형사상]]의 것이고, 수축은 [[retraction|수축사상]]의 것이다.

1. (단위 공) $\varphi : C(0, 1) \to C(0, 1)$이 연속이면 $\varphi$는 고정점을 갖는다. 곧 $\varphi(x) = x$인 $x \in C(0, 1)$이 있다.
2. (공과 위상동형인 공간) $X$가 $C(0, 1)$과 위상동형인 위상공간이고 $\varphi : X \to X$가 연속이면 $\varphi$는 고정점을 갖는다. 특히 $p \in \mathbb{R}^n$이고 $r > 0$이면 연속함수 $C(p, r) \to C(p, r)$는 고정점을 갖는다.
3. (수축) $X$가 $C(0, 1)$과 위상동형인 위상공간이고 $A$가 $X$의 수축이며 $\varphi : A \to A$가 연속이면 $\varphi$는 고정점을 갖는다.
4. ($n = 1$) $n = 1$이면 $x$를 $x_1$로 보내는 함수 $C(0, 1) \to [-1, 1]$([[interval|구간]]의 닫힌구간)은 위상동형사상이고, (1)은 "연속함수 $f : [-1, 1] \to [-1, 1]$은 $f(c) = c$인 $c \in [-1, 1]$을 갖는다"와 같은 말이다. 이 진술은 [[intermediate-value-theorem|사잇값 정리]]로도 증명된다.
5. ($n = 2$) $n = 2$이면 (1)은 [[brouwer-fixed-point-theorem-dim-2|2차원 브라우어 고정점 정리]]의 (1)과 같은 말이다. 더 자세히, $D = \{z \in \mathbb{C} : |z| \le 1\}$이고 $\varpi : C(0, 1) \to D$가 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 사상의 제한이라 하면, $\varpi$는 위상동형사상이고, $\varphi : C(0, 1) \to C(0, 1)$이 연속인 것은 정확히 $h = \varpi \circ \varphi \circ \varpi^{-1} : D \to D$가 연속일 때이며, $x$가 $\varphi$의 고정점인 것은 정확히 $\varpi(x)$가 $h$의 고정점일 때이다.
:::

:::english
Let $n \ge 1$ be an integer, let $C(p, r) = \{x \in \mathbb{R}^n : \lVert x - p \rVert \le r\}$, and give $\mathbb{R}^n$ the topology of the Euclidean metric and its subsets the subspace topology. A fixed point of a function $f : X \to X$ is a point $x \in X$ with $f(x) = x$.

1. (Unit ball) Every continuous $\varphi : C(0, 1) \to C(0, 1)$ has a fixed point: there is $x \in C(0, 1)$ with $\varphi(x) = x$.
2. (Spaces homeomorphic to the ball) If $X$ is a topological space homeomorphic to $C(0, 1)$, then every continuous $\varphi : X \to X$ has a fixed point. In particular, for $p \in \mathbb{R}^n$ and $r > 0$, every continuous map $C(p, r) \to C(p, r)$ has a fixed point.
3. (Retracts) If $X$ is a topological space homeomorphic to $C(0, 1)$ and $A$ is a retract of $X$, then every continuous $\varphi : A \to A$ has a fixed point.
4. ($n = 1$) If $n = 1$, the function $C(0, 1) \to [-1, 1]$ sending $x$ to $x_1$ is a homeomorphism, and (1) says the same as "every continuous $f : [-1, 1] \to [-1, 1]$ has some $c \in [-1, 1]$ with $f(c) = c$". This statement can also be proved by the intermediate value theorem.
5. ($n = 2$) If $n = 2$, then (1) says the same as (1) of the two-dimensional Brouwer fixed point theorem. In detail, let $D = \{z \in \mathbb{C} : |z| \le 1\}$ and let $\varpi : C(0, 1) \to D$ be the restriction of the map $x \mapsto x_1 + x_2 i$. Then $\varpi$ is a homeomorphism; $\varphi : C(0, 1) \to C(0, 1)$ is continuous exactly when $h = \varpi \circ \varphi \circ \varpi^{-1} : D \to D$ is; and $x$ is a fixed point of $\varphi$ exactly when $\varpi(x)$ is a fixed point of $h$.
:::

## 직관

고정점이 없으면 공의 모든 점 $x$에서 $\varphi(x)$에서 $x$로 가는 방향이 정해집니다. 그 방향을 길이 $1$인 벡터 $F(x)$로 적으면 $F$는 공에서 구면으로 가는 연속함수입니다. $F$를 구면 위에서만 보면 서로 어긋나는 두 가지를 알 수 있습니다.

한편으로 $F$는 공 전체에서 정해져 있으므로, 구면을 공 안에서 한 점으로 줄여 가면 $F$의 구면으로의 제한은 상수함수로 이어집니다. 다른 한편으로 구면의 점 $x$에서 $\varphi(x)$를 $t\varphi(x)$로 줄여 원점까지 끌고 가면 방향 $x - t\varphi(x)$는 $x$ 자신으로 이어집니다. 이때 방향이 사라지지 않는 까닭은, $t < 1$이면 $t\varphi(x)$가 구면에 닿지 못하고 $t = 1$이면 고정점이 없다는 가정이 있기 때문입니다. 두 가지를 이으면 구면의 항등함수가 상수함수로 이어지는데, 그것은 [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (1)에 의해 되지 않습니다.

이 정리는 고정점이 있다는 것만 말합니다. 어디에 있는지, 몇 개인지, 어떻게 찾는지는 말하지 않습니다. $\varphi$가 축소 사상이면 [[banach-fixed-point-theorem|바나흐 고정점 정리]]가 하나뿐인 고정점과 그것으로 수렴하는 수열을 주지만, 여기서는 $\varphi$가 연속이라는 것만 가정합니다.

## 증명

:::idea
(1)은 고정점이 없다고 하고 $F(x) = \rho(x - \varphi(x))$의 구면으로의 제한을 상수함수와도 항등함수와도 호모토피로 잇는다. (2)는 위상동형사상으로, (3)은 수축사상과 포함함수로 함수를 옮겨 앞의 것을 쓴다. (4)와 (5)는 좌표를 옮기는 위상동형사상이 고정점을 고정점으로 보낸다는 것이다.
:::

:::hint
구면의 점 $x$와 $t \in [0, 1]$에서 $x - t\varphi(x) = 0$이면 $\lVert x \rVert = t\lVert \varphi(x) \rVert$이다. $t < 1$인 경우와 $t = 1$인 경우를 나누어 본다.
:::

:::hint
$\rho(x - t\varphi(x))$는 $t = 0$과 $t = 1$에서 어떤 함수인가?
:::

:::proof
$\mathbb{S}^{n-1}$과 $\rho : \mathbb{R}^n - \{0\} \to \mathbb{S}^{n-1}$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]에서 $n$ 자리에 $n - 1$을 둔 것이다. 그 항목의 (2)에 의해 $\rho$는 연속이고 $x \in \mathbb{S}^{n-1}$이면 $\rho(x) = x$이다.

**(1)** $\varphi$가 고정점을 갖지 않는다고 하자. 모든 $x \in C(0, 1)$에서 $x - \varphi(x) \ne 0$이므로
$$
F(x) = \rho(x - \varphi(x))
$$
로 $F : C(0, 1) \to \mathbb{S}^{n-1}$을 정할 수 있다. $\varphi$를 $\mathbb{R}^n$으로의 함수로 본 것은 연속이므로([[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)) $x$에서의 값이 $x - \varphi(x)$인 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (3)에 의해 $\mathbb{R}^n$으로의 함수로서, 따라서 $\mathbb{R}^n - \{0\}$으로의 함수로서 연속이고, $F$는 연속함수의 합성으로 연속이다([[composition-of-continuous-maps|연속함수의 합성 (위상공간)]]의 (1)). $f = F|_{\mathbb{S}^{n-1}} : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$이라 하자.

첫째, [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (2)에 의해 $f$는 영호모토픽이다. 곧 [[homotopy-of-maps|연속사상의 호모토피]]의 뜻에서 $f$는 어떤 상수함수 $\mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$과 호모토픽하다.

둘째, $x \in \mathbb{S}^{n-1}$이고 $t \in [0, 1]$이면 $x - t\varphi(x) \ne 0$이다. $t < 1$이면 $\lVert \varphi(x) \rVert \le 1$이므로
$$
\begin{aligned}
\lVert t\varphi(x) \rVert &= t \lVert \varphi(x) \rVert \\
&\le t < 1 = \lVert x \rVert
\end{aligned}
$$
이어서 $t\varphi(x) \ne x$이고([[norm-in-inner-product-space|내적공간의 노름]]의 (3)), $t = 1$이면 $\varphi(x) \ne x$이기 때문이다. 따라서
$$
G(x, t) = \rho(x - t\varphi(x))
$$
로 $G : \mathbb{S}^{n-1} \times [0, 1] \to \mathbb{S}^{n-1}$을 정할 수 있다. $\mathbb{S}^{n-1} \times [0, 1]$의 곱위상은 [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1)에 의해 최대 거리의 위상이고 두 사영은 [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 연속이므로, $(x, t)$에서의 값이 $x$, $t$, $\varphi(x)$인 함수는 모두 연속이다. ℝᵐ 값 함수의 연속의 (2)와 (3)에 의해 $(x, t)$에서의 값이 $x - t\varphi(x)$인 함수는 연속이고, $\rho$를 합성한 $G$도 연속이다. $G(x, 0) = \rho(x) = x$이고 $G(x, 1) = \rho(x - \varphi(x)) = f(x)$이므로 $G$는 $\mathbb{S}^{n-1}$의 항등함수에서 $f$로의 호모토피이다.

[[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)의 (iii)에 의해 $\mathbb{S}^{n-1}$의 항등함수는 그 상수함수와 호모토픽하다. 곧 항등함수가 영호모토픽이다. $n - 1 \ge 0$이므로 이것은 구면은 공의 수축이 아니다의 (1)에서 $n$ 자리에 $n - 1$을 둔 것과 어긋난다. 그러므로 $\varphi$는 고정점을 갖는다.

**(2)** $h : X \to C(0, 1)$이 위상동형사상이라 하자. $h \circ \varphi \circ h^{-1} : C(0, 1) \to C(0, 1)$은 연속이므로 (1)에 의해 $h(\varphi(h^{-1}(y))) = y$인 $y \in C(0, 1)$이 있다. $x = h^{-1}(y)$로 두면 $h(\varphi(x)) = h(x)$이고 $h$가 단사이므로 $\varphi(x) = x$이다.

$X = C(p, r)$라 하자. $x \in C(0, 1)$을 $p + rx$로 보내는 함수의 값은 $\lVert (p + rx) - p \rVert = r\lVert x \rVert \le r$이므로 $C(p, r)$에 들고, $x \in C(p, r)$를 $r^{-1}(x - p)$로 보내는 함수의 값은 $C(0, 1)$에 든다. 두 함수는 서로 거꾸로이고 ℝᵐ 값 함수의 연속의 (3)에 의해 연속이므로 위상동형사상이다([[homeomorphism|위상동형사상]]의 (5)).

**(3)** $r : X \to A$가 수축사상이고 $j : A \to X$가 포함함수라 하자. $j \circ \varphi \circ r : X \to X$는 연속이므로 (2)에 의해 $\varphi(r(x)) = x$인 $x \in X$가 있다. $\varphi$의 값은 $A$에 들므로 $x \in A$이고, $r(x) = x$이다. 따라서 $\varphi(x) = x$이다.

**(4)** $x \in \mathbb{R}^1$이면 유클리드 거리의 (2)와 (4)에 의해 $\lVert x \rVert = |x_1|$이므로 $x \in C(0, 1)$인 것은 정확히 $x_1 \in [-1, 1]$일 때이다. $x$를 $x_1$로 보내는 함수 $\kappa : C(0, 1) \to [-1, 1]$은 ℝᵐ 값 함수의 연속의 (4)의 (i)에 의해 연속이고, $s$를 $se_1$로 보내는 역함수는 그 (4)의 (ii)에 의해 연속이므로 $\kappa$는 위상동형사상이다. $f = \kappa \circ \varphi \circ \kappa^{-1}$로 두면 $\varphi$와 $f$는 서로를 정하고, 하나가 연속인 것은 정확히 다른 하나가 연속일 때이며, $\varphi(x) = x$인 것은 정확히 $f(x_1) = x_1$일 때이다. 따라서 두 진술은 같은 말이다. $f$가 연속이라는 것은 [[continuity-agrees-with-analysis|해석학 입문의 연속과 같다]]의 (2)에 의해 해석학 입문의 뜻으로 읽어도 같다.

사잇값 정리로 증명하자. $f : [-1, 1] \to [-1, 1]$이 연속이면 $g(s) = s - f(s)$로 정한 $g : [-1, 1] \to \mathbb{R}$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속이다. $-1 \le f(-1)$이므로 $g(-1) \le 0$이고, $f(1) \le 1$이므로 $0 \le g(1)$이다. [[intermediate-value-theorem|사잇값 정리]]의 (2)에 의해 $g(c) = 0$, 곧 $f(c) = c$인 $c \in [-1, 1]$이 있다.

**(5)** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (3)의 (i)에 의해 $\varpi : \mathbb{R}^2 \to \mathbb{C}$는 위상동형사상이고 $|\varpi(x)| = \lVert x \rVert$이므로 $\varpi(C(0, 1)) = D$이다. 부분공간 위상과 연속의 (5)에 의해 그 제한은 위상동형사상이다. $h = \varpi \circ \varphi \circ \varpi^{-1}$이고 $\varphi = \varpi^{-1} \circ h \circ \varpi$이므로 하나가 연속인 것은 정확히 다른 하나가 연속일 때이다. $h(\varpi(x)) = \varpi(\varphi(x))$이고 $\varpi$가 단사이므로 $h(\varpi(x)) = \varpi(x)$인 것은 정확히 $\varphi(x) = x$일 때이다. 연속함수 $C(0, 1) \to C(0, 1)$과 연속함수 $D \to D$가 이렇게 하나씩 짝지어지므로 두 정리는 같은 말이다.
:::

## 예시와 반례

:::example[원판에서 고정점을 찾을 수 있는 함수]
$n = 2$이고 $x \in C(0, 1)$에서 $\varphi(x) = \bigl(\tfrac{1}{2}x_2^2,\ \tfrac{1}{2}(1 - x_1)\bigr)$이라 하자. $x_1^2 + x_2^2 \le 1$이면 $x_2^4 \le x_2^2$이고 $-x_1 \le 1$이므로
$$
\begin{aligned}
\lVert \varphi(x) \rVert^2 &= \tfrac{1}{4}(x_2^4 + 1 - 2x_1 + x_1^2) \\
&\le \tfrac{1}{4}(1 + 1 + 2) = 1
\end{aligned}
$$
이어서 $\varphi$는 $C(0, 1)$에서 $C(0, 1)$로의 연속함수이고, (1)에 의해 고정점이 있다. 여기서는 직접 구할 수도 있다. $x_1 = \tfrac{1}{2}x_2^2$과 $x_2 = \tfrac{1}{2}(1 - x_1)$에서 $x_1 = 1 - 2x_2$이고 $x_2^2 + 4x_2 - 2 = 0$이다. 두 근 $-2 + \sqrt{6}$과 $-2 - \sqrt{6}$ 가운데 $[-1, 1]$에 드는 것은 앞의 것뿐이므로 고정점은
$$
(5 - 2\sqrt{6},\ -2 + \sqrt{6})
$$
하나이고, 대략 $(0.101, 0.449)$이다.
:::

:::counterexample[열린 공에서 한쪽으로 다가가는 함수]
$U = \{x \in \mathbb{R}^n : \lVert x \rVert < 1\}$이고 $\varphi(x) = \tfrac{1}{2}(x + e_1)$이라 하자. $x \in U$이면 $\lVert \varphi(x) \rVert \le \tfrac{1}{2}(\lVert x \rVert + 1) < 1$이므로 $\varphi$는 $U$에서 $U$로의 연속함수이다. $\varphi(x) = x$이면 $x = e_1$인데 $e_1 \notin U$이므로 $\varphi$는 고정점을 갖지 않는다. (1)의 닫힌 공을 열린 공으로 바꿀 수 없다. 같은 식으로 닫힌 공 위에서 정한 함수의 고정점은 $e_1$이다.
:::

:::counterexample[구면에서 반대쪽 점으로 보내는 함수]
$\varphi : \mathbb{S}^{n-1} \to \mathbb{S}^{n-1}$이 $\varphi(x) = -x$이면 $\varphi$는 연속이고, $\varphi(x) = x$이면 $x = 0$이 되어 어긋나므로 고정점이 없다. $\mathbb{S}^{n-1}$은 콤팩트하지만 이 정리의 결론이 성립하지 않는다. (3)에 의해 이것은 $\mathbb{S}^{n-1}$이 $C(0, 1)$의 수축이 아니라는 것을 다시 준다.
:::

## 확인 질문

:::check[고정점은 하나뿐인가?]
그럴 필요가 없다. $C(0, 1)$의 항등함수에서는 모든 점이 고정점이다. 또 $\varphi(x) = (|x_1|, 0, \dots, 0)$으로 정한 연속함수 $C(0, 1) \to C(0, 1)$의 고정점은 $0 \le s \le 1$인 실수 $s$에 대한 $se_1$ 전체이다.
:::

:::check[$\varphi : C(0, 1) \to \mathbb{R}^n$이 연속이고 $\varphi(\mathbb{S}^{n-1}) \subseteq C(0, 1)$이면 고정점이 있는가?]
있다. $y \in \mathbb{R}^n$에서 $q(y) = \max\{1, \lVert y \rVert\}^{-1}\,y$로 두면 $q$는 $\lVert y \rVert \le 1$인 $y$를 제자리에 두고 $\lVert y \rVert > 1$인 $y$를 구면의 점 $\lVert y \rVert^{-1}y$로 보내는 연속함수 $\mathbb{R}^n \to C(0, 1)$이다([[absolute-value|절댓값]]의 (1)에 의해 $\max\{1, a\} = \tfrac{1}{2}(1 + a + |a - 1|)$이고, 이것은 $a$의 연속함수이며 $1$ 이상이다). $q \circ \varphi$에 (1)을 써서 $q(\varphi(x)) = x$인 $x$를 얻는다. $\lVert \varphi(x) \rVert > 1$이면 $x = q(\varphi(x))$의 노름이 $1$이므로 $x \in \mathbb{S}^{n-1}$인데, 그러면 가정에 의해 $\lVert \varphi(x) \rVert \le 1$이어야 해 어긋난다. 따라서 $\lVert \varphi(x) \rVert \le 1$이고 $\varphi(x) = q(\varphi(x)) = x$이다.
:::
