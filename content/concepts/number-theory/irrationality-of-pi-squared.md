---
title: π² 은 무리수이다
title_en: The Square of Pi Is Irrational
aliases: [π의 무리성, 파이는 무리수, irrationality of pi, irrationality of pi squared, 니븐의 증명]
kind: theorem
field: number-theory
msc: ["11J72"]
level: undergrad
summary: 다항함수 xⁿ(1 − x)ⁿ/n! 의 모든 계의 도함수는 0 과 1 에서 정수 값을 갖는다. π² 이 유리수라고 가정하면 이 함수로 0 보다 크고 1 보다 작은 정수를 만들 수 있어 모순이다. 따라서 π² 은 무리수이고 π 도 무리수이다.
requires: [rational-and-irrational-numbers, rational-numbers-field, arithmetic-of-irrational-numbers, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, prime-number, even-and-odd, mathematical-induction, factorial-from-zero, finite-sum-of-reals, series-indexed-from-zero, finite-sums-in-a-ring, ring-examples, binomial-coefficient, binomial-theorem, derivative, derivative-rules, chain-rule, higher-derivative, finite-sums-of-functions, differentiable-implies-continuous, mean-value-theorem, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivatives-of-cosine-and-sine, inverse-cosine, exponential-power-series, terms-of-convergent-series-tend-to-zero, limit-of-sequence, square-root-exists]
proof: full
sources:
  - ref: milla-transcendence-of-pi
    loc: "번호 없는 절 Introduction and Historical Overview 의 연표 (p.2)"
    checked: original
    note: "역사와 맥락 절의 근거이다. 출처는 π 의 초월성을 증명하는 글이고 무리성은 연표에서 다룬다."
  - ref: mathlib4-transcendental-numbers
    loc: "irrational_pi (Analysis_Real_Pi_Irrational.lean:284), 파일 머리의 설명 (Analysis_Real_Pi_Irrational.lean:12–37)"
    checked: original
    note: "π 가 무리수라는 정리의 형식 증명이다. (1 − x²)ⁿ cos(xθ) 의 [−1, 1] 위의 적분을 점화식으로 다루고, π/2 = a/b 라 가정해 양의 정수가 0 으로 가는 수 이하라는 모순을 얻는다. 이 항목은 π² 을 다루며 적분 대신 평균값 정리를 쓴다."
  - ref: bernard-bertot-rideau-strub-transcendence
    loc: "1절 Introduction (p.1)"
    checked: original
    note: "π 의 무리성, e 의 초월성, π 의 초월성의 세 증명이 같은 방법을 쓴다고 설명한다. 수가 유리수이거나 대수적이라고 가정해 등식을 하나 얻고, 한쪽은 해석으로 작음을, 다른 쪽은 산술로 큰 정수임을 보여 모순을 얻는 방법이다. 이 항목의 증명도 그 꼴이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이고, 유리수와 무리수는 [[rational-and-irrational-numbers|유리수와 무리수]]의 것이다. $j$계 도함수 $f^{(j)}$는 [[higher-derivative|고계 도함수]]의 것이다. 자연수 $n$에 대하여 함수 $f_n : \mathbb{R} \to \mathbb{R}$를
$$
f_n(x) = \frac{x^n (1 - x)^n}{n!}
$$
으로 정한다.

1. (보조함수) $n$을 자연수라 하자.
   - (i) $0 < x < 1$이면 $0 < f_n(x) < \dfrac{1}{n!}$이다.
   - (ii) $f_n$은 무한 번 미분가능하고, $j > 2n$인 모든 정수 $j$에서 $f_n^{(j)}$은 값이 $0$인 상수함수이다.
   - (iii) $0$ 이상인 모든 정수 $j$에 대하여 $f_n^{(j)}(0)$과 $f_n^{(j)}(1)$은 정수이다.
2. ($\pi^2$의 무리성) $\pi^2$은 무리수이다.
3. (따름) $\pi$, $1/\pi$, $\sqrt{\pi}$는 무리수이다. $r$이 $0$이 아닌 유리수이면 $r\pi$와 $r\pi^2$은 무리수이다.
:::

:::english
**Theorem.** For $n \in \mathbb{N}$ let $f_n(x) = x^n (1 - x)^n / n!$.

1. If $0 < x < 1$, then $0 < f_n(x) < 1/n!$. The function $f_n$ is infinitely differentiable, $f_n^{(j)} = 0$ for $j > 2n$, and $f_n^{(j)}(0)$ and $f_n^{(j)}(1)$ are integers for all $j \geq 0$.
2. The number $\pi^2$ is irrational.
3. Consequently $\pi$, $1/\pi$ and $\sqrt{\pi}$ are irrational, and so are $r\pi$ and $r\pi^2$ for every nonzero rational $r$.
:::

