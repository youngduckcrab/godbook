---
title: x 와 λx 사이의 소수
title_en: Primes between x and λx
aliases: [배수 구간의 소수, 소수 정리로 본 구간 속의 소수의 개수, primes in intervals]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: "λ 가 1 보다 큰 실수이면, x 보다 크고 λx 이하인 소수의 개수에 ln x 를 곱하고 x 로 나눈 비는 x 가 커질 때 λ − 1 로 수렴한다. 따라서 그런 소수의 개수는 어떤 수보다도 커지고, 특히 충분히 큰 x 마다 x 와 λx 사이에 소수가 있다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-valued-function, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, unbounded-interval-notation, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, prime-counting, prime-number-theorem]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Theorem 2.2 (p. 4)"
    checked: original
    note: "이 항목의 근거가 되는 소수 정리의 꼴이다. 이 항목의 진술 (2), (3)은 소수 정리를 x 와 λx 에 써서 얻는 따름이고, 증명은 이 사이트가 적었다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\operatorname{Pr}(x)$와 $|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $(1, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]], $\infty$에서의 수렴, "충분히 큰 $x$에서 성립한다"와 기호 $\lim_{x \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]], $\infty$로 발산한다는 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 것이다.

$\lambda$를 $1 < \lambda$인 실수라 하자. $1 < x$이면 $1 < x < \lambda x$이다. 다음이 성립한다. 아래에서 $x$는 $1 < x$인 실수이고, (2), (3)의 함수는 $(1, \infty)$ 위의 실함수이다.

1. (개수의 차) $x < p \le \lambda x$인 소수 $p$ 전체의 집합은 유한집합이고, 그 원소의 개수는 $|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|$이다.
2. (개수의 크기)
   $$
   \begin{aligned}
   &\lim_{x \to \infty} \frac{\bigl(|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|\bigr) \ln x}{x} \\
   &\quad = \lambda - 1
   \end{aligned}
   $$
   이다.
3. (얼마든지 많다) $x$에서의 값이 $|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|$인 함수는 $\infty$에서 $\infty$로 발산한다. 곧 모든 실수 $M$에 대하여 실수 $K$가 있어, $1 < x$이고 $K < x$인 모든 실수 $x$에서 $x < p \le \lambda x$인 소수 $p$의 개수가 $M$보다 크다. 특히 충분히 큰 $x$에서 $x < p \le \lambda x$인 소수 $p$가 있다.
:::

:::english
$\operatorname{Pr}(x)$ and $|\operatorname{Pr}(x)|$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is the natural logarithm. $(1, \infty)$ is as in the entry on notation for unbounded intervals; convergence at $\infty$, the phrase "for all sufficiently large $x$" and the symbol $\lim_{x \to \infty}$ are as in the entry on limits at infinity; and divergence to $\infty$ is as in the entry on functions diverging to infinity.

Let $\lambda$ be a real number with $1 < \lambda$. If $1 < x$, then $1 < x < \lambda x$. The following hold. Below, $x$ is a real number with $1 < x$, and the functions in (2) and (3) are real-valued functions on $(1, \infty)$.

1. (Difference of counts) The set of all primes $p$ with $x < p \le \lambda x$ is finite, and its number of elements is $|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|$.
2. (Size of the count)
   $$
   \begin{aligned}
   &\lim_{x \to \infty} \frac{\bigl(|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|\bigr) \ln x}{x} \\
   &\quad = \lambda - 1.
   \end{aligned}
   $$
3. (Arbitrarily many) The function whose value at $x$ is $|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|$ diverges to $\infty$ at $\infty$. That is, for every real number $M$ there is a real number $K$ such that for every real number $x$ with $1 < x$ and $K < x$, the number of primes $p$ with $x < p \le \lambda x$ is greater than $M$. In particular, for all sufficiently large $x$ there is a prime $p$ with $x < p \le \lambda x$.
:::

## 직관

