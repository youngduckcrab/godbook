---
title: e 의 유리수 거듭제곱의 무리성
title_en: Irrationality of Rational Powers of e
aliases: [e의 거듭제곱의 무리성, e^r의 무리성, 유리수의 자연로그의 무리성, irrationality of e^r for nonzero rational r, irrationality of ln r]
kind: theorem
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 0 이 아닌 유리수 r 에서 e^r 은 무리수이고, 1 이 아닌 양의 유리수의 자연로그는 무리수이다. e^a 이 유리수라고 가정하고 다항식 X^{p−1}(X − a)^p 의 두 에르미트 합을 비교하면, 큰 소수 p 에서 0 이 아닌 정수의 절댓값이 1 보다 작아져 모순이다.
requires: [hermite-sum, exponential-estimate-for-hermite-sums, divisibility-of-hermite-sums, primes-beating-exponentials, rational-and-irrational-numbers, rational-numbers-field, arithmetic-of-irrational-numbers, laws-of-logarithm, prime-number, euclids-lemma, complex-field, modulus-of-complex-number, complex-exponential-function, exponential-function, natural-logarithm, real-power]
proof: full
sources:
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.2소절 Main construction (p.3), 2.2.3소절 Main lemma, Lemma 4 와 증명 (p.3–4)"
    checked: original
    note: "출처의 Lemma 4 는 0 이 아닌 복소수 α_i 들과 정수 γ_i, 0 이 아닌 정수 k 에 대하여 k + Σγ_i e^{α_i} = 0 이면 큰 소수 p 에서 c^{np}Σγ_iG_p(α_i) 가 정수가 아니라는 것을 X^{p−1}T^p 으로 보인다. 그 수가 정수임을 따로 확인하면 모순이 된다. α 를 자연수 a 하나로, T 를 X − a 로 두면 이 항목의 (1)의 증명과 같은 다항식이다. 출처는 적분으로, 이 항목은 에르미트 합의 어림으로 크기를 잰다."
  - ref: popescu-lindemann-weierstrass
    loc: "3절 Lindemann-Weierstrass Theorem, Corollary 3.1 (p.14)"
    checked: original
    note: "출처의 따름정리는 0 이 아닌 실수인 대수적 수 α 에서 e^α 이 무리수라는 것이고, 0 이 아닌 유리수 r 을 넣으면 이 항목의 (2)가 나온다. 출처는 정수 계수의 린데만–바이어슈트라스 정리(Theorem 3.1)에서 얻고, 이 항목은 그 정리를 쓰지 않고 정수 계수의 다항식 하나로 직접 보인다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. 수 $e$와 거듭제곱 $e^x$은 [[real-power|양수의 실수 거듭제곱]]의 것이고, 모든 실수 $x$에서 $e^x = \exp(x)$이다. 자연로그 $\ln$은 [[natural-logarithm|자연로그]]의 것이다.

1. (자연수 지수) $a$가 자연수이면 $e^a$은 무리수이다.
2. (유리수 지수) $r$이 $0$이 아닌 유리수이면 $e^r$은 무리수이다. 따라서 유리수 $r$에 대하여 $e^r$이 유리수인 것은 정확히 $r = 0$일 때이다.
3. (자연로그) $x$가 양의 유리수이고 $x \ne 1$이면 $\ln x$는 무리수이다.
:::

:::english
Rational and irrational numbers are as usual. The number $e$ and the powers $e^x$ are those of real powers of positive numbers, and $e^x = \exp(x)$ for every real number $x$. $\ln$ is the natural logarithm.

1. (Natural exponents) If $a$ is a natural number, then $e^a$ is irrational.
2. (Rational exponents) If $r$ is a nonzero rational number, then $e^r$ is irrational. Hence, for a rational number $r$, the number $e^r$ is rational exactly when $r = 0$.
3. (Natural logarithm) If $x$ is a positive rational number and $x \ne 1$, then $\ln x$ is irrational.
:::

## 직관

$e$ 자신이 무리수라는 것은 급수 $\sum 1/k!$의 부분합에 $n!$을 곱해서 알 수 있습니다. $e^2$이나 $e^3$에 같은 방법을 쓰려면 $a^k/k!$을 더해야 하는데, 분자의 $a^k$ 때문에 $n!$을 곱한 나머지가 작아지지 않습니다. $a = 2$이면 나머지의 첫 항에 $n!$을 곱한 수가 $2^{n+1}/(n + 1)$입니다.

