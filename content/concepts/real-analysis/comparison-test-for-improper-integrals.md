---
title: 이상적분의 비교 판정법
title_en: Comparison Test for Improper Integrals
aliases: [이상적분의 비교 판정, 이상적분의 극한 비교 판정법, comparison test for improper integrals, limit comparison test for improper integrals]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 끝 가까이에서 0 ≤ f ≤ g 이면 g 의 이상적분이 수렴할 때 f 의 것도 수렴하고, f 의 것이 발산하면 둘 다 ∞ 로 발산한다. |f| ≤ g 꼴의 비교와, 양수인 g 에 대한 비 f/g 가 끝에서 양수나 0 으로 수렴하거나 ∞ 로 발산할 때의 극한 비교를 함께 진술하고, 왼쪽 끝과 양 끝의 판도 진술한다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, interval, unbounded-interval-notation, real-valued-function, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, differentiable-implies-continuous, limit-at-infinity, limit-laws-at-infinity, oriented-integral, linearity-of-the-integral, monotonicity-of-the-integral, exponential-function, real-power, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, cauchy-criterion-for-improper-integrals, p-integrals, improper-integral-of-nonnegative-function]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절, Proposition 5.5.5 와 그 증명 (p.216–217), Example 5.5.6–5.5.7 (p.217–218); 5.5.2 소절 연습문제 5.5.5, 5.5.6, 5.5.12 (p.224–225)
    checked: original
    note: "출처의 Proposition 5.5.5(p.216–217, 'Comparison test for improper integrals')는 [a, ∞) 위의 f, g 가 모든 x ≥ a 에서 |f(x)| ≤ g(x) 이면 (i) ∫_a^∞ g 가 수렴할 때 ∫_a^∞ f 가 수렴하고 |∫_a^∞ f| ≤ ∫_a^∞ g 이며, (ii) ∫_a^∞ f 가 발산하면 ∫_a^∞ g 가 발산한다고 진술한다(절댓값 막대는 PDF 쪽 그림으로 확인했다). 이 항목의 (2)가 그 진술을 [a, b) 와 끝 가까이에서만 성립하는 부등식으로 쓴 것이다. 출처의 증명은 ∞ 로 가는 수열 하나를 잡아 (∫_a^{x_n} f) 가 코시 수열임을 보이고, 극한이 수열에 무관함을 보인 뒤 '∫_a^∞ f 가 수렴한다'고 결론짓는다. 이 마지막 걸음은 '∞ 로 가는 모든 수열에서 함숫값의 수열이 같은 극한으로 수렴하면 함수가 수렴한다'는 방향을 쓰며 출처는 그것을 따로 인용하지 않는다. 이 항목은 그 방향을 쓰지 않고 이상적분의 코시 판정법(cauchy-criterion-for-improper-integrals)으로 증명한다. 출처의 Example 5.5.6(p.217)은 sin 이 든 함수를 (x + 2)/(x³ + 1) ≤ 3/x² 으로 x⁻² 과 비교하고, Example 5.5.7(p.217–218)은 2/(x² − 1) 을 1/x² 과, 1/(x − 1), 1/(x + 1) 을 1/x 과 비교한다. 예시 '1 부터 무한대까지 (2x + 1)/(x³ + x)' 는 유리함수를 x⁻² 과 견주는 같은 발상이고, 연습문제 5.5.12(p.225, x²f(x) 가 유계이면 ∫_1^∞ f 가 수렴한다)와도 같은 발상이다. 확인 질문 '1 부터 무한대까지 x/(x² + 1) 의 이상적분은 수렴하는가?'는 Example 5.5.7 의 1/(x ± 1) 을 1/x 과 견주는 것과 같은 발상이다. 확인 질문 '0 부터 1 까지 1/(x + x^(1/2)) 의 이상적분은 수렴하는가?'는 연습문제 5.5.5(p.224)의 1/√|x| 와 같은 거듭제곱 x^(−1/2) 을 쓴다. 예시 '0 부터 무한대까지 exp(−x²)' 는 연습문제 5.5.6(p.224)이 라플라스 변환에서 지수함수와 견주는 것과 같은 발상이다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Theorem 3.4.6 [Comparison Test] 와 그 증명, trench_real_analysis.tex:11365–11405; 꼬리 문단, tex:11437–11471; Theorem 3.4.7 과 그 증명과 뒤 문단, tex:11486–11561; Example 3.4.10–3.4.11, tex:11563–11622; 연습문제 3.4.5 (c), tex:12009–12022; 연습문제 3.4.8 (d), tex:12041–12055; 연습문제 3.4.11 (c), tex:12078–12092; 연습문제 3.4.12, tex:12093–12098"
    checked: original
    note: "출처의 Theorem 3.4.6(tex:11365–11405)은 [a, b) 에서 0 ≤ f ≤ g 이면 (a) ∫_a^b g < ∞ 일 때 ∫_a^b f < ∞ 이고 (b) ∫_a^b f = ∞ 이면 ∫_a^b g = ∞ 라고 진술하고 상한의 비교로 증명한다. 그 증명의 둘째 상한은 'a ≤ x ≤ b' 위에서 잡혀 있는데(tex:11394) g 는 [a, b) 위의 함수이므로 'a ≤ x < b' 여야 한다. 이 항목의 (1)의 (i), (ii)가 그 진술이고, 꼬리 문단(tex:11437–11471)이 말하는 대로 부등식이 끝 가까이에서만 성립해도 되게 썼다. Theorem 3.4.7(tex:11486–11550)은 g > 0 이고 f ≥ 0 이 어떤 [a₁, b) 에서 성립하며 f/g 가 b− 에서 M 으로 갈 때 (a) 0 < M < ∞ 이면 함께 수렴하거나 발산하고, (b) M = ∞ 이고 ∫ g = ∞ 이면 ∫ f = ∞, (c) M = 0 이고 ∫ g < ∞ 이면 ∫ f < ∞ 라고 진술한다. (b), (c)의 증명은 부등식이 'a₂ ≤ x ≤ b' 에서 성립한다고 적는데(tex:11538, 11545) 함수가 b 에서 정의되지 않으므로 'a₂ ≤ x < b' 여야 한다. 이 항목의 (3)은 그 세 경우를 g 가 J 전체에서 양수라는 가정으로 진술하고 f ≥ 0 을 가정하지 않는다. (i), (iii)에서는 f 가 끝 가까이에서 양수인 것이 결론에서 나오고, (ii)는 |f| ≤ g 꼴의 (2)로 보인다. 그 뒤 문단(tex:11552–11561)은 (b), (c)의 가정만으로는 함께 수렴하거나 발산하지 않는다는 것을 1/x 과 1/x² 으로 보이고, 반례 '작은 쪽만 수렴하는 두 거듭제곱'은 같은 두 함수를 쓴다. Example 3.4.10, 3.4.11(tex:11563–11622)은 (1 + x)^{−p} 와 x^{−p}, x^{−p}(1 + x)^{−q} 를 극한 비교로 판정하고, 예시 '1 부터 무한대까지 (2x + 1)/(x³ + x)' 와 확인 질문 '1 부터 무한대까지 x/(x² + 1) 의 이상적분은 수렴하는가?'는 같은 방법이다. 확인 질문 '1 부터 무한대까지 x/(x² + 1) 의 이상적분은 수렴하는가?'의 함수는 연습문제 3.4.5 (c)(tex:12009–12022)가 ℝ 위에서 묻는 x/(x² + 1) 과 같고, 연습문제 3.4.11 (c)(tex:12078–12092)의 x^p(1 + x²)^{−q} 에서 p = q = 1 인 것이다. 연습문제 3.4.12(tex:12093–12098)는 실근이 없는 분모의 유리함수의 ℝ 위의 이상적분이 언제 수렴하는지 묻고, 예시 '1 부터 무한대까지 (2x + 1)/(x³ + x)' 는 같은 종류의 대상이다. 확인 질문 '0 부터 1 까지 1/(x + x^(1/2)) 의 이상적분은 수렴하는가?'는 왼쪽 끝 0 에서 x^{−p} 와 견주는 점에서 Example 3.4.11 의 I₁ 과 연습문제 3.4.8 (d)(tex:12041–12055)와 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 끝에서 수렴한다는 것, 끝 가까이에서 성립한다는 것, 끝에서 $\infty$로 발산한다는 것, 이상적분이 $\infty$로 발산한다는 것, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이다. $b$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이고, 네 경우를 한 번에 쓰는 약속과 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 실함수의 절댓값 $|f|$와 몫 $f/g$는 [[real-valued-function]]의 것이다.

