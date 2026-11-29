---
title: p-적분
title_en: p-Integrals
aliases: [p-적분 판정, 거듭제곱의 이상적분, 지수함수의 이상적분, 로그의 이상적분, p-test for integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 양수 a 와 실수 p 에 대하여 x 의 −p 제곱의 a 부터 무한대까지의 이상적분은 정확히 p > 1 일 때 수렴하고, 0 부터 양수 b 까지의 이상적분은 정확히 p < 1 일 때 수렴하며, 수렴하지 않을 때는 무한대로 발산한다. 값도 구하고, 0 부터 무한대까지의 이상적분은 어느 p 에서도 발산함을 보인다. exp(−ax) 의 0 부터 무한대까지의 이상적분과 자연로그의 0 부터 1 까지의 이상적분도 구한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, unbounded-interval-notation, real-valued-function, derivative, derivative-rules, derivative-and-monotonicity, natural-logarithm, exponential-function, real-power, oriented-integral, linearity-of-the-integral, change-of-variables, fundamental-theorem-of-calculus-first-form, integrals-with-logarithm-and-exponential, one-sided-limit, function-diverges-to-infinity, limit-of-composition, limits-of-exponential-logarithm-and-powers, improper-integral, improper-integral-on-open-interval]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절 Proposition 5.5.2 와 그 증명 (p.214–215); 5.5.2 소절 연습문제 5.5.1 (p.224)
    checked: original
    note: "출처의 Proposition 5.5.2(p.214–215, 'p-test for integrals')는 ∫_1^∞ x^{−p} dx 가 p > 1 이면 1/(p − 1) 로 수렴하고 0 < p ≤ 1 이면 발산하며, ∫_0^1 x^{−p} dx 가 0 < p < 1 이면 1/(1 − p) 로 수렴하고 p ≥ 1 이면 발산한다고 진술한다. 첫 진술은 p > 0 만 다루고 p ≤ 0 은 말하지 않는다. 증명은 미적분의 기본정리로 p > 1 의 무한 끝만 보이고 p = 1 은 따로 다루라는 힌트와 함께 나머지를 독자에게 맡기며, 연습문제 5.5.1(p.224)이 그 나머지를 묻는다. 이 항목의 (1), (2)는 아래 끝을 일반의 양수 a, 위 끝을 일반의 양수 b 로 하고 p 를 모든 실수로 넓혀 모든 경우를 증명하며, 발산하는 경우는 무한대로 발산한다는 것까지 진술한다. 예시 '0 부터 8 까지의 x 의 −2/3 제곱'은 출처 진술의 둘째 부분(0 < p < 1)과 같은 꼴에서 위 끝을 바꾼 것이다. 반례 '역수 함수의 두 끝'의 두 발산은 출처 진술의 두 부분에서 p = 1 인 경우와 같은 대상, 같은 결론이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Example 3.4.2, trench_real_analysis.tex:11171–11199; Example 3.4.3, tex:11201–11227; Example 3.4.6, tex:11253–11263; Example 3.4.17, tex:11942–11957; 연습문제 3.4.4 (c)(d)(e), tex:11986–12008; 연습문제 3.4.5 (a), tex:12009–12022"
    checked: original
    note: "출처 Example 3.4.3(tex:11201–11227)은 ∫_1^∞ x^{−p} dx 가 p > 1 이면 (p − 1)^{−1} 이고 p ≤ 1 이면 ∞ 라고 계산하고, 이 항목의 (1)에서 a = 1 인 경우이다. Example 3.4.2(tex:11171–11199)는 [0, 1) 위의 (1 − x)^{−p} 를 같은 꼴로 계산하고, (2)와 같은 발상이다(끝점이 오른쪽이고 1 − x 의 거듭제곱이다). Example 3.4.17(tex:11942–11957)은 치환 1/t 로 ∫_0^1 t^q dt 가 정확히 q > −1 일 때 수렴한다는 것을 얻고, 이것은 (2)를 b = 1, q = −p 로 쓴 것과 같다. Example 3.4.6(tex:11253–11263)은 ∫_0^1 log x dx = −1 을 x log x − x 로 구하고, 이 항목의 (5)는 같은 원시함수로 같은 값을 얻는다. 연습문제 3.4.4 (c)(d)(e)(tex:11986–12008)는 ∫_0^∞ e^{−px}, ∫_0^1 x^{−p}, ∫_0^∞ x^{−p} 가 있는 p 를 묻고, 이 항목의 (4), (2), (3)이 그 답이다. 연습문제 3.4.5 (a)(tex:12009–12022)의 ∫_0^∞ e^{−x} x^n dx 에서 n = 0 인 것은 (4)의 a = 1 이다. 확인 질문 '0 부터 무한대까지 exp(−2x) 의 이상적분은 무엇인가?'는 연습문제 3.4.4 (c)에서 p = 2 인 경우이다. 반례 '역수 함수의 두 끝'의 ∫_1^∞ x^{−1} dx 의 발산은 Example 3.4.3 의 p = 1 인 경우(tex:11217–11225)와 같다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
