---
title: 라플라스 변환
title_en: Laplace Transform
aliases: [지수형 함수의 변환, Laplace transform]
kind: definition
field: harmonic-analysis
msc: ["44A10"]
level: grad
summary: "양의 반직선 위의 함수에 지수함수를 곱해 적분한 것을 s 의 함수로 보는 라플라스 변환을 정한다. 변환이 매끄럽다는 것, 늦추기와 늘이기의 규칙, 변환이 같으면 연속인 점에서 함수가 같다는 것을 증명한다."
requires: [exponential-function, laws-of-exponential-function, higher-derivative, series-of-functions, uniform-convergence, uniform-limit-of-continuous-maps, integral-on-an-open-set, change-of-variables-on-open-sets, decreasing-limits-of-integrals, exponential-integrals-determine-a-function]
sources:
  - ref: lebl-diffyqs
    loc: "6.1.1 The transform (pp.293–296), Theorem 6.1.1 (p.295), 변환이 없는 함수 (p.296); 6.1.2 Existence and uniqueness, Theorem 6.1.2 (p.296), Theorem 6.1.3 과 그 뒤의 글 (p.297); 6.1.3 The inverse transform 의 first shifting property 와 Exercise 6.1.4 (p.298); 6.2.3 Using the Heaviside function 의 second shifting property (p.302), Exercise 6.2.9 (p.307); 6.2.6 Periodic functions (pp.305–306), Exercise 6.2.14 (p.307); Exercise 6.2.7 (p.306)"
    checked: original
    note: "쪽수는 2026년 12월 11일 자 version 6.12 의 PDF 로 확인했다. 출처는 [0, ∞) 에서 연속이고 지수형인 함수에 대해 변환의 존재를 말하고, 이 항목은 |f(t)|e^{−σt} 의 적분이 유한하다는 조건만 둔다. 유일성(Theorem 6.1.3)은 출처에 증명 없이 적혀 있다. (1)의 (iii)은 Theorem 6.1.2 의 뒤에 지수형인 함수의 경우로 있다. (2)는 Exercise 6.2.7 이, (3)의 (iii)은 Exercise 6.2.9 가 묻는 성질이다. 반례 '어디에서도 변환되지 않는 함수'의 두 함수는 출처(p.296)의 예와 같은 대상이고, 반례 '유일성은 연속인 점에서만 말한다'는 출처(p.297)가 불연속점의 값은 변환에 나타나지 않는다고 적는 것과 같은 발상이다. 예시 '기하급수로 되풀이되는 함수'의 함수는 Exercise 6.2.14 의 것과 끊기는 점의 값 말고는 같고, 6.2.6 은 주기함수의 변환을 한 주기의 적분으로 적는다. 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3절 The Laplace transform, 식 (705) (p.203), 식 (716)–(720) (p.205); 11.3.1절 The wave equation on a half interval, 식 (730) (p.207)"
    checked: original
    note: "출처는 푸리에 변환에서 라플라스 변환을 끌어내고, 변수 λ 를 복소수까지 넓혀 복소평면의 직선 위의 적분으로 역변환을 적는다. 이 항목의 s 는 실수이고 역변환의 적분을 쓰지 않는다. 식 (730)은 함수를 늦추는 계산이며 (3)의 (iii)과 맞대응한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
지수함수 $\exp$는 [[exponential-function]]의 것이고 $e^x = \exp(x)$로 쓴다. $(0, \infty)$는 양의 실수 전체이다. $(0, \infty)$에서 상자마다 적분가능, 절대적분가능, $\int_0^\infty f = \int_{(0, \infty)} f$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 "실수의 열린집합"의 약속으로 읽는다. 그 항목의 (9)에 의해 절대적분가능하다는 것은 이상적분이 절대수렴한다는 것과 같고 값도 같다. 고계 도함수 $G^{(j)}$는 [[higher-derivative|고계 도함수]]의 것이다.

