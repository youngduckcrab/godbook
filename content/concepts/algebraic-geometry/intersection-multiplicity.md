---
title: 교점의 중복도
title_en: Intersection Multiplicity
aliases: [두 곡선의 교점의 중복도, 교차 중복도, 만나는 횟수, intersection multiplicity, intersection number of two plane curves at a point]
kind: definition
field: algebraic-geometry
msc: ["14H50", "14C17"]
level: undergrad
summary: 두 곡선이 한 점에서 얼마나 깊이 만나는지를 나타내는 수를 정의한다. 점을 원점으로 옮기고 차수가 N 이상인 항을 버린 다항식환을 두 식이 생성하는 아이디얼로 나누면, 두 곡선의 공통인수가 그 점을 지나지 않을 때 몫의 차원은 N 이 커져도 어느 자리부터 변하지 않는다. 그 값이 교점의 중복도이고, 점을 옮기는 방법과 무관하며 사영변환과 체의 확대에서 변하지 않는다.
requires: [field, truncated-polynomials-at-points, homogenization, total-degree-and-homogeneous-polynomials, plane-algebraic-curve, projective-transformation, dimension-over-a-field, ideal, quotient-ring, ring-homomorphism, quotient-module, rank-nullity-over-a-field, linear-maps-over-a-field, homomorphism-through-a-quotient-ring, product-of-ideals, basis-over-a-field, basis-extension-over-a-field, invertible-matrix-over-a-field, quotient-by-two-coprime-forms, substitution-in-several-variables, ideal-generated-by-finitely-many-elements, finite-preimages-lemma, finite-sums-in-a-ring]
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "1절 Introduction, p.1; 5절 Appendix: Intersection multiplicity of algebraic curves, p.12"
    checked: original
    note: "출처는 공통인수가 없는 두 동차다항식 A, B 와 점 P 에 대하여, 분모와 분자의 차수가 같고 분모가 P 에서 0 이 아닌 분수 전체의 환 R_P 를 A 와 B 가 생성하는 아이디얼로 나눈 몫의 차원을 교점의 중복도로 정의한다. 이 항목은 분모를 들이지 않고, 차수가 N 이상인 항을 버린 환 𝖴_N 의 몫의 차원이 멈춘 값으로 정의한다. 두 식이 공통인수를 갖더라도 그것이 P 를 지나지 않으면 정한다는 점도 다르다. p.1 은 포물선 y = x² 이 접하는 x축과는 중복도 2 로, y축과는 중복도 1 로 만난다는 예를 든다. 앞의 것이 예시 '포물선과 꼭짓점에서의 접선'의 두 곡선이다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.17, 식 (4.2), (4.3)"
    checked: original
    note: "출처는 복소수 위에서 점 (1 : 0 : 0) 둘레의 좌표로 쓴 두 식 f, g 에 대하여, 원점에서 분모가 0 이 아닌 유리식의 환 R 의 몫 R/(f, g)R 의 차원을 교점의 중복도로 정의하고, 이 차원이 유한한 것은 다음 절의 증명에서 드러난다고 적는다. 직선 x₂ = 0 과 곡선 x₀x₂ − x₁² = 0 이 이 점에서 중복도 2 로 만난다는 예가 있다. 예시 '포물선과 꼭짓점에서의 접선'은 이것과 같은 두 곡선이다."
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, Theorem 6 (Bézout's Theorem) 다음의 문단, p.9"
    checked: original
    note: "출처는 교점을 알맞게 세는 방법을 가군의 길이로 정의할 수 있다고만 말하고, 곡선을 조금 움직였을 때 그 점으로 모여드는 교점의 개수라는 직관을 든다. 직선 y = 0 을 y = t²z 로 움직이면 포물선 yz = x² 과 두 점에서 만나고 두 점이 한 점으로 모인다는 예가 있다. 직관의 첫 문단은 같은 예를 쓴다."
  - ref: chen-napkin
    loc: "Bonus: Bézout's theorem 장의 Non-radical ideals 절, tex/alg-geom/bezout.tex:40–57"
    checked: original
    note: "출처는 포물선 zy = x² 과 직선 y = 0 이 겹친 점 하나에서 만나고, 그 아이디얼 (zy − x², y) = (x², y) 가 근기 아이디얼(radical)이 아니라는 것을 예로 들어, 중복도를 세려면 점집합이 아니라 아이디얼을 보아야 한다고 말한다. 예시 '포물선과 꼭짓점에서의 접선'에서 아이디얼 YA + X²A 를 얻는 것과 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $A = k[X, Y]$, $S = k[X, Y, Z]$, 아이디얼 $\mathfrak{m}^N \subseteq A$와 $\mathfrak{m} = \mathfrak{m}^1$, 잘라 낸 다항식환 $\mathsf{U}_N = A/\mathfrak{m}^N$, 함수 $\lambda_{M,N} : S \to \mathsf{U}_N$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이고, $H \circ M$은 [[homogenization|동차화]]의 것이다. $0$ 이상인 정수 $d$에 대하여 $S_d$는 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체에 영다항식을 넣은 집합이다. 점에서 동차다항식이 $0$인지는 [[plane-algebraic-curve|사영평면의 대수곡선]]의 뜻이고, $MP$는 [[projective-transformation|사영변환]]의 것이다. $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]이다.

**잘라 낸 몫의 차원.** $I$가 $A$의 [[ideal|아이디얼]]이고 $N \ge 0$이 정수일 때
$$
\mathsf{h}_N(I) = \dim_k A/(I + \mathfrak{m}^N)
$$
이라 한다. 오른쪽은 $k$ 위의 벡터공간으로 본 [[quotient-ring|몫환]]의 차원이고, (1)의 (i)에 의해 유한하다.

$F, G \in S$가 $0$이 아닌 동차다항식이고 $m = \operatorname{tdeg} F$, $n = \operatorname{tdeg} G$이며 $P \in \mathbb{P}^2(k)$라 하자.

**점에서 본 두 식.** $M \in GL_3(k)$이고 $M[0 : 0 : 1] = P$일 때, $f = (F \circ M)(X, Y, 1)$과 $g = (G \circ M)(X, Y, 1)$을 **$M$으로 본 $P$에서의 $F$와 $G$의 식**이라 한다. 아이디얼 $fA + gA$를 $I_M(F, G)$로 쓴다.

**공통인수가 점을 지난다.** $F$와 $G$를 모두 나누고 $D(P) = 0$인 동차다항식 $D \in S$가 있을 때 **$F$와 $G$의 공통인수가 $P$를 지난다**고 한다. $F$와 $G$에 공통인수가 없으면 어느 점에서도 그렇지 않다.

**교점의 중복도.** $F$와 $G$의 공통인수가 $P$를 지나지 않는다고 하자. (2)의 (ii)에 의해 $\mathsf{h}_N(I_M(F, G)) = \mathsf{h}_{N+1}(I_M(F, G))$인 $N \ge 0$이 있고, 그때의 값 $\mathsf{h}_N(I_M(F, G))$는 그런 $N$을 고르는 방법과 무관하며, (3)에 의해 $M$과도 무관하다. 이 값을 $\mathsf{i}_P(F, G)$로 쓰고 $P$에서 $F$와 $G$의 **교점의 중복도**(intersection multiplicity)라 한다. $F$와 $G$의 공통인수가 $P$를 지나면 $\mathsf{i}_P(F, G)$를 정하지 않는다. "$\mathsf{i}_P(F, G)$가 정해진다"는 $F$와 $G$의 공통인수가 $P$를 지나지 않는다는 뜻이다. $P$가 두 곡선 위에 있지 않아도, $F$나 $G$가 상수여도 된다.

다음이 성립한다.

1. (잘라 낸 몫의 차원) $I$가 $A$의 아이디얼이고 $N \ge 0$이 정수라 하자.
   - (i) $A/(I + \mathfrak{m}^N)$은 유한차원이다. $\mathsf{h}_0(I) = 0$이고 $\mathsf{h}_N(I) \le \mathsf{h}_{N+1}(I)$이다. $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$이면 모든 $L \ge N$에서 $I + \mathfrak{m}^L = I + \mathfrak{m}^N$이고 $\mathsf{h}_L(I) = \mathsf{h}_N(I)$이다.
   - (ii) $\delta \in \mathfrak{m}$이고 $I \subseteq \delta A$이면 $\mathsf{h}_N(I) \ge N$이다.
   - (iii) $s, u \in A$이고 $s(0, 0) \ne 0$이라 하자. $su \in I + \mathfrak{m}^N$이면 $u \in I + \mathfrak{m}^N$이다.
   - (iv) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이며 $I = f_1A + \cdots + f_qA$라 하자. $B = K[X, Y]$이면
     $$
     \begin{aligned}
     &\mathsf{h}_N(I) \\
     &\quad = \mathsf{h}_N(f_1^\iota B + \cdots + f_q^\iota B)
     \end{aligned}
     $$
     이다. 오른쪽은 $K$ 위에서 정한 것이다.
2. (멈추는지) $M[0 : 0 : 1] = P$이고 $I = I_M(F, G)$라 하자.
   - (i) $F$와 $G$의 공통인수가 $P$를 지나면 모든 $N \ge 0$에서 $\mathsf{h}_N(I) \ge N$이다.
   - (ii) $F$와 $G$의 공통인수가 $P$를 지나지 않으면 모든 $N \ge 0$에서 $\mathsf{h}_N(I) \le mn$이다. 이때 $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$인 $N \ge 0$이 있고, 그런 모든 $N$에서 $\mathsf{h}_N(I)$는 같은 수이다.
3. ($M$과 무관하다) $M, M' \in GL_3(k)$가 모두 $[0 : 0 : 1]$을 $P$로 옮기고 $N \ge 1$이라 하자.
   - (i) 상수를 그대로 두는 [[ring-homomorphism|환 동형사상]] $\varphi : \mathsf{U}_N \to \mathsf{U}_N$과 가역원 $\tau \in \mathsf{U}_N$이 있어, 모든 정수 $d \ge 0$과 모든 $H \in S_d$에서 $\lambda_{M',N}(H) = \tau^d\varphi(\lambda_{M,N}(H))$이다.
   - (ii) (i)의 $\varphi$는 $\{u + \mathfrak{m}^N : u \in I_M(F, G)\}$를 $\{u + \mathfrak{m}^N : u \in I_{M'}(F, G)\}$로 옮긴다. 따라서 $\mathsf{h}_N(I_M(F, G)) = \mathsf{h}_N(I_{M'}(F, G))$이다. 이 등식은 $N = 0$에서도 성립한다.
4. (멈춘 뒤) $\mathsf{i}_P(F, G)$가 정해지고 $M[0 : 0 : 1] = P$이며 $I = I_M(F, G)$라 하자. $0 \le \mathsf{i}_P(F, G) \le mn$이다. 모든 $N \ge \mathsf{i}_P(F, G)$에서 $\mathsf{h}_N(I) = \mathsf{i}_P(F, G)$이고, 모든 $L \ge N$에서 $I + \mathfrak{m}^L = I + \mathfrak{m}^N$, 특히 $\mathfrak{m}^N \subseteq I + \mathfrak{m}^L$이다.
5. (사영변환) $Q \in GL_3(k)$이면 $\mathsf{i}_P(F \circ Q, G \circ Q)$가 정해지는 것은 정확히 $\mathsf{i}_{QP}(F, G)$가 정해질 때이고, 이때 $\mathsf{i}_P(F \circ Q, G \circ Q) = \mathsf{i}_{QP}(F, G)$이다.
6. (다른 체로 옮기기) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 환 준동형이면, $\mathsf{i}_{\iota(P)}(F^\iota, G^\iota)$가 정해지는 것은 정확히 $\mathsf{i}_P(F, G)$가 정해질 때이고, 이때 $\mathsf{i}_{\iota(P)}(F^\iota, G^\iota) = \mathsf{i}_P(F, G)$이다.
7. (여러 점에서 한꺼번에) $r \ge 1$이 정수이고 $P_1, \dots, P_r$이 $\mathbb{P}^2(k)$의 서로 다른 점이며, 각 $i$에서 $\mathsf{i}_{P_i}(F, G)$가 정해지고 $M_i[0 : 0 : 1] = P_i$라 하자. $N$이 모든 $\mathsf{i}_{P_i}(F, G)$ 이상인 정수이고 $d \ge 0$, $d \ge Nr - 1$이라 하자. 모든 $i$에서 $(H \circ M_i)(X, Y, 1) \in I_{M_i}(F, G) + \mathfrak{m}^N$인 $H \in S_d$ 전체의 집합을 $R_d$라 하자.
   - (i) 모든 $u_1, \dots, u_r \in A$에 대하여 $H \in S_d$가 있어, 모든 $i$에서 $(H \circ M_i)(X, Y, 1) - u_i \in I_{M_i}(F, G) + \mathfrak{m}^N$이다.
   - (ii) $R_d$는 $S_d$의 부분공간이고 $(FS + GS) \cap S_d \subseteq R_d$이며
     $$
     \begin{aligned}
     &\dim_k S_d - \dim_k R_d \\
     &\quad = \mathsf{i}_{P_1}(F, G) + \cdots \\
     &\qquad + \mathsf{i}_{P_r}(F, G)
     \end{aligned}
     $$
     이다.
:::

:::english
Let $k$ be a field. The rings $A = k[X, Y]$ and $S = k[X, Y, Z]$, the ideals $\mathfrak{m}^N \subseteq A$ with $\mathfrak{m} = \mathfrak{m}^1$, the truncated polynomial rings $\mathsf{U}_N = A/\mathfrak{m}^N$ and the functions $\lambda_{M,N} : S \to \mathsf{U}_N$ are those of the entry on prescribing truncated polynomials at several points, and $H \circ M$ is that of the entry on homogenization. For an integer $d \ge 0$, $S_d$ is the set of all homogeneous polynomials of degree $d$ together with the zero polynomial. Whether a homogeneous polynomial is $0$ at a point is meant in the sense of the entry on plane algebraic curves, and $MP$ is that of the entry on projective transformations. $\dim_k$ is the dimension over a field.

**Dimensions of truncated quotients.** For an ideal $I$ of $A$ and an integer $N \ge 0$ let
$$
\mathsf{h}_N(I) = \dim_k A/(I + \mathfrak{m}^N).
$$
The right side is the dimension of the quotient ring regarded as a vector space over $k$, and it is finite by (i) of (1).

Let $F, G \in S$ be nonzero homogeneous polynomials, $m = \operatorname{tdeg} F$, $n = \operatorname{tdeg} G$, and let $P \in \mathbb{P}^2(k)$.

**Two equations seen at a point.** If $M \in GL_3(k)$ and $M[0 : 0 : 1] = P$, then $f = (F \circ M)(X, Y, 1)$ and $g = (G \circ M)(X, Y, 1)$ are called the **equations of $F$ and $G$ at $P$ seen through $M$**. We write $I_M(F, G)$ for the ideal $fA + gA$.

**A common factor passes through a point.** We say that **a common factor of $F$ and $G$ passes through $P$** if there is a homogeneous polynomial $D \in S$ dividing both $F$ and $G$ with $D(P) = 0$. If $F$ and $G$ have no common factor, this happens at no point.

**Intersection multiplicity.** Suppose that no common factor of $F$ and $G$ passes through $P$. By (ii) of (2) there is $N \ge 0$ with $\mathsf{h}_N(I_M(F, G)) = \mathsf{h}_{N+1}(I_M(F, G))$, the value $\mathsf{h}_N(I_M(F, G))$ does not depend on the choice of such an $N$, and by (3) it does not depend on $M$ either. This value is written $\mathsf{i}_P(F, G)$ and is called the **intersection multiplicity** of $F$ and $G$ at $P$. If a common factor of $F$ and $G$ passes through $P$, then $\mathsf{i}_P(F, G)$ is not defined. "$\mathsf{i}_P(F, G)$ is defined" means that no common factor of $F$ and $G$ passes through $P$. It is allowed that $P$ does not lie on the two curves, and that $F$ or $G$ is a constant.

The following hold.

1. (Dimensions of truncated quotients) Let $I$ be an ideal of $A$ and let $N \ge 0$ be an integer.
   - (i) $A/(I + \mathfrak{m}^N)$ is finite-dimensional. We have $\mathsf{h}_0(I) = 0$ and $\mathsf{h}_N(I) \le \mathsf{h}_{N+1}(I)$. If $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$, then $I + \mathfrak{m}^L = I + \mathfrak{m}^N$ and $\mathsf{h}_L(I) = \mathsf{h}_N(I)$ for all $L \ge N$.
   - (ii) If $\delta \in \mathfrak{m}$ and $I \subseteq \delta A$, then $\mathsf{h}_N(I) \ge N$.
   - (iii) Let $s, u \in A$ with $s(0, 0) \ne 0$. If $su \in I + \mathfrak{m}^N$, then $u \in I + \mathfrak{m}^N$.
   - (iv) Let $K$ be a field, let $\iota : k \to K$ be a ring homomorphism with $\iota(1) = 1$, and let $I = f_1A + \cdots + f_qA$. If $B = K[X, Y]$, then
     $$
     \begin{aligned}
     &\mathsf{h}_N(I) \\
     &\quad = \mathsf{h}_N(f_1^\iota B + \cdots + f_q^\iota B).
     \end{aligned}
     $$
     The right side is the one defined over $K$.
2. (When it stops) Let $M[0 : 0 : 1] = P$ and $I = I_M(F, G)$.
   - (i) If a common factor of $F$ and $G$ passes through $P$, then $\mathsf{h}_N(I) \ge N$ for all $N \ge 0$.
   - (ii) If no common factor of $F$ and $G$ passes through $P$, then $\mathsf{h}_N(I) \le mn$ for all $N \ge 0$. In this case there is $N \ge 0$ with $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$, and $\mathsf{h}_N(I)$ is the same number for all such $N$.
3. (Independence of $M$) Let $M, M' \in GL_3(k)$ both carry $[0 : 0 : 1]$ to $P$, and let $N \ge 1$.
   - (i) There are a ring isomorphism $\varphi : \mathsf{U}_N \to \mathsf{U}_N$ fixing constants and a unit $\tau \in \mathsf{U}_N$ such that $\lambda_{M',N}(H) = \tau^d\varphi(\lambda_{M,N}(H))$ for all integers $d \ge 0$ and all $H \in S_d$.
   - (ii) The $\varphi$ in (i) carries $\{u + \mathfrak{m}^N : u \in I_M(F, G)\}$ onto $\{u + \mathfrak{m}^N : u \in I_{M'}(F, G)\}$. Hence $\mathsf{h}_N(I_M(F, G)) = \mathsf{h}_N(I_{M'}(F, G))$. This equality also holds for $N = 0$.
4. (After it has stopped) Suppose that $\mathsf{i}_P(F, G)$ is defined, $M[0 : 0 : 1] = P$ and $I = I_M(F, G)$. Then $0 \le \mathsf{i}_P(F, G) \le mn$. For all $N \ge \mathsf{i}_P(F, G)$ we have $\mathsf{h}_N(I) = \mathsf{i}_P(F, G)$, and $I + \mathfrak{m}^L = I + \mathfrak{m}^N$, in particular $\mathfrak{m}^N \subseteq I + \mathfrak{m}^L$, for all $L \ge N$.
5. (Projective transformations) If $Q \in GL_3(k)$, then $\mathsf{i}_P(F \circ Q, G \circ Q)$ is defined exactly when $\mathsf{i}_{QP}(F, G)$ is defined, and in that case $\mathsf{i}_P(F \circ Q, G \circ Q) = \mathsf{i}_{QP}(F, G)$.
6. (Passing to another field) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $\mathsf{i}_{\iota(P)}(F^\iota, G^\iota)$ is defined exactly when $\mathsf{i}_P(F, G)$ is defined, and in that case $\mathsf{i}_{\iota(P)}(F^\iota, G^\iota) = \mathsf{i}_P(F, G)$.
7. (Several points at once) Let $r \ge 1$ be an integer, let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$, and for each $i$ suppose that $\mathsf{i}_{P_i}(F, G)$ is defined and $M_i[0 : 0 : 1] = P_i$. Let $N$ be an integer that is at least every $\mathsf{i}_{P_i}(F, G)$, and let $d \ge 0$ and $d \ge Nr - 1$. Let $R_d$ be the set of all $H \in S_d$ with $(H \circ M_i)(X, Y, 1) \in I_{M_i}(F, G) + \mathfrak{m}^N$ for all $i$.
   - (i) For all $u_1, \dots, u_r \in A$ there is $H \in S_d$ such that $(H \circ M_i)(X, Y, 1) - u_i \in I_{M_i}(F, G) + \mathfrak{m}^N$ for all $i$.
   - (ii) $R_d$ is a subspace of $S_d$, $(FS + GS) \cap S_d \subseteq R_d$, and
     $$
     \begin{aligned}
     &\dim_k S_d - \dim_k R_d \\
     &\quad = \mathsf{i}_{P_1}(F, G) + \cdots \\
     &\qquad + \mathsf{i}_{P_r}(F, G).
     \end{aligned}
     $$
:::

## 직관

포물선 $y = x^2$과 직선 $y = 0$은 원점 한 곳에서만 만납니다. 그런데 직선을 조금 올려 $y = t^2$으로 하면 만나는 점이 $(t, t^2)$과 $(-t, t^2)$ 둘이 되고, $t$를 $0$으로 보내면 두 점이 원점으로 모입니다. 그래서 원점은 두 번 만난 점으로 세고 싶습니다. 교점의 중복도는 곡선을 움직이지 않고 이 "두 번"을 읽어 내는 방법입니다.

점을 원점으로 옮기고 두 식 $f$, $g$를 $0$으로 놓으면 다항식들 사이에 새 등식이 생깁니다. 위의 예에서는 $Y = 0$이고 $X^2 = 0$이므로 남는 것은 $a + bX$뿐입니다. 이차원이 남았고, 이것이 중복도 $2$입니다. 원점에서 가로질러 만나는 두 직선이라면 $X = 0$, $Y = 0$이 되어 상수만 남고 중복도는 $1$입니다. 깊이 만날수록 두 식이 주는 등식이 약해서 더 많이 남습니다.

다만 $f = g = 0$에는 원점 말고 다른 교점의 몫도 섞여 있습니다. 원점의 몫만 떼어 내려고 차수가 $N$ 이상인 항을 버립니다. $N$을 키우면 남는 차원 $\mathsf{h}_N$이 $0$에서 시작해 한동안 자라다가 멈춥니다. 한 번 멈추면 다시 자라지 않는다는 것이 (1)의 (i)이고, 두 곡선이 그 점을 지나는 성분을 함께 갖고 있을 때만 끝없이 자란다는 것이 (2)입니다. 그런 때에는 교점의 중복도라는 수를 정하지 않습니다.

(7)은 점마다 따로 센 것을 평면 전체의 공간 $S_d$ 안에서 한꺼번에 세는 다리입니다. 서로 다른 점에서 요구하는 조건들은 $d$가 크면 서로 방해하지 않습니다.

## 증명

:::idea
$I + \mathfrak{m}^N = I + \mathfrak{m}^{N+1}$에 $\mathfrak{m}$을 곱하면 그다음 등식이 나오므로 한 번 멈추면 끝이다. 유계인 것은 공통인수를 떼어 낸 뒤 큰 차수의 $S_d$에서 몫으로 보내고, 서로소인 두 동차다항식의 몫의 차원으로 누른다. 두 행렬 $M$, $M'$은 $X$, $Y$를 원점에서 $0$인 분수식으로 바꾸는 치환만큼 다르고, 잘라 낸 환에서는 그 분모가 가역이다. 되돌리는 치환도 같은 꼴이므로 동형사상이 된다. 체의 확대에서는 일차독립인 열이 일차독립인 채로 옮겨진다.
:::

:::hint
$I + \mathfrak{m}^N = I + \mathfrak{m}^{N+1}$의 양쪽에 $\mathfrak{m}$을 곱하면 $\mathfrak{m}^{N+1}$은 어디에 들어갑니까?
:::

:::hint
$F = DF_1$, $G = DG_1$이고 $D(P) \ne 0$이면, 잘라 낸 환에서 $D$의 상을 떼어 버려도 아이디얼이 그대로인 까닭은 무엇입니까?
:::

:::hint
$M' = MT$이면 $T$의 셋째 행이 정하는 식에 $Z = 1$을 넣은 것은 상수항이 $0$이 아닙니다. $H$가 $d$차일 때 이것의 $d$제곱을 밖으로 꺼내 보십시오.
:::

:::proof
아래에서 "잘라 내기"는 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]를 가리킨다. $V$가 $k$ 위의 유한차원 벡터공간이고 $W$가 부분공간이면, [[quotient-module|몫가군]]의 (3)의 표준 준동형 $V \to V/W$에 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)을 써서 $\dim_k(V/W) = \dim_k V - \dim_k W$이다. 또 $V \to V'$이 전사인 [[linear-maps-over-a-field|선형사상]]이면 $\dim_k V' \le \dim_k V$이다.

**(1)** (i) $\mathfrak{m}^N \subseteq I + \mathfrak{m}^N$이므로 [[homomorphism-through-a-quotient-ring|몫환을 거치는 환 준동형]]의 (5)의 전사 $\mathsf{U}_N \to A/(I + \mathfrak{m}^N)$이 있고 이것은 선형사상이다. $\mathsf{U}_N$은 잘라 내기의 (2)의 (ii)에 의해 유한차원이므로 $A/(I + \mathfrak{m}^N)$도 유한차원이다. $\mathfrak{m}^0 = A$이므로 $\mathsf{h}_0(I) = 0$이다. $I + \mathfrak{m}^{N+1} \subseteq I + \mathfrak{m}^N$이므로 전사인 선형사상 $\theta : A/(I + \mathfrak{m}^{N+1}) \to A/(I + \mathfrak{m}^N)$이 있고 $\mathsf{h}_N(I) \le \mathsf{h}_{N+1}(I)$이다. 두 차원이 같으면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (6)에 의해 $\theta$는 단사이다. $a \in I + \mathfrak{m}^N$의 잉여류는 $\theta$의 핵에 속하므로 $a \in I + \mathfrak{m}^{N+1}$이고, 따라서 $\mathfrak{m}^N \subseteq I + \mathfrak{m}^N = I + \mathfrak{m}^{N+1}$이다.

이제 모든 $L \ge N$에서 $\mathfrak{m}^L \subseteq I + \mathfrak{m}^{L+1}$임을 $L$에 대한 귀납으로 보인다. $L = N$이면 방금 보였다. $L$에서 성립한다고 하자. 잘라 내기의 (1)의 (ii)에 의해 $\mathfrak{m}^{L+1} = \mathfrak{m}\,\mathfrak{m}^L$이고, [[product-of-ideals|아이디얼의 곱]]의 원소는 $ab$($a \in \mathfrak{m}$, $b \in \mathfrak{m}^L$) 꼴의 유한 합이다. $b = u + c$($u \in I$, $c \in \mathfrak{m}^{L+1}$)이면 $ab = au + ac \in I + \mathfrak{m}^{L+2}$이다. 그러므로 $\mathfrak{m}^{L+1} \subseteq I + \mathfrak{m}^{L+2}$이다. $\mathfrak{m}^L \subseteq I + \mathfrak{m}^{L+1}$이면 $I + \mathfrak{m}^L = I + \mathfrak{m}^{L+1}$이므로, 모든 $L \ge N$에서 $I + \mathfrak{m}^L = I + \mathfrak{m}^N$이다.

(ii) $N = 0$이면 $0 \ge 0$이다. $N \ge 1$이라 하자. $I \subseteq \delta A$이므로 전사인 선형사상 $A/(I + \mathfrak{m}^N) \to A/(\delta A + \mathfrak{m}^N)$이 있고 $\mathsf{h}_N(I) \ge \mathsf{h}_N(\delta A)$이다. $a \in A$를 $\delta a + \mathfrak{m}^N$으로 보내는 선형사상 $A \to \mathsf{U}_N$의 상을 $W$라 하자. $\delta \in \mathfrak{m}$이므로 잘라 내기의 (1)의 (ii)에 의해 $a \in \mathfrak{m}^{N-1}$이면 $\delta a \in \mathfrak{m}^N$이다. 따라서 $W$는 $a + \mathfrak{m}^{N-1}$을 $\delta a + \mathfrak{m}^N$으로 보내는 선형사상 $\mathsf{U}_{N-1} \to \mathsf{U}_N$의 상이고 $\dim_k W \le \dim_k \mathsf{U}_{N-1}$이다. 전사 $\mathsf{U}_N \to A/(\delta A + \mathfrak{m}^N)$의 핵은 $W$이므로 잘라 내기의 (2)의 (ii)에 의해
$$
\begin{aligned}
2\mathsf{h}_N(\delta A) &= 2\dim_k \mathsf{U}_N - 2\dim_k W \\
&\ge N(N + 1) - (N - 1)N \\
&= 2N
\end{aligned}
$$
이다.

(iii) $N = 0$이면 $\mathfrak{m}^0 = A$이다. $N \ge 1$이면 잘라 내기의 (2)의 (iii)에 의해 $s + \mathfrak{m}^N$은 가역원이므로 $s's - 1 \in \mathfrak{m}^N$인 $s' \in A$가 있다. $u = s'(su) - (s's - 1)u \in I + \mathfrak{m}^N$이다.

