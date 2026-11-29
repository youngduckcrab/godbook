---
title: 이상적분과 리만 적분의 일치
title_en: Improper Integrals and Riemann Integrals Agree
aliases: [이상적분과 리만 적분, 유계함수의 이상적분, proper integral and improper integral]
kind: theorem
field: real-analysis
msc: ["26A42"]
level: undergrad
summary: 닫힌구간에서 리만 적분가능한 함수를 끝점을 뺀 구간으로 제한하면 그 이상적분이 수렴하고 리만 적분과 같다. 끝점을 뺀 구간에서 국소 적분가능하고 유계인 함수는 끝점의 값을 어떻게 정해도 리만 적분가능하고 그 적분이 이상적분과 같으며, 유계가 아닌 함수는 어떻게 넓혀도 리만 적분가능하지 않다.
requires: [real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, real-valued-function, bounded-function, interval, continuity-of-sum-and-product, riemann-integral, oriented-integral, integrable-on-inner-intervals, dirichlet-function, derivative, derivative-rules, derivative-and-monotonicity, real-power, fundamental-theorem-of-calculus-first-form, antiderivative-and-integral-of-power, continuous-function, continuous-implies-integrable, improper-integral, improper-integral-on-open-interval]
proof: full
sources:
  - ref: lebl-basic-analysis
    loc: 5.5절 Definition 5.5.1 뒤 문단 (p.214); 5.2절(5.2.3 소절) Lemma 5.2.8 (p.195–196); 5.1절(5.1.2 소절) Definition 5.1.9 (p.185); 5.5절 Proposition 5.5.2 (p.214–215); 5.5.2 소절 연습문제 5.5.5 (p.224); 5.1절(5.1.1 소절) Example 5.1.4 (p.183); 5.2절(5.2.4 소절) Proposition 5.2.10 (p.197); 5.3절(5.3.3 소절) Example 5.3.7 (p.204)
    checked: original
    note: "출처는 Definition 5.5.1 뒤 문단(p.214)에서 끝점 b 가 유한하고 f 가 유계이면 Lemma 5.2.8 에 의해 새로 정의한 것이 없고, 새로운 것은 이 정의를 유계가 아닌 함수에 쓸 수 있다는 것이라고 적는다. 이 항목은 그 문장을 (1)과 (2)로 진술하고 증명한다. 출처의 Lemma 5.2.8(5.2.3 소절, p.195–196)은 이 사이트의 integrable-on-inner-intervals 의 (4)(수열의 꼴)이고, 이 항목의 증명은 그 항목의 (1), (3), (6)과 방향 있는 적분의 어림을 쓰며 수열을 쓰지 않는다. (3)은 그 문단의 뒷문장('새로운 것은 유계가 아닌 함수')을 뒷받침하는 것이고, 출처가 Definition 5.1.9(5.1.2 소절, p.185)에서 리만 적분가능을 유계인 함수에 대해서만 정의하는 것에서 나온다. 출처 Example 5.3.7(p.204)도 ln|x|/x 가 유계가 아니어서 [−1, 1] 에서 리만 적분가능하지 않다고 적는다. 예시 '끝점의 값을 바꾼 제곱 함수'와 (2)의 (i)에서 h(b) 의 값을 아무렇게나 둘 수 있다는 것은 출처 Proposition 5.2.10(5.2.4 소절, p.197, 유한 개의 점에서 값을 바꾸어도 적분가능성과 적분이 바뀌지 않는다)과 같은 발상이고, 출처의 증명 스케치도 Lemma 5.2.8 로 돌아간다. 예시 '제곱근의 역수의 이상적분'은 출처 Proposition 5.5.2(p.214–215, 0 < p < 1 이면 ∫_0^1 x^{−p} 가 1/(1 − p) 로 수렴)에서 p = 1/2 인 경우와 같고, 출처 연습문제 5.5.5(p.224)는 ∫_{−1}^1 1/√|x| dx 를 이상적분으로 해석할 수 있는지 묻는다. 반례 '디리클레 함수의 제한'의 함수는 출처 Example 5.1.4(5.1.1 소절, p.183)의 디리클레 함수를 [0, 1) 로 제한한 것이고, 출처는 그 예에서 하적분 0 과 상적분 1 이 다르다고 적는다."
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Definition 3.4.1 뒤 문단, trench_real_analysis.tex:11063–11069; Example 3.4.1, tex:11141–11169; Example 3.4.2, tex:11171–11199; 연습문제 3.4.1, tex:11959–11975; 연습문제 3.4.4 (d), tex:11986–12008; 3.1 Definition of the Integral, Theorem 3.1.2, tex:8849–8852"
    checked: original
    note: "출처는 Definition 3.4.1 뒤 문단(tex:11063–11069)에서 [a, b) 가 유한이고 f 가 [a, b) 에서 국소 적분가능하고 유계이면 극한이 늘 있고, 그때 f(b) 를 어떻게 정의하든 두 정의가 ∫_a^b f(x) dx 에 같은 값을 준다고 적고 그 증명을 연습문제 3.4.1 로 둔다. 연습문제 3.4.1 (a)(tex:11959–11971)는 이것을 증명하라고 하고, (b)는 왼쪽 끝의 판을 진술하라고 한다. 이 항목의 (2)의 (i), (ii)가 그 둘이고, (2)의 (iii)은 양 끝의 판을 더한 것이다. 출처 Example 3.4.1(tex:11141–11169)은 [−2/π, 0) 위의 함수 2x sin(1/x) − cos(1/x) 가 유계이므로 f(0) 을 아무렇게나 정해도 보통의 적분으로 있고 '이상적분이 아니다'라고 적는데, 이 항목은 그 예의 함수를 쓰지 않는다. (3)의 근거는 출처 Theorem 3.1.2(tex:8849–8852, 유계가 아닌 함수는 적분가능하지 않다)와 같은 내용인 이 사이트의 riemann-integral 의 (6)이다. 예시 '제곱근의 역수의 이상적분'은 출처 연습문제 3.4.4 (d)(tex:11986–12008, ∫_0^1 x^{−p} dx 가 보통의 적분이나 이상적분으로 있는 p)에서 p = 1/2 인 경우이고, 출처 Example 3.4.2(tex:11171–11199)의 (1 − x)^{−p} 와 같은 발상이다. 예시 '끝점의 값을 바꾼 제곱 함수'는 연습문제 3.4.1 (a)의 'f(b) 를 아무렇게나 정한다'를 한 함수에서 본 것이다. 확인 질문 '0 이상 1 미만의 실수에서 1/(1 − x) 로 정한 함수의 이상적분의 값이 그 함수를 넓힌 어떤 함수의 리만 적분과 같을 수 있는가?'의 함수는 출처 Example 3.4.2(tex:11171–11199)에서 p = 1 인 (1 − x)^{−1} 이고, 출처는 그 이상적분이 ∞ 로 발산한다고 적는다."
