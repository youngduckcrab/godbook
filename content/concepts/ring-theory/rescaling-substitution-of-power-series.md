---
title: "q 에 cqᵏ 를 넣는 대입"
title_en: Rescaling Substitutions of Formal Power Series
aliases: ["q 를 q^k 로 바꾸기", "q 를 −q 로 바꾸기", "멱급수의 단항식 대입", "substituting cq^k for q", "rescaling substitution", "monomial substitution in a power series"]
kind: proposition
field: ring-theory
msc: ["13F25"]
level: undergrad
summary: "형식적 멱급수의 q 자리에 cq^k(k 는 1 이상)를 넣는 것을 계수로 정의한다. 이 대입은 환 준동형이고 계수별 극한, 합산 가능한 족의 합, 형식적 무한곱, 역원을 지킨다."
requires: [function, injective-surjective-bijective, prime-number, divisibility, mathematical-induction, ring, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, sum-over-a-finite-set-in-an-abelian-group, field, polynomial-ring, evaluation-homomorphism, formal-power-series, invertible-formal-power-series, coefficientwise-limit, summable-family-of-power-series, formal-infinite-product]
proof: full
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "3.5 Substitution and evaluation of power series, 3.5.1, pp. 73–78, Definition 3.5.1, p. 75; 3.5.2, Proposition 3.5.4, pp. 78–79; 3.11 Infinite products, Proposition 3.11.36, p. 165; 3.13 Limits of FPSs, Proposition 3.13.12, pp. 187–188; 4.3.2, Lemma 4.3.3, p. 230"
    checked: original
    note: "출처는 상수항이 0 인 아무 멱급수 g 를 f 에 넣은 f[g] 를 정의하고 합, 곱, 역원, 합성, 합산 가능한 족의 합을 지킨다는 것을 Proposition 3.5.4 로, 무한곱을 지킨다는 것을 Proposition 3.11.36 으로 진술한다. 이 항목은 g = cq^k 인 경우만 다루고, 계수를 바로 셀 수 있으므로 증명이 짧다. 2x 를 넣는 예가 출처 74쪽에 있다. 대입이 계수별 극한을 지킨다는 것은 Proposition 3.13.12 이다. 반례 '$k = 0$을 허락할 수 없는 까닭'의 급수와 1 은 출처가 73쪽에서 드는 것과 같다. 첫 확인 질문은 Lemma 4.3.3 의 진술이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$R$이 단위원을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 형식적 멱급수환 $R[[{q}]]$, 계수 $\operatorname{coef}_n$, 이름 $\sum_{n \ge 0} a_n q^n$은 [[formal-power-series|형식적 멱급수환]]의 것이고(부정원을 $q$로 쓴다), 계수별 극한과 옮긴 멱급수 $f^{\varphi}$는 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 것이다. $c \in R$이고 $k \ge 1$인 정수라 하자.

$f \in R[[{q}]]$에 대하여 $f(cq^k)$를 다음 계수를 갖는 형식적 멱급수로 정한다. $n \ge 0$이면
$$
\operatorname{coef}_{kn}\bigl( f(cq^k) \bigr) = c^n \operatorname{coef}_n(f)
$$
이고, $k$로 나누어떨어지지 않는 $m \ge 0$에서는 $\operatorname{coef}_m\bigl( f(cq^k) \bigr) = 0$이다. $f = \sum_{n \ge 0} a_n q^n$이면
$$
f(cq^k) = \sum_{n \ge 0} a_n c^n q^{kn}
$$
이고, 오른쪽은 [[summable-family-of-power-series|합산 가능한 족]] $(a_n (cq^k)^n)_{n \ge 0}$의 합이다. $f(cq^k)$를 $f$의 $q$에 $cq^k$를 **넣은** 멱급수라 한다. $c = 1$, $c = -1$이면 $f(q^k)$, $f(-q^k)$로 쓴다. $f(q) = f$이다.

다음이 성립한다. $f, g \in R[[{q}]]$이다.