$x$ 근처에서 소수는 대략 $\ln x$개의 수마다 하나꼴로 나옵니다. $x$와 $\lambda x$ 사이의 길이는 $(\lambda - 1)x$이고 이 구간에서 로그는 거의 변하지 않으므로, 소수는 $(\lambda - 1)x/\ln x$개쯤 있어야 합니다. (2)가 그 말입니다.

$\lambda$는 $1.1$이든 $1.0001$이든 $1$보다 크기만 하면 됩니다. $\lambda$가 $1$에 가까울수록 "충분히 큰 $x$"는 더 멀리 있어야 할 수 있습니다. [[bertrand-postulate|베르트랑 공준]]은 $\lambda = 2$일 때 $x \ge 1$인 모든 $x$에서 소수가 적어도 하나 있다고 말합니다. 이 정리는 $\lambda$를 $1$에 가깝게 잡아도 되고 소수가 얼마든지 많다고 말하는 대신, 문턱이 얼마인지는 말하지 않습니다.

## 증명

:::idea
소수 정리의 비를 $q(x)$로 쓰면 $q(x)$와 $q(\lambda x)$가 모두 $1$로 간다. $|\operatorname{Pr}(\lambda x)| \ln x/x$는 $\lambda q(\lambda x)$에 $\ln x/\ln(\lambda x)$를 곱한 것이고, 뒤의 비도 $1$로 간다.
:::

:::hint
$\ln(\lambda x) = \ln x + \ln \lambda$에서 $\ln \lambda$는 $x$와 상관없는 수입니다.
:::

:::hint
(3)에서는 개수를 (2)의 비와 $x/\ln x$의 곱으로 쓰세요.
:::

:::proof
$1 < x$이면 $x < \lambda x$이고, 자연로그의 (3)에 의해 $0 < \ln x$, $0 < \ln(\lambda x)$, $0 < \ln \lambda$이다. $1 < x$인 $x$에서
$$
q(x) = \frac{|\operatorname{Pr}(x)| \ln x}{x}
$$
로 두자.

**1의 증명.** $x \le \lambda x$이므로 x 이하인 소수의 집합과 개수의 (5)의 (i)에 의해 $x < p \le \lambda x$인 소수 $p$ 전체의 집합은 유한집합이다. 그 원소의 개수는 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iv)에 의해 $\sum_{x < p \le \lambda x} 1$이고, x 이하인 소수의 집합과 개수의 (5)의 (ii)와 (4)의 (i)에 의해 이것은 $|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|$이다.

**2의 증명.** [[prime-number-theorem|소수 정리]]의 (1)에 의해 $q$는 $\infty$에서 $1$로 수렴한다. $x$에서의 값이 $q(\lambda x)$인 함수도 그렇다. 양의 실수 $\varepsilon$에 대하여 $K < u$이고 $1 < u$이면 $|q(u) - 1| < \varepsilon$인 실수 $K$가 있고, $1 < x$, $K < x$이면 $1 < \lambda x$, $K < x < \lambda x$이므로 $|q(\lambda x) - 1| < \varepsilon$이다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하므로, 무한대로 발산하는 함수의 (1)의 (vi)과 (10)의 (i)에 의해 $1/\ln x$는 $(1, \infty)$ 위의 함수로서 $\infty$에서 $0$으로 수렴한다. [[laws-of-logarithm|로그의 성질]]의 (1)에 의해
$$
\frac{\ln(\lambda x)}{\ln x} = 1 + \ln \lambda \cdot \frac{1}{\ln x}
$$
이고, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)에 의해 이것은 $\infty$에서 $1$로, 그 역수 $\ln x/\ln(\lambda x)$도 $1$로 수렴한다.
$$
\begin{aligned}
\frac{|\operatorname{Pr}(\lambda x)| \ln x}{x} &= \lambda \cdot \frac{|\operatorname{Pr}(\lambda x)| \ln(\lambda x)}{\lambda x} \\
&\quad \cdot \frac{\ln x}{\ln(\lambda x)} \\
&= \lambda\,q(\lambda x)\,\frac{\ln x}{\ln(\lambda x)}
\end{aligned}
$$
이므로, 같은 항목의 (2)의 (i)에 의해 왼쪽은 $\infty$에서 $\lambda$로 수렴한다. 여기서 $q(x)$를 빼면 (2)의 함수이고, 극한은 $\lambda - 1$이다.

