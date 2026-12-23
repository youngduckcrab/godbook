---
title: 한 점에서 두 다항식의 결합이 될 조건
title_en: Local Membership at a Point
aliases: [한 점에서의 결합, 점에서 F와 G의 결합, 국소적으로 아이디얼에 속할 조건, local membership in the ideal of two curves, Noether conditions at a point]
kind: lemma
field: algebraic-geometry
msc: ["14H50", "13B30"]
level: undergrad
summary: 동차다항식 H가 한 점 가까이에서 F와 G의 결합 aF + bG처럼 보인다는 것을 높은 차수의 항을 버린 식으로 정의한다. 이것은 교점의 중복도만큼의 차수에서 한 번만 확인하면 되고, 그 점에서 0이 아닌 동차다항식 W를 곱해 WH가 정말로 F와 G의 결합이 되게 할 수 있다는 것과 같다.
requires: [field, truncated-polynomials-at-points, intersection-multiplicity, homogenization, total-degree-and-homogeneous-polynomials, ring-homomorphism, ideal, rank-nullity-over-a-field, finite-sums-in-a-ring]
proof: full
sources:
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "5절 Appendix: Intersection multiplicity of algebraic curves, p.12–13"
    checked: original
    note: "출처는 P 에서 0 이 아닌 T 를 분모로 하는 분수 S/T 가운데 S = MA + NB 꼴인 것 전체를 아이디얼 (A, B)_P 라 한다. 분수 S/T 가 여기에 속한다는 것은 P 에서 0 이 아닌 동차다항식을 S 에 곱해 A 와 B 의 결합이 되게 할 수 있다는 것과 같으므로, (3)의 조건 (나)가 이 정의에 해당한다. 이 항목은 (나)를 높은 차수의 항을 버린 식의 조건 (가)와 잇는다."
  - ref: borisov-adventures-algebraic-geometry
    loc: "5절 Proof of Bezout's Theorem on intersection of plane curves, Detour: Localization of commutative rings and modules, p.20–21"
    checked: original
    note: "출처는 곱셈에 닫힌 집합의 원소를 분모로 하는 분수의 환을 설명하고, 점 (1 : 0 : 0) 에서 0 이 아닌 동차다항식 전체를 분모로 쓴다. (2)와 (3)의 s 와 W 가 그 분모의 자리에 있다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "2.1. Noether’s fundamental theorem, p.4"
    checked: original
    note: "출처는 뇌터의 기본정리에서 f 가 아이디얼 (φ, ψ) 에 들기 위한 조건을, 교점마다 f 가 거듭제곱급수 a, b 로 aφ + bψ 꼴이라는 것으로 적고, 이 등식은 아이디얼에만 달린 어떤 차수 ρ 까지만 확인하면 된다는 것을 베르티니가 처음 보았다고 전한다. 이 항목은 거듭제곱급수 대신 높은 차수의 항을 버린 식을 쓴다. 확인할 차수를 교점의 중복도 e 로 잡으면 충분하다는 것이 (3)에서 (다)와 (가)가 동치라는 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $A = k[X, Y]$, $S = k[X, Y, Z]$, $\mathfrak{m}^N$, $\mathsf{U}_N$, $\lambda_{M,N}$은 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]]의 것이고, $\mathsf{h}_N$, 아이디얼 $I_M(F, G)$, "정해진다"와 $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]]의 것이다. $H \circ M$은 [[homogenization|동차화]]의 것이고, $S_d$는 $d$차 [[total-degree-and-homogeneous-polynomials|동차다항식]] 전체에 영다항식을 넣은 집합이다.

$F, G \in S$가 $0$이 아닌 동차다항식이고 $P \in \mathbb{P}^2(k)$이며 $\mathsf{i}_P(F, G)$가 정해진다고 하자. $M \in GL_3(k)$이고 $M[0 : 0 : 1] = P$이며 $f$, $g$가 $M$으로 본 $P$에서의 $F$와 $G$의 식이고 $I = I_M(F, G) = fA + gA$라 하자. $e = \mathsf{i}_P(F, G)$로 쓴다.

