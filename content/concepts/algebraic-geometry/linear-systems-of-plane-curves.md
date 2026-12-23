---
title: 조건을 만족하는 곡선의 공간
title_en: Spaces of Plane Curves with Prescribed Multiplicities
aliases: [곡선의 일차 조건, 점을 지나는 곡선의 공간, 중복도 조건을 만족하는 곡선, 선형계, linear system of plane curves, curves through given points, conditions imposed by points]
kind: lemma
field: algebraic-geometry
msc: ["14H50"]
level: undergrad
summary: 정해진 점들을 지나거나 그 점들에서 중복도가 정해진 수 이상인 d차 동차다항식 전체는 벡터공간을 이룬다. 그 차원이 단항식의 개수에서 조건의 개수를 뺀 수 이상임을 아무 체에서 증명하고, 차수가 크면 둘이 같음을 보인다. 점의 개수가 적으면 그 점들을 모두 지나는 곡선이 있다는 것이 따라온다.
requires: [field, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, span-and-independence-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, projective-plane-over-a-field, lines-in-the-projective-plane, quotient-by-two-coprime-forms, truncated-polynomials-at-points, plane-algebraic-curve, multiplicity-of-a-point-on-a-curve, five-points-determine-a-conic]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, 식 (1)과 그 뒤의 문단, p.10"
    checked: original
    note: "출처는 복소수 위에서 S_d 의 차원이 d + 2 개에서 2 개를 고르는 이항계수 D 이고, 점 하나를 지난다는 조건이 계수에 대한 일차방정식 하나라는 것을 적는다. 이어 'general position' 에 있는 D − 1 개의 점을 지나는 d차 곡선은 하나이고 D 개의 점을 지나는 곡선은 없을 것으로 기대한다('we expect')고 한다. 진술 (5)의 (i)은 기대가 아니라 언제나 성립하는 쪽, 곧 점이 D − 1 개 이하이면 곡선이 적어도 하나 있다는 것이다. 이 항목은 바탕을 아무 체로 하고 점마다 중복도를 정한다."
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, Theorem 8 앞의 문단, p.12; 5절 Further Reading and Exercises, Exercise 16의 4, p.23"
    checked: original
    note: "출처는 점의 집합이 주는 조건 가운데 독립인 것이 모자랄 때 'fails to impose' 라는 말을 쓰고, 한 직선 위의 아홉 점이 3차 동차다항식에 주는 조건은 다섯이 모자란다는 예를 든다. 진술 (3)의 (i)의 조건이 성립하지 않는 경우이다. 한 직선 위의 k 개의 점은 d ≤ k − 1 일 때 k − (d + 1) 만큼 모자란다는 말도 있고, Exercise 16의 4 가 그 증명을 문제로 낸다. 확인 질문 '한 직선 위의 서로 다른 세 점을 지나는 $1$차 곡선의 공간은 몇 차원입니까?'은 k = 3, d = 1 인 경우이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., Proposition 10.1 의 증명, p.40; 식 (10.3) 뒤의 문단, p.44; 20절 Rational surfaces. Del Pezzo surfaces., k = 5, 7, 8 인 경우, p.92–93"
    checked: original
    note: "출처는 삼차식의 열 계수 가운데 셋이 0 인 것이 (1 : 0 : 0) 에서 특이할 조건이고 그 부분공간의 'complex codimension' 이 3 이라고 적는다. 진술 (2)에서 점 하나와 중복도 2 를 쓴 것이다. p.44 는 여덟 점에서 0 이라는 조건이 삼차식의 10 차원 공간에 주는 여덟 일차 조건이 독립일 것으로 기대하고, 독립임을 보이는 일은 생략한다. p.92–93 은 다섯 점에서 0 인 삼차식의 공간이 5 차원이라는 것과, 일곱 점 가운데 하나에서 특이하고 나머지 여섯을 지나는 삼차곡선처럼 특이점의 자리를 정한 곡선을 증명 없이 쓴다. 뒤의 것은 조건이 3 + 6 = 9 개라 (2)에 의해 그런 삼차곡선이 있다."
  - ref: katz-curves-in-cages
    loc: "3절 high degree curves in cages, p.5(계수의 개수), p.8"
    checked: original
    note: "출처는 d차 이하의 두 변수 다항식의 계수가 (d + 1)(d + 2)/2 개라는 것을 세고, (d² + 3d)/2 개의 점이 주어지면 그 점을 모두 지나는 d차 곡선이 있다고 한다. 점 하나가 계수에 동차인 일차방정식 하나를 주기 때문이다. (5)의 (i)과 증명이 이것이다."
  - ref: ren-et-al-cayley-bacharach-formulas
    loc: "1절 Introduction, p.2"
    checked: original
    note: "출처는 여덟 점을 지나는 삼차곡선의 식의 공간이 10 − 8 = 2 차원 이상이라는 셈을 쓴다. (2)에서 d = 3, r = 8 이고 e_i 가 모두 1 인 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. $d \ge 0$은 정수이고, $S_d \subseteq S$는 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체(영다항식도 든다)의 벡터공간으로 [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 것이다. 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원 $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 곡선과 "지난다"는 [[plane-algebraic-curve|사영평면의 대수곡선]], 중복도 $\mathsf{m}_P(H)$는 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 것이고, $\mathsf{U}_N$과 $\lambda_{M,N}$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이다.

