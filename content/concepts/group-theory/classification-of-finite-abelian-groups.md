---
title: 유한 아벨군의 분류
title_en: Classification of Finite Abelian Groups
aliases: [유한 아벨군의 동형 판정, 아벨군의 소거, classification of finite abelian groups]
kind: theorem
field: group-theory
msc: ["20K01"]
level: undergrad
summary: "두 유한 아벨군이 동형인 것은 정확히 불변 인자의 열이 같을 때이고, 또 정확히 셈 불변량이 모두 같을 때이다. 유한 아벨군이 순환군인 것은 불변 인자의 열의 길이가 1 이하일 때이고, 소수의 제곱으로 나누어떨어지지 않는 위수의 아벨군은 순환군이다. 직곱에서 같은 인자를 소거할 수 있다. 원소가 p³개인 아벨군과 원소가 11개 이하인 아벨군을 모두 적는다."
requires: [set, subset, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, divisibility, integer-cancellation, divisibility-is-transitive, prime-factorization-exists, finite-product, prime-power-divisors, finite-products-in-a-commutative-ring, group, subgroup, number-groups, cyclic-subgroup, classification-of-cyclic-groups, group-isomorphism, external-direct-product, finite-direct-product, groups-of-order-p-squared-classification, fundamental-theorem-of-finite-abelian-groups, counting-invariants-of-finite-abelian-groups, uniqueness-of-invariant-factors]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "13.1절 Finite Abelian Groups, Example 13.5 (p.159–160); 13.3 Reading Questions, 1–2 (p.165); 13.4 Exercises, 연습문제 1–3, 8 (p.165–166); 9.4 Exercises, 연습문제 23–25 (p.123); 14.5 Exercises, 연습문제 21 (p.180); 15.2절 Example 15.11, Example 15.12 (p.184); 15.4 Exercises, 연습문제 17 (p.187)과 부록 B 의 힌트 15.4.17 (p.329); 15.5절 Table 15.21 (p.189); 3.3절 Example 3.28 (p.39); 9.2절 Example 9.15 (p.118)"
    checked: original
    note: "출처에는 (1)의 동형 판정이 없다(검색어 'unique', 'uniquely', 'up to isomorphism', 'invariant' 를 책 전체에서 찾고 13장 본문과 연습문제 13.4 를 처음부터 읽었다). Example 13.5(p.159–160), 읽기 문제 13.3.1–2(p.165), 연습문제 13.4.1–3(p.165)은 아벨군을 '동형인 것을 빼고' 나열하게 하고, 그 나열이 겹치지 않는다는 것은 서로 다른 직곱이 동형이 아니라는 것에 기대지만 출처는 그것을 진술하지 않는다. (2)의 마지막 문장은 출처 연습문제 9.4.24–25(p.123, 위수 51 인 순환군이 아닌 아벨군이 있는가, 위수 52 이면?)와 같은 물음을 일반화한 것이고, 연습문제 9.4.25 의 힌트(p.325)는 'True' 이다. 연습문제 15.4.17(p.187, 위수 255 인 군은 모두 순환군)의 힌트(p.329)는 'If G is abelian, then G is cyclic, since |G| = 3 · 5 · 17' 이라고 적는데, 이것은 (2)의 마지막 문장의 한 경우이다. (3)은 출처 연습문제 13.4.8(p.166, 유한생성 아벨군 G, H, K 에서 G × H ≅ G × K 이면 H ≅ K)의 유한판이고, 연습문제 9.4.23(p.123)은 일반 군에서 같은 것을 '증명하거나 반증하라'고 묻는다. (4)의 원소가 p³ 개인 아벨군의 개수 3 은 연습문제 14.5.21(p.180, 위수 pⁿ 인 아벨군의 개수 = S_n 의 켤레류의 개수)의 n = 3 인 경우와 같은 수이다. (5)의 원소가 11 개 이하인 아벨군의 목록은 연습문제 13.4.1(p.165, 위수 40 이하의 아벨군을 모두 찾아라)의 일부이고, 출처 Table 15.21(p.189)은 위수 1–11 의 군의 개수 칸을 '?' 로 비워 둔다. 증명은 이 사이트가 썼다. 예시 '원소가 $27$개인 아벨군 셋'의 세 군 ℤ₂₇, ℤ₃ × ℤ₉, ℤ₃ × ℤ₃ × ℤ₃ 은 출처 Example 13.5(p.159–160)의 위수 540 인 아벨군의 여섯 꼴에 3-부분으로 나오는 세 꼴과 같다. 반례 '순환군인 $\\mathbb{Z}_4$'가 견주는 ℤ₄ 와 ℤ₂ × ℤ₂ 는 출처 Example 3.28(p.39)과 Example 9.15(p.118)가 서로 다른 군으로 보이는 두 군과 같은 대상이다. 확인 질문 '원소가 $15$개인 아벨군은 몇 가지인가?'는 출처 Example 15.11(p.184, 위수 15 인 군은 모두 순환군)과 같은 결론이다."
