---
title: 홀의 정리
title_en: Hall's Theorem on Finite Solvable Groups
aliases: [가해군의 홀 부분군, 홀 부분군의 존재와 켤레, Hall's theorem, Hall's existence theorem, Hall's conjugacy theorem, Hall subgroups of solvable groups]
kind: theorem
field: group-theory
msc: ["20D10", "20D20"]
level: undergrad
summary: 유한 가해군의 원소의 개수가 서로소인 두 자연수 a와 b의 곱이면 원소가 a개인 부분군이 있고, 그런 부분군은 모두 서로 켤레이다. 원소의 개수가 a를 나누는 부분군은 모두 원소가 a개인 어떤 부분군에 들어 있다. 실로우의 정리들이 소수의 거듭제곱에 대해 말하는 것을 가해군에서는 서로소인 두 인수에 대해 말할 수 있다.
requires: [prime-number, strong-induction, greatest-common-divisor, prime-power-divisors, coprime-divides-product, euclids-lemma, group, subgroup, normal-subgroup, quotient-group, canonical-homomorphism, lagrange-theorem, subset-of-finite-set, order-of-an-element, order-divides-group-order, cyclic-subgroup, symmetric-group, alternating-group, cycle-permutation, dihedral-group, a4-has-no-subgroup-of-order-6, group-action-examples, centralizer-and-normalizer, orbit-stabilizer-theorem, cauchy-theorem, first-sylow-theorem, second-sylow-theorem, conjugate-of-a-cycle, index-two-subgroup-is-normal, groups-of-order-30, product-of-subsets-of-a-group, product-formula-for-subgroups, subgroups-of-a-quotient-group, solvable-group, solvable-subgroups-and-images, solvable-group-examples, symmetric-group-is-not-solvable, internal-semidirect-product, minimal-normal-subgroup, schur-zassenhaus-theorem, conjugacy-of-complements, hall-subgroup]
proof: full
sources:
  - ref: vendramin-blurbs
    loc: "Hall's theorems on solvable groups 의 Hall's theory for solvable groups 절, Theorem [Hall's existence theorem](theorem:HallE), hall.tex:235–265; Theorem [Hall's conjugacy theorem](theorem:HallC), hall.tex:285–315; Introduction 절, hall.tex:29–36; 연습문제 (xca:subgroup_in_Hall)와 그 도움말, hall.tex:343–353; Example, hall.tex:267–270"
    checked: original
    note: "출처는 소수의 집합을 하나 정해 그 집합의 소수만 약수로 갖는 부분군으로 (1)과 (2)를 진술한다. 이 항목은 서로소인 두 인수 a, b 로 진술한다. (1)의 증명은 출처와 같은 길이다. 출처는 (2)를 따로 귀납법으로 증명하고, 이 항목은 원소의 개수가 a 를 나누는 부분군을 켤레로 옮겨 원소가 a 개인 부분군 안에 넣는 명제를 귀납법으로 증명해 (2)와 (3)을 함께 얻는다. 머리말은 $A_5$ 와 15 를 들어 일반 유한군에서는 (1)이 거짓이라고 하고(29–31), 홀이 1928년에 (1)과 (2)를 증명했다고 적는다(32–34). 직관이 같은 예를 든다. (3)은 출처에 연습문제(343–347)로 있다. 도움말(349–351)은 군의 원소의 개수에 대한 귀납으로 극소 정규부분군과 따름정리 cor:Hall 을 쓰라고 한다. 출처의 예(267–270)는 $A_5$ 에 $A_4$ 와 동형이고 원소가 12개인 홀 부분군이 있다는 것이고, 반례 '가해군이 아니면 (3)도 깨진다: $A_5$' 가 이 부분군에서 시작한다."
  - ref: mathcomp-solvable
    loc: "Hall_exists_subJ, Hall_exists, Hall_trans, Hall_superset, Hall_subJ, hall.v:216–292, 300–335"
    checked: original
    note: "Hall_exists_subJ 는 원소가 a 개인 부분군 가운데 하나가 있어, 원소의 개수가 a 의 소인수만 약수로 갖는 모든 부분군이 그 켤레에 들어 있다는 것이다. 이 항목의 (1)과 (3)을 한꺼번에 귀납법으로 증명하는 꼴이고, 이 항목의 증명의 짜임새가 이것에 가깝다. 출처도 소수의 집합으로 진술한다."
  - ref: judson-abstract-algebra
    loc: "6.2절 Proposition 6.15 (p.76–77); 13.4절 Exercises, 연습문제 16 (p.166); 15.2절 Example 15.9 (p.184)"
    checked: original
    note: "출처의 명제 6.15 는 A₄ 에 원소가 6개인 부분군이 없다는 것으로, 반례 '$a$와 $b$가 서로소가 아니면 거짓이다' 가 쓰는 사실이다. Example 15.9 는 $A_5$ 의 실로우 부분군의 원소가 3, 4, 5개라고 적는다. 13장 연습문제 16 은 모든 n 에서 Dₙ 이 가해군임을 보이라고 하고, 예시 '이면체군 $D_{15}$의 원소가 $10$개인 부분군'이 n = 15 에서 이 사실을 쓴다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$G$가 유한 [[group|군]]이고 [[solvable-group|가해군]]이며, $a$, $b$가 $|G| = ab$이고 $\gcd(a, b) = 1$인 자연수라 하자. $\gcd$는 [[greatest-common-divisor|최대공약수]]의 것이다. $a = 1$이나 $b = 1$이어도 된다. 원소가 $a$개인 $G$의 [[subgroup|부분군]]은 지표가 $b$이므로 $G$의 [[hall-subgroup|홀 부분군]]이다.

1. (존재) 원소가 $a$개인 $G$의 부분군이 있다.
2. (켤레) $H$와 $K$가 원소가 $a$개인 $G$의 부분군이면 $gHg^{-1} = K$인 $g \in G$가 있다.
3. (포함) $U$가 $G$의 부분군이고 $|U|$가 $a$를 나누면, $U \subseteq H$이고 원소가 $a$개인 $G$의 부분군 $H$가 있다.
4. (개수) $H$가 원소가 $a$개인 $G$의 부분군이면, 원소가 $a$개인 $G$의 부분군은 모두 $[G : N_G(H)]$개이고 이 수는 $b$를 나눈다. $N_G(H)$는 [[centralizer-and-normalizer|중심화 부분군과 정규화 부분군]]의 것이다.
:::

:::english
Let $G$ be a finite solvable group, and let $a$, $b$ be natural numbers with $|G| = ab$ and $\gcd(a, b) = 1$. The cases $a = 1$ and $b = 1$ are allowed. A subgroup of $G$ with $a$ elements has index $b$, so it is a Hall subgroup of $G$.

1. (Existence) There is a subgroup of $G$ with $a$ elements.
2. (Conjugacy) If $H$ and $K$ are subgroups of $G$ with $a$ elements, then $gHg^{-1} = K$ for some $g \in G$.
3. (Containment) If $U$ is a subgroup of $G$ and $|U|$ divides $a$, then there is a subgroup $H$ of $G$ with $a$ elements and $U \subseteq H$.
4. (Number) If $H$ is a subgroup of $G$ with $a$ elements, then $G$ has exactly $[G : N_G(H)]$ subgroups with $a$ elements, and this number divides $b$. Here $N_G(H)$ is the normalizer of the corresponding entry.
:::

## 직관

라그랑주 정리는 부분군의 원소의 개수가 군의 원소의 개수를 나눈다고 말하지만, 약수마다 부분군이 있다고 하지는 않습니다. 실로우의 [[first-sylow-theorem|제1 정리]]와 [[second-sylow-theorem|제2 정리]]는 소수 $p$를 가장 많이 품은 약수 $p^r$에서는 그만큼의 원소를 갖는 부분군이 있고, 그런 부분군은 모두 켤레이고, 모든 $p$-부분군이 그 가운데 하나에 들어 있다고 말합니다. 홀의 정리는 가해군이라면 $p^r$ 대신 $|G| = ab$에서 $b$와 서로소인 아무 $a$를 써도 같은 세 가지가 성립한다고 말합니다. $a = p^r$일 때는 실로우의 정리들이 말하는 것과 겹칩니다.

가해군이라는 가정은 빠질 수 없습니다. $A_5$에서 $60 = 15 \cdot 4$이지만 원소가 $15$개인 부분군은 없습니다.

증명은 극소 정규부분군 $N$으로 나누어 작은 군으로 옮깁니다. 가해군이므로 $|N|$은 한 소수의 거듭제곱이고, 따라서 $a$ 쪽에 통째로 들어가거나 $b$ 쪽에 통째로 들어갑니다. $a$ 쪽이면 원소가 $a$개인 부분군은 모두 $N$을 품으므로 몫군에서 찾은 것을 그대로 되돌리면 됩니다. $b$ 쪽이면 되돌린 부분군이 $N$만큼 너무 큽니다. 이때 슈어–차센하우스 정리가 $N$을 떼어 내 줍니다.

## 증명

:::idea
$|G|$에 대한 강한 귀납법으로 (1)과 다음 명제를 함께 보인다. $H$가 원소가 $a$개인 부분군이고 $|U|$가 $a$를 나누면 $U$의 어떤 켤레가 $H$에 들어 있다. (2)와 (3)은 이 명제에서 바로 나온다.
:::

:::hint
$N$이 극소 정규부분군이고 $|N| = p^k$이면 $p$는 $a$와 $b$ 가운데 정확히 하나를 나눕니다. $p \mid a$이면 $N \subseteq H$임을 $|HN|$의 셈으로 보이십시오.
:::

:::hint
$p \mid b$이면 $U$를 켤레로 바꾸어 $U \subseteq HN$으로 만들 수 있습니다. 그다음 군 $HN$에서 [[conjugacy-of-complements|여부분군의 켤레성]]의 (3)을 쓰십시오.
:::

:::proof
$e$를 $G$의 항등원이라 하자. $|G|$에 대한 [[strong-induction|강한 귀납법]]으로, 진술의 가정을 만족하는 모든 $G$, $a$, $b$에서 (1)과 다음이 성립함을 보인다.

(가) $H$, $U$가 $G$의 부분군이고 $|H| = a$이며 $|U| \mid a$이면, $xUx^{-1} \subseteq H$인 $x \in G$가 있다.

$|G| = 1$이면 $a = b = 1$이고 부분군은 $G = \{e\}$ 하나이므로 둘 다 성립한다. $|G| \ge 2$이고 원소의 개수가 $|G|$보다 작은 유한 가해군에서 둘 다 성립한다고 하자.

[[minimal-normal-subgroup|극소 정규부분군]]의 (1)과 (2)에 의해 $G$의 극소 정규부분군 $N$이 있고 $|N| = p^k$인 [[prime-number|소수]] $p$와 자연수 $k$가 있다. $\pi : G \to G/N$을 [[canonical-homomorphism|표준 준동형]]이라 하자. $G/N$은 [[solvable-subgroups-and-images|가해군의 부분군과 준동형상]]의 (4)에 의해 유한 가해군이고 $|G/N| = \frac{ab}{p^k} < |G|$이다. $p$는 $ab$를 나누므로 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $a$나 $b$를 나누고, $\gcd(a, b) = 1$이므로 둘을 함께 나누지는 않는다.

먼저 다음을 적어 둔다.

(나) $G$의 부분군 $L$에 대하여 $|\pi(L)| = \frac{|LN|}{|N|} = \frac{|L|}{|L \cap N|}$이고, 따라서 $|\pi(L)|$은 $|L|$을 나눈다.

$LN$은 $N$을 품는 $G$의 부분군이고([[product-of-subsets-of-a-group|부분집합의 곱]]의 (6)) $\pi(LN) = \pi(L)$이므로 [[subgroups-of-a-quotient-group|몫군의 부분군]]의 (1)에 의해 $|LN| = |\pi(L)| \cdot |N|$이다. [[product-formula-for-subgroups|두 부분군의 곱의 원소의 개수]]의 (2)에 의해 $|LN| \cdot |L \cap N| = |L| \cdot |N|$이다.

**$p \mid a$인 경우.** $p \nmid b$이고 $p^k \mid ab$이므로 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (4)에 의해 $a = p^k a'$인 자연수 $a'$이 있다. $|G/N| = a'b$이고 $\gcd(a', b) = 1$이다.

