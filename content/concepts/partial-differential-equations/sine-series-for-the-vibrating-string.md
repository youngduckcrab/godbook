---
title: 줄의 진동의 사인 급수
title_en: Sine Series for the Vibrating String
aliases: [줄의 진동의 급수해, 파동방정식의 급수해, 줄의 고유진동, 파동방정식의 푸리에 급수, series solution of the wave equation, normal modes of a string, standing waves]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "42A16"]
level: undergrad
summary: "양 끝을 붙잡은 길이 π 인 줄의 해를 처음 모양과 처음 속도의 사인 계수로 만든 급수로 나타내고, 그 급수가 평면 전체에서 고르게 절대수렴한다는 것을 달랑베르 공식으로 증명한다. 일계 편도함수는 늘 항별로 구할 수 있고, 처음 값의 매끄러움이 한 단계 높으면 이계 편도함수도 그렇다. 계수에서 출발해 해를 만드는 조건, 에너지가 진동마다의 에너지의 합이라는 것, 길이가 다른 줄의 식도 증명한다."
requires: [interval, derivative, higher-derivative, continuously-differentiable, continuous-function, complex-field, absolute-value, cosine-and-sine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, riemann-integral, oriented-integral, change-of-variables, integration-by-parts, fundamental-theorem-of-calculus-second-form, sum-of-a-series, linearity-of-series, absolute-convergence, absolutely-convergent-trigonometric-series, comparison-test, periodic-function, integral-of-periodic-function, even-and-odd-functions, fourier-coefficients, fourier-coefficients-of-derivative, absolutely-summable-coefficients-of-c1-function, uniform-convergence-for-c1-periodic-functions, decay-of-fourier-coefficients, parseval-theorem, fourier-cosine-and-sine-series, k-times-continuously-differentiable, partial-differential-equation, termwise-partial-differentiation-of-series, linear-change-of-variables-in-pde, general-solution-of-the-wave-equation, dalembert-formula, sine-series-solution-of-the-heat-equation, energy-of-the-wave-equation, vibrating-string]
proof: full
sources:
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Definition 12.2.1, Theorem 12.2.2, Theorem 12.2.4, 이 판의 book/chapters/12/12.2.tex:208–276, 368–426; The Plucked String 소절, 12.2.tex:511–532; Exercise 12.2.62, 12.2.tex:929–971"
    checked: original
    note: "Definition 12.2.1 은 처음 모양과 처음 속도의 사인 계수로 만든 급수를 'formal solution' 이라 부르고, Theorem 12.2.2 는 f 와 g 가 'piecewise smooth' 이면 급수가 모든 (x, t) 에서 수렴하고 달랑베르 식과 같다는 것을 곱을 합으로 바꾸는 항등식으로 보인다. (1)의 증명의 뼈대가 이것이다. 출처는 사인 급수를 항별로 적분할 수 있다는 것을 증명 없이 쓰고, 여기서는 g 의 원시함수의 코사인 급수로 그 단계를 증명한다. Theorem 12.2.4 는 항별 편미분을 하지 않고 달랑베르 식으로 해임을 보인다. Exercise 12.2.62 는 n²|α_n| 의 급수와 n|β_n| 의 급수가 수렴하면 형식해를 두 번 항별로 편미분할 수 있음을 보이게 하며, (3)과 (4)가 쓰는 조건이다. The Plucked String 소절의 급수는 계수의 크기가 1/(2n − 1)² 의 상수배이고, 두 번 항별로 미분하면 모든 점에서 발산한다고 적는다. 반례 '계수가 1/n² 인 급수'와 같은 종류이다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Separation of variables 절, Theorem(wave_spv_conditions)과 그 증명, wave_equ.tex:773–990"
    checked: original
    note: "출처는 c = 1 일 때 f 가 C³, g 가 C² 이고 양 끝에서 f, f'', g 가 0 이면 급수가 고전적 해라는 것을, 이계까지의 항별 편미분으로 보인다. 부분적분으로 n⁶ 과 계수의 제곱의 곱의 급수가 수렴한다는 것을 얻고, 1/n² 과의 산술 평균으로 n² 과 계수의 절댓값의 곱의 급수가 수렴한다는 것을 얻는다. (3)이 같은 가정과 같은 어림이다. 936–949행은 가장 느린 진동을 'fundamental harmonic' 이라 부르고 다른 진동수가 그 정수배라는 것을 적는다. 951–990행의 예는 길이가 π 이고 c = 1 인 줄에서 처음 값이 sin x 의 상수배인 문제이고, 예시 '두 진동을 더한 해'도 계수를 눈으로 읽는 같은 방법이다."
  - ref: lebl-diffyqs
    loc: "4.7절 One-dimensional wave equation, 급수를 얻는 과정과 Theorem 4.7.1 (pp.244–246), 악기의 진동수에 관한 글 (p.248), Exercise 4.7.4 (p.250), Exercise 4.7.101 (p.251)"
    checked: original
    note: "출처는 길이가 L 인 줄에서 f 와 g 의 사인 계수로 만든 급수를 변수분리와 겹침으로 얻고, 그 결과를 Theorem 4.7.1 로 적는다. (6)의 식이 그것이다. p.248 은 가장 낮은 진동수 πa/L 이 줄의 길이를 줄이면 높아진다고 설명하며, 예시 '길이가 다른 줄의 가장 느린 진동'이 다루는 사실이다. Exercise 4.7.4 와 Exercise 4.7.101 은 처음 값이 사인 몇 개의 합인 줄이고 예시 '두 진동을 더한 해'와 같은 종류이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이다. 줄의 해, 처음 모양, 처음 속도, 평면 전체로 넓힌 해 $\widehat{u}$는 [[vibrating-string|양 끝을 붙잡은 줄]]의 것이고, (1)–(5)에서는 줄의 길이가 $\ell = \pi$이다. 연속함수 $\varphi : [0, \pi] \to \mathbb{R}$의 사인 계수