(1)–(3)에서 $a$는 실수이고 $b$는 실수이거나 $\infty$이며(실수이면 $a < b$), $J = [a, b)$이고, $f$, $g : J \to \mathbb{R}$는 $J$에서 국소 적분가능하다.

1. (**비교 판정법**) "$0 \le f(x) \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립한다고 하자.
   - (i) $\int_a^b g$가 수렴하면 $\int_a^b f$도 수렴한다.
   - (ii) $\int_a^b f$가 수렴하지 않으면 $f$의 이상적분과 $g$의 이상적분은 둘 다 $\infty$로 발산한다.
   - (iii) 특히 $J$의 모든 원소 $x$에서 $0 \le f(x) \le g(x)$이고 $\int_a^b g$가 수렴하면 $0 \le \int_a^b f \le \int_a^b g$이다.
2. (절댓값의 비교) "$|f(x)| \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하고 $\int_a^b g$가 수렴하면 $\int_a^b f$도 수렴한다. 여기에 더해 $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이면
   $$
   \left|\int_a^b f\right| \le \int_a^b g
   $$
   이다. 또 "$|f(x)| \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하고 $\int_a^b f$가 수렴하지 않으면 $g$의 이상적분은 $\infty$로 발산한다.
3. (**극한 비교 판정법**) $J$의 모든 원소 $x$에서 $0 < g(x)$라 하고, $h(x) = f(x)/g(x)$로 정한 $h : J \to \mathbb{R}$를 생각하자.
   - (i) 양의 실수 $M$에 대하여 $h$가 $J$의 오른쪽 끝에서 $M$으로 수렴하면, $\int_a^b f$가 수렴하는 것은 정확히 $\int_a^b g$가 수렴할 때이고, 둘이 수렴하지 않을 때는 둘 다 $\infty$로 발산한다.
   - (ii) $h$가 $J$의 오른쪽 끝에서 $0$으로 수렴하고 $\int_a^b g$가 수렴하면 $\int_a^b f$도 수렴한다.
   - (iii) $h$가 $J$의 오른쪽 끝에서 $\infty$로 발산하고 $\int_a^b g$가 수렴하지 않으면 $f$의 이상적분은 $\infty$로 발산한다.