**한 점에서의 결합.** $d \ge 0$이고 $H \in S_d$라 하자. 모든 정수 $N \ge 0$에서 $(H \circ M)(X, Y, 1) \in I + \mathfrak{m}^N$일 때 **$H$는 점 $P$에서 $F$와 $G$의 결합이다**라고 한다. (1)에 의해 이것은 $M$과 무관하다. $a$, $b$가 $S$의 원소이고 $H = aF + bG$이면 $H$는 모든 점에서 $F$와 $G$의 결합이지만, 한 점에서 결합이라는 것은 이것보다 약한 조건이다. $\mathsf{i}_P(F, G)$가 정해지지 않는 점에서는 이 말을 쓰지 않는다.

다음이 성립한다.

1. ($M$과 무관하다) $M' \in GL_3(k)$이고 $M'[0 : 0 : 1] = P$이며 $H \in S_d$라 하자. $N \ge 0$이면, $(H \circ M)(X, Y, 1) \in I_M(F, G) + \mathfrak{m}^N$인 것은 정확히 $(H \circ M')(X, Y, 1) \in I_{M'}(F, G) + \mathfrak{m}^N$일 때이다.
2. (다항식으로 하는 판정)
   - (i) $N \ge e$이면 $s(0, 0) = 1$이고 모든 $u \in I + \mathfrak{m}^N$에서 $su \in I$인 $s \in A$가 있다.
   - (ii) $u \in A$에 대하여 다음 세 조건은 서로 동치이다.
     - (가) 모든 $N \ge 0$에서 $u \in I + \mathfrak{m}^N$이다.
     - (나) $u \in I + \mathfrak{m}^N$인 $N \ge e$가 있다.
     - (다) $s(0, 0) \ne 0$이고 $su \in I$인 $s \in A$가 있다.
3. (동차다항식으로 하는 판정) $d \ge 0$이고 $H \in S_d$이면 다음 세 조건은 서로 동치이다.
   - (가) $H$는 점 $P$에서 $F$와 $G$의 결합이다.
   - (나) $W(P) \ne 0$이고 $WH \in FS + GS$인 동차다항식 $W \in S$가 있다.
   - (다) $(H \circ M)(X, Y, 1) \in I + \mathfrak{m}^N$인 $N \ge e$가 있다.
4. (결합의 셈) $d, l \ge 0$이고 $H, H' \in S_d$, $B \in S_l$이라 하자. 아래의 "결합"은 점 $P$에서 $F$와 $G$의 결합이다.
   - (i) $H$와 $H'$이 결합이고 $c \in k$이면 $H + H'$, $cH$, $BH$도 결합이다. $(FS + GS) \cap S_d$의 원소는 결합이다.
   - (ii) $B(P) \ne 0$이고 $BH$가 결합이면 $H$도 결합이다.
   - (iii) $e = 0$이면 $S_d$의 모든 원소가 결합이다. $e \ge 1$이고 $H$가 결합이면 $H(P) = 0$이다.
5. (조건의 개수) $r \ge 1$이고 $P_1, \dots, P_r$이 $\mathbb{P}^2(k)$의 서로 다른 점이며 각 $i$에서 $e_i = \mathsf{i}_{P_i}(F, G)$가 정해진다고 하자. $d \ge 0$이라 하고, 모든 $P_i$에서 $F$와 $G$의 결합인 $H \in S_d$ 전체의 집합을 $R_d$라 하자. $R_d$는 $S_d$의 부분공간이고 $(FS + GS) \cap S_d \subseteq R_d$이며 $\dim_k S_d - \dim_k R_d \le e_1 + \cdots + e_r$이다. $N$이 모든 $e_i$ 이상인 정수이고 $d \ge Nr - 1$이면 등호가 성립한다.
6. (옮기기) $H \in S_d$라 하자.
   - (i) $Q \in GL_3(k)$이면, $H \circ Q$가 점 $P$에서 $F \circ Q$와 $G \circ Q$의 결합인 것은 정확히 $H$가 점 $QP$에서 $F$와 $G$의 결합일 때이다. 여기서는 $\mathsf{i}_{QP}(F, G)$가 정해진다고 한다.
   - (ii) $K$가 체이고 $\iota : k \to K$가 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이면, $H^\iota$가 점 $\iota(P)$에서 $F^\iota$와 $G^\iota$의 결합인 것은 정확히 $H$가 점 $P$에서 $F$와 $G$의 결합일 때이다.