status: reviewed
review_note: "2026-11-29 자기 검토와 지휘자의 확인(독립 검토 없음). '끝에서 수렴한다'를 r 꼴로 정의해 실수 끝과 무한 끝을 한 문장으로 다뤘고, 치환에 열린구간 판을 더했다"
added: 2026-11-29
---

:::statement
닫힌구간과 반열린구간, 열린구간은 [[interval]]의 것이고, 리만 적분가능, 적분 $\int_a^b h$, "$[a, b]$에서 적분가능"은 [[riemann-integral]]의 것이며(그 항목의 (4)), 방향 있는 적분은 [[oriented-integral]]의 것이다. 국소 적분가능과 한 끝이 이상인 이상적분은 [[improper-integral|이상적분]]의 것이고, 양 끝이 이상인 적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이다. 함수의 유계는 [[bounded-function|유계인 함수]]의 것이고, 제한은 [[real-valued-function]]의 것이다. 아래에서 $a$, $b$는 $a < b$인 실수이다.

1. (리만 적분가능한 함수) $[a, b] \subseteq D \subseteq \mathbb{R}$이고 $h : D \to \mathbb{R}$가 $[a, b]$에서 적분가능하다고 하자.
   - (i) $h|_{[a, b)}$는 $[a, b)$에서 국소 적분가능하고, 그 이상적분은 수렴하며 값은 $[a, b]$ 위의 적분 $\int_a^b h$이다.
   - (ii) $h|_{(a, b]}$는 $(a, b]$에서 국소 적분가능하고, 그 이상적분은 수렴하며 값은 $\int_a^b h$이다.
   - (iii) $h|_{(a, b)}$는 $(a, b)$에서 국소 적분가능하고, 그 이상적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하며 값은 $\int_a^b h$이다.
