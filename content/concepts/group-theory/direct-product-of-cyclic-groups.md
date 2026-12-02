---
title: 순환군의 직곱
title_en: Direct Product of Cyclic Groups
aliases: [순환군의 곱, Z_m × Z_n, direct product of cyclic groups, product of cyclic groups]
kind: theorem
field: group-theory
msc: ["20K01", "20K25"]
level: undergrad
summary: 원소의 개수가 서로소인 두 유한 순환군의 직곱은 순환군이다. 자연수 m, n에 대하여 법 m의 정수와 법 n의 정수의 덧셈군의 직곱이 순환군인 것, 그 직곱이 법 mn의 정수의 덧셈군과 동형인 것, gcd(m, n) = 1인 것은 서로 동치이고, 그때 [k]를 ([k], [k])로 보내는 함수가 동형사상이다.
requires: [set, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, divisibility, congruence-modulo-n, equivalence-classes-equal-iff-related, integers-modulo-n, prime-number, well-ordering-principle, greatest-common-divisor, least-common-multiple, group, number-groups, power-in-a-group, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, classification-of-cyclic-groups, group-homomorphism, group-isomorphism, external-direct-product]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "9.2절 Direct Products, Example 9.15 (p.118), Example 9.20, Theorem 9.21 과 그 증명, Corollary 9.22 (p.119), Corollary 9.23 (p.119–120); 9.4 Exercises, 연습문제 25 (p.123)와 그 힌트 (p.325); 9.3 Reading Questions, 3 (p.121); 3.3절 Example 3.28 (p.39); 3.5 Exercises, 연습문제 34 (p.42)"
    checked: original
    note: "(3)은 출처 Theorem 9.21(p.119, ℤ_m × ℤ_n 은 ℤ_mn 과 동형일 필요충분조건이 gcd(m, n) = 1)에 '순환군이다'를 셋째 조건으로 더한 것이다. 출처의 증명은 d = gcd(m, n) > 1 이면 mn/d 가 m 과 n 의 공배수이므로 모든 (a, b) 를 mn/d 번 더하면 (0, 0) 이 되어 생성원이 없다고 하고, 역방향은 'follows directly from Theorem 9.17 since lcm(m, n) = mn if and only if gcd(m, n) = 1' 로 끝낸다. 이 항목의 증명도 같은 길이다. 다만 정수의 나눗셈 mn/d 대신 최소공배수 L 과 L·d = mn 을 쓰고((2)), 생성원이 없다는 것을 원소의 위수가 L 이하라는 것으로 보이며, 역방향에서 (1, 1) 의 위수가 mn 이면 순환군이라는 것(출처가 적지 않는다)을 원소의 개수로 보인다. (1)은 출처가 ℤ_m × ℤ_n 에 대해 하는 것을 임의의 두 유한 순환군에서 진술한 것이고, (4)의 동형사상을 출처는 적지 않는다. 출처 Corollary 9.22(p.119)는 k 개의 ℤ_{n_i} 에 대한 판정이고 이 항목은 두 개만 다룬다. 예시 '$\\mathbb{Z}_4 \\times \\mathbb{Z}_9$와 $\\mathbb{Z}_{36}$'은 출처 Example 9.20(p.119, ℤ₂ × ℤ₃ 은 (1, 1) 이 생성해 ℤ₆ 과 동형)과 같은 발상이고, 그 동형은 출처 Corollary 9.23(p.119–120, m = p₁^{e₁} ⋯ p_k^{e_k} 이면 ℤ_m ≅ ℤ_{p₁^{e₁}} × ⋯ × ℤ_{p_k^{e_k}})의 m = 36 = 2² · 3² 인 경우이다. 출처 연습문제 9.4.25(p.123, 위수 52 인 순환군이 아닌 아벨군이 있음을 증명하거나 반증하라 — 힌트 p.325 는 'True')는 (3)으로 답할 수 있는 물음이다(gcd(2, 26) = 2 인 ℤ₂ × ℤ₂₆). 반례 '$\\mathbb{Z}_6 \\times \\mathbb{Z}_9$'는 출처 Theorem 9.21 의 증명의 앞 방향(mn/d 번 더하기)과 같은 논법을 수로 보인 것이다. 확인 질문 '$\\mathbb{Z}_m \\times \\mathbb{Z}_m$이 순환군인 자연수 $m$은?'은 출처 Example 9.15(p.118, ℤ₂ × ℤ₂ 와 ℤ₄ 는 동형이 아니다), Example 3.28(p.39, ℤ₄ 와 ℤ₂ × ℤ₂ 는 부분군으로 보아 다른 군이다)과 연습문제 3.5.34(p.42, ℤ₃ × ℤ₃ 의 부분군으로 ℤ₃ × ℤ₃ 이 ℤ₉ 와 다른 군임을 보여라)의 m = 2, 3 을 모든 m 으로 넓힌 물음이다. 확인 질문 '$\\mathbb{Z}_{15}$의 어느 원소가 $([2]_3, [3]_5)$로 가는가?'의 ℤ₁₅ ≅ ℤ₃ × ℤ₅ 는 출처 9.3절 읽기 문제 3(p.121, ℤ₁₅ 와 동형인, 자명하지 않은 두 군의 외부 직곱을 찾아라)의 답이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(|G×H| 출처 주장 대조, 출처 2.4.25 의 음수 반례). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$m$과 $n$이 자연수라 하자. $(\mathbb{Z}_m, +)$, $(\mathbb{Z}_n, +)$, $(\mathbb{Z}_{mn}, +)$은 [[number-groups|수로 이루어진 군]]의 군이고, 이 항목에서는 정수 $k$의 법 $m$, $n$, $mn$의 동치류를 각각 $[k]_m$, $[k]_n$, $[k]_{mn}$으로 쓴다. $\mathbb{Z}_m \times \mathbb{Z}_n$은 [[external-direct-product|두 군의 직곱]]이고 덧셈 표기로 쓴다. 순환군과 생성원은 [[cyclic-subgroup|순환 부분군]], $\gcd$와 서로소는 [[greatest-common-divisor|최대공약수]], $\operatorname{lcm}$은 [[least-common-multiple|최소공배수]], 동형사상과 $\cong$은 [[group-isomorphism|군의 동형]]의 것이다.