**3의 증명.** 지수·로그·거듭제곱의 무한대에서의 극한의 (5)에 의해 $(\ln x)/x$는 $\infty$에서 $0$으로 수렴하고, $1 < x$이면 이 값은 양수이다. 무한대로 발산하는 함수의 (10)의 (ii)에 의해 $x/\ln x$는 $(1, \infty)$ 위의 함수로서 $\infty$에서 $\infty$로 발산한다. $1 < x$이면
$$
\begin{aligned}
&|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)| \\
&\quad = \frac{x}{\ln x} \\
&\qquad \cdot \frac{\bigl(|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)|\bigr) \ln x}{x}
\end{aligned}
$$
이고, 둘째 인수는 (2)에 의해 양수 $\lambda - 1$로 수렴한다. 무한대로 발산하는 함수의 (9)의 (iii)에 의해 왼쪽은 $\infty$에서 $\infty$로 발산한다. 둘째 문장은 발산의 정의와 (1)이고, 셋째 문장은 $M = 0$인 경우이다.
:::

## 예시와 반례

:::example[$\lambda = 1.1$일 때의 개수]
$x < p \le 1.1x$인 소수 $p$의 개수를 직접 세고, (2)가 가리키는 크기 $0.1\,x/\ln x$와 나란히 적었습니다.

| $x$ | 개수 | $0.1\,x/\ln x$ |
|---|---|---|
| $10^2$ | $4$ | $2.17$ |
| $10^3$ | $16$ | $14.48$ |
| $10^4$ | $106$ | $108.57$ |
| $10^5$ | $861$ | $868.59$ |
| $10^6$ | $7216$ | $7238.24$ |

$x = 10^2$에서 센 네 소수는 $101$, $103$, $107$, $109$입니다.
:::

:::counterexample["충분히 큰"을 빼면: $\lambda = 1.1$, $x = 113$]
$1.1 \cdot 113 = 124.3$이고, $114$부터 $124$까지의 정수는 모두 소수가 아닙니다. 짝수를 빼면 $115 = 5 \cdot 23$, $117 = 9 \cdot 13$, $119 = 7 \cdot 17$, $121 = 11 \cdot 11$, $123 = 3 \cdot 41$입니다. 그래서 $113 < p \le 124.3$인 소수 $p$가 없습니다. (3)의 셋째 문장은 이런 $x$를 유한한 범위 안에 가둘 뿐, 없다고 말하지 않습니다.
:::

## 확인 질문

:::check[$\lambda = 1$이면 (2)와 (3)은 어떻게 되는가?]
$|\operatorname{Pr}(\lambda x)| - |\operatorname{Pr}(x)| = 0$이므로 (2)의 등식은 $0 = 0$으로 참이지만 (3)은 거짓입니다. (3)의 증명은 (2)의 극한 $\lambda - 1$이 양수라는 것을 씁니다.
:::

:::check[$x$가 커질 때 $|\operatorname{Pr}(\lambda x)|/|\operatorname{Pr}(x)|$는 어디로 수렴하는가? $x$는 $2$ 이상인 실수이다.]
$\lambda$로 수렴합니다. (2)의 증명에서 $|\operatorname{Pr}(\lambda x)| \ln x/x$는 $\lambda$로, $|\operatorname{Pr}(x)| \ln x/x$는 $1$로 수렴합니다. $2 \le x$이면 뒤의 것이 $0$이 아니므로 나눌 수 있습니다.
:::