2. (유계이고 국소 적분가능한 함수)
   - (i) $f : [a, b) \to \mathbb{R}$가 $[a, b)$에서 국소 적분가능하고 유계이면, $f$의 이상적분은 수렴한다. 또 $[a, b] \subseteq D \subseteq \mathbb{R}$이고 $h : D \to \mathbb{R}$가 $[a, b)$의 모든 $x$에서 $h(x) = f(x)$를 만족하면, $h$는 $[a, b]$에서 적분가능하고 $\int_a^b h = \int_a^b f$이다. 왼쪽은 리만 적분이고 오른쪽은 이상적분이며, $h(b)$의 값은 아무래도 좋다.
   - (ii) $f : (a, b] \to \mathbb{R}$가 $(a, b]$에서 국소 적분가능하고 유계이면, $f$의 이상적분은 수렴하고, $(a, b]$의 모든 $x$에서 $h(x) = f(x)$인 위의 $h$는 $[a, b]$에서 적분가능하며 $\int_a^b h = \int_a^b f$이다.
   - (iii) $f : (a, b) \to \mathbb{R}$가 $(a, b)$에서 국소 적분가능하고 유계이면, $f$의 이상적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 뜻으로 수렴하고, $(a, b)$의 모든 $x$에서 $h(x) = f(x)$인 위의 $h$는 $[a, b]$에서 적분가능하며 $\int_a^b h = \int_a^b f$이다.
3. (유계가 아닌 함수) $E$가 $[a, b)$, $(a, b]$, $(a, b)$ 가운데 하나이고 $f : E \to \mathbb{R}$가 유계가 아니라 하자. 그러면 $[a, b] \subseteq D \subseteq \mathbb{R}$이고 $E$의 모든 $x$에서 $h(x) = f(x)$인 어떤 $h : D \to \mathbb{R}$도 $[a, b]$에서 적분가능하지 않다. 따라서 이때 $f$의 이상적분이 수렴하더라도, 그 값은 $f$를 넓힌 어떤 함수의 리만 적분도 아니다.
:::

:::english
Closed, half-open and open intervals are as in [[interval]]; Riemann integrability, the integral $\int_a^b h$ and "integrable on $[a, b]$" are as in [[riemann-integral]] (its (4)), and oriented integrals as in [[oriented-integral]]. Local integrability and improper integrals with one improper end are as in [[improper-integral]], and improper integrals at both ends as in [[improper-integral-on-open-interval]]. Boundedness of functions is as in [[bounded-function]], and restrictions as in [[real-valued-function]]. Below, $a$ and $b$ are real numbers with $a < b$.

1. (Riemann integrable functions) Let $[a, b] \subseteq D \subseteq \mathbb{R}$ and let $h : D \to \mathbb{R}$ be integrable on $[a, b]$.
   - (i) $h|_{[a, b)}$ is locally integrable on $[a, b)$, its improper integral converges, and its value is the integral $\int_a^b h$ over $[a, b]$.
   - (ii) $h|_{(a, b]}$ is locally integrable on $(a, b]$, its improper integral converges, and its value is $\int_a^b h$.
   - (iii) $h|_{(a, b)}$ is locally integrable on $(a, b)$, its improper integral converges in the sense of [[improper-integral-on-open-interval]], and its value is $\int_a^b h$.
