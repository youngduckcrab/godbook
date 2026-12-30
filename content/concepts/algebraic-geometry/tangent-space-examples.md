---
title: 접공간의 예
title_en: Examples of Tangent Spaces
aliases: [원뿔의 꼭짓점, 특이점의 접공간, 이차곡면의 접평면, 비틀린 삼차곡선의 접선, examples of singular points, tangent plane of a quadric surface, vertex of a cone]
kind: proposition
field: algebraic-geometry
msc: ["14A10", "14B05"]
level: undergrad
summary: 차수가 2 이상인 매끄러운 동차다항식이 아핀공간에서 정하는 원뿔은 꼭짓점에서만 특이하고, 그 접공간은 전체 공간이다. 첨점과 마디가 있는 삼차곡선, 비틀린 삼차곡선, 직선과 평면의 합집합, 좌표축의 합집합의 접공간을 구한다. 매끄러운 이차곡면을 한 점의 접평면으로 자르면 그 점을 지나는 두 직선이 나온다.
requires: [field, algebraically-closed-field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, divisibility-in-integral-domains, formal-partial-derivatives, algebraic-set, vanishing-ideal, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, matrix-over-a-ring, determinant-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, rank-nullity-over-a-field, rank-of-transpose-over-a-field, projective-space-over-a-field, projective-algebraic-set, regular-map, segre-embedding-and-products, veronese-embedding, dimension-of-a-variety, hypersurface-sections, singular-point-examples, tangent-space-of-a-variety, smooth-point-of-a-variety, smooth-projective-hypersurface]
proof: full
sources:
  - ref: alecci-graffeo-stokes-classical-algebraic-geometry
    loc: "1.2절, Definition 1.20 (p.7)"
    checked: original
    note: "출처의 바탕 체는 복소수체이다. 이 항목의 계산은 출처가 매끄러운 점의 정의로 삼는 야코비 행렬의 계수를 쓴다. 다루는 도형은 이 강의의 앞 항목들에 나온 것이다."
  - ref: kollar-rational-and-nonrational-varieties
    loc: "Exercise 9 의 (1) (p.10)과 그 풀이 (p.50)"
    checked: original
    note: "출처는 랭크가 t 이하인 m × n 행렬 전체의 특이점이 랭크가 t 보다 작은 행렬 전체임을 소행렬식의 야코비 행렬로 보이고, 그런 점의 접공간의 차원이 mn 이라고 적는다. (1)의 (ii)는 m = n = 2, t = 1 인 경우이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. 접공간 $T_pV$는 [[tangent-space-of-a-variety|다양체의 접공간]], $\dim_pV$와 매끄러운 점과 특이점은 [[smooth-point-of-a-variety|매끄러운 점]], 매끄러운 동차다항식과 접평면은 [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 것이다. $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], $\mathbf{Z}_{\mathbb{P}}$는 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]]의 것이고, $0$은 $k^m$의 원점도 나타낸다. $k$의 표수에는 조건이 없다. 다음이 성립한다.

1. (원뿔의 꼭짓점) $n \ge 1$, $d \ge 2$이고 $F \in k[X_1, \dots, X_{n+1}]$이 매끄러운 $d$차 동차다항식이며 $V = \mathbf{Z}(F) \subseteq k^{n+1}$이라 하자. $V$의 특이점은 원점 하나이고, $T_0V = k^{n+1}$, $\dim_0V = n$이다. 특히 다음이 성립한다.
   - (i) $\mathbf{Z}(X_1X_3 - X_2^2) \subseteq k^3$의 특이점은 원점 하나이고, 그 접공간은 $k^3$이다.
   - (ii) $2 \times 2$ 행렬 전체의 공간 $M_{2 \times 2}(k)$를 $k^4$로 보면, 행렬식이 $0$인 행렬 전체 $\mathbf{Z}(X_1X_4 - X_2X_3)$의 특이점은 영행렬 하나이고, 그 접공간은 $k^4$이다. 영행렬이 아닌 점의 접공간은 $3$차원이다.
