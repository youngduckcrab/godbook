---
title: 유한 아벨군의 셈 불변량
title_en: Counting Invariants of a Finite Abelian Group
aliases: [셈 불변량, counting invariants of a finite abelian group]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "유한 아벨군 G, 소수 p, 자연수 k에 대하여 p^(k−1)제곱 전체의 원소 수는 p^k제곱 전체의 원소 수에 p의 거듭제곱 p^ν를 곱한 것이고, 이 ν를 셈 불변량 ν_(p,k)(G)라 한다. 셈 불변량은 동형인 군에서 같고 직곱에서 더해지며, 순환군 ℤ_d에서는 p^k가 d를 나눌 때 1, 아닐 때 0이다. 따라서 순환군들의 직곱에서는 p^k로 나누어떨어지는 인자의 개수이다."
requires: [set, subset, finite-set, number-of-elements-is-unique, adding-or-removing-an-element, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, integer-cancellation, greatest-common-divisor, prime-power-divisors, group, subgroup, number-groups, integers-modulo-n, power-in-a-group, laws-of-exponents, order-of-an-element, order-of-a-power, cyclic-subgroup, group-isomorphism, p-group, cauchy-theorem, external-direct-product, finite-direct-product, torsion-subsets-of-abelian-groups, fundamental-theorem-of-finite-abelian-groups]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Theorem 13.4 와 Example 13.5 (p.159–160); 13.4 Exercises, 연습문제 1–3 (p.165); 3.3절 Example 3.28 (p.39); 9.2절 Example 9.15 (p.118)"
    checked: original
    note: "출처는 유한 아벨군의 기본정리(Theorem 13.4, p.159)의 존재만 진술하고 직곱의 꼴이 하나로 정해진다는 것을 진술하지 않으며, 셈 불변량에 해당하는 수도 두지 않는다(검색어 'unique', 'up to isomorphism', 'invariant', 'number of elements of order' 를 책 전체에서 찾고 13장 본문과 연습문제 13.4 를 처음부터 읽었다). 그런데 Example 13.5(p.159–160)는 위수 540 인 아벨군을 여섯 가지 직곱으로 '분류'하고, 연습문제 13.4.1–3(p.165)은 위수 40 이하, 200, 720 인 아벨군을 '동형인 것을 빼고' 모두 찾게 한다. 이 물음들의 답이 겹치지 않는다는 것은 서로 다른 직곱이 동형이 아니라는 것에 기대고, 출처는 그것을 진술하지 않는다. 이 항목과 이 단원의 두 유일성 정리는 그것을 증명하려고 이 사이트가 둔 것이고, '셈 불변량'이라는 이름과 기호 ν_{p,k}(G) 도 이 사이트가 붙였다. 증명은 이 사이트가 썼다. 예시 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_8$과 $\\mathbb{Z}_4 \\times \\mathbb{Z}_4$'의 두 군은 연습문제 13.4.1 이 찾게 하는 위수 16 인 아벨군에 든다. 반례 '원소가 $4$개인 두 아벨군의 $\\nu_{2,1}$'의 ℤ₄ 와 ℤ₂ × ℤ₂ 는 출처 Example 3.28(p.39, 진부분군의 개수로 둘이 다른 군임을 보인다)과 Example 9.15(p.118, ℤ₂ × ℤ₂ 의 항등원이 아닌 원소는 모두 위수가 2 이고 ℤ₄ 는 순환군이라 둘이 동형이 아니다)와 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-02
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이며 $e$가 그 항등원이라 하자. $p$는 [[prime-number|소수]], $k$는 자연수이다. $T_m(H)$, $P_m(H)$($H$는 아벨군, $m$은 자연수)는 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 것이고, $0$ 이상인 정수 지수의 거듭제곱 $p^j$와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이며, $p$-군은 [[p-group|p-군]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], 직곱은 [[external-direct-product|두 군의 직곱]]과 [[finite-direct-product|여러 군의 직곱]], $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$는 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 것이다.

