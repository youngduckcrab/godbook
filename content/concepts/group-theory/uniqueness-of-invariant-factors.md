---
title: 불변 인자의 유일성
title_en: Uniqueness of Invariant Factors
aliases: [불변 인자는 하나로 정해진다, uniqueness of invariant factors]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "유한 아벨군의 불변 인자의 열 d₁, …, dₜ에서 p^k로 나누어떨어지는 항의 번호 전체는 끝쪽에 모여 있고 그 개수는 셈 불변량 ν_(p,k)이다. 따라서 셈 불변량이 모두 같은 두 유한 아벨군, 특히 동형인 두 유한 아벨군의 불변 인자의 열은 길이가 같고 항마다 같다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, mathematical-induction, prime-number, well-ordering-principle, divisibility, divisibility-is-transitive, prime-factorization-exists, finite-product, prime-power-divisors, group, group-isomorphism, finite-direct-product, fundamental-theorem-of-finite-abelian-groups, counting-invariants-of-finite-abelian-groups, finite-multiplicative-subgroup-is-cyclic, external-direct-product, direct-product-of-cyclic-groups, greatest-common-divisor, cyclic-subgroup, order-of-cyclic-subgroup, order-of-an-element]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Theorem 13.4 (p.159); 13.4 Exercises, 연습문제 1–3 (p.165); 9.4 Exercises, 연습문제 16(a) (p.122); 9.2절 Example 9.20, Theorem 9.21 (p.119); 3.5 Exercises, 연습문제 34 (p.42)"
    checked: original
    note: "출처에는 불변 인자의 꼴도 그 유일성도 없다(검색어 'invariant factor', 'invariant', 'unique', 'uniquely', 'up to isomorphism', 'divides the next' 를 책 전체에서 찾고 13장 본문과 연습문제 13.4 를 처음부터 읽었다). 출처의 Theorem 13.4(p.159)는 기본 인자 꼴의 존재만 진술하고, 연습문제 13.4.1–3(p.165)이 '동형인 것을 빼고' 아벨군을 모두 찾게 할 때 그 답이 겹치지 않는다는 것은 서로 다른 직곱이 동형이 아니라는 것에 기대고, 출처는 그것을 진술하지 않는다. 진술과 증명(셈 불변량과 '끝쪽에 모인 번호의 집합'의 비교, 소수의 거듭제곱으로 나누어떨어짐 판정)은 이 사이트가 썼다. 예시 '$\\mathbb{Z}_2 \\times \\mathbb{Z}_{12}$와 $\\mathbb{Z}_4 \\times \\mathbb{Z}_6$'의 두 군 가운데 ℤ₄ × ℤ₆ 은 출처 연습문제 9.4.16(a)(p.122, 원소 (3, 4) 의 위수)의 군과 같다. 반례 '사슬 조건이 없는 열 $2, 3$과 $6$'이 쓰는 ℤ₂ × ℤ₃ ≅ ℤ₆ 은 출처 Example 9.20(p.119)과 같다. 확인 질문 '원소가 $p^2$개($p$는 소수)인 아벨군 $G$의 불변 인자의 열이 $p, p$이면 $G$는 순환군인가?'는 모든 원소의 위수가 원소의 개수보다 작아 순환군이 아님을 보이는 것으로, 출처 Theorem 9.21 의 증명(p.119, gcd(m, n) = d > 1 이면 Z_m × Z_n 의 모든 원소가 mn/d 번 더해 0 이 되어 생성원이 없다)과 같은 발상이고, p = 3 인 경우는 출처 연습문제 3.5.34(p.42, Z₃ × Z₃ 이 Z₉ 와 다른 군임을 보여라)와 같은 대상이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-02
---

:::statement
$G$가 유한 [[group|군]]이고 아벨군이라 하자. 불변 인자의 열은 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 것이고, 셈 불변량 $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]]의 것이며, 거듭제곱 $p^k$와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $d_1, \dots, d_t$가 $G$의 불변 인자의 열이라 하자.