**라플라스 변환.** $f : (0, \infty) \to \mathbb{R}$가 상자마다 적분가능하고 $\sigma$가 실수라 하자.
$$
\int_0^\infty |f(t)|\,e^{-\sigma t}\,dt < \infty
$$
이면 $f$가 **$\sigma$에서 변환된다**고 한다. 이때 모든 실수 $s \ge \sigma$에서 아래 적분이 절대수렴하고((1)),
$$
\mathscr{L}f(s) = \int_0^\infty f(t)\,e^{-st}\,dt
$$
로 정한 함수 $\mathscr{L}f : [\sigma, \infty) \to \mathbb{R}$를 $f$의 **라플라스 변환**(Laplace transform)이라 한다. 값은 $\sigma$를 어떻게 골랐는지와 무관하고, $\sigma$는 정의역에만 나타난다. $f$는 $0$ 가까이에서 유계가 아니어도 된다. 기호 $\mathscr{L}f(s)$는 늘 인자와 함께 쓴다.

다음이 성립한다. 아래에서 $f$는 $\sigma$에서 변환된다.

1. (존재와 크기)
   - (i) $s \ge \sigma$이면 $f$는 $s$에서도 변환되고 $|\mathscr{L}f(s)| \le \int_0^\infty |f(t)|\,e^{-\sigma t}\,dt$이다.
   - (ii) $h : (0, \infty) \to \mathbb{R}$가 상자마다 적분가능하고 $\int_0^1 |h| < \infty$이며, 실수 $M$, $a$가 있어 모든 $t \ge 1$에서 $|h(t)| \le Me^{at}$이면, $h$는 모든 $\sigma' > a$에서 변환된다.
   - (iii) $s \to \infty$이면 $\mathscr{L}f(s) \to 0$이다.
2. (매끄러움) $\mathscr{L}f$는 $(\sigma, \infty)$에서 무한 번 미분가능하다. $s > \sigma$이고 $j$가 $0$ 이상인 정수이면 $t$에서의 값이 $t^jf(t)$인 함수는 $s$에서 변환되고
   $$
   \begin{aligned}
   &(\mathscr{L}f)^{(j)}(s) \\
   &\quad = \int_0^\infty (-t)^jf(t)\,e^{-st}\,dt
   \end{aligned}
   $$
   이다.
3. (셈의 규칙)
   - (i) $g$도 $\sigma$에서 변환되고 $c$가 실수이면 $f + g$와 $cf$는 $\sigma$에서 변환되고, $s \ge \sigma$에서 $\mathscr{L}(f + g)(s) = \mathscr{L}f(s) + \mathscr{L}g(s)$, $\mathscr{L}(cf)(s) = c\,\mathscr{L}f(s)$이다.
   - (ii) $a$가 실수이면 $h(t) = e^{at}f(t)$는 $\sigma + a$에서 변환되고 $s \ge \sigma + a$에서 $\mathscr{L}h(s) = \mathscr{L}f(s - a)$이다.
   - (iii) (늦추기) $a \ge 0$이고, $t > a$에서 $h(t) = f(t - a)$, $0 < t \le a$에서 $h(t) = 0$이라 하자. $a > 0$이면 $f$가 어떤 구간 $(0, \delta)$($\delta > 0$)에서 유계라는 것도 가정한다. 그러면 $h$는 $\sigma$에서 변환되고 $s \ge \sigma$에서 $\mathscr{L}h(s) = e^{-as}\mathscr{L}f(s)$이다.
   - (iv) (늘이기) $\lambda > 0$이면 $h(t) = f(\lambda t)$는 $\lambda\sigma$에서 변환되고 $s \ge \lambda\sigma$에서 $\mathscr{L}h(s) = \lambda^{-1}\mathscr{L}f(s/\lambda)$이다.