1. (셈 불변량) $H = P_{p^{k-1}}(G)$는 $G$의 부분군이고, $T_p(H)$는 $p$-군이다. 따라서 $|T_p(H)| = p^{\nu}$인 $0$ 이상인 정수 $\nu$가 정확히 하나 있다. 이 $\nu$를 $G$의 **$(p, k)$ 셈 불변량**(counting invariant)이라 하고 $\nu_{p,k}(G)$로 쓴다. 이때
   $$\begin{aligned} &|P_{p^{k-1}}(G)| \\ &\quad = p^{\nu_{p,k}(G)} \cdot |P_{p^k}(G)| \end{aligned}$$
   이다. 거꾸로 $0$ 이상인 정수 $c$가 $|P_{p^{k-1}}(G)| = p^{c} \cdot |P_{p^k}(G)|$를 만족하면 $c = \nu_{p,k}(G)$이다.
2. (동형 불변) $G'$이 유한 아벨군이고 $G \cong G'$이면 모든 소수 $p$와 모든 자연수 $k$에서 $\nu_{p,k}(G) = \nu_{p,k}(G')$이다.
3. (두 군의 직곱) $H'$이 유한 아벨군이면 $\nu_{p,k}(G \times H') = \nu_{p,k}(G) + \nu_{p,k}(H')$이다.
4. (순환군) $d$가 자연수이면 $\nu_{p,k}(\mathbb{Z}_d)$는 $p^k \mid d$일 때 $1$이고, $p^k \nmid d$일 때 $0$이다.
5. (순환군의 직곱) $t$가 $0$ 이상인 정수이고 $d_1, \dots, d_t$가 자연수의 열이면
   $$\begin{aligned} &\nu_{p,k}\left(\prod_{i=1}^{t} \mathbb{Z}_{d_i}\right) \\ &\quad = |\{i \in \{1, \dots, t\} : \\ &\qquad p^k \mid d_i\}| \end{aligned}$$
   이다.
6. (원소의 개수와의 관계) $|G| = p^{\nu_{p,1}(G)} \cdot |P_p(G)|$이다. 따라서 $p^{\nu_{p,1}(G)} \mid |G|$이다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$, let $p$ be a prime, and let $k$ be a natural number. $T_m(H)$ and $P_m(H)$ ($H$ an abelian group, $m$ a natural number) are as in the entry on the $m$-torsion subgroup and the subgroup of $m$-th powers; powers $p^j$ with nonnegative integer exponents and divisibility are as in the entry on prime powers and their divisors; $p$-groups, isomorphism and $\cong$, direct products, and $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$ are as in the corresponding entries.

1. (Counting invariant) $H = P_{p^{k-1}}(G)$ is a subgroup of $G$, and $T_p(H)$ is a $p$-group. Hence there is exactly one nonnegative integer $\nu$ with $|T_p(H)| = p^{\nu}$. This $\nu$ is called the **$(p, k)$ counting invariant** of $G$ and is written $\nu_{p,k}(G)$. Then
   $$\begin{aligned} &|P_{p^{k-1}}(G)| \\ &\quad = p^{\nu_{p,k}(G)} \cdot |P_{p^k}(G)|. \end{aligned}$$
   Conversely, if a nonnegative integer $c$ satisfies $|P_{p^{k-1}}(G)| = p^{c} \cdot |P_{p^k}(G)|$, then $c = \nu_{p,k}(G)$.
2. (Isomorphism invariance) If $G'$ is a finite abelian group with $G \cong G'$, then $\nu_{p,k}(G) = \nu_{p,k}(G')$ for every prime $p$ and every natural number $k$.
3. (Direct product of two groups) If $H'$ is a finite abelian group, then $\nu_{p,k}(G \times H') = \nu_{p,k}(G) + \nu_{p,k}(H')$.
4. (Cyclic groups) If $d$ is a natural number, then $\nu_{p,k}(\mathbb{Z}_d)$ is $1$ if $p^k \mid d$ and $0$ if $p^k \nmid d$.
5. (Direct products of cyclic groups) If $t$ is a nonnegative integer and $d_1, \dots, d_t$ is a sequence of natural numbers, then
   $$\begin{aligned} &\nu_{p,k}\left(\prod_{i=1}^{t} \mathbb{Z}_{d_i}\right) \\ &\quad = |\{i \in \{1, \dots, t\} : \\ &\qquad p^k \mid d_i\}|. \end{aligned}$$
6. (Relation to the order) $|G| = p^{\nu_{p,1}(G)} \cdot |P_p(G)|$. Hence $p^{\nu_{p,1}(G)} \mid |G|$.
:::

## 직관

유한 아벨군이 순환군들의 직곱과 동형이라는 것은 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]가 보였습니다. 그 인자들이 군만으로 정해진다는 것을 보이려면, 직곱으로 쓰는 방법과 상관없이 군 자체에서 셀 수 있는 수가 필요합니다. 이 항목의 $\nu_{p,k}(G)$가 그런 수입니다. 원소들을 $p^{k-1}$제곱한 것 전체와 $p^k$제곱한 것 전체를 비교해, 한 번 더 $p$제곱할 때 원소의 개수가 $p$의 몇 제곱만큼 줄어드는지를 셉니다.

비유로, 여러 개의 시계를 한 묶음으로 생각해 봅시다. 바늘을 모두 $p$칸씩 돌리기를 거듭하면, 크기가 $p^k$로 나누어떨어지는 시계는 $k$번째 단계에서도 여전히 줄어들 여지가 있고, 그렇지 않은 시계는 이미 줄어들 만큼 줄어들었습니다. $\nu_{p,k}$는 $k$번째 단계에서 아직 줄어드는 시계의 개수입니다((5)).

이 수는 원소의 개수로만 정의되므로 동형사상이 바꾸지 못합니다((2)). 그래서 두 군을 순환군의 직곱으로 썼을 때 셈 불변량이 다르면 두 군은 동형이 아닙니다.

## 증명

:::idea
$H = P_{p^{k-1}}(G)$에서 $p$제곱 사상의 핵이 $T_p(H)$이고 상이 $P_{p^k}(G)$이므로 m-꼬임 부분군의 (3)이 (1)을 준다. (2)와 (3)은 $m$제곱 부분군의 원소의 개수가 동형과 직곱에서 어떻게 되는지에서 나오고, (4)는 순환군에서 그 개수가 최대공약수로 정해진다는 것을 쓴다. (5)는 인자의 개수에 대한 귀납이다.
:::

:::hint
(1)에서 $P_p(H) = P_{p^k}(G)$임을 보이세요. $(x^{p^{k-1}})^p = x^{p^k}$입니다.
:::

:::hint
(4)에서 $d = p^a d'$($p \nmid d'$)로 쓰고 $\gcd(p^j, d)$를 $j \le a$와 $j \ge a$로 나누어 구합니다.
:::

