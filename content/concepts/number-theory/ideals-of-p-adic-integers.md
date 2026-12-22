---
title: p진 정수환의 아이디얼
title_en: Ideals of the Ring of p-adic Integers
aliases: [p진 정수환은 주 아이디얼 정역이다, p진 정수의 나누어떨어짐, p진 정수환의 기약원, ideals of the p-adic integers]
kind: theorem
field: number-theory
msc: ["11S99", "13F10"]
level: undergrad
summary: p진 정수환의 아이디얼은 영 아이디얼과, p 의 0 이상인 거듭제곱이 하나씩 만드는 주 아이디얼뿐이다. 극대 아이디얼은 p 의 배수 전체 하나이고, 기약원은 p 에 가역원을 곱한 것뿐이다. p 의 n제곱의 배수로 나눈 몫환은 법 pⁿ 의 정수의 환과 동형이다.
requires: [prime-number, well-ordering-principle, integers-modulo-n, ring-homomorphism, integral-domain, field, ideal, quotient-ring, first-isomorphism-theorem-for-rings, maximal-and-prime-ideals, divisibility-in-integral-domains, principal-ideal-domain, absolute-value-on-a-field, p-adic-numbers, p-adic-integers]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.2절 Second definition: projective limits, Proposition 1.1 의 증명 (b)와 그 뒤의 문단 (p.6); 1.1.3절 Valuation and norm 의 마지막 문단 (p.7)"
    checked: original
    note: "출처는 0 이 아닌 p진 정수가 p 의 거듭제곱과 가역원의 곱이라는 것을 보이고, 가역원이 아닌 원소 전체가 법 p 로 줄이는 사상의 핵이라는 것에서 p진 정수환이 국소환이고 그 핵이 극대 아이디얼이라고 적는다. (3)의 (ii)의 내용이다. 이 극대 아이디얼은 1.1.3절에서 열린 단위 공으로 다시 나온다."
  - ref: semmes-p-adic-numbers
    loc: "p.6–7, 식 (40)–(43)과 그 앞뒤"
    checked: original
    note: "출처는 p 의 j제곱의 배수 전체가 p진 정수환의 아이디얼이라는 것과, 정수의 환을 법 pʲ 로 나눈 몫환에서 p진 정수환을 pʲ 의 배수 전체로 나눈 몫환으로 가는 사상 (43)이 동형이라는 것을 적는다. (5)의 (i)은 이 동형의 역함수를 준다."
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case 의 첫 두 문단과 Lemma 15.1.1 (p.157–158)"
    checked: original
    note: "출처는 완비화의 정수환에서 절댓값이 1 보다 작은 원소 전체가 원소 하나로 생성되는 극대 아이디얼이고, 그것으로 나눈 몫환이 완비화하기 전의 몫환과 동형이라는 것을 증명한다. 유리수체의 p진 절댓값에 쓰면 (3)의 (ii)와 (5)의 (i)의 n = 1 인 경우이다. 출처는 잉여류체가 유한체인 여러 체를 한꺼번에 다루고, 유리수체의 p진 절댓값을 그 예로 든다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/PadicIntegers.lean:526 (maximalIdeal_eq_span_p), :534 (prime_p), :539 (irreducible_p), :546 (ideal_eq_span_pow_p)"
    checked: original
    note: "차례로 극대 아이디얼이 p 로 생성된다는 것, p 가 소원이고 기약원이라는 것, 영 아이디얼이 아닌 아이디얼이 p 의 거듭제곱 하나로 생성된다는 것이다. 마지막 것이 (1)의 앞부분이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$와 $p^n\widehat{\mathbb{Z}}_p$, 가역원의 군 $\widehat{\mathbb{Z}}_p^{\times}$, 법 $p^n$으로 줄이는 사상 $\operatorname{red}_n$은 [[p-adic-integers|p진 정수환]]의 것이고, $|\cdot|_p$와 $p$의 지수는 [[p-adic-numbers|p진수체]]의 것이다. 아이디얼과 주 아이디얼은 [[ideal|아이디얼]], 극대 아이디얼과 소 아이디얼은 [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]], 나누어떨어짐과 연관원과 기약원은 [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 것이다. 이 항목에서 나누어떨어짐 $x \mid y$는 언제나 환 $\widehat{\mathbb{Z}}_p$에서의 것이다.