그래서 급수를 그대로 자르는 대신 다항식 $f$를 골라 [[hermite-sum|에르미트 합]] $\mathsf{H}(f; a)$와 $\mathsf{H}(f; 0)$의 비로 $e^a$을 어림합니다. $e^a = u/v$라면 $u\,\mathsf{H}(f; 0) - v\,\mathsf{H}(f; a)$는 정수이고, 그 크기는 $p$에 대하여 $C K^p$ 꼴로 눌립니다. 한편 $f = X^{p-1}(X - a)^p$이면 이 정수는 $(p - 1)!$로 나누어떨어집니다. $0$이 아니기만 하면 절댓값이 $(p - 1)!$ 이상이어야 하므로 큰 $p$에서 모순입니다.

$0$이 아니라는 것은 두 지수가 하나 다른 데에서 나옵니다. $0$에서는 $p - 1$번, $a$에서는 $p$번 겹치므로, $(p - 1)!$로 나눈 뒤에 $\mathsf{H}(f; a)$ 쪽은 모두 $p$의 배수이고 $\mathsf{H}(f; 0)$ 쪽에는 $(-a)^p$이 남습니다.

## 증명

:::idea
(1)은 $e^a = u/v$라 가정하고 $f = X^{p-1}(X - a)^p$의 $0$과 $a$에서의 에르미트 합을 비교한다. (2)는 분모만큼 거듭제곱해 (1)로 옮기고, (3)은 (2)의 대우이다.
:::

:::hint
$v\bigl(e^a\,\mathsf{H}(f; 0) - \mathsf{H}(f; a)\bigr) = u\,\mathsf{H}(f; 0) - v\,\mathsf{H}(f; a)$의 왼쪽을 위에서, 오른쪽을 아래에서 어림한다.
:::

:::hint
오른쪽을 $(p - 1)!$로 나눈 정수는 $u(-a)^p$에 $p$의 배수를 더한 것이다. $p > ua$이면 $p$로 나누어떨어지지 않는다.
:::

:::proof
**1의 증명.** $e^a$이 유리수라 하자. $e^a > 0$이므로 $e^a = u/v$인 자연수 $u$, $v$가 있다([[rational-numbers-field|유리수체]]의 (2)의 (ii)). $C = v\exp(a)$, $K = (2a)^2$으로 두고, [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]의 (3)으로 $ua < p$이고 $C K^p < (p - 1)!$인 소수 $p$를 잡는다. 정수 $a$는 다항식과 복소수 자리에서 $\iota(a)$로 읽고([[complex-field|복소수체]]), $f = X^{p-1}(X - a)^p \in \mathbb{C}[X]$로 둔다.

**위에서 어림하기.** [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]의 (3)을 $l = 1$, $M = a$, 근 $0$과 $a$, 지수 $p - 1$과 $p$, $\beta = \iota(a)$에 쓴다. $a \ge 1$이고 $2p - 1 \le 2p$이므로
$$
\begin{aligned}
&\bigl|\exp(\iota(a))\,\mathsf{H}(f; 0) - \mathsf{H}(f; \iota(a))\bigr| \\
&\quad \le \exp(a)\,K^p
\end{aligned}
$$
이다. $D = \iota(u)\,\mathsf{H}(f; 0) - \iota(v)\,\mathsf{H}(f; \iota(a))$로 두자. $\exp(\iota(a)) = \iota(\exp(a)) = \iota(u)/\iota(v)$이므로([[complex-exponential-function|복소 지수함수]]의 (2)) $D$는 절댓값 안의 수에 $\iota(v)$를 곱한 것이고
$$
\begin{aligned}
|D| &\le v\exp(a)\,K^p \\
&= C K^p < (p - 1)!
\end{aligned}
$$
이다.

**아래에서 어림하기.** [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]의 (2)를 $A = \iota(\mathbb{Z})$, $l = 1$에 쓴다. $(X - a)^p$과 $X^{p-1}$은 $A[X]$의 원소이고 $0, \iota(a) \in A$이므로 그 항목의 (3)의 (i)에 의해 가정이 성립한다. 따라서
$$
\begin{aligned}
&\mathsf{H}(f; 0) \\
&\quad = \iota\bigl((p - 1)!\,((-a)^p + p w_1)\bigr), \\
&\mathsf{H}(f; \iota(a)) = \iota\bigl((p - 1)!\,p w_2\bigr)
\end{aligned}
$$
인 정수 $w_1$, $w_2$가 있다. $N = u(-a)^p + p(u w_1 - v w_2)$로 두면 $D = \iota\bigl((p - 1)!\,N\bigr)$이다. $p \mid N$이면 $p \mid u(-a)^p$이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p \mid u$이거나 $p \mid -a$, 곧 $p \mid a$이다. 자연수의 양의 약수는 그 수 이하이므로([[prime-number|소수]]) $p \le u$이거나 $p \le a$인데, 둘 다 $p > ua$와 모순이다. 따라서 $p \nmid N$이고 $N \ne 0$이다. $N$은 정수이므로 $|N| \ge 1$이고, $|D| = (p - 1)!\,|N| \ge (p - 1)!$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (5)). 이것은 $|D| < (p - 1)!$과 모순이다.