2. (첨점과 마디) $V = \mathbf{Z}(X_2^2 - X_1^3)$이거나 $V = \mathbf{Z}(X_2^2 - X_1^3 - X_1^2)$이라 하자. $V \subseteq k^2$의 특이점은 원점 하나이고, $T_0V = k^2$, $\dim_0V = 1$이다.
3. (비틀린 삼차곡선)
   - (i) $V = \{(a, a^2, a^3) : a \in k\} \subseteq k^3$은 매끄러운 $1$차원 대수적 집합이고, $p = (a, a^2, a^3)$에서 $T_pV$는 $(1, 2a, 3a^2)$이 생성하는 $1$차원 부분공간이다.
   - (ii) $\mathbb{P}^3(k)$의 비틀린 삼차곡선은 매끄럽다.
4. (직선과 평면) $V = \mathbf{Z}(X_1X_2, X_1X_3) \subseteq k^3$은 평면 $x_1 = 0$과 직선 $x_2 = x_3 = 0$의 합집합이다. $V$의 특이점은 원점 하나이고, $\dim_0V = 2$, $T_0V = k^3$이다. 평면의 다른 점에서 $T_pV$는 $\{v : v_1 = 0\}$이고, 직선의 다른 점에서 $T_pV$는 $\{v : v_2 = v_3 = 0\}$이다.
5. (이차곡면의 접평면) $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$는 매끄럽다. $p, q \in \mathbb{P}^1(k)$이면 [[segre-embedding-and-products|세그레 매장과 곱]]의 (7)의 $\sigma$, $L_p$, $M_q$에 대하여, 점 $\sigma(p, q)$에서의 접평면과 $Q$의 교집합은 $L_p \cup M_q$이다. 예를 들어 $[1 : 0 : 0 : 0]$에서의 접평면은 $x_4 = 0$이고, 이 평면과 $Q$의 교집합은 두 직선 $x_4 = x_2 = 0$과 $x_4 = x_3 = 0$의 합집합이다.
6. (좌표축의 합집합) $n \ge 1$이고 $V \subseteq k^n$이 $0$이 아닌 좌표가 많아야 하나인 점 전체라 하자. $V$는 대수적 집합이고 $\dim_0V = 1$, $T_0V = k^n$이다. $n \ge 2$이면 원점은 $V$의 특이점이다.
:::

:::english
Let $k$ be an algebraically closed field. The tangent space $T_pV$ is that of the tangent space of a variety, $\dim_pV$, smooth points and singular points are those of smooth points, and smooth homogeneous polynomials and tangent planes are those of smooth projective hypersurfaces. $\mathbf{Z}$ is that of algebraic sets, $\mathbf{Z}_{\mathbb{P}}$ is that of projective algebraic sets, and $0$ also denotes the origin of $k^m$. There is no condition on the characteristic of $k$. The following hold.

1. (Vertex of a cone) Let $n \ge 1$, $d \ge 2$, let $F \in k[X_1, \dots, X_{n+1}]$ be a smooth homogeneous polynomial of degree $d$, and let $V = \mathbf{Z}(F) \subseteq k^{n+1}$. The only singular point of $V$ is the origin, $T_0V = k^{n+1}$ and $\dim_0V = n$. In particular the following hold.
   - (i) The only singular point of $\mathbf{Z}(X_1X_3 - X_2^2) \subseteq k^3$ is the origin, and the tangent space there is $k^3$.
   - (ii) View the space $M_{2 \times 2}(k)$ of all $2 \times 2$ matrices as $k^4$. The only singular point of the set $\mathbf{Z}(X_1X_4 - X_2X_3)$ of all matrices of determinant $0$ is the zero matrix, and the tangent space there is $k^4$. The tangent space at a point other than the zero matrix is $3$-dimensional.