1. (아이디얼의 목록) $I$가 $\widehat{\mathbb{Z}}_p$의 아이디얼이고 $I \ne \{0\}$이면, $I = p^n\widehat{\mathbb{Z}}_p$인 정수 $n \ge 0$이 정확히 하나 있다. 이 $n$은 $I$의 $0$이 아닌 원소에서 $p$의 지수 가운데 가장 작은 것이다. 따라서 $\widehat{\mathbb{Z}}_p$의 아이디얼은 $\{0\}$과 $p^n\widehat{\mathbb{Z}}_p$($n \ge 0$)뿐이고, 이것들은 서로 다르다.
2. (나누어떨어짐) $x, y \in \widehat{\mathbb{Z}}_p$라 하자.
   - (i) $x \ne 0$이고 $x$에서 $p$의 지수가 $k$이면 $x\widehat{\mathbb{Z}}_p = p^k\widehat{\mathbb{Z}}_p$이다.
   - (ii) $x \mid y$인 것은 정확히 $|y|_p \le |x|_p$일 때이다. 특히 $x \mid y$이거나 $y \mid x$이다.
   - (iii) $x$와 $y$가 연관원인 것은 정확히 $|x|_p = |y|_p$일 때이다.
3. (주 아이디얼 정역)
   - (i) $\widehat{\mathbb{Z}}_p$는 [[principal-ideal-domain|주 아이디얼 정역]]이고 체가 아니다.
   - (ii) $\widehat{\mathbb{Z}}_p$의 극대 아이디얼은 $p\widehat{\mathbb{Z}}_p$ 하나뿐이다.
   - (iii) $\widehat{\mathbb{Z}}_p$의 소 아이디얼은 $\{0\}$과 $p\widehat{\mathbb{Z}}_p$ 둘뿐이다.
4. (기약원) $\widehat{\mathbb{Z}}_p$의 기약원은 $pu$($u \in \widehat{\mathbb{Z}}_p^{\times}$) 꼴의 원소이고 이것뿐이다. 곧 $x \in \widehat{\mathbb{Z}}_p$가 기약원인 것은 정확히 $|x|_p = 1/p$일 때이다.
5. (몫환)
   - (i) $n$이 자연수이면, $x + p^n\widehat{\mathbb{Z}}_p$에 $\operatorname{red}_n(x)$를 대응시키는 함수는 몫환 $\widehat{\mathbb{Z}}_p/p^n\widehat{\mathbb{Z}}_p$에서 $\mathbb{Z}_{p^n}$으로의 환 동형사상이다. 특히 이 몫환의 원소는 $p^n$개이고, $n = 1$이면 몫환은 체 $\mathbb{Z}_p$와 동형이다.
   - (ii) $n = 0$이면 $p^0\widehat{\mathbb{Z}}_p = \widehat{\mathbb{Z}}_p$이고 몫환은 영환이다.
:::

:::english
Let $p$ be a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers, the sets $p^n\widehat{\mathbb{Z}}_p$, the group of units $\widehat{\mathbb{Z}}_p^{\times}$ and the reduction maps $\operatorname{red}_n$ modulo $p^n$ are as before, and so are $|\cdot|_p$ and the exponent of $p$. Ideals, principal ideals, maximal and prime ideals, divisibility, associates and irreducible elements have their usual meaning. In this entry $x \mid y$ always means divisibility in the ring $\widehat{\mathbb{Z}}_p$.