1. (환 준동형) $f$에 $f(cq^k)$를 대응시키는 함수 $R[[{q}]] \to R[[{q}]]$는 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이다. 상수급수 $r$은 $r$로, $q$는 $cq^k$로 보낸다.
2. (극한, 합, 곱, 역원) $f$와 $g$의 계수가 $N$차까지 같으면 $f(cq^k)$와 $g(cq^k)$의 계수도 $N$차까지 같다. 따라서 다음이 성립한다.
   - (i) $\lim_{j \to \infty} f_j = f$이면 $\lim_{j \to \infty} f_j(cq^k) = f(cq^k)$이다.
   - (ii) $(f_i)_{i \in I}$가 합산 가능하면 $(f_i(cq^k))_{i \in I}$도 합산 가능하고, $s = \sum_{i \in I} f_i$에 대하여 $s(cq^k) = \sum_{i \in I} f_i(cq^k)$이다.
   - (iii) $(a_i)_{i \in I}$가 [[formal-infinite-product|곱할 수 있는 족]]이면 $(a_i(cq^k))_{i \in I}$도 그렇고, $P = \prod_{i \in I} a_i$에 대하여 $P(cq^k) = \prod_{i \in I} a_i(cq^k)$이다.
   - (iv) $f$가 가역이면 $f(cq^k)$도 가역이고 그 역원은 $f^{-1}(cq^k)$이다. 특히 $1 - cq^k$는 가역이고 $(1 - cq^k)^{-1} = \sum_{n \ge 0} c^n q^{kn}$이다.
3. (단사) $c$가 $R$의 [[field|가역원]]이면 (1)의 함수는 단사이다. $c = 1$일 때 그 상은 $k$로 나누어떨어지지 않는 모든 $m \ge 0$에서 $m$차 계수가 $0$인 형식적 멱급수 전체이다.
4. (거듭 넣기) $d \in R$이고 $l \ge 1$인 정수이면, $h = f(cq^k)$에 대하여 $h(dq^l) = f(c d^k q^{kl})$이다. 특히 $f(-q)$의 $q$에 $-q$를 넣으면 $f$이다.
5. (다항식) $f$가 $R[q]$의 원소이면, $f(cq^k)$는 [[evaluation-homomorphism|대입 준동형]]의 (6)에서 $S = R[q]$, $\varphi$를 상수 다항식을 대응시키는 함수, $s = cq^k$로 두고 정한 다항식과 같다.
6. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 환 준동형이면 $h = f(cq^k)$에 대하여 $h^{\varphi} = f^{\varphi}(\varphi(c) q^k)$이다.
:::

:::english
Let $R$ be a commutative ring with unity (in the sense of the entry on rings). The ring $R[[{q}]]$, the coefficients $\operatorname{coef}_n$ and the name $\sum_{n \ge 0} a_n q^n$ are as in the entry on formal power series (with the indeterminate written $q$); coefficientwise limits and transported series $f^{\varphi}$ are as in the entry on coefficientwise limits. Let $c \in R$ and let $k \ge 1$ be an integer.

For $f \in R[[{q}]]$ let $f(cq^k)$ be the formal power series with the following coefficients. For $n \ge 0$,
$$
\operatorname{coef}_{kn}\bigl( f(cq^k) \bigr) = c^n \operatorname{coef}_n(f),
$$
and $\operatorname{coef}_m\bigl( f(cq^k) \bigr) = 0$ for every $m \ge 0$ not divisible by $k$. If $f = \sum_{n \ge 0} a_n q^n$, then
$$
f(cq^k) = \sum_{n \ge 0} a_n c^n q^{kn},
$$
and the right-hand side is the sum of the summable family $(a_n (cq^k)^n)_{n \ge 0}$. We call $f(cq^k)$ the power series obtained by **substituting** $cq^k$ for $q$ in $f$. For $c = 1$ and $c = -1$ we write $f(q^k)$ and $f(-q^k)$. We have $f(q) = f$.

The following hold for $f, g \in R[[{q}]]$.