:::

:::english
Let $k$ be a field. The rings $A = k[X, Y]$ and $S = k[X, Y, Z]$, and $\mathfrak{m}^N$, $\mathsf{U}_N$, $\lambda_{M,N}$ are those of the entry on prescribing truncated polynomials at several points; $\mathsf{h}_N$, the ideal $I_M(F, G)$, the phrase "is defined" and $\mathsf{i}_P(F, G)$ are those of the entry on intersection multiplicity. $H \circ M$ is that of the entry on homogenization, and $S_d$ is the set of all homogeneous polynomials of degree $d$ together with the zero polynomial.

Let $F, G \in S$ be nonzero homogeneous polynomials and $P \in \mathbb{P}^2(k)$ such that $\mathsf{i}_P(F, G)$ is defined. Let $M \in GL_3(k)$ with $M[0 : 0 : 1] = P$, let $f$, $g$ be the equations of $F$ and $G$ at $P$ seen through $M$, and let $I = I_M(F, G) = fA + gA$. Write $e = \mathsf{i}_P(F, G)$.

**Combinations at a point.** Let $d \ge 0$ and $H \in S_d$. If $(H \circ M)(X, Y, 1) \in I + \mathfrak{m}^N$ for all integers $N \ge 0$, we say that **$H$ is a combination of $F$ and $G$ at the point $P$**. By (1) this does not depend on $M$. If $H = aF + bG$ with $a, b \in S$, then $H$ is a combination of $F$ and $G$ at every point, but being a combination at one point is a weaker condition. We do not use this phrase at points where $\mathsf{i}_P(F, G)$ is not defined.

The following hold.

1. (Independence of $M$) Let $M' \in GL_3(k)$ with $M'[0 : 0 : 1] = P$ and let $H \in S_d$. For $N \ge 0$, we have $(H \circ M)(X, Y, 1) \in I_M(F, G) + \mathfrak{m}^N$ exactly when $(H \circ M')(X, Y, 1) \in I_{M'}(F, G) + \mathfrak{m}^N$.
2. (Criterion in terms of polynomials)
   - (i) If $N \ge e$, then there is $s \in A$ with $s(0, 0) = 1$ and $su \in I$ for all $u \in I + \mathfrak{m}^N$.
   - (ii) For $u \in A$ the following three conditions are equivalent.
     - (a) $u \in I + \mathfrak{m}^N$ for all $N \ge 0$.
     - (b) $u \in I + \mathfrak{m}^N$ for some $N \ge e$.
     - (c) There is $s \in A$ with $s(0, 0) \ne 0$ and $su \in I$.
3. (Criterion in terms of homogeneous polynomials) If $d \ge 0$ and $H \in S_d$, then the following three conditions are equivalent.
   - (a) $H$ is a combination of $F$ and $G$ at the point $P$.
   - (b) There is a homogeneous polynomial $W \in S$ with $W(P) \ne 0$ and $WH \in FS + GS$.
   - (c) $(H \circ M)(X, Y, 1) \in I + \mathfrak{m}^N$ for some $N \ge e$.