status: reviewed
review_note: "2026-12-01 자기 검토와 지휘자 확인(떼어 내기 (2)의 조건, 'invariant factor' 등이 출처에 없음을 직접 검색, 예의 불변 인자·기본 인자 재계산). 독립 검토 없음"
added: 2026-12-02
---

:::statement
불변 인자의 열과 $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$는 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 것이고, 셈 불변량 $\nu_{p,k}$는 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]], 동형과 $\cong$은 [[group-isomorphism|군의 동형]], 직곱은 [[external-direct-product|두 군의 직곱]]과 [[finite-direct-product|여러 군의 직곱]], 순환군은 [[cyclic-subgroup|순환 부분군]], 거듭제곱 $p^k$와 나누어떨어짐은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. 덧셈 표기로 쓰는 $(\mathbb{Z}_n, +)$를 $\mathbb{Z}_n$으로 쓴다. 아래에서 $G$, $G'$, $H$, $K$는 유한 아벨군이다. 기본정리의 (1)에 의해 유한 아벨군에는 불변 인자의 열이 있다.

1. (동형 판정) $d_1, \dots, d_t$가 $G$의 불변 인자의 열이고 $d'_1, \dots, d'_{t'}$이 $G'$의 불변 인자의 열이라 하자. 다음 세 조건은 서로 동치이다.
   - (i) $G \cong G'$이다.
   - (ii) $t = t'$이고 모든 $i \in \{1, \dots, t\}$에서 $d_i = d'_i$이다.
   - (iii) 모든 소수 $p$와 모든 자연수 $k$에서 $\nu_{p,k}(G) = \nu_{p,k}(G')$이다.
2. (순환군) $d_1, \dots, d_t$가 $G$의 불변 인자의 열이면, $G$가 순환군인 것은 정확히 $t \le 1$일 때이다. 또 $p^2 \mid |G|$인 소수 $p$가 없으면 $G$는 순환군이다.
3. (소거) $G \times H \cong G \times K$이면 $H \cong K$이다.
4. (원소가 $p^3$개인 아벨군) $p$가 소수이고 $|G| = p^3$이면 $G$는 다음 셋 가운데 정확히 하나와 동형이다.
   $$\begin{gathered} \mathbb{Z}_{p^3}, \quad \mathbb{Z}_p \times \mathbb{Z}_{p^2}, \\ \mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p \end{gathered}$$
   셋의 불변 인자의 열은 차례로 $p^3$ 하나, $p, p^2$, $p, p, p$이다.
5. (원소가 $11$개 이하인 아벨군) $n$이 $1 \le n \le 11$인 정수이고 $|G| = n$이면 $G$는 아래 표의 $n$의 줄에 있는 군 가운데 정확히 하나와 동형이고, 한 줄에 있는 군들은 서로 동형이 아니다. $n = 1$의 줄의 군은 원소가 하나인 군이다.

   | $n$ | 군 |
   |---|---|
   | $1$ | $\mathbb{Z}_1$ |
   | $2$, $3$, $5$, $6$, $7$, $10$, $11$ | $\mathbb{Z}_n$ |
   | $4$ | $\mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2$ |
   | $8$ | $\mathbb{Z}_8$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ |
   | $9$ | $\mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3$ |

   따라서 원소가 $n$개인 아벨군을 동형인 것끼리 묶으면 $n = 1, 2, \dots, 11$에서 차례로 $1, 1, 1, 2, 1, 1, 1, 3, 2, 1, 1$가지이다.
:::

:::english
Sequences of invariant factors and $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$ are as in the entry on the fundamental theorem of finite abelian groups; counting invariants $\nu_{p,k}$, isomorphism and $\cong$, direct products, cyclic groups, powers $p^k$ and divisibility are as in the corresponding entries. We write $\mathbb{Z}_n$ for $(\mathbb{Z}_n, +)$, written additively. Below, $G$, $G'$, $H$, $K$ are finite abelian groups. By (1) of the fundamental theorem, every finite abelian group has a sequence of invariant factors.

1. (Isomorphism criterion) Let $d_1, \dots, d_t$ be a sequence of invariant factors of $G$ and $d'_1, \dots, d'_{t'}$ one of $G'$. The following three conditions are equivalent.
   - (i) $G \cong G'$.
   - (ii) $t = t'$ and $d_i = d'_i$ for every $i \in \{1, \dots, t\}$.
   - (iii) $\nu_{p,k}(G) = \nu_{p,k}(G')$ for every prime $p$ and every natural number $k$.
2. (Cyclic groups) If $d_1, \dots, d_t$ is a sequence of invariant factors of $G$, then $G$ is cyclic if and only if $t \le 1$. Moreover, if there is no prime $p$ with $p^2 \mid |G|$, then $G$ is cyclic.
3. (Cancellation) If $G \times H \cong G \times K$, then $H \cong K$.
4. (Abelian groups with $p^3$ elements) If $p$ is a prime and $|G| = p^3$, then $G$ is isomorphic to exactly one of
   $$\begin{gathered} \mathbb{Z}_{p^3}, \quad \mathbb{Z}_p \times \mathbb{Z}_{p^2}, \\ \mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p. \end{gathered}$$
   Their sequences of invariant factors are $p^3$ alone, $p, p^2$, and $p, p, p$, respectively.
5. (Abelian groups with at most $11$ elements) If $n$ is an integer with $1 \le n \le 11$ and $|G| = n$, then $G$ is isomorphic to exactly one of the groups in the row of $n$ in the table below, and the groups in one row are pairwise non-isomorphic. The group in the row $n = 1$ is the group with one element.

   | $n$ | groups |
   |---|---|
   | $1$ | $\mathbb{Z}_1$ |
   | $2$, $3$, $5$, $6$, $7$, $10$, $11$ | $\mathbb{Z}_n$ |
   | $4$ | $\mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2$ |
   | $8$ | $\mathbb{Z}_8$, $\mathbb{Z}_2 \times \mathbb{Z}_4$, $\mathbb{Z}_2 \times \mathbb{Z}_2 \times \mathbb{Z}_2$ |
   | $9$ | $\mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3$ |

   Hence, up to isomorphism, the numbers of abelian groups with $n$ elements for $n = 1, 2, \dots, 11$ are $1, 1, 1, 2, 1, 1, 1, 3, 2, 1, 1$.
:::

## 직관

기본정리가 유한 아벨군을 순환군의 직곱으로 쓰는 방법을 주었고, 두 유일성 정리가 그 방법이 군만으로 정해진다고 말했습니다. 이 둘을 합치면 유한 아벨군은 불변 인자의 열이라는 자연수의 열 하나로 완전히 분류됩니다. 두 군이 같은 군인지 묻는 일이 두 열이 같은지 보는 일이 됩니다.

비유로, 책을 분류 번호로 정리한 도서관을 생각해 봅시다. 책마다 번호가 하나씩 붙고(존재), 같은 책에 두 번호가 붙지 않으며(유일성), 번호가 같으면 같은 책입니다. 그러면 "두 책이 같은가"는 "두 번호가 같은가"로 바뀝니다. 여기서 책은 동형인 것끼리 묶은 유한 아벨군이고 번호는 불변 인자의 열입니다.

그래서 원소의 개수가 주어진 아벨군을 모두 찾는 일은 항이 모두 $2$ 이상이고 곱이 그 수이며 사슬을 이루는 자연수의 열을 모두 찾는 일입니다((4), (5)). 어떤 소수의 제곱으로도 나누어떨어지지 않는 위수에서는 열의 길이가 $1$ 이하여서 순환군 하나만 있습니다((2)).

## 증명

:::idea
(1)은 셈 불변량이 동형 불변이라는 것과 불변 인자의 유일성을 잇는다. (2)는 순환군의 불변 인자의 열이 길이 $1$이라는 것과, 길이가 $2$ 이상이면 $d_1$의 소인수 $p$에 대해 $p^2$이 $|G|$를 나눈다는 것이다. (3)은 셈 불변량의 덧셈 성질, (4)는 마지막 항 $d_t$가 $p$, $p^2$, $p^3$ 가운데 무엇인지로 경우를 나눈다. (5)는 (2), (4)와 원소가 $p^2$개인 군의 분류를 모은다.
:::

:::hint
(4)에서 $d_t = p^3$이면 $d_1 \cdots d_{t-1} = 1$입니다. $t \ge 2$라면 $d_1$이 이 곱을 나눕니다.
:::

:::proof
아래에서 "기본정리"는 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]], "셈"은 [[counting-invariants-of-finite-abelian-groups|유한 아벨군의 셈 불변량]], "유일성"은 [[uniqueness-of-invariant-factors|불변 인자의 유일성]], "PPD"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 진술이다.

**(1)** (i)이면 셈의 (2)에 의해 (iii)이다. (iii)이면 유일성의 (4)에 의해 (ii)이다. (ii)이면 두 열이 같으므로 $\prod_{i=1}^{t} \mathbb{Z}_{d_i}$와 $\prod_{i=1}^{t'} \mathbb{Z}_{d'_i}$는 같은 군이고, $G \cong \prod_{i=1}^{t} \mathbb{Z}_{d_i}$, $G' \cong \prod_{i=1}^{t'} \mathbb{Z}_{d'_i}$이므로 [[group-isomorphism|군의 동형]]의 (2)의 대칭과 추이에 의해 $G \cong G'$이다.

**(2)** *순환군이면 $t \le 1$.* $G$가 순환군이고 $n = |G|$라 하자. $n = 1$이면 $G$는 원소가 하나인 군이고 기본정리의 (2)의 (iv)에 의해 $t = 0$이다. $n \ge 2$이면 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $G \cong \mathbb{Z}_n$이고, [[finite-direct-product|여러 군의 직곱]]의 (2)에 의해 $\mathbb{Z}_n \cong \prod_{i=1}^{1} \mathbb{Z}_{d'_i}$($d'_1 = n$)이므로 동형의 추이에 의해 $d'_1 = n$인 길이 $1$인 열은 $G$의 불변 인자의 열이다(조건 (i)은 $n \ge 2$, 조건 (ii)는 확인할 $i$가 없다). 유일성의 (4)에 의해 $t = 1$이다.

*$t \le 1$이면 순환군.* $t = 0$이면 기본정리의 (2)의 (iv)에 의해 $G = \{e\}$이고 [[cyclic-subgroup|순환 부분군]]의 (4)에 의해 $G = \langle e \rangle$는 순환군이다. $t = 1$이면 $G \cong \prod_{i=1}^{1} \mathbb{Z}_{d_i}$이고 직곱의 (2)에 의해 이것은 $\mathbb{Z}_{d_1}$과 동형이다. $\mathbb{Z}_{d_1}$은 순환 부분군의 (6)에 의해 순환군이므로 동형의 (3)의 (ii)에 의해 $G$도 순환군이다.

*마지막 문장.* 대우를 보인다. $G$가 순환군이 아니면 위에 의해 $t \ge 2$이다. 조건 (i)에 의해 $d_1 \ge 2$이므로 [[prime-factorization-exists|소인수분해의 존재]]와 [[finite-product|유한 곱]]의 (P4)에 의해 $d_1$을 나누는 소수 $p$가 있다. 유일성의 (3)에 의해 $\nu_{p,1}(G) = t \ge 2$이고, 셈의 (6)에 의해 $p^t \mid |G|$이다. PPD의 (2)에 의해 $p^2 \mid p^t$이므로 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $p^2 \mid |G|$이다.

**(3)** [[external-direct-product|두 군의 직곱]]의 (7)에 의해 $G \times H$와 $G \times K$는 유한 아벨군이다. 소수 $p$와 자연수 $k$에 대하여 셈의 (3)과 (2)에 의해 $\nu_{p,k}(G) + \nu_{p,k}(H) = \nu_{p,k}(G \times H) = \nu_{p,k}(G \times K) = \nu_{p,k}(G) + \nu_{p,k}(K)$이므로 $\nu_{p,k}(H) = \nu_{p,k}(K)$이다. 기본정리의 (1)에 의해 $H$와 $K$에는 불변 인자의 열이 있으므로 (1)의 (iii)에서 (i)로 가는 방향에 의해 $H \cong K$이다.

**(4)** $d_1, \dots, d_t$를 $G$의 불변 인자의 열이라 하자. 기본정리의 (2)의 (ii)에 의해 각 $d_i$는 $|G| = p^3$을 나누는 자연수이고, PPD의 (3)에 의해 $d_i = p^{e_i}$인 정수 $e_i$($0 \le e_i \le 3$)가 있다. $d_i \ge 2$이고 $p^0 = 1$이므로 $e_i \ge 1$이다. PPD의 (2)에 의해 $p^3 \ne p^0 = 1$이므로 기본정리의 (2)의 (i), (iv)에 의해 $t \ge 1$이다. $Q$를 환 $\mathbb{Z}$에서 처음 $t - 1$개의 항 $d_1, \dots, d_{t-1}$의 곱이라 하면([[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 것) 그 (2)에 의해 $p^3 = d_1 \cdots d_t = Q \cdot d_t$이다. $t \ge 2$이면 그 (10)의 (i)과 유한 곱의 (P4)에 의해 $i \le t - 1$인 모든 $i$에서 $d_i \mid Q$이다.

- *$d_t = p^3$.* $Q \cdot p^3 = 1 \cdot p^3$이므로 [[integer-cancellation|소거 법칙]]에 의해 $Q = 1$이다. $t \ge 2$라면 $d_1 \mid 1$이 되어 [[prime-number|소수]]의 진술("자연수 $n$의 양의 약수 $d$는 $1 \le d \le n$")에 의해 $d_1 \le 1$이므로 $d_1 \ge 2$와 어긋난다. 따라서 $t = 1$이고 열은 $p^3$ 하나이다.
- *$d_t = p^2$.* PPD의 (1)에 의해 $p^3 = p \cdot p^2$이므로 소거 법칙에 의해 $Q = p$이다. $t = 1$이면 $Q$는 빈 곱 $1$이 되어 $p \ge 2$와 어긋나므로 $t \ge 2$이다. $i \le t - 1$이면 $d_i \mid Q = p$이고 $d_i \ge 2$이므로 소수의 정의에 의해 $d_i = p$이다. 그러면 $Q$는 모든 항이 $p$인 길이 $t - 1$인 열의 곱, 곧 $p^{t-1}$이고(가환환의 유한 곱의 거듭제곱의 정의와 (10)의 (i)), $p^{t-1} = p^1$이므로 PPD의 (2)에 의해 $t - 1 = 1$이다. 열은 $p, p^2$이다.
- *$d_t = p$.* 유일성의 (1)에 의해 모든 $i$에서 $d_i \mid d_t = p$이고 $d_i \ge 2$이므로 $d_i = p$이다. $d_1 \cdots d_t = p^t = p^3$이므로 PPD의 (2)에 의해 $t = 3$이다. 열은 $p, p, p$이다.

거꾸로 세 열은 모두 조건 (i)과 (ii)를 만족하고($p \ge 2$, $p \mid p^2$, $p \mid p$), 직곱의 (2)와 그 표기의 약속($n \ge 3$이면 $G_1 \times \cdots \times G_n$으로 쓴다)에 의해 차례로 $\mathbb{Z}_{p^3}$, $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$, $\mathbb{Z}_p \times \mathbb{Z}_p \times \mathbb{Z}_p$의 불변 인자의 열이다. 이 세 군은 덧셈 표기로 쓰는 아벨군들의 직곱이므로 아벨군이고 원소가 $p^3$개이다(기본정리의 (2)의 (i)). $G$의 불변 인자의 열은 셋 가운데 하나이므로 (1)에 의해 $G$는 그 열을 가진 군과 동형이고, 세 열이 서로 다르므로 (1)에 의해 다른 둘과는 동형이 아니다.

**(5)** *$n = 1$.* 기본정리의 (2)의 (iv)에 의해 원소가 하나인 두 군의 불변 인자의 열은 모두 길이 $0$이므로 (1)에 의해 서로 동형이다. $|\mathbb{Z}_1| = 1$이다([[number-groups|수로 이루어진 군]]의 (4)).

*$n \in \{2, 3, 5, 6, 7, 10, 11\}$.* 소수 $p$에서 $p^2 \mid n$이면 소수의 진술에 의해 $p^2 \le n \le 11$이고, $p \ge 5$이면 $p^2 \ge 25$이므로 $p$는 $2$나 $3$이다. 그런데 이 $n$들은 $4$로도 $9$로도 나누어떨어지지 않는다($n = 4q$나 $n = 9q$인 정수 $q$가 없다는 것은 $q$의 값을 차례로 넣어 확인한다). 따라서 (2)에 의해 $G$는 순환군이고, [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $G \cong \mathbb{Z}_n$이다.

*$n = 4, 9$.* $4 = 2^2$, $9 = 3^2$이므로 [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $G$는 표의 두 군 가운데 정확히 하나와 동형이다.

*$n = 8$.* $8 = 2^3$이므로 (4)를 $p = 2$에 쓴다. $p = 2$에서 (4)의 $\mathbb{Z}_p \times \mathbb{Z}_{p^2}$는 $\mathbb{Z}_2 \times \mathbb{Z}_4$이다.

한 줄의 군들이 서로 동형이 아니라는 것은 $n = 4, 8, 9$에서 위의 두 근거가 말한다. 개수는 표의 줄마다 군의 수이다. $\blacksquare$
:::

## 예시와 반례

:::example[원소가 $27$개인 아벨군 셋]
(4)를 $p = 3$에 쓰면 원소가 $27$개인 아벨군은 $\mathbb{Z}_{27}$, $\mathbb{Z}_3 \times \mathbb{Z}_9$, $\mathbb{Z}_3 \times \mathbb{Z}_3 \times \mathbb{Z}_3$ 가운데 정확히 하나와 동형입니다. 셋의 불변 인자의 열의 마지막 항은 $27$, $9$, $3$이므로 [[fundamental-theorem-of-finite-abelian-groups|유한 아벨군의 기본정리]]의 (2)의 (iii)에 의해 원소의 위수 가운데 가장 큰 것이 차례로 $27$, $9$, $3$입니다. 그래서 원소가 $27$개인 아벨군이 어느 것과 동형인지는 원소의 위수의 최댓값 하나로 알 수 있습니다. 예를 들어 원소가 $27$개인 아벨군의 모든 원소가 $g^9 = e$를 만족하고 위수가 $9$인 원소가 있으면 그 군은 $\mathbb{Z}_3 \times \mathbb{Z}_9$와 동형입니다.
:::

:::counterexample[순환군인 $\mathbb{Z}_4$]
(2)의 마지막 문장의 거꾸로는 성립하지 않을 수 있습니다. $\mathbb{Z}_4$는 [[cyclic-subgroup|순환 부분군]]의 (6)에 의해 순환군이지만 $2^2 = 4$가 $|\mathbb{Z}_4| = 4$를 나눕니다. 소수의 제곱이 $|G|$를 나눌 때는 (2)의 첫 문장처럼 불변 인자의 열의 길이를 보아야 합니다. $\mathbb{Z}_4$의 열은 $4$ 하나이고 $\mathbb{Z}_2 \times \mathbb{Z}_2$의 열은 $2, 2$입니다.
:::

## 확인 질문

:::check[원소가 $15$개인 아벨군은 몇 가지인가?]
한 가지입니다. $15$는 $4$로도 $9$로도 나누어떨어지지 않고, $p \ge 5$인 소수 $p$에서 $p^2 \ge 25 > 15$이므로 $p^2 \mid 15$인 소수 $p$가 없습니다. (2)에 의해 그런 군은 순환군이고 [[classification-of-cyclic-groups|순환군의 분류]]의 (2)에 의해 $\mathbb{Z}_{15}$와 동형입니다.
:::

:::check[$\mathbb{Z}_3 \times H \cong \mathbb{Z}_3 \times \mathbb{Z}_9$이고 $H$가 유한 아벨군이면 $H$는 무엇과 동형인가?]
$\mathbb{Z}_9$입니다. (3)을 $G = \mathbb{Z}_3$, $K = \mathbb{Z}_9$에 쓰면 $H \cong \mathbb{Z}_9$입니다.
:::
