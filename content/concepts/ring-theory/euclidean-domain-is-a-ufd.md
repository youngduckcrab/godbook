---
title: 유클리드 정역은 유일 인수분해 정역이다
title_en: Every Euclidean Domain Is a Unique Factorization Domain
aliases: [유클리드 정역의 인수분해, 유클리드 함수에 대한 귀납, Euclidean domain is a UFD, factorization in a Euclidean domain]
kind: theorem
field: ring-theory
msc: ["13F07", "13F15"]
level: undergrad
summary: 유클리드 정역에서 0 이 아니고 가역원이 아닌 모든 원소는 기약원 분해를 갖는다. 증명은 유클리드 함수의 값에 대한 강한 귀납이고 쪼개는 방법을 되풀이해 고르지 않는다. 따라서 유클리드 정역은 유일 인수분해 정역이고, 원소 a 의 기약원 분해의 길이는 ν(a) − ν(1) 이하이다.
requires: [prime-number, well-ordering-principle, strong-induction, mathematical-induction, ring, ring-basic-properties, ring-examples, integral-domain, field, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, divisibility-in-integral-domains, irreducible-polynomial, principal-ideal-domain, factorization-into-irreducibles, unique-factorization-domain, factorization-in-principal-ideal-domains, euclidean-domain, euclidean-domain-is-a-pid, proper-divisor-has-smaller-value]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Euclidean Domains 소절의 Corollary 18.22 (p.232); 같은 절의 Lemma 18.14와 Theorem 18.15 (p.230); 같은 절의 Example 18.9 (p.228)"
    checked: original
    note: "출처는 Corollary 18.22(p.232) '유클리드 정역은 ufd 이다'를 Theorem 18.21(유클리드 정역은 pid 이다) 바로 뒤에 증명 없이 적는다. 출처의 Theorem 18.15(p.230) '모든 pid 는 ufd 이다'의 존재 부분은 원소를 쪼개고 쪼갠 조각을 또 쪼개어 주 아이디얼의 오름차순 열을 만들고 Lemma 18.14(pid 의 오름차순 열은 멈춘다)를 쓴다. 이 항목의 (1)은 그 대신 유클리드 함수의 값에 대한 강한 귀납으로 증명한다. (2)는 이 사이트의 euclidean-domain-is-a-pid (3)과 factorization-in-principal-ideal-domains (2)로 얻는다. 예시 '$\\mathbb{Z}$에서 $-12$의 분해를 귀납의 순서로 따라가기'는 ℤ 의 원소의 기약원 분해를 다루며, 출처 Example 18.9(p.228)는 ℤ 가 산술의 기본정리에 의해 ufd 라고 적는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 252·198 의 호제법과 ℤ_8[X] 의 두 분해를 다시 계산하고 강한 귀납의 기초를 확인."
added: 2026-12-03
---

:::statement
$D$가 [[euclidean-domain|유클리드 정역]]이고 $\nu$가 $D$의 유클리드 함수라 하자. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이며, 기약원의 열, 기약원 분해와 그 길이는 [[factorization-into-irreducibles|기약원 분해]]의 것이다. 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다.

1. (분해가 있다) $0$이 아니고 가역원이 아닌 모든 $a \in D$는 기약원 분해를 갖는다.
2. (유일 인수분해 정역) $D$는 유일 인수분해 정역이다.
3. (길이의 어림) $p_1, \dots, p_r$이 $D$의 기약원의 열이면 $\nu(1) + r \le \nu(p_1 \cdots p_r)$이다. 따라서 $a \in D$의 기약원 분해의 길이 $r$은 $r \le \nu(a) - \nu(1)$을 만족한다.
:::

:::english
Let $D$ be a Euclidean domain and let $\nu$ be a Euclidean function on $D$. Units and $D^{\times}$ are those of the entry on units and fields, irreducible elements are those of the entry on divisibility in integral domains, and sequences of irreducibles, factorizations into irreducibles and their lengths are those of the entry on factorization into irreducibles. Unique factorization domains are those of the entry on unique factorization domains.

1. (Factorizations exist) Every nonzero nonunit $a \in D$ has a factorization into irreducibles.
2. (Unique factorization domain) $D$ is a unique factorization domain.
3. (A bound on the length) If $p_1, \dots, p_r$ is a sequence of irreducibles of $D$, then $\nu(1) + r \le \nu(p_1 \cdots p_r)$. Hence the length $r$ of a factorization into irreducibles of $a \in D$ satisfies $r \le \nu(a) - \nu(1)$.
:::

