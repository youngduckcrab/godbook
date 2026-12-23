---
title: 줄의 진동의 예
title_en: Examples of Vibrating Strings
aliases: [파동방정식의 예, 줄의 해의 예, 포물선 모양의 줄, 뜯은 줄과 친 줄의 예, examples for the wave equation, examples of vibrating strings]
kind: proposition
field: partial-differential-equations
msc: ["35L05", "35L20", "42A16"]
level: undergrad
summary: "길이가 π 이고 양 끝을 붙잡은 줄의 네 가지 처음 상태를 계산한다. 처음 모양이 사인의 세제곱인 경우와 사차다항식인 경우의 급수해, 처음 모양이 포물선이면 줄의 해가 없다는 것과 그때 급수가 정하는 함수가 어디에서 두 번 미분가능하지 않은지, 처음 속도가 사인의 제곱인 경우의 급수해이다. 에너지에서 홀수의 여덟제곱의 역수의 합도 얻는다."
requires: [derivative, derivative-rules, higher-derivative, continuously-differentiable, riemann-integral, change-of-variables, integration-by-parts, linearity-of-the-integral, sum-of-a-series, comparison-test, absolute-value, cosine-and-sine, trigonometric-addition-formulas, partial-differential-equation, general-solution-of-the-wave-equation, dalembert-formula, energy-of-the-wave-equation, sine-series-solution-of-the-heat-equation, uniform-convergence-for-c1-periodic-functions, vibrating-string, sine-series-for-the-vibrating-string]
proof: full
sources:
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Example 12.2.1 과 그 풀이, The Plucked String 소절, Exercise 12.2.2, 12.2.4, 12.2.7, 12.2.10, 이 판의 book/chapters/12/12.2.tex:434–562, 663, 667, 673, 679"
    checked: original
    note: "Example 12.2.1 은 처음 모양이 x(x³ − 2Lx² + L³), 처음 속도가 x(L − x) 인 문제이다. L = π 로 두면 처음 모양이 (2)의 것이고, 출처의 급수도 (2)와 같은 계수를 갖는다. 출처는 이계까지 항별로 편미분할 수 있다고 적는다. 처음 속도 x(L − x) 는 이계도함수가 끝에서 0 이 아니라는 점이 (4)의 g 와 같다. Exercise 12.2.7 은 L = 1 인 같은 다항식을 처음 모양으로 준다. Exercise 12.2.2 는 L = 1 일 때 처음 모양이 x(1 − x), 처음 속도가 0 인 문제이고, (3)의 포물선과 같은 종류이다. Exercise 12.2.4 는 처음 모양이 0, 처음 속도가 x(1 − x) 인 문제이다. Exercise 12.2.10 의 처음 모양 x sin x 도 이계도함수가 x = 0 에서 0 이 아니다. The Plucked String 소절은 이런 조건이 깨지면 실제 해가 없다는 것을 'it can be shown that' 으로 적고, 그래도 급수가 정하는 함수를 살펴볼 만하다고 한다. (3)은 포물선에서 그 두 가지를 증명한다. 같은 소절의 끝은 가운데를 당겼다 놓은 줄에서 x + at 와 x − at 가 둘 다 L/2 의 홀수배가 아닌 점이면 방정식이 성립한다고 적으며, (3)의 (ii)와 같은 꼴이다."
  - ref: lebl-diffyqs
    loc: "4.7절 One-dimensional wave equation, Example 4.7.1 (p.246–247), Exercise 4.7.3, 4.7.4 (p.250), 4.7.101 (p.251); 4.8절 D'Alembert solution of the wave equation, Exercise 4.8.3, 4.8.4, 4.8.102 (p.257)"
    checked: original
    note: "출처의 예는 가운데를 당겼다 놓은 줄, 곧 처음 모양이 꺾인선인 경우의 급수를 구한다. 처음 모양이 두 번 미분가능하지 않다는 점이 (3)과 닮았다. Exercise 4.7.3, 4.7.4, 4.7.101 은 처음 값이 사인 몇 개의 합인 줄을 풀게 한다. (1)과 같은 종류이다. Exercise 4.8.3 은 처음 값이 사인의 다섯제곱과 세제곱인 줄이다. Exercise 4.8.4 는 a = 2 이고 길이가 π, 처음 모양이 x(π − x), 처음 속도가 0 인 줄이어서 (3)과 처음 값이 같고, 달랑베르 식으로 풀게 한다. Exercise 4.8.102 는 길이가 1 인 줄의 같은 포물선이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이고 줄의 길이는 $\pi$이다. 줄의 해, 처음 모양 $f$, 처음 속도 $g$, 평면으로 넓힌 해 $\widehat{u}$, 홀인 $2\pi$-주기 연장 $\widetilde{\varphi}$는 [[vibrating-string|양 끝을 붙잡은 줄]]의 것이고, 사인 계수 $b_n$은 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 것이며, 에너지 $\mathfrak{E}$는 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 것이다. 아래의 급수에서 $k$번째 항은 홀수 $m = 2k - 1$로 쓴다.

