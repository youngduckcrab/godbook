---
title: p진 지수함수와 로그의 예
title_en: Examples of the p-adic Exponential and Logarithm
aliases: [p진 정수를 지수로 하는 거듭제곱, p진 지수의 거듭제곱, 2진수로 합이 0 인 급수, 5진수에서 6 의 제곱근, powers with p-adic integer exponents]
kind: proposition
field: number-theory
msc: ["11S80"]
level: undergrad
summary: "−1 의 2진 로그가 0 이라는 것에서 2 의 거듭제곱을 지수로 나눈 급수의 2진 합이 0 임을 얻는다. 5진 지수함수와 로그의 값을 법 125 로 구한다. 1 가까이의 가역원에 p진 정수를 지수로 하는 거듭제곱을 정하고, 그것으로 5진수에서 6 의 제곱근을 찾는다."
requires: [prime-number, p-adic-numbers, p-adic-integers, p-adic-series, p-adic-exponential, p-adic-logarithm, p-adic-exponential-logarithm-isomorphism, exponent-of-p-in-factorials-bound]
proof: full
sources:
  - ref: caruso-mezzarobba-p-adic-functions
    loc: "3.2절 Exponentiation, Powering 문단, 식 (5), p.5"
    checked: original
    note: "출처는 p진 정수 δ 를 지수로 하는 (1 + x)^δ 를 이항급수로 정하고, δ·log(1 + x) 가 지수함수의 수렴 범위에 들 때 exp(δ·log(1 + x)) 와 같다고 적으며 증명하지 않는다. 이 항목의 (3)은 그 범위에서 지수함수와 로그로 정하고, 이항급수와의 관계는 다루지 않는다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Analytic perspective 절의 소절 More fun with geometric series, Theorem (Generalized binomial theorem), tex/calculus/p-adic.tex:450–456"
    checked: original
    note: "출처는 유리수 지수의 이항급수가 (1 + x)^r 로 수렴한다고 진술하고 (1 + x)^r 의 정의는 하지 않았다고 적는다. 유리수를 지수로 하는 거듭제곱이라는 점에서 (3), (4)와 겹친다."
  - ref: caruso-p-adic-computations
    loc: "1.2.3절 Square roots in Qp, p.12"
    checked: original
    note: "출처는 p 가 홀수일 때 법 p 의 제곱근에서 시작하는 뉴턴 방법으로 ℚ_p 의 제곱근을 구한다. (4)는 p진 제곱근이라는 대상이 겹치고, 지수함수와 로그로 구한다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $\mathbb{Q}_p$와 $|\cdot|_p$, 유리수를 $\mathbb{Q}_p$의 원소로 읽는 약속은 [[p-adic-numbers|p진수체]]의 것이고, $\widehat{\mathbb{Z}}_p$와 그 합동 $x \equiv y \pmod{p^n}$은 [[p-adic-integers|p진 정수환]]의 것이다. $\mathbb{Q}_p$의 급수는 [[p-adic-series|p진 급수]]의 것이고, $q_p$와 $\exp_p$는 [[p-adic-exponential|p진 지수함수]]의 것, $\log_p$는 [[p-adic-logarithm|p진 로그]]의 것이다.

1. (합이 $0$인 $2$진 급수) $\mathbb{Q}_2$에서
   $$
   \sum_{k=1}^{\infty} \frac{2^k}{k} = 0
   $$
   이다.
2. ($5$진 값의 어림) $\exp_5(5) \equiv 81 \pmod{5^3}$이고 $\log_5(6) \equiv 55 \pmod{5^3}$이다.