(iv) $N = 0$이면 두 수는 모두 $0$이다. $N \ge 1$이라 하고 $n = \dim_k \mathsf{U}_N \ge 1$이라 하자. $i + j < N$인 단항식 $X^iY^j$를 한 번씩 늘어놓은 순서를 하나 정하면, 잘라 내기의 (2)의 (ii)에 의해 그 잉여류들은 $k$ 위에서 $\mathsf{U}_N$의 기저이고 $K$ 위에서 만든 잘라 낸 환 $B/\mathfrak{m}_B^N$의 기저이기도 하다. $a \in A$의 잉여류의 좌표를 $\mathsf{c}(a) \in k^n$, $b \in B$의 잉여류의 좌표를 $\mathsf{c}_K(b) \in K^n$으로 쓰면, 이것은 다항식의 계수를 늘어놓은 것이므로 $\mathsf{c}_K(a^\iota) = \iota(\mathsf{c}(a))$이다. 오른쪽은 성분마다 $\iota$로 옮긴 것이다.

$I$의 원소의 잉여류 전체는 $X^iY^jf_l$($i + j < N$, $1 \le l \le q$)의 잉여류로 생성된 부분공간이다. $i + j \ge N$이면 $X^iY^jf_l \in \mathfrak{m}^N$이기 때문이다. 이 다항식들을 늘어놓은 열을 $v_1, \dots, v_s$라 하면 전사 $\mathsf{U}_N \to A/(I + \mathfrak{m}^N)$의 핵이 이 부분공간이므로 $\mathsf{h}_N(I) = n - p$이고, $p$는 $\mathsf{c}(v_1), \dots, \mathsf{c}(v_s)$가 생성하는 $k^n$의 부분공간의 차원이다. $K$ 위에서도 $f_l^\iota$와 $v_j^\iota$로 똑같이 되므로, $\iota(\mathsf{c}(v_1)), \dots, \iota(\mathsf{c}(v_s))$가 생성하는 $K^n$의 부분공간의 차원이 $p$임을 보이면 된다.