1. (사인의 세제곱) $f(x) = (\sin x)^3$, $g = 0$인 줄의 해는
   $$
   \begin{aligned}
   u(x, t) &= \tfrac{3}{4}\cos(ct)\sin x \\
   &\quad - \tfrac{1}{4}\cos(3ct)\sin(3x)
   \end{aligned}
   $$
   이고 에너지는 $\frac{9\pi c^2}{32}$이다.
2. (사차다항식) $f(x) = x^4 - 2\pi x^3 + \pi^3x$, $g = 0$인 줄의 해가 있고
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{96}{\pi}\sum_{k=1}^{\infty}\frac{\cos(mct)\sin(mx)}{m^5} \\
   &\qquad (m = 2k - 1)
   \end{aligned}
   $$
   이다. 이 급수는 이계 편도함수까지 항별로 편미분된다. 에너지는 $\frac{17\pi^7c^2}{70}$이고, 이로부터
   $$
   \sum_{k=1}^{\infty}\frac{1}{(2k - 1)^8} = \frac{17\pi^8}{161280}
   $$
   이다.
3. (**포물선**) $f(x) = x(\pi - x)$, $g = 0$이면 처음 모양이 $f$이고 처음 속도가 $g$인 줄의 해는 없다. 급수
   $$
   \begin{aligned}
   &W(x, t) \\
   &= \frac{8}{\pi}\sum_{k=1}^{\infty}\frac{\cos(mct)\sin(mx)}{m^3} \\
   &\qquad (m = 2k - 1)
   \end{aligned}
   $$
   는 $\mathbb{R}^2$의 모든 점에서 절대수렴하고 다음을 만족한다.
   - (i) $\mathbb{R}^2$에서 $W(x, t) = \frac{1}{2}\bigl(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)\bigr)$이고 $W$는 연속미분가능하다. 모든 $t$에서 $W(0, t) = W(\pi, t) = 0$이고, $0 \le x \le \pi$에서 $W(x, 0) = f(x)$, $\partial_2 W(x, 0) = 0$이다.
   - (ii) $x + ct$와 $x - ct$가 둘 다 $\pi$의 정수배가 아닌 점 $(x, t)$ 전체의 집합은 열린집합이고, $W$는 거기에서 파동방정식의 해이다.
   - (iii) $x + ct$와 $x - ct$ 가운데 정확히 하나가 $\pi$의 정수배인 점에서는 $\partial_1\partial_1 W$가 없다. 예를 들어 $0 < x < \pi$이고 $x \ne \frac{\pi}{2}$일 때 점 $\bigl(x, \frac{x}{c}\bigr)$가 그렇다.
4. (사인의 제곱인 처음 속도) $f = 0$, $g(x) = (\sin x)^2$인 줄의 해가 있고
   $$
   \begin{aligned}
   &u(x, t) \\
   &= -\frac{8}{\pi c}\sum_{k=1}^{\infty}\frac{\sin(mct)\sin(mx)}{m^2(m^2 - 4)} \\
   &\qquad (m = 2k - 1)
   \end{aligned}
   $$
   이다. 이 급수도 이계 편도함수까지 항별로 편미분된다. 에너지는 $\frac{3\pi}{16}$이다.
:::