:::proof
아래에서 "꼬임"은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]], "PPD"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술이다. PPD의 (1)에 의해 $p^{k-1}$과 $p^k$는 자연수이고 $p^k = p^{k-1} \cdot p$이다. 꼬임의 (1)에 의해 $P_m(G)$, $T_m(G)$는 $G$의 부분군이므로 [[subgroup|부분군]]의 (7)과 (8)에 의해 유한 아벨군이고 원소가 하나 이상이다.

**(1)** $H = P_{p^{k-1}}(G)$는 유한 아벨군이다. $x \in T_p(H)$이면 $x^p = e$이므로 [[order-of-an-element|원소의 위수]]의 (2)에 의해 $\operatorname{ord}(x) \mid p$이고, 소수의 정의에 의해 $\operatorname{ord}(x)$는 $1 = p^0$이거나 $p = p^1$이다(위수는 $T_p(H)$에서 따져도 같다 — 원소의 위수의 (9)). [[cauchy-theorem|코시 정리]]의 (2)의 (ii)에서 (i)로 가는 방향을 유한군 $T_p(H)$에 쓰면 $T_p(H)$는 $p$-군이고, [[p-group|p-군]]의 (2)에 의해 $|T_p(H)| = p^{\nu}$인 $\nu$는 하나뿐이다.