4. (**유일성**) $f$와 $g$가 $\sigma$에서 변환되고, $\sigma \le a < b$인 실수 $a$, $b$가 있어 모든 $s \in (a, b)$에서 $\mathscr{L}f(s) = \mathscr{L}g(s)$이면, $f$와 $g$가 모두 연속인 모든 $t > 0$에서 $f(t) = g(t)$이다.
5. (항별 변환) 자연수 $k$마다 $f_k : (0, \infty) \to \mathbb{R}$가 연속이고, [[series-of-functions|함수항 급수]] $\sum_k |f_k|$가 $(0, \infty)$의 모든 콤팩트 구간에서 [[uniform-convergence|고르게 수렴]]하며 $\sum_k \int_0^\infty |f_k(t)|\,e^{-\sigma t}\,dt < \infty$라 하자. 그러면 $F = \sum_k f_k$는 연속이고 $\sigma$에서 변환되며 $s \ge \sigma$에서
   $$
   \mathscr{L}F(s) = \sum_{k=1}^{\infty} \mathscr{L}f_k(s)
   $$
   이다.
:::

:::english
The exponential function $\exp$ is that of its entry and we write $e^x = \exp(x)$. $(0, \infty)$ is the set of positive real numbers. Integrability on every box, absolute integrability and $\int_0^\infty f = \int_{(0, \infty)} f$ on $(0, \infty)$ are read by the convention on open sets of real numbers in the entry on integrals over open sets. By (9) of that entry, absolute integrability is the same as absolute convergence of the improper integral, with the same value. Higher derivatives $G^{(j)}$ are those of their entry.

**Laplace transform.** Let $f : (0, \infty) \to \mathbb{R}$ be integrable on every box and let $\sigma$ be a real number. If
$$
\int_0^\infty |f(t)|\,e^{-\sigma t}\,dt < \infty,
$$
we say that $f$ is **transformable at $\sigma$**. Then the integral below converges absolutely for every real $s \ge \sigma$ (see (1)), and the function $\mathscr{L}f : [\sigma, \infty) \to \mathbb{R}$ defined by
$$
\mathscr{L}f(s) = \int_0^\infty f(t)\,e^{-st}\,dt
$$
is called the **Laplace transform** of $f$. Its values do not depend on the choice of $\sigma$, which appears only in the domain. $f$ need not be bounded near $0$. The symbol $\mathscr{L}f(s)$ is always written with its argument.

The following hold. Below, $f$ is transformable at $\sigma$.

1. (Existence and size)
   - (i) If $s \ge \sigma$, then $f$ is transformable at $s$ and $|\mathscr{L}f(s)| \le \int_0^\infty |f(t)|\,e^{-\sigma t}\,dt$.
   - (ii) If $h : (0, \infty) \to \mathbb{R}$ is integrable on every box, $\int_0^1 |h| < \infty$, and there are real numbers $M$, $a$ with $|h(t)| \le Me^{at}$ for all $t \ge 1$, then $h$ is transformable at every $\sigma' > a$.
   - (iii) $\mathscr{L}f(s) \to 0$ as $s \to \infty$.
2. (Smoothness) $\mathscr{L}f$ is infinitely differentiable on $(\sigma, \infty)$. If $s > \sigma$ and $j$ is a nonnegative integer, the function with value $t^jf(t)$ at $t$ is transformable at $s$ and
   $$
   \begin{aligned}
   &(\mathscr{L}f)^{(j)}(s) \\
   &\quad = \int_0^\infty (-t)^jf(t)\,e^{-st}\,dt.
   \end{aligned}
   $$