## 직관

[[factorization-in-principal-ideal-domains|주 아이디얼 정역의 인수분해]]에서 본 것처럼, 주 아이디얼 정역에서는 분해가 있기만 하면 그것이 본질적으로 하나뿐이지만, 분해가 **있다**는 것을 보이는 교과서의 논법은 원소를 쪼개는 방법을 끝없이 되풀이해 고릅니다. 유클리드 정역에서는 이 고르는 일이 필요 없습니다. 유클리드 함수의 값이 쪼갤 때마다 줄어드는 정수의 "잣대" 노릇을 하기 때문입니다.

$0$이 아니고 가역원이 아닌 $a$가 기약원이 아니면 $a = bc$이고 $b$, $c$가 모두 가역원이 아닙니다. [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]]의 (4)에 의해 $\nu(b)$와 $\nu(c)$는 모두 $\nu(a)$보다 작습니다. 그러니 "값이 $n$ 이하인 원소는 모두 분해를 갖는다"를 $n$에 대한 강한 귀납으로 보이면, $b$와 $c$의 분해는 귀납 가정에서 이미 있고 둘을 이어 붙이면 $a$의 분해가 됩니다. 여기서 $b$, $c$를 꺼내는 것은 "그런 $b$, $c$가 있다"를 한 번 쓰는 것이고, 쪼개는 방법들의 열을 미리 골라 두는 것이 아닙니다.

(3)은 같은 사실을 세는 말로 바꾼 것입니다. 기약원을 하나 곱할 때마다 값이 적어도 $1$ 늘어나므로, 기약원 $r$개의 곱은 값이 $\nu(1) + r$ 이상입니다. 체 위의 다항식환에서 $\nu$가 차수이면 $\nu(1) = 0$이므로 "차수가 $1$ 이상인 다항식 $f$의 기약원 분해의 길이는 $\deg f$ 이하"라는 익숙한 사실이 됩니다.

## 증명

:::idea
(1): $n \ge 0$마다 "$\nu(a) \le n$인 $0$이 아니고 가역원이 아닌 모든 $a$가 분해를 갖는다"를 강한 귀납으로 보인다. 기약원이 아닌 $a = bc$에서 $b$, $c$의 값이 $\nu(a)$보다 작으므로 귀납 가정이 $b$, $c$의 분해를 준다. (2): 유클리드 정역은 주 아이디얼 정역이므로 분해가 있으면 유일 인수분해 정역이다. (3): 열의 길이에 대한 귀납.
:::

:::hint
가역원이 아닌 $a$에서는 $\nu(1) < \nu(a)$이므로 $\nu(a) \ge 1$입니다. 그래서 기초 단계 $n = 0$은 해당하는 원소가 없어 저절로 성립합니다.
:::

:::proof
**쓰는 사실.** 유클리드 함수의 공역은 $\{n \in \mathbb{Z} : n \ge 0\}$이다([[euclidean-domain|유클리드 정역]]). 같은 항목의 (1)에 의해 $0$이 아닌 모든 $a \in D$에서 $\nu(1) \le \nu(a)$이다. [[proper-divisor-has-smaller-value|0이 아니고 가역원이 아닌 인수를 곱하면 유클리드 함수의 값이 커진다]](아래에서 "값이 커진다는 정리")의 (1), (3), (4)를 쓴다. 기약원 분해에 관해서는 [[factorization-into-irreducibles|기약원 분해]]의 (2), (4), (5)를 쓰고, 유한 곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 (1), (2)를 쓴다. 정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 (Z6), (Z7), (L1), (L2)를 쓴다.

**1.** $0$ 이상인 정수 $n$마다 명제 $S_n$을 "$\nu(a) \le n$인 $0$이 아니고 가역원이 아닌 모든 $a \in D$는 기약원 분해를 갖는다"로 둔다. [[strong-induction|강한 귀납법]]을 $m = 0$, $r = 0$으로 써서 $n \ge 0$인 모든 정수 $n$에서 $S_n$임을 보인다.

먼저 $0$이 아니고 가역원이 아닌 $a$에서 $\nu(a) \ge 1$임을 보인다. $\nu(1) \le \nu(a)$이고, 값이 커진다는 정리의 (3)에 의해 $a \notin D^{\times}$이면 $\nu(a) \ne \nu(1)$이므로 $\nu(1) < \nu(a)$이다. $\nu(1) \ge 0$이므로 (Z6)에 의해 $0 < \nu(a)$이고, (Z1)에 의해 $1 \le \nu(a)$이다.

