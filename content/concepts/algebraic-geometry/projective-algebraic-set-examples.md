---
title: 사영 대수적 집합의 예
title_en: Examples of Projective Algebraic Sets
aliases: [사영 초곡면, 사영공간의 비틀린 삼차곡선, projective hypersurface, projective twisted cubic]
kind: proposition
field: algebraic-geometry
msc: ["14A10", "14H50"]
level: undergrad
summary: 사영 부분공간의 소멸 아이디얼은 일차식으로 생성되고, 동차다항식 하나의 영점은 기약 인수의 영점으로 나뉜다. 비틀린 삼차곡선의 소멸 아이디얼은 세 이차식으로 생성되지만 두 원소로는 생성되지 않는다. 원뿔곡선은 세 좌표조각에서 포물선, 쌍곡선, 포물선이다. 유한 개의 점은 차수가 충분히 큰 동차다항식으로 서로 구별된다.
requires: [finite-set, field, integral-domain, ideal, ideal-generated-by-finitely-many-elements, maximal-and-prime-ideals, divisibility-in-integral-domains, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, radical-of-an-ideal, first-isomorphism-theorem-for-rings, finitely-generated-algebra, polynomial-ring-in-several-variables, substitution-in-several-variables, properties-of-polynomial-rings-in-several-variables, polynomials-vanishing-everywhere-in-several-variables, total-degree-and-homogeneous-polynomials, homogenization, algebraically-closed-field, algebraic-set, vanishing-ideal, strong-nullstellensatz-over-an-arbitrary-field, basis-over-a-field, basis-extension-over-a-field, dimension-over-a-field, span-and-independence-over-a-field, rank-nullity-over-a-field, matrices-and-linear-maps-over-a-field, irreducible-topological-space, irreducible-components-of-a-space, irreducible-algebraic-sets, projective-space-over-a-field, homogeneous-ideal, projective-algebraic-set, projective-closure, projective-nullstellensatz, homogeneous-coordinate-ring]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "3절, 점에 대응하는 동차 아이디얼과 사영공간의 예의 목록 (p.13)"
    checked: original
    note: "출처의 바탕 체는 복소수체이고 좌표의 번호는 0 부터이다. 출처는 점의 아이디얼이 일차 생성원 n 개로 주어진다는 것, 원뿔곡선 x₀x₂ − x₁² = 0 과 비틀린 삼차곡선의 세 이차식을 증명 없이 적는다. 비틀린 삼차곡선이 놓인 공간은 출처에 ℂP² 로 인쇄되어 있으나 좌표가 x₀, …, x₃ 이므로 삼차원 사영공간이다. (1), (3), (4)가 이 예들이다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "§4.2, Lemma 4.3 의 (a) (진술 p.28, 증명 p.29)"
    checked: original
    note: "점의 소멸 아이디얼의 생성원과 몫환이 부정원 하나의 다항식환이라는 것이다. 출처는 생성원에 관한 것을 확인하기 쉽다고만 적는다. (1)은 이것을 사영 부분공간으로 넓혀 증명한다."
  - ref: chen-napkin
    loc: "Projective varieties 장, 원뿔곡선을 세 좌표조각에서 보는 예 (tex/alg-geom/proj-var.tex:162–182)"
    checked: original
    note: "출처의 식은 x² + y² = z² 이고 세 좌표조각에서 쌍곡선 둘과 원을 얻는다. (4)는 XZ = Y² 으로 같은 일을 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$가 [[finite-set|무한집합]]인 [[field|체]]이고 $n$이 $0$ 이상인 정수이며 $S = k[X_1, \dots, X_{n+1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $\mathbb{P}^n(k)$, $\mathbb{P}(W)$, 좌표조각 $u_i : k^n \to U_i$는 [[projective-space-over-a-field|체 위의 사영공간]]의 것이다. $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$와 $\mathbb{P}^n(k)$의 위상은 [[projective-algebraic-set|사영 대수적 집합과 자리스키 위상]], $S_d$는 [[homogeneous-ideal|동차 아이디얼]], $S(X)$와 $S(X)_d$는 [[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 것이다. 다음이 성립한다. (2)에서는 $k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라고 더 가정한다.