$P_p(H) = P_{p^k}(G)$이다. $y \in P_p(H)$이면 $y = z^p$인 $z \in H$가 있고 $z = x^{p^{k-1}}$인 $x \in G$가 있으므로 [[laws-of-exponents|지수법칙]]의 (2)에 의해 $y = x^{p^{k-1} p} = x^{p^k}$이다. 거꾸로 $x \in G$이면 $x^{p^k} = (x^{p^{k-1}})^p$이고 $x^{p^{k-1}} \in H$이다. 꼬임의 (3)을 군 $H$와 $m = p$에 쓰면
$$\begin{aligned} |H| &= |T_p(H)| \cdot |P_p(H)| \\ &= p^{\nu} \cdot |P_{p^k}(G)| \end{aligned}$$
이다. 거꾸로 $p^c \cdot |P_{p^k}(G)| = p^{\nu} \cdot |P_{p^k}(G)|$이면 $|P_{p^k}(G)| \ne 0$이므로 [[integer-cancellation|소거 법칙]]의 (2)에 의해 $p^c = p^{\nu}$이고, PPD의 (2)에 의해 $c = \nu$이다.

**(2)** 꼬임의 (4)에 의해 $|P_{p^{k-1}}(G')| = |P_{p^{k-1}}(G)|$이고 $|P_{p^k}(G')| = |P_{p^k}(G)|$이다. (1)을 $G$에 쓴 등식에 이것을 넣으면 $|P_{p^{k-1}}(G')| = p^{\nu_{p,k}(G)} \cdot |P_{p^k}(G')|$이고, (1)의 마지막 문장을 $G'$에 쓰면 $\nu_{p,k}(G') = \nu_{p,k}(G)$이다.