**2의 증명.** 먼저 $r > 0$이라 하자. $r = a/b$인 자연수 $a$, $b$가 있고, [[real-power|양수의 실수 거듭제곱]]의 (1)과 (4)의 (iii)에 의해 $(e^r)^b = e^{rb} = e^a$이다. $e^r$이 유리수이면 그 거듭제곱 $e^a$도 유리수가 되어(유리수체의 (1)) (1)과 모순이다. $r < 0$이면 $e^r = 1/e^{-r}$이고([[real-power|양수의 실수 거듭제곱]]의 (4)의 (ii)) $e^{-r}$은 무리수이므로, [[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (1)의 (iii)에 의해 $e^r$은 무리수이다. 끝으로 $e^0 = 1$은 유리수이다.

**3의 증명.** $r = \ln x$가 유리수라 하자. $x \ne 1$이므로 $r \ne \ln 1 = 0$이다([[natural-logarithm|자연로그]]의 (1), (3)). 그런데 $e^r = \exp(\ln x) = x$는 유리수이므로([[exponential-function|지수함수]]의 (1)) (2)와 모순이다.
:::

## 예시와 반례

:::example[여러 거듭제곱과 로그]
$e^2$, $\sqrt{e} = e^{1/2}$, $e^{-3/7}$은 (2)에 의해 무리수입니다. $\ln 2$, $\ln 10$, $\ln \tfrac{2}{3}$는 (3)에 의해 무리수입니다. 값이 순간마다 그 값에 비례하는 빠르기로 늘어 시각 $t$에서 처음의 $e^{t}$배가 된다면, 정확히 두 배가 되는 시각은 $\ln 2$이고 유리수가 아닙니다.
:::

:::example[p = 3 이 말해 주는 분모의 크기]
$a = 1$, $p = 3$이면 $f = X^2(X - 1)^3$이고 $\mathsf{H}(f; 0) = 64$, $\mathsf{H}(f; 1) = 174$입니다. $e = u/v$인 자연수 $u$, $v$가 있고 $3 \nmid u$라고 가정해 봅시다. $64u - 174v = 2(32u - 87v)$이고 $87$은 $3$의 배수이므로 $32u - 87v$는 $3$의 배수가 아닌 정수입니다. 따라서 $|64u - 174v| \ge 2$입니다. 한편 $|64u - 174v| = v\,|64e - 174|$이고 $|64e - 174|$는 약 $0.02996$이므로 $v \ge 67$이어야 합니다. 소수 $3$ 하나로, 분자가 $3$의 배수가 아니고 분모가 $66$ 이하인 분수를 모두 물리친 셈입니다. 증명에서는 $e$와 같다고 가정한 분수에 맞추어 $p$를 크게 잡습니다.
:::

:::counterexample[지수가 무리수이면 e 의 거듭제곱이 유리수일 수 있는 예]
$\ln 2$는 무리수이고 $e^{\ln 2} = 2$는 유리수입니다. (2)의 "$r$이 유리수"라는 가정을 빼면 결론이 깨질 수 있습니다.
:::

## 확인 질문

:::check[$x$와 $y$가 양의 유리수이고 $xy \ne 1$이면 $\ln x + \ln y$는 무리수인가?]
그렇습니다. $\ln x + \ln y = \ln(xy)$이고([[laws-of-logarithm|로그의 성질]]) $xy$는 $1$이 아닌 양의 유리수이므로 (3)을 쓸 수 있습니다. 무리수끼리의 합은 유리수일 수 있지만, 이 경우에는 합이 다시 한 유리수의 로그여서 판정할 수 있습니다.
:::

:::check[(1)의 증명에서 $f = X^p(X - a)^p$으로 두면 어디에서 막히는가?]
두 점에서 모두 $p$번 겹치므로 $\mathsf{H}(f; 0)$과 $\mathsf{H}(f; a)$가 둘 다 $p!$의 배수입니다. $D$를 $(p - 1)!$로 나눈 정수가 $p$의 배수라는 것만 알 수 있어서, $0$이 아니라는 결론을 낼 수 없습니다. 지수를 하나 다르게 둔 것은 $p$의 배수가 아닌 항을 하나 남기기 위해서입니다.
:::