4. (왼쪽 끝) $b$는 실수이고 $a$는 실수이거나 $-\infty$이며(실수이면 $a < b$), $J = (a, b]$이고 $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. (1)–(3)에서 "오른쪽 끝"을 "왼쪽 끝"으로 바꾼 것이 성립한다.
5. (양 끝) $a$는 실수이거나 $-\infty$이고 $b$는 실수이거나 $\infty$이며(둘 다 실수이면 $a < b$), $J = (a, b)$이고 $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이고 $g$의 이상적분이 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하면, $f$의 이상적분도 그 뜻으로 수렴하고 $\left|\int_a^b f\right| \le \int_a^b g$이다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals, converging at an end of an interval, holding near an end, diverging to $\infty$ at an end, an improper integral diverging to $\infty$, and the convention for larger domains are as in [[improper-integral]]. The convention of writing $\infty$ in the place of $b$ is as in [[properties-of-improper-integrals]], and the convention covering four cases at once and improper integrals with both ends improper are as in [[improper-integral-on-open-interval]]. The absolute value $|f|$ and the quotient $f/g$ of real functions are as in [[real-valued-function]].

In (1)–(3), $a$ is real, $b$ is real or $\infty$ (with $a < b$ when $b$ is real), $J = [a, b)$, and $f$, $g : J \to \mathbb{R}$ are locally integrable on $J$.

1. (**Comparison test**) Suppose "$0 \le f(x) \le g(x)$" holds near the right end of $J$.
   - (i) If $\int_a^b g$ converges, then $\int_a^b f$ converges.
   - (ii) If $\int_a^b f$ does not converge, then the improper integrals of $f$ and of $g$ both diverge to $\infty$.
   - (iii) In particular, if $0 \le f(x) \le g(x)$ for every element $x$ of $J$ and $\int_a^b g$ converges, then $0 \le \int_a^b f \le \int_a^b g$.