1. (순환군인 직곱) $G$와 $H$가 유한군인 순환군이고 $\gcd(|G|, |H|) = 1$이면 $G \times H$는 순환군이다. 더 자세히, $a$가 $G$의 생성원이고 $b$가 $H$의 생성원이면 $(a, b)$는 $G \times H$의 생성원이다.
2. (모든 원소를 없애는 배수) $L = \operatorname{lcm}(m, n)$이라 하면 $\mathbb{Z}_m \times \mathbb{Z}_n$의 모든 원소 $x$에서 $L \cdot x = ([0]_m, [0]_n)$이다.
3. (판정) 다음 세 조건은 서로 동치이다.
   - (i) $\gcd(m, n) = 1$이다.
   - (ii) $\mathbb{Z}_m \times \mathbb{Z}_n \cong \mathbb{Z}_{mn}$이다.
   - (iii) $\mathbb{Z}_m \times \mathbb{Z}_n$은 순환군이다.
4. (동형사상) $\gcd(m, n) = 1$이면 함수 $\theta : \mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$으로서 모든 정수 $k$에서
   $$\theta([k]_{mn}) = ([k]_m, [k]_n)$$
   인 것이 정확히 하나 있고, $\theta$는 $(\mathbb{Z}_{mn}, +)$에서 $\mathbb{Z}_m \times \mathbb{Z}_n$으로의 동형사상이다.
:::

:::english
Let $m$ and $n$ be natural numbers. $(\mathbb{Z}_m, +)$, $(\mathbb{Z}_n, +)$, $(\mathbb{Z}_{mn}, +)$ are the groups from the entry on groups of numbers, and in this entry the classes of an integer $k$ modulo $m$, $n$, $mn$ are written $[k]_m$, $[k]_n$, $[k]_{mn}$. $\mathbb{Z}_m \times \mathbb{Z}_n$ is the direct product of two groups, written additively. Cyclic groups and generators, $\gcd$ and coprimality, $\operatorname{lcm}$, isomorphisms and $\cong$ are as in the corresponding entries.

1. (Cyclic direct products) If $G$ and $H$ are finite cyclic groups with $\gcd(|G|, |H|) = 1$, then $G \times H$ is cyclic. More precisely, if $a$ is a generator of $G$ and $b$ is a generator of $H$, then $(a, b)$ is a generator of $G \times H$.
2. (A multiple that kills every element) Let $L = \operatorname{lcm}(m, n)$. Then $L \cdot x = ([0]_m, [0]_n)$ for every element $x$ of $\mathbb{Z}_m \times \mathbb{Z}_n$.
3. (Criterion) The following three conditions are equivalent.
   - (i) $\gcd(m, n) = 1$.
   - (ii) $\mathbb{Z}_m \times \mathbb{Z}_n \cong \mathbb{Z}_{mn}$.
   - (iii) $\mathbb{Z}_m \times \mathbb{Z}_n$ is cyclic.