(1): 귀납 가정에 의해 $G/N$에 원소가 $a'$개인 부분군 $S$가 있다. 몫군의 부분군의 (2)와 (4)에 의해 $H_S = \{g \in G : gN \in S\}$는 원소가 $a' p^k = a$개인 $G$의 부분군이다.

(가): 먼저 $N \subseteq H$를 보인다. (나)에서 $|HN| = a \cdot \frac{|N|}{|H \cap N|}$이고 $\frac{|N|}{|H \cap N|}$은 $p$의 거듭제곱이다. $|HN|$은 $ab$를 나누므로 이 $p$의 거듭제곱은 $b$를 나누고, $p \nmid b$이므로 $1$이다. 따라서 $H \cap N = N$, 곧 $N \subseteq H$이고 $|\pi(H)| = a'$이다. $|\pi(U)|$는 $|G/N| = a'b$를 나누고, $|U|$를 나누므로 $a$도 나누어 $b$와 서로소이다. [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $|\pi(U)|$는 $a'$을 나눈다. 귀납 가정에 의해 $\pi(x)\pi(U)\pi(x)^{-1} \subseteq \pi(H)$인 $x \in G$가 있다. $u \in U$이면 $\pi(xux^{-1}) \in \pi(H)$이고 $N \subseteq H$이므로 $xux^{-1} \in H$이다(몫군의 부분군의 (3)). 곧 $xUx^{-1} \subseteq H$이다.

**$p \mid b$인 경우.** $p \nmid a$이므로 앞에서처럼 $b = p^k b'$인 자연수 $b'$이 있고 $|G/N| = ab'$, $\gcd(a, b') = 1$이다. 또 $\gcd(p^k, a) = 1$이다.

