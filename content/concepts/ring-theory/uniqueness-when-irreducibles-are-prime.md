---
title: 기약원이 모두 소원이면 분해는 유일하다
title_en: Uniqueness of Factorization When Irreducibles Are Prime
aliases: [UFD 의 판정, 유일 인수분해 정역의 판정, characterization of UFDs, Z is a UFD]
kind: theorem
field: ring-theory
msc: ["13F15"]
level: undergrad
summary: 정역의 모든 기약원이 소원이면 같은 원소의 두 기약원 분해는 본질적으로 같다. 거꾸로 유일 인수분해 정역의 기약원은 모두 소원이다. 그래서 정역이 유일 인수분해 정역인 것은 정확히 0 이 아닌 비가역원마다 기약원 분해가 있고 모든 기약원이 소원일 때이며, 정수의 환 ℤ 는 유일 인수분해 정역이다.
requires: [function, injective-surjective-bijective, finite-set, prime-number, well-ordering-principle, mathematical-induction, prime-factorization-exists, finite-product, ring, ring-examples, integral-domain, field, polynomial-ring, finite-products-in-a-commutative-ring, divisibility-in-integral-domains, principal-ideal-domain, rearranging-finite-products-in-a-commutative-ring, factorization-into-irreducibles, unique-factorization-domain]
proof: full
sources:
  - ref: judson-abstract-algebra
    loc: "18.2절 Factorization in Integral Domains, Theorem 18.15 의 증명 중 Uniqueness of the factorization (p.230), Corollary 18.13 (p.229), Example 18.9 (p.228), Factorization in D[x] 소절의 Theorem 18.24 의 증명 (p.232)"
    checked: original
    note: "출처는 주 아이디얼 정역이 ufd 라는 Theorem 18.15 의 유일성 부분에서, p1 이 q1 ⋯ qs 를 나누므로 Corollary 18.13 에 의해 어떤 qi 를 나누고 qi 를 다시 늘어놓아 q1 = u1 p1 로 둔 뒤 p1 을 지우는 일을 되풀이한다. 이 항목의 (1)은 이 논법을 주 아이디얼 정역 대신 '모든 기약원이 소원'이라는 가정 아래 r 에 대한 귀납으로 쓴 것이다. 출처의 증명에는 'we can assume that r < s' 라고 적혀 있는데 결론이 r = s 이므로 r ≤ s 여야 하고, 'p2 = q2, p3 = q3, …, pr = qr' 은 앞에서 q1 = u1 p1 로 쓴 것과 같이 연관원이어야 한다. 이 항목은 다시 늘어놓는 일을 rearranging-finite-products-in-a-commutative-ring 의 k번째 항을 뺀 열과 전단사 σ 로 적었다. 같은 18.2절 Example 18.9 (p.228)는 정수가 ufd 라는 것을 산술의 기본정리로 한 줄에 적는다((4)). (2)는 같은 장의 Corollary 18.13(p.229)이 주 아이디얼 정역에서 'If p is irreducible, then p is prime' 으로 적고, Gauss's Lemma(Theorem 18.24)의 증명(p.232)은 ufd 의 소원 p 가 'p | cr+s 이므로 p 가 ar 이나 bs 를 나눈다'는 것을 근거 없이 쓴다."
  - ref: stacks-project-algebra
    loc: "Factorization 절, Lemma 034T, algebra.tex:29426–29456"
    checked: original
    note: "출처의 Lemma 034T 는 '0 이 아닌 비가역원마다 기약원 분해가 있는 정역이 UFD 인 것은 정확히 모든 기약원이 소원일 때'이고 증명은 두 방향을 모두 적는다. 이 항목의 (2)는 첫째 방향을, (1)은 둘째 방향을 분해의 존재 가정 없이 적은 것이고 (3)이 Lemma 034T 이다. 첫째 방향의 증명에서 출처는 a, b, c 의 분해를 고르는데(Choose factorizations), 이 항목은 a, b 가 0 이거나 가역원인 경우와 c 가 가역원인 경우를 나눠 적었다. 둘째 방향의 증명은 'After renumbering' 과 n + m 에 대한 귀납으로 적는다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 Judson Thm 18.15 의 두 오식과 재배열 검색, 길이의 경계 경우를 확인."
added: 2026-12-03
---

