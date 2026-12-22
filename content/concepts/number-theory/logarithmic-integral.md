---
title: 로그 적분
title_en: The Logarithmic Integral
aliases: [로그 적분 Li, 소수의 개수와 로그 적분, logarithmic integral]
kind: theorem
field: number-theory
msc: ["11N05", "26A36"]
level: undergrad
summary: "2 이상인 실수 x 에서 1/ln t 를 2 부터 x 까지 적분한 값을 로그 적분 Li(x) 라 한다. 로피탈의 법칙으로 Li(x) 와 x/ln x 의 비가 1 로 수렴함을 보이고, 소수 정리와 합쳐 x 이하인 소수의 개수와 Li(x) 의 비도 1 로 수렴함을 얻는다."
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, real-valued-function, interval, continuous-function, continuity-of-sum-and-product, derivative, derivative-rules, derivative-and-monotonicity, oriented-integral, fundamental-theorem-of-calculus-second-form, natural-logarithm, exponential-function, unbounded-interval-notation, limit-at-infinity, limit-laws-at-infinity, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, lhopital-rule, lhopital-rule-infinite-form, prime-counting, prime-number-theorem]
proof: full
sources:
  - ref: garcia-prime-number-theorem-capstone
    loc: "2절 Prime Number Theorem, Theorem 2.1 (p. 3) 과 그 뒤의 로피탈 계산 (p. 4), Remark 2.3 과 Table 1 (p. 5)"
    checked: original
    note: "로그 적분의 정의와 진술 (3)은 출처의 Theorem 2.1 이고, 출처는 이것을 소수 정리의 첫 꼴로 적는다. 진술 (2)는 p. 4 의 로피탈 계산이다. 출처는 도함수의 비를 계산한 식만 적고, 이 항목은 분모의 도함수가 0 이 되는 점 때문에 범위를 exp(1) 보다 큰 곳으로 줄이는 것까지 적는다. 출처는 (2)로 두 꼴이 동치라고 한 뒤 x/log x 꼴을 증명하고, 이 항목의 (3)도 그 순서를 따른다. Remark 2.3 은 비가 1 로 간다고 해서 차가 작게 남는 것은 아니라고 하며 x² + x 와 x² 를 들고, 예 '로그 적분과 $x/\\ln x$의 차' 는 같은 점을 로그 적분에서 본다."
  - ref: stein-elementary-number-theory
    loc: "1.2.5 소절 How Many Primes are There?, Conjecture 1.2.11 과 그 앞뒤의 문단, Example 1.2.12 (p. 18)"
    checked: original
    note: "출처는 같은 식으로 Li(x) 를 정하고 Li(2) = 0 이라고 적는다. 출처가 Li(x) 를 쓰는 곳은 리만 가설과 동치라고 적은 추측이고, 이 항목은 그 추측을 다루지 않는다. Example 1.2.12 는 x = 4 · 10²² 에서 π(x), Li(x), x/(log(x) − 1) 의 값을 나란히 적는다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$\ln$은 [[natural-logarithm|자연로그]]의 것이고, $[2, \infty)$, $(2, \infty)$는 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이다. 적분은 [[oriented-integral|방향 있는 적분]], 미분가능한 함수와 도함수는 [[derivative|미분계수와 도함수]], 순증가는 [[derivative-and-monotonicity|도함수와 증가·감소]]의 것이다. $\infty$에서의 수렴과 기호 $\lim_{x \to \infty}$는 [[limit-at-infinity|무한대에서의 극한]], $|\operatorname{Pr}(x)|$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이다.

$2 \le t$이면 $0 < \ln t$이므로 $t$에서의 값이 $\dfrac{1}{\ln t}$인 함수 $[2, \infty) \to \mathbb{R}$가 있고, 이것은 연속함수이다(아래 증명). 따라서 $2 \le x$인 실수 $x$마다
$$
\operatorname{Li}(x) = \int_2^x \frac{1}{\ln t}\,dt
$$
가 정해진다. 이 수를 $x$에서의 **로그 적분**(logarithmic integral)이라 하고, 이 식으로 정한 함수를 $\operatorname{Li} : [2, \infty) \to \mathbb{R}$로 쓴다. 다음이 성립한다.