## 직관

$e$가 무리수라는 증명에서는 급수의 나머지에 $n!$을 곱해 $0$과 $1$ 사이에 낀 수를 얻었습니다. $\pi$에는 그렇게 바로 쓸 수 있는 급수가 없습니다. 대신 $\pi$를 특징짓는 것은 $\sin(\pi x)$가 $x = 0$과 $x = 1$에서 $0$이라는 사실입니다. 그래서 급수 대신 함수를 하나 준비합니다.

$f_n$은 두 가지 성질을 함께 갖도록 만든 함수입니다. $0$과 $1$ 사이에서는 $1/n!$보다 작아서 매우 납작합니다. 그런데도 두 끝점에서는 몇 번을 미분해도 값이 정수입니다. 분모의 $n!$은 함수를 작게 만들지만, $x^n$을 $n$번 넘게 미분할 때 나오는 계승이 끝점에서 그것을 지워 줍니다.

$\pi^2 = a/b$라고 가정하면 $f_n$의 도함수들에 정수를 곱해 더한 함수 $G$를 만들 수 있고, $G(0) + G(1)$은 정수입니다. 한편 평균값 정리로 계산하면 같은 수가 $\pi a^n f_n(c) \sin(\pi c)$ 꼴이라서 양수이면서 $\pi a^n/n!$보다 작습니다. $n!$은 $a^n$보다 훨씬 빨리 커지므로, $n$을 크게 잡으면 $0$과 $1$ 사이의 정수가 생겨 모순입니다.

## 증명

:::idea
$G'' + \pi^2 G = \pi^2 a^n f_n$이 되도록 $G$를 정한다. 그러면 $H(x) = G'(x)\sin(\pi x) - \pi G(x) \cos(\pi x)$의 도함수가 $\pi^2 a^n f_n(x) \sin(\pi x)$이고, $H(1) - H(0) = \pi(G(0) + G(1))$이다. 여기에 평균값 정리를 쓴다.
:::

:::hint[끝점에서의 도함수]
$n!\,f_n$을 $x$의 거듭제곱의 합으로 전개하면 $x^n$보다 낮은 차수의 항이 없다. $x = 1$에서는 $f_n(1 - x) = f_n(x)$를 쓴다.
:::

:::hint[G 의 계수]
$G = \sum_k (-1)^k a^{n-k} b^k f_n^{(2k)}$로 두고 $\pi^2 = a/b$를 써서 $G'' + \pi^2 G$를 계산하면 이웃한 항이 지워진다.
:::

:::proof
**(1)의 증명.** (i) $0 < x < 1$이면 $0 < x(1 - x) < 1$이다. $x < 1$, $1 - x < 1$이고 둘 다 양수이기 때문이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (2)와 (6)에 의해 $0 < x^n(1 - x)^n = (x(1 - x))^n < 1$이고, $n!$로 나누면 된다.

(ii) $\mathbb{R}$는 단위원을 갖는 가환환이므로([[ring-examples|환의 예]]) [[binomial-theorem|이항정리]]의 (1)을 $a = -x$, $b = 1$에 쓰면 $(1 - x)^n = \sum_{k=0}^{n} (-1)^k C(n, k)\, x^k$이다. 환의 유한 합과 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]은 한 항의 합과 끝항 떼기의 식이 같으므로 실수에서는 같은 수이다. 따라서
$$
f_n(x) = \sum_{j=0}^{2n} c_j x^j
$$
이고, 여기서 $0 \le j < n$이면 $c_j = 0$, $n \le j \le 2n$이면 $c_j = \dfrac{(-1)^{j-n} C(n, j - n)}{n!}$이다. 고계 도함수의 (8)에 의해 $f_n$은 무한 번 미분가능하고, $j > 2n$이면 $f_n^{(j)}$은 값이 $0$인 상수함수이다.

(iii) 고계 도함수의 (8)의 (iii)에 의해 $j \le 2n$이면 $f_n^{(j)}(0) = j!\,c_j$이고 $j > 2n$이면 $f_n^{(j)}(0) = 0$이다. $j < n$이면 $c_j = 0$이므로 값은 $0$이다. $n \le j \le 2n$이면
$$
f_n^{(j)}(0) = (-1)^{j-n} C(n, j - n) \cdot \frac{j!}{n!}
$$
이다. [[binomial-coefficient|이항계수]]는 정수이고, $j!/n!$은 $j = n$일 때 $1$이고 $(j + 1)!/n! = (j + 1) \cdot j!/n!$이므로 귀납법에 의해 정수이다. 따라서 $f_n^{(j)}(0)$은 정수이다.