$\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]], $\exp$는 [[exponential-function]], 양수의 실수 거듭제곱 $x^r$은 [[real-power]]의 것이고, 국소 적분가능, 이상적분, 이상적분이 $\infty$로 발산한다는 것, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이며, 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 아래에서 $p$는 실수이고, $x^{-p}$는 $x$에서의 값이 $x^{-p}$인 함수 $\mathbb{R}_{>0} \to \mathbb{R}$, $\ln x$는 $\ln : \mathbb{R}_{>0} \to \mathbb{R}$, $\exp(-ax)$는 $x$에서의 값이 $\exp(-ax)$인 함수 $\mathbb{R} \to \mathbb{R}$이며, 이상적분은 더 큰 정의역의 약속으로 이 함수들을 구간에 제한한 것의 이상적분이다.

1. (무한대까지) $a$가 양의 실수이면, $\int_a^\infty x^{-p}\,dx$는 정확히 $1 < p$일 때 수렴하고, 그때
   $$
   \int_a^\infty x^{-p}\,dx = \frac{a^{1-p}}{p - 1}
   $$
   이다. $p \le 1$이면 이 이상적분은 $\infty$로 발산한다.
2. ($0$부터) $b$가 양의 실수이면, $(0, b]$ 위의 $x^{-p}$의 이상적분 $\int_0^b x^{-p}\,dx$는 정확히 $p < 1$일 때 수렴하고, 그때
   $$
   \int_0^b x^{-p}\,dx = \frac{b^{1-p}}{1 - p}
   $$
   이다. $1 \le p$이면 이 이상적분은 $\infty$로 발산한다.
3. ($0$부터 무한대까지) 어느 실수 $p$에서도 $\mathbb{R}_{>0} = (0, \infty)$ 위의 $x^{-p}$의 이상적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 발산한다.
4. (지수함수) 실수 $a$에 대하여 $[0, \infty)$ 위의 $\exp(-ax)$의 이상적분은 정확히 $0 < a$일 때 수렴하고, 그때
   $$
   \int_0^\infty \exp(-ax)\,dx = \frac{1}{a}
   $$
   이다. $a \le 0$이면 이 이상적분은 $\infty$로 발산한다.
5. (자연로그) $(0, 1]$ 위의 $\ln$의 이상적분은 수렴하고 $\int_0^1 \ln x\,dx = -1$이다.
:::

:::english
$\mathbb{R}_{>0}$ and $\ln$ are as in [[natural-logarithm]], $\exp$ as in [[exponential-function]], and real powers $x^r$ of positive numbers as in [[real-power]]; local integrability, improper integrals, divergence of an improper integral to $\infty$, and the convention on larger domains are as in [[improper-integral]]; improper integrals at both ends are as in [[improper-integral-on-open-interval]]. Below, $p$ is a real number; $x^{-p}$ denotes the function $\mathbb{R}_{>0} \to \mathbb{R}$ whose value at $x$ is $x^{-p}$, $\ln x$ the function $\ln : \mathbb{R}_{>0} \to \mathbb{R}$, and $\exp(-ax)$ the function $\mathbb{R} \to \mathbb{R}$ whose value at $x$ is $\exp(-ax)$; the improper integrals are those of the restrictions of these functions to intervals, by the convention on larger domains.

1. (Up to infinity) If $a$ is a positive real, then $\int_a^\infty x^{-p}\,dx$ converges exactly when $1 < p$, and then
   $$
   \int_a^\infty x^{-p}\,dx = \frac{a^{1-p}}{p - 1}.
   $$
   If $p \le 1$, this improper integral diverges to $\infty$.
2. (From $0$) If $b$ is a positive real, then the improper integral $\int_0^b x^{-p}\,dx$ of $x^{-p}$ over $(0, b]$ converges exactly when $p < 1$, and then
   $$
   \int_0^b x^{-p}\,dx = \frac{b^{1-p}}{1 - p}.
   $$
   If $1 \le p$, this improper integral diverges to $\infty$.