1. (사영 부분공간) $r \ge 0$이고 $W$가 $k^{n+1}$의 $r + 1$차원 부분공간이며 $L = \{\ell \in S_1 : \text{모든 } w \in W \text{에서 } \ell(w) = 0\}$이라 하자. $\dim_k L = n - r$이고, $L$의 [[basis-over-a-field|기저]]는 모두 아이디얼 $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}(W))$를 생성한다. $S(\mathbb{P}(W))$는 다항식환 $k[T_1, \dots, T_{r+1}]$과 $k$-대수로 동형이다. 특히 $v \in k^{n+1} - \{0\}$이면 $\operatorname{Van}_{\mathbb{P}}(\{[v]\})$은 $1 \le i < j \le n + 1$인 $v_iX_j - v_jX_i$ 전체로 생성된다.
2. (동차다항식 하나의 영점) $n \ge 1$이고 $F \in S$가 차수가 $1$ 이상이고 $0$이 아닌 동차다항식이라 하자. $\mathbf{Z}_{\mathbb{P}}(F)$를 **사영 초곡면**(projective hypersurface)이라 한다. $F$를 나누는 [[divisibility-in-integral-domains|기약원]]을 연관원끼리는 하나만 남기고 늘어놓은 것을 $G_1, \dots, G_r$이라 하자. $r \ge 1$이고 $G_i$는 모두 동차다항식이다.
   - (i) $\mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$이고, 그 [[irreducible-components-of-a-space|기약 성분]]은 정확히 $\mathbf{Z}_{\mathbb{P}}(G_1), \dots, \mathbf{Z}_{\mathbb{P}}(G_r)$이며 이들은 서로 다르다.
   - (ii) $\operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(F)) = G_1 \cdots G_rS$이다. 특히 $F$가 기약원이면 $\mathbf{Z}_{\mathbb{P}}(F)$는 [[irreducible-topological-space|기약]]이고 그 소멸 아이디얼은 $FS$이다.
   - (iii) $F' \in S$도 차수가 $1$ 이상이고 $0$이 아닌 동차다항식이라 하자. $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(F')$인 것은 정확히, $F$를 나누는 기약원과 $F'$을 나누는 기약원이 같을 때이다. $F$도 $F'$도 기약원의 제곱으로 나누어떨어지지 않으면, $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(F')$인 것은 정확히 $F' = cF$인 $c \in k^{\times}$이 있을 때이다.
3. (비틀린 삼차곡선) $n = 3$이고 부정원을 $X, Y, Z, W$로 쓰자.
   $$
   \begin{aligned}
   C = \{&[s^3 : s^2t : st^2 : t^3] : \\
   &(s, t) \in k^2 - \{0\}\}
   \end{aligned}
   $$
   이라 하고 $Q_1 = XZ - Y^2$, $Q_2 = XW - YZ$, $Q_3 = YW - Z^2$이라 하자.
   - (i) $C = \mathbf{Z}_{\mathbb{P}}(Q_1, Q_2, Q_3)$이고, $[s : t]$를 $[s^3 : s^2t : st^2 : t^3]$으로 보내는 함수 $\mathbb{P}^1(k) \to C$는 전단사이다.
   - (ii) $\operatorname{Van}_{\mathbb{P}}(C) = Q_1S + Q_2S + Q_3S$이고, 이것은 $X, Y, Z, W$를 $T_1^3$, $T_1^2T_2$, $T_1T_2^2$, $T_2^3$으로 보내는 $k$-대수 준동형 $S \to k[T_1, T_2]$의 핵이다. $C$는 기약이다.
   - (iii) 모든 $d \ge 0$에서 $\dim_k S(C)_d = 3d + 1$이다. $\operatorname{Van}_{\mathbb{P}}(C)$는 원소 두 개로 생성되지 않는다.
   - (iv) [[projective-closure|동차화와 사영 폐포]]의 (5)의 $\overline{C}$를, $[x : y : z : w]$를 $[w : x : y : z]$로 보내는 사영변환이 이 항목의 $C$로 옮긴다.
4. (원뿔곡선) $n = 2$이고 부정원을 $X, Y, Z$로 쓰자. $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$은 기약이고 $\operatorname{Van}_{\mathbb{P}}(E) = (XZ - Y^2)S$이다. $k^2$의 점을 $a = (a_1, a_2)$로 쓰면
   $$
   \begin{aligned}
   u_1^{-1}(E \cap U_1) &= \{a : a_2 = a_1^2\}, \\
   u_2^{-1}(E \cap U_2) &= \{a : a_1a_2 = 1\}, \\
   u_3^{-1}(E \cap U_3) &= \{a : a_1 = a_2^2\}
   \end{aligned}
   $$
   이다.
5. (유한 개의 점) $d \ge 1$이고 $D = \{p_1, \dots, p_d\}$가 $\mathbb{P}^n(k)$의 서로 다른 점 $d$개의 집합이라 하자. $e \ge d - 1$이면, $1 \le j \le d$마다 $F(p_j) \ne 0$이고 $i \ne j$인 모든 $i$에서 $F(p_i) = 0$인 $F \in S_e$가 있고, $\dim_k S(D)_e = d$이다.
:::

:::english
Let $k$ be an infinite field, let $n$ be an integer with $n \ge 0$, and let $S = k[X_1, \dots, X_{n+1}]$ be the polynomial ring in several variables. The space $\mathbb{P}^n(k)$, the sets $\mathbb{P}(W)$ and the charts $u_i : k^n \to U_i$ are those of the item on projective space over a field. The notations $\mathbf{Z}_{\mathbb{P}}$, $\operatorname{Van}_{\mathbb{P}}$ and the topology of $\mathbb{P}^n(k)$ are those of the item on projective algebraic sets, $S_d$ is that of the item on homogeneous ideals, and $S(X)$ and $S(X)_d$ are those of the item on homogeneous coordinate rings. The following hold. In (2) we assume in addition that $k$ is algebraically closed.

1. (Projective linear subspaces) Let $r \ge 0$, let $W$ be a subspace of $k^{n+1}$ of dimension $r + 1$, and let $L = \{\ell \in S_1 : \ell(w) = 0 \text{ for all } w \in W\}$. Then $\dim_k L = n - r$, and every basis of $L$ generates the ideal $\operatorname{Van}_{\mathbb{P}}(\mathbb{P}(W))$. The ring $S(\mathbb{P}(W))$ is isomorphic to the polynomial ring $k[T_1, \dots, T_{r+1}]$ as a $k$-algebra. In particular, if $v \in k^{n+1} - \{0\}$, then $\operatorname{Van}_{\mathbb{P}}(\{[v]\})$ is generated by all $v_iX_j - v_jX_i$ with $1 \le i < j \le n + 1$.
2. (The zeros of one homogeneous polynomial) Let $n \ge 1$ and let $F \in S$ be a nonzero homogeneous polynomial of degree at least $1$. The set $\mathbf{Z}_{\mathbb{P}}(F)$ is called a **projective hypersurface**. Let $G_1, \dots, G_r$ list the irreducible elements dividing $F$, keeping only one from each class of associates. Then $r \ge 1$ and all $G_i$ are homogeneous.
   - (i) $\mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$, and its irreducible components are exactly $\mathbf{Z}_{\mathbb{P}}(G_1), \dots, \mathbf{Z}_{\mathbb{P}}(G_r)$, which are distinct.
   - (ii) $\operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(F)) = G_1 \cdots G_rS$. In particular, if $F$ is irreducible, then $\mathbf{Z}_{\mathbb{P}}(F)$ is irreducible and its vanishing ideal is $FS$.
   - (iii) Let $F' \in S$ also be a nonzero homogeneous polynomial of degree at least $1$. Then $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(F')$ if and only if the irreducible elements dividing $F$ are the same as those dividing $F'$. If neither $F$ nor $F'$ is divisible by the square of an irreducible element, then $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(F')$ if and only if $F' = cF$ for some $c \in k^{\times}$.
3. (The twisted cubic) Let $n = 3$ and write $X, Y, Z, W$ for the indeterminates. Let
   $$
   \begin{aligned}
   C = \{&[s^3 : s^2t : st^2 : t^3] : \\
   &(s, t) \in k^2 - \{0\}\}
   \end{aligned}
   $$
   and let $Q_1 = XZ - Y^2$, $Q_2 = XW - YZ$, $Q_3 = YW - Z^2$.
   - (i) $C = \mathbf{Z}_{\mathbb{P}}(Q_1, Q_2, Q_3)$, and the map $\mathbb{P}^1(k) \to C$ sending $[s : t]$ to $[s^3 : s^2t : st^2 : t^3]$ is a bijection.
   - (ii) $\operatorname{Van}_{\mathbb{P}}(C) = Q_1S + Q_2S + Q_3S$, and this is the kernel of the $k$-algebra homomorphism $S \to k[T_1, T_2]$ sending $X, Y, Z, W$ to $T_1^3$, $T_1^2T_2$, $T_1T_2^2$, $T_2^3$. The set $C$ is irreducible.
   - (iii) $\dim_k S(C)_d = 3d + 1$ for all $d \ge 0$. The ideal $\operatorname{Van}_{\mathbb{P}}(C)$ is not generated by two elements.
   - (iv) The projective transformation sending $[x : y : z : w]$ to $[w : x : y : z]$ carries the set $\overline{C}$ of (5) of the item on the projective closure onto the $C$ of this item.
4. (The conic) Let $n = 2$ and write $X, Y, Z$ for the indeterminates. The set $E = \mathbf{Z}_{\mathbb{P}}(XZ - Y^2)$ is irreducible and $\operatorname{Van}_{\mathbb{P}}(E) = (XZ - Y^2)S$. Writing $a = (a_1, a_2)$ for the points of $k^2$, we have
   $$
   \begin{aligned}
   u_1^{-1}(E \cap U_1) &= \{a : a_2 = a_1^2\}, \\
   u_2^{-1}(E \cap U_2) &= \{a : a_1a_2 = 1\}, \\
   u_3^{-1}(E \cap U_3) &= \{a : a_1 = a_2^2\}.
   \end{aligned}
   $$
5. (Finitely many points) Let $d \ge 1$ and let $D = \{p_1, \dots, p_d\}$ be a set of $d$ distinct points of $\mathbb{P}^n(k)$. If $e \ge d - 1$, then for each $j$ with $1 \le j \le d$ there is an $F \in S_e$ with $F(p_j) \ne 0$ and $F(p_i) = 0$ for all $i \ne j$, and $\dim_k S(D)_e = d$.
:::

## 직관

사영공간의 도형 가운데 가장 단순한 것부터 차례로 봅니다. 점, 직선, 평면은 일차식으로 적히고, 그 소멸 아이디얼도 일차식만으로 생성됩니다. 다음은 식 하나로 적히는 도형입니다. 대수적으로 닫힌 체 위에서는 식의 기약 인수가 도형의 기약 성분과 하나씩 짝지어집니다.

비틀린 삼차곡선은 삼차원 공간 안의 곡선입니다. 곡선이니 식 둘이면 될 것 같지만, 소멸 아이디얼을 생성하려면 이차식 셋이 모두 필요합니다. 세 식은
$$
\begin{pmatrix} X & Y & Z \\ Y & Z & W \end{pmatrix}
$$
에서 두 열을 골라 만든 행렬식입니다. 매개변수를 넣으면 윗줄이 $s^2, st, t^2$의 $s$배이고 아랫줄이 $t$배이므로, 두 줄이 비례해 행렬식이 모두 $0$이 됩니다.

(5)는 점을 가려내는 데 필요한 차수를 말합니다. 점 하나를 피해 가는 일차식을 다른 점마다 하나씩 곱하면, 고른 점에서만 $0$이 아닌 식이 됩니다.

## 증명

:::idea
소멸 아이디얼을 구할 때 늘 같은 방법을 쓴다. 매개변수를 넣는 준동형의 핵이 소멸 아이디얼이다. 후보인 식들로 다항식을 표준형으로 바꾸고, 표준형의 단항식들이 준동형에서 서로 다른 단항식으로 가면 남는 것이 없으므로 후보가 핵 전체이다. 초곡면은 사영 영점정리로 근기를 계산한다. 유한 개의 점에서는 일차식의 곱으로 원하는 다항식을 만든다.
:::

:::hint
(1)에서 $W$의 기저를 $k^{n+1}$의 기저로 늘리면, 좌표를 읽는 일차식이 생깁니다. $W$는 그 가운데 몇 개가 $0$인 곳입니까?
:::

:::hint
(3)의 (ii)에서 $Y^2$, $YZ$, $Z^2$을 각각 무엇으로 바꿀 수 있습니까? 바꿀 때마다 $Y$와 $Z$의 지수의 합은 어떻게 됩니까?
:::

:::hint
(3)의 (iii)에서 아이디얼의 원소 가운데 차수가 $2$인 것은 몇 차원입니까? 일차 이하인 원소가 없으면, 생성원 두 개로 만들 수 있는 이차식은 몇 차원입니까?
:::

:::proof
**1의 증명.** $W$의 기저 $b_1, \dots, b_{r+1}$을 $k^{n+1}$의 기저 $b_1, \dots, b_{n+1}$로 늘리자([[basis-extension-over-a-field|기저로 늘리기]]의 (2)). $b_j$를 $j$째 열로 하는 가역행렬의 역행렬의 $j$째 행을 계수로 하는 일차식을 $y_j \in S_1$이라 하면, $v = \sum_j c_jb_j$일 때 $y_j(v) = c_j$이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4), (5)). 두 행렬이 서로 역이므로 $b_j$의 $i$째 좌표를 $b_{i,j}$로 쓰면 $S_1$에서
$$
X_i = \sum_{j=1}^{n+1} b_{i,j}y_j
$$
이고, $y_1, \dots, y_{n+1}$은 $S_1$의 기저이다. $\ell = \sum_j c_jy_j$이면 $\ell(b_j) = c_j$이므로 $\ell \in L$인 것은 정확히 $c_1 = \cdots = c_{r+1} = 0$일 때이다. 따라서 $y_{r+2}, \dots, y_{n+1}$은 $L$의 기저이고 $\dim_k L = n - r$이다.