[[basis-over-a-field|체 위의 기저와 좌표]]의 (6)에 의해 $\mathsf{c}(v_1), \dots, \mathsf{c}(v_s)$의 부분열 $w_1, \dots, w_p$가 일차독립이고 같은 부분공간을 생성한다. 다른 $\mathsf{c}(v_j)$는 $w_1, \dots, w_p$의 일차결합이므로 $\iota(\mathsf{c}(v_j))$는 계수를 $\iota$로 옮긴 $\iota(w_1), \dots, \iota(w_p)$의 일차결합이다. 또 [[basis-extension-over-a-field|기저로 늘리기]]의 (2)에 의해 $w_1, \dots, w_n$이 $k^n$의 기저가 되게 늘릴 수 있고, 이 열을 열벡터로 하는 행렬 $C$는 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 (2)에 의해 가역이다. 그 항목의 (6)에 의해 $\iota(C)$도 가역이므로 다시 (2)에 의해 $\iota(w_1), \dots, \iota(w_n)$은 $K^n$의 기저이다. 따라서 $\iota(w_1), \dots, \iota(w_p)$는 일차독립이고 차원은 $p$이다.

**(2)** (i) $F = DF_1$, $G = DG_1$이고 $D(P) = 0$이라 하자. $\delta = (D \circ M)(X, Y, 1)$이라 하면 잘라 내기의 (3)의 (ii)의 환 준동형에 의해 $f, g \in \delta A$이고, $\delta(0, 0) = D(Me_3) = 0$이므로 $\delta \in \mathfrak{m}$이다($e_3 = (0, 0, 1)$이고 $[Me_3] = P$이다). (1)의 (ii)를 쓴다.