1. (List of ideals) If $I$ is an ideal of $\widehat{\mathbb{Z}}_p$ and $I \ne \{0\}$, then there is exactly one integer $n \ge 0$ with $I = p^n\widehat{\mathbb{Z}}_p$. This $n$ is the least of the exponents of $p$ in the nonzero elements of $I$. Hence the ideals of $\widehat{\mathbb{Z}}_p$ are $\{0\}$ and the $p^n\widehat{\mathbb{Z}}_p$ with $n \ge 0$, and these are pairwise distinct.
2. (Divisibility) Let $x, y \in \widehat{\mathbb{Z}}_p$.
   - (i) If $x \ne 0$ and the exponent of $p$ in $x$ is $k$, then $x\widehat{\mathbb{Z}}_p = p^k\widehat{\mathbb{Z}}_p$.
   - (ii) $x \mid y$ if and only if $|y|_p \le |x|_p$. In particular $x \mid y$ or $y \mid x$.
   - (iii) $x$ and $y$ are associates if and only if $|x|_p = |y|_p$.
3. (Principal ideal domain)
   - (i) $\widehat{\mathbb{Z}}_p$ is a principal ideal domain and is not a field.
   - (ii) $p\widehat{\mathbb{Z}}_p$ is the only maximal ideal of $\widehat{\mathbb{Z}}_p$.
   - (iii) The prime ideals of $\widehat{\mathbb{Z}}_p$ are exactly the two ideals $\{0\}$ and $p\widehat{\mathbb{Z}}_p$.
4. (Irreducible elements) The irreducible elements of $\widehat{\mathbb{Z}}_p$ are exactly the elements $pu$ with $u \in \widehat{\mathbb{Z}}_p^{\times}$. That is, $x \in \widehat{\mathbb{Z}}_p$ is irreducible if and only if $|x|_p = 1/p$.
5. (Quotient rings)
   - (i) If $n$ is a positive integer, then sending $x + p^n\widehat{\mathbb{Z}}_p$ to $\operatorname{red}_n(x)$ is a ring isomorphism from the quotient ring $\widehat{\mathbb{Z}}_p/p^n\widehat{\mathbb{Z}}_p$ to $\mathbb{Z}_{p^n}$. In particular this quotient ring has $p^n$ elements, and for $n = 1$ it is isomorphic to the field $\mathbb{Z}_p$.
   - (ii) If $n = 0$, then $p^0\widehat{\mathbb{Z}}_p = \widehat{\mathbb{Z}}_p$ and the quotient ring is the zero ring.
:::

## 직관

$p$진 정수환에서는 $p$로 나누어떨어지지 않는 원소가 모두 가역원입니다. 그래서 나누어떨어짐을 따질 때 가역원 부분은 아무 구실을 하지 않고, $p$가 몇 번 들어 있는지만 남습니다. 소수가 $2, 3, 5, \dots$로 끝없이 있는 $\mathbb{Z}$와 달리 이 환에는 소수가 사실상 $p$ 하나뿐입니다.

아이디얼도 마찬가지입니다. 아이디얼 안에서 $p$가 가장 적게 들어 있는 원소를 하나 찾으면, 나머지 원소는 모두 그 원소의 배수입니다. 이 때문에 아이디얼들은
$$
\widehat{\mathbb{Z}}_p \supseteq p\widehat{\mathbb{Z}}_p \supseteq p^2\widehat{\mathbb{Z}}_p \supseteq \cdots
$$
로 한 줄로 늘어서고, 맨 아래에 $\{0\}$이 있습니다. 두 원소를 아무렇게나 골라도 한쪽이 다른 쪽을 나눕니다. $\mathbb{Z}$에서 $2$와 $3$이 서로를 나누지 못하는 것과 견주어 봅시다.

이 줄은 앞에서 본 공의 줄이기도 합니다. $p^n\widehat{\mathbb{Z}}_p$는 $0$을 중심으로 하고 반지름이 $p^{-n}$인 닫힌 공이었습니다. 대수에서 아이디얼로 나누어 몫환을 만드는 일과, 위상에서 반지름 $p^{-n}$보다 자세한 것을 보지 않는 일이 여기서는 같은 일입니다.

## 증명