:::english
$c$ is a positive real number and the string has length $\pi$. Solutions for the string, initial shape $f$, initial velocity $g$, the extension $\widehat{u}$ to the plane and the odd $2\pi$-periodic extension $\widetilde{\varphi}$ are those of the item on the string with fixed ends; $b_n$ are the sine coefficients and $\mathfrak{E}$ is the energy. In the series below the $k$th term is written with the odd number $m = 2k - 1$.

1. (Cube of the sine) For $f(x) = (\sin x)^3$, $g = 0$ the solution is $u(x, t) = \frac{3}{4}\cos(ct)\sin x - \frac{1}{4}\cos(3ct)\sin(3x)$, and the energy is $\frac{9\pi c^2}{32}$.
2. (A quartic polynomial) For $f(x) = x^4 - 2\pi x^3 + \pi^3x$, $g = 0$ the solution exists and is $u(x, t) = \frac{96}{\pi}\sum_{k=1}^{\infty}\frac{\cos(mct)\sin(mx)}{m^5}$ ($m = 2k - 1$). This series can be differentiated term by term up to the second partial derivatives. The energy is $\frac{17\pi^7c^2}{70}$, and hence $\sum_{k=1}^{\infty}\frac{1}{(2k - 1)^8} = \frac{17\pi^8}{161280}$.
3. (**A parabola**) For $f(x) = x(\pi - x)$, $g = 0$ there is no solution for the string with initial shape $f$ and initial velocity $g$. The series $W(x, t) = \frac{8}{\pi}\sum_{k=1}^{\infty}\frac{\cos(mct)\sin(mx)}{m^3}$ ($m = 2k - 1$) converges absolutely at every point of $\mathbb{R}^2$ and satisfies the following. (i) $W(x, t) = \frac{1}{2}\bigl(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)\bigr)$ on $\mathbb{R}^2$, and $W$ is continuously differentiable. For all $t$, $W(0, t) = W(\pi, t) = 0$, and for $0 \le x \le \pi$, $W(x, 0) = f(x)$ and $\partial_2 W(x, 0) = 0$. (ii) The set of points $(x, t)$ for which neither $x + ct$ nor $x - ct$ is an integer multiple of $\pi$ is open, and $W$ is a solution of the wave equation there. (iii) At a point where exactly one of $x + ct$ and $x - ct$ is an integer multiple of $\pi$, $\partial_1\partial_1 W$ does not exist. Such are, for example, the points $\bigl(x, \frac{x}{c}\bigr)$ with $0 < x < \pi$ and $x \ne \frac{\pi}{2}$.
4. (Square of the sine as initial velocity) For $f = 0$, $g(x) = (\sin x)^2$ the solution exists and is $u(x, t) = -\frac{8}{\pi c}\sum_{k=1}^{\infty}\frac{\sin(mct)\sin(mx)}{m^2(m^2 - 4)}$ ($m = 2k - 1$). This series too can be differentiated term by term up to the second partial derivatives. The energy is $\frac{3\pi}{16}$.
:::

## 직관

네 예는 처음 값이 양 끝에서 만족해야 하는 조건을 하나씩 시험합니다. (1)은 사인 둘의 합이라 적분 없이 풀립니다. (2)의 다항식은 $f''(x) = 12x(x - \pi)$가 양 끝에서 $0$이 되도록 고른 것입니다. (3)의 포물선은 겉보기에 더 단순하지만 $f'' = -2$가 끝에서 $0$이 아니어서 탈락합니다. (4)에서는 $g(0) = g(\pi) = 0$이면 충분하고 $g''(0) = 2$는 문제가 되지 않습니다.

계수의 크기에 이 차이가 그대로 나타납니다. (2)의 계수는 $m^{-5}$이라 $m^2$을 곱해도 급수가 수렴합니다. (3)의 계수는 $m^{-3}$이고, $m^2$을 곱하면 $m^{-1}$이 되어 절대수렴하지 않습니다.

(3)의 $W$를 버릴 필요는 없습니다. 줄의 해가 만족해야 할 것 가운데 특성선 위에서 두 번 미분하는 일만 하지 못합니다. 다만 이 강의에서 해라고 부르는 것은 두 번 연속미분가능한 함수이므로 줄의 해라고 부르지는 않습니다.