3. (Rules of calculation)
   - (i) If $g$ is also transformable at $\sigma$ and $c$ is real, then $f + g$ and $cf$ are transformable at $\sigma$, and $\mathscr{L}(f + g)(s) = \mathscr{L}f(s) + \mathscr{L}g(s)$, $\mathscr{L}(cf)(s) = c\,\mathscr{L}f(s)$ for $s \ge \sigma$.
   - (ii) If $a$ is real, $h(t) = e^{at}f(t)$ is transformable at $\sigma + a$ and $\mathscr{L}h(s) = \mathscr{L}f(s - a)$ for $s \ge \sigma + a$.
   - (iii) (Delay) Let $a \ge 0$, and let $h(t) = f(t - a)$ for $t > a$ and $h(t) = 0$ for $0 < t \le a$. If $a > 0$, assume also that $f$ is bounded on some interval $(0, \delta)$ with $\delta > 0$. Then $h$ is transformable at $\sigma$ and $\mathscr{L}h(s) = e^{-as}\mathscr{L}f(s)$ for $s \ge \sigma$.
   - (iv) (Scaling) If $\lambda > 0$, then $h(t) = f(\lambda t)$ is transformable at $\lambda\sigma$ and $\mathscr{L}h(s) = \lambda^{-1}\mathscr{L}f(s/\lambda)$ for $s \ge \lambda\sigma$.
4. (**Uniqueness**) If $f$ and $g$ are transformable at $\sigma$ and there are real numbers $a$, $b$ with $\sigma \le a < b$ such that $\mathscr{L}f(s) = \mathscr{L}g(s)$ for all $s \in (a, b)$, then $f(t) = g(t)$ at every $t > 0$ at which $f$ and $g$ are both continuous.
5. (Termwise transform) For each natural number $k$ let $f_k : (0, \infty) \to \mathbb{R}$ be continuous, let the series of functions $\sum_k |f_k|$ converge uniformly on every compact interval of $(0, \infty)$, and let $\sum_k \int_0^\infty |f_k(t)|\,e^{-\sigma t}\,dt < \infty$. Then $F = \sum_k f_k$ is continuous and transformable at $\sigma$, and
   $$
   \mathscr{L}F(s) = \sum_{k=1}^{\infty} \mathscr{L}f_k(s)
   $$
   for $s \ge \sigma$.
:::

## 직관

$t$를 시각으로 읽으면 $e^{-st}$는 먼 시각을 가볍게 보는 무게입니다. $s$가 작으면 오래 지켜본 평균이고, $s$가 크면 처음 순간만 봅니다. 모든 $s$에서 이 가중된 합을 알면 함수 전체를 알게 된다는 것이 (4)입니다.

푸리에 변환과 견주면 진동하는 $\exp(-2\pi ix\xi)$ 대신 줄어드는 $e^{-st}$를 곱한 것입니다. 그래서 $t$와 함께 지수함수만큼 자라는 함수도 다룰 수 있고, 대신 시각이 반직선이어야 합니다. 초깃값 문제에서는 시각이 본래 반직선이므로 잘 맞습니다.

$0$ 가까이에서 유계라는 조건을 두지 않은 까닭은 확산 문제에 $t^{-1/2}$ 같은 함수가 나오기 때문입니다. 적분만 되면 됩니다.

## 증명

:::idea
(1)과 (3)은 비교와 변수 바꾸기이다. (2)와 (4)는 무게 $e^{\eta t}$를 곱한 적분에 대한 앞의 정리를 $\eta = -s$로 읽은 것이다. (5)는 부분합의 나머지를 적분한 것이 $0$으로 간다는 것을 보인다.
:::

:::hint
(4)에서 $f - g$에 $e^{\eta t}$를 곱한 적분이 어떤 열린구간의 모든 $\eta$에서 $0$인가?
:::