:::idea
$0$이 아닌 원소를 $p^k u$ 꼴로 쓰면 가역원 $u$를 떼어 낼 수 있으므로 $p^k$만 남습니다. 지수의 최솟값은 정렬 원리가 줍니다. 나머지는 이 목록에서 읽어 냅니다.
:::

:::hint
$I \ne \{0\}$이라 하고, $I$의 $0$이 아닌 원소 가운데 $p$의 지수가 가장 작은 $x = p^n u$를 봅시다. $p^n$은 $I$의 원소일까요?
:::

:::hint
$n \ge 2$일 때 $p^n = p \cdot p^{n-1}$이라는 곱은 $p^n\widehat{\mathbb{Z}}_p$가 소 아이디얼인지에 대하여 무엇을 말해 줄까요?
:::

:::proof
[[p-adic-integers|p진 정수환]]의 (2)의 (ii)에 의해 $0$이 아닌 $x \in \widehat{\mathbb{Z}}_p$는 $x = p^k u$로 쓸 수 있다. 여기서 $k \ge 0$은 $x$에서 $p$의 지수이고 $u \in \widehat{\mathbb{Z}}_p^{\times}$이며 $|x|_p = p^{-k}$이다. 또 같은 항목의 (3)의 (i)에 의해 $y \in p^k\widehat{\mathbb{Z}}_p$인 것은 정확히 $|y|_p \le p^{-k}$일 때이다.

**(1).** $I \ne \{0\}$이므로 $I$의 $0$이 아닌 원소에서 $p$의 지수 전체의 집합은 공집합이 아니고, 그 원소는 모두 $0$ 이상이다. [[well-ordering-principle|정렬 원리]]의 (3)에 의해 최소 원소 $n$이 있다. $x = p^n u$가 $I$의 원소이고 $u$가 가역원이라 하면 $p^n = xu^{-1} \in I$이다. 따라서 $p^n\widehat{\mathbb{Z}}_p \subseteq I$이다([[ideal|아이디얼]]의 (6)의 (ii)). 거꾸로 $y \in I$라 하자. $y = 0$이면 $y \in p^n\widehat{\mathbb{Z}}_p$이다. $y \ne 0$이고 $p$의 지수가 $m$이면 $m \ge n$이므로 $|y|_p = p^{-m} \le p^{-n}$이고 $y \in p^n\widehat{\mathbb{Z}}_p$이다. 따라서 $I = p^n\widehat{\mathbb{Z}}_p$이다.

$n$은 하나뿐이다. $m, n \ge 0$이고 $p^m\widehat{\mathbb{Z}}_p = p^n\widehat{\mathbb{Z}}_p$이면 $p^m \in p^n\widehat{\mathbb{Z}}_p$에서 $p^{-m} \le p^{-n}$, 곧 $m \ge n$이고, 바꾸어 말하면 $n \ge m$이기도 하다. $p^n \ne 0$이므로 $p^n\widehat{\mathbb{Z}}_p \ne \{0\}$이다. 거꾸로 $\{0\}$과 $p^n\widehat{\mathbb{Z}}_p$($n \ge 0$)는 모두 아이디얼이다([[ideal|아이디얼]]의 (3)과 [[p-adic-integers|p진 정수환]]의 (3)의 (iii)).

