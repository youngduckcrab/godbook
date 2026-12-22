---
title: 소수 정리의 예
title_en: Examples for the Prime Number Theorem
aliases: [100 이하인 소수, x/(ln x − a) 와 소수의 개수, 소수와 제곱수의 개수, examples for the prime number theorem]
kind: proposition
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "100 이하인 소수 25개를 구해 25번째 소수가 97, 26번째 소수가 101 임을 확인한다. 소수 정리의 따름으로 x 와 2x 사이의 소수의 개수와 x 이하인 소수의 개수의 비, x/(ln x − a) 와 소수의 개수의 비가 1 로 수렴하고, x 이하인 제곱수의 개수를 소수의 개수로 나눈 비가 0 으로 수렴함을 보인다."
requires: [finite-set, number-of-elements-is-unique, prime-number, divisibility, quadratic-residue, real-number-arithmetic, real-order-axioms, order-properties-of-reals, square-root-exists, floor-function, natural-logarithm, real-power, unbounded-interval-notation, limit-at-infinity, limit-laws-at-infinity, limits-of-exponential-logarithm-and-powers, prime-counting, prime-number-theorem, sequence-of-primes, nth-prime-asymptotics, primes-in-short-intervals, logarithmic-integral]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Table 1 (p. 5); 5절의 Remark 5.6 (p. 11)"
    checked: original
    note: "예 '로그 적분과 $x/\\ln x$ 를 소수의 개수와 견준 표' 는 이 표의 네 줄에서 두 차를 계산한 것이다. 출처의 표는 정수로 반올림한 값이다. 출처는 표의 설명에서 로그 적분이 x/log x 보다 더 나은 어림이라고 적고, 이 항목은 그것을 표에서 보이는 것으로만 적는다. 반례 '(2)를 개수가 같다는 말로 읽으면: $x = 10^6$' 의 78498 과 1229 도 이 표에 있다. Remark 5.6 은 소수의 역수의 합이 발산하고 제곱수의 역수의 합은 유한하다는 것에서 소수가 제곱수보다 자연수 속에 더 빽빽하다고 적는다. 진술 (4)는 같은 견주기를 개수의 비로 한다."
  - ref: stein-elementary-number-theory
    loc: "1.2.2 소절 Enumerating Primes, Algorithm 1.2.3 (p. 12); 1.2.5 소절 How Many Primes are There?, 첫 문단들 (p. 15), Table 1.1 과 Theorem 1.2.10 뒤의 문단 (p. 16), Table 1.2 (p. 17); 1.3 Exercises, Exercise 1.2, 1.7 (p. 19)"
    checked: original
    note: "진술 (3)은 출처가 p. 16 에서 소수 정리에서 이끌어 내는 x/(log(x) − a) 의 극한이고, 계산도 같다. 출처는 a = 1 이 가장 좋은 선택이라고 적으며 다른 책을 가리키고, 이 항목은 그것을 진술하지 않는다. 진술 (4)가 견주는 제곱수의 개수는 출처가 p. 15 에서 x 이하인 제곱수의 개수가 대략 √x 라고 하며 소수의 개수를 묻는 대목에 나온다. 진술 (1)의 개수 25 는 Table 1.1 에 있고, Exercise 1.2 는 Algorithm 1.2.3 의 체로 100 까지의 소수의 목록을 만드는 문제이다. (1)의 증명도 작은 소수의 배수를 지운다. 예 '$x/(\\ln x - 1)$ 과 견주기' 의 x = 1000, 5000, 10000 의 값은 Table 1.2 에 있고, Exercise 1.7 은 x = 10000 에서 소수의 개수와 x/log(x) 를 견주는 문제이다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $n$번째 소수 $p_n$은 [[sequence-of-primes|n번째 소수]]의 것이며, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $(1, \infty)$, $[2, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], 기호 $\lim_{x \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]], 유한집합과 원소의 개수는 [[finite-set|유한집합과 원소의 개수]]와 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 것이다. $2 \le x$이면 $2 \in \operatorname{Pr}(x)$이므로 $|\operatorname{Pr}(x)| \ne 0$이다. 다음이 성립한다.

1. ($100$ 이하인 소수)
   $$
   \begin{aligned}
   &\operatorname{Pr}(100) \\
   &\quad = \{2, 3, 5, 7, 11, 13, 17, \\
   &\qquad 19, 23, 29, 31, 37, 41, \\
   &\qquad 43, 47, 53, 59, 61, 67, \\
   &\qquad 71, 73, 79, 83, 89, 97\}
   \end{aligned}
   $$
   이고 $|\operatorname{Pr}(100)| = 25$이다. $25$번째 소수는 $p_{25} = 97$이고 $26$번째 소수는 $p_{26} = 101$이다.