2. (Bounded locally integrable functions)
   - (i) If $f : [a, b) \to \mathbb{R}$ is locally integrable on $[a, b)$ and bounded, then the improper integral of $f$ converges. Moreover, if $[a, b] \subseteq D \subseteq \mathbb{R}$ and $h : D \to \mathbb{R}$ satisfies $h(x) = f(x)$ for all $x$ in $[a, b)$, then $h$ is integrable on $[a, b]$ and $\int_a^b h = \int_a^b f$. The left side is a Riemann integral and the right side an improper integral, and the value $h(b)$ does not matter.
   - (ii) If $f : (a, b] \to \mathbb{R}$ is locally integrable on $(a, b]$ and bounded, then the improper integral of $f$ converges, and every $h$ as above with $h(x) = f(x)$ for all $x$ in $(a, b]$ is integrable on $[a, b]$ with $\int_a^b h = \int_a^b f$.
   - (iii) If $f : (a, b) \to \mathbb{R}$ is locally integrable on $(a, b)$ and bounded, then the improper integral of $f$ converges in the sense of [[improper-integral-on-open-interval]], and every $h$ as above with $h(x) = f(x)$ for all $x$ in $(a, b)$ is integrable on $[a, b]$ with $\int_a^b h = \int_a^b f$.
3. (Unbounded functions) Let $E$ be one of $[a, b)$, $(a, b]$, $(a, b)$ and let $f : E \to \mathbb{R}$ be unbounded. Then no $h : D \to \mathbb{R}$ with $[a, b] \subseteq D \subseteq \mathbb{R}$ and $h(x) = f(x)$ for all $x$ in $E$ is integrable on $[a, b]$. Hence in this case, even if the improper integral of $f$ converges, its value is not the Riemann integral of any function extending $f$.
:::

## 직관

이상적분은 리만 적분이 없는 곳을 메우려고 만든 것이지만, 리만 적분이 이미 있는 곳에서도 쓸 수 있습니다. 닫힌구간 $[a, b]$에서 적분가능한 함수의 끝점 $b$를 지우고 $\int_a^x h$를 $b$로 보내면, $h$가 유계이므로 남은 조각 $\int_x^b h$의 절댓값이 $B(b - x)$ 이하가 되어 원래의 적분으로 돌아옵니다((1)). 두 정의가 같은 기호 $\int_a^b$에 서로 다른 값을 주는 일은 없습니다.

거꾸로 끝점을 뺀 구간 위의 함수가 국소 적분가능하고 유계이면, 끝점에 아무 값이나 붙여 닫힌구간 위의 함수로 만들 수 있고, 그 함수는 리만 적분가능하며 적분은 붙인 값에 무관합니다((2)). 그래서 유계인 구간 위에서 이상적분이 리만 적분에 없던 값을 주는 것은 함수가 유계가 아닐 때입니다((2), (3)). 집의 문턱에 비유하면, 문턱이 평평하면(유계) 문턱 위에 무엇을 올려 놓아도 방의 넓이는 그대로이고, 문턱 쪽으로 천장이 한없이 높아지는 방만이 새로운 재는 법을 필요로 합니다. 비유가 맞지 않는 곳은, 함수가 유계이면서도 국소 적분가능하지 않을 수 있다는 것입니다(아래 반례).

## 증명

:::idea
리만 적분가능한 함수는 유계이므로, 끝점 가까이의 조각의 적분의 절댓값은 그 조각의 길이의 상수배 이하이다. 거꾸로 유계이고 안쪽에서 적분가능한 함수는 [[integrable-on-inner-intervals|안쪽 구간에서의 적분가능성]]에 의해 끝점까지 적분가능하다.
:::

:::hint
$\int_a^b h - \int_a^x h = \int_x^b h$이고, $[a, b]$에서 $|h| \le B$이면 이 값의 절댓값은 $B(b - x)$ 이하입니다.
:::

