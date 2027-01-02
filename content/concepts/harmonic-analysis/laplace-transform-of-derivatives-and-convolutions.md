---
title: 도함수와 합성곱의 라플라스 변환
title_en: Laplace Transforms of Derivatives and Convolutions
aliases: [미분의 라플라스 변환, 반직선의 합성곱, 적분의 라플라스 변환, Laplace convolution]
kind: theorem
field: harmonic-analysis
msc: ["44A10", "44A35"]
level: grad
summary: "라플라스 변환은 미분을 s 를 곱하고 초깃값을 빼는 일로, 0 부터의 적분을 s 로 나누는 일로 바꾼다. 반직선 위의 합성곱을 정하고 그 변환이 변환의 곱이라는 것을 0 가까이에서 유계가 아닌 함수까지 포함해 증명한다."
requires: [higher-derivative, continuously-differentiable, exponential-function, finite-sum-of-reals, fundamental-theorem-of-calculus-second-form, integration-by-parts, gamma-of-one-half, integral-on-an-open-set, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, decreasing-limits-of-integrals, parameter-integrals-over-open-sets, uniform-limit-of-continuous-maps, laplace-transform]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "6.2.1 Transforms of derivatives, Table 6.2, Example 6.2.1 (p.300); 6.2.5 Transforms of integrals (p.305); 6.3.1 The convolution, 식 (6.2) (p.308), 성질의 목록과 Theorem 6.3.1 (p.309)"
    checked: original
    note: "쪽수는 2026년 12월 11일 자 version 6.12 의 PDF 로 확인했다. 출처는 g 가 연속미분가능하고 지수형일 때 부분적분으로 도함수의 변환을 얻고, 연속이며 도함수가 구분적으로 연속인 함수에도 된다고 적는다. 이 항목은 지수형이라는 가정을 도함수가 변환된다는 가정으로 바꾸고, 0 에서는 연속이기만 하면 되게 했다. 합성곱의 정리는 출처에 구분적으로 연속이고 지수형인 함수에 대해 증명 없이 적혀 있다. 출처의 합성곱은 f(τ)g(t − τ) 를 적분하고 이 항목은 f(t − τ)g(τ) 를 적분한다. Example 6.2.1 은 이계 상미분방정식의 초깃값 문제를 변환으로 푸는 것이고, 예시 '상미분방정식의 초깃값 문제'와 같은 발상이다. 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "11.3절 The Laplace transform, 식 (721) (p.206)"
    checked: original
    note: "출처는 n 번째 도함수의 변환의 공식을 적고 부분적분으로 쉽게 증명된다고만 말한다. (2)와 맞대응한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
"$\sigma$에서 변환된다"와 $\mathscr{L}f(s)$는 [[laplace-transform|라플라스 변환]]의 것이고, $(0, \infty)$ 위의 상자마다 적분가능과 절대적분가능은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $e^x$는 [[exponential-function|지수함수]]의 값이다. $[0, \infty)$에서 정한 함수의 변환은 그 함수를 $(0, \infty)$로 제한한 것의 변환이다. 연속미분가능은 [[continuously-differentiable]], 고계 도함수 $f^{(j)}$는 [[higher-derivative|고계 도함수]]의 것이고, $0$에서의 미분계수는 오른쪽에서만 잡은 것이다.