4. (Computing with combinations) Let $d, l \ge 0$, $H, H' \in S_d$ and $B \in S_l$. Below, "combination" means combination of $F$ and $G$ at the point $P$.
   - (i) If $H$ and $H'$ are combinations and $c \in k$, then $H + H'$, $cH$ and $BH$ are combinations. The elements of $(FS + GS) \cap S_d$ are combinations.
   - (ii) If $B(P) \ne 0$ and $BH$ is a combination, then $H$ is a combination.
   - (iii) If $e = 0$, then all elements of $S_d$ are combinations. If $e \ge 1$ and $H$ is a combination, then $H(P) = 0$.
5. (The number of conditions) Let $r \ge 1$, let $P_1, \dots, P_r$ be distinct points of $\mathbb{P}^2(k)$, and suppose that $e_i = \mathsf{i}_{P_i}(F, G)$ is defined for each $i$. Let $d \ge 0$ and let $R_d$ be the set of all $H \in S_d$ that are combinations of $F$ and $G$ at all $P_i$. Then $R_d$ is a subspace of $S_d$, $(FS + GS) \cap S_d \subseteq R_d$, and $\dim_k S_d - \dim_k R_d \le e_1 + \cdots + e_r$. If $N$ is an integer that is at least every $e_i$ and $d \ge Nr - 1$, then equality holds.
6. (Transport) Let $H \in S_d$.
   - (i) If $Q \in GL_3(k)$, then $H \circ Q$ is a combination of $F \circ Q$ and $G \circ Q$ at the point $P$ exactly when $H$ is a combination of $F$ and $G$ at the point $QP$. Here we assume that $\mathsf{i}_{QP}(F, G)$ is defined.
   - (ii) If $K$ is a field and $\iota : k \to K$ is a ring homomorphism with $\iota(1) = 1$, then $H^\iota$ is a combination of $F^\iota$ and $G^\iota$ at the point $\iota(P)$ exactly when $H$ is a combination of $F$ and $G$ at the point $P$.
:::

## 직관

동차다항식 $H$가 $aF + bG$ 꼴인지는 평면 전체의 문제입니다. 이것을 점마다의 문제로 나누려면 "점 $P$ 가까이에서만 보면 $aF + bG$ 꼴이다"라는 말이 필요합니다. 가까이에서만 본다는 것을 두 가지로 말할 수 있습니다.

하나는 $P$에서 차수가 높은 항을 버리고 보는 것입니다. $N$이 얼마이든 차수가 $N$ 이상인 항을 버리면 $H$가 $F$와 $G$의 결합과 같아진다고 요구합니다. 다른 하나는 $P$에서 $0$이 아닌 $W$로 나누는 것을 허락하는 것입니다. $WH = aF + bG$이면 $H = (a/W)F + (b/W)G$이고, $W$는 $P$ 가까이에서 $0$이 아니므로 $P$ 가까이에서는 거리낄 것이 없습니다. (3)은 두 말이 같다는 것입니다.

첫째 조건은 $N$마다 하나씩 무한히 많아 보이지만, (다)에 의해 $N$ 하나에서만 확인하면 됩니다. 교점의 중복도 $e$에서 이미 모든 것이 정해지기 때문입니다. 그래서 "$P$에서 결합이다"는 $H$의 계수에 대한 $e$개의 일차 조건이고, (5)는 여러 점의 조건을 모았을 때 $d$가 크면 조건들이 서로 겹치지 않는다는 것입니다.

$P$가 두 곡선 가운데 하나의 위에 있지 않으면 조건은 없습니다. 예컨대 $F(P) \ne 0$이면 $W = F$로 두면 됩니다.

## 증명

:::idea
어려운 것은 (2)의 (i)이다. $\mathfrak{m}^N$의 생성원 $w_i$는 $I + \mathfrak{m}\,\mathfrak{m}^N$에 들어 있으므로, $w_i$를 $I$의 원소와 $w_1, \dots, w_q$의 "계수가 원점에서 $0$인" 일차결합으로 쓴 연립식이 생긴다. 이 연립식을 풀 때 나누어야 하는 수들은 원점에서 $1$이다. 나누지 않고 그 수들을 곱해 가며 미지수를 하나씩 지우면 $s$가 나온다. (3)은 (2)의 식에 $Z$의 거듭제곱을 채워 동차로 만든다.
:::