$r \ge 0$이고 $P_1, \dots, P_r$은 [[projective-plane-over-a-field|체 위의 사영평면]] $\mathbb{P}^2(k)$의 서로 다른 점이며 $e_1, \dots, e_r \ge 0$은 정수라 하자. $1 \le i \le r$인 $i$마다 $M_i[0 : 0 : 1] = P_i$인 $M_i \in GL_3(k)$를 하나씩 두고,
$$
\begin{aligned}
W = \{H \in S_d :{}& H = 0 \text{이거나, 모든} \\
& i \text{에서 } \mathsf{m}_{P_i}(H) \ge e_i\}
\end{aligned}
$$
라 한다. $r = 0$이면 $W = S_d$이다. 다음이 성립한다.

1. (부분공간) $H \in S_d$에 대하여, $H \in W$인 것은 정확히 모든 $i$에서 $\lambda_{M_i,e_i}(H) = 0$일 때이다. $W$는 $S_d$의 부분공간이다.
2. (차원의 아래 한계) $W$는 유한차원이고
   $$
   \begin{aligned}
   2\dim_k W &\ge (d + 1)(d + 2) \\
   &\quad - \sum_{i=1}^{r} e_i(e_i + 1)
   \end{aligned}
   $$
   이다. 따라서 오른쪽이 양수이면, 모든 $i$에서 $\mathsf{m}_{P_i}(H) \ge e_i$이고 $0$이 아닌 $H \in S_d$가 있다.
3. (등호)
   - (i) (2)에서 등호가 성립하는 것은 정확히, 모든 $u_1 \in \mathsf{U}_{e_1}, \dots, u_r \in \mathsf{U}_{e_r}$에 대하여 $\lambda_{M_i,e_i}(H) = u_i$ ($1 \le i \le r$)인 $H \in S_d$가 있을 때이다.
   - (ii) $d \ge e_1 + \cdots + e_r - 1$이면 (2)에서 등호가 성립한다.
4. (쓸모없는 조건과 너무 큰 조건) $e_i = 0$인 $i$의 조건은 빼도 $W$가 같다. $e_i > d$인 $i$가 있으면 $W = \{0\}$이다.
5. (점을 지나는 곡선) $e_1 = \cdots = e_r = 1$이라 하자. $W$는 $H(P_1) = \cdots = H(P_r) = 0$인 $H \in S_d$ 전체이다.
   - (i) $d \ge 1$이고 $2r \le d(d + 3)$이면 $P_1, \dots, P_r$을 모두 지나는 $d$차 곡선이 있다.
   - (ii) $d \ge r - 1$이면 $2\dim_k W = (d + 1)(d + 2) - 2r$이다.
   - (iii) $P$가 $P_1, \dots, P_r$과 다른 점이고 $W' = \{H \in W : H(P) = 0\}$이면, $\dim_k W' = \dim_k W$이거나 $\dim_k W' = \dim_k W - 1$이다. 앞의 경우는 정확히 $W$의 모든 원소가 $P$에서 $0$일 때이다.