2. (Cusp and node) Let $V = \mathbf{Z}(X_2^2 - X_1^3)$ or $V = \mathbf{Z}(X_2^2 - X_1^3 - X_1^2)$. The only singular point of $V \subseteq k^2$ is the origin, $T_0V = k^2$ and $\dim_0V = 1$.
3. (Twisted cubic)
   - (i) $V = \{(a, a^2, a^3) : a \in k\} \subseteq k^3$ is a smooth algebraic set of dimension $1$, and at $p = (a, a^2, a^3)$ the space $T_pV$ is the $1$-dimensional subspace generated by $(1, 2a, 3a^2)$.
   - (ii) The twisted cubic in $\mathbb{P}^3(k)$ is smooth.
4. (A line and a plane) $V = \mathbf{Z}(X_1X_2, X_1X_3) \subseteq k^3$ is the union of the plane $x_1 = 0$ and the line $x_2 = x_3 = 0$. The only singular point of $V$ is the origin, $\dim_0V = 2$ and $T_0V = k^3$. At the other points of the plane $T_pV$ is $\{v : v_1 = 0\}$, and at the other points of the line $T_pV$ is $\{v : v_2 = v_3 = 0\}$.
5. (Tangent planes of a quadric surface) $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3) \subseteq \mathbb{P}^3(k)$ is smooth. If $p, q \in \mathbb{P}^1(k)$, then, for the $\sigma$, $L_p$ and $M_q$ of (7) of the Segre embedding and products, the intersection of $Q$ with the tangent plane at $\sigma(p, q)$ is $L_p \cup M_q$. For example, the tangent plane at $[1 : 0 : 0 : 0]$ is $x_4 = 0$, and the intersection of this plane with $Q$ is the union of the two lines $x_4 = x_2 = 0$ and $x_4 = x_3 = 0$.
6. (Union of the coordinate axes) Let $n \ge 1$ and let $V \subseteq k^n$ be the set of all points with at most one nonzero coordinate. $V$ is an algebraic set, $\dim_0V = 1$ and $T_0V = k^n$. If $n \ge 2$, the origin is a singular point of $V$.
:::

## 직관

접공간이 도형보다 커지는 까닭은 여러 가지입니다. 직선과 평면이 만나는 (4)나 축이 모인 (6)에서는 조각마다의 방향이 한꺼번에 들어오기 때문입니다. 원뿔의 꼭짓점 (1)에서는 도형이 한 덩어리인데도 그렇습니다. 꼭짓점을 지나는 직선이 원뿔 위에 많이 놓여 있고, 그 방향들이 전체 공간을 생성합니다.

첨점은 또 다릅니다. 뾰족한 점으로 다가가는 방향은 하나뿐인 듯 보이는데 접공간은 평면 전체입니다. $X_2^2 - X_1^3$에는 일차항이 없으므로, 일차 부분만 보는 접공간은 이 식에서 아무 조건도 읽어 내지 못합니다. 첨점과 마디는 모양이 다르지만 접공간만으로는 둘을 구별할 수 없습니다.

(5)는 접평면이 곡면을 스치기만 하는 것이 아님을 보여 줍니다. 말안장 모양의 곡면에 접평면을 대면 곡면이 평면의 양쪽으로 나뉘어 있고, 평면과 곡면은 접점에서 엇갈리는 두 직선에서 만납니다. 접평면으로 자른 곡선은 접점에서 특이점을 갖습니다.

## 증명

:::idea
식 하나로 정해진 도형에서는 편도함수가 모두 $0$인 점을 찾는다. 식이 여럿이면 야코비 행렬의 계수를 $n - \dim_pV$와 견준다. 원점의 접공간이 전체라는 것은, 도형이 품는 직선의 방향이 접벡터라는 것이나 일차항이 없다는 것에서 나온다.
:::

:::hint
(1)에서 $F$의 편도함수는 차수가 얼마인 동차다항식인가요? 원점에서의 값은 무엇인가요?
:::

:::hint
(2)에서 다항식이 기약원의 제곱으로 나누어떨어지지 않음을 먼저 보이세요. 나누어떨어지면 특이점의 조건을 만족하는 점이 무한히 많아집니다.
:::

