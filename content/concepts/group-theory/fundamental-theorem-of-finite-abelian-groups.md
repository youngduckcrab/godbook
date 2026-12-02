---
title: 유한 아벨군의 기본정리
title_en: Fundamental Theorem of Finite Abelian Groups
aliases: [유한 아벨군의 구조 정리, 불변 인자, 기본 인자, 불변 인자의 열, 기본 인자의 열, fundamental theorem of finite abelian groups, invariant factors, elementary divisors]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "모든 유한 아벨군은 순환군 ℤ_d₁, …, ℤ_dₜ의 직곱과 동형이고, 이때 각 dᵢ는 2 이상이며 dᵢ가 dᵢ₊₁을 나누게 할 수 있다(불변 인자 꼴). 또 모든 인자가 소수의 거듭제곱인 순환군의 직곱과도 동형이다(기본 인자 꼴). 불변 인자 꼴에서 dₜ는 원소의 위수 가운데 가장 큰 것이다."
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, mathematical-induction, strong-induction, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, greatest-common-divisor, least-common-multiple, prime-factorization-exists, finite-product, prime-power-divisors, finite-products-in-a-commutative-ring, group, subgroup, number-groups, integers-modulo-n, power-in-a-group, order-of-an-element, cyclic-subgroup, order-of-cyclic-subgroup, order-of-a-power, order-divides-group-order, group-homomorphism, group-isomorphism, classification-of-cyclic-groups, direct-product-of-cyclic-groups, external-direct-product, internal-direct-product, finite-direct-product, torsion-subsets-of-abelian-groups, primary-decomposition-of-finite-abelian-groups, splitting-off-a-cyclic-subgroup, symmetric-group]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, 첫 문단 (p.158), Theorem 13.4 (p.159), 기본정리의 증명 문단 (p.162); 9.2절 Direct Products, Theorem 9.17 (p.119), Corollary 9.23 과 그 뒤의 문단 (p.119–120); 9.1절 Example 9.5 (p.115), Corollary 9.9 (p.116); 4.5 Exercises, 연습문제 5 (p.56); 9.4 Exercises, 연습문제 28 (p.123)"
    checked: original
    note: "출처 Theorem 13.4(p.159)는 모든 유한 아벨군이 Z_{p₁^{α₁}} × ⋯ × Z_{p_n^{α_n}}(pᵢ 는 같을 수도 있는 소수) 꼴의 직곱과 동형이라고 진술한다(진술은 'here the pi's are primes' 로 적혀 있다). 이것이 이 항목의 (3)이다. 13.1절 첫 문단(p.158)과 9.2절의 문단(p.120)도 같은 꼴을 미리 적는다. (1)의 불변 인자 꼴(dᵢ 가 dᵢ₊₁ 을 나누는 열)은 출처에 없다(검색어 'invariant factor', 'invariant', 'elementary divisor', 'divides the next', 'd1 | d2', 'ni | ni', 'Zn1 × Zn2' 를 책 전체에서 찾았고 13장 본문과 연습문제 13.4 를 처음부터 읽었다). '불변 인자', '기본 인자'라는 낱말도 출처에 나오지 않는다('invariant' 는 GFDL 문구와 기하의 문맥에만 나온다). 출처의 증명(p.162)은 위수가 극대인 원소 g 로 Lemma 13.9 를 일반 유한 아벨군에 써서 G ≅ Z_{|g|} × H 를 얻고 |H| < |G| 로 귀납한다고만 적는다. 그 귀납이 내놓는 인자 Z_{|g|} 는 소수의 거듭제곱 꼴이 아닐 수 있으므로, 출처의 증명 문단 그대로는 진술의 꼴이 나오지 않는다. 이 항목은 그 귀납으로 (1)을 증명하고, (3)은 p-성분 분해(출처 Lemma 13.8 에 해당)로 소수 하나를 떼어 낸 뒤 p-성분에 (1)을 써서 얻는다. 예시 '$\\mathbb{Z}_6 \\times \\mathbb{Z}_{10}$의 불변 인자 꼴'에서 ([1], [1]) 의 위수를 최소공배수 lcm(6, 10) 으로 구하는 것은 출처 Theorem 9.17(p.119, 직곱의 원소 (g, h) 의 위수는 두 위수의 최소공배수)과 같은 셈이다. 예시 '$\\mathbb{Z}_{18}$의 기본 인자 꼴'의 ℤ₁₈ 은 출처 연습문제 4.5.5(p.56, ℤ₁₈ 의 모든 원소의 위수를 구하라)의 군과 같고, 그 예시가 얻는 ℤ₁₈ ≅ ℤ₂ × ℤ₉ 는 출처 Corollary 9.23(p.119–120, m = p₁^{e₁}⋯p_k^{e_k} 이면 Z_m ≅ Z_{p₁^{e₁}} × ⋯ × Z_{p_k^{e_k}})의 m = 18 인 경우이다. 반례 '대칭군 $S_3$'은 출처 Example 9.5(p.115, Z₆ 은 아벨군이고 S₃ 는 아벨군이 아니므로 둘은 동형이 아니다)와 같은 발상이다. 확인 질문 '원소가 $7$개인 군 $G$의 불변 인자의 열 하나를 적어라.'가 쓰는 '원소가 소수 개인 군은 ℤ_p 와 동형'은 출처 Corollary 9.9(p.116)와 연습문제 9.4.28(p.123)이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-01
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이며 $e$가 그 항등원이라 하자. 직곱은 [[finite-direct-product|여러 군의 직곱]]과 [[external-direct-product|두 군의 직곱]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], 원소의 위수는 [[order-of-an-element|원소의 위수]], $(\mathbb{Z}_d, +)$($d$는 자연수)는 [[number-groups|수로 이루어진 군]]의 것이고, 소수 $p$와 자연수 $k$에 대한 $p^k$는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $t$가 $0$ 이상인 정수이고 $d_1, \dots, d_t$가 자연수의 열(정의역이 $\{1, \dots, t\}$인 함수)이면, $i$번째 값이 군 $(\mathbb{Z}_{d_i}, +)$인 군의 열의 직곱을 덧셈 표기로
$$\prod_{i=1}^{t} \mathbb{Z}_{d_i}$$
로 쓴다. $t = 0$이면 이것은 원소가 하나인 빈 직곱이다.