:::statement
$D$가 [[integral-domain|정역]]이라 하자. 가역원과 $D^{\times}$는 [[field|가역원과 체]]의 것이고, 연관원, 기약원, 소원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 기약원의 열, 기약원 분해, "본질적으로 같다"는 [[factorization-into-irreducibles|기약원 분해]]의 것이고, 유일 인수분해 정역은 [[unique-factorization-domain|유일 인수분해 정역]]의 것이다.

1. (기약원이 모두 소원이면 유일하다) $D$의 모든 기약원이 소원이라 하자. 기약원의 두 열 $p_1, \dots, p_r$과 $q_1, \dots, q_s$에 대하여 $p_1 \cdots p_r = q_1 \cdots q_s$이면 두 열은 본질적으로 같다. 특히 같은 원소의 두 기약원 분해는 본질적으로 같다.
2. (유일 인수분해 정역의 기약원은 소원) $D$가 유일 인수분해 정역이면 $D$의 모든 기약원은 소원이다.
3. (판정) $D$가 유일 인수분해 정역인 것은 정확히 다음 두 조건이 모두 성립할 때이다.
   - (i) $0$이 아니고 가역원이 아닌 모든 $a \in D$가 기약원 분해를 갖는다.
   - (ii) $D$의 모든 기약원이 소원이다.
4. (정수) 환 $\mathbb{Z}$([[ring-examples|환의 예]]의 (1))는 유일 인수분해 정역이다.
:::

:::english
Let $D$ be an integral domain. Units and $D^{\times}$ are those of the entry on units and fields, and associates, irreducible elements and prime elements are those of the entry on divisibility in integral domains. Sequences of irreducibles, factorizations into irreducibles and "essentially equal" are those of the entry on factorization into irreducibles, and unique factorization domains are those of the entry on unique factorization domains.

1. (If every irreducible is prime, factorizations are unique) Suppose every irreducible element of $D$ is prime. If $p_1, \dots, p_r$ and $q_1, \dots, q_s$ are sequences of irreducibles with $p_1 \cdots p_r = q_1 \cdots q_s$, then the two sequences are essentially equal. In particular, any two factorizations into irreducibles of the same element are essentially equal.
2. (Irreducibles in a UFD are prime) If $D$ is a unique factorization domain, then every irreducible element of $D$ is prime.
3. (Characterization) $D$ is a unique factorization domain precisely when both of the following hold.
   - (i) Every nonzero $a \in D$ that is not a unit has a factorization into irreducibles.
   - (ii) Every irreducible element of $D$ is prime.
4. (Integers) The ring $\mathbb{Z}$ (item (1) of the examples of rings) is a unique factorization domain.
:::

## 직관

정수의 소인수분해가 하나뿐인 이유는 유클리드 보조정리, 곧 "소수가 곱을 나누면 인수 하나를 나눈다"입니다. 두 분해 $p_1 \cdots p_r = q_1 \cdots q_s$가 있으면 $p_r$이 오른쪽 곱을 나누므로 어떤 $q_j$를 나누고, 둘 다 쪼갤 수 없으니 $q_j$는 $p_r$에 가역원을 곱한 것입니다. 양쪽에서 이 짝을 지우면 길이가 하나씩 짧은 두 분해가 남고, 이것을 되풀이하면 짝이 모두 맞춰집니다.

정역에서 유클리드 보조정리의 성질을 갖는 원소가 소원입니다. 그래서 (1)은 "기약원이 모두 소원이면 이 짝 지우기가 그대로 된다"는 것이고, (2)는 거꾸로 "분해가 하나뿐이면 기약원은 유클리드 보조정리를 만족한다"는 것입니다. 두 방향을 합친 (3)은, 분해가 있다는 전제 아래 "분해는 하나뿐이다"를 "기약원은 모두 소원이다"로 바꿔 확인해도 된다는 판정입니다. 원소 하나하나의 분해를 모두 비교하는 대신 기약원 하나씩만 보면 됩니다.

(2)에서 가정이 쓰이는 곳은 $p \mid ab$일 때 $ab$의 두 분해, 곧 $a$의 분해와 $b$의 분해를 이어 붙인 것과 $p$로 시작하는 분해를 비교하는 단계입니다. 유일 인수분해 정역의 (ii)가 두 분해를 본질적으로 같게 하므로 $p$의 짝이 $a$ 쪽이나 $b$ 쪽 어딘가에 있습니다.