:::hint
$w = u + aw$이고 $a(0, 0) = 0$이면 $(1 - a)w = u$입니다. $w$가 둘일 때 하나를 지우는 데 이 식을 어떻게 씁니까?
:::

:::hint
$sh = af + bg$의 세 항의 차수를 맞추려면 $Z$를 몇 제곱씩 곱해야 합니까? 그렇게 한 뒤 $Z$에 $1$을 넣어 $0$이 되는 동차다항식은 무엇입니까?
:::

:::proof
아래에서 "잘라 내기"는 [[truncated-polynomials-at-points|여러 점에서 잘라 낸 다항식을 한꺼번에 맞추기]], "중복도"는 [[intersection-multiplicity|교점의 중복도]]를 가리킨다.

**(1)** $N = 0$이면 $\mathfrak{m}^0 = A$이므로 두 조건은 늘 성립한다. $N \ge 1$이라 하고 $\varphi$, $\tau$를 중복도의 (3)의 (i)의 것이라 하자. 그 항목의 (3)의 (ii)에 의해 $\varphi$는 $I_M(F, G)$의 잉여류 전체인 아이디얼 $J$를 $I_{M'}(F, G)$의 잉여류 전체인 아이디얼 $J'$으로 옮긴다. $\varphi$는 단사이고 $\tau$는 가역원이므로, $\lambda_{M,N}(H) \in J$인 것은 정확히 $\varphi(\lambda_{M,N}(H)) \in J'$일 때, 곧 $\lambda_{M',N}(H) = \tau^d\varphi(\lambda_{M,N}(H)) \in J'$일 때이다.

**(2)** 먼저 다음을 보인다.

(ㄱ) $q \ge 0$이고 $w_1, \dots, w_q \in A$라 하자. 모든 $i$에서 $w_i \in I + \mathfrak{m}w_1 + \cdots + \mathfrak{m}w_q$이면, $s(0, 0) = 1$이고 모든 $i$에서 $sw_i \in I$인 $s \in A$가 있다. 여기서 $\mathfrak{m}w = \{aw : a \in \mathfrak{m}\}$이다.

$q$에 대한 귀납으로 보인다. $q = 0$이면 $s = 1$이다. $q \ge 1$이고 $q - 1$에서 성립한다고 하자. $T = I + \mathfrak{m}w_1 + \cdots + \mathfrak{m}w_{q-1}$이라 하면 $T$는 아이디얼이다. 가정에서 $w_q = u + aw_q$인 $u \in T$와 $a \in \mathfrak{m}$이 있다. $t = 1 - a$라 하면 $t(0, 0) = 1$이고 $tw_q = u \in T$이다. $1 \le i \le q - 1$이면 $w_i = u_i + a_iw_q$인 $u_i \in T$와 $a_i \in \mathfrak{m}$이 있으므로 $tw_i = tu_i + a_i(tw_q) \in T$이고, $w_i = tw_i + aw_i$이며 $aw_i \in \mathfrak{m}w_i \subseteq T$이므로 $w_i \in T$이다. 귀납 가정에 의해 $s'(0, 0) = 1$이고 $1 \le i \le q - 1$인 모든 $i$에서 $s'w_i \in I$인 $s'$이 있다. 그러면 모든 $v \in T$에서 $s'v \in I$이다. $s = s't$라 하면 $s(0, 0) = 1$이고, $i \le q - 1$이면 $sw_i = t(s'w_i) \in I$이며, $sw_q = s'(tw_q) \in I$이다.