**(2).** (i) $x = p^k u$이고 $u$가 가역원이므로 $x$와 $p^k$은 연관원이다. [[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)에 의해 $x\widehat{\mathbb{Z}}_p = p^k\widehat{\mathbb{Z}}_p$이다.

(ii) $x \mid y$인 것은 $y \in x\widehat{\mathbb{Z}}_p$인 것이다(같은 항목의 (1)). $x \ne 0$이면 (i)에 의해 이것은 $y \in p^k\widehat{\mathbb{Z}}_p$, 곧 $|y|_p \le p^{-k} = |x|_p$라는 말이다. $x = 0$이면 $x \mid y$인 것은 $y = 0$인 것이고, 이것은 $|y|_p \le 0 = |x|_p$라는 말이다. 두 실수 $|x|_p$, $|y|_p$ 가운데 하나는 다른 하나 이하이므로 마지막 문장이 나온다.

(iii) 정역에서 $x$와 $y$가 연관원인 것은 $x \mid y$이고 $y \mid x$인 것이다([[divisibility-in-integral-domains|정역의 나누어떨어짐과 기약원]]의 (2)). (ii)를 두 번 쓴다.

**(3).** (i) $\widehat{\mathbb{Z}}_p$는 정역이고([[p-adic-integers|p진 정수환]]의 (1)의 (i)), $\{0\} = 0\widehat{\mathbb{Z}}_p$이므로 (1)에 의해 모든 아이디얼이 주 아이디얼이다. $p \ne 0$이고 $|p|_p = 1/p \ne 1$이므로 $p$는 가역원이 아니다. 따라서 체가 아니다.

(ii) $p\widehat{\mathbb{Z}}_p$는 $1$을 원소로 갖지 않으므로 진아이디얼이다. 진아이디얼은 (1)에 의해 $\{0\}$이거나 $n \ge 1$인 $p^n\widehat{\mathbb{Z}}_p$이고, 이것들은 모두 $p\widehat{\mathbb{Z}}_p$에 포함된다([[p-adic-integers|p진 정수환]]의 (3)의 (ii)). 따라서 $p\widehat{\mathbb{Z}}_p$를 포함하는 아이디얼은 $p\widehat{\mathbb{Z}}_p$ 자신과 $\widehat{\mathbb{Z}}_p$뿐이어서 $p\widehat{\mathbb{Z}}_p$는 극대 아이디얼이다. $M$이 극대 아이디얼이면 $M \subseteq p\widehat{\mathbb{Z}}_p$이고 $p\widehat{\mathbb{Z}}_p \ne \widehat{\mathbb{Z}}_p$이므로 $M = p\widehat{\mathbb{Z}}_p$이다.

(iii) $\{0\}$은 정역의 소 아이디얼이고, $p\widehat{\mathbb{Z}}_p$는 극대 아이디얼이므로 소 아이디얼이다([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (6)과 (4)). $n \ge 2$이면 $p \cdot p^{n-1} = p^n \in p^n\widehat{\mathbb{Z}}_p$이지만, $|p|_p = p^{-1} > p^{-n}$이고 $|p^{n-1}|_p = p^{-(n-1)} > p^{-n}$이므로 $p$도 $p^{n-1}$도 $p^n\widehat{\mathbb{Z}}_p$의 원소가 아니다. 따라서 $p^n\widehat{\mathbb{Z}}_p$는 소 아이디얼이 아니다. $n = 0$이면 진아이디얼이 아니다.

**(4).** [[principal-ideal-domain|주 아이디얼 정역]]의 (5)에 의해, $x \ne 0$이 기약원인 것은 정확히 $x\widehat{\mathbb{Z}}_p$가 극대 아이디얼일 때이다. (2)의 (i)과 (3)의 (ii)에 의해 이것은 $p^k\widehat{\mathbb{Z}}_p = p\widehat{\mathbb{Z}}_p$, 곧 $k = 1$이라는 말이고, $x = pu$인 가역원 $u$가 있다는 말이다. $0$은 기약원이 아니고 $|0|_p = 0 \ne 1/p$이다.

**(5).** (i) $\operatorname{red}_n : \widehat{\mathbb{Z}}_p \to \mathbb{Z}_{p^n}$은 전사인 환 준동형이고 핵이 $p^n\widehat{\mathbb{Z}}_p$이다([[p-adic-integers|p진 정수환]]의 (5)의 (ii)). [[first-isomorphism-theorem-for-rings|환의 제1 동형 정리]]의 (3)을 쓴다. $\mathbb{Z}_{p^n}$의 원소는 $p^n$개이다([[integers-modulo-n|법 n의 정수]]). $p\widehat{\mathbb{Z}}_p$가 극대 아이디얼이므로 $n = 1$일 때의 몫환은 체이고([[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)), 이것과 동형인 $\mathbb{Z}_p$도 체이다. (ii) $p^0 = 1$이고, $R/R$은 영환이다([[quotient-ring|몫환]]의 (4)의 (iii)).
:::

## 예시와 반례

:::example[12 와 90 이 만드는 아이디얼]
$12 = 2^2 \cdot 3$이고 $90 = 2 \cdot 3^2 \cdot 5$입니다. 같은 두 정수가 만드는 주 아이디얼이 $p$에 따라 이렇게 달라집니다.

- $p = 2$: $12\widehat{\mathbb{Z}}_2 = 4\widehat{\mathbb{Z}}_2$이고 $90\widehat{\mathbb{Z}}_2 = 2\widehat{\mathbb{Z}}_2$입니다. 그래서 $90 \mid 12$입니다.
- $p = 3$: $12\widehat{\mathbb{Z}}_3 = 3\widehat{\mathbb{Z}}_3$이고 $90\widehat{\mathbb{Z}}_3 = 9\widehat{\mathbb{Z}}_3$입니다. 그래서 $12 \mid 90$입니다.
- $p = 7$: 두 아이디얼은 모두 $\widehat{\mathbb{Z}}_7$이고 $12$와 $90$은 연관원입니다.

$\mathbb{Z}$에서는 $12$와 $90$ 가운데 어느 쪽도 다른 쪽을 나누지 않습니다. $2$진 정수환에서 $90$이 $12$를 나눈다는 말은 $\dfrac{12}{90} = \dfrac{2}{15}$가 $2$진 정수라는 말입니다.
:::

:::counterexample[정수환 ℤ 의 아이디얼]
$\mathbb{Z}$도 주 아이디얼 정역이지만 아이디얼이 한 줄로 서지 않습니다. $2\mathbb{Z}$와 $3\mathbb{Z}$는 어느 쪽도 다른 쪽에 포함되지 않고, 둘 다 극대 아이디얼입니다. (2)의 (ii)의 마지막 문장과 (3)의 (ii)는 $\mathbb{Z}$에서 거짓입니다.
:::

:::counterexample[지수가 음수인 p 의 거듭제곱의 배수]
$n < 0$이면 $p^n\widehat{\mathbb{Z}}_p$는 $\mathbb{Q}_p$의 부분집합이지만 $\widehat{\mathbb{Z}}_p$의 아이디얼이 아닙니다. $p^n$이 $\widehat{\mathbb{Z}}_p$에 속하지 않으므로 $\widehat{\mathbb{Z}}_p$의 부분집합부터가 아닙니다. (1)에서 $n \ge 0$만 나오는 까닭입니다.
:::

## 확인 질문

:::check[6 은 $\widehat{\mathbb{Z}}_2$, $\widehat{\mathbb{Z}}_3$, $\widehat{\mathbb{Z}}_5$ 의 기약원인가?]
$|6|_2 = 1/2$이고 $|6|_3 = 1/3$이므로 (4)에 의해 $\widehat{\mathbb{Z}}_2$와 $\widehat{\mathbb{Z}}_3$에서는 기약원입니다. $\widehat{\mathbb{Z}}_2$에서 $6 = 2 \cdot 3$이라는 분해의 $3$은 가역원입니다. $\widehat{\mathbb{Z}}_5$에서는 $|6|_5 = 1$이어서 $6$이 가역원이므로 기약원이 아닙니다. $\mathbb{Z}$에서도 $6$은 기약원이 아니지만 까닭이 다릅니다. 거기서는 $2$와 $3$이 모두 가역원이 아닙니다.
:::

:::check[모든 자연수 n 에 대한 $p^n\widehat{\mathbb{Z}}_p$ 의 교집합은 어떤 아이디얼인가?]
$\{0\}$입니다. $x$가 교집합에 들면 모든 자연수 $n$에서 $x \equiv 0 \pmod{p^n}$이므로 [[p-adic-integers|p진 정수환]]의 (4)의 (iii)에 의해 $x = 0$입니다. $0$이 아닌 $x$는 지수 $k$보다 큰 $n$에서 떨어져 나갑니다.
:::