1. (**도함수**) $\sigma \ge 0$이고 $f : [0, \infty) \to \mathbb{R}$가 연속이며 $(0, \infty)$에서 연속미분가능하고 $f'$이 $\sigma$에서 변환된다고 하자. 그러면 $f$는 $\sigma$보다 큰 모든 $s$에서 변환되고
   $$
   \mathscr{L}(f')(s) = s\,\mathscr{L}f(s) - f(0)
   $$
   이다. $f'$은 $0$ 가까이에서 유계가 아니어도 된다.
2. (고계 도함수) $m$이 자연수, $\sigma \ge 0$이고, $f$가 $[0, \infty)$에서 $m - 1$번 미분가능하며 $f^{(m-1)}$이 $[0, \infty)$에서 연속이고 $(0, \infty)$에서 연속미분가능하며, $f^{(m)}$이 $\sigma$에서 변환된다고 하자. 그러면 $s > \sigma$에서 $f, f', \dots, f^{(m-1)}$이 모두 변환되고
   $$
   \begin{aligned}
   &\mathscr{L}(f^{(m)})(s) \\
   &\quad = s^m\mathscr{L}f(s) \\
   &\qquad - \sum_{j=0}^{m-1} s^{m-1-j}f^{(j)}(0)
   \end{aligned}
   $$
   이다. $m = 2$이면 $\mathscr{L}(f'')(s) = s^2\mathscr{L}f(s) - sf(0) - f'(0)$이다.
3. (적분) $f : (0, \infty) \to \mathbb{R}$가 $\sigma$에서 변환되고 $F(t) = \int_0^t f(\tau)\,d\tau$이면, $F$는 $(0, \infty)$에서 연속이고 $t \to 0$이면 $F(t) \to 0$이며, $s > \max(\sigma, 0)$에서 변환되고
   $$
   \mathscr{L}F(s) = \frac{1}{s}\,\mathscr{L}f(s)
   $$
   이다.
4. (**반직선의 합성곱**) $f, g : (0, \infty) \to \mathbb{R}$가 상자마다 적분가능하고 $(0, 1)$에서 절대적분가능하며 $f$가 연속이라 하자. 그러면 모든 $t > 0$에서
   $$
   (f \star g)(t) = \int_0^t f(t - \tau)\,g(\tau)\,d\tau
   $$
   의 오른쪽은 $(0, t)$ 위의 적분으로서 절대수렴하고, $f \star g : (0, \infty) \to \mathbb{R}$는 연속이다. $g$도 연속이면 $f \star g = g \star f$이다. 기호 $\star$는 반직선 위의 이 합성곱에만 쓴다.
   - (i) ($0$ 가까이) $f$와 $g$ 가운데 하나가 어떤 $(0, \delta)$에서 유계이면 $t \to 0$일 때 $(f \star g)(t) \to 0$이다.
5. (**합성곱의 변환**) (4)의 $f$와 $g$가 모두 $\sigma$에서 변환되면 $f \star g$도 $\sigma$에서 변환되고 $s \ge \sigma$에서
   $$
   \mathscr{L}(f \star g)(s) = \mathscr{L}f(s)\,\mathscr{L}g(s)
   $$
   이다. 어떤 $\sigma$에서 변환되는 함수는 $(0, 1)$에서 절대적분가능하므로, $f$가 연속이기만 하면 (4)의 가정은 저절로 성립한다.
:::

:::english
"Transformable at $\sigma$" and $\mathscr{L}f(s)$ are those of the entry on the Laplace transform, and integrability on every box and absolute integrability on $(0, \infty)$ those of the entry on integrals over open sets. $e^x$ is the value of the exponential function. The transform of a function defined on $[0, \infty)$ is that of its restriction to $(0, \infty)$. Continuous differentiability and the higher derivatives $f^{(j)}$ are those of their entries, and derivatives at $0$ are taken from the right only.

1. (**Derivative**) Let $\sigma \ge 0$, let $f : [0, \infty) \to \mathbb{R}$ be continuous, and continuously differentiable on $(0, \infty)$, with $f'$ transformable at $\sigma$. Then $f$ is transformable at every $s$ greater than $\sigma$ and
   $$
   \mathscr{L}(f')(s) = s\,\mathscr{L}f(s) - f(0).
   $$
   $f'$ need not be bounded near $0$.
2. (Higher derivatives) Let $m$ be a natural number and $\sigma \ge 0$, let $f$ be $m - 1$ times differentiable on $[0, \infty)$ with $f^{(m-1)}$ continuous on $[0, \infty)$ and continuously differentiable on $(0, \infty)$, and let $f^{(m)}$ be transformable at $\sigma$. Then for $s > \sigma$ all of $f, f', \dots, f^{(m-1)}$ are transformable and
   $$
   \begin{aligned}
   &\mathscr{L}(f^{(m)})(s) \\
   &\quad = s^m\mathscr{L}f(s) \\
   &\qquad - \sum_{j=0}^{m-1} s^{m-1-j}f^{(j)}(0).
   \end{aligned}
   $$
   For $m = 2$ this is $\mathscr{L}(f'')(s) = s^2\mathscr{L}f(s) - sf(0) - f'(0)$.
3. (Integral) If $f : (0, \infty) \to \mathbb{R}$ is transformable at $\sigma$ and $F(t) = \int_0^t f(\tau)\,d\tau$, then $F$ is continuous on $(0, \infty)$, $F(t) \to 0$ as $t \to 0$, $F$ is transformable at every $s > \max(\sigma, 0)$, and
   $$
   \mathscr{L}F(s) = \frac{1}{s}\,\mathscr{L}f(s).
   $$
4. (**Convolution on the half-line**) Let $f, g : (0, \infty) \to \mathbb{R}$ be integrable on every box and absolutely integrable on $(0, 1)$, and let $f$ be continuous. Then for every $t > 0$ the right side of
   $$
   (f \star g)(t) = \int_0^t f(t - \tau)\,g(\tau)\,d\tau
   $$
   converges absolutely as an integral over $(0, t)$, and $f \star g : (0, \infty) \to \mathbb{R}$ is continuous. If $g$ is also continuous, then $f \star g = g \star f$. The symbol $\star$ is used only for this convolution on the half-line.
   - (i) (Near $0$) If one of $f$ and $g$ is bounded on some $(0, \delta)$, then $(f \star g)(t) \to 0$ as $t \to 0$.
5. (**Transform of a convolution**) If $f$ and $g$ in (4) are both transformable at $\sigma$, then so is $f \star g$, and
   $$
   \mathscr{L}(f \star g)(s) = \mathscr{L}f(s)\,\mathscr{L}g(s)
   $$
   for $s \ge \sigma$. A function transformable at some $\sigma$ is absolutely integrable on $(0, 1)$, so the hypotheses of (4) hold automatically once $f$ is continuous.
:::

## 직관

부분적분을 한 번 하면 미분이 $e^{-st}$ 쪽으로 넘어가 $s$가 나오고, 끝점 $t = 0$에서 $f(0)$이 남습니다. 초깃값이 식 안에 저절로 들어온다는 것이 초깃값 문제에서 이 변환이 편한 까닭입니다. 미분방정식은 $s$의 대수방정식이 됩니다.

합성곱 $(f \star g)(t)$는 시각 $\tau$에 넣은 $g(\tau)$가 $t - \tau$만큼 묵어 $f(t - \tau)$의 세기로 남은 것을 모두 더한 것입니다. 뒤아멜의 원리에 나오는 적분이 이 꼴입니다. 지수함수는 $e^{-st} = e^{-s(t-\tau)}e^{-s\tau}$로 쪼개지므로, 넣은 시각과 묵은 시간에 대한 적분이 따로 떨어져 곱이 됩니다.

확산 문제의 $f$는 $t^{-1/2}$처럼 $0$에서 한없이 커지는 일이 잦습니다. 그래서 (4)와 (5)는 적분만 되면 되도록 적었습니다.

## 증명

:::idea
(1)은 $0$과 무한대를 떼어 놓은 구간에서 부분적분하고 끝을 보낸다. (5)에서는 $0 < \tau < t$라는 삼각형 대신 $(0, \infty) \times (0, \infty)$ 전체에서 적분하려고 $f$를 $0$ 이하에서 $0$으로 늘인다. 늘인 함수가 연속이 되도록 먼저 $0$ 가까이를 매끈하게 깎아 둔다.
:::

:::hint
자연수 $m$에 대하여 $\theta_m(t) = \min(1, \max(0, mt - 1))$이라 하자. $f\theta_m$을 $t \le 0$에서 $0$으로 늘이면 실수 전체에서 연속인가? $m$을 키우면 무엇으로 가는가?
:::

:::proof
**(1).** $A = \int_0^\infty |f'(\tau)|e^{-\sigma\tau}\,d\tau$라 하자. $0 < \varepsilon < t$이면 $f(t) - f(\varepsilon) = \int_\varepsilon^t f'$이고([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]), $\sigma \ge 0$이므로 그 절댓값은 $e^{\sigma t}A$ 이하이다. $\varepsilon \to 0$으로 보내면
$$
|f(t)| \le |f(0)| + e^{\sigma t}A
$$
이다. 따라서 $f$는 $s > \sigma$에서 변환되고 $t \to \infty$이면 $f(t)e^{-st} \to 0$이다. $0 < \varepsilon < R$에서 [[integration-by-parts|부분적분]]을 하면
$$
\begin{aligned}
&\int_\varepsilon^R f'(t)e^{-st}\,dt \\
&\quad = f(R)e^{-sR} - f(\varepsilon)e^{-s\varepsilon} \\
&\qquad + s\int_\varepsilon^R f(t)e^{-st}\,dt
\end{aligned}
$$
이고, $\varepsilon \to 0$, $R \to \infty$로 보내면 결론이다.

**(2).** $m$에 대한 귀납법이다. $m = 1$은 (1)이다. $m \ge 2$이고 $s > \sigma$이면 $\sigma < \sigma' < s$인 $\sigma'$을 고른다. (1)을 $f^{(m-1)}$에 쓰면 $f^{(m-1)}$은 $\sigma'$에서 변환되고 $\mathscr{L}(f^{(m)})(s) = s\,\mathscr{L}(f^{(m-1)})(s) - f^{(m-1)}(0)$이다. $f^{(m-1)}$은 $[0, \infty)$에서 연속이므로 $m - 1$번째 경우의 가정이 $\sigma'$으로 성립하고, 그 식을 넣으면 된다.

**(4).** $f$와 $g$는 $(0, \infty)$의 콤팩트 구간 위에서 유계이므로 모든 $T > 0$에서 $(0, T)$에서 절대적분가능하다. $t > 0$을 고정하자. $(0, t)$에서 $\tau$의 함수 $f(t - \tau)$는 연속이므로 $f(t - \tau)g(\tau)$는 상자마다 적분가능하다. $\tau \le t/2$에서는 $f(t - \tau)$가 유계이고 $\tau \ge t/2$에서는 $g(\tau)$가 유계이므로 이 함수는 절대적분가능하다.

힌트의 $\theta_m$을 쓰자. $\theta_m$은 연속이고 $0 \le \theta_m \le 1$이며, $t \le 1/m$이면 $0$, $t \ge 2/m$이면 $1$이고, $t > 0$에서 $m$에 대하여 단조증가한다. $t > 0$에서 $f^m(t) = f(t)\theta_m(t)$, $t \le 0$에서 $f^m(t) = 0$으로 두면 $f^m : \mathbb{R} \to \mathbb{R}$는 연속이다.

$t_0 > 0$이라 하고 $t$를 $X = (t_0/2, 2t_0)$에서 움직인다. $\tau \ge t$이면 $f^m(t - \tau) = 0$이므로
$$
(f^m \star g)(t) = \int_0^\infty f^m(t - \tau)\,g(\tau)\,d\tau
$$
이다. 피적분함수는 연속함수 $f^m(t - \tau)$와 $g(\tau)$의 곱이고, $\tau < 2t_0$에서 $|g(\tau)|$의 상수배로, 나머지에서 $0$으로 눌린다. 그러므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)에 의해 $f^m \star g$는 $X$에서 연속이다. $m \ge 8/t_0$이면 $2/m \le t_0/4$이므로 $t \in X$에서
$$
\begin{aligned}
&|(f \star g)(t) - (f^m \star g)(t)| \\
&\quad \le \int_{t-2/m}^{t} |f(t - \tau)|\,|g(\tau)|\,d\tau \\
&\quad \le B\int_0^{2/m} |f(r)|\,dr
\end{aligned}
$$
이다. $B$는 $[t_0/4, 2t_0]$에서 $|g|$의 상계이다. 오른쪽은 $t$와 무관하고 $0$으로 간다. 그래서 $f \star g$는 $X$에서 연속함수의 고른 극한이므로 연속이다([[uniform-limit-of-continuous-maps|연속 사상의 고른 극한은 연속이다]]). 모든 점에서 $f^m \star g \to f \star g$라는 것도 얻었다.

$g$도 연속이면 $\tau$를 $t - \tau$로 바꾸어 $f \star g = g \star f$를 얻는다.

(i) $(0, \delta)$에서 $|f| \le M$이면 $0 < t < \delta$에서 $|(f \star g)(t)| \le M\int_0^t |g|$이다. $|g| \le M$이면 $|(f \star g)(t)| \le M\int_0^t |f|$이다. 오른쪽은 $0$으로 간다.

**(5).** $(0, 1)$에서 $e^{-\sigma t}$는 양수인 하계를 가지므로 마지막 문장이 나온다. 먼저 $0 \le f$, $0 \le g$라 하고 $s \ge \sigma$를 고정한다. $t \frown \tau$에서의 값이
$$
q(t \frown \tau) = e^{-st}f^m(t - \tau)\,g(\tau)
$$
인 함수 $q$를 $(0, \infty) \frown (0, \infty)$에서 생각한다. $q$는 연속함수와 곱꼴의 함수 $1 \cdot g(\tau)$의 곱이므로 상자마다 적분가능하고([[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (4)), $0 \le q$이다.

- $t$를 고정하면 $\tau$에 대한 적분은 $e^{-st}(f^m \star g)(t)$이고 $t$에 대하여 연속이다.
- $\tau$를 고정하면 $t = r + \tau$로 바꾸어 $t$에 대한 적분이 $e^{-s\tau}g(\tau)\mathscr{L}(f^m)(s)$이고, $\tau$에 대하여 상자마다 적분가능하다.

따라서 두 차례 모두 단면 조건이 성립하고, [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (6)의 (ii)에 의해 $[0, \infty]$에서
$$
\begin{aligned}
&\int_0^\infty e^{-st}(f^m \star g)(t)\,dt \\
&\quad = \mathscr{L}(f^m)(s)\,\mathscr{L}g(s)
\end{aligned}
$$
이다. $m$을 키우면 $f^m$은 $f$로, $f^m \star g$는 $f \star g$로 단조증가하며 모든 점에서 수렴한다. [[decreasing-limits-of-integrals|0 으로 줄어드는 함수열의 적분]]의 (3)의 (i)을 양쪽에 쓰면 결론이고, 오른쪽이 유한하므로 $f \star g$는 $s$에서 변환된다.

일반의 경우. $f^+$, $f^-$는 연속이고 $g^+$, $g^-$는 상자마다 적분가능하며 모두 $\sigma$에서 변환된다. $f \star g$는 $f^{\pm} \star g^{\pm}$ 네 개의 부호 붙은 합이므로 앞의 경우를 네 번 써서 더한다.

**(3).** 값이 $1$인 상수함수를 $\mathbf{1}$로 쓰면 $F = \mathbf{1} \star f$이다. $\mathbf{1}$은 연속이고 유계이며 $f$는 $(0, 1)$에서 절대적분가능하므로 (4)에 의해 $F$는 연속이고 $0$에서 $0$으로 간다. $s > \max(\sigma, 0)$이면 둘 다 $s$에서 변환되고 $\mathscr{L}\mathbf{1}(s) = 1/s$이므로 (5)가 결론을 준다.
:::

## 예시와 반례

:::example[상미분방정식의 초깃값 문제]
$y'' + y = 1$, $y(0) = 0$, $y'(0) = 2$를 풉니다. $Y = \mathscr{L}y$라 하면 (2)에 의해 $s^2Y(s) - 2 + Y(s) = \frac{1}{s}$이므로
$$
\begin{aligned}
Y(s) &= \frac{2}{s^2 + 1} + \frac{1}{s(s^2 + 1)} \\
&= \frac{2}{s^2 + 1} + \frac{1}{s} - \frac{s}{s^2 + 1}
\end{aligned}
$$
입니다. 이것은 $y(t) = 2\sin t + 1 - \cos t$의 변환입니다. 넣어 보면 $y'' + y = 1$이고 $y(0) = 0$, $y'(0) = 2$입니다.
:::

:::example[도함수가 0 에서 한없이 커지는 경우]
$f(t) = \sqrt{t}$는 $[0, \infty)$에서 연속이지만 $f'(t) = \frac{1}{2}t^{-1/2}$은 $0$ 가까이에서 유계가 아닙니다. 그래도 $\int_0^1 |f'| = 1$이므로 (1)을 쓸 수 있고, $\mathscr{L}(\sqrt{t})(s) = \frac{1}{s} \cdot \frac{1}{2}\mathscr{L}(t^{-1/2})(s)$입니다. [[gamma-of-one-half|감마함수의 1/2 에서의 값]]에서 $\mathscr{L}(t^{-1/2})(s) = \sqrt{\pi/s}$이므로 답은 $\frac{\sqrt{\pi}}{2}s^{-3/2}$입니다.
:::

:::counterexample[둘 다 유계가 아니면 합성곱이 0 에서 0 으로 가지 않을 수 있다]
$f(t) = g(t) = t^{-1/2}$이면 변환의 곱은 $\frac{\pi}{s}$이고 이것은 상수 $\pi$의 변환입니다. $f \star g$는 연속이므로 변환의 유일성에 의해 모든 $t > 0$에서
$$
\int_0^t \frac{d\tau}{\sqrt{(t - \tau)\tau}} = \pi
$$
입니다. $t \to 0$이어도 값은 $\pi$입니다.
:::

:::counterexample[f 가 0 에서 끊기면 (1)이 틀린다]
$f(0) = 0$이고 $t > 0$에서 $f(t) = 1$이라 합시다. $(0, \infty)$에서 $f' = 0$이므로 $\mathscr{L}(f')(s) = 0$이지만 $s\,\mathscr{L}f(s) - f(0) = 1$입니다. 공식에 들어가는 $f(0)$은 오른쪽 극한이어야 합니다.
:::

## 확인 질문

:::check[1 ⋆ 1 ⋆ 1 은 무엇인가?]
변환이 $\frac{1}{s^3}$이므로 $\frac{t^2}{2}$입니다. 직접 계산해도 $\mathbf{1} \star \mathbf{1} = t$이고 $\mathbf{1} \star t = \frac{t^2}{2}$입니다.
:::

:::check[(1)에서 f′ 이 변환된다는 가정을 f 가 변환된다는 가정으로 바꾸어도 되는가?]
안 됩니다. $f(t) = \sin(e^{t^2})$은 유계여서 모든 $s > 0$에서 변환되지만 $f'(t) = 2te^{t^2}\cos(e^{t^2})$은 절댓값에 어떤 $e^{-st}$를 곱해도 적분이 $\infty$입니다. 이 사이트의 변환은 절대수렴을 요구하므로 $\mathscr{L}(f')$이 정해지지 않습니다.
:::