(i) 잘라 내기의 (1)의 (iii)에 의해 $\mathfrak{m}^N = w_0A + \cdots + w_NA$이고 $w_i = X^iY^{N-i}$이다. $N \ge e$이므로 중복도의 (4)에 의해 $\mathfrak{m}^N \subseteq I + \mathfrak{m}^{N+1}$이다. 잘라 내기의 (1)의 (ii)에 의해 $\mathfrak{m}^{N+1} = \mathfrak{m}\,\mathfrak{m}^N$이고, $\mathfrak{m}^N$의 원소를 $w_i$들로 쓰면 이것은 $\mathfrak{m}w_0 + \cdots + \mathfrak{m}w_N$이다. 따라서 모든 $i$에서 $w_i \in I + \mathfrak{m}w_0 + \cdots + \mathfrak{m}w_N$이다. (ㄱ)에 의해 $s(0, 0) = 1$이고 모든 $i$에서 $sw_i \in I$인 $s$가 있다. $u \in I + \mathfrak{m}^N$이면 $u = v + \sum_i a_iw_i$($v \in I$, $a_i \in A$)이므로 $su \in I$이다.

(ii) (가)가 성립하면 $N = e$에서 (나)가 성립한다. (나)이면 (다)인 것은 (i)이다. (다)가 성립하면 $N \ge 0$이 무엇이든 $su \in I \subseteq I + \mathfrak{m}^N$이므로 중복도의 (1)의 (iii)에 의해 $u \in I + \mathfrak{m}^N$이다.

**(3)** $h = (H \circ M)(X, Y, 1)$이라 하자. (가)와 (다)가 동치인 것은 (2)의 (ii)의 (가)와 (나)이다. $e_3 = (0, 0, 1)$이라 하면 $[Me_3] = P$이다.

(나)가 성립한다고 하자. $s = (W \circ M)(X, Y, 1)$이라 하면 $s(0, 0) = W(Me_3) \ne 0$이다. $H$를 $(H \circ M)(X, Y, 1)$로 보내는 함수는 잘라 내기의 (3)의 (ii)에 의해 환 준동형이므로 $sh \in fA + gA = I$이다. (2)의 (ii)에 의해 (가)가 성립한다.

(가)가 성립한다고 하자. (2)의 (ii)에 의해 $s(0, 0) \ne 0$이고 $sh = af + bg$인 $s, a, b \in A$가 있다. $m = \operatorname{tdeg} F$, $n = \operatorname{tdeg} G$라 하고, 정수 $E$를 $E - d$가 $s$의 전체 차수 이상, $E - m$이 $a$의 전체 차수 이상, $E - n$이 $b$의 전체 차수 이상이고 $E \ge d, m, n$이게 잡는다($a = 0$이나 $b = 0$이면 그 조건은 없는 것으로 본다). $t \in A$이고 $l \ge 0$이 $t$의 전체 차수 이상이면
$$
t^{[l]} = \sum_{i=0}^{l} t_{(i)}Z^{l-i} \in S_l
$$
이라 하자. $t_{(i)}$는 $t$의 $i$차 동차 부분이다. $t = 0$이면 $t^{[l]} = 0$이다. $t^{[l]}(X, Y, 1) = t$이다.
$$
\begin{aligned}
C ={}& s^{[E-d]}(H \circ M) \\
& - a^{[E-m]}(F \circ M) \\
& - b^{[E-n]}(G \circ M)
\end{aligned}
$$
이라 하면 $C \in S_E$이고 $C(X, Y, 1) = sh - af - bg = 0$이다. 동차화의 (2)의 (ii)에 의해 $0$이 아닌 동차다항식에서는 $Z$에 $1$을 넣은 것이 $0$이 아니므로 $C = 0$이다. $C$에 $M^{-1}$을 대입하고 $W = s^{[E-d]} \circ M^{-1}$이라 하면 동차화의 (7)의 (i), (ii)에 의해
$$
\begin{aligned}
WH ={}& (a^{[E-m]} \circ M^{-1})F \\
& + (b^{[E-n]} \circ M^{-1})G
\end{aligned}
$$
이다. $W$는 동차이고 $W(Me_3) = s^{[E-d]}(0, 0, 1) = s(0, 0) \ne 0$이므로 $W(P) \ne 0$이다.

