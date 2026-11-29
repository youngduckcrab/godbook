---
title: 이상적분의 절대수렴과 조건수렴
title_en: Absolute and Conditional Convergence of Improper Integrals
aliases: [이상적분의 절대수렴, 이상적분의 조건수렴, absolutely convergent improper integral, conditionally convergent improper integral]
kind: definition
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 국소 적분가능한 함수의 이상적분은 절댓값의 이상적분이 수렴할 때 절대수렴한다고 하고, 수렴하지만 절대수렴하지 않을 때 조건수렴한다고 한다. 절대수렴하면 수렴하고 적분의 절댓값은 절댓값의 적분 이하이며, 끝 가까이에서 부호가 바뀌지 않으면 수렴과 절대수렴이 같다. 비교로 절대수렴을 판정하고 상수배와 합이 절대수렴을 지킨다는 것도 진술한다.
requires: [rational-and-irrational-numbers, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, triangle-inequality, interval, unbounded-interval-notation, real-valued-function, derivative, derivative-rules, continuous-implies-integrable, power-of-a-real-number, oriented-integral, monotonicity-of-the-integral, absolute-value-is-integrable, product-is-integrable, fundamental-theorem-of-calculus-first-form, real-power, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, p-integrals, improper-integral-of-nonnegative-function, comparison-test-for-improper-integrals]
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 굵은 글씨 제목 'Absolute Integrability' 아래 Definition 3.4.8 과 Example 3.4.12, trench_real_analysis.tex:11625–11641; Example 3.4.13, tex:11645–11704; Theorem 3.4.9 와 그 증명, tex:11706–11729; 소절 'Conditional Convergence' 첫 문단, tex:11731–11747; 연습문제 3.4.16, tex:12124–12128; 3.1 Definition of the Integral, 연습문제 3.1.9 (a), tex:9340–9352"
    checked: original
    note: "출처의 Definition 3.4.8(tex:11627–11634)은 f 가 [a, b) 에서 국소 적분가능하고 ∫_a^b |f(x)| dx < ∞ 일 때 f 가 [a, b) 에서 absolutely integrable 하다고 하고, 이때 ∫_a^b f(x) dx 가 converges absolutely 라고도 말한다. 이 사이트는 르베그 적분과 측도론의 '르베그 적분가능', 'μ-적분가능'과 섞이지 않게 '절대 적분가능'이라는 이름을 쓰지 않고 '이상적분이 절대수렴한다'로만 말한다. Example 3.4.12(tex:11638–11641)는 0 이상인 함수는 |f| = f 이므로 절대수렴한다고 적고, 이 항목의 (3)의 마지막 문장이 그것이다. Theorem 3.4.9(tex:11706–11729)는 절대수렴하면 수렴한다는 것을 g = |f| − f 가 0 ≤ g ≤ 2|f| 를 만족한다는 것과 비교 판정법, 선형성으로 증명하고, 이 항목의 (2)는 |f| ≤ |f| 를 이상적분의 비교 판정법의 절댓값 꼴(코시 판정법으로 증명된 것)에 넣어 증명한다. 소절 'Conditional Convergence'(tex:11731–11747)는 [a, b) 의 어떤 부분구간 [a₁, b) 에서 부호가 바뀌지 않는 함수를 b− 에서 nonoscillatory 라 부르고, 그런 함수에서는 수렴과 절대수렴이 같다(연습문제 3.4.16, tex:12124–12128)고 적은 뒤 수렴하지만 절대수렴하지 않는 것을 conditionally integrable, converges conditionally 라 부른다. 이 항목의 '조건수렴한다'가 그것이고, (3)이 연습문제 3.4.16 을 끝 가까이에서 성립한다는 말로 쓴 것이다. 이 사이트는 nonoscillatory, oscillatory 에 이름을 붙이지 않는다. 출처는 정의를 [a, b) 에 대해서만 쓰고, 이 항목은 (a, b] 와 양 끝이 이상인 적분에도 정의한다. 3.1절 연습문제 3.1.9 (a)(tex:9340–9352)는 유리수에서 x, 무리수에서 −x 인 [0, 1] 위의 함수의 하적분과 상적분을 묻고, 반례 '절댓값만 국소 적분가능한 함수'는 같은 꼴(유리수에서 양의 함수, 무리수에서 그 −1배)을 x^{−2} 로 만든 것이다. 예시 '1 부터 무한대까지 (2 − x)/x³'에서 |f| 를 거듭제곱 3x^{−2} 으로 눌러 절대수렴을 보이는 것은 Example 3.4.13(tex:11645–11659)이 |sin x/x^p| ≤ x^{−p} 로 p > 1 에서 절대수렴을 보이는 것과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: 5.5절, Example 5.5.12 (p.220–222); 5.5.2 소절 연습문제 5.5.4, 5.5.7 (p.224)
    checked: original
    note: "출처의 Example 5.5.12(p.220–222)는 sinc 의 ℝ 위의 이상적분은 π 이고 그 절댓값의 이상적분은 ∞ 라고 적고, 앞의 것을 교대 조화급수에, 절댓값의 것을 조화급수에 견주며, 그래서 수렴은 비교 판정법으로가 아니라 직접 보여야 한다고 적는다. 이 항목의 '조건수렴한다'는 그런 이상적분에 붙이는 이름이다. 연습문제 5.5.4(p.224)는 |sinc| 의 이상적분이 ∞ 임을 증명하라고 한다. 연습문제 5.5.7(p.224)은 ℝ 위에서 ∫|f| < ∞ 이면 f(t) sin(ωt), f(t) cos(ωt) 의 이상적분이 수렴한다는 것을 보이라고 하고, 이것은 이 항목의 (4)를 |f(t) sin(ωt)| ≤ |f(t)| 에 쓰는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). 수열 판정의 역방향 대신 코시 판정법으로 썼고, sin 대신 계단 모양 함수와 물결 함수로 조건수렴의 예를 만들었다"
