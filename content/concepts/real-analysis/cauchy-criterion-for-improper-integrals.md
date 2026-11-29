---
title: 이상적분의 코시 판정법
title_en: Cauchy Criterion for Improper Integrals
aliases: [이상적분의 코시 조건, Cauchy criterion for improper integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 국소 적분가능한 함수의 이상적분이 수렴하는 것은 정확히 모든 양수 ε 에 대하여 구간의 한 점 r 이 있어 r 이상인 두 점 사이의 적분의 절댓값이 ε 보다 작을 때이다. 그런 r 이상의 점부터 끝까지의 이상적분의 절댓값은 ε 이하이다. 왼쪽 끝도 같다.
requires: [real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, unbounded-interval-notation, oriented-integral, fundamental-theorem-of-calculus-second-form, continuous-function, natural-logarithm, integrals-with-logarithm-and-exponential, function-diverges-to-infinity, limit-laws-at-infinity, limit-of-composition, cauchy-criterion-for-limits-of-functions, improper-integral, properties-of-improper-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5.2 소절 연습문제 5.5.8 (p.225); 5.5절 Proposition 5.5.5 의 증명 (p.216–217); Proposition 5.5.2 (p.214)
    checked: original
    note: "출처의 연습문제 5.5.8(p.225)은 f : [0, ∞) → ℝ 가 모든 [0, b] 에서 리만 적분가능할 때 ∫_0^∞ f 가 수렴하는 것은 정확히 모든 ε > 0 에 M 이 있어 M ≤ a < b 이면 |∫_a^b f| < ε 일 때임을 보이라고 한다. 이 항목의 (1)은 그것을 시작점과 끝이 일반인 [a, b), [a, ∞) 로 쓰고 두 점의 순서를 정하지 않은 꼴이며, 왼쪽 끝의 판 (3)을 더한다. 출처는 5.5절 본문에서 비교 판정(Proposition 5.5.5, p.216–217)을 무한대로 가는 수열의 코시 성질로 증명하고, 이 항목은 수열을 쓰지 않는다. 예시 '역수 함수의 무한대까지의 이상적분'의 결론(∫_1^∞ x^{−1} dx 의 발산)은 출처 Proposition 5.5.2(p.214)의 p = 1 인 경우와 같은 대상, 같은 결론이다(출처는 기본정리로 보이라고 한다)."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.7, trench_real_analysis.tex:12031–12040; Example 3.4.3, tex:11201–11227; 연습문제 3.4.30, tex:12355–12363"
    checked: original
    note: "출처의 연습문제 3.4.7(tex:12031–12040)은 [a, b) 에서 국소 적분가능한 f 의 ∫_a^b f 가 있는 것은 정확히 모든 ε > 0 에 r ∈ (a, b) 가 있어 r ≤ x₁, x₂ < b 이면 |∫_{x₁}^{x₂} f(t) dt| < ε 일 때임을 증명하라고 하고, 연습문제 2.1.38 을 보라고 힌트를 준다. 이 항목의 (1)은 그 진술이고(r 를 J 의 원소로 둔 것만 다르다), 증명은 힌트대로 함수의 극한에 대한 코시 판정법(이 사이트의 cauchy-criterion-for-limits-of-functions)을 a 부터 x 까지의 적분에 쓴다. 예시 '역수 함수의 무한대까지의 이상적분'의 결론은 출처 Example 3.4.3(tex:11217–11225, p = 1 이면 lim log c = ∞)과 같고, r 마다 적분의 절댓값이 일정한 수 이상인 x₁, x₂ 를 찾아 발산을 보이는 방법은 연습문제 3.4.30(tex:12355–12363, 연습문제 3.4.7 을 쓰라는 힌트)과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 끝 가까이에서 성립한다는 것은 [[improper-integral|이상적분]]의 것이며, $b$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이다. 방향 있는 적분 $\int_{x_1}^{x_2} f$는 [[oriented-integral]]의 것이다.

1. (**코시 판정법**) $a$가 실수이고 $J = [a, b)$($b$는 실수이거나 $\infty$)이며 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. $\int_a^b f$가 수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $J$의 원소 $r$가 있어 $r \le x_1$이고 $r \le x_2$인 $J$의 모든 원소 $x_1$, $x_2$에서
   $$
   \left|\int_{x_1}^{x_2} f\right| < \varepsilon
   $$
   일 때이다.
2. (끝까지 남은 적분의 어림) (1)의 $J$, $f$에 대하여 $\int_a^b f$가 수렴하고, 양의 실수 $\varepsilon$과 $r \in J$가 "$r \le x_1$, $r \le x_2$인 $J$의 모든 원소 $x_1$, $x_2$에서 $\left|\int_{x_1}^{x_2} f\right| \le \varepsilon$"을 만족하면, $r \le x$인 $J$의 모든 원소 $x$에서 $\left|\int_x^b f\right| \le \varepsilon$이다.
3. (왼쪽 끝) $b$가 실수이고 $J = (a, b]$($a$는 실수이거나 $-\infty$)이며 $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하면, (1)과 (2)에서 "$r \le x_1$", "$r \le x_2$", "$r \le x$"를 "$x_1 \le r$", "$x_2 \le r$", "$x \le r$"로, $\int_x^b f$를 $\int_a^x f$로 바꾼 것이 성립한다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals and holding near an end of an interval are as in [[improper-integral]]; the convention of writing $\infty$ in the place of $b$ is as in [[properties-of-improper-integrals]]. Oriented integrals $\int_{x_1}^{x_2} f$ are as in [[oriented-integral]].

1. (**Cauchy criterion**) Let $a$ be real, $J = [a, b)$ ($b$ real or $\infty$), and $f : J \to \mathbb{R}$ locally integrable on $J$. Then $\int_a^b f$ converges exactly when for every positive real $\varepsilon$ there is an element $r$ of $J$ such that
   $$
   \left|\int_{x_1}^{x_2} f\right| < \varepsilon
   $$
   for all elements $x_1$, $x_2$ of $J$ with $r \le x_1$ and $r \le x_2$.
2. (Estimate of the remaining integral) For $J$, $f$ as in (1), if $\int_a^b f$ converges and a positive real $\varepsilon$ and $r \in J$ satisfy "$\left|\int_{x_1}^{x_2} f\right| \le \varepsilon$ for all elements $x_1$, $x_2$ of $J$ with $r \le x_1$, $r \le x_2$", then $\left|\int_x^b f\right| \le \varepsilon$ for every element $x$ of $J$ with $r \le x$.
3. (Left end) If $b$ is real, $J = (a, b]$ ($a$ real or $-\infty$), and $f : J \to \mathbb{R}$ is locally integrable on $J$, then (1) and (2) hold with "$r \le x_1$", "$r \le x_2$", "$r \le x$" replaced by "$x_1 \le r$", "$x_2 \le r$", "$x \le r$", and $\int_x^b f$ replaced by $\int_a^x f$.
:::

## 직관

이상적분이 수렴하는지 알려면 보통 그 값을 먼저 알아야 합니다. 코시 판정법은 값을 모르고도 판정하게 해 줍니다. 끝 가까이의 두 점 사이의 적분이 언제나 작으면, $\int_a^x f$들이 끝 가까이에서 서로 가까이 모여 있으므로 어떤 수로 모인다는 것입니다. 수열의 코시 판정법에서 "번호가 큰 두 항이 가깝다"를 "끝에 가까운 두 점까지의 적분이 가깝다"로 바꾼 것입니다. 비유가 맞지 않는 곳은, 수열의 항은 낱개이지만 여기서는 $x$가 구간의 모든 점을 움직인다는 것입니다.

이 판정법이 실수의 최소상계 성질을 쓰는 곳은 [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]] 안이고, 이 항목은 그 판정법을 $\int_a^x f$에 옮겨 씁니다.

## 증명

:::idea
$F(x) = \int_a^x f$로 두면 $\int_{x_1}^{x_2} f = F(x_2) - F(x_1)$이므로, (1)은 $F$에 대한 함수의 극한의 코시 판정법이다. 그 판정법의 "자리의 조각"과 "$r$ 이상인 점"을 서로 바꿔 쓰는 것이 [[improper-integral|이상적분]]의 (6)이다.
:::

:::hint
$J = [a, b)$이고 $b$가 실수이면 자리는 $b^-$이고, $b$가 $\infty$이면 자리는 $\infty$입니다.
:::

:::proof
"이상적분 (6)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "코시 (1)"은 [[cauchy-criterion-for-limits-of-functions]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호이다. $f$가 국소 적분가능하므로 이상적분 (1)의 (i)에 의해 $J$의 어느 두 점 사이에서도 적분가능하고, $F(x) = \int_a^x f$로 둔다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $J$의 모든 $x_1$, $x_2$에서
$$
\int_{x_1}^{x_2} f = F(x_2) - F(x_1)
$$
이다. 이것을 (ㄱ)이라 부른다.

**1의 증명.** $\alpha$를 $b$가 실수이면 $b^-$, $b$가 $\infty$이면 $\infty$라 하자. 이상적분 (6)의 (i), (ii)에 의해 $\alpha$는 $J$의 자리이고, $J$의 원소 $x$에 관한 열린 문장이 $J$의 오른쪽 끝 가까이에서 성립하는 것은 정확히 $\alpha$ 가까이에서 성립할 때이다. 또 이상적분 (2)의 (i), (ii)에 의해 $F$가 $J$의 오른쪽 끝에서 수렴하는 것은 정확히 $F$가 $\alpha$에서 수렴할 때이다([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 자리의 표).

$\int_a^b f$가 수렴한다고 하고 양수 $\varepsilon$을 잡자. $F$는 $\alpha$에서 수렴하므로 [[cauchy-criterion-for-limits-of-functions|함수의 극한에 대한 코시 판정법]]의 (2)에 의해 $N_\alpha(r_0)$의 모든 원소 $x$, $x'$에서 $|F(x) - F(x')| < \varepsilon$인 $r_0$이 있다. 열린 문장 "$x \in N_\alpha(r_0)$"는 $N_\alpha(r_0)$의 모든 원소에서 참이므로 코시 (1)에 의해 $\alpha$ 가까이에서 성립하고, 위의 말에 의해 $J$의 오른쪽 끝 가까이에서 성립한다. 곧 $J$의 원소 $r$가 있어 $r \le x$인 $x \in J$는 모두 $N_\alpha(r_0)$의 원소이다. $r \le x_1$, $r \le x_2$이면 (ㄱ)에 의해 $\left|\int_{x_1}^{x_2} f\right| = |F(x_2) - F(x_1)| < \varepsilon$이다.

거꾸로 조건이 성립한다고 하고 양수 $\varepsilon$에 대한 $r \in J$를 두자. 열린 문장 "$r \le x$"는 정의에 의해 $J$의 오른쪽 끝 가까이에서 성립하므로 $\alpha$ 가까이에서 성립하고, 코시 (1)에 의해 어떤 $r_0$이 있어 $N_\alpha(r_0)$의 모든 원소 $x$에서 $r \le x$이다. 그러면 $N_\alpha(r_0)$의 모든 원소 $x$, $x'$에서 (ㄱ)에 의해 $|F(x) - F(x')| = \left|\int_{x'}^{x} f\right| < \varepsilon$이다. 곧 $F$는 $\alpha$에서 코시 조건을 만족하고, 코시 판정법 (2)에 의해 $\alpha$에서 수렴하며, 위의 말에 의해 $F$는 $J$의 오른쪽 끝에서 수렴한다. 이상적분의 정의에 의해 $\int_a^b f$가 수렴한다.

**2의 증명.** $I = \int_a^b f$라 하고 $r \le x$인 $x \in J$를 잡자. $\left|\int_x^b f\right| > \varepsilon$이라 하고 $\eta = \left|\int_x^b f\right| - \varepsilon$이라 하면 $\eta$는 양수이다. $F$는 $J$의 오른쪽 끝에서 $I$로 수렴하므로 $J$의 원소 $s$가 있어 $s \le y$인 $y \in J$에서 $|F(y) - I| < \eta$이다. $y = \max\{s, x\}$로 두면([[absolute-value|절댓값]]의 (10)) $y \in J$, $s \le y$, $r \le x \le y$이다. [[improper-integral|이상적분]]의 (5)에 의해 $\int_x^b f = I - F(x)$이고, (ㄱ)에 의해 $F(y) - F(x) = \int_x^y f$이며, 가정에 의해 $\left|\int_x^y f\right| \le \varepsilon$이다($x_1 = x$, $x_2 = y$). [[triangle-inequality|삼각부등식]]의 (4)에 의해
$$
\begin{aligned}
\Bigl|\int_x^b f\Bigr| &= |I - F(x)| \\
&\le |I - F(y)| \\
&\quad + |F(y) - F(x)| \\
&< \eta + \varepsilon = \Bigl|\int_x^b f\Bigr|
\end{aligned}
$$
이고 이것은 순서 성질 (1)의 (i)에 의해 성립하지 않는다. 따라서 $\left|\int_x^b f\right| \le \varepsilon$이다.

**3의 증명.** $J = (a, b]$이면 $\alpha$를 $a$가 실수이면 $a^+$, $-\infty$이면 $-\infty$로 두고, $G(x) = \int_x^b f$를 쓴다. 이상적분 (6)의 (iii)에 의해 $\alpha$는 $J$의 자리이고 왼쪽 끝 가까이에서 성립하는 것은 정확히 $\alpha$ 가까이에서 성립하는 것이며, 이상적분 (2)의 (iv)에 의해 $G$가 왼쪽 끝에서 수렴하는 것은 정확히 $\alpha$에서 수렴할 때이다. [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $\int_{x_1}^{x_2} f = G(x_1) - G(x_2)$이다. (1)의 증명에서 $F$를 $G$로, "$r \le x$"를 "$x \le r$"로 바꾸면 그대로 (3)의 (1)이 된다: 수렴하면 코시 판정법 (2)의 $r_0$과 코시 (1), 이상적분 (6)의 (iii)으로 "$x \le r$인 $x \in J$는 $N_\alpha(r_0)$의 원소"인 $r$를 얻고, 거꾸로 "$x \le r$"가 왼쪽 끝 가까이에서 성립하므로 $\alpha$ 가까이에서 성립해 $N_\alpha(r_0) \subseteq \{x \in J : x \le r\}$인 $r_0$을 얻는다. (2)는 $I = \int_a^b f$, [[improper-integral|이상적분]]의 (5)의 왼쪽 판의 $\int_a^x f = I - G(x)$, $G(x) - G(y) = \int_y^x f$, $y = \min\{s, x\}$로 위와 같은 부등식을 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[역수 함수의 무한대까지의 이상적분]
$f(x) = x^{-1}$로 정한 $f : [1, \infty) \to \mathbb{R}$는 [[natural-logarithm]]의 첫 문단의 연속함수를 제한한 것이므로 [[continuous-function]]의 (5)에 의해 연속함수이고 국소 적분가능합니다([[improper-integral|이상적분]]의 (1)의 (iii)). $1 \le x_1$이면 $x_2 = 2x_1$도 $[1, \infty)$의 원소이고 $x_1 \le x_2$이며, [[integrals-with-logarithm-and-exponential|로그와 지수가 든 적분]]의 (1)에 의해
$$
\begin{aligned}
\int_{x_1}^{2x_1} x^{-1}\,dx &= \ln(2x_1 \cdot x_1^{-1}) \\
&= \ln 2
\end{aligned}
$$
입니다. [[natural-logarithm]]의 (3)과 (1)에 의해 $0 = \ln 1 < \ln 2$입니다. $\varepsilon = \ln 2$로 두면 어떤 $r \in [1, \infty)$를 잡아도 $x_1 = r$, $x_2 = 2r$에서 적분의 절댓값이 $\varepsilon$보다 작지 않으므로 (1)의 조건이 성립하지 않고, $\int_1^\infty x^{-1}\,dx$는 발산합니다. 적분의 값 $\ln x$를 끝까지 따라가지 않고도 발산을 알 수 있습니다.
:::

:::counterexample[길이가 1 인 조각만 보는 조건]
(1)의 조건 대신 "$x$부터 $x + 1$까지의 적분이 끝에서 $0$으로 간다"만 확인하면 모자랍니다. 위의 예시의 $f(x) = x^{-1}$에서, $1 \le x$이면 [[integrals-with-logarithm-and-exponential|로그와 지수가 든 적분]]의 (1)에 의해 $\int_x^{x+1} t^{-1}\,dt = \ln(1 + x^{-1})$입니다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)와 (2)의 (i)에 의해 $1 + x^{-1}$은 $\infty$에서 $1$로 수렴하고, [[natural-logarithm]]의 (2)에 의해 $\ln$은 $1$에서 연속이며 $\ln 1 = 0$이므로, [[limit-of-composition|극한의 합성]]의 (1)에 의해 $\ln(1 + x^{-1})$은 $\infty$에서 $0$으로 수렴합니다. 그런데도 위의 예시에서 보았듯이 $\int_1^\infty x^{-1}\,dx$는 발산합니다. (1)은 두 점의 거리를 정해 두지 않고 $r$ 이상의 모든 두 점을 요구합니다.
:::

## 확인 질문

:::check[(1)의 조건을 만족하는 r 를 하나 찾았다면 r 보다 큰 J 의 원소도 그 ε 에 대한 r 로 쓸 수 있는가?]
그렇습니다. $r \le r'$이고 $r' \le x_1$, $r' \le x_2$이면 [[order-properties-of-reals]]의 (1)의 (v)에 의해 $r \le x_1$, $r \le x_2$이므로 $\left|\int_{x_1}^{x_2} f\right| < \varepsilon$입니다.
:::

:::check[f 의 이상적분이 0 부터 무한대까지 수렴하면 x 부터 x + 1 까지의 적분은 x 가 커질 때 0 으로 가는가?]
그렇습니다. 양수 $\varepsilon$에 대하여 (1)의 $r$를 잡으면, $r \le x$이면 $x_1 = x$, $x_2 = x + 1$이 모두 $r$ 이상이어서 $\left|\int_x^{x+1} f\right| < \varepsilon$입니다. 곧 $x$에서의 값이 $\int_x^{x+1} f$인 함수는 $[0, \infty)$의 오른쪽 끝에서 $0$으로 수렴합니다. 그 거꾸로는 반례에서 보았듯이 성립하지 않습니다.
:::
