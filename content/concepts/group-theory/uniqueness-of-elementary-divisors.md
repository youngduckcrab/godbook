---
title: 기본 인자의 유일성
title_en: Uniqueness of Elementary Divisors
aliases: [기본 인자는 하나로 정해진다, uniqueness of elementary divisors]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "유한 아벨군의 기본 인자의 열에서 소수의 거듭제곱 p^k가 나오는 횟수는 셈 불변량 ν_(p,k) − ν_(p,k+1)과 같다. 따라서 동형인 두 유한 아벨군의 기본 인자의 열에서는 모든 소수의 거듭제곱이 같은 횟수만큼 나온다."
requires: [set, subset, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, euclids-lemma, finite-product, prime-power-divisors, finite-products-in-a-commutative-ring, group, group-isomorphism, number-groups, finite-direct-product, fundamental-theorem-of-finite-abelian-groups, counting-invariants-of-finite-abelian-groups, direct-product-of-cyclic-groups, external-direct-product]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Theorem 13.4, Example 13.5 (p.159–160); 9.2절 Direct Products, Example 9.20 (p.119); 13.3 Reading Questions, 1–2 (p.165); 13.4 Exercises, 연습문제 1–3 (p.165); 14.5 Exercises, 연습문제 21 (p.180); 15.2절 Example 15.12 (p.184); 15.4 Exercises, 연습문제 16 (p.187)"
    checked: original
    note: "출처에는 이 유일성이 없다(검색어 'unique', 'uniquely', 'up to isomorphism', 'elementary divisor', 'invariant' 를 책 전체에서 찾고 13장 본문과 연습문제 13.4 를 처음부터 읽고 연습문제 14.5, 15.4 에서 'abelian', 'isomorph' 가 든 문항을 읽었다. 'up to isomorphism' 17건은 군의 분류를 묻거나 예고하는 문장이거나, 순환군·불 대수·분해체에 관한 문장이다). Example 13.5(p.159–160)의 위수 540 의 '여섯 가지', 읽기 문제 13.3.1–2(p.165, 위수 200, 729 인 아벨군의 개수), 연습문제 13.4.1–3(p.165), 연습문제 14.5.21(p.180, 위수 pⁿ 인 아벨군의 개수가 S_n 의 켤레류의 개수와 같다), Example 15.12(p.184, 위수 99 인 군은 Z₃ × Z₃ × Z₁₁ 이거나 Z₉ × Z₁₁), 연습문제 15.4.16(p.187, 위수 175 인 군을 동형인 것끼리 분류하라)의 답이 겹치지 않는다는 것은 기본 인자의 꼴이 다른 직곱이 동형이 아니라는 것에 기대고, 출처는 그것을 진술하지 않는다. 이 항목은 그것을 셈 불변량으로 증명한다. 진술은 소수의 거듭제곱마다 나오는 횟수의 일치까지이고, 열의 길이가 같다는 것과 재배열은 진술하지 않는다. 증명은 이 사이트가 썼다. 반례 '$\\mathbb{Z}_6$의 두 열'이 쓰는 ℤ₂ × ℤ₃ ≅ ℤ₆ 은 출처 Example 9.20(p.119)과 같다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-02
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이라 하자. 기본 인자의 열과 $\prod_{i=1}^{s} \mathbb{Z}_{q_i}$는 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 것이고, 셈 불변량 $\nu_{p,k}(G)$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이며, 거듭제곱 $p^k$와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 유한집합의 원소의 개수는 [[number-of-elements-is-unique|원소의 개수]]의 것이다.

1. (횟수와 셈 불변량) $q_1, \dots, q_s$가 $G$의 기본 인자의 열이고 $p$가 소수, $k$가 자연수이면
   $$\begin{aligned} &|\{i \in \{1, \dots, s\} : q_i = p^k\}| \\ &\quad = \nu_{p,k}(G) - \nu_{p,k+1}(G) \end{aligned}$$
   이다.