*기초 단계.* $\nu(a) \le 0$이고 $0$이 아니며 가역원이 아닌 $a$가 있다고 하자. 위에서 $1 \le \nu(a)$이므로 (Z6)에 의해 $1 \le 0$이 되어 $0 < 1$과 함께 성립하지 않는다((L1)). 따라서 그런 $a$는 없고 $S_0$은 참이다.

*귀납 단계.* $k \ge 0$인 정수 $k$를 잡고 $S_0, \dots, S_k$가 모두 참이라 하자. $a$가 $0$이 아니고 가역원이 아니며 $\nu(a) \le k + 1$이라 하자.

$a$가 기약원이면 기약원 분해의 (5)에 의해 길이 $1$인 열 $a$가 $a$의 기약원 분해이다.

$a$가 기약원이 아니라 하자. $a \ne 0$이고 $a \notin D^{\times}$이므로, 기약원의 정의에 의해 $a = bc$이고 $b \notin D^{\times}$, $c \notin D^{\times}$인 $b, c \in D$가 있다. $b = 0$이나 $c = 0$이면 $a = 0$이 되므로([[ring-basic-properties|환의 기본 성질]]의 (1)) $b \ne 0$, $c \ne 0$이다. 값이 커진다는 정리의 (4)의 "특히"에 의해 $\nu(b) < \nu(a)$이고 $\nu(c) < \nu(a)$이다. $\nu(a) \le k + 1$이므로 (Z6)에 의해 $\nu(b) < k + 1$이고, (Z1)에 의해 $\nu(b) + 1 \le k + 1$이며, (Z7)로 양변에서 $1$을 빼면 $\nu(b) \le k$이다. 같은 방법으로 $\nu(c) \le k$이다.

$j = \nu(b)$로 두면 $0 \le j \le k$이므로 귀납 가정에 의해 $S_j$가 참이다. $b$는 $0$이 아니고 가역원이 아니며 $\nu(b) \le j$이므로 $b$는 기약원 분해 $p_1, \dots, p_s$를 갖는다. 같은 방법으로 $S_{\nu(c)}$에 의해 $c$는 기약원 분해 $q_1, \dots, q_t$를 갖는다. 기약원 분해의 (4)에 의해 두 열을 이어 붙인 열은 $bc = a$의 기약원 분해이다.

두 경우 모두 $a$는 기약원 분해를 가지므로 $S_{k+1}$이 참이다. 강한 귀납법에 의해 $n \ge 0$인 모든 정수 $n$에서 $S_n$이 참이다.

$0$이 아니고 가역원이 아닌 $a \in D$가 주어지면 $\nu(a) \ge 0$이고 $\nu(a) \le \nu(a)$이므로 $S_{\nu(a)}$에 의해 $a$는 기약원 분해를 갖는다.

**2.** [[euclidean-domain-is-a-pid|유클리드 정역은 주 아이디얼 정역이다]]의 (3)에 의해 $D$는 [[principal-ideal-domain|주 아이디얼 정역]]이다. (1)에 의해 $0$이 아니고 가역원이 아닌 $D$의 모든 원소가 기약원 분해를 가지므로, [[factorization-in-principal-ideal-domains|주 아이디얼 정역의 인수분해]]의 (2)에 의해 $D$는 유일 인수분해 정역이다.

**3.** $r \ge 1$인 정수 $r$마다 명제 $T_r$을 "길이 $r$인 $D$의 모든 기약원의 열 $p_1, \dots, p_r$에서 $\nu(1) + r \le \nu(p_1 \cdots p_r)$이다"로 둔다. 기약원 분해의 (2)에 의해 기약원의 열의 곱은 $0$이 아니므로 $\nu(p_1 \cdots p_r)$은 정해진다. $r$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다.

$r = 1$: 유한 곱의 (1)에 의해 $p_1 \cdots p_r = p_1$이다. $p_1$은 기약원이므로 $0$이 아니고 가역원이 아니다. 값이 커진다는 정리의 (1)을 $1$과 $p_1$에 쓰면 $\nu(1) < \nu(1 p_1) = \nu(p_1)$이고, (Z1)에 의해 $\nu(1) + 1 \le \nu(p_1)$이다.