**$p$진 정수를 지수로 하는 거듭제곱.** $u \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $s \in \widehat{\mathbb{Z}}_p$이면 $\log_p(u) \in q_p\widehat{\mathbb{Z}}_p$이므로([[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)) $s \log_p(u) \in q_p\widehat{\mathbb{Z}}_p$이다.
$$
u^s = \exp_p\bigl( s \log_p(u) \bigr)
$$
로 정한다. 아래 (3)의 (i)에 의해 $s$가 정수이면 이것은 원래의 거듭제곱이다. 유리수 $u$와 $s$로 적은 $u^s$가 실수의 거듭제곱과 헷갈릴 수 있으면 $\mathbb{Q}_p$에서의 것이라고 밝혀 쓴다.

3. (거듭제곱의 성질) $u, v \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $s, t \in \widehat{\mathbb{Z}}_p$라 하자.
   - (i) $u^s \in 1 + q_p\widehat{\mathbb{Z}}_p$이다. $s$가 정수 $a$이면 $u^s$는 군 $1 + q_p\widehat{\mathbb{Z}}_p$에서의 거듭제곱 $u^a$와 같다.
   - (ii) $u^{s+t} = u^s u^t$, $(u^s)^t = u^{st}$, $(uv)^s = u^s v^s$이다.
   - (iii) $|u^s - u^t|_p = |s - t|_p\,|u - 1|_p$이다. 따라서 $n$번째 항이 $s_n$인 $\widehat{\mathbb{Z}}_p$의 수열이 $s$로 수렴하면 $n$번째 항이 $u^{s_n}$인 수열은 $u^s$로 수렴한다.
4. ($5$진수에서 $6$의 제곱근) $1/2 \in \widehat{\mathbb{Z}}_5$이고, $\mathbb{Q}_5$에서의 $w = 6^{1/2}$은 $w^2 = 6$이고 $w \equiv 1 \pmod 5$인 하나뿐인 $w \in \widehat{\mathbb{Z}}_5$이다. $w \equiv 16 \pmod{5^3}$이다.
:::

:::english
Let $p$ be a prime. The field $\mathbb{Q}_p$, the absolute value $|\cdot|_p$, and the convention for reading rational numbers as elements of $\mathbb{Q}_p$ are those of the field of $p$-adic numbers; $\widehat{\mathbb{Z}}_p$ and its congruence $x \equiv y \pmod{p^n}$ are those of the ring of $p$-adic integers. Series in $\mathbb{Q}_p$ are $p$-adic series; $q_p$ and $\exp_p$ are those of the $p$-adic exponential function, and $\log_p$ is the $p$-adic logarithm.

1. (A $2$-adic series with sum $0$) In $\mathbb{Q}_2$,
   $$
   \sum_{k=1}^{\infty} \frac{2^k}{k} = 0.
   $$
2. (Approximate $5$-adic values) $\exp_5(5) \equiv 81 \pmod{5^3}$ and $\log_5(6) \equiv 55 \pmod{5^3}$.

**Powers with $p$-adic integer exponents.** If $u \in 1 + q_p\widehat{\mathbb{Z}}_p$ and $s \in \widehat{\mathbb{Z}}_p$, then $\log_p(u) \in q_p\widehat{\mathbb{Z}}_p$ by (1) of the item on the isomorphism given by the exponential and logarithm, so $s \log_p(u) \in q_p\widehat{\mathbb{Z}}_p$. We define
$$
u^s = \exp_p\bigl( s \log_p(u) \bigr).
$$
By (3)(i) below, this is the original power if $s$ is an integer. When $u^s$ is written with rational $u$ and $s$ and could be confused with a real power, we state that it is taken in $\mathbb{Q}_p$.

3. (Properties of powers) Let $u, v \in 1 + q_p\widehat{\mathbb{Z}}_p$ and $s, t \in \widehat{\mathbb{Z}}_p$.
   - (i) $u^s \in 1 + q_p\widehat{\mathbb{Z}}_p$. If $s$ is an integer $a$, then $u^s$ equals the power $u^a$ in the group $1 + q_p\widehat{\mathbb{Z}}_p$.
   - (ii) $u^{s+t} = u^s u^t$, $(u^s)^t = u^{st}$, and $(uv)^s = u^s v^s$.
   - (iii) $|u^s - u^t|_p = |s - t|_p\,|u - 1|_p$. Hence if the sequence in $\widehat{\mathbb{Z}}_p$ with $n$th term $s_n$ converges to $s$, then the sequence with $n$th term $u^{s_n}$ converges to $u^s$.
4. (A square root of $6$ in the $5$-adic numbers) $1/2 \in \widehat{\mathbb{Z}}_5$, and $w = 6^{1/2}$ taken in $\mathbb{Q}_5$ is the only $w \in \widehat{\mathbb{Z}}_5$ with $w^2 = 6$ and $w \equiv 1 \pmod 5$. Moreover $w \equiv 16 \pmod{5^3}$.
:::

## 직관

(1)의 급수는 실수에서 보면 항이 끝없이 커지는 급수입니다. $2$진 절댓값으로 보면 항이 작아지고, 부분합은 점점 $2$의 높은 거듭제곱으로 나누어떨어집니다. 부분합을 하나씩 계산해서는 왜 하필 $0$으로 가는지 알기 어렵습니다. 이 급수가 $-1$의 로그에 음의 부호를 붙인 것임을 알아보면, $(-1)^2 = 1$이라는 한 줄에서 답이 나옵니다.

(3)은 지수를 정수에서 $p$진 정수로 넓히는 이야기입니다. $u$가 $1$에 가까우면, $p$진으로 가까운 두 정수 $a$, $b$에 대하여 $u^a$와 $u^b$도 가깝습니다. 그래서 정수들이 $p$진 정수 $s$로 다가가면 $u$의 거듭제곱들도 어떤 값으로 다가가고, 그 값이 $u^s$입니다. 실수에서 유리수 지수를 실수 지수로 넓히는 것과 닮았지만, 여기서는 정수만으로 충분합니다. 정수가 $p$진 정수 사이에 빽빽하게 있기 때문입니다.

(4)는 그 쓰임입니다. $5$진 정수 가운데 $1/2$이 있으므로 $6$을 $1/2$제곱할 수 있고, 그것이 제곱근입니다.

## 증명

:::idea
(1)은 $\log_2(-1) = 0$을 급수로 쓴 것이다. (2)는 법 $125$로 $0$이 아닌 앞의 몇 항만 계산한다. (3)은 지수함수와 로그의 성질을 옮겨 적는다. (4)는 $s = 1/2$을 넣는다.
:::

:::hint
$u = -1$이면 $u - 1 = -2$이다. $(-1)^{k-1}(-2)^k$은 얼마인가?
:::

:::hint
$|u^s - u^t|_p$에는 지수함수가 거리를 보존한다는 것을 쓴다.
:::

:::proof
**(1).** $-1 \in 1 + 2\widehat{\mathbb{Z}}_2$이고 $-1 - 1 = -2$이다. $(-1)^{k-1}(-2)^k = (-1)^{2k-1} 2^k = -2^k$이므로 로그급수의 정의에서
$$
\log_2(-1) = \sum_{k=1}^{\infty} \frac{-2^k}{k} = -\sum_{k=1}^{\infty} \frac{2^k}{k}
$$
이다([[p-adic-series|p진 급수]]의 (4)의 (i)). [[p-adic-logarithm|p진 로그]]의 (5)에 의해 왼쪽은 $0$이다.

**(2).** $\exp_5(5)$의 급수에서 $n \ge 4$이면 [[p-adic-exponential|p진 지수함수]]의 (3)에 의해 항의 절댓값은 $5^{-1} \rho_5^{\,3}$ 이하이다. $\rho_5 = 5^{1/4}/5 = 5^{-3/4}$이므로 이 수는 $5^{-13/4}$이고 $5^{-3}$보다 작다. $n = 3$인 항 $125/6$의 절댓값은 $5^{-3}$이다. [[p-adic-series|p진 급수]]의 (3)의 (i)과 (4)의 (ii)에 의해 $\exp_5(5) \equiv 1 + 5 + 25/2 \pmod{5^3}$이다. $25/2 - 75 = -125/2$이므로 $25/2 \equiv 75$이고, 합은 $81$이다.

$\log_5(6)$의 급수에서 $k = 3$, $4$인 항 $5^3/3$, $-5^4/4$의 절댓값은 $5^{-3}$ 이하이다. $k \ge 5$이면 $5^k/k$의 절댓값은 $k \cdot 5^{-k}$ 이하이고([[exponent-of-p-in-factorials-bound|n! 의 p진 크기]]의 (4)), $k \cdot 5^{-k}$은 $k$가 커지면 작아지므로 $5 \cdot 5^{-5} < 5^{-3}$ 이하이다. 따라서 $\log_5(6) \equiv 5 - 25/2 \equiv 5 - 75 = -70 \equiv 55 \pmod{5^3}$이다.

**(3).** (i) [[p-adic-exponential|p진 지수함수]]의 (4)에 의해 $u^s \in 1 + q_p\widehat{\mathbb{Z}}_p$이다. $a$가 정수이면 그 항목의 (5)의 (ii)와 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (2)의 (ii)에 의해 $\exp_p(a \log_p(u)) = \exp_p(\log_p(u))^a = u^a$이다.

(ii) 첫째 식은 $(s + t)\log_p(u) = s\log_p(u) + t\log_p(u)$와 [[p-adic-exponential|p진 지수함수]]의 (5)의 (i)에서 나온다. [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (2)의 (i)에 의해 $\log_p(u^s) = s\log_p(u)$이므로 $(u^s)^t = \exp_p(ts\log_p(u)) = u^{st}$이다. 셋째 식은 $\log_p(uv) = \log_p(u) + \log_p(v)$([[p-adic-logarithm|p진 로그]]의 (4)의 (i))에 $s$를 곱하여 지수함수를 취한 것이다.

(iii) [[p-adic-exponential|p진 지수함수]]의 (6)과 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (1)에 의해
$$
\begin{aligned}
|u^s - u^t|_p &= |(s - t)\log_p(u)|_p \\
&= |s - t|_p\,|u - 1|_p
\end{aligned}
$$
이다. $|u - 1|_p \le 1$이므로 $|u^{s_n} - u^s|_p \le |s_n - s|_p$이고, 둘째 문장이 나온다.

**(4).** $5 \nmid 2$이므로 $1/2 \in \widehat{\mathbb{Z}}_5$이다([[p-adic-integers|p진 정수환]]의 (6)의 (i)). $6 \in 1 + 5\widehat{\mathbb{Z}}_5$이고 $q_5 = 5$이므로 $w = 6^{1/2}$이 정의되고, (3)에 의해 $w^2 = 6^1 = 6$이고 $w \in 1 + 5\widehat{\mathbb{Z}}_5$이다. $w \equiv 1 \pmod 5$이고 제곱이 $6$인 수가 하나뿐인 것은 [[p-adic-exponential-logarithm-isomorphism|p진 지수함수와 로그의 동형]]의 (4)의 (iii)에서 $m = 2$로 두면 된다.

$16^2 = 256 = 6 + 2 \cdot 5^3$이므로 $(w - 16)(w + 16) = -2 \cdot 5^3$이다. $w + 16 \equiv 17 \equiv 2 \pmod 5$이므로 $|w + 16|_5 = 1$이고, $|w - 16|_5 = 5^{-3}$이다.
:::

## 예시와 반례

:::example[합이 0 인 2진 급수의 부분합]
(1)의 급수에서 처음 $n$개의 항의 합을 $T_n$이라 합시다. $T_1 = 2$, $T_2 = 4$, $T_3 = 20/3$, $T_4 = 32/3$, $T_5 = 256/15$입니다. $T_n$에서 $2$의 지수는 $n = 1, 2, \dots, 10$에서 차례로
$$
1,\ 2,\ 2,\ 5,\ 8,\ 5,\ 5,\ 13,\ 9,\ 10
$$
입니다. 커졌다 작아졌다 하지만 결국 어떤 수보다도 커집니다. $T_8 = 8192/105 = 2^{13}/105$는 실수로는 $78$쯤 되지만, $2$진 절댓값은 $2^{-13}$입니다. $\mathbb{R}$에서 이 급수는 항이 $0$으로 가지 않아 발산합니다.
:::

:::example[정수 거듭제곱으로 6 의 5진 제곱근에 다가가기]
(3)의 (iii)에 따라 $1/2$로 다가가는 정수를 지수로 쓰면 $6^{1/2}$의 어림을 얻습니다. $1/2 \equiv 3 \pmod 5$이고 $1/2 \equiv 13 \pmod{25}$입니다. $6^3 = 216 \equiv 16 \pmod{25}$입니다. $|13 - 1/2|_5 = |25/2|_5 = 5^{-2}$이고 $|6 - 1|_5 = 5^{-1}$이므로 $6^{13}$과 $6^{1/2}$의 차의 절댓값은 꼭 $5^{-3}$이고, $6^{13} \equiv 16 \pmod{125}$입니다.
:::

:::counterexample[−1 에서 거듭제곱의 정의식이 깨지는 까닭]
$p = 2$이고 $u = -1$이면 $u \in 1 + 2\widehat{\mathbb{Z}}_2$라서 $\log_2(u)$는 있지만 $u \notin 1 + 4\widehat{\mathbb{Z}}_2$입니다. $\exp_2(s\log_2(-1))$은 모든 $s \in \widehat{\mathbb{Z}}_2$에서 $\exp_2(0) = 1$이므로, $s = 1$에서 $-1$이 되지 않습니다. 거듭제곱의 정의에서 밑을 $1 + q_p\widehat{\mathbb{Z}}_p$로 제한하는 까닭입니다.
:::

:::counterexample[같은 식으로 적은 실수와 5진수]
$\mathbb{R}$에서 $6^{1/2}$은 양수 $\sqrt{6}$이고, $\mathbb{Q}_5$에서 $6^{1/2}$은 (4)의 $w$입니다. 둘 다 제곱이 $6$이지만 서로 다른 체의 원소이고, 고르는 규칙도 다릅니다. 실수에서는 두 제곱근 가운데 양수를 고르고, $5$진수에서는 법 $5$로 $1$과 합동인 것을 고릅니다. $\mathbb{Q}_5$의 다른 제곱근 $-w$는 법 $5$로 $4$와 합동입니다.
:::

## 확인 질문

:::check[$\mathbb{Q}_3$에서 $4^{1/2}$은 얼마입니까?]
$4 \in 1 + 3\widehat{\mathbb{Z}}_3$이고 $1/2 \in \widehat{\mathbb{Z}}_3$이므로 정의됩니다. 제곱이 $4$인 수는 $2$와 $-2$이고, 그 가운데 법 $3$으로 $1$과 합동인 것은 $-2$입니다. 값은 $1 + 3\widehat{\mathbb{Z}}_3$에 들어야 하므로 $4^{1/2} = -2$입니다. 실수에서의 $4^{1/2} = 2$와 다릅니다.
:::

:::check[$u \in 1 + q_p\widehat{\mathbb{Z}}_p$이고 $u \ne 1$일 때 $u^s = 1$인 $s \in \widehat{\mathbb{Z}}_p$는 무엇입니까?]
(3)의 (iii)을 $t = 0$으로 쓰면 $|u^s - 1|_p = |s|_p\,|u - 1|_p$입니다. $|u - 1|_p \ne 0$이므로 $u^s = 1$이면 $s = 0$입니다.
:::