3. (From $0$ to infinity) For no real $p$ does the improper integral of $x^{-p}$ over $\mathbb{R}_{>0} = (0, \infty)$ converge in the sense of [[improper-integral-on-open-interval]]; it diverges.
4. (Exponential function) For a real number $a$, the improper integral of $\exp(-ax)$ over $[0, \infty)$ converges exactly when $0 < a$, and then
   $$
   \int_0^\infty \exp(-ax)\,dx = \frac{1}{a}.
   $$
   If $a \le 0$, this improper integral diverges to $\infty$.
5. (Natural logarithm) The improper integral of $\ln$ over $(0, 1]$ converges, and $\int_0^1 \ln x\,dx = -1$.
:::

## 직관

$x^{-p}$의 그래프 아래 넓이를 무한대까지 재면, $p$가 클수록 함수가 빨리 작아져 넓이가 유한해집니다. 경계는 $p = 1$이고, $x^{-1}$은 넓이가 로그만큼 한없이 자랍니다. $0$ 근처에서는 거꾸로 $p$가 작을수록 함수가 덜 커져 넓이가 유한하고, 경계는 다시 $p = 1$입니다. 그래서 $(0, \infty)$ 전체에서는 두 끝의 조건 $1 < p$와 $p < 1$을 함께 만족하는 $p$가 없습니다((3)). 비가 오는 날 지붕 끝에서 떨어지는 물줄기에 비유하면, 물줄기가 가늘어지는 빠르기(여기서는 $p$)가 어떤 문턱을 넘어야 받은 물의 양이 유한합니다. 비유가 맞지 않는 곳은, 실제 물의 양은 언제나 유한하다는 것입니다.

## 증명

:::idea
닫힌구간 위의 적분을 원시함수로 구한 뒤, 끝으로 갈 때의 거듭제곱·로그·지수함수의 극한([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]])을 쓴다.
:::

:::hint
$p \ne 1$이면 $\int_a^x t^{-p}\,dt = (x^{1-p} - a^{1-p})/(1 - p)$이고, $x^{1-p}$이 $\infty$에서 어떻게 되는지는 $1 - p$의 부호로 정해집니다.
:::

