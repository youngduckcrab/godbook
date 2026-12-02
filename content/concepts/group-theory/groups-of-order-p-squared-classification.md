---
title: 위수 p²인 군의 분류
title_en: Classification of Groups of Order p²
aliases: [원소가 p²개인 군의 분류, 위수가 p제곱인 군의 분류, classification of groups of order p squared]
kind: theorem
field: group-theory
msc: ["20D15", "20K01"]
level: undergrad
summary: "소수 p에 대하여 원소가 p²개인 군은 법 p²의 정수의 덧셈군과, 법 p의 정수의 덧셈군 두 개의 직곱 가운데 정확히 하나와 동형이다. 순환군이 아니면 항등원이 아닌 원소 a와 ⟨a⟩ 밖의 원소 b가 생성하는 두 순환 부분군의 내부 직곱이다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, greatest-common-divisor, prime-power-divisors, proof-by-contradiction, group, subgroup, subgroup-examples, number-groups, integers-modulo-n, lagrange-theorem, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, classification-of-cyclic-groups, group-isomorphism, group-of-order-p-squared, external-direct-product, direct-product-of-cyclic-groups, internal-direct-product, power-in-a-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "14.2절 The Class Equation, Corollary 14.16 (p.172); 15.2절 Examples and Applications, Example 15.12 (p.184), Example 15.16 (p.185); 14.4절 Reading Questions, 3 (p.178); 9.2절 Example 9.15 (p.118); 3.5 Exercises, 연습문제 34 (p.42); 9.4 Exercises, 연습문제 11 (p.122); 13.1절 Theorem 13.4 (p.159); 13.3 Reading Questions, 4 (p.165)"
    checked: original
    note: "출처는 이 분류를 정리로 진술하지 않는다. Corollary 14.16(p.172)은 위수 p² 인 군이 아벨군이라는 것만 말하고, Example 15.12(p.184)는 위수 99 인 군의 위수 9 인 실로우 부분군 H 에 대해 'By Corollary 14.16, any group of order p² is abelian for p prime; hence, H is isomorphic either to Z₃ × Z₃ or to Z₉' 라고 적고 뒤 단계의 근거는 적지 않는다. 출처의 유한 아벨군의 기본정리(Theorem 13.4, p.159)를 위수 p² 인 아벨군에 쓰면 같은 두 꼴이 나온다. 이 항목은 그 단계를 기본정리 없이 증명한다: 순환군이 아니면 ⟨a⟩ 와 ⟨b⟩ 의 내부 직곱임을 보이고, 두 꼴이 동형이 아님을 순환성으로 가른다. 14.4절 읽기 문제 3(p.178)은 위수 49 인 군이 무엇인지 묻는다. 확인 질문 '원소가 $49$개인 군은 동형인 것끼리 묶으면 몇 가지인가?'는 그 물음과 같다. Example 15.16(p.185)의 끝은 위수 4, 9, 25, 49 인 군이 Corollary 14.16 에 의해 아벨군이라고 적는다. 예시 '$\\mathbb{Z}_3 \\times \\mathbb{Z}_3$을 대각선 두 개로 나누기'의 군 ℤ₃ × ℤ₃ 은 출처 연습문제 3.5.34(p.42, ℤ₃ × ℤ₃ 의 부분군을 모두 찾아 ℤ₉ 와 다른 군임을 보여라)와 Example 15.12 의 'Z₃ × Z₃' 과 같은 대상이고, 예시의 두 부분군은 3.5.34 가 찾게 하는 부분군에 든다. p = 2 의 두 꼴 ℤ₄ 와 ℤ₂ × ℤ₂ 가 다르다는 것은 출처 Example 9.15(p.118)이다. 반례 '원소가 $8$개인 두 아벨군'의 ℤ₈ 과 ℤ₄ × ℤ₂ 는 출처 연습문제 9.4.11(p.122, 서로 동형이 아닌 위수 8 인 군 다섯을 찾아라)이 찾게 하는 군에 들고, 13.3절 읽기 문제 4(p.165, 위수 72 인 아벨군의 위수 8 인 부분군으로 가능한 것)의 답에도 든다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(D₆ 의 내부 직곱 경로와 원소 위수 비교 확인). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$p$가 [[prime-number|소수]]이고 $G$가 [[group|군]]이며 $e$가 그 항등원이라 하자. $G$가 유한군이고 $|G| = p^2$이라 하자. 거듭제곱 $p^2$은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, $(\mathbb{Z}_{p^2}, +)$와 $(\mathbb{Z}_p, +)$는 [[number-groups|수로 이루어진 군]]의 군, $\mathbb{Z}_p \times \mathbb{Z}_p$는 [[external-direct-product|두 군의 직곱]], 내부 직곱은 [[internal-direct-product|내부 직곱]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