(ii) $F$와 $G$를 모두 나누는 다항식은 동차화의 (4)에 의해 차수가 $m$ 이하인 동차다항식이다. $1$이 그런 다항식이므로 그 가운데 차수가 가장 큰 $D$가 있다. $F = DF_1$, $G = DG_1$이라 하고 $m_1 = \operatorname{tdeg} F_1$, $n_1 = \operatorname{tdeg} G_1$이라 하자. 차수가 $1$ 이상인 $E$가 $F_1$과 $G_1$을 모두 나누면 $DE$가 $F$와 $G$를 모두 나누고 차수가 더 크므로 모순이다. 따라서 $F_1$과 $G_1$은 차수가 $1$ 이상인 공통인수를 갖지 않는다. 가정에 의해 $D(P) \ne 0$이다.

$N \ge 0$이라 하고 $I_1 = I_M(F_1, G_1)$, $\delta = (D \circ M)(X, Y, 1)$이라 하자. $I = \{\delta u : u \in I_1\} \subseteq I_1$이고 $\delta(0, 0) = D(Me_3) \ne 0$이므로, $u \in I_1$이면 $\delta u \in I$이고 (1)의 (iii)에 의해 $u \in I + \mathfrak{m}^N$이다. 따라서 $I + \mathfrak{m}^N = I_1 + \mathfrak{m}^N$이다.

