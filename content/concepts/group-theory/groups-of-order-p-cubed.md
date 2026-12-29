---
title: 위수 p³인 군
title_en: Groups of Order p³
aliases: [위수 p³인 군의 분류, 원소가 27개인 군, 대각성분이 1인 위삼각행렬의 군, unitriangular matrices, UT_3(F), Heisenberg group over a field, extraspecial group of order p^3, groups of order p^3, groups of order 27]
kind: theorem
field: group-theory
msc: ["20D15", "20E22", "20G15"]
level: undergrad
summary: 체 위의 대각성분이 1 인 3 × 3 위삼각행렬의 군을 정의하고 곱, 교환자, 중심을 계산한다. 이것으로 소수 p 마다 원소가 p³ 개인 아벨군이 아닌 군이 정확히 둘임을 보인다. p 가 2 이면 이면체군과 사원수군이고, 홀수이면 모든 원소의 p 제곱이 항등원인 행렬군과 위수가 p² 인 원소를 갖는 반직곱이다. 따라서 원소가 p³ 개인 군은 모두 다섯 가지이다.
requires: [prime-number, mathematical-induction, prime-power-divisors, group, subgroup, normal-subgroup, subgroup-examples, field, finite-integral-domain-is-a-field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, power-in-a-group, laws-of-exponents, commutator-subgroup, group-isomorphism, group-homomorphism, homomorphism-kernel-and-image, first-isomorphism-theorem, automorphism-group-of-a-group, automorphism-group-of-cyclic-groups, semidirect-product, internal-semidirect-product, isomorphism-of-semidirect-products, semidirect-product-examples, nonabelian-groups-of-order-pq, center-of-p-group, cyclic-quotient-by-center, quotient-group, groups-of-order-p-squared-classification, core-of-a-subgroup, lagrange-theorem, order-divides-group-order, order-of-an-element, cyclic-subgroup, subgroups-of-finite-cyclic-group, classification-of-cyclic-groups, congruence-modulo-n, number-groups, external-direct-product, finite-direct-product, classification-of-finite-abelian-groups, dihedral-group, quaternion-group, nonabelian-groups-of-order-8, groups-of-small-order]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3.5절 Exercises, 연습문제 10 (p.41)"
    checked: original
    note: "출처는 대각성분이 1 인 3 × 3 위삼각행렬의 곱의 식을 적고 이 집합이 군임을 보이게 하며, 이 군을 'the Heisenberg group' 이라 부른다. 성분이 어디에 드는지는 적지 않는다. 식은 (1)의 (i)의 첫 식과 같고, 성분에 붙인 글자의 차례는 이 항목과 다르다."
  - ref: judson-abstract-algebra
    loc: "14.5절 Exercises, 연습문제 23 (p.180); 15.5절 A Project, Table 15.21 (p.189); 9.4절 Exercises, 연습문제 11 (p.122)"
    checked: original
    note: "연습문제 23은 원소가 pⁿ개인 비아벨군의 중심의 원소가 p^{n−1}개보다 적음을 보이는 문제이고, n = 3 이면 (2)의 (i)이다. 표에서 27의 칸이 5이다((6)). 9.4절의 연습문제 11 은 원소가 8개이고 서로 동형이 아닌 군 다섯을 찾는 문제이고, (6)에서 p = 2 인 다섯 군이 답이다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams (appendix-quals), June 2020, Section I: Group Theory, Problem 1 (b), source/main.ptx:26123–26170"
    checked: original
    note: "출처는 모든 소수 p 에 대하여 원소가 p³ 개인 아벨군이 아닌 군이 있음을 보이게 한다. (1)의 (iii)과 (iv)를 F = ℤ_p 에 쓰면 그런 군을 얻는다. 출처의 풀이는 원소가 p개인 순환군을 정규부분군으로 하고 p²개인 순환군이 작용하는 반직곱을 든다. 그런 작용은 ℤ_p 의 자기동형이 p − 1개이고 p − 1 이 p 와 서로소이므로 자명하고, 반직곱은 아벨군이다. (4)의 (ii)는 p²개인 쪽을 정규부분군으로 둔다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams (appendix-quals), May 2022, Section I: Group Theory, Problem 2, source/main.ptx:24038–24099"
    checked: original
    note: "출처의 문제는 원소가 27개인 아벨군이 아닌 군이 있음을 보이고 그 표시를 찾게 한다. 풀이는 원소가 9개인 순환군을 3개인 순환군에 작용시키는데, ℤ₃ 의 자기동형은 둘뿐이므로 그런 작용은 자명하다. 예시 '원소가 $27$개인 군'의 두 비아벨군이 문제가 묻는 군이다."
  - ref: macdonald-modern-algebra
    loc: "Exercise 'Something's Missing' (exe-not-isomorphic), source/main.ptx:3045–3075"
    checked: original
    note: "출처는 Q₈ 과 D₈(원소가 8개인 이면체군, 이 사이트의 D₄)이 동형이 아닌 까닭을 묻는다. (4)의 (i)의 앞부분이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