2. (Comparison with absolute values) If "$|f(x)| \le g(x)$" holds near the right end of $J$ and $\int_a^b g$ converges, then $\int_a^b f$ converges. If moreover $|f(x)| \le g(x)$ for every element $x$ of $J$, then
   $$
   \left|\int_a^b f\right| \le \int_a^b g.
   $$
   Also, if "$|f(x)| \le g(x)$" holds near the right end of $J$ and $\int_a^b f$ does not converge, then the improper integral of $g$ diverges to $\infty$.
3. (**Limit comparison test**) Suppose $0 < g(x)$ for every element $x$ of $J$, and consider $h : J \to \mathbb{R}$ defined by $h(x) = f(x)/g(x)$.
   - (i) If $h$ converges to a positive real $M$ at the right end of $J$, then $\int_a^b f$ converges exactly when $\int_a^b g$ converges, and when they do not converge, both diverge to $\infty$.
   - (ii) If $h$ converges to $0$ at the right end of $J$ and $\int_a^b g$ converges, then $\int_a^b f$ converges.
   - (iii) If $h$ diverges to $\infty$ at the right end of $J$ and $\int_a^b g$ does not converge, then the improper integral of $f$ diverges to $\infty$.
4. (Left end) Let $b$ be real and $a$ real or $-\infty$ (with $a < b$ when $a$ is real), $J = (a, b]$, and $f$, $g : J \to \mathbb{R}$ locally integrable on $J$. Then (1)–(3) hold with "right end" replaced by "left end".
5. (Both ends) Let $a$ be real or $-\infty$ and $b$ real or $\infty$ (with $a < b$ when both are real), $J = (a, b)$, and $f$, $g : J \to \mathbb{R}$ locally integrable on $J$. If $|f(x)| \le g(x)$ for every element $x$ of $J$ and the improper integral of $g$ converges in the sense of [[improper-integral-on-open-interval]], then the improper integral of $f$ converges in that sense and $\left|\int_a^b f\right| \le \int_a^b g$.
:::

## 직관

이상적분의 값을 구하기 어려운 함수도, 값을 아는 함수와 끝 가까이에서 크기를 견줄 수 있으면 수렴하는지 알 수 있습니다. 높이가 더 낮은 벽에 칠할 페인트는 높은 벽에 칠할 양보다 많이 들지 않는 것과 같습니다. 높은 벽(큰 함수 $g$)의 넓이가 유한하면 낮은 벽(작은 함수 $f$)의 넓이도 유한하고, 낮은 벽의 넓이가 끝없이 커지면 높은 벽도 그렇습니다. 비유가 맞지 않는 곳은, 이상적분에서는 끝 가까이의 부등식만 중요하고 그 앞의 유한한 구간에서는 $f$가 $g$보다 커도 된다는 것입니다.

(2)는 부호가 바뀌는 $f$에 대한 것입니다. $|f| \le g$이면 $f$가 위아래로 흔들려도 그 진폭이 $g$에 갇혀 있으므로, 끝 가까이의 두 점 사이의 적분의 절댓값이 $g$의 그것 이하이고 코시 판정법이 그대로 옮겨 갑니다. 극한 비교 (3)의 (i)은 $f/g$가 끝에서 양수 $M$에 다가가면 끝 가까이에서 $f$가 $g$의 $M/2$배와 $3M/2$배 사이에 있다는 것을 (1)에 넣은 것입니다.

가정이 쓰이는 곳은 다음과 같습니다. (1)에서 $0 \le f$는 (ii)의 "$f$가 $\infty$로 발산한다"와 (iii)의 $0 \le \int_a^b f$에 쓰이고((i)은 $|f| \le g$인 (2)로도 됩니다), (3)에서 $0 < g$는 $h = f/g$가 $J$ 전체에서 정의되게 하고, $f = h\,g$로 써서 $h$의 부등식에 $g$를 곱할 때 부등호의 방향을 지키는 데 쓰입니다.

## 증명

:::idea
$|f| \le g$이면 두 점 사이의 적분도 $\left|\int_{x_1}^{x_2} f\right| \le \left|\int_{x_1}^{x_2} g\right|$이므로, $g$가 만족하는 코시 판정법의 조건을 $f$도 만족한다. 나머지는 이것과 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 두 갈래에서 나온다.
:::