$d$를 $0$, $N - 1$, $m_1 + n_1 - 2$ 가운데 가장 큰 수라 하자. 잘라 내기의 (3)의 (v)에 의해 $\lambda_{M,N}$은 $S_d$에서 $\mathsf{U}_N$으로 전사이므로, $H$를 $(H \circ M)(X, Y, 1) + I_1 + \mathfrak{m}^N$으로 보내는 선형사상 $S_d \to A/(I_1 + \mathfrak{m}^N)$은 전사이다. 잘라 내기의 (3)의 (iv)에 의해 그 핵은 $V_d = (F_1S + G_1S) \cap S_d$를 포함한다. [[quotient-by-two-coprime-forms|서로소인 두 동차다항식으로 나눈 몫의 차원]]의 (5)의 (ii)에 의해
$$
\begin{aligned}
\mathsf{h}_N(I) &= \mathsf{h}_N(I_1) \\
&\le \dim_k(S_d/V_d) \\
&= m_1n_1 \le mn
\end{aligned}
$$
이다.

모든 $j \le mn$에서 $\mathsf{h}_j(I) < \mathsf{h}_{j+1}(I)$이면 $\mathsf{h}_{mn+1}(I) \ge mn + 1$이 되어 모순이다. 그러므로 $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$인 $N \ge 0$이 있다. $N$과 $N'$이 모두 그런 수이고 $N \le N'$이면 (1)의 (i)에 의해 $\mathsf{h}_{N'}(I) = \mathsf{h}_N(I)$이다.

**(3)** (i) 사영변환의 (5)에 의해 $M' = MT$이고, $T \in GL_3(k)$의 성분은 $t_{1,3} = t_{2,3} = 0$, $t_{3,3} \ne 0$을 만족한다.
$$
\begin{aligned}
q_1 &= t_{1,1}X + t_{1,2}Y, \\
q_2 &= t_{2,1}X + t_{2,2}Y, \\
\rho &= t_{3,1}X + t_{3,2}Y + t_{3,3}
\end{aligned}
$$
이라 하자. $\rho(0, 0) = t_{3,3} \ne 0$이므로 $\tau = \rho + \mathfrak{m}^N$은 가역원이다. $\xi_i = (q_i + \mathfrak{m}^N)\tau^{-1}$($i = 1, 2$)이라 하면, $q_i \in \mathfrak{m}$이므로 $\xi_i$는 $\mathfrak{m}$의 원소의 잉여류이다. 상수를 그대로 두고 $X$, $Y$를 $\xi_1$, $\xi_2$로 보내는 환 준동형 $\varphi_0 : A \to \mathsf{U}_N$이 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (4)에 의해 있다. $i + j \ge N$이면 $\xi_1^i\xi_2^j$은 $\mathfrak{m}$의 원소 $N$개 이상의 곱의 잉여류이므로 $0$이다. 따라서 $\varphi_0(\mathfrak{m}^N) = \{0\}$이고, 몫환을 거치는 환 준동형의 (1)에 의해 $\varphi(a + \mathfrak{m}^N) = \varphi_0(a)$인 환 준동형 $\varphi : \mathsf{U}_N \to \mathsf{U}_N$이 있다. 이것은 상수를 그대로 둔다.

$H \in S_d$이고 $b = H \circ M \in S_d$라 하자. $H \circ M' = b \circ T$이므로 $(H \circ M')(X, Y, 1) = b(q_1, q_2, \rho)$이다. $b$의 항 $cX^{\alpha_1}Y^{\alpha_2}Z^{\alpha_3}$마다 $\alpha_1 + \alpha_2 + \alpha_3 = d$이므로, 이 항에 $q_1$, $q_2$, $\rho$를 대입한 것의 잉여류는
$$
\begin{aligned}
&c(\tau\xi_1)^{\alpha_1}(\tau\xi_2)^{\alpha_2}\tau^{\alpha_3} \\
&\quad = \tau^d c\,\xi_1^{\alpha_1}\xi_2^{\alpha_2}
\end{aligned}
$$
이다. 이것은 $\tau^d\varphi_0(cX^{\alpha_1}Y^{\alpha_2})$이고, 항마다 더하면 $\lambda_{M',N}(H) = \tau^d\varphi_0(b(X, Y, 1)) = \tau^d\varphi(\lambda_{M,N}(H))$이다.

$M$과 $M'$을 바꾸어 같은 일을 하면 상수를 그대로 두는 환 준동형 $\varphi'$과 가역원 $\tau'$이 있어 모든 $H \in S_d$에서 $\lambda_{M,N}(H) = \tau'^d\varphi'(\lambda_{M',N}(H))$이다. 두 식을 합치면
$$
\begin{aligned}
&\lambda_{M,N}(H) \\
&\quad = (\tau'\varphi'(\tau))^d\,\varphi'(\varphi(\lambda_{M,N}(H)))
\end{aligned}
$$
이다. $H = Z \circ M^{-1} \in S_1$이면 $H \circ M = Z$이고 $\lambda_{M,N}(H) = 1$이므로 $\tau'\varphi'(\tau) = 1$이다. $H = X \circ M^{-1}$과 $H = Y \circ M^{-1}$을 넣으면 $\varphi' \circ \varphi$가 $X + \mathfrak{m}^N$과 $Y + \mathfrak{m}^N$을 그대로 둔다. $\varphi' \circ \varphi$는 상수도 그대로 두는 환 준동형이고 $\mathsf{U}_N$의 모든 원소는 다항식의 잉여류이므로 $\varphi' \circ \varphi$는 항등함수이다. $M$과 $M'$의 역할을 바꾸면 $\varphi \circ \varphi'$도 항등함수이다. 따라서 $\varphi$는 환 동형사상이다.