$k$가 유한체여도 모두 성립한다. 이때도 $P_i$는 $\mathbb{P}^2(k)$의 점이고 $H$의 계수는 $k$의 원소이다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$ the polynomial ring in three indeterminates. Let $d \ge 0$ be an integer and let $S_d \subseteq S$ be the vector space of homogeneous polynomials of degree $d$, including zero, as in the entry on the quotient by two coprime forms. Curves and the phrase "passes through" are those of the entry on algebraic curves in the projective plane, the multiplicity $\mathsf{m}_P(H)$ is that of the entry on the multiplicity of a point on a curve, and $\mathsf{U}_N$ and $\lambda_{M,N}$ are those of the entry on truncated polynomials at points.

Let $r \ge 0$, let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$, and let $e_1, \dots, e_r \ge 0$ be integers. For each $i$ with $1 \le i \le r$ let $M_i \in GL_3(k)$ satisfy $M_i[0 : 0 : 1] = P_i$, and put
$$
\begin{aligned}
W = \{H \in S_d :{}& H = 0, \text{ or for every } i \\
& \mathsf{m}_{P_i}(H) \ge e_i\}.
\end{aligned}
$$
If $r = 0$, then $W = S_d$. The following hold.

1. (Subspace) For $H \in S_d$ we have $H \in W$ if and only if $\lambda_{M_i,e_i}(H) = 0$ for every $i$. The set $W$ is a subspace of $S_d$.
2. (Lower bound for the dimension) $W$ is finite-dimensional and
   $$
   \begin{aligned}
   2\dim_k W &\ge (d + 1)(d + 2) \\
   &\quad - \sum_{i=1}^{r} e_i(e_i + 1).
   \end{aligned}
   $$
   Hence if the right-hand side is positive, there is a nonzero $H \in S_d$ with $\mathsf{m}_{P_i}(H) \ge e_i$ for every $i$.
3. (Equality)
   - (i) Equality holds in (2) if and only if for all $u_1 \in \mathsf{U}_{e_1}, \dots, u_r \in \mathsf{U}_{e_r}$ there is an $H \in S_d$ with $\lambda_{M_i,e_i}(H) = u_i$ ($1 \le i \le r$).
   - (ii) If $d \ge e_1 + \cdots + e_r - 1$, then equality holds in (2).
4. (Vacuous and excessive conditions) A condition with $e_i = 0$ may be dropped without changing $W$. If $e_i > d$ for some $i$, then $W = \{0\}$.
5. (Curves through points) Let $e_1 = \cdots = e_r = 1$. Then $W$ is the set of all $H \in S_d$ with $H(P_1) = \cdots = H(P_r) = 0$.
   - (i) If $d \ge 1$ and $2r \le d(d + 3)$, there is a curve of degree $d$ passing through all of $P_1, \dots, P_r$.
   - (ii) If $d \ge r - 1$, then $2\dim_k W = (d + 1)(d + 2) - 2r$.
   - (iii) Let $P$ be a point different from $P_1, \dots, P_r$ and let $W' = \{H \in W : H(P) = 0\}$. Then $\dim_k W' = \dim_k W$ or $\dim_k W' = \dim_k W - 1$, and the former happens exactly when every element of $W$ vanishes at $P$.

All of this holds for finite fields $k$ as well; the $P_i$ are then still points of $\mathbb{P}^2(k)$ and the coefficients of $H$ are elements of $k$.
:::

## 직관

$d$차 동차다항식의 계수는 $\frac{(d + 1)(d + 2)}{2}$개입니다. "점 $P$를 지난다"는 조건은 이 계수들에 대한 일차방정식 하나이고, "$P$에서 중복도가 $e$ 이상이다"는 조건은 $P$를 원점으로 옮긴 식에서 차수가 $e$보다 작은 항의 계수가 모두 $0$이라는 것이므로 일차방정식 $\frac{e(e + 1)}{2}$개입니다. 미지수의 개수에서 방정식의 개수를 뺀 만큼은 자유가 남습니다. 이것이 (2)입니다.

방정식 가운데 몇 개가 나머지에서 저절로 나오면 자유는 더 많이 남습니다. 그래서 (2)는 등식이 아니라 부등식입니다. 저절로 나오는 방정식이 하나도 없다는 말을 정확히 쓴 것이 (3)의 (i)이고, 차수가 충분히 크면 그렇다는 것이 (ii)입니다.

(2)는 "점을 알맞게 고르면"이라는 말 없이 성립합니다. 점들이 한 직선 위에 몰려 있어도 되고 체가 작아도 됩니다. 곡선이 있다는 것만 필요하면 점의 위치를 따지지 않고 개수만 세면 됩니다.