2. ($x$ 이하와 $x$부터 $2x$까지) $[2, \infty)$ 위의 함수로서
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(2x)| - |\operatorname{Pr}(x)|}{|\operatorname{Pr}(x)|} = 1
   $$
   이다.
3. ($\ln x$에서 상수를 빼기) $a$가 실수이면 $(1, \infty)$ 위의 함수로서
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|\,(\ln x - a)}{x} = 1
   $$
   이다.
4. (제곱수의 개수와 견주기) $2 \le x$인 실수 $x$에 대하여 $n^2 \le x$인 자연수 $n$ 전체의 집합은 유한집합이다. 그 원소의 개수를 $s(x)$라 하면 $[2, \infty)$ 위의 함수로서
   $$
   \lim_{x \to \infty} \frac{s(x)}{|\operatorname{Pr}(x)|} = 0
   $$
   이다. 이름 $s(x)$는 이 항목 안에서 쓰는 이름이다.
:::

:::english
$\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$, the $n$th prime $p_n$ is that of the entry on the $n$th prime, and $\ln$ is the natural logarithm. $(1, \infty)$ and $[2, \infty)$ are as in the entry on notation for unbounded intervals, the symbol $\lim_{x \to \infty}$ is as in the entry on limits at infinity, and finite sets and numbers of elements are as in the entries on finite sets and on the uniqueness of the number of elements. If $2 \le x$, then $2 \in \operatorname{Pr}(x)$, so $|\operatorname{Pr}(x)| \ne 0$. The following hold.

1. (Primes up to $100$)
   $$
   \begin{aligned}
   &\operatorname{Pr}(100) \\
   &\quad = \{2, 3, 5, 7, 11, 13, 17, \\
   &\qquad 19, 23, 29, 31, 37, 41, \\
   &\qquad 43, 47, 53, 59, 61, 67, \\
   &\qquad 71, 73, 79, 83, 89, 97\}
   \end{aligned}
   $$
   and $|\operatorname{Pr}(100)| = 25$. The $25$th prime is $p_{25} = 97$ and the $26$th prime is $p_{26} = 101$.
2. (Up to $x$, and from $x$ to $2x$) As a function on $[2, \infty)$,
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(2x)| - |\operatorname{Pr}(x)|}{|\operatorname{Pr}(x)|} = 1.
   $$
3. (Subtracting a constant from $\ln x$) If $a$ is a real number, then as a function on $(1, \infty)$
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|\,(\ln x - a)}{x} = 1.
   $$
4. (Comparison with the number of squares) For a real number $x$ with $2 \le x$, the set of all natural numbers $n$ with $n^2 \le x$ is finite. If $s(x)$ denotes its number of elements, then as a function on $[2, \infty)$
   $$
   \lim_{x \to \infty} \frac{s(x)}{|\operatorname{Pr}(x)|} = 0.
   $$
   The name $s(x)$ is used only within this entry.
:::

## 직관

소수 정리는 비의 극한 하나이지만, 여러 물음에 바로 답을 줍니다. $x$까지의 소수와 $x$부터 $2x$까지의 소수는 어느 쪽이 많을까요? 뒤로 갈수록 소수가 드물어지므로 뒤쪽이 조금 적을 것 같지만, 비는 $1$로 갑니다. 드물어지는 속도가 로그여서 $x$에서 $2x$로 가는 동안에는 거의 변하지 않기 때문입니다.

(3)은 비의 극한이 $\ln x$를 $\ln x - a$로 바꾸는 정도의 차이를 보지 못한다는 뜻입니다. (4)는 소수도 제곱수도 전체 자연수 속의 비율은 $0$으로 가지만, 둘을 견주면 소수가 훨씬 많다는 것을 보여 줍니다.

## 증명

:::idea
(1)은 $2$, $3$, $5$, $7$의 배수를 지워서 얻는다. (2)–(4)는 소수 정리의 비를 곱하거나 나누어 만든다.
:::

:::hint
$100$ 이하인 수가 소수인지는 $10$ 이하의 수로만 나누어 보면 됩니다. $11 \cdot 11 = 121$이기 때문입니다.
:::

:::hint
(4)에서 $s(x)$는 $\sqrt{x}$ 이하입니다. $\sqrt{x}$를 $x/\ln x$로 나누면 무엇입니까?
:::