## 증명

:::idea
(1)은 왼쪽 열의 길이 $r$에 대한 귀납이다. 마지막 항 $p_{r+1}$이 소원이므로 오른쪽의 어떤 항 $q_j$를 나누고, 둘은 연관원이다. $q_j$를 뺀 열에 가역원을 곱해 소거하면 귀납 가정을 쓸 수 있다. (2)는 $ab = pc$의 양변의 분해를 비교한다.
:::

:::hint
(1)의 귀납 단계에서 $s = 1$이면 소거한 뒤 $p_1 \cdots p_r$이 가역원이 되어 어긋납니다. $s \ge 2$이면 $q$에서 $j$번째 항을 뺀 열의 첫 항에 가역원을 곱하세요([[factorization-into-irreducibles|기약원 분해]]의 (3)).
:::

:::proof
**쓰는 사실.** "분해의 ($n$)"은 [[factorization-into-irreducibles|기약원 분해]]의 ($n$), "나눔의 ($n$)"은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 ($n$), "재배열의 ($n$)"은 [[rearranging-finite-products-in-a-commutative-ring|가환환의 유한 곱의 재배열]]의 ($n$), "곱의 ($n$)"은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱]]의 ($n$)이다. 나누어떨어짐의 추이는 [[polynomial-ring|다항식환]]의 (6)의 (ii)이다. 연관원이라는 관계는 나눔의 (2)에 의해 동치관계이다. 정수의 계산과 순서는 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7), [[prime-number]]의 (Z1)을 쓴다.

**1.** $D$의 모든 기약원이 소원이라 하자. $1$ 이상인 정수 $r$마다 다음 명제를 $H(r)$이라 한다.

> 길이 $r$인 기약원의 열 $p$와 길이 $s \ge 1$인 기약원의 열 $q$가 $p_1 \cdots p_r = q_1 \cdots q_s$를 만족하면 $p$와 $q$는 본질적으로 같다.

모든 $r \ge 1$에서 $H(r)$을 [[mathematical-induction|수학적 귀납법]]으로 보인다.

*$H(1)$.* $p_1 = q_1 \cdots q_s$이다(곱의 (1)). $p_1$은 기약원이므로 분해의 (5)에 의해 길이 $1$인 열 $p_1$이 $p_1$의 기약원 분해이고, $q$도 $p_1$의 기약원 분해이므로 분해의 (5)에 의해 $s = 1$이고 $q_1 = p_1$이다. 따라서 $q = p$이고 분해의 (1)의 (i)에 의해 $p$와 $q$는 본질적으로 같다.

*$H(r)$에서 $H(r + 1)$로.* $H(r)$이 성립한다 하고, 길이 $r + 1$인 기약원의 열 $p$와 길이 $s \ge 1$인 기약원의 열 $q$가 $p_1 \cdots p_{r+1} = q_1 \cdots q_s$를 만족한다 하자. 이 원소를 $a$라 하고, $p$의 처음 $r$개를 $p'$이라 하자. $p'$은 길이 $r$인 기약원의 열이고 곱의 (2)에 의해
$$a = (p_1 \cdots p_r)\, p_{r+1}$$
이다.

재배열의 (3)에 의해 $p_{r+1} \mid a = q_1 \cdots q_s$이다. $p_{r+1}$은 기약원이므로 가정에 의해 소원이고, [[principal-ideal-domain|주 아이디얼 정역]]의 (7)에 의해 $p_{r+1} \mid q_j$인 $j \in \{1, \dots, s\}$가 있다. $q_j$는 기약원이므로 나눔의 (5)에 의해 $p_{r+1}$은 가역원이거나 $q_j$와 연관원이다. $p_{r+1}$은 기약원이어서 가역원이 아니므로 둘은 연관원이고, $q_j = u\,p_{r+1}$인 $u \in D^{\times}$가 있다.

$s = 1$이면 $j = 1$이고 $a = q_1 = u\,p_{r+1}$이므로 $(p_1 \cdots p_r)\,p_{r+1} = u\,p_{r+1}$이다. $p_{r+1} \ne 0$이므로 [[integral-domain|정역]]의 (1)의 소거법칙에 의해 $p_1 \cdots p_r = u \in D^{\times}$인데, 이것은 분해의 (2)에 어긋난다. 따라서 $s \ge 2$이다.