## 증명

:::idea
점을 하나씩 더하면서, 앞 공간에서 $\mathsf{U}_{e}$로 가는 선형사상의 핵을 취한다. 핵의 차원은 많아야 $\dim_k \mathsf{U}_{e}$만큼 줄어든다. 등호는 단계마다 이 사상이 전사라는 뜻이고, 앞 점들을 지나는 직선의 식을 곱해 전사임을 보인다.
:::

:::hint
$H \circ M_i$에서 $Z$에 $1$을 넣은 다항식의 항 가운데 어떤 것이 없어야 $\mathsf{m}_{P_i}(H) \ge e_i$입니까?
:::

:::hint
(3)의 (ii)에서는 앞의 점 $P_i$를 지나고 $P_j$를 지나지 않는 직선의 식을 $e_i$번씩 곱해 보세요. 이 곱은 $P_j$에서 $0$이 아닙니다.
:::

:::proof
"잘라 내기 항목"은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]를, "중복도 항목"은 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]을 뜻한다.

**(1)** $H = 0$이면 모든 $\lambda_{M_i,e_i}(H) = 0$이다. $H \in S_d$이고 $H \ne 0$이라 하자. $h = (H \circ M_i)(X, Y, 1)$에서 $X^aY^b$의 계수는, $a + b \le d$이면 $H \circ M_i$에서 $X^aY^bZ^{d-a-b}$의 계수이고 $a + b > d$이면 $0$이다([[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 (5)의 (ii)). 따라서 중복도 항목의 (1)의 (iii)에 의해 $\mathsf{m}_{P_i}(H) \ge e_i$인 것은 정확히 $h$에 전체 차수가 $e_i$보다 작은 항이 없을 때, 곧 $h \in \mathfrak{m}^{e_i}$일 때이다. 이것은 $\lambda_{M_i,e_i}(H) = 0$이라는 말이다. 잘라 내기 항목의 (3)의 (ii)에 의해 $\lambda_{M_i,e_i}$는 선형사상이므로 그것을 $S_d$로 제한한 사상의 핵은 $S_d$의 부분공간이고, $W$는 이런 부분공간 $r$개의 교집합이므로 부분공간이다.

**(2), (3)의 (i)** $0 \le j \le r$에 대하여 처음 $j$개의 점의 조건만으로 정한 공간을 $W_j$라 하자. $W_0 = S_d$이고 $W_r = W$이다. $1 \le j \le r$일 때 $\lambda_{M_j,e_j}$를 $W_{j-1}$로 제한한 선형사상을 $T_j : W_{j-1} \to \mathsf{U}_{e_j}$라 하면([[linear-maps-over-a-field|체 위의 선형사상과 핵]]) (1)에 의해 $\operatorname{Ker} T_j = W_j$이다. $S_d$는 유한차원이므로 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (1), (2)의 (i), (4)의 (iii)을 차례로 써서 모든 $W_j$가 유한차원이고
$$
\begin{aligned}
\dim_k W_j &= \dim_k W_{j-1} \\
&\quad - \operatorname{rank} T_j \\
&\ge \dim_k W_{j-1} \\
&\quad - \dim_k \mathsf{U}_{e_j}
\end{aligned}
$$
이며, 등호는 정확히 $T_j$가 전사일 때 성립한다. $j = 1, \dots, r$에서 더하고 $2\dim_k S_d = (d + 1)(d + 2)$([[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 (2))와 $2\dim_k \mathsf{U}_{e_j} = e_j(e_j + 1)$(잘라 내기 항목의 (2)의 (ii))을 넣으면 (2)의 부등식을 얻고, 등호는 정확히 모든 $T_j$가 전사일 때 성립한다. 오른쪽이 양수이면 $\dim_k W \ge 1$이므로 $W \ne \{0\}$이다.

모든 $T_j$가 전사라 하고 $u_1, \dots, u_r$이 주어졌다고 하자. $j$에 대한 귀납으로 $\lambda_{M_i,e_i}(H_j) = u_i$ ($1 \le i \le j$)인 $H_j \in S_d$가 있음을 보인다. $H_0 = 0$으로 둔다. $H_{j-1}$이 있으면 $T_j(H') = u_j - \lambda_{M_j,e_j}(H_{j-1})$인 $H' \in W_{j-1}$이 있다. $i < j$이면 $\lambda_{M_i,e_i}(H') = 0$이므로 $H_j = H_{j-1} + H'$이 조건을 만족한다. $H = H_r$이 (3)의 (i)의 $H$이다. 거꾸로 (3)의 (i)의 뒤 조건이 성립한다고 하자. $1 \le j \le r$이고 $u \in \mathsf{U}_{e_j}$이면, $u_j = u$이고 다른 $u_i$가 모두 $0$인 경우의 $H$는 $W_{j-1}$에 속하고 $T_j(H) = u$이다. 따라서 모든 $T_j$가 전사이다.

**(3)의 (ii)** $d \ge e_1 + \cdots + e_r - 1$이라 하고 $1 \le j \le r$일 때 $T_j$가 전사임을 보인다. $e_j = 0$이면 $\mathsf{U}_{e_j} = \{0\}$이므로 전사이다. $e_j \ge 1$이라 하자. $1 \le i < j$마다 $P_i$를 지나고 $P_j$를 지나지 않는 직선이 있다([[lines-in-the-projective-plane|사영평면의 직선]]의 (7)의 (iii)). 그 식을 $L_i$라 하고 $G = L_1^{e_1} \cdots L_{j-1}^{e_{j-1}}$이라 하자($j = 1$이면 $G = 1$). $G$는 $c = e_1 + \cdots + e_{j-1}$차 동차다항식이고 $P_j$에서 $0$이 아니며, $i < j$이면 $\mathsf{m}_{P_i}(G) \ge e_i$이다(중복도 항목의 (2)의 (i), (ii)). 잘라 내기 항목의 (3)의 (iii)에 의해 $g = \lambda_{M_j,e_j}(G)$는 $\mathsf{U}_{e_j}$의 가역원이다.

$u \in \mathsf{U}_{e_j}$라 하자. $d - c \ge e_j - 1 \ge 0$이므로 잘라 내기 항목의 (3)의 (v)에 의해 $\lambda_{M_j,e_j}(K) = ug^{-1}$인 $K \in S_{d-c}$가 있다. $GK \in S_d$이고 $\lambda_{M_j,e_j}$는 환 준동형이므로 $\lambda_{M_j,e_j}(GK) = u$이다. $GK \ne 0$이면 $i < j$에서 $\mathsf{m}_{P_i}(GK) \ge \mathsf{m}_{P_i}(G) \ge e_i$이므로, 어느 경우에나 $GK \in W_{j-1}$이다. 따라서 $T_j$는 전사이다.

**(4)** $0$이 아닌 $H$에서 $\mathsf{m}_{P_i}(H) \ge 0$은 늘 참이므로 첫 문장이 성립한다. $H \in S_d$이고 $H \ne 0$이면 $\mathsf{m}_{P_i}(H) \le d$이므로(중복도 항목의 (2)의 (i)) $e_i > d$이면 $H \notin W$이다.

**(5)** 중복도 항목의 (2)의 (i)에 의해, $0$이 아닌 $H$에서 $\mathsf{m}_{P_i}(H) \ge 1$인 것은 정확히 $H(P_i) = 0$일 때이다. (i) $(d + 1)(d + 2) - 2r = d(d + 3) + 2 - 2r \ge 2$이므로 (2)에 의해 $0$이 아닌 $H \in W$가 있고, $d \ge 1$이므로 $H$는 곡선이다. (ii) (3)의 (ii)이다. (iii) 점 $P$와 중복도 $1$을 더한 것이 $W'$이다. (2)의 증명에서 $\dim_k \mathsf{U}_1 = 1$이므로 차원은 $T(H) = 0$인지에 따라 $0$이나 $1$만큼 줄어든다. 여기서 $T$는 $W$에서 $\mathsf{U}_1$로 가는 그 선형사상이다. 줄어들지 않는 것은 정확히 $\operatorname{Ker} T = W$일 때, 곧 $W' = W$일 때이다.
:::

## 예시와 반례

:::example[점 다섯과 이차곡선, 점 아홉과 삼차곡선]
$d = 2$이면 $d(d + 3) = 10$이므로 점이 다섯 이하일 때 그 점을 모두 지나는 이차곡선이 있습니다. [[five-points-determine-a-conic|다섯 점을 지나는 이차곡선]]의 (1)이 이것입니다. $d = 3$이면 $d(d + 3) = 18$이므로 점 아홉까지는 언제나 삼차곡선이 지납니다. 두 경우 모두 점의 위치와 체의 크기에 조건이 없습니다.
:::

:::example[특이점의 자리를 정한 삼차곡선]
$d = 3$, $r = 1$, $e_1 = 2$이면 $3 \ge 2 - 1$이므로 (3)의 (ii)에 의해 $2\dim_k W = 20 - 6$, 곧 $\dim_k W = 7$입니다. $P_1 = [0 : 0 : 1]$이면 $W$는 삼차 단항식 열 개 가운데 $Z^3$, $XZ^2$, $YZ^2$을 뺀 일곱 개가 생성하는 공간입니다.
:::

:::example[원소가 둘인 체의 일곱 점을 모두 지나는 삼차곡선]
$k$의 원소가 $0$, $1$뿐이면 $\mathbb{P}^2(k)$의 점은 일곱입니다. $2 \cdot 7 \le 18$이므로 (5)의 (i)에 의해 일곱 점을 모두 지나는 삼차곡선이 있습니다. $X^2Y + XY^2 = XY(X + Y)$가 그 예입니다. $x, y \in k$이면 $x$, $y$, $x + y$ 가운데 하나는 $0$이기 때문입니다.
:::

:::counterexample[두 점에서 중복도 $2$를 요구한 이차곡선]
$d = 2$, $r = 2$, $e_1 = e_2 = 2$이면 (2)의 오른쪽은 $12 - 6 - 6 = 0$입니다. 그러나 $W \ne \{0\}$입니다. 직선 $P_1P_2$의 식을 $L$이라 하면 $L^2 \in W$입니다. 거꾸로 $H \in W$이고 $H \ne 0$이면 두 점의 중복도의 합이 $4 > 2$이므로 점에서 곡선의 중복도, 특이점과 접선의 (8)의 (iii)에 의해 $L \mid H$입니다. $H = LH'$으로 쓰면 중복도의 덧셈에 의해 $\mathsf{m}_{P_i}(H') \ge 1$이므로 $1$차 곡선 $H'$도 두 점을 지나고, $H'$은 $L$의 상수배입니다. 따라서 $\dim_k W = 1$입니다. $d = 2$는 (3)의 (ii)의 조건 $d \ge 3$에서 하나 모자랍니다.
:::

:::counterexample[다섯 점에서 중복도 $2$를 요구한 사차곡선]
$d = 4$, $r = 5$이고 모든 $e_i = 2$이면 (2)의 오른쪽은 $30 - 30 = 0$입니다. 다섯 점을 지나는 이차곡선 $C$가 있고, 중복도의 덧셈에 의해 $\mathsf{m}_{P_i}(C^2) = 2\,\mathsf{m}_{P_i}(C) \ge 2$이므로 $C^2 \in W$입니다. 다섯 점을 어떻게 잡아도 $\dim_k W \ge 1$이어서 (2)의 등호는 성립하지 않습니다.
:::

## 확인 질문

:::check[한 직선 위의 서로 다른 세 점을 지나는 $1$차 곡선의 공간은 몇 차원입니까?]
$1$차원입니다. $d = 1$, $r = 3$이면 (2)의 오른쪽은 $6 - 6 = 0$이지만, 그 직선의 식 $L$이 $W$의 원소입니다. 두 점만으로 $W$는 (5)의 (ii)에 의해 $1$차원이고 $L$의 상수배 전체입니다. 셋째 점에서 $L$이 이미 $0$이므로 (5)의 (iii)에서 차원이 줄지 않습니다. 세 점이 한 직선 위에 있지 않으면 셋째 점에서 차원이 $0$으로 줄어듭니다.
:::

:::check[원소가 둘인 체에서 일곱 점을 모두 지나는 이차곡선이 있습니까?]
없습니다. (5)의 (i)은 $2r \le 10$일 때의 말이라 $r = 7$에서는 아무것도 알려 주지 않으므로 직접 따집니다. $H = aX^2 + bY^2 + cZ^2 + pXY + qYZ + rXZ$가 일곱 점에서 모두 $0$이라 하면 $[1 : 0 : 0]$, $[0 : 1 : 0]$, $[0 : 0 : 1]$에서 $a = b = c = 0$이고, $[1 : 1 : 0]$, $[0 : 1 : 1]$, $[1 : 0 : 1]$에서 $p = q = r = 0$입니다.
:::