$T_r$을 가정하고 $p_1, \dots, p_{r+1}$이 기약원의 열이라 하자. 처음 $r$개 $p_1, \dots, p_r$도 기약원의 열이고 그 곱 $P = p_1 \cdots p_r$은 $0$이 아니다. 유한 곱의 (2)에 의해 $p_1 \cdots p_{r+1} = P\,p_{r+1}$이다. $p_{r+1}$은 $0$이 아니고 가역원이 아니므로 값이 커진다는 정리의 (1)에 의해 $\nu(P) < \nu(P\,p_{r+1})$이고, (Z1)에 의해 $\nu(P) + 1 \le \nu(P\,p_{r+1})$이다. 귀납 가정 $\nu(1) + r \le \nu(P)$에 (Z7)로 $1$을 더하면 $\nu(1) + (r + 1) \le \nu(P) + 1$이고, (Z6)에 의해 $\nu(1) + (r + 1) \le \nu(p_1 \cdots p_{r+1})$이다. 따라서 $T_{r+1}$이 참이다.

$p_1, \dots, p_r$이 $a$의 기약원 분해이면 $a = p_1 \cdots p_r$이므로 $\nu(1) + r \le \nu(a)$이고, (Z7)로 양변에서 $\nu(1)$을 빼면 $r \le \nu(a) - \nu(1)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $-12$의 분해를 귀납의 순서로 따라가기]
[[euclidean-domain|유클리드 정역]]의 (2)의 $\nu(n) = n^2$을 씁니다. $a = -12$는 $0$도 가역원도 아니고 $\nu(-12) = 144$입니다. $-12$는 $(-3) \cdot 4$로 쓰이고 $-3$, $4$는 가역원이 아니므로 기약원이 아닙니다. 값은 $\nu(-3) = 9$, $\nu(4) = 16$으로 모두 $144$보다 작습니다.

$-3$은 기약원입니다([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii), $3$이 소수). $4 = 2 \cdot 2$이고 $2$는 가역원이 아니므로 $4$는 기약원이 아니며, $\nu(2) = 4 < 16$입니다. $2$도 같은 까닭으로 기약원입니다. 그래서 $4$의 분해는 $2, 2$이고, 이어 붙이면 $-12$의 분해 $-3, 2, 2$를 얻습니다.

길이는 $3$이고 (3)의 어림은 $3 \le \nu(-12) - \nu(1) = 143$입니다. 같은 수를 $2 \cdot (-6)$으로 처음 쪼개면 분해 $2, -2, 3$처럼 다른 열이 나오지만, (2)에 의해 두 열은 본질적으로 같습니다.
:::

:::counterexample[$\nu(1) + r$이 실제 값보다 훨씬 작은 경우]
(3)은 길이를 위에서 어림할 뿐이고 같음이 아닙니다. $\mathbb{Z}$에서 $\nu(n) = n^2$이면 기약원 $5$([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (iii)) 하나의 열에서 $\nu(1) + 1 = 2$이지만 $\nu(5) = 25$입니다. 차수를 쓰는 체 위의 다항식환에서는 같음이 될 수 있습니다. 예를 들어 $\mathbb{R}[X]$에서 $X$는 차수가 $1$이므로 기약원이고([[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)와 (1)), 열 $X, X$는 $X^2$의 길이 $2$인 기약원 분해이며 $\nu(1) + 2 = 0 + 2 = \deg X^2$입니다([[degree-of-a-polynomial|다항식의 차수]]의 (2)).
:::

## 확인 질문

:::check[체 $F$에서 (1)과 (3)은 무엇을 말하는가?]
체에는 $0$이 아니고 가역원이 아닌 원소가 없으므로([[field|가역원과 체]]의 체의 정의) (1)은 조건을 만족하는 원소가 없어 저절로 성립합니다. 체에는 기약원도 없으므로([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (8)) (3)의 기약원의 열도 없습니다. (2)는 [[unique-factorization-domain|유일 인수분해 정역]]의 (1)과 맞습니다.
:::

:::check[$\mathbb{R}[X]$에서 $\nu$를 차수로 두면, 차수가 $3$인 다항식의 기약원 분해의 길이는 얼마 이하인가?]
[[degree-of-a-polynomial|다항식의 차수]]의 (2)에 의해 $\nu(1) = \deg 1 = 0$이므로 (3)에 의해 길이는 $3 - 0 = 3$ 이하입니다. 예를 들어 $X^3 - X = X(X - 1)(X + 1)$이고, 차수가 $1$인 $X$, $X - 1$, $X + 1$은 [[irreducible-polynomial|기약 다항식]]의 (3)의 (ii)와 (1)에 의해 기약원이므로 이것은 길이 $3$인 분해입니다.
:::