2. (유일성) $G'$이 유한 아벨군이고 $G \cong G'$이며, $q_1, \dots, q_s$가 $G$의 기본 인자의 열이고 $q'_1, \dots, q'_{s'}$이 $G'$의 기본 인자의 열이라 하자. 그러면 모든 소수 $p$와 모든 자연수 $k$에서
   $$\begin{aligned} &|\{i \in \{1, \dots, s\} : q_i = p^k\}| \\ &\quad = |\{j \in \{1, \dots, s'\} : \\ &\qquad q'_j = p^k\}| \end{aligned}$$
   이다. 특히 $G$의 기본 인자의 열이 둘이면($G' = G$) 두 열에서 모든 소수의 거듭제곱이 같은 횟수만큼 나온다.
:::

:::english
Let $G$ be a finite abelian group. Sequences of elementary divisors and $\prod_{i=1}^{s} \mathbb{Z}_{q_i}$ are as in the entry on the fundamental theorem of finite abelian groups, the counting invariants $\nu_{p,k}(G)$ are as in the entry on counting invariants, powers $p^k$ and divisibility are as in the entry on prime powers and their divisors, and numbers of elements of finite sets are as in the entry on the number of elements.

1. (Multiplicities and counting invariants) If $q_1, \dots, q_s$ is a sequence of elementary divisors of $G$, $p$ is a prime and $k$ is a natural number, then
   $$\begin{aligned} &|\{i \in \{1, \dots, s\} : q_i = p^k\}| \\ &\quad = \nu_{p,k}(G) - \nu_{p,k+1}(G). \end{aligned}$$
2. (Uniqueness) Let $G'$ be a finite abelian group with $G \cong G'$, let $q_1, \dots, q_s$ be a sequence of elementary divisors of $G$, and let $q'_1, \dots, q'_{s'}$ be a sequence of elementary divisors of $G'$. Then for every prime $p$ and every natural number $k$,
   $$\begin{aligned} &|\{i \in \{1, \dots, s\} : q_i = p^k\}| \\ &\quad = |\{j \in \{1, \dots, s'\} : \\ &\qquad q'_j = p^k\}|. \end{aligned}$$
   In particular, if $G$ has two sequences of elementary divisors ($G' = G$), every prime power occurs equally often in the two sequences.
:::

## 직관

기본정리는 유한 아벨군을 소수의 거듭제곱 크기의 순환군들의 직곱으로 쓸 수 있다고 말했습니다. 이 항목은 그렇게 쓰는 방법이 늘어놓는 순서를 빼면 하나라는 것을, "각 소수의 거듭제곱이 몇 번 나오는가"로 말합니다. 열의 순서나 길이에 관해서는 따로 말하지 않습니다.

비유로, 동전 지갑의 내용을 금액이 아니라 "100원짜리 몇 개, 500원짜리 몇 개"로 적는 것과 같습니다. 셈 불변량 $\nu_{p,k}$는 "금액이 $p^k$로 나누어떨어지는 동전이 몇 개인가"이고, 거기서 "$p^{k+1}$로 나누어떨어지는 동전의 개수"를 빼면 "정확히 $p^k$인 동전의 개수"가 남습니다. 셈 불변량은 군만으로 정해지므로 이 개수도 군만으로 정해집니다.

## 증명

:::idea
$E_k = \{i : p^k \mid q_i\}$로 두면 셈 불변량의 (5)에 의해 $|E_k| = \nu_{p,k}(G)$이고, $q_i$가 소수의 거듭제곱이므로 $q_i = p^k$인 것은 정확히 $i \in E_k$이면서 $i \notin E_{k+1}$일 때이다. 차집합의 원소의 개수를 센다.
:::

:::hint
$q_i = \ell^b$($\ell$은 소수, $b$는 자연수)이고 $p^k \mid q_i$($k \ge 1$)이면 $p \mid \ell^b$입니다. 유클리드 보조정리로 $p = \ell$을 얻어 보세요.
:::

:::proof
**(1)** $E_k = \{i \in \{1, \dots, s\} : p^k \mid q_i\}$로 둔다. 기본 인자의 열의 정의에 의해 $G \cong \prod_{i=1}^{s} \mathbb{Z}_{q_i}$이므로 [[counting-invariants-of-finite-abelian-groups|셈 불변량]]의 (2)와 (5)에 의해 $\nu_{p,k}(G) = |E_k|$이고, 같은 방법으로 $\nu_{p,k+1}(G) = |E_{k+1}|$이다.

$E_{k+1} \subseteq E_k$이다. [[prime-power-divisors|소수의 거듭제곱과 그 약수]](아래 "PPD")의 (2)에 의해 $p^k \mid p^{k+1}$이므로 $p^{k+1} \mid q_i$이면 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p^k \mid q_i$이다.

$i \in \{1, \dots, s\}$에 대하여 $q_i = p^k$인 것은 정확히 $i \in E_k$이고 $i \notin E_{k+1}$일 때이다. 기본 인자의 열의 정의에 의해 $q_i = \ell^b$인 소수 $\ell$과 자연수 $b$가 있다.
- $q_i = p^k$이면 $p^k \mid q_i$이고, PPD의 (2)에 의해 $p^{k+1} \mid p^k$가 아니므로 $i \in E_k$, $i \notin E_{k+1}$이다.
- 거꾸로 $p^k \mid \ell^b$이고 $p^{k+1} \nmid \ell^b$라 하자. $k \ge 1$이므로 PPD의 (2)에 의해 $p \mid p^k$이고 추이성에 의해 $p \mid \ell^b$이다. [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (10)의 (i)에 의해 $\ell^b$는 모든 항이 $\ell$인 길이 $b$인 열의 정수의 곱이므로, [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid \ell$이다. $\ell$은 소수이고 $p \ge 2$이므로 [[prime-number|소수]]의 정의에 의해 $p = \ell$이다. 그러면 $p^k \mid p^b$이므로 PPD의 (2)에 의해 $k \le b$이고, $p^{k+1} \nmid p^b$이므로 $k + 1 > b$, 곧 [[prime-number]]의 (Z1)에 의해 $b \le k$이다. 따라서 [[well-ordering-principle]]의 (L2)에 의해 $b = k$이고 $q_i = p^k$이다.

따라서 $\{i : q_i = p^k\} = E_k - E_{k+1}$이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 그 원소의 개수는 $|E_k| - |E_{k+1}| = \nu_{p,k}(G) - \nu_{p,k+1}(G)$이다.

**(2)** (1)을 $G$와 $G'$에 쓰면 두 개수는 각각 $\nu_{p,k}(G) - \nu_{p,k+1}(G)$와 $\nu_{p,k}(G') - \nu_{p,k+1}(G')$이고, $G \cong G'$이므로 셈 불변량의 (2)에 의해 둘은 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_{12} \times \mathbb{Z}_{18}$의 기본 인자]
$G = \mathbb{Z}_{12} \times \mathbb{Z}_{18}$([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 원소가 $216 = 2^3 \cdot 3^3$개입니다. [[finite-direct-product|여러 군의 직곱]]의 (2)와 셈 불변량의 (2), (5)로 인자 $12$, $18$에서 셉니다. $p = 2$: $2$로는 둘 다, $4$로는 $12$만, $8$로는 아무것도 나누어떨어지지 않으므로 $\nu_{2,1} = 2$, $\nu_{2,2} = 1$, $\nu_{2,3} = 0$입니다. $p = 3$: $3$으로는 둘 다, $9$로는 $18$만, $27$로는 아무것도 아니므로 $\nu_{3,1} = 2$, $\nu_{3,2} = 1$, $\nu_{3,3} = 0$입니다. $p \ge 5$이면 $p \nmid 12$, $p \nmid 18$이므로 모든 $k$에서 $\nu_{p,k} = 0$입니다.

(1)에 의해 기본 인자의 열에서 $2$는 $2 - 1 = 1$번, $4$는 $1 - 0 = 1$번, $3$은 $1$번, $9$는 $1$번 나오고, 그 밖의 소수의 거듭제곱은 나오지 않습니다($2^k$, $k \ge 3$은 $0 - 0$번). 실제로 $\gcd(4, 3) = 1$, $\gcd(2, 9) = 1$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_{12} \cong \mathbb{Z}_4 \times \mathbb{Z}_3$, $\mathbb{Z}_{18} \cong \mathbb{Z}_2 \times \mathbb{Z}_9$이므로, 두 군의 직곱의 (6)과 [[finite-direct-product|여러 군의 직곱]]의 (2), (4)로 이어 붙이면 $G$는 열 $4, 3, 2, 9$의 직곱과 동형이고 이 열이 기본 인자의 열이 됩니다.
:::

:::counterexample[$\mathbb{Z}_6$의 두 열]
(2)는 기본 인자의 열에 대한 것이고, 소수의 거듭제곱이 아닌 항이 섞인 열에는 쓸 수 없습니다. $(\mathbb{Z}_6, +)$는 $t = 1$, $d_1 = 6$인 $\prod_{i=1}^{1} \mathbb{Z}_{d_i}$와도, [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)($\gcd(2, 3) = 1$)과 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $d_1 = 2$, $d_2 = 3$인 $\prod_{i=1}^{2} \mathbb{Z}_{d_i}$와도 동형입니다. 두 열 $6$과 $2, 3$에서 $2$가 나오는 횟수는 $0$과 $1$로 다릅니다. 앞의 열은 $6$이 소수의 거듭제곱이 아니어서 기본 인자의 열이 아니고, 뒤의 열만 기본 인자의 열입니다.
:::

## 확인 질문

:::check[$q_1, q_2, q_3 = 3, 9, 3$과 $q'_1, q'_2 = 3, 27$은 같은 군의 기본 인자의 열이 될 수 있는가?]
될 수 없습니다. 첫째 열에서 $3$은 두 번 나오고 둘째 열에서는 한 번 나옵니다. 두 열이 같은 군 $G$의 기본 인자의 열이라면 (2)에 의해 $3^1$이 나오는 횟수가 같아야 합니다. 두 직곱의 원소의 개수는 $3 \cdot 9 \cdot 3 = 81 = 3 \cdot 27$로 같지만 동형이 아닙니다.
:::

:::check[$p \nmid |G|$이면 기본 인자의 열에서 $q_i = p$인 $i$는 몇 개인가?]
없습니다. $\nu_{p,1}(G) \ge 1$이면 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (2)에 의해 $p \mid p^{\nu_{p,1}(G)}$이고 [[counting-invariants-of-finite-abelian-groups|셈 불변량]]의 (6)에 의해 $p^{\nu_{p,1}(G)} \mid |G|$이므로 $p \mid |G|$가 되어 어긋납니다. 따라서 $\nu_{p,1}(G) = 0$이고, (1)에 의해 그 개수는 $0 - \nu_{p,2}(G)$입니다. 개수는 $0$ 이상이고 셈 불변량도 $0$ 이상이므로 $\nu_{p,2}(G) = 0$이고 개수는 $0$입니다.
:::