## 증명

:::idea
처음 값의 조건을 확인하고 사인 계수를 계산해 급수에 넣습니다. (3)의 (iii)은 $\widetilde{f}'$의 왼쪽과 오른쪽 미분계수가 $\pi$의 정수배에서 다르다는 것에서 나옵니다.
:::

:::hint
$\varphi(0) = \varphi(\pi) = 0$이면 부분적분을 두 번 하여 $b_n(\varphi) = -b_n(\varphi'')/n^2$입니다.
:::

:::proof
**계수의 계산.** 두 번 연속미분가능한 $\varphi : [0, \pi] \to \mathbb{R}$가 $\varphi(0) = \varphi(\pi) = 0$이면 [[integration-by-parts|부분적분]]을 두 번 하여
$$
b_n(\varphi) = -\frac{1}{n^2}\,b_n(\varphi'') \qquad (\ast)
$$
이다. 상수함수 $1$에서는 $b_n(1) = \frac{2}{\pi}\cdot\frac{1 - \cos(n\pi)}{n}$이므로 $n$이 홀수이면 $\frac{4}{\pi n}$, 짝수이면 $0$이다. $p(x) = x(\pi - x)$이면 $p'' = -2$이므로
$$
b_n(p) = \frac{2}{n^2}\,b_n(1)
$$
이고, $n$이 홀수이면 $\frac{8}{\pi n^3}$, 짝수이면 $0$이다.