$$
b_n(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(nx)\,dx
$$
는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 것이다. 구간 위의 실함수가 두 번 연속미분가능하다는 말은 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 것이고, 세 번 미분가능하고 삼계도함수가 연속이면 **세 번 연속미분가능하다**고 한다.

(1)–(3)과 (5)에서 $u$는 처음 모양이 $f$이고 처음 속도가 $g$인 줄의 해이다. 따라서 $f$는 두 번, $g$는 한 번 연속미분가능하고 양 끝에서 $f$, $g$, $f''$은 $0$이다. 자연수 $n$에 대하여 $\mathbb{R}^2$에서
$$
\begin{aligned}
&u_n(x, t) \\
&= \Bigl(b_n(f)\cos(nct) \\
&\qquad + \frac{b_n(g)}{nc}\sin(nct)\Bigr)\sin(nx)
\end{aligned}
$$
로 둔다. 다음이 성립한다.

1. (**급수**) $n$번째 항이 $|b_n(f)| + \frac{|b_n(g)|}{nc}$인 급수는 수렴한다. $\mathbb{R}^2$의 모든 점에서 $(u_n(x, t))$의 급수는 절대수렴하고
   $$
   \widehat{u}(x, t) = \sum_{n=1}^{\infty} u_n(x, t)
   $$
   이며, $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\Bigl|\widehat{u}(x, t) - \sum_{n=1}^{N} u_n(x, t)\Bigr| \\
   &\quad \le \sum_{n=N+1}^{\infty} \Bigl(|b_n(f)| + \frac{|b_n(g)|}{nc}\Bigr)
   \end{aligned}
   $$
   이다. 오른쪽은 점 $(x, t)$에 따르지 않는다. $N = 0$이면 왼쪽의 합은 $0$이다.
2. (일계 편도함수) $n$번째 항이 $n|b_n(f)| + |b_n(g)|$인 급수는 수렴하고, $\mathbb{R}^2$의 모든 점에서
   $$
   \begin{aligned}
   \partial_1\widehat{u} &= \sum_{n=1}^{\infty} \partial_1 u_n, \\
   \partial_2\widehat{u} &= \sum_{n=1}^{\infty} \partial_2 u_n
   \end{aligned}
   $$
   이며 두 급수는 절대수렴한다.
3. (이계 편도함수) $f$가 세 번, $g$가 두 번 연속미분가능하면, $n$번째 항이 $n^2|b_n(f)| + n|b_n(g)|$인 급수는 수렴하고, 길이가 $2$ 이하이고 항이 $1$이나 $2$인 모든 번호 열 $\gamma$에서 $\partial_\gamma\widehat{u} = \sum_{n=1}^{\infty}\partial_\gamma u_n$이다. 여기서 $g''(0)$과 $g''(\pi)$는 $0$이 아니어도 된다.
4. (**계수에서 출발하기**) $(A_n)$, $(B_n)$이 실수열이고 $n$번째 항이 $n^2|A_n| + n^2|B_n|$인 급수가 수렴하면,
   $$
   \begin{aligned}
   U(x, t) &= \sum_{n=1}^{\infty}\bigl(A_n\cos(nct) \\
   &\qquad + B_n\sin(nct)\bigr) \\
   &\qquad\quad \cdot \sin(nx)
   \end{aligned}
   $$
   는 $\mathbb{R}^2$의 모든 점에서 절대수렴하고, 두 번 연속미분가능하며 $\mathbb{R}^2$에서 파동방정식의 해이다. 모든 $t$에서 $U(0, t) = U(\pi, t) = 0$이므로 $0 \le x \le \pi$, $t \ge 0$으로 제한하면 줄의 해이고, 그 처음 모양은 $\sum_{n=1}^{\infty} A_n\sin(nx)$, 처음 속도는 $\sum_{n=1}^{\infty} ncB_n\sin(nx)$이다.
5. (**에너지**) [[energy-of-the-wave-equation|에너지]]는 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   \mathfrak{E}(t) &= \frac{\pi}{4}\sum_{n=1}^{\infty}\bigl(n^2c^2\,b_n(f)^2 \\
   &\qquad + b_n(g)^2\bigr)
   \end{aligned}
   $$
   이고, $n$번째 항에 $\frac{\pi}{4}$를 곱한 것은 $u_n$의 에너지이다.
6. (길이가 $\ell$인 줄) $\ell$이 양의 실수이고 $u$가 길이가 $\ell$인 줄의 해이며 처음 모양이 $f$, 처음 속도가 $g$이면, $0 \le x \le \ell$, $t \ge 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \sum_{n=1}^{\infty}\Bigl(\beta_n(f)\cos\frac{n\pi ct}{\ell} \\
   &\quad + \frac{\ell\,\beta_n(g)}{n\pi c}\sin\frac{n\pi ct}{\ell}\Bigr) \\
   &\qquad \cdot \sin\frac{n\pi x}{\ell}
   \end{aligned}
   $$
   이다. 여기서 연속함수 $\varphi : [0, \ell] \to \mathbb{R}$에 대하여
   $$
   \beta_n(\varphi) = \frac{2}{\ell}\int_0^\ell \varphi(x)\sin\frac{n\pi x}{\ell}\,dx
   $$
   이다.
:::

:::english
$c$ is a positive real number. Solutions for the string with fixed ends, initial shape, initial velocity and the extension $\widehat{u}$ to the plane are those of the item on the string with fixed ends; in (1)–(5) the length is $\ell = \pi$. For continuous $\varphi : [0, \pi] \to \mathbb{R}$, $b_n(\varphi) = \frac{2}{\pi}\int_0^\pi \varphi(x)\sin(nx)\,dx$ is the sine coefficient. A function on an interval is **three times continuously differentiable** if it is three times differentiable with continuous third derivative.

In (1)–(3) and (5), $u$ is the solution for the string with initial shape $f$ and initial velocity $g$. Hence $f$ is twice and $g$ once continuously differentiable, and $f$, $g$, $f''$ vanish at both ends. For natural numbers $n$ put $u_n(x, t) = \bigl(b_n(f)\cos(nct) + \frac{b_n(g)}{nc}\sin(nct)\bigr)\sin(nx)$ on $\mathbb{R}^2$.

1. (**The series**) The series with $n$th term $|b_n(f)| + \frac{|b_n(g)|}{nc}$ converges. At every point of $\mathbb{R}^2$ the series of $(u_n(x, t))$ converges absolutely, $\widehat{u}(x, t) = \sum_{n=1}^{\infty} u_n(x, t)$, and $\bigl|\widehat{u}(x, t) - \sum_{n=1}^{N} u_n(x, t)\bigr| \le \sum_{n=N+1}^{\infty}\bigl(|b_n(f)| + \frac{|b_n(g)|}{nc}\bigr)$ for all integers $N \ge 0$. The right-hand side does not depend on $(x, t)$. For $N = 0$ the sum on the left is $0$.
2. (First derivatives) The series with $n$th term $n|b_n(f)| + |b_n(g)|$ converges, and $\partial_1\widehat{u} = \sum_{n=1}^{\infty}\partial_1 u_n$, $\partial_2\widehat{u} = \sum_{n=1}^{\infty}\partial_2 u_n$ at every point of $\mathbb{R}^2$, both series converging absolutely.
3. (Second derivatives) If $f$ is three times and $g$ twice continuously differentiable, then the series with $n$th term $n^2|b_n(f)| + n|b_n(g)|$ converges, and $\partial_\gamma\widehat{u} = \sum_{n=1}^{\infty}\partial_\gamma u_n$ for every index sequence $\gamma$ of length at most $2$ with entries $1$ or $2$. Here $g''(0)$ and $g''(\pi)$ need not be $0$.
4. (**Starting from coefficients**) If $(A_n)$, $(B_n)$ are real sequences and the series with $n$th term $n^2|A_n| + n^2|B_n|$ converges, then $U(x, t) = \sum_{n=1}^{\infty}\bigl(A_n\cos(nct) + B_n\sin(nct)\bigr)\sin(nx)$ converges absolutely at every point of $\mathbb{R}^2$, is twice continuously differentiable, and solves the wave equation on $\mathbb{R}^2$. Since $U(0, t) = U(\pi, t) = 0$ for all $t$, its restriction to $0 \le x \le \pi$, $t \ge 0$ is a solution for the string, with initial shape $\sum_{n=1}^{\infty} A_n\sin(nx)$ and initial velocity $\sum_{n=1}^{\infty} ncB_n\sin(nx)$.
5. (**Energy**) The energy is $\mathfrak{E}(t) = \frac{\pi}{4}\sum_{n=1}^{\infty}\bigl(n^2c^2\,b_n(f)^2 + b_n(g)^2\bigr)$ for all $t \ge 0$, and $\frac{\pi}{4}$ times the $n$th term is the energy of $u_n$.
6. (A string of length $\ell$) If $\ell$ is a positive real number and $u$ is a solution for the string of length $\ell$ with initial shape $f$ and initial velocity $g$, then $u(x, t) = \sum_{n=1}^{\infty}\bigl(\beta_n(f)\cos\frac{n\pi ct}{\ell} + \frac{\ell\,\beta_n(g)}{n\pi c}\sin\frac{n\pi ct}{\ell}\bigr)\sin\frac{n\pi x}{\ell}$ for $0 \le x \le \ell$, $t \ge 0$, where $\beta_n(\varphi) = \frac{2}{\ell}\int_0^\ell \varphi(x)\sin\frac{n\pi x}{\ell}\,dx$ for continuous $\varphi : [0, \ell] \to \mathbb{R}$.
:::

## 직관

$\cos(nct)\sin(nx)$는 모양이 $\sin(nx)$인 채로 위아래로만 움직이는 진동입니다. $n$이 커질수록 물결의 수와 진동의 빠르기가 함께 커집니다. (1)은 줄의 모든 움직임이 이런 진동을 더한 것이고, 얼마씩 더할지는 처음 모양과 처음 속도의 사인 계수가 정한다는 말입니다.

열방정식의 급수에는 $\exp(-n^2t)$가 곱해져 있어 $t > 0$이면 몇 번이든 항별로 미분할 수 있었습니다. 여기에는 그런 도움이 없습니다. 항의 크기가 시간이 지나도 줄지 않으므로, 급수를 항별로 두 번 미분하려면 계수에 $n^2$을 곱해도 급수가 수렴해야 합니다. $f$가 두 번 연속미분가능하다는 것에서 곧바로 나오는 것은 $n|b_n(f)|$의 급수의 수렴입니다.

그래서 증명은 순서를 바꿉니다. 해라는 것은 달랑베르 식으로 이미 알고 있습니다. 남은 일은 그 식이 급수와 같다는 것뿐이고, 여기에는 미분이 필요 없습니다. 처음 값이 한 번씩 더 매끄러우면 항별로 두 번 미분하는 것도 됩니다. 그것이 (3)입니다.

(5)에서 서로 다른 $n$의 진동은 에너지를 주고받지 않습니다. 전체 에너지는 진동마다의 에너지를 더한 것이고, 그 하나하나가 시간에 따라 변하지 않습니다.

## 증명

:::idea
$\widetilde{f}$와 $\widetilde{g}$의 원시함수를 푸리에 급수로 쓰고 달랑베르 식에 넣습니다. $\sin(n(x \pm ct))$를 더하면 $\sin(nx)\cos(nct)$가, $\cos(n(x \pm ct))$를 빼면 $\sin(nx)\sin(nct)$가 나옵니다.
:::

:::hint
$\Gamma(s) = \int_0^s \widetilde{g}$는 짝함수이고 $2\pi$-주기입니다. 그 코사인 계수는 $-b_n(g)/n$입니다.
:::

:::hint
(3)에서 $g$는 $b_n(g) = -b_n(g'')/n^2$으로 다룹니다. $g(0) = g(\pi) = 0$이면 부분적분을 두 번 할 때 끝점의 항이 남지 않습니다.
:::

:::proof
$\widetilde{f}$, $\widetilde{g}$를 $f$, $g$의 홀인 $2\pi$-주기 연장이라 하자. [[vibrating-string|양 끝을 붙잡은 줄]]의 (2)에 의해 $\widetilde{f}$는 두 번, $\widetilde{g}$는 한 번 연속미분가능하고, 같은 항목의 (3)에 의해 $\widehat{u}$는 이 둘의 달랑베르 식이다. 실함수 $w : \mathbb{R} \to \mathbb{R}$에 대하여 $\iota \circ w$의 푸리에 계수를 말할 때 $\iota$는 [[complex-field|복소수체]]의 것이다. $w$가 $k$번 연속미분가능하면 $\iota \circ w$도 그렇고 도함수는 $\iota \circ w'$이다([[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (iv)).

**계수.** $w$가 연속인 홀함수이고 $2\pi$-주기이며 $[0, \pi]$에서 $\varphi$와 같으면 $a_n(\iota \circ w) = 0$이고 $b_n(\iota \circ w) = \iota(b_n(\varphi))$이다([[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 (5)의 (ii)). 이때 $n \ge 1$이면
$$
\begin{aligned}
&|\widehat{\iota \circ w}(n)| + |\widehat{\iota \circ w}(-n)| \\
&\quad = |b_n(\varphi)|
\end{aligned} \qquad (\ast)
$$
이다([[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (3)).

**1의 증명.** $\iota \circ \widetilde{f}$는 연속미분가능한 $2\pi$-주기함수이므로 $(\ast)$와 [[absolutely-summable-coefficients-of-c1-function|연속미분가능한 주기함수의 계수의 절대수렴]]의 (1)에 의해 $(|b_n(f)|)$의 급수는 수렴하고, [[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]의 (1)에 의해 모든 실수 $s$에서
$$
\widetilde{f}(s) = \sum_{n=1}^{\infty} b_n(f)\sin(ns)
$$
이다. 홀함수의 부분합이 $\sum_{n=1}^{N} b_n(f)\sin(ns)$이기 때문이다([[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (3)). $\iota \circ \widetilde{g}$도 연속미분가능하므로 $(|b_n(g)|)$의 급수도 수렴한다. $\frac{|b_n(g)|}{nc} \le \frac{|b_n(g)|}{c}$이므로 첫 문장이 성립한다.

$\Gamma(s) = \int_0^s \widetilde{g}$로 두면 $\Gamma' = \widetilde{g}$이므로 $\Gamma$는 두 번 연속미분가능하다. $\widetilde{g}$가 홀이므로 $\int_{-\pi}^{\pi}\widetilde{g} = 0$이고, $\widetilde{g}$가 $2\pi$-주기이므로 $\Gamma(s + 2\pi) - \Gamma(s) = \int_s^{s + 2\pi}\widetilde{g} = 0$이다([[integral-of-periodic-function|주기함수의 적분]]의 (1)과 (5)). 또 $s$에서의 값이 $\Gamma(-s)$인 함수의 도함수는 $-\widetilde{g}(-s) = \widetilde{g}(s)$이고 $0$에서의 값이 $\Gamma(0)$이므로 $\Gamma$는 짝함수이다. [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (3)을 $\iota \circ \Gamma$에 쓰면 $b_n(\iota \circ \widetilde{g}) = -n\,a_n(\iota \circ \Gamma)$이므로 $a_n(\iota \circ \Gamma) = -\iota(b_n(g))/n$이다. $\gamma_0$을 $\iota(\gamma_0) = a_0(\iota \circ \Gamma)/2$인 실수라 하면, $\widetilde{f}$에서와 같이 모든 실수 $s$에서
$$
\Gamma(s) = \gamma_0 - \sum_{n=1}^{\infty}\frac{b_n(g)}{n}\cos(ns)
$$
이고 이 급수는 절대수렴한다.

[[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에 의해
$$
\begin{aligned}
&\sin(n(x + ct)) + \sin(n(x - ct)) \\
&\quad = 2\sin(nx)\cos(nct), \\
&\cos(n(x - ct)) - \cos(n(x + ct)) \\
&\quad = 2\sin(nx)\sin(nct)
\end{aligned}
$$
이다. 달랑베르 식은 $\frac{1}{2}(\widetilde{f}(x + ct) + \widetilde{f}(x - ct)) + \frac{1}{2c}(\Gamma(x + ct) - \Gamma(x - ct))$이므로 두 급수를 넣고 [[linearity-of-series|급수의 선형성]]을 쓰면
$$
\begin{aligned}
&\widehat{u}(x, t) \\
&= \sum_{n=1}^{\infty} b_n(f)\sin(nx)\cos(nct) \\
&\quad + \sum_{n=1}^{\infty}\frac{b_n(g)}{nc}\sin(nx)\sin(nct)
\end{aligned}
$$
이다. 이것이 $\sum u_n$이다. $|u_n(x, t)| \le |b_n(f)| + \frac{|b_n(g)|}{nc}$이므로 절대수렴하고, $N$째 항 뒤의 합에 급수의 삼각부등식을 쓰면([[absolute-convergence|절대수렴]]의 (2)) 어림이 나온다.

**2의 증명.** $\iota \circ \widetilde{f}$는 두 번 연속미분가능하므로 [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (3)의 (iii)을 $k = 2$로 쓰고 $(\ast)$를 쓰면 $(n|b_n(f)|)$의 급수가 수렴한다. $(|b_n(g)|)$의 급수가 수렴한다는 것은 (1)에서 보았다. $\mathbb{R}^2$에서
$$
\begin{aligned}
|\partial_1 u_n| &\le n|b_n(f)| + \tfrac{1}{c}|b_n(g)|, \\
|\partial_2 u_n| &\le nc|b_n(f)| + |b_n(g)|
\end{aligned}
$$
이므로 $(u_n)$과 $(\partial_1 u_n)$, $(\partial_2 u_n)$은 $\mathbb{R}^2$에서 국소적으로 지배된다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)를 $m = 1$로 쓴다. 절대수렴은 같은 부등식에서 나온다.

**3의 증명.** $f$가 세 번 연속미분가능하면 $\widetilde{f}''$은 연속미분가능한 $f''$의 홀인 $2\pi$-주기 연장이므로([[vibrating-string|양 끝을 붙잡은 줄]]의 (2)) 연속미분가능하다. 따라서 $\iota \circ \widetilde{f}$는 세 번 연속미분가능하고, [[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (3)의 (iii)을 $k = 3$으로 쓰면 $(n^2|b_n(f)|)$의 급수가 수렴한다.

$g$가 두 번 연속미분가능하면 [[integration-by-parts|부분적분]]을 두 번 하여, $g(0) = g(\pi) = 0$과 $\sin 0 = \sin(n\pi) = 0$에서
$$
\begin{aligned}
&\int_0^\pi g(x)\sin(nx)\,dx \\
&= \frac{1}{n}\int_0^\pi g'(x)\cos(nx)\,dx \\
&= -\frac{1}{n^2}\int_0^\pi g''(x)\sin(nx)\,dx
\end{aligned}
$$
을 얻는다. 곧 $b_n(g) = -b_n(g'')/n^2$이다. $x$에서의 값이 $\iota(g''(x))$인 함수의 사인 급수는 어떤 적분가능한 $2\pi$-주기함수의 푸리에 급수이고 그 $b_n$이 $\iota(b_n(g''))$이므로([[fourier-cosine-and-sine-series|코사인 급수와 사인 급수]]의 (5)), [[parseval-theorem|파스발 정리]]의 (4)에 의해 $(b_n(g'')^2)$의 급수는 수렴한다.
$$
\begin{aligned}
n|b_n(g)| &= \frac{|b_n(g'')|}{n} \\
&\le \frac{1}{2}\Bigl(b_n(g'')^2 + \frac{1}{n^2}\Bigr)
\end{aligned}
$$
이므로 [[comparison-test|비교 판정법]]의 (2)와 (6)에 의해 $(n|b_n(g)|)$의 급수도 수렴한다. 이계 편도함수에서는
$$
\begin{aligned}
|\partial_\gamma u_n| &\le (1 + c)^2 \\
&\quad \cdot \bigl(n^2|b_n(f)| + \tfrac{n}{c}|b_n(g)|\bigr)
\end{aligned}
$$
이다. $x$로 한 번 편미분할 때마다 $n$이, $t$로 한 번 편미분할 때마다 $nc$가 곱해지고 $1$, $c$, $c^2$은 $(1 + c)^2$ 이하이기 때문이다. 길이가 $1$ 이하인 $\gamma$에서도 $n \le n^2$이므로 이 부등식이 성립한다. [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)를 $m = 2$로 쓴다.

**4의 증명.** $n$번째 항을 $U_n$이라 하면 길이가 $2$ 이하인 모든 $\gamma$에서 $|\partial_\gamma U_n| \le (1 + c)^2n^2(|A_n| + |B_n|)$이므로 같은 항목의 (5)에 의해 $U$는 두 번 연속미분가능하고 이계까지 항별로 편미분된다. $\partial_2\partial_2 U_n = -n^2c^2U_n = c^2\,\partial_1\partial_1 U_n$이므로 $U$는 해이다. $\sin 0 = \sin(n\pi) = 0$이므로 끝에서 $0$이다. $t = 0$에서 $U_n = A_n\sin(nx)$, $\partial_2 U_n = ncB_n\sin(nx)$이다. $\partial_2 U$는 연속이므로 처음 속도가 진술의 것이다.

**5의 증명.** [[vibrating-string|양 끝을 붙잡은 줄]]의 (5)에 의해 $\mathfrak{E}(t) = \frac{1}{2}\int_0^\pi (g^2 + c^2f'^2)$이다. $\widetilde{g}^2$은 짝함수이므로 $\int_0^\pi g^2 = \frac{1}{2}\int_{-\pi}^{\pi}\widetilde{g}^2$이고, [[parseval-theorem|파스발 정리]]의 (4)에 의해 이것은 $\frac{\pi}{2}\sum_{n=1}^{\infty} b_n(g)^2$이다. $\widetilde{f}'$은 연속이고 $[0, \pi]$에서 $f'$과 같은 짝함수이며, [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (3)에 의해 $a_0(\iota \circ \widetilde{f}') = 0$, $a_n(\iota \circ \widetilde{f}') = \iota(n\,b_n(f))$, $b_n(\iota \circ \widetilde{f}') = 0$이다. 따라서 $\int_0^\pi f'^2 = \frac{\pi}{2}\sum_{n=1}^{\infty} n^2b_n(f)^2$이다. 둘을 넣으면 식을 얻는다. $u_n$은 처음 모양이 $b_n(f)\sin(nx)$, 처음 속도가 $b_n(g)\sin(nx)$인 줄의 해이고, 이 두 함수의 사인 계수는 $n$번째만 $0$이 아닐 수 있으므로([[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]]의 (5)의 (iii)) 뒷문장은 앞 식을 $u_n$에 쓴 것이다.

**6의 증명.** $0 \le y \le \pi$, $t \ge 0$에서 $v(y, t) = u\bigl(\frac{\ell y}{\pi}, t\bigr)$로 두자. $\partial_1\partial_1 v(y, t) = \frac{\ell^2}{\pi^2}\,\partial_1\partial_1 u\bigl(\frac{\ell y}{\pi}, t\bigr)$이므로([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)) $v$는 속도가 $\frac{\pi c}{\ell}$인 파동방정식의, 길이가 $\pi$인 줄의 해이다. 처음 모양과 처음 속도는 $y$에서의 값이 $f\bigl(\frac{\ell y}{\pi}\bigr)$, $g\bigl(\frac{\ell y}{\pi}\bigr)$인 함수이고, 그 사인 계수는 $x = \frac{\ell y}{\pi}$로 치환하면([[change-of-variables|치환적분]]) $\beta_n(f)$, $\beta_n(g)$이다. (1)을 $c$ 대신 $\frac{\pi c}{\ell}$로 $v$에 쓰고 $y = \frac{\pi x}{\ell}$를 넣는다.
:::

## 예시와 반례

:::example[두 진동을 더한 해]
$f(x) = \sin x$, $g(x) = \sin(2x)$라 합시다. 양 끝에서 $f$, $g$, $f''$이 모두 $0$입니다. $b_1(f) = 1$, $b_2(g) = 1$이고 다른 계수는 $0$이므로
$$
\begin{aligned}
u(x, t) &= \cos(ct)\sin x \\
&\quad + \frac{1}{2c}\sin(2ct)\sin(2x)
\end{aligned}
$$
입니다. 달랑베르 식으로 계산해도 같습니다. 에너지는 $\frac{\pi}{4}(c^2 + 1)$입니다. $\frac{\pi}{4}c^2$은 첫 진동의 것이고 $\frac{\pi}{4}$는 둘째 진동의 것입니다.
:::

:::example[길이가 다른 줄의 가장 느린 진동]
길이가 $\ell$인 줄에서 $n = 1$인 항은 $\frac{2\ell}{c}$마다 되풀이됩니다. $n$번째 항은 $\frac{2\ell}{nc}$마다 되풀이되므로 그 $n$배인 $\frac{2\ell}{c}$에서도 되풀이됩니다. 그래서 급수 전체도 $\frac{2\ell}{c}$마다 되풀이되고, 이것은 [[vibrating-string|양 끝을 붙잡은 줄]]의 (4)와 맞습니다. 속도 $c$를 그대로 두고 길이를 절반으로 줄이면 모든 항이 두 배 빠르게 되풀이됩니다.
:::

:::counterexample[계수가 1/n² 인 급수]
$A_n = \frac{1}{n^2}$, $B_n = 0$이면 급수
$$
\begin{aligned}
&U(x, t) \\
&= \sum_{n=1}^{\infty}\frac{\cos(nct)\sin(nx)}{n^2}
\end{aligned}
$$
는 $\mathbb{R}^2$에서 절대수렴하고 연속이며, 항마다 파동방정식의 해입니다. 그러나 $U$는 $\mathbb{R}^2$에서 파동방정식의 해가 아닙니다. 해라면 $x$에서의 값이 $U(x, 0)$인 함수는 두 번 연속미분가능한 $2\pi$-주기함수이고([[dalembert-formula|달랑베르 공식]]의 (1)의 (iii)), 그 사인 계수는 $\frac{1}{n^2}$입니다([[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (5)). 그러면 계수에 $n^2$을 곱한 것이 $0$으로 수렴해야 합니다([[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (3)의 (ii)). 실제로는 늘 $1$입니다. 급수가 고르게 수렴한다는 것만으로는 합이 해라고 말할 수 없습니다.
:::

## 확인 질문

:::check[줄의 해가 모든 t ≥ 0 에서 u(π − x, t) = u(x, t) 이면 급수에는 어떤 항만 나오는가?]
$\sin(n(\pi - x)) = (-1)^{n+1}\sin(nx)$입니다. $t = 0$에서 $f(\pi - x) = f(x)$이고 처음 속도도 $g(\pi - x) = g(x)$이므로, 적분에서 $x$를 $\pi - x$로 치환하면 $b_n(f) = (-1)^{n+1}b_n(f)$이고 $b_n(g) = (-1)^{n+1}b_n(g)$입니다. $n$이 짝수이면 두 계수가 $0$이므로 홀수 $n$의 항만 나옵니다.
:::

:::check[에너지가 0 인 줄의 해는 무엇인가?]
(5)의 합에서 모든 항이 $0$ 이상이므로 모든 $n$에서 $b_n(f) = 0$이고 $b_n(g) = 0$입니다. 그러면 (1)에 의해 $u = 0$입니다. 양 끝을 붙잡지 않고 기울기를 $0$으로 두면 사정이 다릅니다. 이때는 상수함수 $u = 1$도 해이고 에너지가 $0$입니다.
:::