:::proof
$1 < x$에서 $q(x) = \dfrac{|\operatorname{Pr}(x)| \ln x}{x}$로 두자. [[prime-number-theorem|소수 정리]]의 (1)에 의해 $q$는 $\infty$에서 $1$로 수렴한다. $2 \le x$이면 $q(x) \ne 0$이다.

**1의 증명.** $n$을 $2 \le n \le 100$인 정수라 하자. $n$이 $2$, $3$, $5$, $7$ 가운데 하나로 나누어떨어지고 그 수와 같지 않으면 $n$은 소수가 아니다. $n$이 넷 가운데 어느 것으로도 나누어떨어지지 않으면, $2$부터 $10$까지의 정수는 모두 넷 가운데 하나의 배수이므로 어느 것도 $n$을 나누지 않는다. $11^2 = 121 > n$이므로 [[quadratic-residue|이차잉여]]의 (8)의 (ii)를 $k = 10$에 쓰면 $n$은 소수이다. 따라서 $100$ 이하인 소수는 $2$, $3$, $5$, $7$과, $2$부터 $100$까지의 정수 가운데 넷 어느 것으로도 나누어떨어지지 않는 수이다.

$1$부터 $100$까지의 정수 가운데 $2$, $3$, $5$로 나누어떨어지지 않는 것은 $30$으로 나눈 나머지가 $1$, $7$, $11$, $13$, $17$, $19$, $23$, $29$인 것이고, 다음 $26$개이다.
$$
\begin{aligned}
&1, 7, 11, 13, 17, 19, 23, 29, \\
&31, 37, 41, 43, 47, 49, 53, 59, \\
&61, 67, 71, 73, 77, 79, 83, 89, \\
&91, 97
\end{aligned}
$$
이 가운데 $1$과, $7$로 나누어떨어지는 $7$, $49$, $77$, $91$을 빼면 $21$개가 남는다. 여기에 $2$, $3$, $5$, $7$을 더한 $25$개가 진술의 목록이다.

$98$, $99$, $100$은 목록에 없으므로 $\operatorname{Pr}(97) = \operatorname{Pr}(100)$이고 $|\operatorname{Pr}(97)| = 25$이다. $n$번째 소수의 (2)에 의해 $97 = p_n$인 $n$이 있고, (3)의 (i)에 의해 $n = |\operatorname{Pr}(97)| = 25$이다. $101 = 2 \cdot 50 + 1 = 3 \cdot 33 + 2 = 5 \cdot 20 + 1 = 7 \cdot 14 + 3$이므로 $101$은 $2$, $3$, $5$, $7$로 나누어떨어지지 않고, $11^2 > 101$이므로 앞과 같은 까닭으로 소수이다. x 이하인 소수의 집합과 개수의 (3)의 (i)에 의해 $|\operatorname{Pr}(101)| = 26$이고, 같은 논법으로 $101 = p_{26}$이다.

**2의 증명.** $2 \le x$이면 진술의 비는
$$
\frac{\bigl(|\operatorname{Pr}(2x)| - |\operatorname{Pr}(x)|\bigr) \ln x/x}{q(x)}
$$
이다. [[primes-in-short-intervals|x 와 λx 사이의 소수]]의 (2)를 $\lambda = 2$에 쓰면 분자는 $\infty$에서 $1$로 수렴하고, 분모도 $1$로 수렴한다. 무한대에서의 극한의 (6)의 (ii)에 의해 $[2, \infty)$로 제한해도 그렇고, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)의 (iii)에 의해 몫은 $1$로 수렴한다.

**3의 증명.** $1 < x$이면
$$
\begin{aligned}
&\frac{|\operatorname{Pr}(x)|\,(\ln x - a)}{x} \\
&\quad = q(x) - a \cdot \frac{|\operatorname{Pr}(x)|}{x}
\end{aligned}
$$
이다. 소수 정리의 (4)에 의해 $|\operatorname{Pr}(x)|/x$는 $\infty$에서 $0$으로 수렴하므로, 무한대에서의 극한의 성질의 (2)의 (i)에 의해 이 함수는 $1 - a \cdot 0 = 1$로 수렴한다.