(1): 귀납 가정에 의해 $G/N$에 원소가 $a$개인 부분군 $S$가 있고, $L = H_S$는 $N$을 품고 원소가 $a p^k$개인 $G$의 부분군이다. $N$은 군 $L$의 정규부분군이고 $[L : N] = a$는 $|N| = p^k$과 서로소이다. [[schur-zassenhaus-theorem|슈어–차센하우스 정리]]의 (1)에 의해 원소가 $a$개인 $L$의 부분군이 있다.

(가): $|H \cap N|$은 $a$와 $p^k$를 함께 나누므로 $1$이고, (나)에 의해 $|\pi(H)| = a$이다. $|\pi(U)|$는 $|U|$를 나누므로 $a$를 나눈다. 귀납 가정에 의해 $\pi(y)\pi(U)\pi(y)^{-1} \subseteq \pi(H)$인 $y \in G$가 있다. $L = HN$으로 두면 $\pi(L) = \pi(H)$이고 $N \subseteq L$이므로 앞에서와 같이 $yUy^{-1} \subseteq L$이다.

(나)에 의해 $|L| = a p^k$이므로 군 $L$에서 $[L : N] = a$는 $|N|$과 서로소이고, [[internal-semidirect-product|여부분군과 내부 반직곱]]의 (4)의 (ii)에 의해 $H$는 $L$에서 $N$의 여부분군이다. $N$은 가해군 $G$의 부분군이므로 가해군이다. $yUy^{-1}$은 $L$의 부분군이고 원소의 개수 $|U|$는 $a$를 나눈다. 여부분군의 켤레성의 (3)을 군 $L$에 쓰면 $z(yUy^{-1})z^{-1} \subseteq H$인 $z \in N$이 있다. $x = zy$로 두면 $xUx^{-1} \subseteq H$이다.