$q$에서 $j$번째 항을 뺀 열을 $c_1, \dots, c_{s-1}$이라 하자. 그 항은 모두 $q$의 항이므로 $c$는 길이 $s - 1 \ge 1$인 기약원의 열이다. 재배열의 (1)에 의해
$$
\begin{aligned}
a &= (c_1 \cdots c_{s-1})\, q_j \\
&= \bigl(u\,(c_1 \cdots c_{s-1})\bigr)\, p_{r+1}
\end{aligned}
$$
이고, 앞의 식과 소거법칙에 의해 $p_1 \cdots p_r = u\,(c_1 \cdots c_{s-1})$이다. 분해의 (3)을 $c$, $k = 1$, $u$로 쓰면, 첫 항이 $u\,c_1$이고 나머지 항이 $c$와 같은 열 $c'$은 기약원의 열이고 $c$와 본질적으로 같으며 $c'_1 \cdots c'_{s-1} = u\,(c_1 \cdots c_{s-1}) = p_1 \cdots p_r$이다. $H(r)$에 의해 $p'$과 $c'$은 본질적으로 같고, 분해의 (1)의 (iii)에 의해 $p'$과 $c$도 본질적으로 같다. 곧 $r = s - 1$이고, 모든 $k \in \{1, \dots, r\}$에서 $p_k$와 $c_{\tau(k)}$가 연관원인 전단사 $\tau : \{1, \dots, r\} \to \{1, \dots, r\}$가 있다.

이제 $s = r + 1$이다. 함수 $e : \{1, \dots, r\} \to \{1, \dots, r + 1\}$을 $t < j$이면 $e(t) = t$, $t \ge j$이면 $e(t) = t + 1$로 정하면, 뺀 열의 정의에 의해 모든 $t$에서 $c_t = q_{e(t)}$이다. $e$는 단사이고 그 상은 $\{1, \dots, r + 1\}$에서 $j$를 뺀 집합이다. $m \ne j$이면 $m < j$일 때 $e(m) = m$, $m > j$일 때 $m - 1 \ge j$이므로 $e(m - 1) = m$이기 때문이다. 함수 $\sigma : \{1, \dots, r + 1\} \to \{1, \dots, r + 1\}$을
$$
\begin{aligned}
\sigma(k) &= e(\tau(k)) \quad (k \le r), \\
\sigma(r + 1) &= j
\end{aligned}
$$
로 정하자.

- $\sigma$는 단사이다. $k, k' \le r$이고 $\sigma(k) = \sigma(k')$이면 $e$와 $\tau$가 단사이므로 $k = k'$이고, $k \le r$이면 $\sigma(k)$는 $e$의 상에 있어 $j$가 아니므로 $\sigma(k) \ne \sigma(r + 1)$이다.
- $\sigma$는 전사이다. $j = \sigma(r + 1)$이고, $m \ne j$이면 $m = e(t)$인 $t$가 있고 $\tau$가 전사이므로 $t = \tau(k)$인 $k \le r$이 있어 $\sigma(k) = m$이다.

$k \le r$이면 $p_k$와 $c_{\tau(k)} = q_{e(\tau(k))} = q_{\sigma(k)}$가 연관원이고, $p_{r+1}$과 $q_j = q_{\sigma(r+1)}$이 연관원이다. 따라서 $p$와 $q$는 본질적으로 같고 $H(r + 1)$이 성립한다.

같은 원소 $a$의 두 기약원 분해는 곱이 둘 다 $a$인 기약원의 두 열이므로, 마지막 문장은 앞 문장에서 나온다.

**2.** $D$가 유일 인수분해 정역이고 $p$가 $D$의 기약원이라 하자. $p \ne 0$이고 $p \notin D^{\times}$이다. $a, b \in D$이고 $p \mid ab$, 곧 $ab = pc$인 $c \in D$가 있다 하자. $p \mid a$이거나 $p \mid b$임을 보이면 된다.

- $a = 0$이면 [[polynomial-ring|다항식환]]의 (6)의 (i)에 의해 $p \mid 0 = a$이고, $b = 0$이면 같은 이유로 $p \mid b$이다.
- $a \in D^{\times}$이면 $b = a^{-1}(ab) = p\,(a^{-1}c)$이므로 $p \mid b$이다. $b \in D^{\times}$이면 같은 방법으로 $a = p\,(b^{-1}c)$이므로 $p \mid a$이다.