:::proof
"발산 (9)"처럼 쓴 것은 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 번호이고, "극한 (3)"은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 번호, "이상적분 (2)"는 [[improper-integral|이상적분]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호이다. 다음을 여러 번 쓴다.

- (ㄱ) $J$가 $[a, \infty)$이고 $a$가 양수이면 $J \subseteq \mathbb{R}_{>0}$이고 $\infty$는 $J$의 자리이다(이상적분 (6)의 (ii)). $\mathbb{R}_{>0}$ 위의 함수가 $\infty$에서 $L$로 수렴하거나 $\infty$($-\infty$)로 발산하면 그 $J$로의 제한도 그렇다(발산 (1)의 (vi)). $J$가 $(0, b]$이고 $b$가 양수이면 $J \subseteq \mathbb{R}_{>0}$이고 $0^+$는 $J$의 자리이며(이상적분 (6)의 (iii)), 같은 이유로 $0^+$에서의 수렴과 발산이 $J$로의 제한에 옮겨 간다.
- (ㄴ) $\mathbb{R}_{>0}$ 위에서 $x^{-p}$는 [[real-power]]의 (6)의 (ii)에 의해 단조이므로, 그 제한은 구간마다 단조이고 이상적분 (1)의 (iii)에 의해 국소 적분가능하다. $\ln$은 [[natural-logarithm]]의 (3)에 의해 순증가, $\exp(-ax)$는 [[exponential-function|지수함수]]의 (2)에 의해 $a$의 부호에 따라 단조이거나($0 \le a$이면 $x < y$에서 $-ay \le -ax$이므로 단조감소, $a < 0$이면 단조증가) 상수이므로 같은 이유로 국소 적분가능하다.

**1의 증명.** $J = [a, \infty)$, $F(x) = \int_a^x t^{-p}\,dt$라 하자. $p \ne 1$이면 $-p \ne -1$이므로 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (3)과 [[oriented-integral]]의 (5)에 의해
$$
F(x) = \frac{x^{1-p} - a^{1-p}}{1 - p}
$$
이고, $p = 1$이면 같은 항목의 (1)에 의해 $F(x) = \ln x - \ln a$이다.

$1 < p$이면 $1 - p < 0$이므로 극한 (3)에 의해 $x^{1-p}$는 $\infty$에서 $0$으로 수렴하고, 발산 (12)의 (i), (ii)에 의해 $F$는 $\infty$에서 $(0 - a^{1-p})/(1 - p) = a^{1-p}/(p - 1)$로 수렴한다((ㄱ)). 이상적분 (2)의 (ii)에 의해 $F$는 $J$의 오른쪽 끝에서 그 값으로 수렴한다.

$p < 1$이면 $0 < 1 - p$이므로 극한 (3)에 의해 $x^{1-p}$는 $\infty$에서 $\infty$로 발산하고, $(1 - p)^{-1}$이 양수이므로 발산 (9)의 (ii)에 의해 그 상수배도, 발산 (9)의 (i)에 의해 상수 $-a^{1-p}(1 - p)^{-1}$을 더한 $F$도 $\infty$에서 $\infty$로 발산한다. $p = 1$이면 극한 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하고 발산 (9)의 (i)에 의해 $F$도 그렇다. 어느 경우든 이상적분 (6)의 (ii)에 의해 $F$는 $J$의 오른쪽 끝에서 $\infty$로 발산하므로 이 이상적분은 $\infty$로 발산하고, 이상적분 (6)의 (iv)에 의해 수렴하지 않는다. 따라서 수렴하는 것은 정확히 $1 < p$일 때이다.

**2의 증명.** $J = (0, b]$, $G(x) = \int_x^b t^{-p}\,dt$라 하자. 같은 근거로 $p \ne 1$이면 $G(x) = (b^{1-p} - x^{1-p})/(1 - p)$이고, $p = 1$이면 $G(x) = \ln b - \ln x$이다. $p < 1$이면 $0 < 1 - p$이므로 극한 (3)에 의해 $x^{1-p}$는 $0^+$에서 $0$으로 수렴하고, (ㄱ)과 발산 (12)에 의해 $G$는 $0^+$에서 $b^{1-p}/(1 - p)$로 수렴하며, 이상적분 (2)의 (iv)에 의해 $J$의 왼쪽 끝에서 그 값으로 수렴한다. $1 < p$이면 $1 - p < 0$이므로 극한 (3)에 의해 $x^{1-p}$는 $0^+$에서 $\infty$로 발산하고, $G(x) = (p - 1)^{-1}x^{1-p} - (p - 1)^{-1}b^{1-p}$이므로 발산 (9)의 (ii), (i)에 의해 $G$는 $0^+$에서 $\infty$로 발산한다. $p = 1$이면 극한 (2)에 의해 $\ln$은 $0^+$에서 $-\infty$로 발산하므로 발산 (3)에 의해 $-\ln$은 $\infty$로 발산하고, 발산 (9)의 (i)에 의해 $G$도 그렇다. 이상적분 (6)의 (iii), (iv)에 의해 $1 \le p$이면 이 이상적분은 $\infty$로 발산하고 수렴하지 않는다.

**3의 증명.** $\mathbb{R}_{>0}$ 위의 $x^{-p}$의 이상적분이 수렴한다고 하자. [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)을 나누는 점 $1$에 쓰면 $\int_0^1 x^{-p}\,dx$와 $\int_1^\infty x^{-p}\,dx$가 모두 수렴한다. (2)에 의해 $p < 1$이고 (1)에 의해 $1 < p$이어서 순서 성질 (1)의 (i)에 의해 모순이다.

**4의 증명.** $F(x) = \int_0^x \exp(-at)\,dt$($0 \le x$)라 하자. $a = 0$이면 $\exp(0) = 1$([[exponential-function|지수함수]]의 (1))이므로 [[oriented-integral]]의 (4)에 의해 $F(x) = x$이고, 발산 (11)의 (i)에 의해 $F$는 $\infty$에서 $\infty$로 발산한다. $a \ne 0$이라 하자. [[change-of-variables|치환적분]]의 (3)을 $m = -a$, $k = 0$, $f = \exp$로 쓰고 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (2)를 쓰면 $0 < x$에서
$$
\begin{aligned}
&\int_0^x (-a)\exp(-at)\,dt \\
&\quad = \int_0^{-ax} \exp = \exp(-ax) - 1
\end{aligned}
$$
이고, [[linearity-of-the-integral|적분의 선형성]]의 (6)으로 $-a$로 나누면 $F(x) = a^{-1}(1 - \exp(-ax))$이다($x = 0$이면 두 쪽이 $0$이다). $0 < a$이면 극한 (6)에 의해 $\exp(-ax)$는 $\infty$에서 $0$으로 수렴하므로 $F$는 $a^{-1}$로 수렴한다(발산 (1)의 (vi), (12)). $a < 0$이면 $-a$가 양수이므로 발산 (11)의 (i)과 (9)의 (ii)에 의해 $-ax$는 $\infty$에서 $\infty$로 발산하고, 극한 (1)에 의해 $\exp$는 $\infty$에서 $\infty$로 발산하므로 [[limit-of-composition|극한의 합성]]의 (2)의 (iii)에 의해 $\exp(-ax)$는 $\infty$에서 $\infty$로 발산한다. $F(x) = (-a)^{-1}\exp(-ax) - (-a)^{-1}$이고 $(-a)^{-1}$이 양수이므로 발산 (9)의 (ii), (i)에 의해 $F$는 $\infty$에서 $\infty$로 발산한다. 이상적분 (2)의 (ii), (6)의 (ii), (iv)로 결론을 얻는다.

**5의 증명.** $H(x) = x\ln x - x$로 정한 $H : \mathbb{R}_{>0} \to \mathbb{R}$는 [[derivative]]의 (1), [[natural-logarithm]]의 (2), [[derivative-rules|미분 법칙]]의 (4), (3)에 의해 미분가능하고 $H'(x) = 1 \cdot \ln x + x \cdot x^{-1} - 1 = \ln x$이다. (ㄴ)에 의해 $\ln$은 $(0, 1]$ 위에서 국소 적분가능하므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $0 < x \le 1$에서
$$
\begin{aligned}
G(x) &= \int_x^1 \ln t\,dt \\
&= H(1) - H(x) \\
&= -1 - x\ln x + x
\end{aligned}
$$
이다($\ln 1 = 0$, [[natural-logarithm]]의 (1)). 극한 (5)에 의해 $x \ln x$는 $0^+$에서 $0$으로 수렴하고, [[one-sided-limit|한쪽 극한]]의 (5)의 (i)의 오른쪽 판(한쪽 극한 (8))에 의해 $x$도 $0^+$에서 $0$으로 수렴한다. (ㄱ)과 발산 (12)의 (i), (ii)에 의해 $G$는 $0^+$에서 $-1$로 수렴하고, 이상적분 (2)의 (iv)에 의해 $(0, 1]$의 왼쪽 끝에서 $-1$로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[0 부터 8 까지의 x 의 −2/3 제곱]
(2)를 $b = 8$, $p = 2/3$으로 쓰면 $p < 1$이므로 이상적분이 수렴하고
$$
\int_0^8 x^{-2/3}\,dx = \frac{8^{1/3}}{1/3} = 3 \cdot 2 = 6
$$
입니다. 여기서 $2^3 = 8$이고 $2$는 양수이므로 [[real-power]]의 (3)에 의해 $8^{1/3} = 2$입니다. 함수 $x^{-2/3}$은 $0$ 근처에서 유계가 아니지만([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $0^+$에서 $\infty$로 발산합니다) 넓이는 유한합니다.
:::

:::counterexample[역수 함수의 두 끝]
$p = 1$이면 (1)에 의해 $\int_1^\infty x^{-1}\,dx$도, (2)에 의해 $\int_0^1 x^{-1}\,dx$도 $\infty$로 발산합니다. $p = 1$은 무한대 쪽과 $0$ 쪽에서 모두 수렴의 문턱이고, 두 쪽 어디에서도 수렴하지 않습니다. $p$를 $1$보다 조금 크게 하면 무한대 쪽이, 조금 작게 하면 $0$ 쪽이 수렴하지만, (3)에 의해 두 쪽이 함께 수렴하는 $p$는 없습니다.
:::

## 확인 질문

:::check[0 부터 무한대까지 exp(−2x) 의 이상적분은 무엇인가?]
$1/2$입니다. (4)를 $a = 2$로 쓰면 $0 < 2$이므로 수렴하고 값은 $2^{-1}$입니다.
:::

:::check[4 부터 무한대까지 x 의 −3/2 제곱의 이상적분은 무엇인가?]
$1$입니다. (1)을 $a = 4$, $p = 3/2$로 쓰면 $1 < 3/2$이므로 수렴하고 값은 $4^{-1/2}/(1/2) = 2 \cdot 4^{-1/2}$입니다. $2^2 = 4$이므로 [[real-power]]의 (3)에 의해 $4^{1/2} = 2$이고, 같은 항목의 (4)의 (ii)에 의해 $4^{-1/2} = (4^{1/2})^{-1} = 1/2$이어서 값은 $1$입니다.
:::
