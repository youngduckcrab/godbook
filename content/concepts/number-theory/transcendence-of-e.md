---
title: e 는 초월수이다
title_en: Transcendence of e
aliases: [e의 초월성, 에르미트의 정리, Hermite's theorem on e, e is transcendental]
kind: theorem
field: number-theory
msc: ["11J81"]
level: undergrad
summary: 정수를 계수로 갖고 0 이 아닌 다항식에 e 를 대입한 값은 0 이 아니다. 곧 e 는 초월수이다. 정수 계수의 관계가 있다고 가정하고 X^{p−1}(X − 1)^p⋯(X − n)^p 의 0, 1, …, n 에서의 에르미트 합을 결합하면, 큰 소수 p 에서 절댓값이 (p − 1)! 이상이면서 그보다 작은 수가 나온다.
requires: [algebraic-number, hermite-sum, exponential-estimate-for-hermite-sums, divisibility-of-hermite-sums, primes-beating-exponentials, prime-number, euclids-lemma, well-ordering-principle, complex-field, complex-finite-sum, modulus-of-complex-number, complex-exponential-function, real-power, evaluation-homomorphism, rational-numbers-field]
proof: full
sources:
  - ref: klazar-transcendence-of-e
    loc: "1절 Hilbert's proof and how to make it countable (p.1–2); 2절 Specializing the proof of Beukers, Bézivin and Robba in [2] (p.4–)"
    checked: original
    note: "출처가 정리하는 힐베르트의 증명은 p_r(x) = x^r((x − 1)⋯(x − n))^{r+1} 에 e^{−x} 를 곱한 이상적분을 쓰고, r + 1 이 a_0·n! 과 서로소인 r 을 잡는다. r = p − 1 로 두면 이 항목의 다항식과 같다. 이 항목은 적분 대신 에르미트 합을 쓰고, r + 1 을 소수로 잡는다. 출처는 'The transcendence of the number e was first proven by Hermite' 라고 적는다. 2절과 3절에는 형식적 멱급수로 하는 다른 증명이 하나씩 있다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "2.2.3소절 Main lemma, Lemma 4 (p.3–4), 2.3소절 Case of e (p.4)"
    checked: original
    note: "출처는 e 와 π 에 함께 쓰는 보조정리에 점 1, …, n 과 T = (X − 1)⋯(X − n), c = 1 을 넣어 e 의 초월성을 얻는다. 상수항이 0 이 아니라고 해도 된다는 줄임도 출처에 있다. 이 항목의 다항식은 출처의 X^{p−1}T^p 이다."
  - ref: afp-transcendental-numbers
    loc: "e_transcendental_complex, e_transcendental_real (E_Transcendental.thy:302–483); exp_1_complex_transcendental (Hermite_Lindemann.thy:2373–2374)"
    checked: original
    note: "형식 증명은 같은 다항식과 같은 결합 Σc_k·I(k) 를 쓰고, 소수 p 를 n, |c_0| 와 계승의 문턱보다 크게 잡는다. 복소수로서의 e 와 실수로서의 e 를 따로 진술한다. 이 항목은 실수 e 의 초월성을 ι(e) 의 초월성으로 정의한 것을 따른다. exp_1_complex_transcendental 은 같은 사실을 린데만–바이어슈트라스 정리의 따름으로 다시 얻는다."
  - ref: metamath-set-mm
    loc: "etransc (set.mm:818008–818012)"
    checked: original
    note: "e 가 대수적 수가 아닌 복소수라는 진술이다."
  - ref: mathlib4-transcendental-numbers
    loc: "Complex.transcendental_e (NumberTheory_Transcendental_Lindemann_Basic.lean:238–239)"
    checked: original
    note: "형식 증명은 0 이 아닌 대수적 수 a 에서 exp a 가 초월수라는 정리에 a = 1 을 넣는다. 이 항목의 증명과 길이 다르다."
  - ref: judson-abstract-algebra
    loc: "21.1절 Extension Fields, Example 21.7 (p.262)"
    checked: original
    note: "출처는 π 와 e 가 ℚ 위에서 초월적이라는 것을 증명 없이 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
초월수는 [[algebraic-number|대수적 수와 초월수]]의 것이고, 수 $e = \exp(1)$은 [[real-power|양수의 실수 거듭제곱]]의 것이다.

1. (정수 계수의 관계가 없다) $n$이 $0$ 이상인 정수이고 $c_0, c_1, \dots, c_n$이 모두 $0$은 아닌 정수이면
   $$
   c_0 + c_1 e + c_2 e^2 + \cdots + c_n e^n \ne 0
   $$
   이다.
2. (초월성) $e$는 초월수이다.
:::

:::english
Transcendental numbers are those of algebraic and transcendental numbers, and the number $e = \exp(1)$ is that of real powers of positive numbers.

1. (There is no relation with integer coefficients) If $n$ is a nonnegative integer and $c_0, c_1, \dots, c_n$ are integers that are not all $0$, then
   $$
   c_0 + c_1 e + c_2 e^2 + \cdots + c_n e^n \ne 0 .
   $$
2. (Transcendence) $e$ is transcendental.
:::

## 직관

$e$가 무리수라는 것은 $c_0 + c_1 e = 0$ 꼴의 관계가 없다는 말입니다. 초월수라는 것은 항을 몇 개 쓰든, $e$의 거듭제곱을 몇 제곱까지 쓰든 그런 관계가 없다는 말입니다. $e, e^2, \dots, e^n$을 따로따로 잘 어림하는 것만으로는 부족하고, 모두를 **같은 분모로** 한꺼번에 어림해야 합니다.

[[hermite-sum|에르미트 합]]이 그 일을 합니다. 다항식 $f$ 하나를 정하면 $\mathsf{H}(f; k)/\mathsf{H}(f; 0)$이 $k = 1, \dots, n$에서 $e^k$을 어림하고, 분모는 모두 $\mathsf{H}(f; 0)$입니다. 관계식에 $\mathsf{H}(f; 0)$을 곱하고 $e^k\,\mathsf{H}(f; 0)$을 $\mathsf{H}(f; k)$로 바꾸면 정수 $J = \sum c_k\,\mathsf{H}(f; k)$가 남습니다. 관계식이 참이라면 $J$는 어림의 오차만으로 이루어진 수입니다.

$f = X^{p-1}(X - 1)^p \cdots (X - n)^p$으로 두면 오차는 $C K^p$ 이하이고 $J$는 $(p - 1)!$의 배수입니다. $(p - 1)!$로 나누면 $0$에서 나온 항 하나만 빼고 모두 $p$의 배수가 됩니다. $p$가 $n$과 $|c_0|$보다 큰 소수이면 그 하나가 $p$의 배수가 아니어서 $J \ne 0$이고, 따라서 $|J| \ge (p - 1)!$입니다. 계승이 거듭제곱을 이기는 큰 $p$에서 두 어림이 부딪칩니다.

## 증명

:::idea
관계가 있다고 하고 $c_0 \ne 0$으로 줄인다. $f = X^{p-1}(X - 1)^p \cdots (X - n)^p$에 대하여 $J = \sum_{k=0}^{n} c_k\,\mathsf{H}(f; k)$를 위와 아래에서 어림한다.
:::

:::hint
$\sum c_k \exp(k) = 0$이므로 $J = -\sum_{k=0}^{n} c_k\bigl(\exp(k)\,\mathsf{H}(f; 0) - \mathsf{H}(f; k)\bigr)$이다.
:::

:::hint
$J/(p - 1)!$은 $c_0\bigl((-1)(-2) \cdots (-n)\bigr)^p$에 $p$의 배수를 더한 정수이다.
:::

:::proof
**1의 증명.** 모두 $0$은 아닌 정수 $c_0, \dots, c_n$에 대하여 $\sum_{k=0}^{n} c_k e^k = 0$이라 하자.

**$c_0 \ne 0$으로 줄이기.** $c_j \ne 0$인 가장 작은 $j$를 잡는다([[well-ordering-principle|정렬 원리]]의 (3)). $k < j$인 항은 $0$이므로 관계식을 $e^j \ne 0$으로 나누면 $\sum_{k=0}^{n-j} c_{k+j} e^k = 0$이고 상수항은 $c_j \ne 0$이다. $n - j$와 $c_{k+j}$를 다시 $n$과 $c_k$로 쓰면 $c_0 \ne 0$이다. $n = 0$이면 $c_0 = 0$이 되어 모순이므로 $n \ge 1$이다.

**소수와 다항식 고르기.** $C = \sum_{k=0}^{n} |c_k|\exp(k)$, $K = (2n)^{n+1}$으로 두고, [[primes-beating-exponentials|거듭제곱보다 큰 계승을 갖는 소수]]의 (3)으로 $n + |c_0| < p$이고 $C K^p < (p - 1)!$인 소수 $p$를 잡는다. 정수 $k$는 다항식과 복소수 자리에서 $\iota(k)$로 읽고([[complex-field|복소수체]]) $f = X^{p-1}(X - 1)^p \cdots (X - n)^p \in \mathbb{C}[X]$로 둔다. 또
$$
J = \sum_{k=0}^{n} \iota(c_k)\,\mathsf{H}(f; \iota(k))
$$
로 둔다.

**위에서 어림하기.** $0 \le k \le n$이라 하자. [[exponential-estimate-for-hermite-sums|에르미트 합과 지수함수의 어림]]의 (3)을 $l = 1$, $M = n$, 근 $0, 1, \dots, n$, $\beta = \iota(k)$에 쓴다. 지수의 합은 $p - 1 + np \le (n + 1)p$이고 $n \ge 1$이므로
$$
\begin{aligned}
&\bigl|\exp(\iota(k))\,\mathsf{H}(f; 0) - \mathsf{H}(f; \iota(k))\bigr| \\
&\quad \le \exp(k)\,K^p
\end{aligned}
$$
이다. $\exp(\iota(k)) = \iota(\exp(k)) = \iota(e^k)$이므로([[complex-exponential-function|복소 지수함수]]의 (2), [[real-power|양수의 실수 거듭제곱]]의 (5)) $\sum_{k=0}^{n} \iota(c_k)\exp(\iota(k)) = 0$이고
$$
\begin{aligned}
J = -\sum_{k=0}^{n} \iota(c_k)\bigl(&\exp(\iota(k))\,\mathsf{H}(f; 0) \\
&- \mathsf{H}(f; \iota(k))\bigr)
\end{aligned}
$$
이다. [[complex-finite-sum|복소수의 유한 합]]의 (7), (8)에 의해 $|J| \le \sum_{k=0}^{n} |c_k|\exp(k)\,K^p = C K^p < (p - 1)!$이다.

**아래에서 어림하기.** [[divisibility-of-hermite-sums|에르미트 합의 나누어떨어짐]]의 (2)를 $A = \iota(\mathbb{Z})$, $l = 1$에 쓴다. $f$에서 $X^{p-1}$이나 $(X - k)^p$ 하나를 뺀 나머지 인수들의 곱은 $A[X]$의 원소이고 $\iota(k) \in A$이므로 그 항목의 (3)의 (i)에 의해 가정이 성립한다. $q = (-1)(-2) \cdots (-n)$으로 두면 $(X - 1)^p \cdots (X - n)^p$의 $0$에서의 값은 $\iota(q^p)$이다. 따라서
$$
\begin{aligned}
\mathsf{H}(f; 0) &= \iota\bigl((p - 1)!\,(q^p + p w_0)\bigr), \\
\mathsf{H}(f; \iota(k)) &= \iota\bigl((p - 1)!\,p w_k\bigr) \\
&\qquad (1 \le k \le n)
\end{aligned}
$$
인 정수 $w_0, \dots, w_n$이 있다. $N = c_0 q^p + p\sum_{k=0}^{n} c_k w_k$로 두면 $J = \iota\bigl((p - 1)!\,N\bigr)$이다.

$p \mid N$이라 하면 $p \mid c_0 q^p$이므로 [[euclids-lemma|유클리드 보조정리]]의 (2)에 의해 $p$는 $c_0$이나 $-1, \dots, -n$ 가운데 하나를 나누고, 따라서 자연수 $|c_0|, 1, \dots, n$ 가운데 하나를 나눈다. 자연수의 양의 약수는 그 수 이하이므로([[prime-number|소수]]) $p \le |c_0|$이거나 $p \le n$이다. 이것은 $n + |c_0| < p$와 모순이다. 따라서 $p \nmid N$이고, 특히 $N \ne 0$이므로 $|N| \ge 1$이다. 그러므로 $|J| = (p - 1)!\,|N| \ge (p - 1)!$이고([[modulus-of-complex-number|복소수의 절댓값]]의 (5)), 이것은 $|J| < (p - 1)!$과 모순이다.

**2의 증명.** $e$가 대수적 수라 하자. [[algebraic-number|대수적 수와 초월수]]의 (2)에 의해 $g(e) = 0$이고 $0$이 아닌 $g \in \mathbb{Z}[X]$가 있다. $g = \sum_{k=0}^{n} c_k X^k$으로 쓰면 $c_k$는 모두 $0$은 아닌 정수이고 $\sum_{k=0}^{n} c_k e^k = g(e) = 0$이다([[evaluation-homomorphism|대입 준동형]]의 (1)). 이것은 (1)과 모순이다.
:::

## 예시와 반례

:::example[이차 관계에서 $p = 3$과 $p = 5$가 말해 주는 것]
$n = 2$, $p = 3$이면 $f = X^2(X - 1)^3(X - 2)^3$이고 $0$, $1$, $2$에서의 에르미트 합은 $12544$, $34098$, $92688$입니다. $2!$로 나누면 $6272$, $17049$, $46344$인데, 뒤의 둘은 $3$의 배수이고 $6272 = 2^3 + 3 \cdot 2088$은 아닙니다. 어림의 오차는
$$
\begin{aligned}
|12544\,e - 34098| &= 0.127\cdots, \\
|12544\,e^2 - 92688| &= 0.319\cdots
\end{aligned}
$$
입니다. $c_0 + c_1 e + c_2 e^2 = 0$이고 $3 \nmid c_0$이라면 $2 \le |J| \le 0.32\,(|c_1| + |c_2|)$이므로 $|c_1| + |c_2| \ge 7$입니다. $p = 5$로 바꾸면 같은 계산에서, $5 \nmid c_0$일 때 $|c_1| + |c_2| \ge 681$이 나옵니다. $p$를 키울수록 가능한 계수가 멀리 밀려나고, 증명은 이것이 끝없이 이어진다는 것을 보입니다.
:::

:::counterexample[$p$가 $n$보다 크지 않아 $p$의 배수가 아닌 항이 남지 않는 예]
$n = 2$, $p = 2$이면 $f = X(X - 1)^2(X - 2)^2$이고 $0$, $1$, $2$에서의 에르미트 합은 $34$, $92$, $250$입니다. $(p - 1)! = 1$로 나누어도 셋 다 $2$의 배수입니다. $q = (-1)(-2) = 2$가 $p$의 배수라서 $q^p$이 남겨 주어야 할 나머지가 사라졌습니다. 이때는 $c_0$이 홀수여도 $J$가 $p$의 배수이므로, $J \ne 0$이라는 결론을 낼 수 없습니다. 증명에서 $p$를 $n$보다 크게 잡는 것은 이 때문입니다.
:::

## 확인 질문

:::check[계수 $c_k$가 유리수여도 (1)이 성립하는가?]
그렇습니다. 모두 $0$은 아닌 유리수 $c_0, \dots, c_n$에 공통분모인 자연수 $d$를 곱하면 모두 $0$은 아닌 정수 $dc_0, \dots, dc_n$이 됩니다([[rational-numbers-field|유리수체]]의 (3)). (1)에 의해 $d\sum c_k e^k \ne 0$이므로 $\sum c_k e^k \ne 0$입니다.
:::

:::check[증명에서 $e$의 거듭제곱의 지수가 정수라는 사실은 어디에 쓰였는가?]
아래에서 어림할 때 쓰였습니다. 점 $0, 1, \dots, n$이 모두 정수라서 $f$의 인수들의 계수가 정수이고, 그래서 $1 \le k \le n$인 $k$에서 $\mathsf{H}(f; k)$가 정수이면서 $p!$의 배수입니다. 위에서 어림하는 쪽은 복소수인 점에서도 그대로 성립합니다.
:::