이제 $a$, $b$가 모두 $0$이 아니고 가역원이 아니라 하자. $a$의 기약원 분해 $a_1, \dots, a_n$과 $b$의 기약원 분해 $b_1, \dots, b_m$을 이어 붙인 열을 $\alpha$라 하면 분해의 (4)에 의해 $\alpha$는 $ab$의 기약원 분해이다. 그러면 분해의 (2)에 의해 $ab \ne 0$이므로 $c \ne 0$이다. $pc$의 기약원 분해 $\beta$를 다음과 같이 만든다.

- $c \in D^{\times}$이면 $pc$는 $p$와 연관원이므로 나눔의 (4)에 의해 기약원이고, 분해의 (5)에 의해 길이 $1$인 열 $pc$가 $pc$의 기약원 분해이다. 이것을 $\beta$라 한다.
- $c \notin D^{\times}$이면 $c$의 기약원 분해 $c_1, \dots, c_t$가 있다. 분해의 (5)에 의해 길이 $1$인 열 $p$는 $p$의 기약원 분해이므로, 이것과 $c_1, \dots, c_t$를 이어 붙인 열 $\beta$는 분해의 (4)에 의해 $pc$의 기약원 분해이다.

두 경우 모두 $\beta$의 첫 항 $\beta_1$($pc$이거나 $p$)은 $p$와 연관원이다. $\alpha$와 $\beta$는 같은 원소 $ab = pc$의 기약원 분해이므로 유일 인수분해 정역의 (ii)와 분해의 (1)의 (ii)에 의해 $\beta$와 $\alpha$는 본질적으로 같다. 그 전단사를 $\sigma$라 하면 $\beta_1$과 $\alpha_{\sigma(1)}$은 연관원이므로, 연관원의 추이에 의해 $p$와 $\alpha_{\sigma(1)}$은 연관원이고 나눔의 (2)에 의해 $p \mid \alpha_{\sigma(1)}$이다. 이어 붙인 열의 정의에 의해 $\alpha_{\sigma(1)}$은 어떤 $k$에서 $a_k$이거나 $b_k$이다. $a_k$이면 재배열의 (3)에 의해 $a_k \mid a_1 \cdots a_n = a$이므로 추이에 의해 $p \mid a$이고, $b_k$이면 같은 이유로 $p \mid b$이다. 따라서 $p$는 소원이다.

**3.** $D$가 유일 인수분해 정역이면 (i)은 정의의 (i)이고 (ii)는 (2)이다. 거꾸로 (i)과 (ii)가 성립하면, 유일 인수분해 정역의 (i)은 이 (i)이고 유일 인수분해 정역의 (ii)는 (1)의 마지막 문장이다.

**4.** (3)으로 보인다. (ii): 나눔의 (9)의 (iii)에 의해 $\mathbb{Z}$의 기약원은 소원이다. (i): $a \in \mathbb{Z}$가 $0$이 아니고 가역원이 아니라 하자. 나눔의 (9)의 (ii)에 의해 $\mathbb{Z}^{\times} = \{1, -1\}$이므로 $a \ne 0, 1, -1$이고, 따라서 $a \ge 2$이거나 $a \le -2$이다.

- $a \ge 2$이면 [[prime-factorization-exists|소인수분해의 존재]]에 의해 소수 $p_1, \dots, p_\ell$($\ell \ge 1$)이 있어 $a = p_1 \cdots p_\ell$이다. 이 곱은 [[finite-product|유한 곱]]의 정수의 곱이고, 곱의 (10)의 (i)에 의해 환 $\mathbb{Z}$의 곱과 같다. 나눔의 (9)의 (iii)에 의해 소수는 $\mathbb{Z}$의 기약원이므로 $p_1, \dots, p_\ell$은 $a$의 기약원 분해이다.
- $a \le -2$이면 $-a \ge 2$이므로 앞의 경우에 의해 $-a$의 기약원 분해 $p$가 있다. $-1 \in \mathbb{Z}^{\times}$이므로 분해의 (3)을 $k = 1$, $u = -1$로 쓰면 $(-1)(-a) = a$의 기약원 분해가 나온다.