1. (사슬) $1 \le i \le j \le t$이면 $d_i \mid d_j$이다.
2. (끝쪽에 모인 번호) 소수 $p$와 자연수 $k$에 대하여 $E = \{i \in \{1, \dots, t\} : p^k \mid d_i\}$라 하자. $i \in E$이고 $i \le j \le t$이면 $j \in E$이고, $|E| = \nu_{p,k}(G)$이다.
3. (길이) 모든 소수 $p$에서 $\nu_{p,1}(G) \le t$이다. $t \ge 1$이고 $p$가 $d_1$을 나누는 소수이면 $\nu_{p,1}(G) = t$이다.
4. (유일성) $G'$이 유한 아벨군이고 $d'_1, \dots, d'_{t'}$이 $G'$의 불변 인자의 열이라 하자. 모든 소수 $p$와 모든 자연수 $k$에서 $\nu_{p,k}(G) = \nu_{p,k}(G')$이면 $t = t'$이고 모든 $i \in \{1, \dots, t\}$에서 $d_i = d'_i$이다. 특히 $G \cong G'$이면 그렇다. 또 $G$의 불변 인자의 열은 하나뿐이다.
:::

:::english
Let $G$ be a finite abelian group. Sequences of invariant factors are as in the entry on the fundamental theorem of finite abelian groups, the counting invariants $\nu_{p,k}$ are as in the entry on counting invariants, and powers $p^k$ and divisibility are as in the entry on prime powers and their divisors. Let $d_1, \dots, d_t$ be a sequence of invariant factors of $G$.

1. (Chain) If $1 \le i \le j \le t$, then $d_i \mid d_j$.
2. (Indices gathered at the end) For a prime $p$ and a natural number $k$, let $E = \{i \in \{1, \dots, t\} : p^k \mid d_i\}$. If $i \in E$ and $i \le j \le t$, then $j \in E$, and $|E| = \nu_{p,k}(G)$.
3. (Length) $\nu_{p,1}(G) \le t$ for every prime $p$. If $t \ge 1$ and $p$ is a prime dividing $d_1$, then $\nu_{p,1}(G) = t$.
4. (Uniqueness) Let $G'$ be a finite abelian group and $d'_1, \dots, d'_{t'}$ a sequence of invariant factors of $G'$. If $\nu_{p,k}(G) = \nu_{p,k}(G')$ for every prime $p$ and every natural number $k$, then $t = t'$ and $d_i = d'_i$ for every $i \in \{1, \dots, t\}$. In particular this holds if $G \cong G'$. Moreover, $G$ has only one sequence of invariant factors.
:::

## 직관

불변 인자의 열은 앞 항이 뒤 항을 나누는 사슬이므로, 어떤 수 $p^k$로 나누어떨어지는 항은 한번 나오기 시작하면 끝까지 계속 나옵니다. 그래서 "몇 개가 $p^k$로 나누어떨어지는가"만 알면 "어느 항들이 나누어떨어지는가"도 압니다. 바로 끝의 그 개수만큼의 항입니다. 그 개수는 셈 불변량이고, 셈 불변량은 군만으로 정해집니다.

비유로, 키 순서로 선 줄에서 "키가 170 이상인 사람이 몇 명인가"를 알면 그 사람들이 줄의 끝에서 몇 명인지 정확히 압니다. 모든 기준 키에 대해 그 수를 알면 각 자리의 사람의 키도 알 수 있습니다. 여기서 "기준 키"가 소수의 거듭제곱 $p^k$이고, 각 자리의 $d_i$는 자기를 나누는 소수의 거듭제곱을 모두 알면 정해집니다.

## 증명