**(4)** $h$, $h'$, $b$를 $H$, $H'$, $B$에 $M$을 대입하고 $Z = 1$을 넣은 것이라 하자. (i) $I + \mathfrak{m}^N$은 아이디얼이므로 $h$, $h'$이 여기에 속하면 $h + h'$, $ch$, $bh$도 속한다. $FS + GS$의 원소는 잘라 내기의 (3)의 (iv)에 의해 모든 $N$에서 $I + \mathfrak{m}^N$으로 간다. (ii) $b(0, 0) = B(Me_3) \ne 0$이므로 중복도의 (1)의 (iii)이다. (iii) $e = 0$이면 (3)의 (다)가 $N = 0$에서 성립한다. $e \ge 1$이면 $I + \mathfrak{m} \ne A$이다. $I + \mathfrak{m} = A = I + \mathfrak{m}^0$이면 중복도의 (1)의 (i)에 의해 모든 $N$에서 $\mathsf{h}_N(I) = 0$이 되기 때문이다. 원점에서의 값을 주는 환 준동형 $A \to k$는 전사이고 핵이 $\mathfrak{m}$이므로, 이 준동형에 의한 $I$의 상은 $k$의 [[ideal|아이디얼]]이고 $k$ 전체가 아니다. 체의 아이디얼은 $\{0\}$과 전체뿐이므로 $I \subseteq \mathfrak{m}$이다. $H$가 결합이면 $h \in I + \mathfrak{m} = \mathfrak{m}$이므로 $H(Me_3) = h(0, 0) = 0$이다.

**(5)** (4)의 (i)에 의해 $R_d$는 부분공간이고 $(FS + GS) \cap S_d$를 포함한다. $N$이 모든 $e_i$ 이상이면 (3)에 의해 $R_d$는 중복도의 (7)의 $R_d$와 같다. $d \ge Nr - 1$이면 등호는 그 항목의 (7)의 (ii)이다. 일반적으로는 $M_i[0 : 0 : 1] = P_i$이고 $I_i = I_{M_i}(F, G)$일 때 $H$를 $(H \circ M_i)(X, Y, 1) + I_i + \mathfrak{m}^N$으로 보내는 선형사상 $\sigma_i : S_d \to A/(I_i + \mathfrak{m}^N)$의 핵을 $R^{(i)}$라 하면, 중복도의 (4)에 의해 공역이 $e_i$차원이므로 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해 $\dim_k S_d - \dim_k R^{(i)} \le e_i$이다. $R_d = R^{(1)} \cap \cdots \cap R^{(r)}$이다. $T$가 $S_d$의 부분공간이면 $\sigma_i$를 $T$로 제한한 것의 핵이 $T \cap R^{(i)}$이므로 $\dim_k T - \dim_k(T \cap R^{(i)}) \le e_i$이다. $T = S_d$에서 시작해 $R^{(1)}, \dots, R^{(r)}$과 차례로 교집합을 만들면 차원은 모두 합해 $e_1 + \cdots + e_r$ 이하로 준다.