모든 실수 $x$에서 $f_n(1 - x) = f_n(x)$이다. [[chain-rule|연쇄 법칙]]의 (2)와 $j$에 대한 귀납법에 의해, $0$ 이상인 모든 정수 $j$와 모든 실수 $x$에서
$$
(-1)^j f_n^{(j)}(1 - x) = f_n^{(j)}(x)
$$
이다. $j$에서의 등식의 양변을 미분하면 $j + 1$에서의 등식이 되기 때문이다. $x = 0$으로 두면 $f_n^{(j)}(1) = (-1)^j f_n^{(j)}(0)$이고, 이것도 정수이다.

**(2)의 증명.** $\pi^2$이 유리수라고 가정하자. $\pi^2 > 0$이므로 [[rational-numbers-field|유리수체]]의 (2)의 (ii)에 의해 $\pi^2 = a/b$인 자연수 $a$, $b$가 있다.

*함수 $G$.* $n$을 자연수라 하고, $f = f_n$으로 줄여 쓴다. 함수 $G : \mathbb{R} \to \mathbb{R}$를
$$
G(x) = \sum_{k=0}^{n} (-1)^k a^{n-k} b^k f^{(2k)}(x)
$$
로 정한다. (1)의 (iii)에 의해 $G(0)$과 $G(1)$은 정수이다. $G$는 [[finite-sums-of-functions|함수의 유한 합]]의 (6)의 (iii)에 의해 미분가능한 함수이고, 도함수는 항마다 미분한 합이다. 이것을 두 번 쓰면
$$
\begin{aligned}
&G''(x) \\
&= \sum_{k=0}^{n} (-1)^k a^{n-k} b^k f^{(2k+2)}(x) \\
&= -\sum_{k=1}^{n+1} (-1)^k a^{n-k+1} b^{k-1} f^{(2k)}(x)
\end{aligned}
$$
이다. 한편 $\pi^2 = a/b$이므로 $k \ge 1$이면 $\pi^2 a^{n-k} b^k = a^{n-k+1} b^{k-1}$이고
$$
\begin{aligned}
&\pi^2 G(x) = \pi^2 a^n f(x) \\
&\quad + \sum_{k=1}^{n} (-1)^k a^{n-k+1} b^{k-1} f^{(2k)}(x)
\end{aligned}
$$
이다. 두 식을 더하면 $1 \le k \le n$인 항이 지워지고, $k = n + 1$인 항은 $2n + 2 > 2n$이므로 (1)의 (ii)에 의해 $0$이다. 따라서 모든 실수 $x$에서
$$
G''(x) + \pi^2 G(x) = \pi^2 a^n f(x)
$$
이다.