1. (분류) $G \cong (\mathbb{Z}_{p^2}, +)$이거나 $G \cong \mathbb{Z}_p \times \mathbb{Z}_p$이고, 이 둘 가운데 정확히 하나가 성립한다. 앞의 것은 정확히 $G$가 순환군일 때 성립한다.
2. (순환군이 아닌 경우의 분해) $G$가 순환군이 아니라 하자. $a \in G$가 $a \ne e$이고 $b \in G$가 $b \notin \langle a \rangle$이면, $\langle a \rangle$와 $\langle b \rangle$는 원소가 $p$개인 부분군이고 $G$는 $\langle a \rangle$와 $\langle b \rangle$의 내부 직곱이다. 그런 $a$와 $b$는 있다.
3. (두 꼴은 다르다) $(\mathbb{Z}_{p^2}, +)$는 순환군이고 $\mathbb{Z}_p \times \mathbb{Z}_p$는 순환군이 아니며, 둘은 동형이 아니다.
:::

:::english
Let $p$ be a prime and $G$ a group with identity $e$. Suppose $G$ is finite and $|G| = p^2$. The power $p^2$ is as in the entry on prime powers and their divisors, $(\mathbb{Z}_{p^2}, +)$ and $(\mathbb{Z}_p, +)$ are the groups from the entry on groups of numbers, $\mathbb{Z}_p \times \mathbb{Z}_p$ is the direct product of two groups, and internal direct products, isomorphism and $\cong$ are as in the corresponding entries.

1. (Classification) $G \cong (\mathbb{Z}_{p^2}, +)$ or $G \cong \mathbb{Z}_p \times \mathbb{Z}_p$, and exactly one of the two holds. The first holds if and only if $G$ is cyclic.
2. (Decomposition in the noncyclic case) Suppose $G$ is not cyclic. If $a \in G$ with $a \ne e$ and $b \in G$ with $b \notin \langle a \rangle$, then $\langle a \rangle$ and $\langle b \rangle$ are subgroups with $p$ elements and $G$ is the internal direct product of $\langle a \rangle$ and $\langle b \rangle$. Such $a$ and $b$ exist.
3. (The two types differ) $(\mathbb{Z}_{p^2}, +)$ is cyclic, $\mathbb{Z}_p \times \mathbb{Z}_p$ is not cyclic, and the two are not isomorphic.
:::

## 직관

[[group-of-order-p-squared|위수 p²인 군]]은 원소가 $p^2$개인 군이 아벨군이고, 순환군이 아니면 항등원이 아닌 원소의 위수가 모두 $p$라는 것을 보였습니다. 여기서 한 걸음 더 나아가 그런 군이 어떤 모양인지 정합니다. 위수가 $p$인 원소 $a$가 만드는 $\langle a \rangle$는 군의 $p^2$개 원소 가운데 $p$개만 차지하므로, 그 밖에 원소 $b$가 있고 $\langle b \rangle$도 원소가 $p$개입니다. 두 순환 부분군은 항등원만 공유하고 원소 수의 곱이 $p^2$이어서, 군 전체가 두 "좌표축"의 짝으로 쓰입니다.

비유로, 바둑판의 가로줄이 $p$개, 세로줄이 $p$개라고 합시다. 교차점 $p^2$개 각각은 가로 번호와 세로 번호의 짝으로 하나씩 정해지고, 한 칸 오른쪽으로 가기($a$)와 한 칸 위로 가기($b$)는 순서를 바꿔도 같은 곳에 닿습니다. 군이 아벨군이라는 것이 "순서를 바꿔도 같다", $\langle a \rangle \cap \langle b \rangle = \{e\}$가 "가로 이동만으로는 위로 갈 수 없다"에 해당합니다.