:::hint
$x_1 > x_2$인 경우는 방향 있는 적분의 끝점을 바꾸어 $x_1 < x_2$인 경우로 돌립니다.
:::

:::hint
극한 비교에서는 $h$가 $M$으로 수렴한다는 정의에 $\varepsilon = M/2$를 넣습니다.
:::

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "코시 (1)"은 [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 번호, "성질 (1)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호, "0 이상 (2)"는 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 번호, "순서 성질 (1)"은 [[order-properties-of-reals]]의 번호, "절댓값 (7)"은 [[absolute-value]]의 번호이다. 이상적분 (1)의 (i)에 의해 $f$, $g$는 $J$의 어느 두 점 사이에서도 적분가능하다.

먼저 다음을 보인다.

- (ㄱ) $x_1$, $x_2$가 $J$의 원소이고 $x_1$과 $x_2$ 사이에 있는 모든 $t$에서 $|f(t)| \le g(t)$이면 $\left|\int_{x_1}^{x_2} f\right| \le \left|\int_{x_1}^{x_2} g\right|$이다.

$x_1 \le x_2$라 하자. 사이의 모든 $t$에서 절댓값 (7)에 의해 $-g(t) \le f(t) \le g(t)$이므로, [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)과 [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 $-\int_{x_1}^{x_2} g = \int_{x_1}^{x_2} (-g) \le \int_{x_1}^{x_2} f \le \int_{x_1}^{x_2} g$이다. 절댓값 (7)에 의해 $\left|\int_{x_1}^{x_2} f\right| \le \int_{x_1}^{x_2} g$이고, 이 오른쪽은 [[absolute-value|절댓값]]의 (2)에 의해 $0$ 이상이므로 절댓값 (1)에 의해 $\left|\int_{x_1}^{x_2} g\right|$와 같다. $x_2 < x_1$이면 [[oriented-integral]]의 (1)에 의해 사이에 있는 점은 같고 $\int_{x_1}^{x_2} f = -\int_{x_2}^{x_1} f$, $\int_{x_1}^{x_2} g = -\int_{x_2}^{x_1} g$이므로, [[absolute-value|절댓값]]의 (3)과 방금의 경우에 의해 같은 부등식이 나온다.

**2의 증명.** $J$의 원소 $c$가 있어 $c \le t$인 모든 $t \in J$에서 $|f(t)| \le g(t)$라 하자. $\int_a^b g$가 수렴한다고 하고 양수 $\varepsilon$을 잡자. 코시 (1)에 의해 $J$의 원소 $r_0$이 있어 $r_0 \le x_1$, $r_0 \le x_2$인 $J$의 모든 원소에서 $\left|\int_{x_1}^{x_2} g\right| < \varepsilon$이다. $r = \max\{r_0, c\}$로 두면 [[absolute-value|절댓값]]의 (10)에 의해 $r \in J$이고 $r_0 \le r$, $c \le r$이다. $r \le x_1$, $r \le x_2$이면 $x_1$과 $x_2$ 사이에 있는 모든 $t$는 $\min\{x_1, x_2\} \le t$이므로 $c \le r \le t$이고, 순서 성질 (1)의 (v)에 의해 $|f(t)| \le g(t)$이다. (ㄱ)에 의해 $\left|\int_{x_1}^{x_2} f\right| \le \left|\int_{x_1}^{x_2} g\right| < \varepsilon$이다. 코시 (1)에 의해 $\int_a^b f$가 수렴한다.

$J$의 모든 $x$에서 $|f(x)| \le g(x)$이면 절댓값 (7)에 의해 $-g(x) \le f(x) \le g(x)$이다. 성질 (1)에 의해 $-g$의 이상적분은 수렴하고 $\int_a^b (-g) = -\int_a^b g$이므로, 성질 (3)을 $f \le g$와 $-g \le f$에 쓰면 $-\int_a^b g \le \int_a^b f \le \int_a^b g$이고, 절댓값 (7)에 의해 $\left|\int_a^b f\right| \le \int_a^b g$이다.

마지막 문장: 앞에서 보인 것의 대우에 의해 $\int_a^b g$는 수렴하지 않는다. 끝 가까이에서 $0 \le |f(x)| \le g(x)$이므로([[absolute-value|절댓값]]의 (2)) "$0 \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하고, 0 이상 (2)에 의해 $g$의 이상적분은 $\infty$로 발산한다.

**1의 증명.** 끝 가까이의 $x$에서 $0 \le f(x)$이므로 절댓값 (1)에 의해 $|f(x)| = f(x) \le g(x)$이다. 곧 (2)의 가정이 성립한다. (i)은 (2)에서 나온다. (ii): $\int_a^b f$가 수렴하지 않으면 (i)의 대우에 의해 $\int_a^b g$도 수렴하지 않는다. "$0 \le f(x)$"와 "$0 \le g(x)$"가 모두 $J$의 오른쪽 끝 가까이에서 성립하므로(순서 성질 (1)의 (v)), 0 이상 (2)를 $f$와 $g$에 쓰면 둘 다 $\infty$로 발산한다. (iii): (2)의 부등식에 의해 $\int_a^b f \le \left|\int_a^b f\right| \le \int_a^b g$이고(절댓값 (6)), 성질 (3)의 둘째 문장에 의해 $0 \le \int_a^b f$이다.

**3의 증명.** $J$의 모든 $x$에서 $g(x) \ne 0$이므로 $h$의 정의역은 $J$이고, $f(x) = h(x)\,g(x)$이다([[real-number-arithmetic]]의 곱셈의 역원과 결합법칙).

(i) $\varepsilon = M/2$는 양수이므로, $J$의 오른쪽 끝에서 수렴한다는 정의에 의해 $J$의 원소 $r$가 있어 $r \le x$인 $x \in J$에서 $|h(x) - M| < M/2$이고, [[absolute-value|절댓값]]의 (8)에 의해 $M/2 < h(x) < 3M/2$이다. 순서 성질 (4)의 (i)에 의해 $g(x)$를 곱하면 $(M/2)\,g(x) < f(x) < (3M/2)\,g(x)$이고, 순서 성질 (4)의 (iv)에 의해 $0 < (M/2)\,g(x)$이다. 따라서 "$0 \le (M/2)\,g(x) \le f(x)$"와 "$0 \le f(x) \le (3M/2)\,g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립한다. 상수배는 국소 적분가능하다(성질 (1)). $\int_a^b g$가 수렴하면 성질 (1)에 의해 $\int_a^b (3M/2)g$가 수렴하고 (1)의 (i)에 의해 $\int_a^b f$가 수렴한다. $\int_a^b f$가 수렴하면 (1)의 (i)에 의해 $\int_a^b (M/2)g$가 수렴하고, $g = (2/M)\bigl((M/2)g\bigr)$이므로 성질 (1)에 의해 $\int_a^b g$가 수렴한다. 둘이 수렴하지 않으면, "$0 \le f(x)$"와 "$0 \le g(x)$"가 오른쪽 끝 가까이에서 성립하므로 0 이상 (2)에 의해 둘 다 $\infty$로 발산한다.

(ii) $\varepsilon = 1$에 대한 $r \in J$가 있어 $r \le x$이면 $|h(x)| = |h(x) - 0| < 1$이다. 절댓값 (4), (1)과 $0 < g(x)$에 의해 $|f(x)| = |h(x)|\,g(x) \le g(x)$이다(순서 성질 (4)의 (iii)). 곧 "$|f(x)| \le g(x)$"가 오른쪽 끝 가까이에서 성립하고, (2)에 의해 $\int_a^b f$가 수렴한다.

(iii) 이상적분의 정의에 의해 "$1 < h(x)$"가 $J$의 오른쪽 끝 가까이에서 성립한다. 그런 $x$에서 순서 성질 (4)의 (i)에 의해 $g(x) < h(x)\,g(x) = f(x)$이므로 "$0 \le g(x) \le f(x)$"가 오른쪽 끝 가까이에서 성립한다. (1)의 (ii)를 $f$ 자리에 $g$, $g$ 자리에 $f$를 두고 쓰면, $\int_a^b g$가 수렴하지 않으므로 $f$의 이상적분은 $\infty$로 발산한다.

**4의 증명.** (ㄱ)은 $J$가 구간이기만 하면 위와 같다. (2)의 증명에서 코시 (1)을 코시 (3)으로, "$r_0 \le x_1$"을 "$x_1 \le r_0$"으로, $\max$를 $\min$으로, "$\min\{x_1, x_2\} \le t$"를 "$t \le \max\{x_1, x_2\}$"로 바꾸면 수렴이 나온다. 부등식은 성질 (5)에 의해 성질 (1), (3)이 $(a, b]$에서 그대로 성립하므로 같은 계산이고, 마지막 문장은 0 이상 (2) 대신 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (5)의 (ii)를 쓴다. (1)의 증명은 바뀌지 않고, (iii)의 $0 \le \int_a^b f$는 성질 (5)로 성질 (3)을 쓴다. (3)의 증명에서 "$r \le x$"를 "$x \le r$"로, 왼쪽 끝에서 수렴한다·$\infty$로 발산한다의 정의를 쓰면 같은 부등식이 왼쪽 끝 가까이에서 성립하고, 나머지는 같다.

**5의 증명.** $J$의 원소 $c$를 잡는다. $g$의 이상적분이 수렴하므로 양 끝이 이상인 적분의 정의와 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)에 의해 $\int_a^c g$와 $\int_c^b g$가 수렴하고 $\int_a^b g = \int_a^c g + \int_c^b g$이다. 이 둘은 $g|_{(a, c]}$, $g|_{[c, b)}$의 이상적분이고, $f|_{(a, c]}$, $f|_{[c, b)}$는 국소 적분가능하다(이상적분 (1)의 (ii)). 제한한 정의역의 모든 점에서 $|f(x)| \le g(x)$이므로 (2)를 $[c, b)$ 위에, (4)로 옮긴 (2)를 $(a, c]$ 위에 쓰면 $\int_c^b f$, $\int_a^c f$가 수렴하고 $\left|\int_c^b f\right| \le \int_c^b g$, $\left|\int_a^c f\right| \le \int_a^c g$이다. 정의에 의해 $f$의 이상적분은 수렴하고, [[triangle-inequality|삼각부등식]]의 (1)과 순서 성질 (2)의 (iii)에 의해
$$
\begin{aligned}
\left|\int_a^b f\right| &\le \left|\int_a^c f\right| + \left|\int_c^b f\right| \\
&\le \int_a^c g + \int_c^b g = \int_a^b g
\end{aligned}
$$
이다. $\blacksquare$
:::

## 예시와 반례

:::example[0 부터 무한대까지 exp(−x²)]
$J = [0, \infty)$ 위에서 $f(x) = \exp(-x \cdot x)$로 둡니다. $x$에서의 값이 $-x \cdot x$인 함수는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고, [[exponential-function|지수함수]]의 (2)에 의해 $\exp$가 연속이므로 [[composition-of-continuous-functions|연속함수의 합성]]의 (3)에 의해 $f$는 연속함수이며 국소 적분가능합니다([[improper-integral|이상적분]]의 (1)의 (iii)). 지수함수의 (1)에 의해 $0 < f(x)$입니다.

$1 \le x$이면 [[order-properties-of-reals]]의 (4)의 (iii)에 의해 $x \le x \cdot x$이고, (3)의 (iii)에 의해 $-x \cdot x \le -x$이며, 지수함수의 (2)에 의해 $\exp(-x \cdot x) \le \exp(-x)$입니다. 곧 "$0 \le f(x) \le \exp(-x)$"가 $J$의 오른쪽 끝 가까이에서($r = 1$로) 성립합니다. $0 < x < 1$에서는 거꾸로 $\exp(-x) < f(x)$이지만 상관없습니다. [[p-integrals|p-적분]]의 (4)를 $a = 1$로 쓰면 $\int_0^\infty \exp(-x)\,dx = 1$로 수렴하므로, (1)의 (i)에 의해
$$
\int_0^\infty \exp(-x^2)\,dx
$$
는 수렴합니다. 비교 판정법은 수렴과 크기의 어림을 알려 줄 뿐 값을 정해 주지는 않습니다.
:::

:::example[1 부터 무한대까지 (2x + 1)/(x³ + x)]
$J = [1, \infty)$ 위에서 $f(x) = (2x + 1)(x^3 + x)^{-1}$로 둡니다. $x^3 + x \ge 2 > 0$이므로 $f$는 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 연속함수이고 국소 적분가능합니다. $g(x) = x^{-2}$로 두면 [[real-power]]의 (2)와 [[power-of-a-real-number]]에 의해 $g(x) = (x \cdot x)^{-1} > 0$이고, [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$로 쓰면 $\int_1^\infty g = 1$로 수렴합니다.

비 $h(x) = f(x)/g(x) = (2x^3 + x^2)(x^3 + x)^{-1}$의 분자와 분모에 $(x^3)^{-1}$을 곱하면
$$
h(x) = \frac{2 + x^{-1}}{1 + x^{-1}\,x^{-1}}
$$
입니다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)에 의해 $x^{-1}$은 $\infty$에서 $0$으로 수렴하고, 같은 항목의 (2)의 (i)과 [[limit-at-infinity]]의 (5)에 의해 분자는 $2$로, 분모는 $1$로 수렴하며, (2)의 (iii)에 의해 $h$는 $\infty$에서 $2$로 수렴합니다. [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $h$는 $J$의 오른쪽 끝에서 $2$로 수렴하고, (3)의 (i)에 의해
$$
\int_1^\infty \frac{2x + 1}{x^3 + x}\,dx
$$
는 수렴합니다. 분모가 분자보다 차수가 2 높은 것이 $x^{-2}$와 견주는 까닭입니다.
:::

:::counterexample[작은 쪽만 수렴하는 두 거듭제곱]
$J = [1, \infty)$ 위에서 $f(x) = x^{-2}$, $g(x) = x^{-1}$로 둡니다. $1 \le x$이면 $x \le x \cdot x$이므로 [[order-properties-of-reals]]의 (6)의 (ii)에 의해 $0 < f(x) \le g(x)$입니다. [[p-integrals|p-적분]]의 (1)에 의해 $\int_1^\infty f = 1$로 수렴하지만 $g$의 이상적분은 $p = 1$이므로 $\infty$로 발산합니다. 따라서 (1)의 (i)의 거꾸로, 곧 "작은 쪽이 수렴하면 큰 쪽도 수렴한다"는 이 두 함수에서 성립하지 않습니다.

같은 두 함수에서 $f(x)/g(x) = x^{-1}$은 $\infty$에서 $0$으로 수렴하고([[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)) $\int_1^\infty f$는 수렴하지만 $\int_1^\infty g$는 수렴하지 않습니다. (3)의 (ii)는 $g$ 쪽의 수렴을 가정하고 $f$ 쪽의 수렴을 결론으로 내며, 거꾸로 가지 않습니다.
:::

## 확인 질문

:::check[1 부터 무한대까지 x/(x² + 1) 의 이상적분은 수렴하는가?]
수렴하지 않고 $\infty$로 발산합니다. $J = [1, \infty)$ 위에서 $f(x) = x(x^2 + 1)^{-1}$은 연속이고, $g(x) = x^{-1} > 0$으로 두면 비는 $h(x) = x^2(x^2 + 1)^{-1} = (1 + x^{-1}x^{-1})^{-1}$이며, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4), (2)의 (i), (iii)에 의해 $\infty$에서 $1$로 수렴합니다. [[p-integrals|p-적분]]의 (1)에 의해 $g$의 이상적분은 $p = 1$이므로 수렴하지 않고, (3)의 (i)에 의해 $f$의 이상적분도 수렴하지 않으며 $\infty$로 발산합니다.
:::

:::check[0 부터 1 까지 1/(x + x^(1/2)) 의 이상적분은 수렴하는가?]
수렴하고 값은 $2$ 이하입니다. $J = (0, 1]$ 위에서 $v(x) = x^{1/2}$는 [[real-power]]의 (7)의 (ii)에 의해 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]에 의해 연속이고, $f(x) = (x + x^{1/2})^{-1}$은 분모가 양수이므로 연속이며 국소 적분가능합니다. $0 < x^{1/2} < x + x^{1/2}$이므로 [[order-properties-of-reals]]의 (6)의 (ii)와 [[real-power]]의 (4)의 (ii)에 의해 $0 < f(x) \le (x^{1/2})^{-1} = x^{-1/2}$입니다. [[p-integrals|p-적분]]의 (2)를 $b = 1$, $p = 1/2$로 쓰면 $\int_0^1 x^{-1/2}\,dx = 2$이므로, (4)로 옮긴 (1)의 (i), (iii)에 의해 $\int_0^1 f$는 수렴하고 $0 \le \int_0^1 f \le 2$입니다.
:::