**(6)** (i) $(H \circ Q) \circ M = H \circ (QM)$이고 $(QM)[0 : 0 : 1] = QP$이며, 중복도의 (5)의 증명에서처럼 동차화의 (7)의 (i)에 의해 $I_M(F \circ Q, G \circ Q) = I_{QM}(F, G)$이다. 두 조건은 같은 아이디얼과 같은 다항식에 대한 것이다. (ii) $\iota(M)[0 : 0 : 1] = \iota(P)$이고, $\iota(M)$으로 본 $F^\iota$, $G^\iota$의 식은 동차화의 (7)의 (v)에 의해 $f^\iota$, $g^\iota$이며 $(H^\iota \circ \iota(M))(X, Y, 1) = h^\iota$이다. $N \ge 0$이라 하자. $I \subseteq I + hA$이므로 $h \in I + \mathfrak{m}^N$인 것은 정확히 $I + \mathfrak{m}^N = I + hA + \mathfrak{m}^N$일 때이고, 앞의 것이 뒤의 것에 포함되므로 이것은 정확히 $\mathsf{h}_N(I) = \mathsf{h}_N(I + hA)$일 때이다. $I = fA + gA$와 $I + hA = fA + gA + hA$에 중복도의 (1)의 (iv)를 쓰면 두 수는 $K$ 위에서 $f^\iota$, $g^\iota$, $h^\iota$로 만든 것과 같다. 따라서 이 조건은 $K$ 위의 같은 조건과 동치이다.
:::

## 예시와 반례

:::example[한 점에서만 결합인 다항식]
$F = Y$, $G = X(X - Z)$이고 $H = X$라 합시다. $P = [0 : 0 : 1]$에서 $I = YA + X(X - 1)A$이고, $W = X - Z$는 $P$에서 $0$이 아니며 $WH = G$입니다. 그래서 $H$는 $P$에서 $F$와 $G$의 결합입니다. $Q = [1 : 0 : 1]$도 두 곡선의 교점인데 $H(Q) \ne 0$이고 $\mathsf{i}_Q(F, G) \ge 1$이므로, (4)의 (iii)에 의해 $H$는 $Q$에서 결합이 아닙니다. 따라서 $H \notin FS + GS$입니다.
:::

:::example[포물선과 접선에서 결합의 조건]
$F = Y$, $G = YZ - X^2$이고 $P = [0 : 0 : 1]$이면 $I = YA + X^2A$이고 $e = 2$입니다. (3)의 (다)를 $N = 2$로 쓰면, $H$가 $P$에서 결합인 것은 정확히 $h = H(X, Y, 1)$의 상수항과 $X$의 계수가 $0$일 때입니다. 조건은 두 개이고 $e$와 같습니다. $X^2$은 $YZ - G$이므로 $FS + GS$에 속하고, $XZ$는 결합이 아닙니다.
:::

:::counterexample[$N$이 $e$보다 작을 때의 확인]
바로 위의 $F$, $G$, $P$에서 $H = X$는 $N = 1$에서 $h = X \in I + \mathfrak{m}$을 만족하지만 $I + \mathfrak{m}^2$에는 속하지 않습니다. $N = 1$은 $e = 2$보다 작으므로 (3)의 (다)를 쓸 수 없고, $H$는 $P$에서 결합이 아닙니다.
:::

## 확인 질문

:::check[$\mathsf{i}_P(F, G) = 1$이면 $H$가 $P$에서 결합인 것은 어떤 조건입니까?]
$H(P) = 0$이라는 조건과 같습니다. $\mathsf{h}_1(I) = 1$이므로 $I + \mathfrak{m} \ne A$이고, (4)의 (iii)의 증명에서처럼 $I \subseteq \mathfrak{m}$입니다. 그래서 $N = 1$에서 $h \in I + \mathfrak{m} = \mathfrak{m}$인 것은 $h(0, 0) = 0$인 것이고, $1 \ge e$이므로 (3)의 (다)로 충분합니다.
:::

:::check[$H$가 모든 교점에서 $F$와 $G$의 결합이면, 점마다 있는 $W$를 모두 곱한 것으로 $H \in FS + GS$를 얻을 수 있습니까?]
얻을 수 없습니다. 점마다 있는 $W_i$로는 $W_iH \in FS + GS$이고, 곱 $W = W_1 \cdots W_r$에서도 $WH \in FS + GS$가 나올 뿐입니다. $W$를 떼어 내려면 $W$로 나눌 수 있어야 하는데 $W$는 상수가 아닐 수 있습니다. 이 항목의 진술은 한 점씩에 대한 것입니다.
:::
