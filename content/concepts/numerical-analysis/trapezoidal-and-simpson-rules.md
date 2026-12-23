---
title: 사다리꼴 공식, 중점 공식, 심프슨 공식
title_en: The Trapezoidal, Midpoint and Simpson Rules
aliases: [사다리꼴 공식, 중점 공식, 심프슨 공식, 합성 사다리꼴 공식, 합성 심프슨 공식, trapezoidal rule, midpoint rule, Simpson's rule, composite trapezoidal rule, composite Simpson's rule]
kind: theorem
field: numerical-analysis
msc: ["65D30", "65D32"]
level: undergrad
summary: "구간을 같은 길이의 칸으로 나누어 칸마다 사다리꼴, 중점, 심프슨 공식을 쓴 합을 정의한다. 두 번 연속미분가능한 함수에서 앞의 둘의 오차는 칸의 길이의 제곱에, 네 번 연속미분가능한 함수에서 심프슨 공식의 오차는 네제곱에 도함수의 어떤 값을 곱한 것임을 증명한다. 세 합의 관계식, 적분가능한 함수에서의 수렴, 볼록함수에서 적분이 두 합 사이에 든다는 것, 값의 오차가 결과에 미치는 크기를 함께 보인다."
requires: [real-number-arithmetic, order-properties-of-reals, real-valued-function, absolute-value, triangle-inequality, power-of-a-real-number, interval, finite-sum-of-reals, linearity-and-order-of-finite-sums, splitting-and-shifting-finite-sums, limit-of-sequence, limit-of-sum-and-product, continuous-function, extreme-value-theorem, intermediate-value-theorem, derivative, higher-derivative, rules-for-higher-derivatives-of-real-functions, taylor-theorem, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, additivity-of-the-integral, continuous-implies-integrable, fundamental-theorem-of-calculus-first-form, uniform-partition, uniform-riemann-sums, convex-function, slope-inequalities-for-convex-functions, polynomial-function, polynomial-interpolation, interpolation-error-formula, hermite-interpolation, interpolatory-quadrature]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Closed and Open Newton-Cotes Formulae 절, diff_int.tex:564–797; Composite Numerical Integration 절, diff_int.tex:799–1195; Exercises 절, diff_int.tex:2735–3004"
    checked: original
    note: "세 공식의 한 구간의 오차와 합성 공식의 오차를 (1), (2)와 같은 꼴로 진술한다. 한 구간의 증명은 564–572행의 적분의 평균값 정리에 점마다 달라지는 도함수의 값을 넣어 쓰고, 이 항목은 도함수의 최솟값과 최댓값으로 양쪽을 누른 부등식을 적분한다. 합성 공식의 증명은 칸마다의 도함수의 값의 평균에 사잇값 정리를 쓴다. 사다리꼴 공식 뒤의 비고는 오차의 분모를 2 로, 심프슨 공식 뒤의 비고는 어림값을 (f(a) + f(m) + f(b))(b − a)/2 로 적는데, 정리의 식과 맞지 않는다. 절 끝의 비고(1150–1195행)는 합성 심프슨 공식에서 값의 반올림 오차가 모두 r 보다 작으면 그것이 결과에 주는 오차가 (b − a)r 이하라고 하고, (6)의 심프슨 공식의 경우이다. 2938–3004행의 연습문제는 심프슨 공식이 차수 3 이하의 다항식에서 정확하고 차수 4 에서는 그렇지 않다는 것이고, 예시 '사차함수에서 심프슨 공식의 오차'와 같은 물음이다. 2735–2935행의 연습문제는 합성 공식으로 적분을 어림하고 오차의 상계로 칸의 수를 정한다."
  - ref: vaes-numerical-analysis
    loc: "Composite methods with equidistant nodes 절, notes/mainmatter/numerical_integration.typ:158–531; Exercises 절, 1061–1063, 1102–1148"
    checked: original
    note: "합성 사다리꼴 공식과 합성 심프슨 공식을 조각마다의 보간으로 정하고, 도함수의 상한으로 오차의 상계를 적는다. 연습문제(1102행)가 사다리꼴 공식의 오차를 어떤 점에서의 이계도함수의 값으로 적게 하고, (2)의 둘째 식과 같다. 237–260행의 예는 x² 에서 합성 사다리꼴 공식의 오차가 정확히 h²/6 이라는 것이고, 예시 '이차함수에서의 세 합'과 같은 종류이다. 362–420행은 칸마다의 공식의 정확도에서 합성 공식의 오차의 차수를 얻고, 441–531행은 칸의 수가 다른 두 값으로 오차를 어림한다."
  - ref: mathlib4-numerical-analysis
    loc: "trapezoidalError_le, Mathlib/MeasureTheory/Integral/IntervalIntegral/TrapezoidalRule.lean:264; trapezoidalError_le_of_c2, 같은 파일:287"
    checked: original
    note: "합성 사다리꼴 공식의 오차의 절댓값의 상계를 이계도함수의 절댓값의 상계로 진술한다. 상수는 (2)의 둘째 식에서 나오는 1/12 과 같다. 앞의 정리는 이계도함수의 연속을 가정하지 않는다."
  - ref: trench-differential-equations-bvp
    loc: "3.2 The Improved Euler Method and Related Methods, Exercise 3.2.32, book/chapters/03/3.2.tex:639–664; 3.3 The Runge-Kutta Method, Exercise 3.3.28, book/chapters/03/3.3.tex:536–560"
    checked: original
    note: "미분방정식의 수치해법을 y′ = f(x), y(a) = 0 에 써서 합성 사다리꼴 공식과 합성 심프슨 공식을 얻는 연습문제이다. 차수가 낮은 다항식에 두 공식을 써서 참값과 견주게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수, $f : [a, b] \to \mathbb{R}$는 함수, $N$은 자연수이다. $k$번 연속미분가능은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 것이고, $[a, b]$의 끝점에서의 도함수의 값도 정해진다.