(ii) $M'$으로 본 식을 $f'$, $g'$이라 하면 (i)에 의해 $f' + \mathfrak{m}^N = \tau^m\varphi(f + \mathfrak{m}^N)$, $g' + \mathfrak{m}^N = \tau^n\varphi(g + \mathfrak{m}^N)$이다. $\varphi$가 환 동형사상이고 $\tau$가 가역원이므로, $\varphi$는 $f$, $g$의 잉여류가 생성하는 $\mathsf{U}_N$의 아이디얼 $J$를 $f'$, $g'$의 잉여류가 생성하는 아이디얼 $J'$으로 옮긴다. $J = \{u + \mathfrak{m}^N : u \in I_M(F, G)\}$이고 $J'$도 마찬가지이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (ii)). $\varphi$는 상수를 그대로 두므로 선형사상이고, $\dim_k J = \dim_k J'$이다. $\mathsf{U}_N \to A/(I_M(F, G) + \mathfrak{m}^N)$은 핵이 $J$인 전사이므로 $\mathsf{h}_N(I_M(F, G)) = \dim_k \mathsf{U}_N - \dim_k J$이고, $M'$에서도 그렇다. $N = 0$이면 두 수가 모두 $0$이다.

**(4)** $\mathsf{h}_N(I) = \mathsf{h}_{N+1}(I)$인 가장 작은 $N \ge 0$을 $N_0$이라 하자. $\mathsf{i}_P(F, G) = \mathsf{h}_{N_0}(I)$이므로 (2)의 (ii)에 의해 $mn$ 이하이다. $j < N_0$이면 $\mathsf{h}_j(I) < \mathsf{h}_{j+1}(I)$이므로 $\mathsf{h}_{N_0}(I) \ge N_0$이다. 따라서 $N \ge \mathsf{i}_P(F, G)$이면 $N \ge N_0$이고, 나머지는 (1)의 (i)이다.