4. (The isomorphism) If $\gcd(m, n) = 1$, then there is exactly one function $\theta : \mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$ such that
   $$\theta([k]_{mn}) = ([k]_m, [k]_n)$$
   for every integer $k$, and $\theta$ is an isomorphism from $(\mathbb{Z}_{mn}, +)$ to $\mathbb{Z}_m \times \mathbb{Z}_n$.
:::

## 직관

시계 두 개가 있는데 하나는 눈금이 $m$개, 다른 하나는 눈금이 $n$개이고, 한 번 누를 때마다 두 바늘이 함께 한 칸씩 간다고 합시다. 두 바늘의 위치의 짝이 $\mathbb{Z}_m \times \mathbb{Z}_n$의 원소이고, 한 번 누르는 것이 $([1]_m, [1]_n)$을 더하는 것입니다. 이 버튼 하나로 가능한 모든 위치의 짝, $mn$가지를 다 지나갈 수 있는지가 "순환군인가"라는 물음입니다.

두 바늘이 함께 처음 자리로 돌아오는 것은 누른 횟수가 $m$과 $n$의 공배수일 때이고, 가장 이른 것은 $\operatorname{lcm}(m, n)$번째입니다. 그 사이에 지나간 위치의 짝은 $\operatorname{lcm}(m, n)$가지뿐입니다. $m$과 $n$이 서로소이면 [[least-common-multiple|최소공배수]]의 (5)에 의해 그것이 $mn$이어서 모든 짝을 지나가고, 서로소가 아니면 $mn$보다 작아서 지나가지 못하는 짝이 남습니다. 서로소가 아니면 버튼을 바꿔도 소용없다는 것이 (2)입니다. 어느 원소든 $\operatorname{lcm}(m, n)$번 더하면 $0$이 되기 때문입니다.

(4)의 $\theta$가 전단사라는 것은, 정수 $k$를 $m$으로 나눈 나머지와 $n$으로 나눈 나머지를 마음대로 정할 수 있고, 그런 $k$가 법 $mn$으로 하나뿐이라는 뜻이기도 합니다. 정수론 입문에서 본 [[chinese-remainder-theorem|중국인의 나머지 정리]]가 말하는 것과 같은 사실을 군의 동형으로 읽은 것입니다.

## 증명

:::idea
생성원의 짝 $(a, b)$의 위수는 두 위수의 최소공배수이고, 서로소이면 그것이 원소의 개수와 같아 $(a, b)$가 생성원이다. 서로소가 아니면 모든 원소의 위수가 최소공배수 이하라서 원소의 개수에 못 미친다.
:::

:::hint
(1)에서 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)는 유한군의 원소 $x$가 생성원인 것은 정확히 $\operatorname{ord}(x) = |G|$일 때라고 말합니다.
:::

:::hint
(3)에서 $d = \gcd(m, n) \ge 2$이면 최소공배수의 (5)의 $\operatorname{lcm}(m, n) \cdot d = mn$에서 $\operatorname{lcm}(m, n) < mn$입니다.
:::

:::proof
아래에서 "직곱의 ($k$)"는 [[external-direct-product|두 군의 직곱]]의 ($k$), "최소공배수의 ($k$)"는 [[least-common-multiple|최소공배수]]의 ($k$), "크기의 ($k$)"는 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 ($k$)이다.

**(1)** $r = |G|$, $s = |H|$로 두고, $a$가 $G$의 생성원, $b$가 $H$의 생성원이라 하자. 크기의 (4)에 의해 $\operatorname{ord}(a) = r$, $\operatorname{ord}(b) = s$이다. 직곱의 (2)에 의해 $(a, b)$의 위수는 유한하고 $\operatorname{ord}(a, b) = \operatorname{lcm}(r, s)$이며, $\gcd(r, s) = 1$이므로 최소공배수의 (5)에 의해 $\operatorname{lcm}(r, s) = rs$이다. 직곱의 (3)에 의해 $G \times H$는 유한군이고 $|G \times H| = rs$이다. 따라서 $\operatorname{ord}(a, b) = |G \times H|$이고, 크기의 (4)에 의해 $(a, b)$는 $G \times H$의 생성원이다. $G$와 $H$는 순환군이므로 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 생성원 $a$, $b$가 있고, 따라서 $G \times H$는 순환군이다.