:::idea
(1)은 이웃한 항의 나눔을 귀납으로 잇는다. (2)는 (1)과 셈 불변량의 (5)이다. (4)에서는 두 열의 길이를 $d_1$의 소인수로 비교한 뒤, 끝쪽에 모인 번호의 집합 둘은 원소의 개수가 같으면 같다는 것으로 모든 $p^k$에 대한 나누어떨어짐을 맞추고, 소수의 거듭제곱으로 하는 나누어떨어짐 판정을 쓴다.
:::

:::hint
$\{1, \dots, t\}$의 두 부분집합 $E$, $E'$이 둘 다 (2)의 "끝쪽에 모인" 성질을 가지면, 하나가 다른 하나에 포함됩니다. $i \in E - E'$, $j \in E' - E$를 가정하고 $i$와 $j$를 비교해 보세요.
:::

:::proof
**(1)** $i$를 고정하고 $j - i = r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $r = 0$이면 $d_i = d_i \cdot 1$이다. $j = i + r + 1 \le t$이고 $d_i \mid d_{i+r}$이면, 불변 인자의 열의 조건 (ii)에 의해 $d_{i+r} \mid d_{i+r+1}$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $d_i \mid d_j$이다.

**(2)** $i \in E$이고 $i \le j \le t$이면 $p^k \mid d_i$이고 (1)에 의해 $d_i \mid d_j$이므로 추이성에 의해 $j \in E$이다. 불변 인자의 열의 조건 (iii)에 의해 $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$이므로 [[counting-invariants-of-finite-abelian-groups|셈 불변량]]의 (2)와 (5)에 의해 $\nu_{p,k}(G) = |E|$이다.

**(3)** (2)의 $E$는 $\{1, \dots, t\}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $\nu_{p,1}(G) = |E| \le t$이다. $t \ge 1$이고 $p \mid d_1$이면 모든 $j \in \{1, \dots, t\}$에서 $1 \le j$이므로 (2)의 첫 문장에 의해 $j \in E$이고, $E = \{1, \dots, t\}$이므로 $\nu_{p,1}(G) = t$이다.