:::hint
(2)는 $h$를 먼저 $[a, b]$에서 적분가능하다고 보인 뒤 (1)을 쓰면 됩니다. $h$가 $[a, b]$ 위에서 유계인 것은 $f$의 유계와 끝점에서의 값 하나로 나옵니다.
:::

:::proof
"순서 성질 (1)"처럼 쓴 것은 [[order-properties-of-reals]]의 번호, "절댓값 (10)"은 [[absolute-value]]의 번호, "적분 (4)"는 [[riemann-integral]]의 번호, "방향 (2)"는 [[oriented-integral]]의 번호, "안쪽 (3)"은 [[integrable-on-inner-intervals]]의 번호, "이상적분 (1)"은 [[improper-integral]]의 번호, "양 끝 (4)"는 [[improper-integral-on-open-interval]]의 번호이다.

**1의 증명.** $g = h|_{[a, b]}$로 두면 적분 (4)에 의해 $g : [a, b] \to \mathbb{R}$는 리만 적분가능하고 $\int_a^b h = \int_a^b g$이다. 적분 (6)에 의해 $g$는 유계이고, [[bounded-function|유계인 함수]]의 (2)에 의해 $[a, b]$의 모든 $t$에서 $|g(t)| \le B$인 양수 $B$가 있다. 방향 (2)에 의해 $g$는 $[a, b]$의 어느 두 점 사이에서도 적분가능하고, 그 세 점 등식이 성립한다.

(i) $f = h|_{[a, b)}$라 하자. $c < d$인 $[a, b)$의 원소 $c$, $d$에서 $g$는 $c$와 $d$ 사이에서 적분가능하므로 $[c, d]$에서 적분가능하고, $[c, d]$의 모든 $x$에서 [[real-valued-function]]의 (6)에 의해 $f(x) = h(x) = g(x)$이므로 적분 (4)의 마지막 문장에 의해 $f$도 $[c, d]$에서 적분가능하다. 곧 $f$는 $[a, b)$에서 국소 적분가능하다. $x \in [a, b)$이면 $a$와 $x$ 사이의 점에서 $f$와 $g$의 값이 같으므로 방향 (5)에 의해 $F(x) = \int_a^x f = \int_a^x g$이고, 방향 (2)에 의해
$$
\int_a^b g - F(x) = \int_x^b g
$$
이다. $x$와 $b$ 사이의 모든 $t$는 $[a, b]$의 원소이므로 방향 (3)을 $k = 0$으로 써서 $\left|\int_x^b g\right| \le B(b - x)$이다. 양수 $\varepsilon$에 대하여 $r = \max\{a, b - \varepsilon(B + 1)^{-1}\}$로 두자. 절댓값 (10)에 의해 $r$는 $a$이거나 $b - \varepsilon(B + 1)^{-1}$이고, $\varepsilon(B + 1)^{-1}$이 양수이므로 어느 쪽이든 $a \le r < b$, 곧 $r \in [a, b)$이다. $r \le x$인 $x \in [a, b)$에서 $0 < b - x \le b - r \le \varepsilon(B + 1)^{-1}$이고, $0 \le B$이므로 순서 성질 (4)의 (iii)에 의해 $B(b - x) \le B\varepsilon(B + 1)^{-1}$이며, $B < B + 1$이므로 순서 성질 (4)의 (i)에 의해 $B\varepsilon(B + 1)^{-1} < \varepsilon$이다. 따라서
$$
\Bigl|F(x) - \int_a^b h\Bigr| \le B(b - x) < \varepsilon
$$
이고([[absolute-value|절댓값]]의 (3)), $F$는 $[a, b)$의 오른쪽 끝에서 $\int_a^b h$로 수렴한다. 이상적분의 정의에 의해 $f$의 이상적분은 수렴하고 그 값은 $\int_a^b h$이다.