$0$ 이상인 정수 $t$와 자연수의 열 $d_1, \dots, d_t$가 $G$의 **불변 인자의 열**(sequence of invariant factors)인 것은 정확히 다음 세 조건이 모두 성립할 때이다.

- (i) 모든 $i \in \{1, \dots, t\}$에서 $d_i \ge 2$이다.
- (ii) $1 \le i \le t - 1$인 모든 정수 $i$에서 $d_i \mid d_{i+1}$이다.
- (iii) $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이다.

$0$ 이상인 정수 $s$와 자연수의 열 $q_1, \dots, q_s$가 $G$의 **기본 인자의 열**(sequence of elementary divisors)인 것은 정확히 모든 $i \in \{1, \dots, s\}$에서 $q_i = p^k$인 소수 $p$와 자연수 $k$가 있고 $G \cong \prod_{i=1}^{s} \mathbb{Z}_{q_i}$일 때이다.

1. (불변 인자 꼴) $G$의 불변 인자의 열이 있다.
2. (불변 인자의 열이 알려 주는 것) $d_1, \dots, d_t$가 $G$의 불변 인자의 열이면 다음이 성립한다.
   - (i) $|G|$는 환 $\mathbb{Z}$에서의 곱 $d_1 \cdots d_t$이다([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것, $t = 0$이면 빈 곱 $1$).
   - (ii) 모든 $j \in \{1, \dots, t\}$에서 $G$에는 위수가 $d_j$인 원소가 있고, $d_j \mid |G|$이다.
   - (iii) $t \ge 1$이면 $G$의 모든 원소의 위수는 $d_t$를 나누고, $d_t$는 $G$의 원소의 위수 가운데 가장 큰 것이다.
   - (iv) $t = 0$인 것은 정확히 $G = \{e\}$일 때이다.
3. (기본 인자 꼴) $G$의 기본 인자의 열이 있다.
:::

:::english
Let $G$ be a finite abelian group with identity $e$. Direct products, isomorphism and $\cong$, orders of elements, $(\mathbb{Z}_d, +)$ ($d$ a natural number), and $p^k$ for a prime $p$ and a natural number $k$ are as in the corresponding entries. If $t$ is a nonnegative integer and $d_1, \dots, d_t$ is a sequence of natural numbers (a function with domain $\{1, \dots, t\}$), we write
$$\prod_{i=1}^{t} \mathbb{Z}_{d_i}$$
additively for the direct product of the sequence of groups whose $i$-th value is the group $(\mathbb{Z}_{d_i}, +)$. If $t = 0$, this is the empty direct product, which has one element.

A nonnegative integer $t$ together with a sequence of natural numbers $d_1, \dots, d_t$ is a **sequence of invariant factors** of $G$ if and only if the following three conditions all hold.

- (i) $d_i \ge 2$ for every $i \in \{1, \dots, t\}$.
- (ii) $d_i \mid d_{i+1}$ for every integer $i$ with $1 \le i \le t - 1$.
- (iii) $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$.

A nonnegative integer $s$ together with a sequence of natural numbers $q_1, \dots, q_s$ is a **sequence of elementary divisors** of $G$ if and only if for every $i \in \{1, \dots, s\}$ there are a prime $p$ and a natural number $k$ with $q_i = p^k$, and $G \cong \prod_{i=1}^{s} \mathbb{Z}_{q_i}$.

1. (Invariant factor form) $G$ has a sequence of invariant factors.
2. (What a sequence of invariant factors tells) If $d_1, \dots, d_t$ is a sequence of invariant factors of $G$, then the following hold.
   - (i) $|G|$ is the product $d_1 \cdots d_t$ in the ring $\mathbb{Z}$ (as in the entry on finite products in a commutative ring; the empty product $1$ if $t = 0$).
   - (ii) For every $j \in \{1, \dots, t\}$, $G$ has an element of order $d_j$, and $d_j \mid |G|$.
   - (iii) If $t \ge 1$, then the order of every element of $G$ divides $d_t$, and $d_t$ is the largest order of an element of $G$.
   - (iv) $t = 0$ if and only if $G = \{e\}$.
3. (Elementary divisor form) $G$ has a sequence of elementary divisors.
:::

## 직관

유한 아벨군은 아무리 복잡해 보여도 순환군들을 나란히 놓은 것과 같은 모양이라는 정리입니다. 그 나란히 놓는 방법을 두 가지로 정리할 수 있습니다. 불변 인자 꼴은 순환군의 크기가 앞 것이 뒤 것을 나누도록 늘어놓은 것이고, 기본 인자 꼴은 크기가 모두 소수의 거듭제곱이 되도록 쪼갠 것입니다.

비유로, 여러 톱니바퀴로 된 시계 장치를 생각해 봅시다. 불변 인자 꼴은 "가장 큰 바퀴부터 하나씩 떼어 내기"입니다. [[splitting-off-a-cyclic-subgroup|위수가 가장 큰 원소의 순환 부분군을 떼어 내기]]로 가장 큰 바퀴 $\mathbb{Z}_m$을 떼어 내면, 남은 장치의 바퀴들은 모두 주기가 $m$을 나누므로 다음에 떼어 내는 바퀴의 크기는 $m$을 나눕니다. 그래서 떼어 낸 순서와 거꾸로 늘어놓으면 $d_1 \mid d_2$, $d_2 \mid d_3$, …, $d_{t-1} \mid d_t$가 됩니다.

기본 인자 꼴은 "소수마다 따로 모으기"입니다. [[primary-decomposition-of-finite-abelian-groups|유한 아벨군의 p-성분 분해]]로 $|G|$를 나누는 소수 $p$의 몫인 $p$-성분을 떼어 내면, $p$-성분에서는 불변 인자가 모두 $p$의 거듭제곱입니다. 나머지 부분은 원소가 더 적으므로 같은 일을 되풀이합니다.

## 증명

:::idea
(2)는 직곱의 원소의 개수와 위수를 성분마다 계산하는 것이다. (1)은 원소의 개수에 대한 강한 귀납으로, 위수가 가장 큰 원소의 순환 부분군을 떼어 내고 남은 부분군에 귀납 가정을 쓴 뒤 그 불변 인자의 열 끝에 그 위수를 붙인다. (3)도 강한 귀납으로, $|G|$를 나누는 소수 $p$의 $p$-성분에 (1)을 쓰고 나머지에 귀납 가정을 쓴 뒤 두 열을 이어 붙인다.
:::

:::hint
(2)의 (ii)에서는 $j$번째 성분만 $[1]$이고 나머지 성분이 모두 $[0]$인 원소의 위수를 계산합니다.
:::

:::hint
(1)의 귀납 단계에서 떼어 낸 뒤 남은 부분군 $K$가 $\{e\}$가 아니면, $K$의 불변 인자의 열의 마지막 항은 (2)의 (ii)에 의해 $K$의 한 원소의 위수입니다. 그 원소의 위수가 떼어 낸 순환군의 크기를 나누는 까닭을 찾아 보세요.
:::

:::proof
아래에서 "직곱"은 [[finite-direct-product|여러 군의 직곱]]의 진술이고, "동형"은 [[group-isomorphism|군의 동형]]의 진술이다. $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$의 원소 $g$의 $i$번째 성분 $g(i)$는 $\mathbb{Z}_{d_i}$의 원소이다. 직곱의 (1)에 의해 이 직곱은 아벨군이다. [[number-groups|수로 이루어진 군]]의 (4)에 의해 $|\mathbb{Z}_{d}| = d$이다.

먼저 동형사상이 원소의 위수를 지킨다는 것을 보인다. 이것을 (가)라 하자. (가) $\varphi : G \to G'$이 군의 동형사상이고 $x \in G$의 위수가 유한하면 $\varphi(x)$의 위수도 유한하고 $\operatorname{ord}(\varphi(x)) = \operatorname{ord}(x)$이다. 실제로 동형의 (3)의 (v)에 의해 자연수 $n$에서 $x^n = e$인 것은 정확히 $\varphi(x)^n$이 $G'$의 항등원일 때이므로, [[order-of-an-element|원소의 위수]]의 정의에서 두 원소의 "$n$제곱이 항등원인 자연수 $n$ 전체의 집합"이 같고 그 최소 원소가 같다.

**(2)** $d_1, \dots, d_t$가 $G$의 불변 인자의 열이고 $\Pi = \prod_{i=1}^{t} \mathbb{Z}_{d_i}$라 하자. 조건 (iii)에 의해 동형사상 $\varphi : G \to \Pi$가 있고, 동형의 (1)에 의해 역함수 $\varphi^{-1} : \Pi \to G$도 동형사상이다.

*(i)* 직곱의 (5)에 의해 $|\Pi| = |\mathbb{Z}_{d_1}| \cdots |\mathbb{Z}_{d_t}| = d_1 \cdots d_t$이고, 동형의 (3)의 (iii)에 의해 $|G| = |\Pi|$이다.

*(ii)* $j \in \{1, \dots, t\}$라 하자. 그러면 $t \ge 1$이다. $\varepsilon_j \in \Pi$를 $\varepsilon_j(j) = [1]$이고 $i \ne j$에서 $\varepsilon_j(i) = [0]$인 원소로 둔다. 원소의 위수의 (7)에 의해 $\mathbb{Z}_{d_j}$에서 $\operatorname{ord}([1]) = d_j$이고, 원소의 위수의 (1)에 의해 각 $\mathbb{Z}_{d_i}$에서 $\operatorname{ord}([0]) = 1$이다. 따라서 $S = \{\operatorname{ord}(\varepsilon_j(i)) : 1 \le i \le t\}$는 $t = 1$이면 $\{d_j\}$이고 $t \ge 2$이면 $\{d_j\} \cup \{1\}$이다. [[least-common-multiple|최소공배수]]의 (4)의 (i)과 (ii)에 의해 두 경우 모두 $\operatorname{lcm} S = d_j$이고, 직곱의 (6)에 의해 $\operatorname{ord}(\varepsilon_j) = d_j$이다. (가)를 $\varphi^{-1}$에 쓰면 $x_j = \varphi^{-1}(\varepsilon_j)$는 위수가 $d_j$인 $G$의 원소이다. [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (1)에 의해 $d_j \mid |G|$이다.

*(iii)* $t \ge 1$이라 하자. 먼저 모든 $i \in \{1, \dots, t\}$에서 $d_i \mid d_t$임을 보인다. $0 \le k \le t - 1$인 정수 $k$에 대한 명제 "$d_{t-k} \mid d_t$"를 $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $d_t = d_t \cdot 1$이다. $k + 1 \le t - 1$이고 $d_{t-k} \mid d_t$이면, $i = t - k - 1$은 $1 \le i \le t - 1$이므로 조건 (ii)에 의해 $d_i \mid d_{i+1} = d_{t-k}$이고, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $d_{t-(k+1)} \mid d_t$이다.

$g \in \Pi$라 하자. 각 $i$에서 위수는 군의 위수를 나눈다의 (1)에 의해 $\operatorname{ord}(g(i)) \mid |\mathbb{Z}_{d_i}| = d_i$이고, $d_i \mid d_t$이므로 추이성에 의해 $\operatorname{ord}(g(i)) \mid d_t$이다. 최소공배수의 (2)에 의해 $\operatorname{lcm}\{\operatorname{ord}(g(i)) : 1 \le i \le t\} \mid d_t$이고, 직곱의 (6)에 의해 $\operatorname{ord}(g) \mid d_t$이다. $x \in G$이면 (가)에 의해 $\operatorname{ord}(x) = \operatorname{ord}(\varphi(x)) \mid d_t$이고, 위수는 자연수이므로 [[prime-number|소수]]의 진술("자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$")에 의해 $\operatorname{ord}(x) \le d_t$이다. (2)의 (ii)에 의해 위수가 $d_t$인 원소가 있으므로 $d_t$는 원소의 위수 가운데 가장 큰 것이다.

*(iv)* $t = 0$이면 (2)의 (i)에 의해 $|G| = 1$이고, $\{e\} \subseteq G$이며 $|\{e\}| = 1$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (2)에 의해 $G = \{e\}$이다. $t \ge 1$이면 (2)의 (ii)에 의해 위수가 $d_t \ge 2$인 원소 $x$가 있고, 원소의 위수의 (1)에 의해 $\operatorname{ord}(e) = 1$이므로 $x \ne e$이며 $G \ne \{e\}$이다.

**(1)** $n \ge 1$인 정수 $n$에 대한 명제 $R_n$을 "원소가 $n$개인 모든 유한 아벨군에는 불변 인자의 열이 있다"로 두고 [[strong-induction|강한 귀납법]]으로 증명한다.

*기초 단계.* $|G| = 1$이면 $G = \{e\}$이다. $t = 0$으로 두면 조건 (i)과 (ii)는 확인할 $i$가 없어 성립한다. 직곱의 (1)에 의해 빈 직곱 $\Pi_0 = \prod_{i=1}^{0} \mathbb{Z}_{d_i}$는 원소가 하나인 군이고, 그 원소 $\varepsilon$은 항등원이다. $\varphi(e) = \varepsilon$인 함수 $\varphi : G \to \Pi_0$는 원소가 하나인 두 집합 사이의 함수이므로 전단사이고, $\varphi(ee) = \varepsilon = \varepsilon\varepsilon = \varphi(e)\varphi(e)$이므로 준동형이다. 따라서 $G \cong \Pi_0$이고 (iii)도 성립한다.

*귀납 단계.* $k \ge 1$이고 $R_1, \dots, R_k$가 성립한다고 하자. $G$가 원소가 $k + 1$개인 유한 아벨군이라 하자. [[splitting-off-a-cyclic-subgroup|위수가 가장 큰 원소의 순환 부분군을 떼어 내기]]의 (1)에 의해 $G$의 위수가 가장 큰 원소 $a$가 있다. $m = \operatorname{ord}(a)$로 둔다. $k + 1 \ge 2$이므로 $b \ne e$인 $b \in G$가 있고, 원소의 위수의 (1)에 의해 $\operatorname{ord}(b) \ne 1$이므로 [[well-ordering-principle]]의 (Z5)와 [[prime-number]]의 (Z1)에 의해 $\operatorname{ord}(b) \ge 2$이다. 떼어 내기의 (1)에 의해 $\operatorname{ord}(b) \mid m$이므로 $m \ge \operatorname{ord}(b) \ge 2$이다.

떼어 내기의 (3)과 (4)에 의해 $G$의 부분군 $K$로서 $G \cong K \times \mathbb{Z}_m$이고, $K$는 유한 아벨군이며, $k + 1 = m \cdot |K|$이고, $K$의 모든 원소의 위수가 $m$을 나누는 것이 있다. $|K| \ge 1$이고 $m \ge 2$이므로 (Z3)에 의해 $|K| < 2|K| \le m|K| = k + 1$이고, (Z1)에 의해 $|K| \le k$이다. 귀납 가정 $R_{|K|}$에 의해 $K$의 불변 인자의 열 $d_1, \dots, d_s$가 있다.

$t = s + 1$로 두고, $i \le s$에서는 $K$의 열의 $d_i$, $i = s + 1$에서는 $d_{s+1} = m$인 길이 $t$의 열 $d_1, \dots, d_t$를 만든다. 이 열이 $G$의 불변 인자의 열, 곧 조건 (i)–(iii)을 만족함을 보인다.

- (i) $i \le s$이면 $K$의 열의 조건 (i)에 의해 $d_i \ge 2$이고, $d_{s+1} = m \ge 2$이다.
- (ii) $1 \le i \le s - 1$이면 $K$의 열의 조건 (ii)이다. $i = s$인 경우($s \ge 1$일 때)는 $d_s \mid m$을 보이면 된다. (2)의 (ii)를 유한 아벨군 $K$와 그 불변 인자의 열에 쓰면 위수가 $d_s$인 $y \in K$가 있고, $K$의 모든 원소의 위수는 $m$을 나누므로 $d_s \mid m$이다.
- (iii) $K \cong \prod_{i=1}^{s} \mathbb{Z}_{d_i}$이고 동형의 (2)에 의해 $i_{\mathbb{Z}_m}$은 동형사상이므로, [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $K \times \mathbb{Z}_m \cong \left(\prod_{i=1}^{s} \mathbb{Z}_{d_i}\right) \times \mathbb{Z}_m$이다. 새 열을 $\{1, \dots, s\}$로 제한한 것은 $K$의 열이므로, 직곱의 (3)을 길이 $s + 1$인 군의 열 $\mathbb{Z}_{d_1}, \dots, \mathbb{Z}_{d_{s+1}}$에 쓰면 $\prod_{i=1}^{s+1} \mathbb{Z}_{d_i} \cong \left(\prod_{i=1}^{s} \mathbb{Z}_{d_i}\right) \times \mathbb{Z}_m$이다. 동형의 (2)의 대칭과 추이에 의해 $G \cong K \times \mathbb{Z}_m \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이다.

따라서 $R_{k+1}$이 성립한다.

**(3)** $n \ge 1$인 정수 $n$에 대한 명제 $R'_n$을 "원소가 $n$개인 모든 유한 아벨군에는 기본 인자의 열이 있다"로 두고 강한 귀납법으로 증명한다.

*기초 단계.* $|G| = 1$이면 (1)의 열에 대하여 (2)의 (iv)에 의해 $t = 0$이고 $G \cong \prod_{i=1}^{0} \mathbb{Z}_{d_i}$이다. 길이 $0$인 군의 열은 하나뿐이므로 이 빈 직곱은 $s = 0$인 $\prod_{i=1}^{0} \mathbb{Z}_{q_i}$와 같은 군이고, 조건 "$q_i = p^k$"는 확인할 $i$가 없어 성립한다.

*귀납 단계.* $k \ge 1$이고 $R'_1, \dots, R'_k$가 성립한다고 하자. $G$가 원소가 $k + 1 \ge 2$개인 유한 아벨군이라 하자. [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $|G|$를 나누는 소수 $p$가 있다. $|G| = p^r m'$, $p \nmid m'$인 쌍 $(r, m')$과 $A$, $B$를 [[primary-decomposition-of-finite-abelian-groups|유한 아벨군의 p-성분 분해]]의 것이라 하자. 그 (1)에 의해 $G \cong A \times B$이고 $|A| = p^r$, $|B| = m'$이며, $p \mid |G|$이므로 $|B| < |G| = k + 1$이다. (Z1)에 의해 $|B| \le k$이다. [[subgroup|부분군]]의 (7)과 (8)에 의해 $A$와 $B$는 유한 아벨군이다.

*$A$의 열.* (1)에 의해 $A$의 불변 인자의 열 $d_1, \dots, d_t$가 있다. (2)의 (ii)를 $A$에 쓰면 각 $d_i$는 $|A| = p^r$을 나누는 자연수이고, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (3)에 의해 $d_i = p^{e_i}$인 정수 $e_i$($0 \le e_i \le r$)가 있다. $d_i \ge 2$이고 $p^0 = 1$이므로 $e_i \ne 0$이고, (Z5)와 (Z1)에 의해 $e_i \ge 1$, 곧 $e_i$는 자연수이다.

*$B$의 열.* $1 \le |B| \le k$이므로 귀납 가정 $R'_{|B|}$에 의해 $B$의 기본 인자의 열 $q'_1, \dots, q'_{s'}$이 있다.

*이어 붙이기.* $s = t + s'$로 두고, $1 \le i \le t$에서 $q_i = d_i$, $1 \le j \le s'$에서 $q_{t+j} = q'_j$인 열 $q_1, \dots, q_s$를 만든다. 각 $q_i$는 소수 $p$의 자연수 제곱이거나 $B$의 열의 항이므로 조건을 만족한다. 두 군의 직곱의 (6)에 의해
$$\begin{aligned} A \times B &\cong \left(\prod_{i=1}^{t} \mathbb{Z}_{d_i}\right) \\ &\qquad \times \left(\prod_{j=1}^{s'} \mathbb{Z}_{q'_j}\right) \end{aligned}$$
이고, 직곱의 (4)의 두 열을 이어 붙인 열은 정확히 $i$번째 값이 $\mathbb{Z}_{q_i}$인 군의 열이므로 오른쪽은 $\prod_{i=1}^{s} \mathbb{Z}_{q_i}$와 동형이다. 동형의 (2)의 추이에 의해 $G \cong \prod_{i=1}^{s} \mathbb{Z}_{q_i}$이다. 따라서 $R'_{k+1}$이 성립한다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_6 \times \mathbb{Z}_{10}$의 불변 인자 꼴]
$G = \mathbb{Z}_6 \times \mathbb{Z}_{10}$([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 원소가 $60$개인 아벨군입니다. 열 $6, 10$은 $6 \nmid 10$이므로 조건 (ii)를 만족하지 않아 불변 인자의 열이 아닙니다. 증명의 귀납 단계를 따라가 불변 인자의 열을 찾아 봅니다.

$a = ([1], [1])$의 위수는 직곱의 (2)에 의해 $\operatorname{lcm}(6, 10)$이고, [[least-common-multiple|최소공배수]]의 (5)에 의해 $\operatorname{lcm}(6, 10) \cdot \gcd(6, 10) = 60$, $\gcd(6, 10) = 2$이므로 $30$입니다. 모든 원소 $([x], [y])$에서 $30 \cdot ([x], [y]) = ([30x], [30y]) = ([0], [0])$이므로 위수가 $30$을 나누고, [[splitting-off-a-cyclic-subgroup|위수가 가장 큰 원소의 순환 부분군을 떼어 내기]]의 (1)에 의해 $a$는 위수가 가장 큰 원소입니다. $c = ([3], [0])$은 $2 \cdot c = ([6], [0]) = ([0], [0])$이고 $c \ne ([0], [0])$이므로 위수가 $2$이고, $K = \langle c \rangle = \{([0], [0]), c\}$입니다. $j \cdot a = ([j], [j]) = c$이면 $j$를 $6$으로 나눈 나머지가 $3$이어서 $j$는 홀수이고, $j$는 $10$의 배수여서 짝수이므로 그런 정수 $j$는 없습니다. 따라서 $\langle a \rangle \cap K = \{([0], [0])\}$이고, $30 \cdot 2 = 60 = |G|$이므로 [[internal-direct-product|내부 직곱]]의 (6)에 의해 $G$는 $\langle a \rangle$와 $K$의 내부 직곱입니다. 떼어 내기의 (4)에 의해 $G \cong K \times \mathbb{Z}_{30}$이고, $K \cong (\mathbb{Z}_2, +)$([[classification-of-cyclic-groups|순환군의 분류]]의 (3))이므로 $G \cong \mathbb{Z}_2 \times \mathbb{Z}_{30}$입니다. [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_{30}$은 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$($d_1 = 2$, $d_2 = 30$)와 동형입니다. $2 \ge 2$, $30 \ge 2$, $2 \mid 30$이므로 $2, 30$은 $G$의 불변 인자의 열입니다. (2)와도 맞습니다. $2 \cdot 30 = 60 = |G|$이고, 원소의 위수 가운데 가장 큰 것은 $30$입니다.
:::

:::example[$\mathbb{Z}_{18}$의 기본 인자 꼴]
$G = (\mathbb{Z}_{18}, +)$는 순환군이므로 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $t = 1$, $d_1 = 18$인 열이 불변 인자의 열입니다. 기본 인자의 열은 (3)의 증명처럼 [[primary-decomposition-of-finite-abelian-groups|유한 아벨군의 p-성분 분해]]로 찾습니다. $18 = 2^1 \cdot 9$이고 $2 \nmid 9$이므로 $p = 2$에서 $r = 1$, $m' = 9$입니다. [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군과 m제곱 부분군]]의 (6)에 의해 $A = T_2(\mathbb{Z}_{18})$은 원소가 $\gcd(2, 18) = 2$개이고 $2 \cdot [9] = [18] = [0]$이므로 $\{[0], [9]\}$이며, $B = T_9(\mathbb{Z}_{18})$은 원소가 $\gcd(9, 18) = 9$개이고 $9 \cdot [2] = [18] = [0]$이므로 $[2] \in B$입니다. $[2]$의 위수는 $9$이므로([[order-of-a-power|거듭제곱의 위수]]의 (4)) $\langle [2] \rangle \subseteq B$는 원소가 $9$개이고 $B = \langle [2] \rangle$입니다. 두 부분군은 순환군이므로 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $A \cong \mathbb{Z}_2$, $B \cong \mathbb{Z}_9$이고, p-성분 분해의 (1)과 [[external-direct-product|두 군의 직곱]]의 (6)에 의해 $\mathbb{Z}_{18} \cong \mathbb{Z}_2 \times \mathbb{Z}_9$입니다. $2 = 2^1$, $9 = 3^2$이므로 $2, 9$가 기본 인자의 열입니다. 이 동형은 $\gcd(2, 9) = 1$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)으로도 얻습니다.
:::

:::counterexample[대칭군 $S_3$]
이 정리는 $G$가 아벨군이라는 가정을 씁니다. [[finite-direct-product|여러 군의 직곱]]의 (1)에 의해 $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$는 늘 아벨군이고, [[group-isomorphism|군의 동형]]의 (3)의 (i)에 의해 아벨군과 동형인 군은 아벨군입니다. [[symmetric-group|대칭군]] $S_3$은 서로 다른 세 원소 $1, 2, 3$ 위의 대칭군이므로 대칭군의 (4)에 의해 아벨군이 아니고, 따라서 어떤 자연수의 열 $d_1, \dots, d_t$에 대해서도 $S_3 \not\cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$입니다.
:::

## 확인 질문

:::check[원소가 $7$개인 군 $G$의 불변 인자의 열 하나를 적어라.]
$t = 1$, $d_1 = 7$입니다. $7$은 소수이므로 [[order-divides-group-order|위수는 군의 위수를 나눈다]]의 (3)에 의해 $G$는 순환군이고, [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $G \cong (\mathbb{Z}_7, +)$입니다. 순환군은 아벨군이므로 이 정리가 쓰이고, [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\mathbb{Z}_7 \cong \prod_{i=1}^{1} \mathbb{Z}_{d_i}$입니다. $7 \ge 2$이고 (ii)는 확인할 $i$가 없습니다.
:::

:::check[유한 아벨군 $G$의 불변 인자의 열이 $3, 3, 9$이면 $|G|$와 원소의 위수의 최댓값은 무엇인가?]
(2)의 (i)에 의해 $|G| = 3 \cdot 3 \cdot 9 = 81$이고, (2)의 (iii)에 의해 원소의 위수 가운데 가장 큰 것은 마지막 항 $9$입니다. 이 열은 $3 \ge 2$, $9 \ge 2$, $3 \mid 3$, $3 \mid 9$를 만족합니다.
:::