두 꼴이 정말 다르다는 것은 순환성으로 갈립니다. $\mathbb{Z}_{p^2}$에는 위수가 $p^2$인 원소 $[1]$이 있지만, $\mathbb{Z}_p \times \mathbb{Z}_p$에서는 모든 원소를 $p$번 더하면 $0$이 되어 위수가 $p$를 넘지 못합니다.

## 증명

:::idea
순환군이면 순환군의 분류로 끝난다. 아니면 $a \ne e$와 $\langle a \rangle$ 밖의 $b$를 잡아 두 순환 부분군의 교집합이 $\{e\}$임을 라그랑주 정리로 보이고, 아벨군의 내부 직곱 판정을 쓴다.
:::

:::hint
$\langle a \rangle \cap \langle b \rangle$는 원소가 $p$개인 군 $\langle b \rangle$의 부분군입니다. 그 원소의 개수가 될 수 있는 수는 무엇일까요?
:::

:::hint
(3)은 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에서 $m = n = p$로 두면 됩니다.
:::

:::proof
아래에서 "PPD"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술이다. PPD의 (1)에 의해 $p^2 = p^1 \cdot p = p \cdot p$이다. $p$는 소수이므로 $p \ge 2$이다.

**(3)** [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $(\mathbb{Z}_{p^2}, +)$는 순환군이다. $\gcd(p, p) = p$이다($p$의 공약수 가운데 가장 큰 것은 $p$ 자신이다 — [[prime-number|소수]]의 진술에 의해 $p$의 양의 약수는 $p$ 이하이다). $p \ne 1$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_p \times \mathbb{Z}_p$는 순환군이 아니다. 둘이 동형이면 [[group-isomorphism|군의 동형]]의 (3)의 (ii)에 의해 둘 다 순환군이거나 둘 다 아니어야 하므로 동형이 아니다.

**(2)** [[group-of-order-p-squared|위수 p²인 군]]의 (1)에 의해 $G$는 아벨군이고, 그 (2)에 의해 $e$가 아닌 $G$의 모든 원소의 위수는 $p$이다.

*$a$, $b$의 존재.* $|G| = p^2 \ge 4 > 1$이므로 $G$에는 $e$가 아닌 원소 $a$가 있다. $a$의 위수가 $p$이므로 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (1)에 의해 $|\langle a \rangle| = p$이고, $p < p \cdot p = p^2$이므로($p \ge 2$에 [[prime-number]]의 (Z3)) $\langle a \rangle \ne G$이다. 따라서 $b \notin \langle a \rangle$인 $b \in G$가 있다.

*내부 직곱.* $a \ne e$, $b \notin \langle a \rangle$라 하자. $e \in \langle a \rangle$이므로 $b \ne e$이고, 위와 같이 $|\langle a \rangle| = |\langle b \rangle| = p$이다. [[subgroup-examples|부분군의 예]]의 (4)에 의해 $\langle a \rangle \cap \langle b \rangle$는 $G$의 부분군이고 $\langle b \rangle$에 포함되므로 [[subgroup|부분군]]의 (6)에 의해 군 $\langle b \rangle$의 부분군이다. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 그 원소의 개수는 $p$의 양의 약수, 곧 소수의 정의에 의해 $1$이거나 $p$이다. $p$이면 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $\langle a \rangle \cap \langle b \rangle = \langle b \rangle$이므로 $b \in \langle a \rangle$가 되어 가정과 어긋난다. 따라서 원소가 $1$개이고, $e$를 품으므로 $\langle a \rangle \cap \langle b \rangle = \{e\}$이다. $|\langle a \rangle| \cdot |\langle b \rangle| = p \cdot p = |G|$이고 $G$는 유한 아벨군이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $\langle a \rangle$와 $\langle b \rangle$의 내부 직곱이다.

**(1)** $G$가 순환군이면 위수 p²인 군의 (2)에 의해 $G \cong (\mathbb{Z}_{p^2}, +)$이다. $G$가 순환군이 아니면 (2)의 $a$, $b$를 잡는다. 내부 직곱의 (2)에 의해 $G \cong \langle a \rangle \times \langle b \rangle$이다. $\operatorname{ord}(a) = \operatorname{ord}(b) = p$이므로 [[classification-of-cyclic-groups|순환군의 분류]]의 (3)에 의해 $\langle a \rangle \cong (\mathbb{Z}_p, +)$, $\langle b \rangle \cong (\mathbb{Z}_p, +)$이고, [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $\langle a \rangle \times \langle b \rangle \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다. 군의 동형의 (2)의 추이에 의해 $G \cong \mathbb{Z}_p \times \mathbb{Z}_p$이다.

정확히 하나: 둘 다 성립하면 군의 동형의 (2)의 대칭과 추이에 의해 $(\mathbb{Z}_{p^2}, +) \cong \mathbb{Z}_p \times \mathbb{Z}_p$가 되어 (3)과 어긋난다. 마지막 문장: $G$가 순환군이면 앞의 것이 성립하고, 앞의 것이 성립하면 군의 동형의 (3)의 (ii)에 의해 $G$는 순환군이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_3 \times \mathbb{Z}_3$을 대각선 두 개로 나누기]
$G = \mathbb{Z}_3 \times \mathbb{Z}_3$([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 (3)에 의해 순환군이 아니고, 직곱의 (3)에 의해 원소가 $9$개입니다. (2)는 좌표축 $\mathbb{Z}_3 \times \{[0]\}$, $\{[0]\} \times \mathbb{Z}_3$이 아닌 다른 짝으로도 $G$를 나눌 수 있다고 말합니다. $a = ([1], [1])$로 두면 직곱의 (2)와 [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해 $k \cdot a = ([k], [k])$이므로 $\langle a \rangle = \{([0], [0]), ([1], [1]), ([2], [2])\}$입니다. $b = ([1], [2])$는 이 집합에 없으므로 (2)에 의해 $G$는 $\langle a \rangle$와 $\langle b \rangle = \{([0], [0]), ([1], [2]), ([2], [1])\}$의 내부 직곱입니다. 실제로 $([1], [0]) = ([2], [2]) + ([2], [1])$이고($[4] = [1]$, $[3] = [0]$), $([0], [1]) = ([2], [2]) + ([1], [2])$입니다($[3] = [0]$, $[4] = [1]$). 좌표축 위의 원소도 이렇게 $\langle a \rangle$의 원소와 $\langle b \rangle$의 원소의 합으로 쓰입니다.
:::

:::counterexample[원소가 $8$개인 두 아벨군]
(1)과 (2)는 원소의 개수가 소수의 제곱일 때의 이야기입니다. 원소가 $8 = 2^3$개인 $(\mathbb{Z}_8, +)$와 $\mathbb{Z}_4 \times \mathbb{Z}_2$는 둘 다 아벨군이고, 앞의 것은 순환군이며 뒤의 것은 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해($\gcd(4, 2) = 2$) 순환군이 아닙니다. 그런데 $\mathbb{Z}_4 \times \mathbb{Z}_2$에서 $([1], [0])$의 위수는 [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $\operatorname{lcm}(4, 1) = 4$입니다. 곧 [[group-of-order-p-squared|위수 p²인 군]]의 (2)가 말하는 "순환군이 아니면 항등원이 아닌 원소의 위수가 모두 $p$"는 원소가 $2^3$개인 이 군에서는 성립하지 않습니다.
:::

## 확인 질문

:::check[원소가 $49$개인 군은 동형인 것끼리 묶으면 몇 가지인가?]
두 가지입니다. $49 = 7^2$이고 $7$은 소수이므로 (1)에 의해 그런 군은 $(\mathbb{Z}_{49}, +)$와 $\mathbb{Z}_7 \times \mathbb{Z}_7$ 가운데 정확히 하나와 동형이고, (3)에 의해 이 둘은 서로 동형이 아닙니다.
:::

:::check[원소가 $p^2$개인 군에서 위수가 $p^2$인 원소가 없으면, 항등원이 아닌 두 원소 $a$, $b$는 늘 내부 직곱을 만드는가?]
아닙니다. (2)는 $b \notin \langle a \rangle$를 요구합니다. 예를 들어 $b = a^2$이면($p \ge 3$일 때 $a^2 \ne e$) $\langle b \rangle \subseteq \langle a \rangle$이므로 $\langle a \rangle \cap \langle b \rangle = \langle b \rangle \ne \{e\}$이고 [[internal-direct-product|내부 직곱]]의 조건 (ii)가 깨집니다. $b \notin \langle a \rangle$일 때만 두 순환 부분군이 군을 나눕니다.
:::
