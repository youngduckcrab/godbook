---
title: 멱영군의 예
title_en: Examples of Nilpotent Groups
aliases: [이면체군의 멱영 단계, nilpotent dihedral groups, unitriangular matrices, UT_3(F), Heisenberg group over a field]
kind: proposition
field: group-theory
msc: ["20F18", "20D15", "20G15"]
level: undergrad
summary: 이면체군이 멱영군인 것은 정확히 n 이 2 의 거듭제곱일 때이고, 그때 멱영 단계는 그 지수이다. 세 개 이상의 원소 위의 대칭군과 네 개 이상의 원소 위의 교대군은 멱영군이 아니다. 체 위의 대각성분이 1 인 3 × 3 위삼각행렬의 군은 멱영 단계가 2 이다. 무한 이면체군은 가해군이지만 멱영군이 아니고, 사원수군의 멱영 단계는 2 이다.
requires: [prime-number, mathematical-induction, prime-power-divisors, group, subgroup, subgroup-examples, normal-subgroup, order-of-an-element, cyclic-subgroup, subgroup-generated-by-a-subset, commutator-subgroup, solvable-group, symmetric-group, alternating-group, cycle-permutation, dihedral-group, subgroups-of-dihedral-group, quaternion-group, infinite-dihedral-group, field, matrix-over-a-ring, matrix-product-over-a-ring, invertible-matrix-over-a-domain, matrix-group-examples, integers-modulo-n, lower-central-series, nilpotent-group, subgroups-and-quotients-of-nilpotent-groups, finite-nilpotent-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "3.5절 Exercises, 연습문제 10 (p.41)"
    checked: original
    note: "출처는 실수를 성분으로 하는 대각성분이 1 인 3 × 3 위삼각행렬의 곱의 식을 적고 이 집합이 군임을 보이게 하며, 이 군을 the Heisenberg group 이라 부른다. (3)의 (i)의 첫 식을 F = ℝ 에서 쓴 것이고, 성분에 붙인 글자의 차례는 이 항목과 다르다."
  - ref: macdonald-modern-algebra
    loc: "부록 Qualifying Exams, June 2020, Section I: Group Theory, Problem 1 (b), main.ptx:26123–26170"
    checked: original
    note: "출처는 모든 소수 p 에 대하여 원소가 p³ 개인 아벨군이 아닌 군이 있음을 보이게 한다. 확인 질문 '$p$가 소수이면 원소가 $p^3$개이고 아벨군이 아닌 군이 있는가?'와 같은 물음이고, 출처의 풀이는 두 순환군의 반직곱을 쓴다."
  - ref: mathlib4-group-theory
    loc: "GroupTheory/Nilpotent.lean:393–395, 1016–1028"
    checked: original
    note: "(1)은 앞의 정리(하강 중심열로 쓴 판정)를, (2)는 뒤의 정리(멱영군에서 위수가 서로소인 두 원소는 교환된다)의 대우를 구체적인 군에 쓴 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
멱영군과 멱영 단계는 [[nilpotent-group|멱영군]], 하강 중심열의 항 $\operatorname{Lc}_k(G)$는 [[lower-central-series|하강 중심열]], 중심 $Z(G)$는 [[subgroup-examples|부분군의 예]]의 (5), 가해군은 [[solvable-group|가해군]]의 것이다.

1. (이면체군) $n \ge 3$인 자연수 $n$에 대하여 $D_n$과 $r$은 [[dihedral-group|이면체군]]의 것이라 하자. 모든 자연수 $k$에서 $\operatorname{Lc}_k(D_n) = \langle r^{2^k} \rangle$이다. 따라서 $D_n$이 멱영군인 것은 정확히 $n = 2^k$인 자연수 $k$가 있을 때이고, 그때 $D_n$의 멱영 단계는 $k$이다.
2. (대칭군과 교대군) $n \ge 3$이면 [[symmetric-group|대칭군]] $S_n$은 멱영군이 아니다. $n \ge 4$이면 [[alternating-group|교대군]] $A_n$은 멱영군이 아니다.
3. (체 위의 위삼각행렬) $F$가 [[field|체]]이고, $a, b, c \in F$에 대하여
   $$u(a, b, c) = \begin{pmatrix} 1 & a & c \\ 0 & 1 & b \\ 0 & 0 & 1 \end{pmatrix}$$
   으로 두자. $\operatorname{UT}_3(F) = \{u(a, b, c) : a, b, c \in F\}$는 군 $GL_3(F)$([[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (1)의 (iii))의 [[subgroup|부분군]]이다. $a, b, c, a', b', c' \in F$에 대하여 다음이 성립한다.
   - (i) $u(a, b, c)u(a', b', c') = u(a + a', b + b', c + c' + ab')$이고 $u(a, b, c)^{-1} = u(-a, -b, ab - c)$이다.
   - (ii) $u(a, b, c)$와 $u(a', b', c')$의 교환자는 $u(0, 0, ab' - a'b)$이다.
   - (iii) $Z(\operatorname{UT}_3(F)) = \{u(0, 0, c) : c \in F\}$이고, $\operatorname{UT}_3(F)$는 멱영 단계가 $2$인 멱영군이다.

   $F = \mathbb{R}$이면 $\operatorname{UT}_3(\mathbb{R})$는 [[matrix-group-examples|행렬군의 예]]의 (1)의 하이젠베르크 군이다. $F$가 원소가 $q$개인 유한체이면 $|\operatorname{UT}_3(F)| = q^3$이다.
4. (무한 이면체군) [[infinite-dihedral-group|무한 이면체군]] $\operatorname{D}_\infty$는 가해군이고 $Z(\operatorname{D}_\infty) = \{e\}$이다. 따라서 멱영군이 아니다.
5. (사원수군) [[quaternion-group|사원수군]] $Q_8$은 멱영 단계가 $2$인 멱영군이다.
:::

:::english
Nilpotent groups and the nilpotency class, the terms $\operatorname{Lc}_k(G)$ of the lower central series, the center $Z(G)$ and solvable groups are those of the corresponding entries.

1. (Dihedral groups) For a positive integer $n \ge 3$ let $D_n$ and $r$ be those of the entry on dihedral groups. Then $\operatorname{Lc}_k(D_n) = \langle r^{2^k} \rangle$ for every positive integer $k$. Hence $D_n$ is nilpotent if and only if $n = 2^k$ for some positive integer $k$, and in that case the nilpotency class of $D_n$ is $k$.
2. (Symmetric and alternating groups) If $n \ge 3$, the symmetric group $S_n$ is not nilpotent. If $n \ge 4$, the alternating group $A_n$ is not nilpotent.
3. (Upper triangular matrices over a field) Let $F$ be a field, and for $a, b, c \in F$ let $u(a, b, c)$ be the $3 \times 3$ matrix with rows $(1, a, c)$, $(0, 1, b)$, $(0, 0, 1)$. The set $\operatorname{UT}_3(F) = \{u(a, b, c) : a, b, c \in F\}$ is a subgroup of the group $GL_3(F)$. For $a, b, c, a', b', c' \in F$ the following hold.
   - (i) $u(a, b, c)u(a', b', c') = u(a + a', b + b', c + c' + ab')$ and $u(a, b, c)^{-1} = u(-a, -b, ab - c)$.
   - (ii) The commutator of $u(a, b, c)$ and $u(a', b', c')$ is $u(0, 0, ab' - a'b)$.
   - (iii) $Z(\operatorname{UT}_3(F)) = \{u(0, 0, c) : c \in F\}$, and $\operatorname{UT}_3(F)$ is nilpotent of class $2$.

   For $F = \mathbb{R}$, $\operatorname{UT}_3(\mathbb{R})$ is the Heisenberg group of (1) of the examples of matrix groups. If $F$ is a finite field with $q$ elements, then $|\operatorname{UT}_3(F)| = q^3$.
4. (The infinite dihedral group) The infinite dihedral group $\operatorname{D}_\infty$ is solvable and $Z(\operatorname{D}_\infty) = \{e\}$. Hence it is not nilpotent.
5. (The quaternion group) The quaternion group $Q_8$ is nilpotent of class $2$.
:::

## 직관

이면체군에서 회전 $r^l$과 반사의 교환자는 $r^{2l}$입니다. 교환자를 한 번 만들 때마다 회전의 지수가 두 배가 됩니다. 두 배를 거듭해서 $n$의 배수에 이르려면 $n$이 $2$의 거듭제곱이어야 합니다. 이면체군은 모두 가해군이므로([[subgroups-of-dihedral-group|이면체군의 부분군]]의 (5)), 가해군과 멱영군의 차이를 눈으로 보기에 좋은 예입니다. $n$이 $2$의 거듭제곱인 $D_n$들은 멱영 단계가 얼마든지 커질 수 있다는 것도 보여 줍니다.

$\operatorname{UT}_3(F)$에서는 오른쪽 위 구석의 성분만 특별합니다. $a$와 $b$는 그냥 더해지고, 곱의 순서에 따라 달라지는 것은 구석의 $ab'$뿐입니다. 그래서 교환자는 구석만 남은 행렬이고, 구석만 남은 행렬은 모두와 교환됩니다. 단계가 $2$라는 것이 곱셈의 식에서 바로 보입니다.

$\operatorname{D}_\infty$는 두 배를 거듭해도 $0$이 아닌 정수가 $0$이 되지 않는 경우입니다.

## 증명

:::idea
(1)은 교환자의 식으로 하강 중심열을 계산한다. (2)는 위수가 서로소인데 교환되지 않는 두 원소를 든다. (3)과 (5)는 교환자가 모두 중심에 든다는 것을, (4)는 중심이 자명하다는 것을 쓴다.
:::

:::hint
(1)에서 $r^l$과 $r^m s$의 교환자를 계산해 보십시오. $r^l$과 다른 회전의 교환자는 $e$입니다.
:::

:::proof
**(1)** 이면체군의 (3)과 (4)에 의해 정수 $l$, $m$에서
$$\begin{aligned} &r^l (r^m s) r^{-l} (r^m s)^{-1} \\ &\quad = (r^{2l + m} s)(r^m s) = r^{2l}, \\ &(r^l s)(r^m s)(r^l s)^{-1}(r^m s)^{-1} \\ &\quad = r^{l-m} r^{l-m} = r^{2(l-m)} \end{aligned}$$
이고, 두 회전의 교환자는 $e$이며, $r^l s$와 $r^m$의 교환자는 첫째 식의 꼴인 교환자의 역원이므로 $r^{-2m}$이다.

$k$에 대한 귀납을 한다. 모든 교환자는 $r^2$의 거듭제곱이고 $r$과 $s$의 교환자가 $r^2$이므로 $\operatorname{Lc}_1(D_n) = \langle r^2 \rangle$이다. $\operatorname{Lc}_k(D_n) = \langle r^{2^k} \rangle$이라 하자. 이 부분군의 원소 $r^{2^k j}$와 $D_n$의 원소의 교환자는 $e$이거나 $r^{2^{k+1} j}$이고, $r^{2^k}$과 $s$의 교환자가 $r^{2^{k+1}}$이므로 $\operatorname{Lc}_{k+1}(D_n) = \langle r^{2^{k+1}} \rangle$이다.

이면체군의 (5)에 의해 $\operatorname{Lc}_k(D_n) = \{e\}$인 것은 정확히 $n \mid 2^k$일 때이다($k \ge 1$). $\operatorname{Lc}_0(D_n) = D_n \ne \{e\}$이다. 멱영군의 (2)에 의해 $D_n$이 멱영군인 것은 정확히 $n \mid 2^k$인 자연수 $k$가 있을 때이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 정확히 $n$이 $2$의 거듭제곱일 때이다. $n = 2^k$이면 $n \ge 3$이므로 $k \ge 2$이다. 그 항목의 (2)에 의해 $2^k \mid 2^m$인 것은 정확히 $k \le m$일 때이므로 멱영 단계는 $k$이다.

**(2)** 유한군이므로 [[finite-nilpotent-groups|유한 멱영군의 판정]]의 (1)의 (vi)를 쓴다. $n \ge 3$이면 $S_n$에서 $\sigma = (1\ 2\ 3)$과 $\tau = (1\ 2)$의 위수는 $3$과 $2$이고 서로소이다. $\sigma\tau$는 $1$을 $3$으로, $\tau\sigma$는 $1$을 $1$로 보내므로 $\sigma\tau \ne \tau\sigma$이다. $n \ge 4$이면 $A_n$에서 $\sigma$와 $\tau' = (1\ 2)(3\ 4)$의 위수는 $3$과 $2$이고, $\sigma\tau'$은 $1$을 $3$으로, $\tau'\sigma$는 $1$을 $1$로 보낸다.

**(3)** [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 정의에 따라 곱을 계산하면 $(1, 2)$ 성분은 $a' + a$, $(2, 3)$ 성분은 $b' + b$, $(1, 3)$ 성분은 $c' + ab' + c$이고 나머지는 $1$과 $0$이므로 (i)의 첫 식이 나온다. 따라서
$$\begin{aligned} &u(a, b, c)u(-a, -b, ab - c) \\ &\quad = u(0, 0, c + ab - c - ab) = I_3 \end{aligned}$$
이고, 순서를 바꾼 곱의 셋째 자리도 $(ab - c) + c + (-a)b = 0$이므로 $u(-a, -b, ab - c)$는 $u(a, b, c)$의 역행렬이다. 그러므로 $\operatorname{UT}_3(F)$는 $GL_3(F)$의 부분집합이고, $I_3 = u(0, 0, 0)$을 품으며, 곱과 역원에 닫혀 있어 부분군이다.

*(ii).* $x = u(a, b, c)$, $y = u(a', b', c')$, $z = u(0, 0, ab' - a'b)$라 하자. (i)에 의해 $yx = u(a + a', b + b', c + c' + a'b)$이고 $z(yx) = u(a + a', b + b', c + c' + ab') = xy$이다. 따라서 $xyx^{-1}y^{-1} = z$이다.

*(iii).* $u(a, b, c)$가 중심에 속하는 것은 (ii)에 의해 정확히 모든 $a', b' \in F$에서 $ab' - a'b = 0$일 때이다. $a = b = 0$이면 성립한다. 거꾸로 성립하면 $(a', b') = (0, 1)$에서 $a = 0$, $(a', b') = (1, 0)$에서 $b = 0$이다. (ii)에 의해 모든 교환자가 중심에 들므로 멱영군의 (3)에 의해 멱영 단계는 $2$ 이하이다. $u(1, 0, 0)$과 $u(0, 1, 0)$의 교환자는 $u(0, 0, 1) \ne I_3$이므로 $\operatorname{UT}_3(F)$는 아벨군이 아니고, 멱영군의 (3)에 의해 단계는 $1$ 이하가 아니다.

$F = \mathbb{R}$이면 두 집합은 같은 행렬들의 집합이고 곱도 실행렬의 곱으로 같다. $u(a, b, c)$는 성분에서 $a$, $b$, $c$가 정해지므로 서로 다른 세 순서쌍은 서로 다른 행렬을 주고, $|F| = q$이면 원소는 $q^3$개이다.

**(4)** 무한 이면체군의 (6)을 $n = 1$에 쓰면 $\langle \tau \rangle$는 $\operatorname{D}_\infty$의 정규부분군이고 $\operatorname{D}_\infty / \langle \tau \rangle$는 원소가 $2$개이므로 아벨군이다. $\langle \tau \rangle$는 순환군이므로 아벨군이다. 따라서 $\{e\}, \langle \tau \rangle, \operatorname{D}_\infty$는 가해열이다. 그 항목의 (2)에 의해 정수 $k$에서 $\sigma\tau^k = \tau^{-k}\sigma$이고, $k \ne 0$이면 $\tau^k\sigma \ne \tau^{-k}\sigma$이므로 $\tau^k$은 $\sigma$와 교환되지 않는다. 또 $\tau(\tau^k\sigma) = \tau^{k+1}\sigma$와 $(\tau^k\sigma)\tau = \tau^{k-1}\sigma$는 다르므로 $\tau^k\sigma$는 $\tau$와 교환되지 않는다. 따라서 중심은 $\{e\}$이고, $\operatorname{D}_\infty \ne \{e\}$이므로 멱영군의 (5)에 의해 멱영군이 아니다.

**(5)** $|Q_8| = 8 = 2^3$이므로 [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (5)에 의해 $Q_8$은 멱영 단계가 $2$ 이하인 멱영군이다. 사원수군의 (5)에 의해 아벨군이 아니므로 단계는 $1$ 이하가 아니다.
:::

## 예시와 반례

:::example[$D_{16}$과 $D_{12}$]
$16 = 2^4$이므로 $D_{16}$은 멱영 단계가 $4$입니다. 하강 중심열은 $D_{16}$, $\langle r^2 \rangle$, $\langle r^4 \rangle$, $\langle r^8 \rangle$, $\{e\}$이고 원소의 개수는 $32, 8, 4, 2, 1$입니다. $12$는 $2$의 거듭제곱이 아니므로 $D_{12}$는 멱영군이 아닙니다. 하강 중심열은 $D_{12}$, $\langle r^2 \rangle$, $\langle r^4 \rangle$으로 내려간 다음 멈춥니다. $r^8$이 생성하는 부분군은 $\langle r^4 \rangle = \{e, r^4, r^8\}$과 같기 때문입니다.
:::

:::counterexample[$A_3$과 (2)의 가정]
(2)에서 교대군의 가정이 $n \ge 4$인 까닭은 $n = 3$에서 결론이 거짓이기 때문입니다. $A_3$은 원소가 $3$개인 순환군이므로 멱영 단계가 $1$입니다. $S_1$과 $S_2$도 아벨군이어서 멱영군입니다.
:::

## 확인 질문

:::check[$p$가 소수이면 원소가 $p^3$개이고 아벨군이 아닌 군이 있는가?]
있습니다. $\mathbb{Z}_p$는 원소가 $p$개인 체이므로 $\operatorname{UT}_3(\mathbb{Z}_p)$는 원소가 $p^3$개이고, (3)에 의해 아벨군이 아닙니다. $p = 2$여도 됩니다. $u(1, 0, 0)$과 $u(0, 1, 0)$의 교환자 $u(0, 0, 1)$은 $\mathbb{Z}_2$ 위에서도 단위행렬이 아닙니다.
:::

:::check[멱영 단계가 정확히 $5$인 유한군의 예를 들어 보라.]
$D_{32}$입니다. $32 = 2^5$이므로 (1)에 의해 멱영 단계가 $5$이고, 원소는 $64$개입니다. [[subgroups-and-quotients-of-nilpotent-groups|멱영군의 부분군, 몫군, 직곱]]의 (5)에 따르면 원소가 $2^6$개인 군의 멱영 단계는 $5$ 이하이므로, 이 어림이 등호로 성립하는 예이기도 합니다.
:::