**(5)** $M[0 : 0 : 1] = P$이면 $(QM)[0 : 0 : 1] = QP$이다. 동차화의 (7)의 (i)에 의해 $(F \circ Q) \circ M = F \circ (QM)$이고 $G$도 그러하므로 $I_M(F \circ Q, G \circ Q) = I_{QM}(F, G)$이다. (2)에 의해 교점의 중복도가 정해지는지는 이 아이디얼의 $\mathsf{h}_N$이 유계인지로 정해지고, 정해지면 그 값도 이 아이디얼로 정해진다.

**(6)** $M[0 : 0 : 1] = P$이면 사영변환의 (6)에 의해 $\iota(M)[0 : 0 : 1] = \iota(P)$이다. $f$, $g$가 $M$으로 본 식이면, 동차화의 (7)의 (v)와 계수 사상이 환 준동형이라는 것에 의해 $\iota(M)$으로 본 $F^\iota$와 $G^\iota$의 식은 $f^\iota$, $g^\iota$이다. (1)의 (iv)에 의해 모든 $N$에서 $\mathsf{h}_N$이 같으므로 (5)에서처럼 (2)에서 나온다.

**(7)** (i) 잘라 내기의 (4)에 의해 모든 $i$에서 $\lambda_{M_i,N}(H) = u_i + \mathfrak{m}^N$인 $H \in S_d$가 있다.