1. (Ring homomorphism) The function $R[[{q}]] \to R[[{q}]]$ sending $f$ to $f(cq^k)$ is a ring homomorphism sending $1$ to $1$. It sends the constant series $r$ to $r$ and $q$ to $cq^k$.
2. (Limits, sums, products, inverses) If the coefficients of $f$ and $g$ agree up to degree $N$, so do those of $f(cq^k)$ and $g(cq^k)$. Hence the following hold.
   - (i) If $\lim_{j \to \infty} f_j = f$, then $\lim_{j \to \infty} f_j(cq^k) = f(cq^k)$.
   - (ii) If $(f_i)_{i \in I}$ is summable, so is $(f_i(cq^k))_{i \in I}$, and $s(cq^k) = \sum_{i \in I} f_i(cq^k)$ for $s = \sum_{i \in I} f_i$.
   - (iii) If $(a_i)_{i \in I}$ is a multipliable family, so is $(a_i(cq^k))_{i \in I}$, and $P(cq^k) = \prod_{i \in I} a_i(cq^k)$ for $P = \prod_{i \in I} a_i$.
   - (iv) If $f$ is a unit, so is $f(cq^k)$, with inverse $f^{-1}(cq^k)$. In particular $1 - cq^k$ is a unit and $(1 - cq^k)^{-1} = \sum_{n \ge 0} c^n q^{kn}$.
3. (Injectivity) If $c$ is a unit of $R$, the function in (1) is injective. For $c = 1$ its image is the set of all formal power series whose coefficient of degree $m$ is $0$ for every $m \ge 0$ not divisible by $k$.
4. (Repeated substitution) If $d \in R$ and $l \ge 1$ is an integer, then $h(dq^l) = f(c d^k q^{kl})$ for $h = f(cq^k)$. In particular, substituting $-q$ for $q$ in $f(-q)$ gives $f$.
5. (Polynomials) If $f$ is an element of $R[q]$, then $f(cq^k)$ equals the polynomial defined in (6) of the entry on evaluation homomorphisms with $S = R[q]$, $\varphi$ the function giving constant polynomials, and $s = cq^k$.
6. (Transporting coefficients) If $S$ is a commutative ring with unity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $h^{\varphi} = f^{\varphi}(\varphi(c) q^k)$ for $h = f(cq^k)$.
:::

## 직관

$f = 1 + 2q + 3q^2 + \cdots$의 $q$ 자리에 $q^2$을 넣으면 $1 + 2q^2 + 3q^4 + \cdots$입니다. 계수들은 그대로이고 자리만 두 배로 벌어집니다. $-q$를 넣으면 자리는 그대로이고 홀수 차수의 부호만 바뀝니다. 둘을 합친 것이 $cq^k$를 넣는 일입니다.

형식적 멱급수의 $q$는 수가 아니라서 아무것이나 넣을 수는 없습니다. $q$ 자리에 $1$을 넣으면 계수를 모두 더해야 하는데 이 합은 일반적으로 뜻이 없습니다. 그래서 $k \ge 1$이라는 조건이 필요합니다. $cq^k$를 넣을 때에는 $n$번째 계수가 $kn$차 자리로 가므로 한 자리에 두 계수가 겹치지 않습니다.

이 대입은 한 등식에서 다른 등식을 얻는 데 씁니다. $q$에 대한 등식 하나가 있으면 (1)과 (2)에 의해 양쪽에 $q^2$이나 $-q$를 넣은 등식도 성립합니다. 무한합과 무한곱이 들어 있어도 됩니다.

## 증명

:::idea
모든 것을 계수로 확인한다. $f(cq^k)$에서 $0$이 아닐 수 있는 계수는 $k$의 배수 자리에만 있고, 곱의 $kn$차 계수를 셀 때에도 $k$의 배수끼리만 만난다.
:::

:::hint
(1)에서 $i + j = m$이고 $i$와 $j$가 둘 다 $k$의 배수이면 $m$도 $k$의 배수이다.
:::