:::hint
(5)에서 $\sigma([s : t], [x : y])$를 접평면의 식에 대입하면 두 인수의 곱이 됩니다.
:::

:::proof
아래에서 "접공간 항목"은 [[tangent-space-of-a-variety|다양체의 접공간]], "매끄러운 점 항목"은 [[smooth-point-of-a-variety|매끄러운 점]], "초곡면 항목"은 [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]을 가리킨다. $f$가 상수가 아니고 기약원의 제곱으로 나누어떨어지지 않는 다항식이면 $\operatorname{Van}(\mathbf{Z}(f))$는 $f$로 생성되므로([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)의 (ii)) 매끄러운 점 항목의 (2)의 (iii)을 쓸 수 있다.

**1의 증명.** $F$는 겹친 인수를 갖지 않으므로(초곡면 항목의 (2)의 (i)) $p \in V$에서 $\dim_pV = n$이고, $p$가 매끄러운 점인 것은 정확히 $\partial F(p) \ne 0$일 때이다. $p \in V$, $p \ne 0$이면 $F$가 매끄러우므로 $\partial F(p) \ne 0$이다. $\partial_jF$는 $d - 1 \ge 1$차 동차다항식이므로([[formal-partial-derivatives|형식적 편도함수]]의 (5)) $\partial F(0) = 0$이고, 원점은 특이점이며 접공간 항목의 (1)의 (ii)에 의해 $T_0V = k^{n+1}$이다.

(i) $F = X_1X_3 - X_2^2$이면 $\partial F(v) = (v_3, -2v_2, v_1)$이다. 이것과 $F(v)$가 $0$이면 $v_1 = v_3 = 0$이고 $v_2^2 = 0$이므로 $v = 0$이다. 따라서 $F$는 매끄럽다. (ii) $F = X_1X_4 - X_2X_3$이면 $\partial F(v) = (v_4, -v_3, -v_2, v_1)$이므로 $F$는 매끄럽다. 영행렬이 아닌 점은 매끄러우므로 접공간의 차원은 $\dim_pV = 3$이다.

**2의 증명.** $f$를 주어진 다항식이라 하고, $f$와 $\partial_1f$, $\partial_2f$의 공통 영점이 원점뿐임을 보이자. $f = X_2^2 - X_1^3$이면 $\partial_1f = -3X_1^2$, $\partial_2f = 2X_2$이다. 표수가 $2$가 아니면 $\partial_2f$의 영점에서 $x_2 = 0$이고, $f = 0$에서 $x_1 = 0$이다. 표수가 $2$이면 $\partial_1f$는 $X_1^2$의 $0$이 아닌 상수배이므로 $x_1 = 0$이고, $f = 0$에서 $x_2 = 0$이다. $f = X_2^2 - X_1^3 - X_1^2$이면 $\partial_1f = -3X_1^2 - 2X_1$, $\partial_2f = 2X_2$이다. 표수가 $2$가 아니면 $x_2 = 0$이고 $f = 0$에서 $x_1$은 $0$이거나 $-1$인데, $\partial_1f$의 $x_1 = -1$에서의 값은 $-1 \ne 0$이므로 $x_1 = 0$이다. 표수가 $2$이면 $\partial_1f$는 $X_1^2$의 $0$이 아닌 상수배이므로 $x_1 = 0$, $x_2 = 0$이다.