1. (도함수와 부호) $\operatorname{Li}(2) = 0$이다. $\operatorname{Li}$는 미분가능한 함수이고 $2 \le x$인 모든 $x$에서 $\operatorname{Li}'(x) = \dfrac{1}{\ln x}$이다. $\operatorname{Li}$는 순증가이고, $2 < x$이면 $0 < \operatorname{Li}(x)$이다.
2. ($x/\ln x$와의 비) $[2, \infty)$ 위의 함수로서
   $$
   \lim_{x \to \infty} \frac{\operatorname{Li}(x) \ln x}{x} = 1
   $$
   이다.
3. (소수의 개수와의 비) $(2, \infty)$ 위의 함수로서
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|}{\operatorname{Li}(x)} = 1
   $$
   이다.
:::

:::english
$\ln$ is the natural logarithm, and $[2, \infty)$ and $(2, \infty)$ are as in the entry on notation for unbounded intervals. Integrals are as in the entry on oriented integrals, differentiable functions and derivatives are as in the entry on derivatives, and strictly increasing functions are as in the entry on derivatives and monotonicity. Convergence at $\infty$ and the symbol $\lim_{x \to \infty}$ are as in the entry on limits at infinity, and $|\operatorname{Pr}(x)|$ is as in the entry on the set and number of primes up to $x$.

If $2 \le t$, then $0 < \ln t$, so there is a function $[2, \infty) \to \mathbb{R}$ whose value at $t$ is $\dfrac{1}{\ln t}$, and it is continuous (see the proof). Hence for every real number $x$ with $2 \le x$
$$
\operatorname{Li}(x) = \int_2^x \frac{1}{\ln t}\,dt
$$
is defined. This number is called the **logarithmic integral** at $x$, and the function defined by this formula is written $\operatorname{Li} : [2, \infty) \to \mathbb{R}$. The following hold.

1. (Derivative and sign) $\operatorname{Li}(2) = 0$. $\operatorname{Li}$ is a differentiable function, and $\operatorname{Li}'(x) = \dfrac{1}{\ln x}$ for every $x$ with $2 \le x$. $\operatorname{Li}$ is strictly increasing, and if $2 < x$, then $0 < \operatorname{Li}(x)$.
2. (Ratio to $x/\ln x$) As a function on $[2, \infty)$,
   $$
   \lim_{x \to \infty} \frac{\operatorname{Li}(x) \ln x}{x} = 1.
   $$
3. (Ratio to the number of primes) As a function on $(2, \infty)$,
   $$
   \lim_{x \to \infty} \frac{|\operatorname{Pr}(x)|}{\operatorname{Li}(x)} = 1.
   $$
:::

## 직관

$t$ 근처의 수가 소수일 비율이 대략 $1/\ln t$라면, $2$부터 $x$까지의 소수의 개수는 그 비율을 $2$부터 $x$까지 모은 값, 곧 $\operatorname{Li}(x)$쯤일 것입니다. $x/\ln x$는 $0$부터 $x$까지의 비율을 모두 끝의 값 $1/\ln x$로 바꿔 놓고 모은 것과 같습니다. $\ln t$는 천천히 변하므로 $x$가 크면 두 값의 비는 $1$에 가깝습니다. (2)가 그 말입니다.

그래서 소수 정리를 $x/\ln x$로 적든 $\operatorname{Li}(x)$로 적든 같은 정리입니다. 비의 극한만으로는 두 함수 가운데 어느 쪽이 소수의 개수에 더 가까운지 가릴 수 없습니다.

## 증명