:::proof
**(1).** (i) $t > 0$이고 $s \ge \sigma$이면 $e^{-st} \le e^{-\sigma t}$이다. (ii) $(0, 1)$에서는 $e^{-\sigma't}$가 유계이고, $(1, \infty)$에서는 $|h(t)|e^{-\sigma't} \le Me^{-(\sigma'-a)t}$이며 오른쪽의 적분은 유한하다. 한 점 $1$은 빼도 된다([[integral-on-an-open-set|열린집합 위의 적분]]의 (5), (6)).

(iii) 자연수 $m$에 대하여 $f_m(t) = |f(t)|e^{-(\sigma+m)t}$라 하자. $f_m$은 $m$에 대하여 단조감소하며 모든 $t > 0$에서 $0$으로 가고 $\int f_1 < \infty$이므로 $\int f_m \to 0$이다([[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (2)). $s \ge \sigma + m$이면 (i)에서 $\sigma$ 대신 $\sigma + m$을 써서 $|\mathscr{L}f(s)| \le \int f_m$이다.

**(2).** [[exponential-integrals-determine-a-function|지수함수를 곱한 적분이 함수를 정한다]]의 (2)에서 $\mathcal{X} = (0, \infty)$, $w = f$, $S(t) = t$, $J = (-\infty, -\sigma)$로 둔다. $\eta \in J$이면 $-\eta > \sigma$이므로 가정이 성립한다. $G(\eta) = \int_0^\infty f(t)e^{\eta t}\,dt$는 무한 번 미분가능하고 $\mathscr{L}f(s) = G(-s)$이므로 $(\mathscr{L}f)^{(j)}(s) = (-1)^jG^{(j)}(-s)$이다.

**(3).** (i) 적분의 선형성이다. (ii) $e^{at}e^{-st} = e^{-(s-a)t}$이다. (iii) $a = 0$이면 $h = f$이다. $a > 0$이라 하자. $h$는 $(0, a)$와 $(a, \infty)$에서 상자마다 적분가능하고, $(0, \infty)$의 닫힌 구간마다 유계이다. $a$ 가까이에서는 $f$가 $(0, \delta)$에서 유계라는 가정을 쓴다. 따라서 $h$는 $(0, \infty)$에서 상자마다 적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (6)의 (iii)). $t = r + a$로 바꾸면 $\int_0^\infty |h(t)|e^{-\sigma t}\,dt = e^{-a\sigma}\int_0^\infty |f(r)|e^{-\sigma r}\,dr$이고, 절댓값 없이 $s$로 쓴 식도 같다. (iv) $t = r/\lambda$로 바꾼다. 변수 바꾸기는 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (7)이다.

**(4).** $h = f - g$라 하자. $-b < \eta < -a$이면 $-\eta \in (a, b)$이므로 $\int_0^\infty |h(t)|e^{\eta t}\,dt < \infty$이고 $\int_0^\infty h(t)e^{\eta t}\,dt = 0$이다. [[exponential-integrals-determine-a-function|지수함수를 곱한 적분이 함수를 정한다]]의 (4)의 (ii)에서 $d = k = 1$, $T(t) = t$로 두면 $h$가 연속인 모든 점에서 $h = 0$이다.

**(5).** $H = \sum_k |f_k|$와 $F$는 콤팩트 구간마다 연속함수의 고른 극한이므로 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]). $H$의 부분합은 $0$ 이상이고 단조증가하므로 [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\int_0^\infty H(t)\,e^{-\sigma t}\,dt \\
&\quad = \sum_{k=1}^{\infty} \int_0^\infty |f_k(t)|\,e^{-\sigma t}\,dt < \infty
\end{aligned}
$$
이다. $|F| \le H$이므로 $F$는 $\sigma$에서 변환된다. $s \ge \sigma$이면 $N$번째까지의 부분합과의 차는
$$
\begin{aligned}
&\Bigl|\mathscr{L}F(s) - \sum_{k=1}^{N} \mathscr{L}f_k(s)\Bigr| \\
&\quad \le \int_0^\infty \sum_{k=N+1}^{\infty} |f_k(t)|\,e^{-\sigma t}\,dt \\
&\quad = \sum_{k=N+1}^{\infty} \int_0^\infty |f_k(t)|\,e^{-\sigma t}\,dt
\end{aligned}
$$
이고 $N$이 커지면 $0$으로 간다. 마지막 등식은 위의 식을 $k > N$인 항에 쓴 것이다.
:::

## 예시와 반례

:::example[상수함수와 지수함수]
$f = 1$은 $\sigma > 0$인 모든 $\sigma$에서 변환되고 $\mathscr{L}f(s) = \frac{1}{s}$입니다. (3)의 (ii)에 의해 $e^{at}$의 변환은 $s > a$에서 $\frac{1}{s - a}$입니다. (2)에서 $j = 1$로 두면 $t$의 변환은 $\frac{1}{s^2}$이고, $te^{at}$의 변환은 $\frac{1}{(s - a)^2}$입니다.
:::

:::example[켰다가 끈 스위치]
$0 < t \le 2$에서 $f(t) = 1$, $t > 2$에서 $f(t) = 0$이라 합시다. $1$에서 $1$을 $2$만큼 늦춘 함수를 뺀 것이므로 $s > 0$에서 $\mathscr{L}f(s) = \frac{1 - e^{-2s}}{s}$입니다. 이 $f$는 $s \le 0$에서도 변환되고, $s = 0$에서의 값은 $2$입니다. 공식의 오른쪽도 $s$가 $0$으로 가면 $2$로 갑니다.
:::

:::example[기하급수로 되풀이되는 함수]
길이 $2$마다 켜짐과 꺼짐을 되풀이하는 함수, 곧 $0 < t \le 1$에서 $1$, $1 < t \le 2$에서 $0$이고 주기가 $2$인 $f$를 생각합시다. $[0, 1]$의 조각의 변환 $\frac{1 - e^{-s}}{s}$를 $2k$만큼 늦추어 더하면 $s > 0$에서
$$
\begin{aligned}
\mathscr{L}f(s) &= \frac{1 - e^{-s}}{s}\sum_{k=0}^{\infty} e^{-2ks} \\
&= \frac{1}{s(1 + e^{-s})}
\end{aligned}
$$
입니다. 조각들이 연속이 아니어서 (5)를 그대로 쓸 수는 없지만, 모든 항이 $0$ 이상이므로 단조수렴으로 더할 수 있습니다.
:::

:::counterexample[어디에서도 변환되지 않는 함수]
$f(t) = e^{t^2}$은 모든 $\sigma$에서 $|f(t)|e^{-\sigma t} = e^{t^2 - \sigma t}$이 $t$와 함께 한없이 커지므로 변환되지 않습니다. $f(t) = \frac{1}{t}$은 먼 쪽에서는 문제가 없지만 $0$ 가까이에서 적분이 $\infty$라 역시 어느 $\sigma$에서도 변환되지 않습니다.
:::

:::counterexample[유일성은 연속인 점에서만 말한다]
$f = 1$과, $t = 1$에서만 값이 $7$이고 나머지에서 $1$인 $g$는 변환이 같습니다. 한 점의 값은 적분에 영향을 주지 않기 때문입니다. $t = 1$에서는 $g$가 연속이 아니므로 (4)와 어긋나지 않습니다.
:::

:::counterexample[0 가까이에서 유계가 아닌 함수를 늦추면]
$f(t) = t^{-1/2}$은 모든 $\sigma > 0$에서 변환됩니다. 그러나 $1$만큼 늦춘 함수는 $t = 1$의 오른쪽에서 한없이 커져 $1$을 품는 닫힌 구간에서 리만 적분가능하지 않습니다. (3)의 (iii)에 유계라는 가정을 둔 까닭입니다. 점 $1$을 뺀 $(0, \infty) - \{1\}$ 위의 적분으로 읽으면 공식 $e^{-s}\mathscr{L}f(s)$는 그대로 맞습니다.
:::

## 확인 질문

:::check[어떤 함수의 라플라스 변환이 s → ∞ 일 때 1 로 갈 수 있는가?]
갈 수 없습니다. (1)의 (iii)에 의해 늘 $0$으로 갑니다. 따라서 상수 $1$이나 $s$는 이 항목의 뜻에서 어떤 함수의 변환도 아닙니다.
:::

:::check[sin t 의 변환이 1/(s² + 1) 임을 알 때 t sin t 의 변환은 무엇인가?]
(2)에 의해 $-\frac{d}{ds}\frac{1}{s^2 + 1} = \frac{2s}{(s^2 + 1)^2}$입니다($s > 0$).
:::