**(4)** *길이.* $t \le t'$임을 보인다. $t = 0$이면 $t' \ge 0$이므로 성립한다. $t \ge 1$이면 불변 인자의 열의 조건 (i)에 의해 $d_1 \ge 2$이고, [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $d_1$을 나누는 소수 $p$가 있다. (3)에 의해 $t = \nu_{p,1}(G) = \nu_{p,1}(G')$이고, (3)을 $G'$에 쓰면 $\nu_{p,1}(G') \le t'$이므로 $t \le t'$이다. $G$와 $G'$의 역할을 바꾸면 $t' \le t$이고, [[well-ordering-principle]]의 (L2)에 의해 $t = t'$이다.

*끝쪽에 모인 번호의 집합은 개수로 정해진다.* $E$, $E'$이 $\{1, \dots, t\}$의 부분집합이고 둘 다 (2)의 첫 문장의 성질("$i \in E$이고 $i \le j \le t$이면 $j \in E$")을 가지며 $|E| = |E'|$이면 $E = E'$이다. $E \not\subseteq E'$이고 $E' \not\subseteq E$라 하면 $i \in E - E'$, $j \in E' - E$가 있다. $i \le j$이면 $E$의 성질에 의해 $j \in E$이고, $j < i$이면 $E'$의 성질에 의해 $i \in E'$이어서 어느 쪽이든 어긋난다(삼분법 (Z5)). 따라서 $E \subseteq E'$이거나 $E' \subseteq E$이고, 원소의 개수가 같으므로 유한집합의 부분집합의 (2)에 의해 $E = E'$이다.

*항마다 같다.* $i \in \{1, \dots, t\}$라 하자. 소수 $p$와 자연수 $k$에 대하여 $E = \{l : p^k \mid d_l\}$, $E' = \{l : p^k \mid d'_l\}$로 두면, (2)에 의해 두 집합은 끝쪽에 모여 있고 $|E| = \nu_{p,k}(G) = \nu_{p,k}(G') = |E'|$이므로 $E = E'$이다. 따라서 $p^k \mid d_i$인 것은 정확히 $p^k \mid d'_i$일 때이다. $k = 0$이면 $p^0 = 1$이 두 수를 다 나눈다. [[finite-multiplicative-subgroup-is-cyclic|유한체의 곱셈군의 유한 부분군은 순환군]]의 (1)에 의해 $d_i \mid d'_i$이고, 같은 방법으로 $d'_i \mid d_i$이다. 두 수가 자연수이므로 [[prime-number|소수]]의 진술("자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$")에 의해 $d_i \le d'_i \le d_i$이고 (L2)에 의해 $d_i = d'_i$이다.

*동형인 경우와 하나뿐임.* $G \cong G'$이면 셈 불변량의 (2)에 의해 모든 셈 불변량이 같으므로 위의 결론이 성립한다. $G' = G$로 두면 [[group-isomorphism|군의 동형]]의 (2)에 의해 $G \cong G$이므로, $G$의 불변 인자의 열 둘은 길이가 같고 항마다 같다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}_2 \times \mathbb{Z}_{12}$와 $\mathbb{Z}_4 \times \mathbb{Z}_6$]
두 군([[external-direct-product|두 군의 직곱]], 덧셈 표기)은 모두 원소가 $24$개입니다. [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 앞의 군은 열 $2, 12$의 직곱과 동형이고, $2 \ge 2$, $12 \ge 2$, $2 \mid 12$이므로 $2, 12$가 그 불변 인자의 열입니다. 뒤의 군은 열 $4, 6$의 직곱과 동형이지만 $4 \nmid 6$이라 이 열은 불변 인자의 열이 아닙니다. 셈 불변량의 (5)로 셈 불변량을 비교하면, $p = 2$에서 앞의 군은 $\nu_{2,1} = 2$, $\nu_{2,2} = 1$($4 \mid 12$), $\nu_{2,3} = 0$이고 뒤의 군도 $\nu_{2,1} = 2$, $\nu_{2,2} = 1$($4 \mid 4$), $\nu_{2,3} = 0$입니다. $p = 3$에서 둘 다 $\nu_{3,1} = 1$, $\nu_{3,2} = 0$이고, 다른 소수에서는 모두 $0$입니다. 모든 셈 불변량이 같으므로 (4)에 의해 뒤의 군의 불변 인자의 열도 $2, 12$입니다(기본정리의 (1)에 의해 불변 인자의 열이 있으므로).
:::

:::counterexample[사슬 조건이 없는 열 $2, 3$과 $6$]
(4)는 사슬 조건 (ii)를 쓰는 불변 인자의 열에 대한 것입니다. 열 $2, 3$은 $2 \nmid 3$이어서 불변 인자의 열이 아니고, 이 열의 직곱은 [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\mathbb{Z}_2 \times \mathbb{Z}_3$과 동형이고, $\gcd(2, 3) = 1$이므로 [[direct-product-of-cyclic-groups|순환군의 직곱]]의 (3)에 의해 $\mathbb{Z}_6$과 동형입니다. 두 열 $2, 3$과 $6$은 길이가 다르지만 같은 군을 나타냅니다. 불변 인자의 열로는 $6$ 하나만 맞습니다.
:::

## 확인 질문

:::check[원소가 $p^2$개($p$는 소수)인 아벨군 $G$의 불변 인자의 열이 $p, p$이면 $G$는 순환군인가?]
아닙니다. [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 (2)의 (iii)에 의해 $G$의 원소의 위수는 모두 마지막 항 $p$를 나누므로 $p$ 이하이고, $p < p^2$입니다. $G$가 순환군이라면 [[order-of-cyclic-subgroup|순환 부분군의 크기]]의 (4)에 의해 위수가 $|G| = p^2$인 원소가 있어야 합니다. 같은 까닭으로 (4)에 의해 이 $G$는 불변 인자의 열이 $p^2$ 하나인 $\mathbb{Z}_{p^2}$과 동형이 아닙니다.
:::