(ii) $f = h|_{(a, b]}$라 하자. (i)과 같은 이유로 $f$는 $(a, b]$에서 국소 적분가능하고, $x \in (a, b]$에서 $G(x) = \int_x^b f = \int_x^b g$이며, 방향 (2)에 의해 $\int_a^b g - G(x) = \int_a^x g$이고 방향 (3)에 의해 $\left|\int_a^x g\right| \le B(x - a)$이다. 양수 $\varepsilon$에 대하여 $r = \min\{b, a + \varepsilon(B + 1)^{-1}\}$로 두면 절댓값 (10)에 의해 $a < r \le b$이다. $x \le r$인 $x \in (a, b]$에서 $0 < x - a \le r - a \le \varepsilon(B + 1)^{-1}$이므로 (i)과 같이 $B(x - a) < \varepsilon$이고 $|G(x) - \int_a^b h| < \varepsilon$이다. 따라서 $G$는 $(a, b]$의 왼쪽 끝에서 $\int_a^b h$로 수렴한다.

(iii) (i)에 의해 $f = h|_{[a, b)}$는 $[a, b)$에서 국소 적분가능하고 이상적분 $\int_a^b f$가 수렴하며 값이 $\int_a^b h$이다. 양 끝 (4)에 의해 $f|_{(a, b)}$의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고 값은 같다. $f|_{(a, b)}$와 $h|_{(a, b)}$는 $(a, b)$의 모든 원소에서 값이 같으므로 [[real-valued-function]]의 (2)에 의해 같은 함수이다.

**2의 증명.** (i) $f$가 유계이므로 양수 $B$가 있어 $[a, b)$의 모든 $x$에서 $|f(x)| \le B$이다([[bounded-function|유계인 함수]]의 (2)). $h$가 위와 같다고 하고 $B' = \max\{B, |h(b)|\}$로 두자. $[a, b]$의 원소 $x$는 $x < b$이거나 $x = b$이다. $x < b$이면 $|h(x)| = |f(x)| \le B \le B'$이고, $x = b$이면 $|h(b)| \le B'$이다(절댓값 (10)). 따라서 $h|_{[a, b]}$는 유계이고, 곧 $h$는 $[a, b]$ 위에서 유계이다. $a < c < b$인 실수 $c$를 잡자. $a$와 $c$는 $[a, b)$의 원소이므로 국소 적분가능의 정의에 의해 $f$는 $[a, c]$에서 적분가능하고, $[a, c] \subseteq [a, b)$의 모든 $x$에서 $h(x) = f(x)$이므로 적분 (4)의 마지막 문장에 의해 $h$도 $[a, c]$에서 적분가능하다. 안쪽 (6)에 의해 안쪽 (3)의 둘째 문장을 $h$에 쓸 수 있고, $h$는 $[a, b]$에서 적분가능하다. (1)의 (i)에 의해 $h|_{[a, b)}$의 이상적분은 수렴하고 값은 $\int_a^b h$이다. $[a, b)$의 모든 $x$에서 $h|_{[a, b)}(x) = h(x) = f(x)$이므로 [[real-valued-function]]의 (2)에 의해 $h|_{[a, b)} = f$이다. 따라서 $f$의 이상적분은 수렴하고 $\int_a^b f = \int_a^b h$이다.

첫 문장(이상적분이 수렴한다)은 그런 $h$가 하나라도 있으면 나온다. $x < b$이면 $h_0(x) = f(x)$, $h_0(b) = 0$으로 정한 $h_0 : [a, b] \to \mathbb{R}$는 [[real-valued-function]]의 (1)에 의해 있고($[a, b]$의 각 원소는 $x < b$와 $x = b$ 가운데 정확히 한 경우에 든다), 위의 $h$의 조건을 만족한다.

(ii) $|f(x)| \le B$를 $(a, b]$에서 잡고 $B' = \max\{B, |h(a)|\}$로 두면 (i)과 같이 $h$는 $[a, b]$ 위에서 유계이다. $a < c < b$인 $c$에서 $c$와 $b$는 $(a, b]$의 원소이므로 $f$는 $[c, b]$에서 적분가능하고, 거기서 $h$와 $f$의 값이 같으므로 $h$도 그렇다. 안쪽 (6)과 안쪽 (3)의 첫 문장에 의해 $h$는 $[a, b]$에서 적분가능하다. (1)의 (ii)에 의해 $h|_{(a, b]} = f$의 이상적분은 수렴하고 값은 $\int_a^b h$이다. $h_0$은 $h_0(a) = 0$, $a < x$이면 $h_0(x) = f(x)$로 정한다.