:::idea
$\operatorname{Li}(x)$와 $x/\ln x$의 도함수의 비는 $\dfrac{1}{1 - 1/\ln x}$이고 $1$로 간다. 분모 $x/\ln x$가 $\infty$로 발산하므로 로피탈의 법칙을 쓸 수 있다. 다만 $x/\ln x$의 도함수는 $\ln x = 1$인 곳에서 $0$이므로 그보다 큰 $x$만 본다.
:::

:::hint
$\operatorname{Li}$의 도함수는 적분을 계산하지 않고도 알 수 있습니다.
:::

:::hint
$x/\ln x$를 미분하면 $\dfrac{\ln x - 1}{(\ln x)^2}$입니다. 이 값이 $0$이 아닌 범위는 어디입니까?
:::

:::proof
$I = [2, \infty)$로 두자. 유계가 아닌 구간의 기호의 (1)과 (2)의 (i)에 의해 $I$는 구간이고 위로 유계가 아니다. $2 \le x$이면 자연로그의 (3)에 의해 $0 < \ln x$이다. 자연로그의 (2)에 의해 $\ln$은 미분가능한 연속함수이고, [[continuous-function|연속함수]]의 (5)에 의해 $I$로 제한한 것도 연속이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $t$에서의 값이 $1/\ln t$인 함수 $I \to \mathbb{R}$는 연속함수이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 이 함수는 $I$의 어느 두 점 사이에서도 적분가능하므로 $\operatorname{Li}$가 정해진다.

**1의 증명.** 기본정리의 (6)과 (4)를 밑점 $2$에 쓰면 $\operatorname{Li}(2) = 0$이고, $\operatorname{Li}$는 미분가능하며 $\operatorname{Li}'(x) = 1/\ln x$이다. 모든 $x \in I$에서 이 값이 양수이므로 도함수와 증가·감소의 (4)에 의해 $\operatorname{Li}$는 순증가이다. 따라서 $2 < x$이면 $0 = \operatorname{Li}(2) < \operatorname{Li}(x)$이다.

**2의 증명.** $x \in I$에서 $g(x) = \dfrac{x}{\ln x}$로 두면 $0 < g(x)$이다. [[lhopital-rule-infinite-form|로피탈의 법칙 (∞/∞ 꼴)]]을 구간 $I$, $f = \operatorname{Li}$, 이 $g$에 경우 (다)로 쓴다. $a = \exp(1)$로 둔다. 가정을 하나씩 확인한다.

