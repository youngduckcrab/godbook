---
title: 프라티니 부분군의 예
title_en: Examples of Frattini Subgroups
aliases: [순환군의 프라티니 부분군, 이면체군의 프라티니 부분군, 대칭군의 프라티니 부분군, examples of Frattini subgroups, Frattini subgroup of a cyclic group, Frattini subgroup of a direct product]
kind: proposition
field: group-theory
msc: ["20D25", "20D15", "20B30"]
level: undergrad
summary: 유한 순환군과 이면체군의 프라티니 부분군은 원소의 개수의 소인수로 정해지는 순환 부분군이다. 대칭군의 프라티니 부분군은 자명하다. 원소의 개수가 서로소인 두 유한군의 직곱의 프라티니 부분군은 각각의 프라티니 부분군의 직곱이다. 사원수군과 원소가 p개인 체 위의 위삼각행렬의 군에서는 프라티니 부분군이 중심과 같다.
requires: [prime-number, divisibility, greatest-common-divisor, least-common-multiple, bezout-identity, prime-factorization-exists, prime-power-divisors, group, number-groups, power-in-a-group, order-of-an-element, order-divides-group-order, subgroup, subgroup-examples, normal-subgroup, lagrange-theorem, cyclic-subgroup, subgroups-of-finite-cyclic-group, symmetric-group, cycle-permutation, dihedral-group, subgroups-of-dihedral-group, quaternion-group, external-direct-product, homomorphism-kernel-and-image, group-homomorphism, commutator-subgroup, p-group, finite-integral-domain-is-a-field, nilpotent-group-examples, alternating-group, a4-has-no-subgroup-of-order-6, maximal-subgroup, frattini-subgroup, burnside-basis-theorem, maximal-subgroups-of-p-groups]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "The Schur–Zassenhaus theorem 의 The Frattini subgroup 절, 예(S₃ 과 C₁₂), schur_zassenhaus.tex:82–127"
    checked: original
    note: "출처의 예는 S₃ 의 프라티니 부분군이 자명하다는 것과, 원소가 12 개인 순환군의 프라티니 부분군이 원소가 2 개라는 것이다. 앞의 것은 (3)에서 n = 3 인 경우이고 뒤의 것은 (1)에서 n = 12 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\operatorname{Frat}(G)$는 [[frattini-subgroup|프라티니 부분군]]의 것이다. $n \ge 2$인 자연수 $n$에 대하여, $n$을 나누는 [[prime-number|소수]] 전체의 [[least-common-multiple|최소공배수]]를 $m$이라 하자. $m \mid n$이고, $m$은 $n$을 나누는 서로 다른 소수를 한 번씩 모두 곱한 수와 같다.

1. (순환군) $G$가 원소가 $n \ge 2$개인 [[cyclic-subgroup|순환군]]이고 $a$가 그 생성원이면 $\operatorname{Frat}(G) = \langle a^m \rangle$이다. 따라서 $n = m \cdot |\operatorname{Frat}(G)|$이다. $\operatorname{Frat}(G)$가 자명한 것은 정확히 $m = n$일 때, 곧 $n$이 어떤 소수의 제곱으로도 나누어떨어지지 않을 때이다.
2. (이면체군) $n \ge 3$이고 $D_n$과 $r$이 [[dihedral-group|이면체군]]의 것이면 $\operatorname{Frat}(D_n) = \langle r^m \rangle$이다. 따라서 $n = m \cdot |\operatorname{Frat}(D_n)|$이다.
3. (대칭군) 모든 자연수 $n$에서 [[symmetric-group|대칭군]] $S_n$의 프라티니 부분군은 자명하다. $n \ge 2$이고 $x \in \{1, \dots, n\}$이면 $\{\sigma \in S_n : \sigma(x) = x\}$는 $S_n$의 극대 부분군이다.
4. (원소의 개수가 서로소인 직곱) $G$와 $H$가 유한군이고 $\gcd(|G|, |H|) = 1$이라 하자.
   - (i) [[external-direct-product|직곱]] $G \times H$의 [[subgroup|부분군]]은 정확히 $G$의 부분군 $A$와 $H$의 부분군 $B$에 대한 $A \times B$이다.
   - (ii) $\operatorname{Frat}(G \times H) = \operatorname{Frat}(G) \times \operatorname{Frat}(H)$이다.