따라서 (3)에 의해 $\mathbb{Z}$는 유일 인수분해 정역이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\mathbb{Z}$에서 $30$의 두 기약원 분해의 짝]
$30 = 2 \cdot 3 \cdot 5 = (-5) \cdot 2 \cdot (-3)$이므로 $p = (2, 3, 5)$와 $q = (-5, 2, -3)$은 $30$의 기약원 분해입니다. (1)의 증명을 따라가면, 마지막 항 $p_3 = 5$는 $q_1 = -5$를 나누고 $q_1 = (-1) \cdot 5$입니다. $q$에서 첫째 항을 뺀 열은 $(2, -3)$이고 첫 항에 $u = -1$을 곱한 열은 $(-2, -3)$이며, 그 곱 $6$은 $p_1 p_2 = 2 \cdot 3$과 같습니다. 이 두 열에서 다시 $p_2 = 3$이 $-3$을 나누고, 남은 $2$와 $-2$가 짝이 됩니다. 맞춰진 짝은 $2 \leftrightarrow q_2 = 2$, $3 \leftrightarrow q_3 = -3$, $5 \leftrightarrow q_1 = -5$이므로 $\sigma(1) = 2$, $\sigma(2) = 3$, $\sigma(3) = 1$입니다.
:::

:::example[(2)를 $\mathbb{Z}$의 기약원 $3$에 쓰기]
$\mathbb{Z}$는 (4)에 의해 유일 인수분해 정역이고 $3$은 기약원입니다. $a = 6$, $b = 15$로 두면 $ab = 90 = 3 \cdot 30$입니다. $a$의 분해 $(2, 3)$과 $b$의 분해 $(3, 5)$를 이어 붙인 $\alpha = (2, 3, 3, 5)$와, $c = 30$의 분해 $(2, 3, 5)$ 앞에 $3$을 붙인 $\beta = (3, 2, 3, 5)$는 $90$의 두 기약원 분해입니다. $\beta_1 = 3$의 짝은 $\alpha_2 = 3$(또는 $\alpha_3 = 3$)이고, $\alpha_2$는 $a$의 항이므로 $3 \mid 6$입니다.
:::

:::counterexample[기약원의 열이 아닌 두 열 $(4, 3)$과 $(2, 6)$]
$\mathbb{Z}$에서 $4 \cdot 3 = 2 \cdot 6$이지만, 열 $(4, 3)$의 항과 열 $(2, 6)$의 항을 연관원끼리 짝지을 수 없습니다. $4$와 연관원인 정수는 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (9)의 (ii)에 의해 $4$와 $-4$뿐인데 $(2, 6)$에는 그런 항이 없기 때문입니다. $4$와 $6$은 $\mathbb{Z}$의 기약원이 아니므로($4 = 2 \cdot 2$, $6 = 2 \cdot 3$) 두 열은 기약원의 열이 아니고, "본질적으로 같다"도 (1)도 이런 열에는 쓰이지 않습니다. (1)에서 열이 기약원의 열이라는 가정이 빠질 수 없다는 것을 보여 줍니다.
:::

## 확인 질문

:::check[(1)의 증명에서 $s = 1$인 경우를 따로 다룬 까닭은 무엇인가?]
$s = 1$이면 $q$에서 $j$번째 항을 뺀 열의 길이가 $0$이어서, 그 첫 항에 가역원을 곱하는 단계와 귀납 가정 $H(r)$($s - 1 \ge 1$인 열에 대한 명제)을 쓸 수 없습니다. 이 경우에는 소거하면 $p_1 \cdots p_r$이 가역원이 되어 [[factorization-into-irreducibles|기약원 분해]]의 (2)에 어긋나므로 일어나지 않습니다.
:::

:::check[(2)의 증명에서 $c$가 가역원일 때 $\beta$를 길이 $2$인 열 $p, c$로 잡으면 무엇이 잘못되는가?]
$c$가 가역원이면 기약원이 아니므로 열 $p, c$는 기약원의 열이 아니고, 따라서 $pc$의 기약원 분해가 아닙니다. 그래서 유일 인수분해 정역의 (ii)를 쓸 수 없습니다. 증명은 이 경우 기약원 $pc$ 하나로 된 열을 $\beta$로 잡습니다.
:::