(ii) $H$를 $(H \circ M_i)(X, Y, 1) + I_{M_i}(F, G) + \mathfrak{m}^N$으로 보내는 함수를 $\sigma_i : S_d \to A/(I_{M_i}(F, G) + \mathfrak{m}^N)$이라 하자. 이것은 선형사상이고 $R_d$는 $\sigma_1, \dots, \sigma_r$의 핵의 교집합이므로 부분공간이다. $FS + GS$의 원소는 잘라 내기의 (3)의 (iv)에 의해 모든 $i$에서 $\sigma_i$의 값이 $0$이다.

$e_i = \mathsf{i}_{P_i}(F, G)$라 하면 $N \ge e_i$이므로 (4)에 의해 $\sigma_i$의 공역은 $e_i$차원이다. 그 기저를 $z_{i,1}, \dots, z_{i,e_i}$라 하자. (i)에 의해 $1 \le i \le r$, $1 \le j \le e_i$인 쌍마다 $\sigma_i(H_{i,j}) = z_{i,j}$이고 $l \ne i$이면 $\sigma_l(H_{i,j}) = 0$인 $H_{i,j} \in S_d$가 있다. 쌍은 유한 개이므로 [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (2)에 의해 이런 $H_{i,j}$를 한꺼번에 정할 수 있다. $S_d/R_d$에서 $H_{i,j}$의 잉여류들을 늘어놓은 열이 기저임을 보이면 된다. $H \in S_d$이고 $\sigma_i(H) = \sum_j c_{i,j}z_{i,j}$이면 $H - \sum_{i,j} c_{i,j}H_{i,j}$는 모든 $\sigma_l$에서 $0$이므로 $R_d$에 속한다. 그러므로 이 열은 $S_d/R_d$를 생성한다. $\sum_{i,j} c_{i,j}H_{i,j} \in R_d$이면 $\sigma_l$을 써서 $\sum_j c_{l,j}z_{l,j} = 0$이므로 모든 $c_{l,j}$가 $0$이다. 따라서 일차독립이다.
:::

## 예시와 반례

:::example[포물선과 꼭짓점에서의 접선]
$F = Y$, $G = YZ - X^2$이고 $P = [0 : 0 : 1]$이면 $M = I_3$으로 볼 때 $f = Y$, $g = Y - X^2$입니다. $I = fA + gA = YA + X^2A$이므로 $A/(I + \mathfrak{m}^N)$에는 $1$과 $X$의 잉여류만 남습니다. $\mathsf{h}_0(I) = 0$, $\mathsf{h}_1(I) = 1$, $\mathsf{h}_2(I) = 2$, $\mathsf{h}_3(I) = 2$이고, $N = 2$에서 멈췄으므로 $\mathsf{i}_P(F, G) = 2$입니다.
:::

:::example[공통인수가 다른 곳을 지날 때]
$F = Y(X - Z)$와 $G = X(X - Z)$는 $X - Z$를 공통인수로 갖지만, 이것은 $P = [0 : 0 : 1]$을 지나지 않습니다. $f = Y(X - 1)$, $g = X(X - 1)$이고 $X - 1$은 원점에서 $0$이 아니므로 $I + \mathfrak{m}^N = YA + XA + \mathfrak{m}^N$입니다. $N \ge 1$에서 $\mathsf{h}_N(I) = 1$이고 $\mathsf{i}_P(F, G) = 1$입니다. $[1 : 0 : 1]$에서는 공통인수가 지나므로 교점의 중복도를 정하지 않습니다.
:::

:::counterexample[공통인수가 지나는 점에서 끝없이 자라는 $\mathsf{h}_N$]
$F = G = Y$이고 $P = [0 : 0 : 1]$이면 $I = YA$입니다. $A/(YA + \mathfrak{m}^N)$의 기저는 $1, X, \dots, X^{N-1}$의 잉여류이므로 $\mathsf{h}_N(I) = N$이고, 이 수열은 멈추지 않습니다. (2)의 (i)의 어림에서 등호가 성립하는 예입니다.
:::

## 확인 질문

:::check[$P$가 $F$ 위에 있지 않으면 $\mathsf{i}_P(F, G)$는 얼마입니까?]
$0$입니다. $D \mid F$이고 $D(P) = 0$이면 $F(P) = 0$이 되므로 공통인수는 $P$를 지나지 않고, 교점의 중복도가 정해집니다. $f(0, 0) \ne 0$이고 $f \cdot 1 \in I$이므로 (1)의 (iii)에 의해 $1 \in I + \mathfrak{m}$입니다. 그래서 $\mathsf{h}_1(I) = 0 = \mathsf{h}_0(I)$이고 $N = 0$에서 이미 멈춥니다.
:::

:::check[$\mathsf{h}_N$이 멈추는 것을 확인하지 않고 $\mathsf{i}_P(F, G)$를 구하려면 $N$을 얼마로 잡으면 됩니까?]
$N = mn$이면 됩니다. (4)에 의해 $mn \ge \mathsf{i}_P(F, G)$이므로 $\mathsf{h}_{mn}(I) = \mathsf{i}_P(F, G)$입니다. 다만 먼저 공통인수가 $P$를 지나지 않는다는 것을 알아야 합니다. (2)에 의해 이것은 $\mathsf{h}_{mn+1}(I) \le mn$인지로 확인할 수 있습니다.
:::