(iii) $|f(x)| \le B$를 $(a, b)$에서 잡고 $B' = \max\{\max\{B, |h(a)|\}, |h(b)|\}$로 두면, $[a, b]$의 원소 $x$는 $x = a$, $a < x < b$, $x = b$ 가운데 하나이고 각 경우에 절댓값 (10)을 두 번 써서 $|h(x)| \le B'$이다. $a < c < d < b$인 실수 $c$, $d$에서 $c$와 $d$는 $(a, b)$의 원소이므로 $f$는 $[c, d]$에서 적분가능하고 $h$도 그렇다. 안쪽 (6)과 안쪽 (1)에 의해 $h$는 $[a, b]$에서 적분가능하다. (1)의 (iii)에 의해 $h|_{(a, b)} = f$의 이상적분은 수렴하고 값은 $\int_a^b h$이다. $h_0$은 두 끝점에서 $0$, 그 밖에서 $f$로 정한다.

**3의 증명.** 그런 $h$가 $[a, b]$에서 적분가능하다고 하자. 적분 (4)에 의해 $h|_{[a, b]}$가 리만 적분가능하고, 적분 (6)에 의해 유계이다. 곧 실수 $B$가 있어 $[a, b]$의 모든 $x$에서 $|h(x)| \le B$이다. $E \subseteq [a, b]$이므로 $E$의 모든 $x$에서 $|f(x)| = |h(x)| \le B$이고, $f$가 유계가 되어 가정과 어긋난다. $\blacksquare$
:::

## 예시와 반례

:::example[끝점의 값을 바꾼 제곱 함수]
$f(x) = x x$로 정한 $f : [0, 1) \to \mathbb{R}$는 [[continuous-function]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 연산]]의 (3)에 의해 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능하고, $0 \le x < 1$이면 $0 \le x x < 1$이므로 유계입니다. $h(x) = x x$ ($0 \le x < 1$일 때), $h(1) = -2$로 정한 $h : [0, 1] \to \mathbb{R}$는 (2)의 (i)에 의해 적분가능하고 $\int_0^1 h = \int_0^1 f$입니다.

값을 직접 구해 봅니다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)을 $n = 2$로 쓰면 $0 \le x < 1$에서 $\int_0^x f = x^3/3$입니다. 양수 $\varepsilon$에 대하여 $r = \max\{0, 1 - \varepsilon/6\}$로 두면, $r \le x < 1$일 때 $0 < 1 - x \le \varepsilon/6$이고 $1 - x^3 = (1 - x)(1 + x + x x) < 3(1 - x)$이므로 $|x^3/3 - 1/3| < 1 - x \le \varepsilon/6 < \varepsilon$입니다. 따라서 $\int_0^1 f = 1/3$이고, $h(1) = -2$이어도 $\int_0^1 h = 1/3$입니다.
:::