added: 2026-11-29
---

:::statement
반열린구간과 유계가 아닌 구간의 기호는 [[interval]]과 [[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 것이고, 국소 적분가능, 이상적분, 구간의 끝 가까이에서 성립한다는 것, 더 큰 정의역의 약속은 [[improper-integral|이상적분]]의 것이며, $b$ 자리에 $\infty$를 쓰는 약속은 [[properties-of-improper-integrals|이상적분의 성질]]의 것이고, 네 경우를 한 번에 쓰는 약속과 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 실함수의 절댓값 $|f|$는 [[real-valued-function]]의 것이다.

이 항목에서 $J$는 다음 셋 가운데 하나이다: $a$가 실수이고 $b$가 실수이거나 $\infty$인 $[a, b)$; $b$가 실수이고 $a$가 실수이거나 $-\infty$인 $(a, b]$; $a$가 실수이거나 $-\infty$이고 $b$가 실수이거나 $\infty$인 $(a, b)$. 셋 모두 $a$, $b$가 실수이면 $a < b$이다. "$f$의 이상적분"은 $J = [a, b)$, $(a, b]$이면 [[improper-integral|이상적분]]의 뜻이고, $J = (a, b)$이면 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻이다.

**절대수렴과 조건수렴.** $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하다고 하자. 아래 (1)에 의해 $|f|$도 $J$에서 국소 적분가능하다. $f$의 이상적분이 **절대수렴한다**(converges absolutely)는 것은 정확히 $|f|$의 이상적분이 수렴할 때이다. $f$의 이상적분이 **조건수렴한다**(converges conditionally)는 것은 정확히 $f$의 이상적분이 수렴하고 절대수렴하지 않을 때이다. "$\int_a^b f$가 절대수렴한다", "$\int_a^b f$가 조건수렴한다"고도 쓴다($b$, $a$ 자리에 $\infty$, $-\infty$가 들어갈 수 있다). 국소 적분가능하지 않은 함수에는 이 말들을 쓰지 않는다.

다음이 성립한다. 아래에서 $f$, $g : J \to \mathbb{R}$는 $J$에서 국소 적분가능하고 $k$는 실수이다.

1. ($|f|$의 국소 적분가능) $|f|$는 $J$에서 국소 적분가능하다.
2. (절대수렴하면 수렴한다) $f$의 이상적분이 절대수렴하면 $f$의 이상적분은 수렴하고
   $$
   \left|\int_a^b f\right| \le \int_a^b |f|
   $$
   이다.
3. (부호가 바뀌지 않는 함수) $J = [a, b)$이고 "$0 \le f(x)$"나 "$f(x) \le 0$" 가운데 하나가 $J$의 오른쪽 끝 가까이에서 성립하면, $f$의 이상적분이 수렴하는 것은 정확히 절대수렴할 때이다. $J = (a, b]$이고 둘 가운데 하나가 $J$의 왼쪽 끝 가까이에서 성립할 때도 같다. $J = (a, b)$이고 둘 가운데 하나가 $J$의 왼쪽 끝 가까이에서, 둘 가운데 하나가 $J$의 오른쪽 끝 가까이에서 성립하면(두 끝에서 같은 것이 아니어도 된다) 역시 같다. 특히 $J$의 모든 원소 $x$에서 $0 \le f(x)$이면 $|f| = f$이므로 수렴과 절대수렴이 같고, 수렴할 때 $\int_a^b |f| = \int_a^b f$이다.
4. (비교) $J = [a, b)$이고 "$|f(x)| \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하며 $g$의 이상적분이 수렴하면, $f$의 이상적분은 절대수렴한다. $J = (a, b]$이고 그 부등식이 왼쪽 끝 가까이에서 성립할 때도 같다. $J = (a, b)$이고 $J$의 모든 원소 $x$에서 $|f(x)| \le g(x)$이며 $g$의 이상적분이 수렴하면 $f$의 이상적분은 절대수렴한다.
5. (상수배와 합) $f$와 $g$의 이상적분이 절대수렴하면 $kf$, $f + g$, $f - g$의 이상적분도 절대수렴한다. $f$의 이상적분이 절대수렴하고 $g$의 이상적분이 조건수렴하면 $f + g$의 이상적분은 조건수렴한다.
:::

:::english
Half-open intervals and the notation for unbounded intervals are as in [[interval]] and [[unbounded-interval-notation]]; local integrability, improper integrals, holding near an end of an interval, and the convention for larger domains are as in [[improper-integral]]; the convention of writing $\infty$ in the place of $b$ is as in [[properties-of-improper-integrals]]; the convention covering four cases at once and improper integrals with both ends improper are as in [[improper-integral-on-open-interval]]. The absolute value $|f|$ of a real function is as in [[real-valued-function]].

In this entry $J$ is one of the following three: $[a, b)$ with $a$ real and $b$ real or $\infty$; $(a, b]$ with $b$ real and $a$ real or $-\infty$; $(a, b)$ with $a$ real or $-\infty$ and $b$ real or $\infty$. In all three, $a < b$ when $a$, $b$ are real. "The improper integral of $f$" is in the sense of [[improper-integral]] when $J = [a, b)$, $(a, b]$, and in the sense of [[improper-integral-on-open-interval]] when $J = (a, b)$.

**Absolute and conditional convergence.** Let $f : J \to \mathbb{R}$ be locally integrable on $J$. By (1) below, $|f|$ is also locally integrable on $J$. The improper integral of $f$ **converges absolutely** exactly when the improper integral of $|f|$ converges. The improper integral of $f$ **converges conditionally** exactly when the improper integral of $f$ converges and does not converge absolutely. We also say "$\int_a^b f$ converges absolutely", "$\int_a^b f$ converges conditionally" ($\infty$, $-\infty$ may stand in the place of $b$, $a$). These words are not used for functions that are not locally integrable.

The following hold. Below, $f$, $g : J \to \mathbb{R}$ are locally integrable on $J$ and $k$ is real.

1. (Local integrability of $|f|$) $|f|$ is locally integrable on $J$.
2. (Absolute convergence implies convergence) If the improper integral of $f$ converges absolutely, then the improper integral of $f$ converges and
   $$
   \left|\int_a^b f\right| \le \int_a^b |f|.
   $$
3. (Functions that do not change sign) If $J = [a, b)$ and one of "$0 \le f(x)$" and "$f(x) \le 0$" holds near the right end of $J$, then the improper integral of $f$ converges exactly when it converges absolutely. The same holds when $J = (a, b]$ and one of the two holds near the left end of $J$. It also holds when $J = (a, b)$ and one of the two holds near the left end of $J$ and one of the two holds near the right end of $J$ (not necessarily the same one at both ends). In particular, if $0 \le f(x)$ for every element $x$ of $J$, then $|f| = f$, so convergence and absolute convergence coincide, and when they hold, $\int_a^b |f| = \int_a^b f$.
4. (Comparison) If $J = [a, b)$, "$|f(x)| \le g(x)$" holds near the right end of $J$, and the improper integral of $g$ converges, then the improper integral of $f$ converges absolutely. The same holds when $J = (a, b]$ and the inequality holds near the left end. If $J = (a, b)$, $|f(x)| \le g(x)$ for every element $x$ of $J$, and the improper integral of $g$ converges, then the improper integral of $f$ converges absolutely.
5. (Constant multiples and sums) If the improper integrals of $f$ and $g$ converge absolutely, then so do the improper integrals of $kf$, $f + g$ and $f - g$. If the improper integral of $f$ converges absolutely and that of $g$ converges conditionally, then the improper integral of $f + g$ converges conditionally.
:::

## 직관

급수에서 $(|x_n|)$의 급수가 수렴하면 절대수렴이라 하듯이([[absolute-convergence|절대수렴]]), 이상적분에서도 $|f|$의 이상적분이 수렴하면 절대수렴이라 합니다. 위아래로 흔들리는 함수의 넓이를 셀 때, 위쪽 넓이와 아래쪽 넓이를 모두 양수로 세어 더한 것이 유한하면 서로 지워 가며 센 넓이도 어떤 수로 모입니다((2)). 거꾸로 서로 지우는 덕분에만 모이는 경우가 조건수렴입니다. 비유가 맞지 않는 곳은, "양수로 세어 더한 것"이 끝에서 수렴해야 한다는 극한의 조건을 비유가 감춘다는 것입니다.

끝 가까이에서 부호가 바뀌지 않으면 서로 지울 것이 없으므로 수렴과 절대수렴이 같습니다((3)). 그래서 $J = [a, b)$ 위에서 조건수렴하는 함수는 $J$의 어느 점 $r$를 잡아도 $r$ 이상인 곳에서 양의 값과 음의 값을 모두 가집니다. 상수배와 합에 대해서 절대수렴은 수렴처럼 행동하지만, 조건수렴하는 둘의 합은 절대수렴할 수도 있습니다($g$와 $-g$를 더하면 영함수입니다).

## 성질의 증명

:::proof
"이상적분 (5)"처럼 쓴 것은 [[improper-integral|이상적분]]의 번호이고, "비교 (2)"는 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 번호, "성질 (1)"은 [[properties-of-improper-integrals|이상적분의 성질]]의 번호, "양 끝 (1)"은 [[improper-integral-on-open-interval]]의 번호이다.

**1의 증명.** $c < d$인 $J$의 원소 $c$, $d$에서 $f$는 $c$와 $d$ 사이에서 적분가능하므로 [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (ii)에 의해 $|f|$도 그렇다. 곧 $|f|$는 $[c, d]$에서 적분가능하다.

**2의 증명.** $J$의 모든 $x$에서 $|f(x)| \le |f|(x)$이다. $J = [a, b)$이면 비교 (2)를 $g = |f|$에 쓰면 $f$의 이상적분이 수렴하고 $\left|\int_a^b f\right| \le \int_a^b |f|$이다. $J = (a, b]$이면 비교 (4)로 옮긴 비교 (2)를, $J = (a, b)$이면 비교 (5)를 쓴다.

**3의 증명.** $J = [a, b)$이고 $J$의 원소 $c$가 있어 $c \le x$인 $x \in J$에서 $0 \le f(x)$라 하자. $J' = \{x \in J : c \le x\}$로 두면 [[absolute-value|절댓값]]의 (1)에 의해 $J'$의 모든 점에서 $|f|(x) = f(x)$이므로 $|f|\,|_{J'} = f|_{J'}$이고, $\int_c^b |f|$와 $\int_c^b f$는 같은 함수의 이상적분이다. 이상적분 (5)를 $f$와 $|f|$에 쓰면 $\int_a^b f$가 수렴하는 것은 정확히 $\int_c^b f$가 수렴할 때이고, $\int_a^b |f|$가 수렴하는 것은 정확히 $\int_c^b |f|$가 수렴할 때이므로 둘은 같다. $c \le x$에서 $f(x) \le 0$이면 절댓값 (1)에 의해 $|f|\,|_{J'} = (-1)\,f|_{J'}$이고, 성질 (1)을 $k = -1$로 두 번 쓰면($(-1)\bigl((-1)f\bigr) = f$) $\int_c^b |f|$가 수렴하는 것은 정확히 $\int_c^b f$가 수렴할 때이므로 같은 결론이 나온다.

$J = (a, b]$이면 $J'' = \{x \in J : x \le c\}$와 이상적분 (5)의 왼쪽 판, 성질 (5)로 성질 (1)을 써서 같은 논법이다.

$J = (a, b)$이면 $J$의 원소 $p$를 하나 잡는다. 왼쪽 끝 가까이의 부호를 주는 $r_1 \in J$에 대하여 $r_1' = \min\{r_1, p\}$로 두면 $x \le r_1'$인 $(a, p]$의 원소에서 그 부호가 성립하므로, 그 부호는 $(a, p]$의 왼쪽 끝 가까이에서 성립한다. 같은 꼴로 오른쪽의 부호는 $\max\{r_2, p\}$로 $[p, b)$의 오른쪽 끝 가까이에서 성립한다. 앞의 두 경우를 $f|_{(a, p]}$와 $f|_{[p, b)}$에 쓰면($|f|$의 제한은 제한의 $|f|$이다) $\int_a^p f$와 $\int_a^p |f|$는 함께 수렴하거나 함께 수렴하지 않고, $\int_p^b f$와 $\int_p^b |f|$도 그렇다. 양 끝이 이상인 적분의 정의와 양 끝 (1)에 의해 $f$의 이상적분이 수렴하는 것은 정확히 $\int_a^p f$와 $\int_p^b f$가 모두 수렴할 때이고 $|f|$도 같으므로 둘은 같다.

마지막 문장: 모든 $x \in J$에서 $0 \le f(x)$이면 절댓값 (1)에 의해 $|f| = f$이고 두 이상적분은 같은 함수의 것이다.

**4의 증명.** $J = [a, b)$이면 [[absolute-value|절댓값]]의 (2)에 의해 "$0 \le |f(x)| \le g(x)$"가 $J$의 오른쪽 끝 가까이에서 성립하고, (1)에 의해 $|f|$는 국소 적분가능하므로 비교 (1)의 (i)에 의해 $|f|$의 이상적분이 수렴한다. $J = (a, b]$이면 비교 (4)로 옮긴 비교 (1)의 (i)을 쓴다. $J = (a, b)$이면 $\bigl||f|(x)\bigr| = |f(x)| \le g(x)$이므로(절댓값 (1)) 비교 (5)를 $|f|$와 $g$에 쓴다.

**5의 증명.** 성질 (1)과, $J = (a, b]$이면 성질 (5), $J = (a, b)$이면 성질 (6)의 (i)에 의해 $kf$, $f + g$, $f - g$는 국소 적분가능하고, $|f|$, $|g|$의 이상적분이 수렴하므로 $|k|\,|f|$와 $|f| + |g|$의 이상적분도 수렴한다. [[absolute-value|절댓값]]의 (4)에 의해 $|kf|(x) = |k|\,|f(x)|$이고, [[triangle-inequality|삼각부등식]]의 (1), (3)에 의해 $|(f \pm g)(x)| \le |f(x)| + |g(x)|$이다(복부호 같은 순서). 이 부등식은 $J$의 모든 원소에서 성립하므로 (4)에 의해 $kf$, $f + g$, $f - g$의 이상적분은 절대수렴한다.

둘째 문장: (2)에 의해 $f$의 이상적분은 수렴하고, 성질 (1)(또는 위의 판들)에 의해 $f + g$의 이상적분은 수렴한다. 그것이 절대수렴한다면 $g = (f + g) - f$이므로([[real-valued-function]]의 (2)로 값마다 확인한다) 첫 문장에 의해 $g$의 이상적분이 절대수렴하여 가정과 어긋난다. 따라서 $f + g$의 이상적분은 조건수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[1 부터 무한대까지 (2 − x)/x³]
$J = [1, \infty)$ 위에서 $f(x) = (2 - x)\,x^{-3}$으로 둡니다. $1 \le x < 2$이면 $0 < f(x)$이고 $2 < x$이면 $f(x) < 0$이어서 부호가 한 번 바뀝니다.

**절대수렴.** $1 \le x$이면 [[triangle-inequality|삼각부등식]]의 (3)에 의해 $|2 - x| \le 2 + x \le 2x + x = 3x$이므로, [[real-power]]의 (4)의 (ii)에 의해 $|f(x)| \le 3x \cdot x^{-3} = 3x^{-2}$입니다. [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$로 쓰고 [[properties-of-improper-integrals|이상적분의 성질]]의 (1)을 쓰면 $\int_1^\infty 3x^{-2}\,dx = 3$으로 수렴하므로, (4)에 의해 $f$의 이상적분은 절대수렴하고 (2)에 의해 수렴합니다.

**값.** $f(x) = 2x^{-3} - x^{-2}$이고 p-적분의 (1)에 의해 $\int_1^\infty x^{-3}\,dx = 2^{-1}$, $\int_1^\infty x^{-2}\,dx = 1$이므로, 이상적분의 성질의 (1)에 의해
$$
\int_1^\infty \frac{2 - x}{x^3}\,dx = 2 \cdot \frac{1}{2} - 1 = 0
$$
입니다.

**절댓값의 적분은 $0$이 아닙니다.** $H(x) = x^{-1} - x^{-2}$는 [[real-power]]의 (7)의 (ii)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 미분가능하고 $H'(x) = -x^{-2} + 2x^{-3} = f(x)$입니다. $[1, 2]$에서는 $0 \le f$이므로 $|f|$와 $f$가 같고, [[oriented-integral]]의 (5)와 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $\int_1^2 |f| = H(2) - H(1) = (2^{-1} - 4^{-1}) - 0 = 4^{-1}$입니다. [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\int_1^\infty |f| \ge \int_1^2 |f| = 4^{-1}$입니다. 따라서 (2)의 부등식 $0 = \left|\int_1^\infty f\right| \le \int_1^\infty |f|$는 등식이 아닙니다.
:::

:::counterexample[절댓값만 국소 적분가능한 함수]
$J = [1, \infty)$의 원소 $x$가 유리수이면 $f(x) = x^{-2}$, 무리수이면 $f(x) = -x^{-2}$로 둡니다. 그러면 모든 $x$에서 $|f(x)| = x^{-2}$이고, [[p-integrals|p-적분]]의 (1)에 의해 $|f|$의 이상적분은 $1$로 수렴합니다.

그러나 $f$는 $[1, 2]$에서 적분가능하지 않습니다. 적분가능하다면, $e(x) = x \cdot x$로 정한 연속함수 $e : [1, 2] \to \mathbb{R}$는 [[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)에 의해 적분가능하므로 [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 곱 $f|_{[1, 2]}\,e$가 적분가능합니다. 이 곱은 유리수에서 $1$, 무리수에서 $-1$인 함수이고([[real-power]]의 (2)), [[absolute-value-is-integrable|절댓값 함수의 적분가능성]]의 (3)에 의해 적분가능하지 않으므로 모순입니다. 따라서 $f$는 국소 적분가능하지 않고, $f$에는 "이상적분이 수렴한다", "절대수렴한다"는 말을 쓰지 않습니다. 정의가 $|f|$만이 아니라 $f$의 국소 적분가능을 요구하는 까닭입니다. 이 경우는 (1)의 거꾸로, 곧 "$|f|$가 국소 적분가능하면 $f$도 그렇다"가 성립하지 않는 예이기도 합니다.
:::

## 확인 질문

:::check[1 부터 무한대까지 f 의 이상적분이 조건수렴하면 |f| 의 이상적분은 어떻게 되는가?]
$\infty$로 발산합니다. 조건수렴의 정의에 의해 $|f|$의 이상적분은 수렴하지 않습니다. $|f|$는 국소 적분가능하고((1)) 모든 점에서 $0$ 이상이므로, [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 수렴하지 않는 이상적분은 $\infty$로 발산합니다.
:::

:::check[f 의 이상적분이 절대수렴하고 g 의 이상적분이 조건수렴하면 f − g 의 이상적분은 어떻게 되는가?]
조건수렴합니다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)(왼쪽 끝이면 (5), 양 끝이면 (6)의 (i))에 의해 $-g = (-1)g$의 이상적분은 수렴하고, $|-g| = |g|$이므로([[absolute-value|절댓값]]의 (3)) $-g$의 이상적분도 절대수렴하지 않아 조건수렴합니다. $f - g = f + (-g)$이므로 (5)의 둘째 문장에 의해 $f - g$의 이상적분은 조건수렴합니다.
:::