$\theta : S \to k[T_1, \dots, T_{r+1}]$을 $X_i$를 $\sum_{j=1}^{r+1} b_{i,j}T_j$로 보내는 $k$-대수 준동형이라 하자. $\theta(f)(c) = f(c_1b_1 + \cdots + c_{r+1}b_{r+1})$이고 $k$가 무한집합이므로, $\theta(f) = 0$인 것은 정확히 $f$가 $W$의 모든 점에서 $0$일 때이다([[polynomials-vanishing-everywhere-in-several-variables|모든 점에서 0 인 여러 변수 다항식]]의 (3)). $W = \operatorname{Cone}(\mathbb{P}(W))$이므로 동차 좌표환과 원뿔의 (1)의 (iii)에 의해 $\operatorname{Ker} \theta = \operatorname{Van}_{\mathbb{P}}(\mathbb{P}(W))$이다. $y_j(b_i)$는 $i = j$이면 $1$, 아니면 $0$이므로 $\theta(y_j)$는 $j \le r + 1$이면 $T_j$이고 $j \ge r + 2$이면 $0$이다. 따라서 $\theta$는 전사이고 [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)에 의해 $S(\mathbb{P}(W)) \cong k[T_1, \dots, T_{r+1}]$이다. $I = y_{r+2}S + \cdots + y_{n+1}S$라 하자. $X_i$는 모두 $y_1, \dots, y_{n+1}$의 일차결합이므로 $f \in S$이면 $f - g(y_1, \dots, y_{r+1}) \in I$인 $g \in k[T_1, \dots, T_{r+1}]$이 있고, $\theta(f) = g$이다. $\theta(f) = 0$이면 $g = 0$이고 $f \in I$이다. $I \subseteq \operatorname{Ker} \theta$이므로 $\operatorname{Ker} \theta = I$이다. $L$의 두 기저는 서로 상대의 일차결합이므로 같은 아이디얼을 생성한다.