:::example[제곱근의 역수의 이상적분]
$f(x) = x^{-1/2}$로 정한 $f : (0, 1] \to \mathbb{R}$를 봅니다([[real-power]]의 실수 지수). [[real-power]]의 (6)의 (ii)에 의해 $f$는 순감소이므로 단조이고, [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 국소 적분가능합니다. $f$는 유계가 아닙니다. 실수 $B$마다 $x = (|B| + 1)^{-2}$로 두면, $1 \le |B| + 1$이므로 [[order-properties-of-reals]]의 (11)의 (i)에 의해 $1 \le (|B| + 1)^2$이고 [[real-power]]의 (2)와 [[order-properties-of-reals]]의 (6)에 의해 $0 < x \le 1$입니다. [[real-power]]의 (4)의 (iii)과 (1)에 의해 $f(x) = (|B| + 1)^{(-2)(-1/2)} = |B| + 1 > B$입니다. 따라서 이 정리의 (3)에 의해 $f$를 $[0, 1]$로 넓힌 어떤 함수도 리만 적분가능하지 않습니다.

그래도 이상적분은 수렴합니다. $V(x) = 2x^{1/2}$로 정한 $V : (0, 1] \to \mathbb{R}$는 [[real-power]]의 (7)의 (ii)와 [[derivative]]의 (2), [[derivative-rules|미분 법칙]]의 (1)에 의해 $V'(x) = 2 \cdot \tfrac{1}{2} x^{-1/2} = f(x)$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $0 < x \le 1$에서 $G(x) = \int_x^1 f = V(1) - V(x) = 2 - 2\sqrt{x}$입니다([[real-power]]의 (3), (4)의 (iv)). 양수 $\varepsilon$에 대하여 $r = \min\{1, \varepsilon^2/16\}$으로 두면, $x \le r$인 $x \in (0, 1]$에서 $\sqrt{x} = x^{1/2}$의 단조([[real-power]]의 (6)의 (ii))와 $\sqrt{\varepsilon^2/16} = \varepsilon/4$(같은 항목의 (3))에 의해 $\sqrt{x} \le \varepsilon/4$이고 $|G(x) - 2| = 2\sqrt{x} \le \varepsilon/2 < \varepsilon$입니다. 따라서 $\int_0^1 x^{-1/2}\,dx = 2$입니다.
:::

:::counterexample[디리클레 함수의 제한]
$D$를 $[0, 1]$ 위의 [[dirichlet-function|디리클레 함수]]라 하고 $f = D|_{[0, 1)}$이라 합시다. 같은 항목의 (2)에 의해 $f$는 유계입니다. 그러나 $f$는 $[0, 1)$에서 국소 적분가능하지 않습니다. $f$를 $[0, 1/2]$로 제한한 함수는 $[0, 1/2]$ 위의 디리클레 함수와 모든 점에서 값이 같고(둘 다 유리수에서 $1$, 무리수에서 $0$), [[riemann-integral]]의 (5)에 의해 그 함수는 적분가능하지 않기 때문입니다. 그래서 $f$에는 이상적분이 정의되지 않고, (2)에서 "국소 적분가능"이라는 가정을 뺄 수 없습니다. $D$ 자신도 [[riemann-integral]]의 (5)에 의해 $[0, 1]$에서 적분가능하지 않습니다.
:::

## 확인 질문

:::check[0 이상 1 미만의 실수에서 1/(1 − x) 로 정한 함수의 이상적분의 값이 그 함수를 넓힌 어떤 함수의 리만 적분과 같을 수 있는가?]
같을 수 없습니다. 이 함수 $f : [0, 1) \to \mathbb{R}$는 유계가 아닙니다. 실수 $B$마다 $x = 1 - (|B| + 1)^{-1}$로 두면 $0 \le x < 1$이고 $f(x) = |B| + 1 > B$입니다. 따라서 (3)에 의해 $[0, 1]$을 품는 정의역 위로 $f$를 넓힌 어떤 함수도 $[0, 1]$에서 리만 적분가능하지 않습니다. (이 함수의 이상적분이 수렴하는지는 이 질문과 상관없이 따로 따져야 합니다.)
:::

:::check[h : ℝ → ℝ 가 연속함수이면 h 를 0 과 1 사이의 열린구간으로 제한한 함수의 이상적분은 무엇인가?]
$[0, 1]$ 위의 리만 적분 $\int_0^1 h$입니다. $h$는 $[0, 1]$에서 연속이므로 [[continuous-implies-integrable]]의 (2)에 의해 $[0, 1]$에서 적분가능하고, (1)의 (iii)에 의해 $h|_{(0, 1)}$의 이상적분은 수렴하며 값은 $\int_0^1 h$입니다. 기호로 쓰면 두 뜻의 $\int_0^1$이 같은 수를 줍니다.
:::