**(2)** $x \in \mathbb{Z}_m \times \mathbb{Z}_n$이면 [[integers-modulo-n|법 n의 정수]]에 의해 $x = ([u]_m, [v]_n)$인 정수 $u$, $v$가 있다. 직곱의 (2)(덧셈 표기)와 [[power-in-a-group|군의 거듭제곱]]의 (7)에 의해
$$\begin{aligned} L \cdot x &= (L \cdot [u]_m, L \cdot [v]_n) \\ &= ([Lu]_m, [Lv]_n) \end{aligned}$$
이다. 최소공배수의 (2)에 의해 $m \mid L$이므로 $L = mc$인 정수 $c$가 있고 $Lu - 0 = m(cu)$이다. 따라서 [[congruence-modulo-n|법 n 합동]]의 정의에 의해 $Lu \equiv 0 \pmod m$이고, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]에 의해 $[Lu]_m = [0]_m$이다. 같은 까닭으로 $n \mid L$에서 $[Lv]_n = [0]_n$이다.

**(3)** *(i)이면 (ii).* 아래 (4)에서 보이는 동형사상 $\theta$가 있으므로 $\mathbb{Z}_{mn} \cong \mathbb{Z}_m \times \mathbb{Z}_n$이고, [[group-isomorphism|군의 동형]]의 (2)의 대칭에 의해 (ii)이다. (4)의 증명은 (3)을 쓰지 않는다.

*(ii)이면 (iii).* [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $(\mathbb{Z}_{mn}, +)$는 순환군이다. 동형사상 $\mathbb{Z}_m \times \mathbb{Z}_n \to \mathbb{Z}_{mn}$이 있으므로 군의 동형의 (3)의 (ii)에 의해 $\mathbb{Z}_m \times \mathbb{Z}_n$도 순환군이다.

*(iii)이면 (i).* 대우를 보인다. $d = \gcd(m, n) \ne 1$이라 하자. [[greatest-common-divisor|최대공약수]]의 (i)에 의해 $d \ge 1$이므로 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $d \ge 2$이다. $L = \operatorname{lcm}(m, n)$은 자연수이므로 [[prime-number]]의 (Z3)에 의해 $L \cdot 2 \le L \cdot d$이고, 최소공배수의 (5)에 의해 $L \cdot d = mn$이므로
$$L < L + L = L \cdot 2 \le mn$$
이다($0 < L$에 (Z7)). [[number-groups|수로 이루어진 군]]의 (4)와 직곱의 (3)에 의해 $\mathbb{Z}_m \times \mathbb{Z}_n$은 유한군이고 원소가 $mn$개이다. 그 원소 $x$는 [[order-of-an-element|원소의 위수]]의 (6)에 의해 위수가 유한하고, (2)와 원소의 위수의 (2)(덧셈 표기는 그 (7))에 의해 $\operatorname{ord}(x) \mid L$이므로, [[prime-number]]의 진술("자연수의 양의 약수는 그 수 이하")에 의해 $\operatorname{ord}(x) \le L < mn$이다. 따라서 크기의 (4)에 의해 어떤 원소도 생성원이 아니고, $\mathbb{Z}_m \times \mathbb{Z}_n$은 순환군이 아니다.

**(4)** $\gcd(m, n) = 1$이라 하자. [[cyclic-subgroup|순환 부분군]]의 (5)와 (6)에 의해 $(\mathbb{Z}_m, +)$와 $(\mathbb{Z}_n, +)$는 순환군이고 $[1]_m$, $[1]_n$은 각각 그 생성원이며, [[number-groups|수로 이루어진 군]]의 (4)에 의해 원소가 $m$개, $n$개이다. (1)에 의해 $\mathbb{Z}_m \times \mathbb{Z}_n$은 순환군이고 $c = ([1]_m, [1]_n)$이 그 생성원이며, 직곱의 (3)에 의해 원소가 $mn$개이다. [[classification-of-cyclic-groups|순환군의 분류]]의 (2)를 이 군과 생성원 $c$에 쓰면, 함수 $\theta : \mathbb{Z}_{mn} \to \mathbb{Z}_m \times \mathbb{Z}_n$으로서 모든 정수 $k$에서 $\theta([k]_{mn}) = k \cdot c$인 것이 정확히 하나 있고 $\theta$는 동형사상이다. 직곱의 (2)와 군의 거듭제곱의 (7)에 의해
$$\begin{aligned} k \cdot c &= (k \cdot [1]_m, k \cdot [1]_n) \\ &= ([k]_m, [k]_n) \end{aligned}$$
이므로, 이 $\theta$는 모든 $k$에서 $\theta([k]_{mn}) = ([k]_m, [k]_n)$을 만족한다. 거꾸로 이 등식을 만족하는 함수는 모든 $[k]_{mn}$에서 값이 $k \cdot c$이므로, 그런 함수가 하나뿐이라는 것도 위의 "정확히 하나"에서 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_4 \times \mathbb{Z}_9$와 $\mathbb{Z}_{36}$]
$4$의 양의 약수 $1, 2, 4$와 $9$의 양의 약수 $1, 3, 9$에서 $\gcd(4, 9) = 1$이므로 (4)의 $\theta : \mathbb{Z}_{36} \to \mathbb{Z}_4 \times \mathbb{Z}_9$, $\theta([k]_{36}) = ([k]_4, [k]_9)$는 동형사상입니다.