- (미분가능과 $g' \ne 0$) $\operatorname{Li}$는 (1)에 의해, $g$는 [[derivative|미분계수와 도함수]]의 (1), (2)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $I$에서 미분가능하고, $u \in I$에서
  $$
  \begin{aligned}
  g'(u) &= \frac{\ln u - u \cdot u^{-1}}{(\ln u)^2} \\
  &= \frac{\ln u - 1}{(\ln u)^2}
  \end{aligned}
  $$
  이다. $u \in I$이고 $a < u$이면 자연로그의 (3)과 [[exponential-function|지수함수]]의 (1)에 의해 $1 = \ln a < \ln u$이므로 $0 < g'(u)$이다.
- ($g$의 발산) [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/x$는 $\infty$에서 $0$으로 수렴하고 $I$에서 양수이다. [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (10)의 (ii)에 의해 그 역수 $g$는 $\infty$에서 $\infty$로 발산한다.
- (도함수의 비) $A = \{u \in I : a < u\}$의 원소 $u$에서
  $$
  \begin{aligned}
  \frac{\operatorname{Li}'(u)}{g'(u)} &= \frac{1}{\ln u} \cdot \frac{(\ln u)^2}{\ln u - 1} \\
  &= \frac{1}{1 - \dfrac{1}{\ln u}}
  \end{aligned}
  $$
  이다. 지수·로그·거듭제곱의 무한대에서의 극한의 (2)와 무한대로 발산하는 함수의 (1)의 (vi), (10)의 (i)에 의해 $A$ 위의 함수 $1/\ln u$는 $\infty$에서 $0$으로 수렴하므로, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)에 의해 이 비는 $\infty$에서 $1$로 수렴한다.

$g$는 $I$에서 $0$이 되지 않으므로 [[lhopital-rule|로피탈의 법칙 (0/0 꼴)]]의 $Z$는 $I$이다. 로피탈의 법칙 (∞/∞ 꼴)의 (1)의 (ii)에 의해 $\operatorname{Li}(x)/g(x) = \operatorname{Li}(x) \ln x/x$는 $\infty$에서 $1$로 수렴한다.

**3의 증명.** $2 < x$이면 (1)에 의해 $0 < \operatorname{Li}(x)$이고
$$
\frac{|\operatorname{Pr}(x)|}{\operatorname{Li}(x)} = \frac{|\operatorname{Pr}(x)| \ln x/x}{\operatorname{Li}(x) \ln x/x}
$$
이다. [[prime-number-theorem|소수 정리]]의 (1)과 이 항목의 (2)에 의해, 그리고 무한대에서의 극한의 (6)의 (iii)에 의해 분자와 분모는 $(2, \infty)$ 위의 함수로서 $\infty$에서 $1$로 수렴한다. 무한대에서의 극한의 성질의 (2)의 (iii)에 의해 몫도 $1$로 수렴한다.
:::

## 예시와 반례

:::example[로그 적분과 $x/\ln x$의 차]
$2 \le x$에서 $D(x) = \operatorname{Li}(x) - \dfrac{x}{\ln x}$로 두면 증명에서 구한 도함수에 의해
$$
\begin{aligned}
D'(x) &= \frac{1}{\ln x} - \frac{\ln x - 1}{(\ln x)^2} \\
&= \frac{1}{(\ln x)^2}
\end{aligned}
$$
입니다. 그래서 $D$는 순증가입니다. $D(2) = -2/\ln 2$는 약 $-2.89$로 음수이고, $x = 10$에서는 $\operatorname{Li}(10) \approx 5.12$, $10/\ln 10 \approx 4.34$여서 이미 양수입니다. $2$부터 $x$까지 $1/(\ln t)^2$을 적분하면 $(x - 2)/(\ln x)^2$ 이상이므로 $D$는 $\infty$에서 $\infty$로 발산합니다. 비는 $1$로 가는데 차는 끝없이 커집니다.
:::

:::counterexample[로피탈의 가정을 $2 \le x$ 전체에서 확인하려 하면: $x = \exp(1)$]
$g(x) = x/\ln x$의 도함수 $(\ln x - 1)/(\ln x)^2$은 $x = \exp(1)$에서 $0$이고, $\exp(1) \approx 2.718$은 $[2, \infty)$에 있습니다. 그래서 $A$를 $[2, \infty)$ 전체로 잡으면 "$A$의 모든 점에서 $g'(u) \ne 0$"이 깨집니다. $\infty$에서의 극한은 큰 $x$의 값만으로 정해지므로 $\exp(1)$보다 큰 곳만 보면 됩니다.
:::

## 확인 질문

:::check[적분을 $2$ 대신 $3$에서 시작하면 (2)와 (3)이 바뀌는가?]
바뀌지 않습니다. $3 \le x$에서 $\int_3^x \frac{1}{\ln t}\,dt = \operatorname{Li}(x) - \operatorname{Li}(3)$이고, 상수 $\operatorname{Li}(3)$에 $\ln x/x$를 곱한 것은 $0$으로 수렴하기 때문입니다. (3)의 비는 $3 < x$에서 정해집니다.
:::

:::check[$1$에서 시작하는 적분으로 정하지 않은 까닭은?]
$\ln 1 = 0$이므로 $1/\ln t$가 $t = 1$에서 정해지지 않기 때문입니다. 이 항목의 적분은 닫힌구간 위의 연속함수의 적분이고, $2 \le t$이면 $\ln t$는 $\ln 2$ 이상이어서 이 문제가 없습니다.
:::