:::proof
"멱급수환의 (n)"은 [[formal-power-series|형식적 멱급수환]]의 (n)이다. $f = \sum_{n \ge 0} a_n q^n$, $g = \sum_{n \ge 0} b_n q^n$이라 하자. 멱급수환의 (4)에 의해 $a_n (cq^k)^n = a_n c^n q^{kn}$의 $m$차 계수는 $m = kn$이면 $a_n c^n$, 아니면 $0$이다. $k \ge 1$이므로 $kn = m$인 $n$은 많아야 하나이고, [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (ii)에 의해 이 족은 합산 가능하며 합은 $f(cq^k)$이다. $c = 1$, $k = 1$이면 계수가 그대로이므로 $f(q) = f$이다.

**1의 증명.** 덧셈은 계수마다 분배법칙으로 성립한다. 상수급수와 $q$의 상은 정의에서 바로 나온다. 곱을 보자. $m \ge 0$이면
$$
\begin{aligned}
&\operatorname{coef}_m\bigl( f(cq^k)\, g(cq^k) \bigr) \\
&\quad = \sum_{i=0}^{m} \operatorname{coef}_i(f(cq^k)) \\
&\qquad\quad \cdot \operatorname{coef}_{m-i}(g(cq^k))
\end{aligned}
$$
이다. $i$와 $m - i$가 둘 다 $k$의 배수인 항만 $0$이 아닐 수 있다. $m$이 $k$의 배수가 아니면 그런 $i$가 없으므로 합은 $0$이다. $m = kn$이면 $i = ks$($0 \le s \le n$)인 항만 남기고([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (3), (7)의 (iii)) 합은
$$
\begin{aligned}
\sum_{s=0}^{n} a_s c^s\, b_{n-s} c^{n-s} &= c^n \sum_{s=0}^{n} a_s b_{n-s} \\
&= c^n \operatorname{coef}_n(fg)
\end{aligned}
$$
이다. 지수법칙은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)이다. 두 경우 모두 $(fg)(cq^k)$의 $m$차 계수와 같다.

**2의 증명.** $kn \le N$이면 $n \le N$이므로 $N$차까지의 계수가 같다는 첫 문장이 성립한다. (i) [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (2)와 첫 문장에서 나온다. (ii) $N \ge 0$이라 하고 합산 가능의 판정([[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (2)의 (i))의 유한집합 $E$를 잡자. $i \notin E$이면 $f_i$와 $0$의 계수가 $N$차까지 같으므로 $f_i(cq^k)$와 $0$도 그렇다. 따라서 $(f_i(cq^k))$는 합산 가능하고, 같은 $E$에 대하여 $s(cq^k)$, $\bigl(\sum_{i \in E} f_i\bigr)(cq^k) = \sum_{i \in E} f_i(cq^k)$, $\sum_{i \in I} f_i(cq^k)$의 계수가 $N$차까지 같다. 가운데 등호는 (1)과 유한집합 위의 합의 (5)의 (i)이다. $N$은 임의이므로 등식을 얻는다. (iii) (ii)를 $a_i - 1$에 쓰면 $(a_i(cq^k))$는 곱할 수 있고, $N$차까지 통하는 $E$는 새 족에도 통한다. 합을 곱으로 바꾸어 같은 논법을 쓴다. (iv) (1)에 의해 $f(cq^k)\, f^{-1}(cq^k) = 1$이다. 특히 $f = 1 - q$로 두고 [[invertible-formal-power-series|형식적 멱급수의 역원]]의 (3)의 (ii)를 쓴다.

**3의 증명.** $f(cq^k) = 0$이면 모든 $n$에서 $c^n a_n = 0$이고, $c^n$이 가역이므로 $a_n = 0$이다. 덧셈을 지키는 함수의 핵이 $0$뿐이므로 단사이다($f(cq^k) = g(cq^k)$이면 $(f - g)(cq^k) = 0$이다). $c = 1$일 때 상의 원소는 조건을 만족한다. 거꾸로 $h$가 조건을 만족하면 $f = \sum_{n \ge 0} \operatorname{coef}_{kn}(h)\, q^n$에 대하여 $f(q^k) = h$이다.

**4의 증명.** $h$의 $m$차 계수는 $m = kn$이면 $a_n c^n$이고 $m$이 $k$의 배수가 아니면 $0$이다. 따라서 $h(dq^l)$의 계수는 $lkn$차에서 $a_n c^n d^{kn} = a_n (c d^k)^n$이고 $kl$의 배수가 아닌 차수에서 $0$이다. 이것은 $f(c d^k q^{kl})$의 계수이다. $c = d = -1$, $k = l = 1$이면 $cd^k = 1$이다.

**5의 증명.** $n > N$에서 $a_n = 0$이면 두 쪽 모두 $\sum_{n=0}^{N} a_n (cq^k)^n$이다. $f(cq^k)$ 쪽은 [[summable-family-of-power-series|합산 가능한 멱급수의 족]]의 (3)의 (ii)와 (1)이다.

**6의 증명.** $h^{\varphi}$의 $kn$차 계수는 $\varphi(c^n a_n) = \varphi(c)^n \varphi(a_n)$이고 $k$의 배수가 아닌 차수의 계수는 $\varphi(0) = 0$이다.
:::

## 예시와 반례

:::example[짝수 차수와 홀수 차수로 나누기]
$f = \sum_{n \ge 0} a_n q^n$이면 $f(-q) = \sum_{n \ge 0} (-1)^n a_n q^n$입니다. 따라서 $f + f(-q) = 2 \sum_{m \ge 0} a_{2m} q^{2m}$이고 $f - f(-q) = 2 \sum_{m \ge 0} a_{2m+1} q^{2m+1}$입니다. $f = (1 - q)^{-1}$이면 $f(-q) = (1 + q)^{-1}$이고, 첫째 등식은 $(1 - q)^{-1} + (1 + q)^{-1} = 2 (1 - q^2)^{-1}$입니다.
:::

:::example[무한곱에 $-q$ 넣기]
$P = \prod_{n \ge 1} (1 - q^n)$이라 합시다. (2)의 (iii)에 의해 $P(-q) = \prod_{n \ge 1} (1 - (-1)^n q^n)$입니다. $n$이 짝수인 인수는 $1 - q^n$ 그대로이고 $n$이 홀수인 인수는 $1 + q^n$이 됩니다. $P(q^3) = \prod_{n \ge 1} (1 - q^{3n})$입니다.
:::

:::counterexample[단사가 아닌 대입]
$R = \mathbb{Z}_4$, $c = [2]$, $k = 1$이라 합시다. $f = q^2$이면 $f(cq) = [4] q^2 = 0$이지만 $f \ne 0$입니다. $c$가 가역원이 아니면 (3)의 결론이 성립하지 않을 수 있습니다. $c = 0$이면 $f(0 \cdot q^k)$는 $f$의 상수항입니다.
:::

:::counterexample[$k = 0$을 허락할 수 없는 까닭]
$R = \mathbb{Z}$이고 $f = \sum_{n \ge 0} q^n$이라 합시다. $q$ 자리에 $q^0 = 1$을 넣으려면 $1$을 무한히 많이 더해야 하고, 족 $(1)_{n \ge 0}$은 합산 가능하지 않습니다. $f$가 다항식일 때에만 유한 합이 되어 [[evaluation-homomorphism|대입 준동형]]으로 뜻을 갖습니다. $1$에서의 값이 필요할 때에는 다항식의 등식에서 먼저 값을 구해야 합니다.
:::

## 확인 질문

:::check[$f(q^2) = g(q^2)$이면 $f = g$인가?]
그렇습니다. $c = 1$은 가역원이므로 (3)에 의해 $q$에 $q^2$을 넣는 함수는 단사입니다. 그래서 $q^2$에 대한 등식을 증명한 뒤 $q$에 대한 등식을 얻을 수 있습니다.
:::

:::check[$f(-q^2)$과, $f(-q)$의 $q$에 $q^2$을 넣은 것은 같은가?]
같습니다. (4)를 $c = -1$, $k = 1$, $d = 1$, $l = 2$에 쓰면 $f(-1 \cdot 1 \cdot q^2)$입니다. 그러나 $f(q^2)$의 $q$에 $-q$를 넣으면 $c = 1$, $k = 2$, $d = -1$이므로 $f((-1)^2 q^2) = f(q^2)$이 됩니다. 넣는 순서에 따라 결과가 다릅니다.
:::