이로써 귀납이 끝나고 (1)과 (가)가 증명되었다.

**(2)** (가)에서 $U$로 $H$를, $H$로 $K$를 놓으면 $gHg^{-1} \subseteq K$인 $g \in G$가 있다. [[group-action-examples|군의 작용의 예]]의 (6)의 (i)에 의해 $|gHg^{-1}| = |H| = a = |K|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $gHg^{-1} = K$이다.

**(3)** (1)에 의해 원소가 $a$개인 부분군 $H_0$이 있고, (가)에 의해 $xUx^{-1} \subseteq H_0$인 $x \in G$가 있다. $H = x^{-1}H_0x$는 원소가 $a$개인 부분군이고 $U \subseteq H$이다.

**(4)** $H$의 켤레는 모두 원소가 $a$개인 부분군이므로, (2)에 의해 원소가 $a$개인 부분군 전체의 집합은 $\{gHg^{-1} : g \in G\}$이다. [[orbit-stabilizer-theorem|궤도–안정자 정리]]의 (4)의 (i)에 의해 이 집합의 원소는 $[G : N_G(H)]$개이다. $H \subseteq N_G(H)$이므로 [[lagrange-theorem|라그랑주 정리]]의 (3)에 의해 이 수는 $[G : H] = b$를 나눈다.
:::

## 예시와 반례

:::example[이면체군 $D_{15}$의 원소가 $10$개인 부분군]
[[dihedral-group|이면체군]] $D_{15}$는 원소가 $30$개입니다. 정규부분군 $\langle r \rangle$가 아벨군이고 그것으로 나눈 몫군이 원소가 $2$개인 아벨군이므로, 가해군의 부분군과 준동형상의 (5)에 의해 가해군입니다. $a = 10$, $b = 3$으로 놓겠습니다. $j = 0, 1, 2$에 대하여
$$H_j = \langle r^3 \rangle \cup \langle r^3 \rangle r^j s$$
는 원소가 $10$개인 부분군입니다. 원소가 $10$개인 부분군 $H$는 이 셋뿐입니다. 까닭은 다음과 같습니다. [[cauchy-theorem|코시 정리]]에 의해 $H$에는 위수가 $5$인 원소가 있고, $\langle r \rangle$ 밖의 원소는 위수가 $2$이므로 그 원소는 $\langle r \rangle$에 있어 $\langle r^3 \rangle \subseteq H$입니다. 또 $10$은 $15$를 나누지 않으므로 $H$에는 $r^i s$ 꼴의 원소가 있습니다.