**(3)** [[external-direct-product|두 군의 직곱]]의 (7)에 의해 $G \times H'$은 유한 아벨군이다. 자연수 $m$에 대하여 꼬임의 (5)에 의해 $P_m(G \times H') = P_m(G) \times P_m(H')$이고, 직곱의 (8)과 (3)에 의해 그 원소의 개수는 $|P_m(G)| \cdot |P_m(H')|$이다. $a = \nu_{p,k}(G)$, $b = \nu_{p,k}(H')$로 두면 (1)과 PPD의 (1)의 (ii)에 의해
$$\begin{aligned} &|P_{p^{k-1}}(G \times H')| \\ &\quad = p^a |P_{p^k}(G)| \cdot p^b |P_{p^k}(H')| \\ &\quad = p^{a+b} \cdot |P_{p^k}(G \times H')| \end{aligned}$$
이고, (1)의 마지막 문장에 의해 $\nu_{p,k}(G \times H') = a + b$이다.

**(4)** PPD의 (5)에 의해 $d = p^a \cdot d'$이고 $p \nmid d'$인 $0$ 이상인 정수 $a$와 자연수 $d'$이 있고, $p^k \mid d$인 것은 정확히 $k \le a$일 때이다. $0$ 이상인 정수 $j$에 대하여 $g_j = \gcd(p^j, d)$를 구한다.

- $j \le a$이면 PPD의 (2)에 의해 $p^j \mid p^a$이므로 $p^j \mid d$이고, [[order-of-a-power|거듭제곱의 위수]]의 (1)에 의해 $g_j = p^j$이다.
- $j \ge a$이면 $g_j = p^a$이다. $p^a$는 $p^j$와 $d$를 나누는 공약수이다(PPD의 (2)). $c$가 양의 공약수이면 PPD의 (3)에 의해 $c = p^i$($0 \le i \le j$)이고, $p^i \mid d$이므로 PPD의 (5)에 의해 $i \le a$, 따라서 PPD의 (2)에 의해 $c \le p^a$이다. 양이 아닌 공약수는 $p^a$보다 작으므로 [[greatest-common-divisor|최대공약수]]의 정의에 의해 $g_j = p^a$이다.

[[cyclic-subgroup|순환 부분군]]의 (6)에 의해 $(\mathbb{Z}_d, +)$는 순환군이고 원소가 $d$개이므로([[number-groups|수로 이루어진 군]]의 (4)), 꼬임의 (6)에 의해 $d = g_j \cdot |P_{p^j}(\mathbb{Z}_d)|$이다.

*$k \le a$인 경우.* $k - 1 \le a$이고 $k \le a$이므로 $p^{k-1} \cdot |P_{p^{k-1}}(\mathbb{Z}_d)| = d = p^k \cdot |P_{p^k}(\mathbb{Z}_d)| = p^{k-1} \cdot (p \cdot |P_{p^k}(\mathbb{Z}_d)|)$이고, 소거 법칙에 의해 $|P_{p^{k-1}}(\mathbb{Z}_d)| = p^1 \cdot |P_{p^k}(\mathbb{Z}_d)|$이다. (1)의 마지막 문장에 의해 $\nu_{p,k}(\mathbb{Z}_d) = 1$이다.

*$k > a$인 경우.* [[prime-number]]의 (Z1)에 의해 $k - 1 \ge a$이므로 $g_{k-1} = g_k = p^a$이고, 소거 법칙에 의해 $|P_{p^{k-1}}(\mathbb{Z}_d)| = |P_{p^k}(\mathbb{Z}_d)| = p^0 \cdot |P_{p^k}(\mathbb{Z}_d)|$이다. (1)의 마지막 문장에 의해 $\nu_{p,k}(\mathbb{Z}_d) = 0$이다.

**(5)** $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $E_t = \{i \in \{1, \dots, t\} : p^k \mid d_i\}$로 둔다.

*$t = 0$.* 직곱의 (1)에 의해 $\Pi = \prod_{i=1}^{0} \mathbb{Z}_{d_i}$는 원소가 하나인 군이므로 그 부분군 $P_{p^{k-1}}(\Pi)$, $P_{p^k}(\Pi)$도 원소가 하나이고, $1 = p^0 \cdot 1$이므로 (1)에 의해 $\nu_{p,k}(\Pi) = 0$이다. $E_0 = \emptyset$이므로 $|E_0| = 0$이다.

*$t$에서 $t + 1$로.* 길이 $t$인 모든 자연수의 열에 대하여 주장이 성립한다고 하고, $d_1, \dots, d_{t+1}$을 길이 $t + 1$인 열이라 하자. 처음 $t$개의 열 $d_1, \dots, d_t$에 귀납 가정을 쓴다. [[finite-direct-product|여러 군의 직곱]]의 (3)에 의해 $\prod_{i=1}^{t+1} \mathbb{Z}_{d_i} \cong \left(\prod_{i=1}^{t} \mathbb{Z}_{d_i}\right) \times \mathbb{Z}_{d_{t+1}}$이므로 (2), (3), (4)와 귀납 가정에 의해
$$\begin{aligned} &\nu_{p,k}\left(\prod_{i=1}^{t+1} \mathbb{Z}_{d_i}\right) \\ &\quad = |E_t| + \nu_{p,k}(\mathbb{Z}_{d_{t+1}}) \end{aligned}$$
이다. $E_{t+1}$은 $p^k \mid d_{t+1}$이면 $E_t \cup \{t + 1\}$이고 아니면 $E_t$이며, $t + 1 \notin E_t$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해 앞의 경우 $|E_{t+1}| = |E_t| + 1$, 뒤의 경우 $|E_{t+1}| = |E_t|$이고, 이것은 (4)에 의해 위의 오른쪽과 같다.

**(6)** 꼬임의 (2)에 의해 $P_1(G) = G$이고, PPD의 정의에 의해 $p^0 = 1$이므로 $P_{p^0}(G) = G$이다. (1)을 $k = 1$에 쓰면 $|G| = p^{\nu_{p,1}(G)} \cdot |P_p(G)|$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}_8$과 $\mathbb{Z}_4 \times \mathbb{Z}_4$]
두 군([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 모두 원소가 $16$개인 아벨군입니다. [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 두 군은 각각 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$($d_1 = 2$, $d_2 = 8$)와 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$($d_1 = d_2 = 4$)와 동형이므로, (2)와 (5)로 셈 불변량을 셉니다. $p = 2$에서:

- $\mathbb{Z}_2 \times \mathbb{Z}_8$: $2 \mid 2$, $2 \mid 8$이므로 $\nu_{2,1} = 2$이고, $4 \nmid 2$, $4 \mid 8$이므로 $\nu_{2,2} = 1$이며, $\nu_{2,3} = 1$($8 \mid 8$), $\nu_{2,4} = 0$입니다.
- $\mathbb{Z}_4 \times \mathbb{Z}_4$: $\nu_{2,1} = 2$, $\nu_{2,2} = 2$, $\nu_{2,3} = 0$입니다.

$\nu_{2,2}$가 다르므로 (2)에 의해 두 군은 동형이 아닙니다. (1)로 직접 확인하면 [[torsion-subsets-of-abelian-groups|m-꼬임 부분군과 m제곱 부분군]]의 (5), (6)에 의해 $\mathbb{Z}_4 \times \mathbb{Z}_4$에서 $P_2$는 $\{[0], [2]\} \times \{[0], [2]\}$로 원소가 $4$개이고 $P_4 = \{([0], [0])\}$이므로 $4 = 2^2 \cdot 1$입니다.
:::

:::counterexample[원소가 $4$개인 두 아벨군의 $\nu_{2,1}$]
원소의 개수가 같아도 셈 불변량이 다를 수 있습니다. 원소가 $4$개인 $(\mathbb{Z}_4, +)$는 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $t = 1$, $d_1 = 4$인 $\prod_{i=1}^{1} \mathbb{Z}_{d_i}$와, $\mathbb{Z}_2 \times \mathbb{Z}_2$는 $d_1 = d_2 = 2$인 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$와 동형이므로, (2)와 (5)에 의해 $\nu_{2,1}$은 각각 $1$과 $2$입니다. (6)은 $2^{\nu_{2,1}}$이 $|G| = 4$를 나눈다는 것만 말합니다.
:::

## 확인 질문

:::check[$G = \mathbb{Z}_6 \times \mathbb{Z}_9$에서 $\nu_{3,1}(G)$, $\nu_{3,2}(G)$, $\nu_{2,1}(G)$를 구하라.]
[[finite-direct-product|여러 군의 직곱]]의 (2)와 이 항목의 (2), (5)에 의해 인자 $6$, $9$ 가운데 $3$으로 나누어떨어지는 것은 둘이므로 $\nu_{3,1}(G) = 2$, $9$로 나누어떨어지는 것은 $9$ 하나이므로 $\nu_{3,2}(G) = 1$, $2$로 나누어떨어지는 것은 $6$ 하나이므로 $\nu_{2,1}(G) = 1$입니다. (6)과도 맞습니다. $|G| = 54$는 $3^2$과 $2^1$으로 나누어떨어집니다.
:::

:::check[$G$가 원소가 하나인 군이면 셈 불변량은 무엇인가?]
모든 $p$, $k$에서 $0$입니다. $P_{p^{k-1}}(G)$와 $P_{p^k}(G)$는 둘 다 원소가 하나이므로 $1 = p^0 \cdot 1$이고, (1)의 마지막 문장에 의해 $\nu_{p,k}(G) = 0$입니다.
:::