*함수 $H$.* $H(x) = G'(x) \sin(\pi x) - \pi G(x) \cos(\pi x)$로 둔다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), [[derivative-rules|곱의 법칙]](그 항목의 (6))과 연쇄 법칙에 의해
$$
\begin{aligned}
H'(x) &= G''(x) \sin(\pi x) \\
&\quad + \pi G'(x) \cos(\pi x) \\
&\quad - \pi G'(x) \cos(\pi x) \\
&\quad + \pi^2 G(x) \sin(\pi x) \\
&= \pi^2 a^n f(x) \sin(\pi x)
\end{aligned}
$$
이다. $\sin 0 = \sin \pi = 0$, $\cos 0 = 1$, $\cos \pi = -1$이므로([[cosine-and-sine|코사인과 사인]]의 (2), [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) $H(1) = \pi G(1)$이고 $H(0) = -\pi G(0)$이다.

$H$는 미분가능한 함수이므로 연속함수이고([[differentiable-implies-continuous|미분가능하면 연속]]), 닫힌구간 $[0, 1]$에서 [[mean-value-theorem|평균값 정리]]를 쓰면 $H(1) - H(0) = H'(c)$인 $c \in (0, 1)$이 있다. 곧
$$
\pi \bigl( G(0) + G(1) \bigr) = \pi^2 a^n f(c) \sin(\pi c)
$$
이고, $\pi$로 나누면 $G(0) + G(1) = \pi a^n f(c) \sin(\pi c)$이다. $0 < \pi c < \pi$이므로 [[inverse-cosine|아크코사인]]의 (1)의 (ii)에 의해 $0 < \sin(\pi c)$이고, $\sin(\pi c) \le 1$이다. (1)의 (i)과 합하면
$$
0 < G(0) + G(1) < \frac{\pi a^n}{n!}
$$
이다.

*모순.* 이 부등식은 모든 자연수 $n$에 대하여, 그 $n$으로 만든 $G$에서 성립한다. [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해 $n$에서의 값이 $a^n/n!$인 급수는 수렴하므로, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)에 의해 $a^n/n!$은 $0$으로 수렴한다. 따라서 $\pi a^n/n! < 1$인 자연수 $n$이 있다. 이 $n$에서 $G(0) + G(1)$은 $0$보다 크고 $1$보다 작은 정수이다. [[prime-number|소수]]의 (Z1)에 의해 그런 정수는 없으므로 모순이다. 따라서 $\pi^2$은 무리수이다.

**(3)의 증명.** $\pi$가 유리수이면 $\pi^2 = \pi\pi$도 유리수가 되어 (2)와 모순이므로 $\pi$는 무리수이다. 나머지는 [[arithmetic-of-irrational-numbers|무리수의 산술과 로그의 비]]의 (1)의 (ii)–(iv)에서 나온다.
:::

## 예시와 반례

:::example[n = 2 일 때 끝점에서의 값]
$f_2(x) = \dfrac{x^2 - 2x^3 + x^4}{2}$입니다. $f_2$, $f_2'$은 $0$과 $1$에서 모두 $0$입니다. 그다음 값은 아래와 같고 모두 정수입니다.

| $j$ | $f_2^{(j)}(0)$ | $f_2^{(j)}(1)$ |
|---|---|---|
| $2$ | $1$ | $1$ |
| $3$ | $-6$ | $6$ |
| $4$ | $12$ | $12$ |

$j \ge 5$이면 값은 $0$입니다. 증명의 $G$에서는 $G(0) + G(1) = 2(-ab + 12b^2) = 24b^2 - 2ab$입니다.
:::

:::example[π² 이 10 이 아니라는 것]
$\pi^2 = 9.869\cdots$는 $10$에 가깝습니다. $\pi^2 = 10$이라고 가정하면 $a = 10$, $b = 1$이고, $\pi \cdot 10^n/n!$은 처음에는 커지다가 $n = 26$에서 처음으로 $1$보다 작아집니다. 그 $n$에서 $G(0) + G(1)$이 $0$과 $1$ 사이의 정수가 되어 모순이 드러납니다. 분자 $a$를 키우면 필요한 $n$은 줄지 않고, 얼마든지 커집니다.
:::

:::counterexample[계승으로 나누지 않은 함수]
$n!$로 나누지 않은 $g(x) = x^n(1 - x)^n$도 끝점에서 모든 계의 도함수가 정수입니다. 그러나 이 함수로 같은 계산을 하면 위쪽 어림은 $\pi a^n g(c)$이고, $[0, 1]$에서 $g$의 가장 큰 값은 $4^{-n}$이라서 $\pi (a/4)^n$까지만 작아집니다. $\pi^2 = a/b$이면 $a > 9$이므로 이 수는 $n$과 함께 커지고 모순이 나오지 않습니다.
:::

## 역사와 맥락

Milla의 글에 실린 연표는 람베르트가 1768년에 $\pi$가 무리수임을 증명하고 초월수일 것이라 추측했으며, 에르미트가 1873년에 $\pi$와 $\pi^2$이 무리수임을 증명했고, 니븐이 1947년에 에르미트의 증명을 한 쪽 분량으로 줄였다고 적습니다.

## 확인 질문

:::check[$\pi$가 무리수라는 것만 알 때 $\pi^2$이 무리수라고 할 수 있는가?]
할 수 없습니다. $\sqrt{2}$는 무리수이지만 제곱은 $2$입니다. 거꾸로 $\pi^2$이 무리수이면 $\pi$는 무리수입니다. 그래서 (2)는 "$\pi$는 무리수이다"보다 센 주장이고, 이 항목은 (2)를 먼저 증명했습니다.
:::

:::check[이 증명에서 $\pi$의 성질은 어디에 쓰였는가?]
$\sin(\pi x)$가 $x = 0$과 $x = 1$에서 $0$이고 그 사이에서 양수라는 데에 쓰였습니다. $x = 0, 1$에서 $0$이라는 것은 $H(0)$과 $H(1)$에서 $G'$이 든 항을 없애고, 사이에서 양수라는 것은 $G(0) + G(1) > 0$을 줍니다. $\pi$ 대신 $2\pi$를 넣으면 $\sin(2\pi x)$의 부호가 사이에서 바뀝니다. 그러면 평균값 정리가 주는 점 $c$에서 $\sin(2\pi c)$가 양수인지 알 수 없어, 끝점의 값으로 만든 정수가 $0$보다 크다고 말할 수 없습니다.
:::