5. (중심과 같은 두 예) [[quaternion-group|사원수군]] $Q_8$에서 $\operatorname{Frat}(Q_8) = Z(Q_8) = \{e, a^2\}$이다. $p$가 소수이고 $\operatorname{UT}_3(\mathbb{Z}_p)$와 $u(a, b, c)$가 [[nilpotent-group-examples|멱영군의 예]]의 (3)의 것이면
   $$\begin{aligned} &\operatorname{Frat}(\operatorname{UT}_3(\mathbb{Z}_p)) \\ &\quad = Z(\operatorname{UT}_3(\mathbb{Z}_p)) \\ &\quad = \{u(0, 0, c) : c \in \mathbb{Z}_p\} \end{aligned}$$
   이고, 이 군의 극대 부분군은 $p + 1$개이다.
:::

:::english
$\operatorname{Frat}(G)$ is the Frattini subgroup. For a natural number $n \ge 2$, let $m$ be the least common multiple of all primes dividing $n$. Then $m \mid n$, and $m$ equals the product of the distinct primes dividing $n$, each taken once.

1. (Cyclic groups) If $G$ is a cyclic group with $n \ge 2$ elements and generator $a$, then $\operatorname{Frat}(G) = \langle a^m \rangle$. Hence $n = m \cdot |\operatorname{Frat}(G)|$. $\operatorname{Frat}(G)$ is trivial if and only if $m = n$, that is, if and only if $n$ is not divisible by the square of any prime.
2. (Dihedral groups) If $n \ge 3$ and $D_n$ and $r$ are those of the entry on dihedral groups, then $\operatorname{Frat}(D_n) = \langle r^m \rangle$. Hence $n = m \cdot |\operatorname{Frat}(D_n)|$.
3. (Symmetric groups) For every natural number $n$ the Frattini subgroup of the symmetric group $S_n$ is trivial. If $n \ge 2$ and $x \in \{1, \dots, n\}$, then $\{\sigma \in S_n : \sigma(x) = x\}$ is a maximal subgroup of $S_n$.
4. (Direct products of coprime orders) Let $G$ and $H$ be finite groups with $\gcd(|G|, |H|) = 1$.
   - (i) The subgroups of the direct product $G \times H$ are exactly the $A \times B$ with $A$ a subgroup of $G$ and $B$ a subgroup of $H$.
   - (ii) $\operatorname{Frat}(G \times H) = \operatorname{Frat}(G) \times \operatorname{Frat}(H)$.
5. (Two examples where it equals the center) For the quaternion group $Q_8$ we have $\operatorname{Frat}(Q_8) = Z(Q_8) = \{e, a^2\}$. If $p$ is a prime and $\operatorname{UT}_3(\mathbb{Z}_p)$ and $u(a, b, c)$ are those of (3) of the entry on examples of nilpotent groups, then
   $$\begin{aligned} &\operatorname{Frat}(\operatorname{UT}_3(\mathbb{Z}_p)) \\ &\quad = Z(\operatorname{UT}_3(\mathbb{Z}_p)) \\ &\quad = \{u(0, 0, c) : c \in \mathbb{Z}_p\}, \end{aligned}$$
   and this group has $p + 1$ maximal subgroups.
:::

## 직관

순환군의 극대 부분군은 소인수마다 하나씩 있습니다. 소수 $q$에 해당하는 극대 부분군은 지수가 $q$의 배수인 거듭제곱 전체입니다. 모든 극대 부분군에 드는 원소는 지수가 모든 소인수의 배수인 거듭제곱이므로, $a^m$이 생성하는 부분군이 나옵니다. $n$에 같은 소수가 여러 번 들어 있을수록 프라티니 부분군이 커집니다.

이면체군에는 반사가 더해지지만 프라티니 부분군은 회전만으로 된 순환군의 것과 같습니다. 대칭군에서는 점마다 그 점을 고정하는 부분군이 극대이고, 모든 점을 고정하는 치환은 항등치환뿐입니다.