중심 $Z(G)$는 [[subgroup-examples|부분군의 예와 교집합]]의 (5), 두 원소 $x$, $y$의 교환자 $xyx^{-1}y^{-1}$과 교환자 부분군 $\langle \operatorname{Comm}(G) \rangle$는 [[commutator-subgroup|교환자 부분군]], 반직곱은 [[semidirect-product|반직곱]], $\mathbb{Z}_n$은 [[number-groups|덧셈군]], $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$은 [[semidirect-product-examples|반직곱의 예]]의 (1)의 군이다. $D_4$는 [[dihedral-group|이면체군]], $Q_8$은 [[quaternion-group|사원수군]], 거듭제곱 $p^k$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다.

1. (체 위의 위삼각행렬) $F$가 [[field|체]]이고, $a, b, c \in F$에 대하여
   $$u(a, b, c) = \begin{pmatrix} 1 & a & c \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}$$
   으로 두자. $\operatorname{UT}_3(F) = \{u(a, b, c) : a, b, c \in F\}$는 군 $GL_3(F)$([[invertible-matrix-over-a-domain|정역 위의 가역행렬과 GLₙ]]의 (1)의 (iii))의 [[subgroup|부분군]]이다. $a, b, c, a', b', c' \in F$에 대하여 다음이 성립한다.
   - (i) $u(a, b, c)u(a', b', c') = u(a + a', b + b', c + c' + ab')$이고 $u(a, b, c)^{-1} = u(-a, -b, ab - c)$이다. $n$이 자연수이고 $n(n - 1) = 2t$이면
     $$\begin{aligned} &u(a, b, c)^n \\ &\ = u(n \cdot a, n \cdot b, \\ &\qquad\quad n \cdot c + t \cdot ab) \end{aligned}$$
     이다. 여기서 $n \cdot a$는 $F$의 덧셈군에서의 배수([[power-in-a-group|군의 거듭제곱]]의 (4))이다.
   - (ii) $u(a, b, c)$와 $u(a', b', c')$의 교환자는 $u(0, 0, ab' - a'b)$이다.
   - (iii) $Z(\operatorname{UT}_3(F)) = \{u(0, 0, c) : c \in F\}$이고 $\operatorname{UT}_3(F)$는 아벨군이 아니다.
   - (iv) $F$가 원소가 $q$개인 유한체이면 $|\operatorname{UT}_3(F)| = q^3$이다.

아래에서 $p$는 [[prime-number|소수]]이다.

2. (아벨군이 아닌 군의 중심) $G$가 원소가 $p^3$개이고 아벨군이 아닌 [[group|군]]이라 하자.
   - (i) $|Z(G)| = p$이고 $G/Z(G) \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다.
   - (ii) $\langle \operatorname{Comm}(G) \rangle = Z(G)$이다. 특히 $G$의 두 원소의 교환자는 모두 $Z(G)$에 속한다.
3. ($p$제곱) $p$가 홀수이고 $G$가 (2)의 군이면, 각 $x \in G$에 $x^p$을 대응시키는 함수는 $G$에서 $Z(G)$로의 [[group-homomorphism|준동형]]이다.
4. (서로 다른 두 군) 원소가 $p^3$개이고 아벨군이 아닌 다음 군들이 있다.
   - (i) $p = 2$이면 $D_4$와 $Q_8$이고, 이 둘은 [[group-isomorphism|동형]]이 아니다. $\operatorname{UT}_3(\mathbb{Z}_2) \cong D_4$이다.
   - (ii) $p$가 홀수이면 $\operatorname{UT}_3(\mathbb{Z}_p)$와 $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$이다. 앞의 군에서는 모든 원소의 $p$제곱이 항등원이고, 뒤의 군에는 [[order-of-an-element|위수]]가 $p^2$인 원소가 있다. 따라서 이 둘은 동형이 아니다.
5. (분류) 원소가 $p^3$개이고 아벨군이 아닌 군은 모두 (4)의 두 군 가운데 하나와 동형이고, 따라서 정확히 하나와 동형이다. $p$가 홀수일 때 $G \cong \operatorname{UT}_3(\mathbb{Z}_p)$인 것은 정확히 $G$의 모든 원소의 $p$제곱이 항등원일 때이다.
6. (다섯 가지) 원소가 $p^3$개인 군은 $\mathbb{Z}_{p^3}$, $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$, $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$와 (4)의 두 군 가운데 정확히 하나와 동형이다.
:::

:::english
The center $Z(G)$, the commutator $xyx^{-1}y^{-1}$ of two elements and the commutator subgroup $\langle \operatorname{Comm}(G) \rangle$, semidirect products, the additive groups $\mathbb{Z}_n$, the groups $\mathbb{Z}_n \rtimes_r \mathbb{Z}_m$ of (1) of the examples of semidirect products, the dihedral group $D_4$, the quaternion group $Q_8$ and the powers $p^k$ are those of the corresponding entries.

1. (Upper triangular matrices over a field) Let $F$ be a field, and for $a, b, c \in F$ let $u(a, b, c)$ be the $3 \times 3$ matrix with rows $(1, a, c)$, $(0, 1, b)$, $(0, 0, 1)$. The set $\operatorname{UT}_3(F) = \{u(a, b, c) : a, b, c \in F\}$ is a subgroup of the group $GL_3(F)$. For $a, b, c, a', b', c' \in F$ the following hold.
   - (i) $u(a, b, c)u(a', b', c') = u(a + a', b + b', c + c' + ab')$ and $u(a, b, c)^{-1} = u(-a, -b, ab - c)$. If $n$ is a positive integer and $n(n - 1) = 2t$, then $u(a, b, c)^n = u(n \cdot a, n \cdot b, n \cdot c + t \cdot ab)$, where $n \cdot a$ is a multiple in the additive group of $F$.
   - (ii) The commutator of $u(a, b, c)$ and $u(a', b', c')$ is $u(0, 0, ab' - a'b)$.
   - (iii) $Z(\operatorname{UT}_3(F)) = \{u(0, 0, c) : c \in F\}$, and $\operatorname{UT}_3(F)$ is not abelian.
   - (iv) If $F$ is a finite field with $q$ elements, then $|\operatorname{UT}_3(F)| = q^3$.

Below, $p$ is a prime.

2. (The center of a nonabelian group) Let $G$ be a nonabelian group with $p^3$ elements.
   - (i) $|Z(G)| = p$ and $G/Z(G) \cong \mathbb{Z}_p \times \mathbb{Z}_p$.
   - (ii) $\langle \operatorname{Comm}(G) \rangle = Z(G)$. In particular every commutator of two elements of $G$ lies in $Z(G)$.
3. (The $p$th power) If $p$ is odd and $G$ is a group as in (2), then the function sending each $x \in G$ to $x^p$ is a homomorphism from $G$ to $Z(G)$.
4. (Two different groups) There are the following nonabelian groups with $p^3$ elements.
   - (i) If $p = 2$, they are $D_4$ and $Q_8$, and these are not isomorphic. Moreover $\operatorname{UT}_3(\mathbb{Z}_2) \cong D_4$.
   - (ii) If $p$ is odd, they are $\operatorname{UT}_3(\mathbb{Z}_p)$ and $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$. In the first the $p$th power of every element is the identity, and the second has an element of order $p^2$. Hence they are not isomorphic.
5. (Classification) Every nonabelian group with $p^3$ elements is isomorphic to one of the two groups in (4), and hence to exactly one of them. If $p$ is odd, then $G \cong \operatorname{UT}_3(\mathbb{Z}_p)$ if and only if the $p$th power of every element of $G$ is the identity.
6. (Five groups) Every group with $p^3$ elements is isomorphic to exactly one of $\mathbb{Z}_{p^3}$, $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$, $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$ and the two groups in (4).
:::

## 직관

$\operatorname{UT}_3(F)$에서는 오른쪽 위 구석의 성분만 특별합니다. $a$와 $b$는 그냥 더해지고, 곱의 순서에 따라 달라지는 것은 구석의 $ab'$뿐입니다. 그래서 교환자는 구석만 남은 행렬이고, 구석만 남은 행렬은 모두와 교환됩니다.

원소가 $p^3$개인 비아벨군은 모두 이런 모양입니다. 중심에 원소가 $p$개 있고, 중심으로 나누면 $\mathbb{Z}_p \times \mathbb{Z}_p$가 됩니다. 두 원소의 순서를 바꾸면 중심의 원소 하나만큼 어긋납니다. $(xy)^n$을 $x^ny^n$으로 정리할 때 어긋남이 $0 + 1 + \cdots + (n - 1)$번 쌓이고, $n = p$가 홀수이면 이 수가 $p$의 배수라 어긋남이 사라집니다. $p = 2$이면 이 수가 $1$이라 사라지지 않습니다. $2$와 홀수인 소수에서 답이 다른 까닭이 여기 있습니다.

$p$가 홀수일 때 두 군을 가르는 것은 $p$제곱이 모두 항등원인지입니다. 모두 항등원이면 교환되지 않는 두 원소 $x$, $y$가 행렬 $u(1, 0, 0)$, $u(0, 1, 0)$과 똑같이 행동합니다. 아니면 위수가 $p^2$인 원소가 있고, 그것이 생성하는 순환군이 정규부분군이 되어 군은 반직곱입니다.

## 증명

:::idea
중심의 크기를 정한 뒤 $(xy)^n$의 공식을 세워 $p$제곱이 준동형임을 보인다. $p$제곱이 자명하면 $u(i, j, k)$에 $y^jx^iz^k$을 대응시켜 행렬군과의 동형을 만들고, 자명하지 않으면 위수가 $p^2$인 원소의 순환 부분군에 원소가 $p$개인 여부분군을 붙인다.
:::

:::hint
$z = yxy^{-1}x^{-1}$이 중심에 속한다면 $yx = zxy$이다. $y^nx$를 $xy^n$으로 바꾸면 $z$가 몇 개 나오는가?
:::

:::hint
$p$제곱이 자명하지 않으면 $p$제곱의 핵은 원소가 $p^2$개이다. 그 가운데 위수가 $p^2$인 원소 $a$의 거듭제곱이 아닌 것을 찾아보라.
:::

:::proof
**(1)** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의에 따라 곱을 계산하면 $(1, 2)$ 성분은 $a' + a$, $(2, 3)$ 성분은 $b' + b$, $(1, 3)$ 성분은 $c' + ab' + c$이고 나머지는 $1$과 $0$이므로 (i)의 첫 식이 나온다. 따라서
$$\begin{aligned} &u(a, b, c)u(-a, -b, ab - c) \\ &\quad = u(0, 0, c + ab - c - ab) = I_3 \end{aligned}$$
이고, 순서를 바꾼 곱의 셋째 자리도 $(ab - c) + c + (-a)b = 0$이므로 $u(-a, -b, ab - c)$는 $u(a, b, c)$의 역행렬이다. 그러므로 $\operatorname{UT}_3(F)$는 $GL_3(F)$의 부분집합이고, [[matrix-over-a-ring|단위행렬]] $I_3 = u(0, 0, 0)$을 품으며, 곱과 역원에 닫혀 있어 부분군이다.

*거듭제곱.* $n$에 대한 [[mathematical-induction|귀납]]을 한다. $n = 1$이면 $t = 0$이고 식이 성립한다. $n(n - 1) = 2t$이고 $n$에서 식이 성립하면 $u(a, b, c)^{n+1} = u(a, b, c)^n u(a, b, c)$의 앞의 두 자리는 $(n + 1) \cdot a$, $(n + 1) \cdot b$이고 셋째 자리는
$$\begin{aligned} &n \cdot c + t \cdot ab + c + (n \cdot a)b \\ &\quad = (n + 1) \cdot c + (t + n) \cdot ab \end{aligned}$$
이다. $(n + 1)n = 2(t + n)$이므로 $n + 1$에서도 성립한다.

*(ii).* $x = u(a, b, c)$, $y = u(a', b', c')$, $z = u(0, 0, ab' - a'b)$라 하자. (i)에 의해 $yx = u(a + a', b + b', c + c' + a'b)$이고 $z(yx) = u(a + a', b + b', c + c' + ab') = xy$이다. 따라서 $xyx^{-1}y^{-1} = z$이다.

*(iii).* $u(a, b, c)$가 중심에 속하는 것은 (ii)에 의해 정확히 모든 $a', b' \in F$에서 $ab' - a'b = 0$일 때이다. $a = b = 0$이면 성립한다. 거꾸로 성립하면 $(a', b') = (0, 1)$에서 $a = 0$, $(a', b') = (1, 0)$에서 $b = 0$이다. $u(1, 0, 0)$은 중심에 속하지 않으므로 $\operatorname{UT}_3(F)$는 아벨군이 아니다.

*(iv).* $u(a, b, c)$의 성분에서 $a$, $b$, $c$가 정해지므로 서로 다른 세 순서쌍은 서로 다른 행렬을 준다.

**(2)** [[center-of-p-group|p-군의 중심]]의 (1)과 [[lagrange-theorem|라그랑주 정리]]의 (1), 소수의 거듭제곱과 그 약수의 (3)에 의해 $|Z(G)|$는 $p$, $p^2$, $p^3$ 가운데 하나이고, [[cyclic-quotient-by-center|중심에 대한 몫군이 순환군이면 아벨군이다]]의 (2)에 의해 $[G : Z(G)]$는 $1$도 소수도 아니다. 따라서 $|Z(G)| = p$이고, [[quotient-group|몫군]] $G/Z(G)$는 원소가 $p^2$개이며 순환군이 아니다. [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $G/Z(G) \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다. 이 몫군은 아벨군이므로 교환자 부분군의 (3)에 의해 $\langle \operatorname{Comm}(G) \rangle \subseteq Z(G)$이다. $G$는 아벨군이 아니므로 항등원이 아닌 교환자가 있고, $|Z(G)| = p$이므로 그것이 $Z(G)$를 생성한다([[order-divides-group-order|원소의 위수와 군의 위수]]의 (3)). 따라서 둘은 같다.

**(3)** 중심을 $Z$로 쓴다. $x, y \in G$이고 $z = yxy^{-1}x^{-1}$이면 (2)에 의해 $z \in Z$이고 $yxy^{-1} = zx$이다. 이것을 거듭 쓰면 자연수 $n$에서 $y^nxy^{-n} = z^nx$, 곧 $y^nx = z^nxy^n$이다. $n(n - 1) = 2t$일 때
$$(xy)^n = z^{t} x^n y^n$$
임을 귀납으로 보인다. $n = 1$이면 $t = 0$이다. $n$에서 성립하면
$$\begin{aligned} (xy)^{n+1} &= z^t x^n (y^n x) y \\ &= z^{t+n} x^{n+1} y^{n+1} \end{aligned}$$
이고 $(n + 1)n = 2(t + n)$이다. $p$가 홀수이면 $p - 1 = 2m$인 정수 $m$이 있으므로 $n = p$에서 $t = pm$이고, $|Z| = p$이므로 $z^t = e$이다. 따라서 $(xy)^p = x^py^p$이다. $G/Z$의 모든 원소의 $p$제곱은 항등원이므로((2)의 (i)) $x^p \in Z$이다.

**(4)** *(i).* 이면체군의 (4)와 (7), 사원수군의 (3)과 (5)에 의해 둘은 원소가 $8$개인 비아벨군이고, 사원수군의 (7)에 의해 동형이 아니다. (1)에 의해 $\operatorname{UT}_3(\mathbb{Z}_2)$도 원소가 $8$개인 비아벨군이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)), $u(1, 0, 0)$과 $u(0, 1, 0)$의 제곱은 단위행렬이므로 위수가 $2$인 원소가 둘 이상이다. $Q_8$에는 그런 원소가 하나뿐이므로(사원수군의 (4), [[groups-of-small-order|위수가 작은 군의 분류]]의 (1)) [[nonabelian-groups-of-order-8|원소가 8개인 아벨군이 아닌 군]]의 (4)에 의해 $\operatorname{UT}_3(\mathbb{Z}_2) \cong D_4$이다.

*(ii).* $\operatorname{UT}_3(\mathbb{Z}_p)$는 (1)에 의해 원소가 $p^3$개인 비아벨군이다. $n = p$일 때 $t$는 (3)에서 본 대로 $p$의 배수이고 $\mathbb{Z}_p$의 원소의 $p$배는 $0$이므로, (1)의 (i)에 의해 모든 원소의 $p$제곱은 단위행렬이다.

자연수 $k$에 대하여 [[congruence-modulo-n|합동]] $(1 + p)^k \equiv 1 + kp \pmod{p^2}$이다. $k$에서 성립하면 $(1 + kp)(1 + p) = 1 + (k + 1)p + kp^2$이므로 $k + 1$에서도 성립한다. 따라서 $(1 + p)^p \equiv 1 \pmod{p^2}$이고 $\mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$가 정해진다. 반직곱의 예의 (1)의 (i)에 의해 이 군은 원소가 $p^3$개이고, $1 + p \not\equiv 1 \pmod{p^2}$이므로 아벨군이 아니다. $([1], [0])$의 위수는 $p^2$이다. 군의 동형의 (3)의 (v)에 의해 두 군은 동형이 아니다.

**(5)** $G$가 원소가 $p^3$개인 비아벨군이라 하자. $p = 2$이면 원소가 $8$개인 아벨군이 아닌 군의 (4)이다. 아래에서 $p$는 홀수이고 $Z = Z(G)$이다.

*모든 원소의 $p$제곱이 $e$인 경우.* 교환되지 않는 $x, y \in G$를 잡고 $z = xyx^{-1}y^{-1}$이라 하자. $z \in Z$이고 $z \ne e$이다. $xyx^{-1} = zy$이므로 정수 $j \ge 0$에서 $xy^jx^{-1} = z^jy^j$이고, 이것을 $i \ge 0$번 되풀이하면 $x^iy^jx^{-i} = z^{ij}y^j$이다. 곧
$$x^iy^j = z^{ij}y^jx^i$$
이다. [[laws-of-exponents|지수법칙]]의 (1), (2)에 의해, $x$, $y$, $z$의 $p$제곱이 $e$이므로 $y^jx^iz^k$은 $i$, $j$, $k$의 법 $p$의 류로 정해지고, 함수
$$\begin{aligned} &f : \operatorname{UT}_3(\mathbb{Z}_p) \to G, \\ &f(u([i], [j], [k])) = y^jx^iz^k \end{aligned}$$
가 있다. $i, j, k, i', j', k' \ge 0$에서
$$\begin{aligned} &(y^jx^iz^k)(y^{j'}x^{i'}z^{k'}) \\ &\quad = y^j(x^iy^{j'})x^{i'}z^{k+k'} \\ &\quad = y^{j+j'}x^{i+i'}z^{k+k'+ij'} \end{aligned}$$
이므로 (1)의 (i)에 의해 $f$는 준동형이다. $f(u([i], [j], [k])) = e$라 하자. $y^jx^i = z^{-k} \in Z$이므로 $y^jx^i$은 $y$와 교환되고, 따라서 $x^i$이 $y$와 교환되어 $z^i = e$, 곧 $p \mid i$이다. 그러면 $y^j \in Z$가 $x$와 교환되므로 $z^j = e$, 곧 $p \mid j$이다. 이제 $z^k = e$이므로 $p \mid k$이다. 따라서 $f$는 단사이고, 두 군의 원소가 $p^3$개로 같으므로 동형사상이다.

*$a^p \ne e$인 $a \in G$가 있는 경우.* (3)의 준동형 $\pi : G \to Z$, $\pi(x) = x^p$의 상은 $\{e\}$가 아닌 $Z$의 부분군이므로 $Z$이고, [[first-isomorphism-theorem|제1 동형 정리]]의 (1)과 라그랑주 정리의 (1)에 의해 [[homomorphism-kernel-and-image|핵]] $K$는 원소가 $p^2$개이다. $a^{p^2} = (a^p)^p = e$이고 $a^p \ne e$이므로 $\operatorname{ord}(a) = p^2$이다. $[G : \langle a \rangle] = p$이므로 [[core-of-a-subgroup|부분군에 들어 있는 가장 큰 정규부분군]]의 (3)에 의해 $\langle a \rangle$는 $G$의 [[normal-subgroup|정규부분군]]이다.

$\langle a \rangle$의 원소 가운데 $p$제곱이 $e$인 것은 $p$개이므로([[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (4)) $b \notin \langle a \rangle$인 $b \in K$가 있다. $b^p = e$, $b \ne e$이므로 $\langle b \rangle$는 원소가 $p$개이고, $\langle a \rangle \cap \langle b \rangle$는 $b$를 품지 않는 $\langle b \rangle$의 부분군이므로 $\{e\}$이다. $|\langle a \rangle| \cdot |\langle b \rangle| = p^3$이므로 [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (i)에 의해 $\langle b \rangle$는 $\langle a \rangle$의 여부분군이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2), [[nonabelian-groups-of-order-pq|위수 pq인 아벨군이 아닌 군]]의 (1), 반직곱의 예의 (1)의 (ii)에 의해 $r^p \equiv 1 \pmod{p^2}$인 정수 $r$이 있어 $G \cong \mathbb{Z}_{p^2} \rtimes_r \mathbb{Z}_p$이다. $G$는 아벨군이 아니므로 $r \not\equiv 1 \pmod{p^2}$이다.

[[automorphism-group-of-cyclic-groups|순환군의 자기동형군]]의 (4)의 (ii)에 의해 $\operatorname{Aut}(\mathbb{Z}_{p^2})$([[automorphism-group-of-a-group|군의 자기동형군]])은 유한 [[cyclic-subgroup|순환군]]이고 원소의 개수 $p(p - 1)$은 $p$의 배수이다. $\alpha_r(\mathbb{Z}_p)$와 $\alpha_{1+p}(\mathbb{Z}_p)$는 항등함수가 아닌 원소를 품는 $\mathbb{Z}_p$의 준동형상이므로 원소가 $p$개이고, 유한 순환군의 부분군의 (2)에 의해 같다. [[isomorphism-of-semidirect-products|반직곱의 동형 판정]]의 (3)에 의해 $G \cong \mathbb{Z}_{p^2} \rtimes_{1+p} \mathbb{Z}_p$이다.

두 경우와 (4)의 (ii)에서 마지막 문장도 나온다.

**(6)** 직곱은 [[external-direct-product|두 군의 직곱]]과 [[finite-direct-product|여러 군의 직곱]]의 것이다. 아벨군이면 [[classification-of-finite-abelian-groups|유한 아벨군의 분류]]의 (4)이고, 아벨군이 아니면 (5)이다. 아벨군과 아벨군이 아닌 군은 동형이 아니다.
:::

## 예시와 반례

:::example[원소가 $27$개인 군]
$p = 3$이면 다섯 군은 $\mathbb{Z}_{27}$, $\mathbb{Z}_3 \times \mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$, $\operatorname{UT}_3(\mathbb{Z}_3)$, $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$입니다. 위수마다 원소를 세는 것만으로는 이들이 가려지지 않습니다. $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$과 $\operatorname{UT}_3(\mathbb{Z}_3)$은 둘 다 항등원이 아닌 $26$개의 원소의 위수가 모두 $3$입니다. $\mathbb{Z}_3 \times \mathbb{Z}_9$와 $\mathbb{Z}_9 \rtimes_4 \mathbb{Z}_3$도 둘 다 위수가 $3$인 원소가 $8$개, $9$인 원소가 $18$개입니다. 뒤의 군에서는 세제곱의 핵이 원소가 $9$개라는 것에서 나옵니다. 두 쌍은 아벨군인지로 가려집니다.
:::

:::example[$\operatorname{UT}_3(\mathbb{Z}_5)$의 계산]
$x = u([1], [0], [0])$, $y = u([0], [1], [0])$이면 $xy = u([1], [1], [1])$이고 $yx = u([1], [1], [0])$이므로 교환자는 $u([0], [0], [1])$입니다. $xy$의 다섯제곱은 $n = 5$, $t = 10$인 (1)의 (i)에 의해 $u([5], [5], [5 + 10]) = I_3$입니다.
:::

:::counterexample[$p = 2$에서 제곱]
$p = 2$이면 (3)의 결론이 성립하지 않습니다. $D_4$에서 $rs$와 $s$는 위수가 $2$이므로 $(rs)^2s^2 = e$이지만, $(rs \cdot s)^2 = r^2 \ne e$입니다.
:::

## 확인 질문

:::check[$\operatorname{UT}_3(\mathbb{Z}_p)$도 두 군의 반직곱으로 쓸 수 있는가?]
쓸 수 있습니다. $N = \{u([0], b, c) : b, c \in \mathbb{Z}_p\}$는 (1)의 (i)에 의해 원소가 $p^2$개인 부분군이고 $\mathbb{Z}_p \times \mathbb{Z}_p$와 동형입니다. 첫째 자리만 읽는 함수가 준동형이고 $N$은 그 핵이므로 정규부분군입니다. $H = \{u(a, [0], [0]) : a \in \mathbb{Z}_p\}$는 원소가 $p$개이고 $N$과 단위행렬에서만 만나므로 여부분군입니다. 작용은 $u([1], [0], [0])$으로 만든 켤레가 $u([0], b, c)$를 $u([0], b, c + b)$로 보내는 것입니다.
:::

:::check[원소가 $125$개인 군에서 위수가 $25$인 원소가 $100$개이다. 어떤 군인가?]
이 정보만으로는 $\mathbb{Z}_5 \times \mathbb{Z}_{25}$와 $\mathbb{Z}_{25} \rtimes_6 \mathbb{Z}_5$가 남습니다. 두 군 모두 다섯제곱이 준동형이고 그 상의 원소가 $5$개이므로, 다섯제곱이 항등원인 원소가 $25$개이고 나머지 $100$개의 위수가 $25$입니다. $\mathbb{Z}_{125}$에는 위수가 $25$인 원소가 $20$개뿐이고, 나머지 두 군에는 하나도 없습니다. 아벨군인지를 알면 하나로 정해집니다.
:::