$r(r^j s)r^{-1} = r^{j+2}s$이므로 $rH_0r^{-1} = H_2$이고 $rH_2r^{-1} = H_1$입니다. (2)가 말하는 대로 셋은 켤레이고, 개수 $3$은 (4)가 말하는 대로 $b = 3$을 나눕니다. $U = \{e, r^7 s\}$는 $|U| = 2$가 $10$을 나누는 부분군이고, $7 = 6 + 1$이므로 $U \subseteq H_1$입니다.
:::

:::counterexample[$a$와 $b$가 서로소가 아니면 거짓이다]
$A_4$는 원소가 $12$개인 가해군입니다([[solvable-group-examples|가해군의 예]]의 (3)). $12 = 6 \cdot 2$이지만 [[a4-has-no-subgroup-of-order-6|A₄ 에는 원소가 6개인 부분군이 없다]]의 (2)에 의해 $A_4$에는 원소가 $6$개인 부분군이 없습니다. $\gcd(6, 2) = 2$이므로 (1)의 가정이 깨집니다.
:::

:::counterexample[가해군이 아니면 (3)도 깨진다: $A_5$]
$A_5$는 원소가 $60$개이고 [[symmetric-group-is-not-solvable|대칭군은 가해군이 아니다]]의 (3)에 의해 가해군이 아닙니다. $a = 12$, $b = 5$이면 원소가 $12$개인 부분군이 있습니다. 예를 들어 $5$를 고정하는 원소 전체입니다. 이제 $\{1, 2, 3\}$을 $\{1, 2, 3\}$으로 보내는 $A_5$의 원소 전체를 $U$라 하겠습니다.
$$\begin{aligned} U = \{&i, (1\ 2\ 3), (1\ 3\ 2), (1\ 2)(4\ 5), \\ &(1\ 3)(4\ 5), (2\ 3)(4\ 5)\} \end{aligned}$$
이고 $|U| = 6$은 $12$를 나눕니다. $U \subseteq H$이고 $|H| = 12$인 부분군 $H$가 있다고 하겠습니다. $[H : U] = 2$이므로 $U$는 $H$의 정규부분군입니다([[index-two-subgroup-is-normal|지표가 2인 부분군은 정규부분군이다]]). $h \in H$이면 $h(1\ 2\ 3)h^{-1}$은 $U$에 있고 위수가 $3$이므로 $(1\ 2\ 3)$이거나 $(1\ 3\ 2)$입니다. 그런데 [[conjugate-of-a-cycle|순환치환의 켤레]]의 (1)에 의해 $h(1\ 2\ 3)h^{-1} = (h(1)\ h(2)\ h(3))$이므로 $h$는 $\{1, 2, 3\}$을 자기 자신으로 보내고 $h \in U$입니다. 그러면 $H = U$가 되어 어긋납니다. 따라서 $U$를 품고 원소가 $12$개인 부분군은 없습니다.
:::

## 확인 질문

:::check[$a = 1$이나 $b = 1$이면 정리는 무엇을 말하는가?]
$a = 1$이면 원소가 $1$개인 부분군 $\{e\}$, $b = 1$이면 원소가 $|G|$개인 부분군 $G$에 대한 말이고, 둘 다 하나뿐이므로 (1)–(4)는 바로 확인됩니다. $G = \{e\}$이면 $a = b = 1$입니다.
:::

:::check[(3)에서 $|U|$가 $a$를 나눈다는 가정을 뺄 수 있는가?]
뺄 수 없습니다. $U \subseteq H$이고 $|H| = a$이면 라그랑주 정리에 의해 $|U|$는 $a$를 나눕니다. 곧 이 가정은 결론이 성립하려면 꼭 필요한 조건이고, 가해군에서는 이것만으로 충분하다는 것이 (3)입니다.
:::

:::check[원소가 $30$개인 군에는 원소가 $6$개인 부분군이 있는가?]
가해군이라면 $30 = 6 \cdot 5$이고 $\gcd(6, 5) = 1$이므로 (1)에 의해 있습니다. 원소가 $30$개인 군은 모두 가해군입니다. [[groups-of-order-30|원소가 30개인 군]]의 (2)에 의해 원소가 $15$개인 순환 부분군이 정규부분군이고, 그것으로 나눈 몫군은 원소가 $2$개이므로 둘 다 아벨군이기 때문입니다. $D_{15}$에서는 $\langle r^5 \rangle \cup \langle r^5 \rangle s$가 그런 부분군입니다.
:::