**1의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (4)에 의해 $f(x) = \frac{3}{4}\sin x - \frac{1}{4}\sin(3x)$이다. $f$와 $f''$은 $\sin x$와 $\sin(3x)$의 상수배의 합이므로 양 끝에서 $0$이고, [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 줄의 해가 하나 있다. $b_1(f) = \frac{3}{4}$, $b_3(f) = -\frac{1}{4}$이고 다른 $b_n(f)$는 $0$이므로 [[sine-series-for-the-vibrating-string|줄의 진동의 사인 급수]]의 (1)에서 식을 얻고, (5)에서
$$
\begin{aligned}
\mathfrak{E} &= \frac{\pi c^2}{4}\Bigl(\frac{9}{16} + 9\cdot\frac{1}{16}\Bigr) \\
&= \frac{9\pi c^2}{32}
\end{aligned}
$$
이다.

**2의 증명.** $f(0) = 0$, $f(\pi) = \pi^4 - 2\pi^4 + \pi^4 = 0$이고 $f''(x) = 12x^2 - 12\pi x = -12p(x)$이므로 양 끝에서 $f'' = 0$이다. 따라서 줄의 해가 있다. $(\ast)$에 의해 $b_n(f) = \frac{12}{n^2}\,b_n(p)$이고, $n$이 홀수이면 $\frac{96}{\pi n^5}$, 짝수이면 $0$이다. $f$는 세 번 연속미분가능하므로 [[sine-series-for-the-vibrating-string|줄의 진동의 사인 급수]]의 (1)과 (3)에서 식과 항별 편미분을 얻는다. $f'(x) = 4x^3 - 6\pi x^2 + \pi^3$이므로
$$
\begin{aligned}
&f'(x)^2 \\
&= 16x^6 - 48\pi x^5 + 36\pi^2x^4 \\
&\quad + 8\pi^3x^3 - 12\pi^4x^2 + \pi^6
\end{aligned}
$$
이고, $\int_0^\pi f'^2 = \pi^7\bigl(\frac{16}{7} - 8 + \frac{36}{5} + 2 - 4 + 1\bigr) = \frac{17\pi^7}{35}$이다. [[vibrating-string|양 끝을 붙잡은 줄]]의 (5)에 의해 에너지는 $\frac{c^2}{2}\cdot\frac{17\pi^7}{35}$이다. [[sine-series-for-the-vibrating-string|줄의 진동의 사인 급수]]의 (5)에 의하면 같은 수가
$$
\begin{aligned}
&\frac{\pi c^2}{4}\sum_{k=1}^{\infty} m^2\Bigl(\frac{96}{\pi m^5}\Bigr)^2 \\
&= \frac{2304\,c^2}{\pi}\sum_{k=1}^{\infty}\frac{1}{m^8}
\end{aligned}
$$
이므로 $\sum_{k=1}^{\infty} m^{-8} = \frac{17\pi^8}{70\cdot 2304} = \frac{17\pi^8}{161280}$이다.

**3의 증명.** $f = p$이고 $f''(0) = -2 \ne 0$이므로 [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 그런 줄의 해는 없다.

(i) 같은 항목의 (2)의 (i)에 의해 $\widetilde{f}$는 연속미분가능하고, $b_n(f)$를 위에서 구했으므로 [[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]의 (1)에 의해 모든 실수 $s$에서 $\widetilde{f}(s) = \frac{8}{\pi}\sum_{k=1}^{\infty} m^{-3}\sin(ms)$이다. 홀함수의 푸리에 급수가 $b_n(f)$를 계수로 하는 사인 급수라는 것([[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 (5)의 (ii))을 썼다. $s = x + ct$와 $s = x - ct$에서 더하고 $\sin(m(x + ct)) + \sin(m(x - ct)) = 2\sin(mx)\cos(mct)$를 쓰면 첫 식을 얻는다. $m^{-3} \le k^{-2}$이므로 급수는 절대수렴한다. $\widetilde{f}$가 연속미분가능하므로 $W$도 그렇다. 급수의 항이 $x = 0$과 $x = \pi$에서 $0$이고, $W(x, 0) = \widetilde{f}(x)$, $\partial_2 W(x, 0) = \frac{c}{2}\bigl(\widetilde{f}'(x) - \widetilde{f}'(x)\bigr) = 0$이다.

(ii) $\pi$의 정수배가 아닌 실수 전체의 집합은 열린집합이고, $x + ct$와 $x - ct$는 연속함수이므로 이 집합은 열린집합이다. 이웃한 두 정수배 사이의 열린구간에서 $\widetilde{f}$는 이차다항식이므로 두 번 연속미분가능하다. 이 집합의 점마다 가까이에서 $W$는 두 번 연속미분가능한 두 함수의 합이므로 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 해이다.

(iii) $0 < s < \pi$에서 $\widetilde{f}''(s) = -2$이고 $-\pi < s < 0$에서 $\widetilde{f}''(s) = 2$이다. $\widetilde{f}'$은 $[-\pi, 0]$과 $[0, \pi]$에서 각각 일차함수이므로, $0$에서 $\widetilde{f}'$의 차분몫의 왼쪽 극한은 $2$, 오른쪽 극한은 $-2$이다. $\pi$에서는 왼쪽이 $-2$, 오른쪽이 $2$이다. 주기에 의해 $\widetilde{f}'$은 $\pi$의 어느 정수배에서도 미분가능하지 않고, 정수배가 아닌 점에서는 미분가능하다. $\partial_1 W(x, t) = \frac{1}{2}\bigl(\widetilde{f}'(x + ct) + \widetilde{f}'(x - ct)\bigr)$이므로, 정확히 하나가 정수배이면 한 항은 $x$로 미분가능하고 다른 항은 그렇지 않아 합은 미분가능하지 않다. $t = \frac{x}{c}$이면 $x - ct = 0$이고 $x + ct = 2x$이다. $0 < x < \pi$이고 $x \ne \frac{\pi}{2}$이면 $2x$는 $0$과 $2\pi$ 사이에 있고 $\pi$가 아니므로 정수배가 아니다.

**4의 증명.** $g(0) = g(\pi) = 0$이고 $f = 0$이므로 [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에 의해 줄의 해가 있다. $g(x) = \frac{1}{2}(1 - \cos(2x))$이므로 $g''(x) = 2\cos(2x) = 2 - 4g(x)$이다. $(\ast)$에 의해 $b_n(g) = -\frac{1}{n^2}\bigl(2b_n(1) - 4b_n(g)\bigr)$, 곧 $(n^2 - 4)\,b_n(g) = -2b_n(1)$이다. $n$이 홀수이면 $n^2 \ne 4$이고
$$
b_n(g) = -\frac{8}{\pi n(n^2 - 4)}
$$
이다. $n$이 짝수이면 $n \ne 2$에서 $b_n(g) = 0$이다. $n = 2$에서도, $x$를 $\pi - x$로 치환하면 $g(\pi - x) = g(x)$이고 $\sin(2(\pi - x)) = -\sin(2x)$이므로 $b_2(g) = -b_2(g)$, 곧 $b_2(g) = 0$이다. $g$는 두 번 연속미분가능하고 $f = 0$이므로 [[sine-series-for-the-vibrating-string|줄의 진동의 사인 급수]]의 (1)과 (3)에서 식과 항별 편미분을 얻는다. $(\sin x)^4 = \frac{3}{8} - \frac{1}{2}\cos(2x) + \frac{1}{8}\cos(4x)$이므로 에너지는 $\frac{1}{2}\int_0^\pi (\sin x)^4\,dx = \frac{3\pi}{16}$이다.
:::

## 예시와 반례

:::example[사차다항식 모양의 줄에서 첫 항만 남기기]
(2)에서 $k = 1$인 항만 남기면 $\frac{96}{\pi}\cos(ct)\sin x$입니다. 버린 항은 모두 더해도 크기가 $\frac{96}{\pi}\sum_{k=2}^{\infty} m^{-5}$ 이하입니다. $m \ge 3$에서 $m^{-5} \le \frac{1}{27}m^{-2}$이고
$$
\begin{aligned}
\sum_{k=2}^{\infty}\frac{1}{m^2} &\le \sum_{k=2}^{\infty}\frac{1}{(2k - 2)(2k)} \\
&= \frac{1}{4}
\end{aligned}
$$
이므로 오차는 $\frac{96}{\pi}\cdot\frac{1}{108} = \frac{8}{9\pi} < 0.3$입니다. 첫 항의 크기 $\frac{96}{\pi}$은 $30$보다 큽니다. 그래서 이 줄은 모든 시각에 사인 하나의 진동과 아주 비슷하게 움직입니다.
:::

:::counterexample[이계 편도함수가 없는 점이 사라지는 순간]
(3)에서 $x = \frac{\pi}{2}$, $t = \frac{\pi}{2c}$인 점은 $x + ct = \pi$, $x - ct = 0$이 둘 다 $\pi$의 정수배입니다. 이 점에서 $x$로 두 번 편미분한 것은 있습니다. $\widetilde{f}'$의 차분몫의 극한이 $0$에서는 왼쪽 $2$, 오른쪽 $-2$이고 $\pi$에서는 왼쪽 $-2$, 오른쪽 $2$라서, 반씩 더하면 양쪽 모두 $0$이 되기 때문입니다. "둘 가운데 적어도 하나가 정수배이면 이계 편도함수가 없다"는 말은 거짓이고, (iii)에서 "정확히 하나"를 빼면 안 됩니다.
:::

## 확인 질문

:::check[(2) 의 식에 x = π/2, t = 0 을 넣으면 어떤 등식을 얻는가?]
$f\bigl(\frac{\pi}{2}\bigr) = \pi^4\bigl(\frac{1}{16} - \frac{1}{4} + \frac{1}{2}\bigr) = \frac{5\pi^4}{16}$이고 $\sin\frac{(2k - 1)\pi}{2} = (-1)^{k+1}$이므로
$$
\begin{aligned}
&1 - \frac{1}{3^5} + \frac{1}{5^5} - \cdots \\
&= \sum_{k=1}^{\infty}\frac{(-1)^{k+1}}{(2k - 1)^5} \\
&= \frac{\pi}{96}\cdot\frac{5\pi^4}{16} = \frac{5\pi^5}{1536}
\end{aligned}
$$
입니다.
:::

:::check[(3) 의 포물선에 처음 속도를 알맞게 주면 줄의 해가 생기는가?]
생기지 않습니다. [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)에서 $f''(0) = 0$은 $g$와 상관없는 조건입니다. 끝점의 가속도는 언제나 $0$이고, 방정식에 따르면 처음 가속도는 $c^2f''(0) = -2c^2$이어야 하는데, 처음 속도는 이 어긋남에 나타나지 않습니다.
:::