**세 가지 합.** $h = (b - a)/N$, $x_i = a + ih$($0 \le i \le N$)로 두고
$$
\begin{aligned}
&\operatorname{Trap}_N(f) \\
&\quad = \sum_{i=1}^{N} \frac{h}{2}\bigl(f(x_{i-1}) + f(x_i)\bigr), \\
&\operatorname{Mid}_N(f) = \sum_{i=1}^{N} h\,f\Bigl(\frac{x_{i-1} + x_i}{2}\Bigr)
\end{aligned}
$$
로 정한다. 또
$$
\begin{aligned}
&\operatorname{Simp}_{2N}(f) \\
&\quad = \sum_{i=1}^{N} \frac{h}{6}\Bigl(f(x_{i-1}) \\
&\qquad + 4f\Bigl(\frac{x_{i-1} + x_i}{2}\Bigr) + f(x_i)\Bigr)
\end{aligned}
$$
로 정한다. 차례로 $[a, b]$에서 $f$의 **사다리꼴 공식**(trapezoidal rule), **중점 공식**(midpoint rule), **심프슨 공식**(Simpson's rule)의 값이라 한다. $\operatorname{Simp}_{2N}$의 아래첨자는 쓰는 점이 $[a, b]$의 $2N$등분점이라는 뜻이다. $N$이 $1$보다 클 때를 합성 공식이라 부르기도 한다. 구간을 밝힐 필요가 있으면 말로 밝힌다. 다음이 성립한다.

1. (한 칸의 오차)
   - (i) $f$가 $2$번 연속미분가능하면
     $$
     \begin{aligned}
     &\int_a^b f - \operatorname{Mid}_1(f) \\
     &\quad = \frac{(b - a)^3}{24}f''(\xi)
     \end{aligned}
     $$
     인 $\xi \in [a, b]$가 있다.
   - (ii) $f$가 $2$번 연속미분가능하면
     $$
     \begin{aligned}
     &\int_a^b f - \operatorname{Trap}_1(f) \\
     &\quad = -\frac{(b - a)^3}{12}f''(\xi)
     \end{aligned}
     $$
     인 $\xi \in [a, b]$가 있다.
   - (iii) $f$가 $4$번 연속미분가능하고 $r = (b - a)/2$이면
     $$
     \begin{aligned}
     &\int_a^b f - \operatorname{Simp}_2(f) \\
     &\quad = -\frac{r^5}{90}f^{(4)}(\xi)
     \end{aligned}
     $$
     인 $\xi \in [a, b]$가 있다.
2. (**$N$칸의 오차**) $h = (b - a)/N$이라 하자.
   - (i) $f$가 $2$번 연속미분가능하면
     $$
     \begin{aligned}
     &\int_a^b f - \operatorname{Mid}_N(f) \\
     &\quad = \frac{(b - a)h^2}{24}f''(\xi), \\
     &\int_a^b f - \operatorname{Trap}_N(f) \\
     &\quad = -\frac{(b - a)h^2}{12}f''(\eta)
     \end{aligned}
     $$
     인 $\xi$, $\eta \in [a, b]$가 있다.
   - (ii) $f$가 $4$번 연속미분가능하고 $r = (b - a)/(2N)$이면
     $$
     \begin{aligned}
     &\int_a^b f - \operatorname{Simp}_{2N}(f) \\
     &\quad = -\frac{(b - a)r^4}{180}f^{(4)}(\xi)
     \end{aligned}
     $$
     인 $\xi \in [a, b]$가 있다.
3. (세 합의 관계)
   $$
   \begin{aligned}
   \operatorname{Trap}_{2N} &= \frac{\operatorname{Trap}_N + \operatorname{Mid}_N}{2}, \\
   \operatorname{Simp}_{2N} &= \frac{\operatorname{Trap}_N + 2\operatorname{Mid}_N}{3} \\
   &= \frac{4\operatorname{Trap}_{2N} - \operatorname{Trap}_N}{3}
   \end{aligned}
   $$
   이다(모두 $f$에서의 값이다).
4. (적분가능한 함수) $f$가 리만 적분가능하면, $N$번째 항이 각각 $\operatorname{Trap}_N(f)$, $\operatorname{Mid}_N(f)$, $\operatorname{Simp}_{2N}(f)$인 세 수열은 모두 $\int_a^b f$로 수렴한다.
5. (볼록함수) $f$가 [[convex-function|볼록]]인 연속함수이면
   $$
   \begin{aligned}
   \operatorname{Mid}_N(f) &\le \int_a^b f \\
   &\le \operatorname{Trap}_{2N}(f) \\
   &\le \operatorname{Trap}_N(f)
   \end{aligned}
   $$
   이다. $f$가 오목인 연속함수이면 부등호의 방향이 모두 바뀐다.
6. (값의 오차) $g : [a, b] \to \mathbb{R}$이고 $\varepsilon$이 실수이며 $[a, b]$의 모든 $x$에서 $|f(x) - g(x)| \le \varepsilon$이면, $\operatorname{Trap}_N(f)$와 $\operatorname{Trap}_N(g)$의 차의 절댓값은 $(b - a)\varepsilon$ 이하이다. $\operatorname{Mid}_N$과 $\operatorname{Simp}_{2N}$에서도 그렇다.
:::

:::english
Let $f : [a, b] \to \mathbb{R}$, $N \ge 1$, $h = (b - a)/N$, $x_i = a + ih$. The **trapezoidal rule** is $\operatorname{Trap}_N(f) = \sum_{i=1}^{N} \frac{h}{2}(f(x_{i-1}) + f(x_i))$, the **midpoint rule** is $\operatorname{Mid}_N(f) = \sum_{i=1}^{N} h f(\frac{x_{i-1} + x_i}{2})$ and **Simpson's rule** is $\operatorname{Simp}_{2N}(f) = \sum_{i=1}^{N} \frac{h}{6}(f(x_{i-1}) + 4f(\frac{x_{i-1} + x_i}{2}) + f(x_i))$; the last uses the points dividing $[a, b]$ into $2N$ equal parts.

1. (One panel) If $f$ is $C^2$, then $\int_a^b f - \operatorname{Mid}_1(f) = \frac{(b-a)^3}{24}f''(\xi)$ and $\int_a^b f - \operatorname{Trap}_1(f) = -\frac{(b-a)^3}{12}f''(\xi)$ for suitable points $\xi \in [a, b]$. If $f$ is $C^4$ and $r = (b-a)/2$, then $\int_a^b f - \operatorname{Simp}_2(f) = -\frac{r^5}{90}f^{(4)}(\xi)$ for some $\xi$.
2. ($N$ panels) If $f$ is $C^2$, then $\int_a^b f - \operatorname{Mid}_N(f) = \frac{(b-a)h^2}{24}f''(\xi)$ and $\int_a^b f - \operatorname{Trap}_N(f) = -\frac{(b-a)h^2}{12}f''(\eta)$ for some $\xi, \eta$. If $f$ is $C^4$ and $r = (b-a)/(2N)$, then $\int_a^b f - \operatorname{Simp}_{2N}(f) = -\frac{(b-a)r^4}{180}f^{(4)}(\xi)$ for some $\xi$.
3. $\operatorname{Trap}_{2N} = \frac{1}{2}(\operatorname{Trap}_N + \operatorname{Mid}_N)$ and $\operatorname{Simp}_{2N} = \frac{1}{3}(\operatorname{Trap}_N + 2\operatorname{Mid}_N) = \frac{1}{3}(4\operatorname{Trap}_{2N} - \operatorname{Trap}_N)$.
4. If $f$ is Riemann integrable, the sequences $\operatorname{Trap}_N(f)$, $\operatorname{Mid}_N(f)$, $\operatorname{Simp}_{2N}(f)$ converge to $\int_a^b f$.
5. If $f$ is convex and continuous, then $\operatorname{Mid}_N(f) \le \int_a^b f \le \operatorname{Trap}_{2N}(f) \le \operatorname{Trap}_N(f)$; for concave continuous $f$ the inequalities are reversed.
6. If $|f - g| \le \varepsilon$ on $[a, b]$, then the values of each of the three rules at $f$ and $g$ differ by at most $(b - a)\varepsilon$.
:::

## 직관

칸마다 함수를 간단한 함수로 바꾸어 적분합니다. 사다리꼴 공식은 양 끝을 잇는 직선, 중점 공식은 가운데 점에서의 값, 심프슨 공식은 양 끝과 가운데 점을 지나는 이차 이하의 다항함수를 씁니다. 심프슨 공식은 [[interpolatory-quadrature|보간 구적과 뉴턴–코츠 공식]]의 $n = 2$인 경우이고, 삼차 이하의 다항함수에서도 정확합니다. 그래서 오차에 네 번째 도함수가 나옵니다.

칸의 길이를 반으로 줄일 때 (2)의 오차의 식에서 $h^2$은 $1/4$, $r^4$은 $1/16$이 됩니다. 도함수의 값 $f''(\xi)$도 함께 바뀌므로 오차 자체가 정확히 $1/4$이나 $1/16$이 된다는 말은 아닙니다. 도함수의 절댓값이 $K$ 이하일 때 **상계**가 그렇게 줄어듭니다.

사다리꼴 공식과 중점 공식의 오차는 부호가 반대이고, $f''$이 상수이면 크기가 두 배 차이입니다. 그래서 둘을 $1 : 2$로 섞으면 이차함수에서의 오차가 지워집니다. (3)에 의해 그것이 바로 심프슨 공식입니다.

## 증명

:::idea
한 칸에서 $f$와 그 자리에 넣은 다항함수의 차를 점마다 도함수의 값으로 적고, 도함수를 최솟값과 최댓값으로 바꾸어 부등식을 만든 뒤 적분합니다. 끝으로 사잇값 정리가 부등식을 등식으로 바꿉니다. 이렇게 하면 점마다 달라지는 $\xi$를 $x$의 함수로 다루지 않아도 됩니다.
:::

:::hint
심프슨 공식은 삼차 이하의 다항함수에서 정확합니다. 두 끝점과 가운데 점에서 $f$와 값이 같고 가운데 점에서 도함수의 값까지 같은 삼차 이하의 다항함수를 쓰세요. 그러면 오차의 인수 $(x - a)(x - m)^2(x - b)$의 부호가 바뀌지 않습니다.
:::

:::hint
$N$칸일 때는 등식을 더하지 말고, 최솟값과 최댓값으로 적은 부등식을 더한 다음 한 번만 사잇값 정리를 쓰세요.
:::

:::proof
연속함수는 닫힌구간에서 적분가능하다([[continuous-implies-integrable|연속함수의 적분가능성]]). $m = (a + b)/2$로 둔다.

**한 칸의 부등식.** $f$가 $2$번 연속미분가능하고 실수 $\mu$, $M$이 $[a, b]$의 모든 $x$에서 $\mu \le f''(x) \le M$을 만족한다고 하자.

(중점) $x \ne m$이면 [[taylor-theorem|테일러 정리]]의 (3)을 $n = 1$로 써서 $f(x) - f(m) - f'(m)(x - m) = \frac{1}{2}f''(c)(x - m)^2$인 $c \in [a, b]$가 있다. 따라서 모든 $x \in [a, b]$에서
$$
\begin{aligned}
&\frac{\mu}{2}(x - m)^2 \\
&\quad \le f(x) - f(m) - f'(m)(x - m) \\
&\quad \le \frac{M}{2}(x - m)^2
\end{aligned}
$$
이다($x = m$이면 모두 $0$이다). $\int_a^b (x - m)\,dx = 0$이고 $\int_a^b (x - m)^2\,dx = \frac{(b - a)^3}{12}$이므로 적분하면([[monotonicity-of-the-integral|적분의 단조성]]의 (3))
$$
\begin{aligned}
&\frac{(b - a)^3}{24}\mu \\
&\quad \le \int_a^b f - \operatorname{Mid}_1(f) \\
&\quad \le \frac{(b - a)^3}{24}M
\end{aligned}
$$
이다. 이것을 (가)라 하자.

(사다리꼴) $p \in \mathcal{P}_1$을 마디 $a$, $b$에서의 $f$의 보간다항식이라 하면, 보간 구적의 (3)에 의해 $\int_a^b p = \operatorname{Trap}_1(f)$이다. [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (2)에 의해 마디가 아닌 $x \in [a, b]$에서 $f(x) - p(x) = -\frac{1}{2}f''(c)(x - a)(b - x)$인 $c \in [a, b]$가 있고, $(x - a)(b - x) \ge 0$이다. 따라서 모든 $x \in [a, b]$에서
$$
\begin{aligned}
&-\frac{M}{2}(x - a)(b - x) \\
&\quad \le f(x) - p(x) \\
&\quad \le -\frac{\mu}{2}(x - a)(b - x)
\end{aligned}
$$
이다. $\int_a^b (x - a)(b - x)\,dx = \frac{(b - a)^3}{6}$이므로 적분하면
$$
\begin{aligned}
&-\frac{(b - a)^3}{12}M \\
&\quad \le \int_a^b f - \operatorname{Trap}_1(f) \\
&\quad \le -\frac{(b - a)^3}{12}\mu
\end{aligned}
$$
이다. 이것을 (나)라 하자.

(심프슨) $f$가 $4$번 연속미분가능하고 $[a, b]$에서 $\mu \le f^{(4)} \le M$이라 하자. [[hermite-interpolation|에르미트 보간]]의 (3)을 점 $a$, $m$, $b$와 $m_1 = 1$, $m_2 = 2$, $m_3 = 1$로 쓰면($N = 4$), $p(a) = f(a)$, $p(m) = f(m)$, $p'(m) = f'(m)$, $p(b) = f(b)$인 $p \in \mathcal{P}_3$이 있고, 세 점이 아닌 $x \in [a, b]$마다
$$
\begin{aligned}
&f(x) - p(x) \\
&\quad = -\frac{f^{(4)}(c)}{24} \\
&\qquad \cdot (x - a)(x - m)^2(b - x)
\end{aligned}
$$
인 $c \in [a, b]$가 있다. $s(x) = (x - a)(x - m)^2(b - x)$는 $[a, b]$에서 $0$ 이상이므로 모든 $x \in [a, b]$에서 $-\frac{M}{24}s(x) \le f(x) - p(x) \le -\frac{\mu}{24}s(x)$이다. 보간 구적의 (3)에 의해 $n = 2$인 공식은 $\mathcal{P}_3$에서 정확하고 그 값은 세 점에서의 값만으로 정해지므로 $\int_a^b p = \operatorname{Simp}_2(p) = \operatorname{Simp}_2(f)$이다. $r = (b - a)/2$라 하면 $(x - a)(b - x) = r^2 - (x - m)^2$이므로
$$
\begin{aligned}
\int_a^b s &= \int_a^b \bigl(r^2(x - m)^2 \\
&\qquad - (x - m)^4\bigr)\,dx \\
&= \frac{2r^5}{3} - \frac{2r^5}{5} = \frac{4r^5}{15}
\end{aligned}
$$
이다. 적분하면
$$
\begin{aligned}
&-\frac{r^5}{90}M \le \int_a^b f - \operatorname{Simp}_2(f) \\
&\quad \le -\frac{r^5}{90}\mu
\end{aligned}
$$
이다. 이것을 (다)라 하자.

**1의 증명.** (i)과 (ii)에서는 $\mu = \min f''([a, b])$, $M = \max f''([a, b])$로, (iii)에서는 $f^{(4)}$의 최솟값과 최댓값으로 둔다. 연속함수이므로 있다([[extreme-value-theorem|최대·최소 정리]]의 (2)). (가)에 의해 $E = \int_a^b f - \operatorname{Mid}_1(f)$로 두면 $24E/(b - a)^3$은 $\mu$ 이상 $M$ 이하이고, [[intermediate-value-theorem|사잇값 정리]]의 (4)에 의해 이 수는 $f''$의 값이다. (ii)와 (iii)도 (나), (다)에서 같은 방법으로 나온다.

**2의 증명.** 세 합의 $i$번째 항은 구간 $[x_{i-1}, x_i]$에서의 $\operatorname{Mid}_1$, $\operatorname{Trap}_1$, $\operatorname{Simp}_2$이고, [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\int_a^b f = \sum_{i=1}^{N} \int_{x_{i-1}}^{x_i} f$이다. $\mu$, $M$을 $[a, b]$ 전체에서의 $f''$의 최솟값과 최댓값이라 하자. 이 $\mu$, $M$으로 칸마다 (가)를 쓰고 더하면
$$
\begin{aligned}
&\frac{Nh^3}{24}\mu \le \int_a^b f - \operatorname{Mid}_N(f) \\
&\quad \le \frac{Nh^3}{24}M
\end{aligned}
$$
이고 $Nh^3 = (b - a)h^2$이다. 1의 증명처럼 사잇값 정리의 (4)를 $[a, b]$ 위의 $f''$에 쓴다. 사다리꼴 공식은 (나)로 같다. 심프슨 공식은 $f^{(4)}$의 최솟값과 최댓값으로 (다)를 칸마다 쓰고 더한다. 칸의 길이의 반이 $r = (b - a)/(2N)$이고 $Nr^5 = \frac{(b - a)r^4}{2}$이므로 $\frac{Nr^5}{90} = \frac{(b - a)r^4}{180}$이다.

**3의 증명.** $m_i = (x_{i-1} + x_i)/2$로 두자. $2N$등분에서는 칸 $[x_{i-1}, x_i]$가 $[x_{i-1}, m_i]$와 $[m_i, x_i]$로 나뉘므로, $\operatorname{Trap}_{2N}(f)$에서 이 두 칸의 항의 합은
$$
\begin{aligned}
&\frac{h}{4}\bigl(f(x_{i-1}) + 2f(m_i) + f(x_i)\bigr) \\
&\quad = \frac{1}{2}\Bigl(\frac{h}{2}\bigl(f(x_{i-1}) + f(x_i)\bigr) \\
&\qquad + hf(m_i)\Bigr)
\end{aligned}
$$
이다. $i$에 대해 더하면 첫 식이다. 둘째 식은 $\frac{h}{6}\bigl(f(x_{i-1}) + 4f(m_i) + f(x_i)\bigr) = \frac{1}{3} \cdot \frac{h}{2}\bigl(f(x_{i-1}) + f(x_i)\bigr) + \frac{2}{3}hf(m_i)$를 더한 것이다. 첫 식에서 $\operatorname{Mid}_N = 2\operatorname{Trap}_{2N} - \operatorname{Trap}_N$이고, 이것을 둘째 식에 넣으면 셋째 식이다.

**4의 증명.** [[uniform-riemann-sums|균등 분할의 리만 합]]의 (1)과 (2)에 의해 $\sum_{i=1}^{N} hf(x_i)$, $\sum_{i=1}^{N} hf(x_{i-1})$, $\operatorname{Mid}_N(f)$는 $\int_a^b f$로 수렴한다. $\operatorname{Trap}_N(f)$는 앞의 두 합의 평균이고 $\operatorname{Simp}_{2N}(f)$는 (3)의 둘째 식이므로, [[limit-of-sum-and-product|극한의 사칙연산]]에 의해 모두 $\int_a^b f$로 수렴한다.

**5의 증명.** $f$가 볼록이라 하자. 칸 $[x_{i-1}, x_i]$의 $x = (1 - \lambda)x_{i-1} + \lambda x_i$($0 \le \lambda \le 1$)에서 $f(x) \le (1 - \lambda)f(x_{i-1}) + \lambda f(x_i)$이고, 오른쪽은 두 끝점에서의 보간다항식의 $x$에서의 값이다. 적분하고 더하면 $\int_a^b f \le \operatorname{Trap}_N(f)$이다. $N$은 아무 자연수였으므로 $\int_a^b f \le \operatorname{Trap}_{2N}(f)$이기도 하다. 또 $m_i$는 $[a, b]$의 끝점이 아니므로 [[slope-inequalities-for-convex-functions|볼록함수의 기울기 부등식과 연속]]의 (3)에 의해 실수 $s$가 있어 모든 $x \in [a, b]$에서 $f(m_i) + s(x - m_i) \le f(x)$이다. $[x_{i-1}, x_i]$에서 적분하면 $hf(m_i) \le \int_{x_{i-1}}^{x_i} f$이고, 더하면 $\operatorname{Mid}_N(f) \le \int_a^b f$이다. 이제 $\operatorname{Mid}_N(f) \le \operatorname{Trap}_N(f)$이므로 (3)의 첫 식에서 $\operatorname{Trap}_{2N}(f) \le \operatorname{Trap}_N(f)$이다. $f$가 오목이면 $-f$에 쓴다.

**6의 증명.** 세 합에서 $f$의 값에 곱하는 수는 모두 $0$ 이상이고, 그 수들의 합은 $f$가 값이 $1$인 상수함수일 때의 값이므로 $Nh = b - a$이다. 따라서 삼각부등식에 의해 차의 절댓값은 $(b - a)\varepsilon$ 이하이다.
:::

## 예시와 반례

:::example[이차함수에서의 세 합]
$[0, 1]$에서 $f(x) = x^2$이고 $N = 2$라 합니다. $\operatorname{Trap}_2(f) = \frac{1}{4}\bigl(0 + 2 \cdot \frac{1}{4} + 1\bigr) = \frac{3}{8}$이고 $\operatorname{Mid}_2(f) = \frac{1}{2}\bigl(\frac{1}{16} + \frac{9}{16}\bigr) = \frac{5}{16}$입니다. $\int_0^1 f = \frac{1}{3}$과의 차는 $-\frac{1}{24}$과 $\frac{1}{48}$이고, $f'' = 2$, $h = \frac{1}{2}$을 (2)의 (i)에 넣은 값과 같습니다. (3)에 의해 $\operatorname{Simp}_4(f) = \frac{1}{3}\bigl(\frac{3}{8} + \frac{5}{8}\bigr) = \frac{1}{3}$입니다.
:::

:::example[사차함수에서 심프슨 공식의 오차]
$[-1, 1]$에서 $f(x) = x^4$이면 $\operatorname{Simp}_2(f) = \frac{1}{3}(1 + 0 + 1) = \frac{2}{3}$이고 $\int_{-1}^1 f = \frac{2}{5}$입니다. 차는 $-\frac{4}{15}$입니다. $f^{(4)} = 24$이고 $r = 1$이므로 (1)의 (iii)의 오른쪽도 $-\frac{24}{90} = -\frac{4}{15}$입니다.
:::

:::counterexample[적분가능하지 않은 함수의 사다리꼴 공식]
$[0, 1]$에서 유리수이면 $1$, 무리수이면 $0$인 함수를 $f$라 합니다. 균등 분할의 리만 합의 (3)에 나온 함수입니다. $i/N$과 $\frac{2i - 1}{2N}$은 모두 유리수이므로 모든 $N$에서 $\operatorname{Trap}_N(f) = \operatorname{Mid}_N(f) = \operatorname{Simp}_{2N}(f) = 1$입니다. 세 수열은 $1$로 수렴하지만 $f$는 리만 적분가능하지 않습니다. 세 합이 수렴하는 것만으로는 (4)의 가정을 얻지 못합니다.
:::

:::counterexample[같은 점을 쓴 심프슨 공식이 더 멀리 떨어진 함수]
$[0, 1]$에서 $f(x) = \bigl|x - \frac{1}{2}\bigr|$이면 $\int_0^1 f = \frac{1}{4}$입니다. 점 $0$, $\frac{1}{2}$, $1$을 쓰는 사다리꼴 공식의 값은 $\operatorname{Trap}_2(f) = \frac{1}{4}$로 정확하고, 같은 점을 쓰는 심프슨 공식의 값은 $\operatorname{Simp}_2(f) = \frac{1}{6}$입니다. $f$는 $\frac{1}{2}$에서 미분가능하지 않아 (2)의 (ii)를 쓸 수 없습니다.
:::

## 확인 질문

:::check[심프슨 공식에서 값에 곱하는 수를 한 줄로 적으면?]
$r = (b - a)/(2N)$이고 $y_i = a + ir$이면 이웃한 두 칸이 만나는 점 $y_{2i}$($1 \le i \le N - 1$)의 값이 두 번 나오므로, $\operatorname{Simp}_{2N}(f) = \frac{r}{3}\bigl(f(y_0) + 4f(y_1) + 2f(y_2) + 4f(y_3) + \cdots + 4f(y_{2N-1}) + f(y_{2N})\bigr)$입니다. $N = 1$이면 곱하는 수는 $\frac{r}{3}$의 $1$, $4$, $1$배입니다.
:::

:::check[이계도함수가 0 이상이면 적분은 두 합 사이의 어디에 있는가?]
$f'' \ge 0$이면 $f$는 볼록이므로 (5)에 의해 $\operatorname{Mid}_N(f)$와 $\operatorname{Trap}_N(f)$ 사이에 있습니다. (2)의 (i)의 부호에서도 바로 보입니다. $f''$이 상수이면 중점 공식의 오차의 크기가 사다리꼴 공식의 오차의 크기의 절반입니다.
:::