**4의 증명.** $n$이 자연수일 때 $n^2 \le x$인 것은 [[square-root-exists|제곱근의 존재]]에 의해 정확히 $n \le \sqrt{x}$일 때이고, [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 정확히 $n \le \lfloor \sqrt{x} \rfloor$일 때이다. 따라서 이 집합은 $\{1, \dots, \lfloor \sqrt{x} \rfloor\}$이고, 유한집합과 원소의 개수의 (F2)에 의해 원소를 $\lfloor \sqrt{x} \rfloor$개 갖는다. 곧 $s(x) = \lfloor \sqrt{x} \rfloor$이고 $0 \le s(x) \le \sqrt{x}$이다. $2 \le x$이면
$$
\begin{aligned}
0 &\le \frac{s(x)}{|\operatorname{Pr}(x)|} \\
&\le \frac{\sqrt{x}}{|\operatorname{Pr}(x)|} \\
&= \frac{\ln x}{\sqrt{x}} \cdot \frac{1}{q(x)}
\end{aligned}
$$
이다. [[real-power|양수의 실수 거듭제곱]]의 (3)에 의해 $\sqrt{x} = x^{1/2}$이므로 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/\sqrt{x}$는 $\infty$에서 $0$으로 수렴한다. 무한대에서의 극한의 성질의 (2)에 의해 오른쪽은 $0 \cdot 1 = 0$으로 수렴하고, 같은 항목의 (3)의 (iii)에 의해 진술의 비도 $0$으로 수렴한다.
:::

## 예시와 반례

:::example[로그 적분과 $x/\ln x$ 를 소수의 개수와 견준 표]
$\operatorname{Li}(x)$는 [[logarithmic-integral|로그 적분]]입니다. 출처의 표에 있는, 정수로 반올림한 값으로 두 차를 계산했습니다. 네 줄 모두 로그 적분은 개수보다 크고 $x/\ln x$는 개수보다 작습니다. 차는 큰 쪽에서 작은 쪽을 뺀 것입니다.

| $x$ | 개수 | $\operatorname{Li}(x)$과의 차 | $x/\ln x$와의 차 |
|---|---|---|---|
| $10^4$ | $1229$ | $16$ | $143$ |
| $10^5$ | $9592$ | $37$ | $906$ |
| $10^7$ | $664579$ | $338$ | $44158$ |
| $10^8$ | $5761455$ | $753$ | $332774$ |

이 네 줄에서는 로그 적분이 $x/\ln x$보다 소수의 개수에 훨씬 가깝습니다. 두 함수 모두 개수와의 비가 $1$로 수렴하므로 소수 정리는 이 차이를 설명하지 않습니다. 표는 네 곳에서 본 것이고 모든 $x$에 관한 말이 아닙니다.
:::

:::example[$x/(\ln x - 1)$ 과 견주기]
$x/(\ln x - a)$를 $a = 0$과 $a = 1$에서 소수점 아래 첫째 자리까지 어림했습니다.

| $x$ | 개수 | $a = 0$ | $a = 1$ |
|---|---|---|---|
| $1000$ | $168$ | $144.8$ | $169.3$ |
| $5000$ | $669$ | $587.0$ | $665.1$ |
| $10000$ | $1229$ | $1085.7$ | $1218.0$ |

(3)은 $a$가 무엇이든 비가 $1$로 수렴한다고만 말하므로, 이 표처럼 $a = 1$이 $a = 0$보다 나아 보이는 까닭은 (3)에서 나오지 않습니다.
:::

:::counterexample[(2)를 개수가 같다는 말로 읽으면: $x = 10^6$]
$10^6$ 이하인 소수는 $78498$개이고, $10^6$보다 크고 $2 \cdot 10^6$ 이하인 소수는 $70435$개입니다. 비는 약 $0.897$이고 차는 $8063$입니다. $x = 10^4$에서는 $1229$개와 $1033$개여서 비가 약 $0.841$입니다. 비는 천천히 $1$로 가지만, 이 두 곳에서 뒤쪽의 소수는 앞쪽보다 적습니다.
:::

## 확인 질문

:::check[$p_{25} = 97$은 $25 \ln 25$와 얼마나 다른가?]
$25 \ln 25$는 약 $80.5$이고 $97$을 이것으로 나눈 비는 약 $1.205$입니다. [[nth-prime-asymptotics|n번째 소수의 크기]]에 의해 이런 비는 $n$이 커질 때 $1$로 수렴합니다.
:::

:::check[(3)에서 $a = 1$일 때 "$|\operatorname{Pr}(x)|$를 $x/(\ln x - 1)$로 나눈 비"라고 쓰면 어디서 조심해야 하는가?]
$\ln x = 1$, 곧 $x = \exp(1)$에서는 $\ln x - 1 = 0$이어서 $x/(\ln x - 1)$이 정해지지 않습니다. $\exp(1) < x$이면 이 비는 (3)의 식과 같습니다. (3)은 곱한 꼴이어서 $(1, \infty)$ 전체에서 뜻이 있습니다.
:::