직곱의 프라티니 부분군을 성분마다 구하려면 직곱의 극대 부분군을 알아야 합니다. 원소의 개수가 서로소이면 부분군이 모두 성분별로 나뉘므로 쉽습니다. 서로소가 아니면 $\{(x, x) : x \in \mathbb{Z}_2\}$처럼 성분별로 나뉘지 않는 부분군이 생깁니다.

## 증명

:::idea
순환군, 대칭군에서는 극대 부분군을 직접 찾는다. 이면체군에서는 위쪽 어림을 지표가 소수인 부분군들의 교집합으로, 아래쪽 어림을 정규부분군 $\langle r \rangle$의 프라티니 부분군으로 얻는다.
:::

:::hint
(4)의 (i)에서 $(g, h) \in K$이면 $(g, h)$의 알맞은 거듭제곱이 $(g, e')$입니다.
:::

:::proof
$n$을 나누는 소수는 모두 $n$을 나누므로 [[least-common-multiple|최소공배수]]의 (2)에 의해 $m \mid n$이다. 소수들을 하나씩 더하며 최소공배수의 (4)의 (iv)와 (5)를 쓰면, 새로 더하는 소수는 앞의 소수들의 곱과 서로소이므로 $m$은 서로 다른 소수들의 곱이다.

**(1)** [[subgroups-of-finite-cyclic-group|유한 순환군의 부분군]]의 (2)에 의해, $n$을 나누는 소수 $q$마다 $M_q = \langle a^q \rangle$는 지표가 $q$인 부분군이고 지표가 $q$인 부분군은 이것뿐이다. $G$는 아벨군이므로 [[maximal-subgroup|극대 부분군]]의 (3)에 의해 $G$의 극대 부분군은 정확히 이 $M_q$들이다. $q \mid n$이므로 정수 $k$에 대하여 $a^k \in M_q$인 것은 정확히 $q \mid k$일 때이다([[order-of-an-element|원소의 위수]]의 (3)에 의해 $a^k = a^{ql}$이면 $n \mid k - ql$이다). 따라서 $a^k \in \operatorname{Frat}(G)$인 것은 정확히 $n$을 나누는 모든 소수가 $k$를 나눌 때, 곧 최소공배수의 (2)에 의해 $m \mid k$일 때이다. $m \mid n$이므로 $\langle a^m \rangle$의 원소의 개수를 $n'$이라 하면 $n = m n'$이다. $\operatorname{Frat}(G)$가 자명한 것은 $n = m$인 것과 같다. 어떤 소수 $q$에서 $q^2 \mid n$이면 $m$은 $q$를 한 번만 인수로 가지므로 $q^2 \nmid m$이고 $m \ne n$이다. 거꾸로 $n = m n'$이고 $n' > 1$이면 $n'$을 나누는 소수 $q$가 있고, $q \mid n$이므로 $q \mid m$이며 $q^2 \mid n$이다.

**(2)** [[subgroups-of-dihedral-group|이면체군의 부분군]]의 (1)에 의해 $\langle r \rangle$은 원소가 $n$개이고 지표가 $2$인 정규부분군이다. (1)에 의해 $\operatorname{Frat}(\langle r \rangle) = \langle r^m \rangle$이고, [[frattini-subgroup|프라티니 부분군]]의 (5)에 의해 $\langle r^m \rangle \subseteq \operatorname{Frat}(D_n)$이다. 거꾸로 $\langle r \rangle$은 지표가 $2$이므로 극대 부분군이다. $n$을 나누는 소수 $q$마다 이면체군의 부분군의 (3)의 $H_q = \langle r^q \rangle \cup \langle r^q \rangle s$는 지표가 $q$인 부분군이므로 극대 부분군이고, $H_q \cap \langle r \rangle = \langle r^q \rangle$이다. 따라서 $\operatorname{Frat}(D_n)$의 원소는 $n$을 나누는 모든 소수 $q$에서 $\langle r^q \rangle$에 드는 회전이고, (1)에서 본 것처럼 $\langle r^m \rangle$에 속한다.

**(3)** $n \ge 2$이고 $H = \{\sigma \in S_n : \sigma(x) = x\}$라 하자. $H$는 [[subgroup-examples|부분군의 예]]의 (6)에 의해 부분군이고, $x$와 다른 $y$에 대하여 $(x\ y) \notin H$이므로 $H \ne S_n$이다. $H \subseteq K$이고 $H \ne K$인 부분군 $K$를 잡자. $k(x) = y \ne x$인 $k \in K$가 있다. $\sigma \in S_n - H$이고 $z = \sigma(x)$라 하자. $z \ne x$이다. $y = z$이면 $h$를 항등치환으로, 아니면 $h = (y\ z)$로 두면 $h \in H$이고 $h(y) = z$이다. $(hk)(x) = z = \sigma(x)$이므로 $(hk)^{-1}\sigma \in H \subseteq K$이고 $\sigma \in K$이다. 따라서 $K = S_n$이고 $H$는 극대 부분군이다. $\operatorname{Frat}(S_n)$의 원소는 모든 $x$를 고정하므로 항등치환이다. $S_1$은 원소가 하나이다.

**(4)** $G$와 $H$의 항등원을 $e$, $e'$이라 하자. (i) $A \times B$가 부분군이라는 것은 두 군의 직곱의 (8)이다. $K$가 $G \times H$의 부분군이라 하고
$$\begin{aligned} A &= \{g \in G : (g, e') \in K\}, \\ B &= \{h \in H : (e, h) \in K\} \end{aligned}$$
로 두자. 이들은 부분군이고 $(g, e')(e, h) = (g, h)$이므로 $A \times B \subseteq K$이다. $(g, h) \in K$라 하자. $\gcd(|G|, |H|) = 1$이므로 [[bezout-identity|베주 항등식]]에 의해 $s|G| + t|H| = 1$인 정수 $s$, $t$가 있다. [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해
$$(g, h)^{t|H|} = (g^{1 - s|G|}, h^{t|H|}) = (g, e')$$
이므로 $(g, e') \in K$이고 $g \in A$이다. 같은 방법으로 $h \in B$이다. 따라서 $K = A \times B$이다.

(ii) (i)에 의해 $A \times B$를 품는 부분군은 $A \subseteq A'$, $B \subseteq B'$인 $A' \times B'$이다. $A \ne G$이고 $B \ne H$이면 $A \times H$가 $A \times B$와 $G \times H$ 사이에 끼므로 $A \times B$는 극대 부분군이 아니다. 따라서 $G \times H$의 극대 부분군은 정확히 $G$의 극대 부분군 $M$에 대한 $M \times H$와 $H$의 극대 부분군 $M'$에 대한 $G \times M'$이다. $(g, h)$가 이들 모두에 드는 것은 정확히 $g \in \operatorname{Frat}(G)$이고 $h \in \operatorname{Frat}(H)$일 때이다.

**(5)** $Q_8$은 $2$-군이고, 사원수군의 (4)에 의해 원소의 제곱은 $e$와 $a^2$뿐이며 $a^2$은 실제로 제곱이다. [[burnside-basis-theorem|번사이드 기저 정리]]의 (7)에 의해 $\operatorname{Frat}(Q_8) = \{e, a^2\}$이고, 사원수군의 (5)에 의해 이것은 중심이다.

$U = \operatorname{UT}_3(\mathbb{Z}_p)$라 하자. [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이고, 멱영군의 예의 (3)에 의해 $|U| = p^3$이고 중심은 $Z = \{u(0, 0, c) : c \in \mathbb{Z}_p\}$이다. 같은 (3)의 (ii)에 의해 $u(a, b, c)$와 $u(a', b', c')$의 교환자는 $u(0, 0, ab' - a'b)$이므로 $Z$에 속하고, $a = [1]$, $b = [0]$, $a' = [0]$으로 두면 $u(0, 0, b')$을 모두 얻는다. 또 (i)에 의해 $u(a, b, c)$에 $(a, b)$를 대응시키는 함수 $U \to \mathbb{Z}_p \times \mathbb{Z}_p$는 준동형이고 핵은 $Z$이다. $\mathbb{Z}_p \times \mathbb{Z}_p$에서 $p$배는 항등원이므로 $U$의 원소의 $p$제곱은 $Z$에 속한다. 번사이드 기저 정리의 (1)에 의해 $\operatorname{Frat}(U) = Z$이다. $|U/Z| = p^2$이므로 $\mathbb{Z}_p$ 위의 벡터공간 $U/Z$의 차원은 $2$이고, [[maximal-subgroups-of-p-groups|p-군의 극대 부분군의 개수]]의 (2)에 의해 극대 부분군의 개수 $N$은 $(p - 1)N = p^2 - 1$, 곧 $N = p + 1$이다.
:::

## 예시와 반례

:::example[원소의 개수에 따라 달라지는 순환군]
$n = 30 = 2 \cdot 3 \cdot 5$이면 $m = 30$이므로 $\operatorname{Frat}(\mathbb{Z}_{30})$은 자명합니다. $n = 72 = 2^3 \cdot 3^2$이면 $m = 6$이므로 $\operatorname{Frat}(\mathbb{Z}_{72}) = \langle [6] \rangle$은 원소가 $12$개입니다. $q$가 소수이고 $k \ge 1$일 때 원소가 $q^k$개인 순환군의 프라티니 부분군은 원소가 $q^{k-1}$개이고, 하나뿐인 극대 부분군과 같습니다.
:::

:::example[이면체군]
$D_6$에서는 $m = 6$이므로 $\operatorname{Frat}(D_6)$은 자명합니다. $D_8$에서는 $m = 2$이므로 $\operatorname{Frat}(D_8) = \langle r^2 \rangle$은 원소가 $4$개이고, 원소가 $2$개인 중심 $\{e, r^4\}$보다 큽니다. $D_{12}$에서는 $\operatorname{Frat}(D_{12}) = \langle r^6 \rangle$이 원소 $2$개입니다.
:::

:::example[$A_4$]
[[alternating-group|교대군]]의 (6)의 $V$는 지표가 $3$이므로 $A_4$의 극대 부분군입니다. 원소가 $3$개인 $P = \langle (1\ 2\ 3) \rangle$도 극대 부분군입니다. $P$보다 크고 $A_4$가 아닌 부분군은 원소가 $6$개일 수밖에 없는데, [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 그런 부분군이 없습니다. $V \cap P = \{i\}$이므로 $\operatorname{Frat}(A_4)$는 자명합니다.
:::

:::counterexample[(4)의 (i)에서 서로소라는 가정]
$\mathbb{Z}_2 \times \mathbb{Z}_2$의 부분군 $\{([0], [0]), ([1], [1])\}$은 $A \times B$ 꼴이 아닙니다. 이 꼴이라면 $[1] \in A$이고 $[1] \in B$이므로 $([1], [0])$도 품어야 합니다. 이 부분군은 지표가 $2$이므로 극대 부분군이고, $M \times H$ 꼴도 $G \times M'$ 꼴도 아닌 극대 부분군입니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_4 \times \mathbb{Z}_9$의 프라티니 부분군의 원소는 몇 개인가?]
$6$개입니다. $\gcd(4, 9) = 1$이므로 (4)에 의해 $\operatorname{Frat}(\mathbb{Z}_4) \times \operatorname{Frat}(\mathbb{Z}_9)$이고, (1)에 의해 두 인자의 원소는 $2$개와 $3$개입니다. $\mathbb{Z}_4 \times \mathbb{Z}_9 \cong \mathbb{Z}_{36}$이고 $36 = 6 \cdot 6$이라는 것으로도 확인됩니다.
:::

:::check[프라티니 부분군이 자명한 유한 순환군에서는 부분군의 프라티니 부분군도 모두 자명한가?]
그렇습니다. 원소가 $n$개인 순환군의 부분군은 원소의 개수가 $n$의 약수인 순환군입니다. $n$이 소수의 제곱으로 나누어떨어지지 않으면 그 약수도 그러므로 (1)을 쓰면 됩니다. [[frattini-subgroup|프라티니 부분군]]의 (5)로도 알 수 있습니다.
:::