$W = \operatorname{span}_k(v)$이면 $r = 0$이고 $\dim_k L = n$이다. $v_iX_j - v_jX_i$는 모두 $L$에 속한다. $v_m \ne 0$인 $m$을 잡으면 $j \ne m$인 $v_mX_j - v_jX_m$ $n$개는, $X_j$의 계수가 $v_m$이고 다른 것에는 $X_j$가 없으므로 일차독립이다. 따라서 이들은 $L$의 기저이다(기저로 늘리기의 (3)).

**2의 증명.** $F$는 상수가 아니므로 [[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)을 $k^{n+1}$의 $\mathbf{Z}(F)$에 쓰면 $r \ge 1$이고 $\operatorname{Van}(\mathbf{Z}(F)) = G_1 \cdots G_rS$이다. [[homogenization|동차화]]의 (4)에 의해 $F$의 인수 $G_i$는 동차다항식이다. $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$이라 하면 [[projective-nullstellensatz|사영 영점정리]]의 (1)에 의해 $S_d \subseteq FS$인 $d \ge 1$이 있고, $F$는 $X_1^d$과 $X_2^d$을 모두 나눈다($n \ge 1$이므로 $X_2 \in S$이다). $S$는 [[unique-factorization-domain|유일 인수분해 정역]]이고([[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)) $X_1$과 $X_2$는 연관원이 아닌 기약원이므로 $G_1$은 $X_1$과 연관원이면서 $X_2$와 연관원이다. 이것은 모순이므로 $\mathbf{Z}_{\mathbb{P}}(F) \ne \emptyset$이다. 사영 영점정리의 (2)와 [[strong-nullstellensatz-over-an-arbitrary-field|아무 체 위의 강한 영점정리]]의 (4)에 의해
$$
\begin{aligned}
\operatorname{Van}_{\mathbb{P}}(\mathbf{Z}_{\mathbb{P}}(F)) &= \operatorname{rad}(FS) \\
&= \operatorname{Van}(\mathbf{Z}(F)) \\
&= G_1 \cdots G_rS
\end{aligned}
$$
이다. $F$가 기약원이면 $r = 1$이고 $G_1S = FS$이다. 이것을 $G_i$에 쓰면 $\mathbf{Z}_{\mathbb{P}}(G_i)$의 소멸 아이디얼은 $G_iS$이고, $S$의 기약원은 소원이므로([[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)) $G_iS$는 소 아이디얼이고 $\mathbf{Z}_{\mathbb{P}}(G_i)$는 기약이다(사영 대수적 집합과 자리스키 위상의 (3)의 (iv)). $F$는 $0$이 아닌 상수와 $G_1, \dots, G_r$의 거듭제곱(지수 $1$ 이상)의 곱이므로 $\mathbf{Z}_{\mathbb{P}}(F)$는 $\mathbf{Z}_{\mathbb{P}}(G_1), \dots, \mathbf{Z}_{\mathbb{P}}(G_r)$의 합집합이다. $\mathbf{Z}_{\mathbb{P}}(G_i) \subseteq \mathbf{Z}_{\mathbb{P}}(G_j)$이면 $G_j \in G_iS$이고 두 기약원은 연관원이므로 $i = j$이다. [[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)에 의해 (i)이 성립한다.

(iii) $F'$에서 얻은 기약원을 $G_1', \dots, G_{r'}'$이라 하자. $F$와 $F'$을 나누는 기약원이 같으면 $r = r'$이고 $G_i'$을 다시 늘어놓아 $G_i$와 연관원이게 할 수 있으므로 $\mathbf{Z}_{\mathbb{P}}(F) = \mathbf{Z}_{\mathbb{P}}(F')$이다. 거꾸로 두 집합이 같으면 (ii)에 의해 $G_1 \cdots G_rS = G_1' \cdots G_{r'}'S$이므로 두 곱은 연관원이다. $G_i$는 $G_1' \cdots G_{r'}'$을 나누므로 어느 $G_j'$과 연관원이고, 거꾸로도 그렇다. $F$도 $F'$도 기약원의 제곱으로 나누어떨어지지 않으면 $F$는 $G_1 \cdots G_r$과, $F'$은 $G_1' \cdots G_{r'}'$과 연관원이다. $S$의 가역원은 $0$이 아닌 상수이므로, 두 집합이 같으면 $F' = cF$이다. 거꾸로는 분명하다.

**3의 증명.** (i) $(s, t) \ne 0$이면 $s^3$이나 $t^3$이 $0$이 아니므로 점이 정해지고, $(s, t)$를 $c$배 하면 네 좌표가 모두 $c^3$배 된다. $C \subseteq \mathbf{Z}_{\mathbb{P}}(Q_1, Q_2, Q_3)$은 대입하면 나온다. $p = [x : y : z : w]$가 세 식의 공통 영점이라 하자. $x \ne 0$이면 $x = 1$로 잡아 $z = y^2$, $w = yz = y^3$이고 $p$는 $[1 : y]$의 상이다. $x = 0$이면 $y^2 = 0$에서 $y = 0$이고 $z^2 = yw = 0$이므로 $p = [0 : 0 : 0 : 1]$이고, $[0 : 1]$의 상이다. 첫째 좌표가 $0$이 아닌 상은 $s \ne 0$에서만 나오고 $\frac{t}{s} = \frac{y}{x}$로 $[s : t]$가 정해지므로 이 함수는 단사이다.

(ii) 진술의 준동형을 $\theta$라 하고 $J = Q_1S + Q_2S + Q_3S$라 하자. $\theta(Q_i) = 0$이므로 $J \subseteq \operatorname{Ker} \theta$이다. $X^aY^{b}Z^{c}W^{e}$에서 $b + c \ge 2$이면 $Y^2$, $YZ$, $Z^2$ 가운데 하나로 나누어떨어진다. 그것을 각각 $XZ$, $XW$, $YW$로 바꾼 단항식은 처음의 것과 $J$의 원소만큼 다르고, 전체 차수는 같으며, $Y$와 $Z$의 지수의 합은 $1$ 이상 줄어든다. 되풀이하면 모든 $f \in S$는 $J$의 원소를 더해
$$
X^aW^e,\quad X^aYW^e,\quad X^aZW^e
$$
($a, e \ge 0$)의 일차결합으로 바뀐다. $\theta$는 이들을 차례로
$$
T_1^{3a}T_2^{3e},\ T_1^{3a+2}T_2^{3e+1},\ T_1^{3a+1}T_2^{3e+2}
$$
로 보낸다. $T_1$의 지수를 $3$으로 나눈 나머지가 $0, 2, 1$이므로 이들은 서로 다른 단항식이고 일차독립이다. $f \in \operatorname{Ker} \theta$이면 바꾼 일차결합의 계수가 모두 $0$이므로 $f \in J$이다. 따라서 $\operatorname{Ker} \theta = J$이다. $S/J$는 정역 $k[T_1, T_2]$의 부분환과 동형이므로 $J$는 소 아이디얼이다.

$F$가 동차다항식이면 $\theta(F)(s, t) = F(s^3, s^2t, st^2, t^3)$이다. $F$의 차수가 $1$ 이상이면 $(0, 0)$에서 양쪽이 $0$이고 차수가 $0$이면 $F$는 상수이므로, $k$가 무한집합이라는 것에서 $F \in \operatorname{Van}_{\mathbb{P}}(C)$인 것은 정확히 $\theta(F) = 0$일 때이다. $\operatorname{Van}_{\mathbb{P}}(C)$와 $J$는 같은 동차다항식을 원소로 갖는 동차 아이디얼이므로 같다. $J$가 소 아이디얼이므로 $C$는 기약이다(사영 대수적 집합과 자리스키 위상의 (3)의 (iv)).

(iii) 위의 세 가지 단항식 가운데 $d$차인 것의 잉여류는 $S(C)_d$를 생성하고, $\theta$에 의한 상이 일차독립이므로 $S(C)_d$의 기저이다. 그 개수는 $(d + 1) + d + d = 3d + 1$이다. $\dim_k S_1 = 4$, $\dim_k S_2 = 10$이므로(동차 아이디얼의 (1)) $\dim_k(J \cap S_1) = 0$이고 $\dim_k(J \cap S_2) = 10 - 7 = 3$이다. $J = g_1S + g_2S$라 하자. $J$는 동차 아이디얼이고 $J \cap S_0 = J \cap S_1 = \{0\}$이므로 $g_1$과 $g_2$의 $0$차와 $1$차 동차 부분은 $0$이다. 따라서 $h = g_1a + g_2b$의 $2$차 동차 부분은 $a_{(0)}(g_1)_{(2)} + b_{(0)}(g_2)_{(2)}$이고, $J \cap S_2$는 원소 둘로 생성되는 벡터공간이다. 이것은 $3$차원이라는 것에 어긋난다.

(iv) $[t : t^2 : t^3 : 1]$은 $[1 : t : t^2 : t^3]$으로, $[0 : 0 : 1 : 0]$은 $[0 : 0 : 0 : 1]$로 간다. (i)의 증명에서 $C$는 정확히 이런 점들로 이루어진다.

**4의 증명.** 소멸 아이디얼은 동차 좌표환과 원뿔의 (5)이다. 그 항목에 의해 $E$는 $\mathbb{P}^1(k)$와 위상동형이고, $\mathbb{P}^1(k)$는 기약이므로(사영 대수적 집합과 자리스키 위상의 (7)) $E$도 기약이다(기약인 위상공간의 (5)). 세 등식은 $X$, $Y$, $Z$ 자리에 차례로 $1$을 넣고 남은 두 좌표를 $a_1, a_2$로 쓴 것이다(사영 대수적 집합과 자리스키 위상의 (4)).

**5의 증명.** $p_i = [v_i]$라 하자. $i \ne j$이면 $v_i$와 $v_j$는 일차독립이므로(체 위의 사영공간의 (1)의 (iii)) $v_i$에서 $0$이고 $v_j$에서 $0$이 아닌 일차식 $\ell_i \in S_1$이 있다. $v_i$, $v_j$로 시작하는 $k^{n+1}$의 기저에서 $v_j$의 계수를 읽는 일차식이다((1)의 증명의 $y_j$). $v_j$에서 $0$이 아닌 $X_m$도 있다. $j$를 뺀 $d - 1$개의 $\ell_i$의 곱에 $X_m^{e-d+1}$을 곱한 것이 원하는 $F \in S_e$이다. $F \in S_e$를 $(F(v_1), \dots, F(v_d))$로 보내는 선형사상 $S_e \to k^d$의 핵은 $\operatorname{Van}_{\mathbb{P}}(D) \cap S_e$이고, 앞의 $d$개의 다항식의 상은 $0$이 아닌 성분이 하나씩 다른 자리에 있으므로 이 사상은 전사이다. 차원 정리에 의해 $\dim_k S_e - \dim_k(\operatorname{Van}_{\mathbb{P}}(D) \cap S_e) = d$이고([[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)), 왼쪽은 $\dim_k S(D)_e$이다(동차 좌표환과 원뿔의 (2)의 (i)).
:::

## 예시와 반례

:::example[한 직선 위의 네 점]
(5)에서 $e \ge d - 1$을 줄이지 못하는 경우가 있습니다. $\mathbb{P}^2(k)$의 한 직선 위에 점 넷이 있다고 합시다. 직선 위에서 이차식은 부정원이 둘인 이차 동차다항식이 되므로 $\dim_k S(D)_2 \le 3$이고 $4$가 아닙니다. 세 점에서 $0$인 이차식은 넷째 점에서도 $0$입니다. $e = 3$이면 (5)에 의해 $4$차원입니다. 어느 세 점도 한 직선에 있지 않은 네 점이면 $e = 2$에서 이미 $4$차원입니다. 고른 점이 아닌 세 점은 직선 둘로 덮이고, 두 직선이 고른 점을 지나지 않게 잡을 수 있기 때문입니다.
:::

:::example[비틀린 삼차곡선에서 식 하나를 빼면]
$Q_1 = XZ - Y^2$과 $Q_2 = XW - YZ$만의 공통 영점은 $C$와 직선 $\mathbf{Z}_{\mathbb{P}}(X, Y)$의 합집합입니다. $x \ne 0$이면 $C$의 점이고, $x = 0$이면 $y = 0$이고 $z$와 $w$는 자유롭기 때문입니다. $Q_3$이 이 직선에서 $[0 : 0 : 0 : 1]$만 남깁니다.
:::

:::counterexample[실수 위의 이차식 하나]
$k = \mathbb{R}$, $n = 2$이고 $F = X_1^2 + X_2^2$이라 합시다. $F$는 기약원이지만 $\mathbf{Z}_{\mathbb{P}}(F) = \{[0 : 0 : 1]\}$이고 그 소멸 아이디얼은 (1)에 의해 $X_1S + X_2S$입니다. $FS$가 아닙니다. (2)에서 $k$가 대수적으로 닫혀 있다는 가정을 뺄 수 없습니다.
:::

:::counterexample[점 하나뿐인 사영공간의 식 하나]
$n = 0$이고 $F = X_1$이면 $\mathbf{Z}_{\mathbb{P}}(F) = \emptyset$입니다. (2)의 (i)에서 $n \ge 1$이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$\mathbb{P}^3(k)$의 두 점 $[1 : 0 : 0 : 0]$과 $[0 : 1 : 0 : 0]$을 지나는 직선의 소멸 아이디얼은 무엇입니까?]
$W$는 처음 두 좌표만 $0$이 아닐 수 있는 벡터의 공간이고, $W$에서 $0$인 일차식은 $X_3$과 $X_4$의 일차결합입니다. (1)에 의해 소멸 아이디얼은 $X_3S + X_4S$이고 $S(\mathbb{P}(W)) \cong k[T_1, T_2]$입니다.
:::

:::check[$k$가 대수적으로 닫혀 있을 때 $F = X_1^2X_2$와 $F' = X_1X_2^3$은 $\mathbb{P}^2(k)$에서 같은 집합을 정합니까? $F' = cF$입니까?]
두 다항식을 나누는 기약원은 상수배를 빼고 $X_1$과 $X_2$로 같으므로 같은 집합, 곧 두 직선의 합집합을 정합니다. 차수가 다르므로 $F' = cF$는 아닙니다. 두 식 모두 기약원의 제곱으로 나누어떨어지므로 (2)의 (iii)의 뒤 문장에 어긋나지 않습니다.
:::