기약원 $g$가 있어 $f = g^2h$이면 $g$의 영점에서 $f$, $\partial_1f$, $\partial_2f$가 모두 $0$이다. $\mathbf{Z}(g)$는 공집합이 아니고 그 차원은 $1$이므로([[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (i)) 무한집합이다([[dimension-of-a-variety|다양체의 차원]]의 (3)). 이것은 앞의 결과에 어긋난다. 따라서 $f$는 기약원의 제곱으로 나누어떨어지지 않고, $\dim_0V = 1$이며 특이점은 원점 하나이다. 원점에서 편도함수가 모두 $0$이므로 $T_0V = k^2$이다.

**3의 증명.** (i) $V = \mathbf{Z}(X_2 - X_1^2, X_3 - X_1^3)$이고, $a$를 $(a, a^2, a^3)$으로 보내는 함수와 첫째 좌표는 서로 역인 정칙사상이므로 $V \cong k^1$이다([[regular-map|정칙사상]]의 (2)). 따라서 $V$는 매끄럽고 $\dim V = 1$이다(매끄러운 점 항목의 (3)). $f_1 = X_2 - X_1^2$, $f_2 = X_3 - X_1^3$으로 적은
$$
J(p) = \begin{pmatrix} -2a & 1 & 0 \\ -3a^2 & 0 & 1 \end{pmatrix}
$$
의 두 행은 일차독립이므로 계수는 $2 = 3 - \dim_pV$이고, 매끄러운 점 항목의 (2)의 (i)에 의해 $T_pV$는 $J(p)v = 0$인 $v$ 전체이다. 이것은 $v_2 = 2av_1$, $v_3 = 3a^2v_1$과 같다. (ii) 비틀린 삼차곡선은 $\mathbb{P}^1(k)$와 동형이고([[veronese-embedding|베로네세 매장]]의 (5)) $\mathbb{P}^1(k)$는 매끄럽다(매끄러운 점 항목의 (3)).

**4의 증명.** $x_1x_2 = x_1x_3 = 0$인 것은 $x_1 = 0$이거나 $x_2 = x_3 = 0$인 것과 같다. 평면 $C_1$과 직선 $C_2$는 기약인 닫힌집합이고 서로 포함하지 않으므로 $V$의 기약 성분이며([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)), 차원은 $2$와 $1$이다(다양체의 차원의 (7)). $f_1 = X_1X_2$, $f_2 = X_1X_3$으로 적은 행렬은
$$
J(p) = \begin{pmatrix} p_2 & p_1 & 0 \\ p_3 & 0 & p_1 \end{pmatrix}
$$
이다. $p \in C_1$, $p \ne 0$이면 $\dim_pV = 2$이고 $J(p)$의 계수는 $1$이다. $p \in C_2$, $p \ne 0$이면 $\dim_pV = 1$이고 계수는 $2$이다. 매끄러운 점 항목의 (2)의 (i)에 의해 둘 다 매끄러운 점이고 접공간은 $J(p)v = 0$의 해이다. 앞의 경우에는 $p_2v_1 = p_3v_1 = 0$, 곧 $v_1 = 0$이고, 뒤의 경우에는 $v_2 = v_3 = 0$이다. 원점에서는 $\dim_0V = 2$이고, 세 좌표축은 원점을 지나는 직선이고 $C_1$이나 $C_2$에 포함되므로 접공간 항목의 (1)의 (iii)에 의해 $T_0V = k^3$이다.

**5의 증명.** $F = X_1X_4 - X_2X_3$은 (1)의 (ii)의 증명에서 매끄러우므로 $Q$는 매끄럽다(초곡면 항목의 (2)의 (i)). $p = [a : b]$, $q = [c : d]$이면 $\sigma(p, q) = [ac : ad : bc : bd]$이고 $\partial F(ac, ad, bc, bd) = (bd, -bc, -ad, ac)$이다. $Q$의 점은 $\sigma([s : t], [x : y]) = [sx : sy : tx : ty]$이고
$$
\begin{aligned}
&bd\,sx - bc\,sy - ad\,tx + ac\,ty \\
&\quad = (bs - at)(dx - cy)
\end{aligned}
$$
이다. 이것이 $0$인 것은 정확히 $[s : t] = p$이거나 $[x : y] = q$일 때, 곧 점이 $L_p \cup M_q$에 속할 때이다. $[1 : 0 : 0 : 0] = \sigma([1 : 0], [1 : 0])$에서는 $\partial F = (0, 0, 0, 1)$이고, $x_4 = 0$과 $x_2x_3 = 0$을 함께 만족하는 점의 집합이 주어진 두 직선의 합집합이다.

**6의 증명.** $V$는 $1 \le i < j \le n$인 모든 $X_iX_j$의 공통 영점이고, $n$개의 좌표축의 합집합이다. 좌표축은 $1$차원 부분공간이므로 기약인 닫힌집합이고 차원은 $1$이며, 서로 다른 둘은 어느 쪽도 다른 쪽에 포함되지 않으므로 $V$의 기약 성분이다. 따라서 $\dim_0V = 1$이다. 좌표축은 원점을 지나는 직선이므로 접공간 항목의 (1)의 (iii)에 의해 $e_1, \dots, e_n \in T_0V$이고 $T_0V = k^n$이다. $n \ge 2$이면 $n \ne 1$이므로 원점은 특이점이다.
:::

## 예시와 반례

:::example[접평면으로 자른 이차곡면과 특이점]
(5)에서 $[1 : 0 : 0 : 0]$의 접평면 $x_4 = 0$의 점을 $[y_1 : y_2 : y_3 : 0]$으로 적으면 $F$는 $G = -Y_2Y_3$이 됩니다. $G$의 편도함수는 $0$, $-Y_3$, $-Y_2$이고 $(1, 0, 0)$에서 모두 $0$입니다. [[smooth-projective-hypersurface|매끄러운 사영 초곡면]]의 (3)의 (iv)가 말하는 대로입니다. $[1 : 0 : 0 : 0]$을 지나는 다른 평면으로 자르면 그 점에서 편도함수가 모두 $0$이 되지는 않습니다.
:::

:::example[행렬식이 0 인 행렬의 접공간]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$은 $k^4$의 점 $(1, 0, 0, 0)$이고, 편도함수의 값은 $(0, 0, 0, 1)$입니다. 따라서 (1)의 (ii)의 집합의 $A$에서의 접공간은 오른쪽 아래 성분이 $0$인 행렬 전체입니다. 같은 뜻으로, $A + TB$의 행렬식에서 $T$의 계수가 $0$인 $B$ 전체입니다.
:::

:::counterexample[차수가 1 인 동차다항식의 원뿔]
(1)에서 $d \ge 2$라는 조건은 뺄 수 없습니다. $F = X_1$은 매끄러운 $1$차 동차다항식이지만 $\mathbf{Z}(F) \subseteq k^{n+1}$은 $n$차원 부분공간이므로 원점에서도 매끄럽고 $T_0\mathbf{Z}(F) = \{v : v_1 = 0\}$입니다.
:::

:::counterexample[접공간의 차원이 같아도 모양은 다르다]
(2)의 두 곡선은 원점에서 접공간이 모두 $k^2$이고 곡선의 차원도 $1$로 같습니다. 그런데 표수가 $2$가 아니면 [[singular-point-examples|특이점의 예]]의 (1)과 (2)에 의해 원점에서의 접선은 $X_2^2 - X_1^3 - X_1^2$에서는 둘, $X_2^2 - X_1^3$에서는 하나입니다. 접공간의 차원은 특이점인지만 알려 주고 어떤 특이점인지는 알려 주지 않습니다.
:::

## 확인 질문

:::check[(6)의 도형은 k² 안의 대수적 집합과 동형일 수 있는가?]
$n \ge 3$이면 없습니다. 접공간의 차원은 동형으로 지켜지고, $k^2$의 대수적 집합의 접공간은 $k^2$의 부분공간이므로 $2$차원 이하입니다. $n \ge 3$이면 원점의 접공간이 $n$차원입니다.
:::

:::check[(3)의 (i)에서 표수가 3 이면 원점이 아닌 점의 접공간은 어떻게 되는가?]
$3a^2 = 0$이므로 $T_pV$는 $(1, 2a, 0)$이 생성합니다. 여전히 $1$차원이고 $V$는 매끄럽습니다. 매끄러움을 정하는 것은 $J(p)$의 계수이고, 이것은 표수와 무관하게 $2$입니다.
:::