역함수를 구해 봅시다. $9 - 1 = 4 \cdot 2$이므로 $\theta([9]_{36}) = ([1]_4, [0]_9)$이고, $28 = 4 \cdot 7$, $28 - 1 = 9 \cdot 3$이므로 $\theta([28]_{36}) = ([0]_4, [1]_9)$입니다. $\theta$는 준동형이므로([[group-homomorphism|군 준동형]]의 (6)) 정수 $u$, $v$에서 $\theta([9u + 28v]_{36}) = u \cdot ([1]_4, [0]_9) + v \cdot ([0]_4, [1]_9) = ([u]_4, [v]_9)$입니다. 예를 들어 $([3]_4, [5]_9)$로 가는 원소는 $[27 + 140]_{36} = [167]_{36} = [23]_{36}$입니다($167 - 23 = 36 \cdot 4$). 실제로 $23 - 3 = 4 \cdot 5$이고 $23 - 5 = 9 \cdot 2$입니다.
:::

:::counterexample[$\mathbb{Z}_6 \times \mathbb{Z}_9$]
$6$의 양의 약수 $1, 2, 3, 6$과 $9$의 양의 약수 $1, 3, 9$에서 $\gcd(6, 9) = 3$이고, [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(6, 9) \cdot 3 = 54$이므로 $\operatorname{lcm}(6, 9) = 18$입니다. (2)에 의해 $\mathbb{Z}_6 \times \mathbb{Z}_9$의 모든 원소는 $18$번 더하면 $([0]_6, [0]_9)$가 되므로 위수가 $18$ 이하이고, 원소가 $54$개인 이 군은 순환군이 아닙니다. 가장 큰 위수 $18$은 실제로 나옵니다. [[external-direct-product|두 군의 직곱]]의 (2)에 의해 $([1]_6, [1]_9)$의 위수가 $\operatorname{lcm}(6, 9) = 18$이기 때문입니다([[order-of-an-element|원소의 위수]]의 (7)에 의해 $[1]_6$, $[1]_9$의 위수는 $6$, $9$). (3)에 의해 $\mathbb{Z}_6 \times \mathbb{Z}_9$는 $\mathbb{Z}_{54}$와 동형이 아닙니다.
:::

## 확인 질문

:::check[$\mathbb{Z}_{15}$의 어느 원소가 $([2]_3, [3]_5)$로 가는가?]
$\gcd(3, 5) = 1$이므로 (4)의 $\theta : \mathbb{Z}_{15} \to \mathbb{Z}_3 \times \mathbb{Z}_5$가 동형사상이고, $\theta([k]_{15}) = ([2]_3, [3]_5)$인 것은 정확히 $k \equiv 2 \pmod 3$이고 $k \equiv 3 \pmod 5$일 때입니다. $0$부터 $14$까지 보면 $k = 8$이 맞습니다($8 - 2 = 3 \cdot 2$, $8 - 3 = 5 \cdot 1$). $\theta$는 단사이므로 그 원소는 $[8]_{15}$ 하나뿐입니다.
:::

:::check[$\mathbb{Z}_m \times \mathbb{Z}_m$이 순환군인 자연수 $m$은?]
$m = 1$뿐입니다. (3)에 의해 순환군인 것은 정확히 $\gcd(m, m) = 1$일 때이고, $m$의 공약수 가운데 가장 큰 것은 $m$ 자신이므로([[prime-number|소수]]의 진술에 의해 $m$의 양의 약수는 $m$ 이하) $\gcd(m, m) = m$입니다. $m = 1$이면 $\mathbb{Z}_1 \times \mathbb{Z}_1$은 원소가 하나인 군이고 순환군입니다.
:::
