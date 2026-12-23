---
title: 달랑베르 공식
title_en: d'Alembert's Formula
aliases: [달랑베르 식, 달랑베르의 해, 실수 전체 위의 파동방정식, 파동방정식의 초기값 문제, d'Alembert's formula, d'Alembert solution, initial value problem for the wave equation on the line]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15"]
level: undergrad
summary: "실수 전체에서 처음 모양 f 와 처음 속도 g 가 주어진 파동방정식의 해는 f(x + ct) 와 f(x − ct) 의 평균에 x − ct 와 x + ct 사이의 g 의 적분을 2c 로 나눈 것을 더한 것이고, 이 해뿐이다. 해의 크기를 f 와 g 의 크기로 어림하고, 홀함수, 짝함수, 주기함수에서 출발하면 그 성질이 모든 시각에 남는다는 것과 그 역을 보인다."
requires: [interval, limit-of-a-function, one-sided-limit, continuous-function, derivative, derivative-and-monotonicity, higher-derivative, continuously-differentiable, continuously-differentiable-rules, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, oriented-integral, linearity-of-the-integral, absolute-value, euclidean-metric-on-rn, partial-derivative, second-partial-derivatives, partial-differential-equation, linear-change-of-variables-in-pde, general-solution-of-the-wave-equation]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, D'Alembert Method 절, Over the Real Line 소절, wave_equ.tex:19–25, 135–175, 194–196, 202–221"
    checked: original
    note: "출처는 일반해에 초기조건을 넣어 F 와 G 를 풀고 (wave_oneD_sol)의 식을 얻은 뒤, f 가 C², g 가 C¹ 이면 이 식이 해라고 적는다. 이 항목의 (1)의 증명도 같은 길이다. 시각은 출처에서 t > 0 이고 여기서는 실수 전체이다. 194–196행은 처음 모양의 불연속이 특성선을 따라 퍼진다고 적는다. 반례 '한 점에서 두 번 미분가능하지 않은 처음 모양'은 끊어진 함수 대신 이계도함수가 없는 함수로 같은 일을 본 것이다. 202–221행의 예는 g = 0 인 경우의 해를 u(x, t) = f(x − ct) + f(x + ct) 로 적는데, 175행의 식과 견주면 1/2 이 빠져 있다."
  - ref: trench-differential-equations-bvp
    loc: "The Wave Equation 절, Exercise 12.2.63–12.2.68, 이 판의 book/chapters/12/12.2.tex:973–1024"
    checked: original
    note: "연습문제 63 은 g 가 미분가능하고 f 가 두 번 미분가능할 때 두 항이 각각 방정식을 만족한다는 것을 보이고 그 합으로 초기값 문제를 풀게 한다. 64–68 은 구체적인 f, g 에서 식을 쓰는 문제이다. 65 는 처음 속도가 상수 1 이어서 확인 질문 '처음 속도가 상수 v 이고 처음 모양이 f 이면 해는 무엇인가?'의 한 경우이고, 66 은 f = sin x, g = a cos x 여서 확인 질문 'c = 2, f(x) = sin x, g(x) = cos x 이면 u(0, t) 는 무엇이고, (4) 의 (i) 과 어긋나지 않는가?'의 처음 값과 g 의 상수배만 다르다. 63 의 가정에는 g' 과 f'' 의 연속이 없다. 이 항목은 해를 두 번 연속미분가능한 함수로 정했으므로 그 연속까지 가정한다."
  - ref: lebl-diffyqs
    loc: "4.8절 D'Alembert solution of the wave equation, 4.8.2 소절 (p.253–254), 4.8.4 소절 (p.256), Exercise 4.8.2, Exercise 4.8.6 (p.257)"
    checked: original
    note: "출처는 길이가 L 인 줄에서 f 와 g 의 홀 주기 연장 F, G 로 같은 식을 쓰고, 그 식이 양 끝에서 0 이라는 것을 홀함수와 주기함수의 성질로 확인한다. (4)의 (i)과 (iii)이 그 계산을 실수 전체의 문제에서 진술한 것이다. p.256 은 처음 모양에 모서리가 있으면 해에도 모든 시각에 모서리가 있다고 적는다. Exercise 4.8.2 는 c = 2 이고 처음 모양과 처음 속도가 모두 sin x 인 줄에서 이 식을 쓰는 문제이다. Exercise 4.8.6 은 실수 전체에서 뾰족한 산 모양의 f 와 g = 0 으로 이 식을 쓰는 문제이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$c$는 양의 실수이다. 파동방정식 $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (5)의 (ii)의 것이고, 구간 위의 실함수가 두 번 연속미분가능하다는 말은 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 것이며, 연속미분가능은 [[continuously-differentiable|연속미분가능한 함수]]의 것이다. $f : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하고 $g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하다. $\mathbb{R}^2$에서
$$
\begin{aligned}
&u(x, t) \\
&= \frac{f(x + ct) + f(x - ct)}{2} \\
&\quad + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy
\end{aligned}
$$
로 정한 함수 $u : \mathbb{R}^2 \to \mathbb{R}$를 $f$, $g$의 **달랑베르 식**이라 한다. 적분은 [[oriented-integral|방향 있는 적분]]이므로 $t < 0$이어도 된다.

다음이 성립한다.

1. (**달랑베르 공식**)
   - (i) 달랑베르 식 $u$는 $\mathbb{R}^2$에서 파동방정식의 해이고, 모든 실수 $x$에서 $u(x, 0) = f(x)$, $\partial_2 u(x, 0) = g(x)$이다. 이런 함수는 $u$뿐이다.
   - (ii) $\mathbb{R}^2$에서
     $$
     \begin{aligned}
     &\partial_1 u(x, t) \\
     &= \tfrac{1}{2}\bigl(f'(x + ct) \\
     &\qquad + f'(x - ct)\bigr) \\
     &\quad + \tfrac{1}{2c}\bigl(g(x + ct) \\
     &\qquad\quad - g(x - ct)\bigr), \\
     &\partial_2 u(x, t) \\
     &= \tfrac{c}{2}\bigl(f'(x + ct) \\
     &\qquad - f'(x - ct)\bigr) \\
     &\quad + \tfrac{1}{2}\bigl(g(x + ct) \\
     &\qquad\quad + g(x - ct)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $w : \mathbb{R}^2 \to \mathbb{R}$가 파동방정식의 해이면, $x$에서의 값이 $w(x, 0)$인 함수는 두 번 연속미분가능하고 $x$에서의 값이 $\partial_2 w(x, 0)$인 함수는 연속미분가능하며, $w$는 이 두 함수의 달랑베르 식이다.
2. ($t > 0$에서만 방정식을 요구할 때) $E = \{(x, t) : t \ge 0\}$이고 $w : E \to \mathbb{R}$가 $E$에서 연속이며 $t > 0$인 곳에서 파동방정식의 해라 하자. 그러면 $w$는 $\mathbb{R}^2$에서 파동방정식의 해인 함수 하나의 제한이다. 따라서 모든 $x$에서 [[one-sided-limit|오른쪽 극한]] $\lim_{t \to 0^+}\partial_2 w(x, t)$가 있고, $w$는 $x$에서의 값이 $w(x, 0)$인 함수와 $x$에서의 값이 이 극한인 함수의 달랑베르 식을 $E$로 제한한 것이다.
3. (크기) $M$, $N$이 $0$ 이상인 실수이고 모든 실수 $y$에서 $|f(y)| \le M$, $|g(y)| \le N$이면, $\mathbb{R}^2$에서
   $$
   |u(x, t)| \le M + |t|\,N
   $$
   이다. 한 점 $(x, t)$에서는 $|f(x \pm ct)| \le M$이고 $x - ct$와 $x + ct$ 사이의 모든 $y$에서 $|g(y)| \le N$이면 충분하다. $\tilde{f}$, $\tilde{g}$가 $f$, $g$와 같은 가정을 만족하고 모든 $y$에서 $|f(y) - \tilde{f}(y)| \le M$, $|g(y) - \tilde{g}(y)| \le N$이면, 두 달랑베르 식 $u$, $\tilde{u}$에 대하여 $|u(x, t) - \tilde{u}(x, t)| \le M + |t|\,N$이다.
4. (홀, 짝, 주기) $a$와 $p$는 실수이다. (i)–(iii) 각각에서 (가), (나), (다)는 서로 같다.
   - (i) (가) 모든 $x$에서 $f(2a - x) = -f(x)$, $g(2a - x) = -g(x)$이다. (나) 모든 $(x, t)$에서 $u(2a - x, t) = -u(x, t)$이다. (다) 모든 실수 $t$에서 $u(a, t) = 0$이다.
   - (ii) (가) 모든 $x$에서 $f(2a - x) = f(x)$, $g(2a - x) = g(x)$이다. (나) 모든 $(x, t)$에서 $u(2a - x, t) = u(x, t)$이다. (다) 모든 실수 $t$에서 $\partial_1 u(a, t) = 0$이다.
   - (iii) (가) 모든 $x$에서 $f(x + p) = f(x)$, $g(x + p) = g(x)$이다. (나) 모든 $(x, t)$에서 $u(x + p, t) = u(x, t)$이다. (다) $u(x + p, t) = u(x, t)$가 모든 실수 $x$와 $t > 0$에서 성립한다.
5. (시간을 거꾸로) $(x, t)$에서의 값이 $u(x, -t)$인 함수는 $f$, $-g$의 달랑베르 식이다.
:::

:::english
$c$ is a positive real number. Solutions of the wave equation $\partial_2\partial_2 u = c^2\,\partial_1\partial_1 u$ are twice continuously differentiable. Let $f : \mathbb{R} \to \mathbb{R}$ be twice continuously differentiable and $g : \mathbb{R} \to \mathbb{R}$ continuously differentiable. The function $u : \mathbb{R}^2 \to \mathbb{R}$, $u(x, t) = \frac{1}{2}\bigl(f(x + ct) + f(x - ct)\bigr) + \frac{1}{2c}\int_{x - ct}^{x + ct} g(y)\,dy$, is called the **d'Alembert expression** of $f$ and $g$; the integral is oriented, so $t < 0$ is allowed.

1. (**d'Alembert's formula**) (i) $u$ is a solution of the wave equation on $\mathbb{R}^2$ with $u(x, 0) = f(x)$ and $\partial_2 u(x, 0) = g(x)$ for all real $x$, and it is the only such function. (ii) $\partial_1 u(x, t) = \frac{1}{2}\bigl(f'(x + ct) + f'(x - ct)\bigr) + \frac{1}{2c}\bigl(g(x + ct) - g(x - ct)\bigr)$ and $\partial_2 u(x, t) = \frac{c}{2}\bigl(f'(x + ct) - f'(x - ct)\bigr) + \frac{1}{2}\bigl(g(x + ct) + g(x - ct)\bigr)$. (iii) If $w : \mathbb{R}^2 \to \mathbb{R}$ is a solution of the wave equation, then $w(\cdot, 0)$ is twice continuously differentiable, $\partial_2 w(\cdot, 0)$ is continuously differentiable, and $w$ is their d'Alembert expression.
2. (When the equation is required only for $t > 0$) Let $E = \{(x, t) : t \ge 0\}$ and let $w : E \to \mathbb{R}$ be continuous on $E$ and a solution of the wave equation where $t > 0$. Then $w$ is the restriction of one solution on $\mathbb{R}^2$. Hence $\lim_{t \to 0^+}\partial_2 w(x, t)$ exists for every $x$, and $w$ is the restriction to $E$ of the d'Alembert expression of $w(\cdot, 0)$ and of this limit.
3. (Size) If $M, N \ge 0$ and $|f(y)| \le M$, $|g(y)| \le N$ for all real $y$, then $|u(x, t)| \le M + |t|\,N$ on $\mathbb{R}^2$. At a single point $(x, t)$ it is enough that $|f(x \pm ct)| \le M$ and $|g(y)| \le N$ for all $y$ between $x - ct$ and $x + ct$. If $\tilde{f}$, $\tilde{g}$ satisfy the same assumptions as $f$, $g$ and $|f - \tilde{f}| \le M$, $|g - \tilde{g}| \le N$ everywhere, then the two d'Alembert expressions satisfy $|u(x, t) - \tilde{u}(x, t)| \le M + |t|\,N$.
4. (Odd, even, periodic) Let $a$ and $p$ be real numbers. In each of (i)–(iii) the statements (a), (b), (c) are equivalent. (i) (a) $f(2a - x) = -f(x)$ and $g(2a - x) = -g(x)$ for all $x$; (b) $u(2a - x, t) = -u(x, t)$ for all $(x, t)$; (c) $u(a, t) = 0$ for all real $t$. (ii) (a) $f(2a - x) = f(x)$ and $g(2a - x) = g(x)$ for all $x$; (b) $u(2a - x, t) = u(x, t)$ for all $(x, t)$; (c) $\partial_1 u(a, t) = 0$ for all real $t$. (iii) (a) $f(x + p) = f(x)$ and $g(x + p) = g(x)$ for all $x$; (b) $u(x + p, t) = u(x, t)$ for all $(x, t)$; (c) $u(x + p, t) = u(x, t)$ for all real $x$ and all $t > 0$.
5. (Reversing time) The function with value $u(x, -t)$ at $(x, t)$ is the d'Alembert expression of $f$ and $-g$.
:::

## 직관

아주 긴 줄을 $f$ 모양으로 당겼다가 가만히 놓으면($g = 0$) 줄은 절반 높이의 같은 모양 두 개로 갈라져 양쪽으로 갑니다. 식의 첫 항이 그것입니다. 줄이 편평할 때 망치로 쳐서 속도 $g$를 주면($f = 0$) 시각 $t$에 자리 $x$의 높이는 $x - ct$와 $x + ct$ 사이에서 받은 속도를 모두 모은 것에 비례합니다. 둘째 항이 그것입니다.

식이 나오는 길은 짧습니다. 해는 $F(x + ct) + H(x - ct)$ 꼴이고, $t = 0$에서 $F + H = f$와 $c(F' - H') = g$가 됩니다. 둘째 식을 적분하면 $F - H$를 알고, 합과 차를 알면 $F$와 $H$를 압니다.

(3)은 처음 값을 조금 바꾸면 해도 조금만 바뀐다는 말입니다. 다만 속도의 차이는 시간에 비례해 쌓일 수 있습니다. (5)는 파동을 찍은 필름을 거꾸로 돌려도 파동이라는 말입니다. 시간의 어느 한 방향으로만 모양이 매끄러워지는 일은 없고, 아래 반례처럼 처음 모양의 흠이 모든 시각에 남아 있기도 합니다.

(4)는 줄의 끝을 다루는 열쇠입니다. $a$에 대하여 홀인 모양에서 출발하면 왼쪽에서 오는 파동과 오른쪽에서 오는 파동이 $a$에서 늘 서로를 지웁니다. 그래서 $a$에서 줄을 붙잡아 둔 것과 같아집니다. 짝인 모양에서 출발하면 $a$에서 기울기가 늘 $0$입니다.

## 증명

:::idea
일반해의 $F$와 $H$를 $f$와 $g$로 풉니다. 나머지는 유일성에서 나옵니다. (4)의 (다)에서 (나)로 가는 방향은 $F$와 $H$ 사이의 관계로 직접 얻습니다.
:::

:::hint
$g$의 원시함수 $\Gamma$ 하나를 잡고 $F = \frac{1}{2}f + \frac{1}{2c}\Gamma$, $H = \frac{1}{2}f - \frac{1}{2c}\Gamma$로 둡니다.
:::

:::hint
$u(a, t) = 0$이 모든 $t$에서 성립한다는 것은 $H(a - s) = -F(a + s)$가 모든 실수 $s$에서 성립한다는 것입니다.
:::

:::proof
**1의 증명.** $\Gamma(z) = \int_0^z g$로 둔다. $\Gamma' = g$이므로([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 둘째 꼴]]의 (4)) $\Gamma : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하고, 같은 항목의 (1)에 의해 $\int_{x - ct}^{x + ct} g = \Gamma(x + ct) - \Gamma(x - ct)$이다.
$$
\begin{aligned}
F &= \tfrac{1}{2}f + \tfrac{1}{2c}\Gamma, \\
H &= \tfrac{1}{2}f - \tfrac{1}{2c}\Gamma
\end{aligned}
$$
로 두면 $F$와 $H$는 두 번 연속미분가능하고 $u(x, t) = F(x + ct) + H(x - ct)$이다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 $u$는 해이고, 그 편도함수의 식에 $F' = \frac{1}{2}f' + \frac{1}{2c}g$와 $H' = \frac{1}{2}f' - \frac{1}{2c}g$를 넣으면 (ii)를 얻는다. $t = 0$에서 $u(x, 0) = f(x)$이고 $\partial_2 u(x, 0) = g(x)$이다.

$w : \mathbb{R}^2 \to \mathbb{R}$가 해라 하자. 같은 항목의 (2)에 의해 두 번 연속미분가능한 $F_1, H_1 : \mathbb{R} \to \mathbb{R}$로 $w(x, t) = F_1(x + ct) + H_1(x - ct)$이다. $f_1(x) = w(x, 0) = F_1(x) + H_1(x)$는 두 번 연속미분가능하고 $g_1(x) = \partial_2 w(x, 0) = c\,F_1'(x) - c\,H_1'(x)$는 연속미분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)에 의해
$$
\begin{aligned}
&\frac{1}{2c}\int_{x - ct}^{x + ct} g_1 \\
&= \tfrac{1}{2}(F_1 - H_1)(x + ct) \\
&\quad - \tfrac{1}{2}(F_1 - H_1)(x - ct)
\end{aligned}
$$
이고, 여기에 $\frac{1}{2}(F_1 + H_1)(x + ct) + \frac{1}{2}(F_1 + H_1)(x - ct)$를 더하면 $F_1(x + ct) + H_1(x - ct) = w(x, t)$이다. 이것이 (iii)이다. 특히 $f_1 = f$이고 $g_1 = g$이면 $w = u$이므로 (i)의 유일성을 얻는다.

**2의 증명.** $\{(x, t) : t > 0\}$은 볼록인 열린집합이므로, [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (4)에 의해 그곳에서 $w$와 같은 $\mathbb{R}^2$의 해 $\widehat{w}$가 있다. $w$와 $\widehat{w}$는 $E$에서 연속이므로, 모든 $x$에서 $t \to 0^+$으로 보내면 $w(x, 0) = \widehat{w}(x, 0)$이다. 따라서 $E$에서 $w = \widehat{w}$이다. $\partial_2\widehat{w}$는 $\mathbb{R}^2$에서 연속이므로 $\lim_{t \to 0^+}\partial_2 w(x, t) = \partial_2\widehat{w}(x, 0)$이다. $\widehat{w}$에 (1)의 (iii)을 쓴다. 이런 $\widehat{w}$가 하나뿐이라는 것도 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (4)이다.

**3의 증명.** $\bigl|\frac{1}{2}(f(x + ct) + f(x - ct))\bigr| \le M$이고, $x + ct$와 $x - ct$의 차가 $2ct$이므로 $\bigl|\frac{1}{2c}\int_{x - ct}^{x + ct} g\bigr| \le \frac{1}{2c}\cdot N \cdot 2c|t| = |t|\,N$이다([[oriented-integral|방향 있는 적분]]의 (3)). 적분은 선형이므로 $u - \tilde{u}$는 $f - \tilde{f}$, $g - \tilde{g}$의 달랑베르 식이고, 앞의 결과를 쓴다.

**4의 증명.** (1)의 증명의 $F$, $H$를 쓴다.

(i) (가)이면, $(x, t)$에서의 값이 $-u(2a - x, t)$인 함수는 $\mathbb{R}^2$에서 파동방정식의 해이고([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)에서 $\lambda_1 = -1$, $\lambda_2 = 1$, $b = (2a, 0)$으로 두고 [[partial-differential-equation|편미분방정식과 고전적 해]]의 (3)을 쓴다) $t = 0$에서의 값은 $-f(2a - x) = f(x)$, $\partial_2$의 값은 $-g(2a - x) = g(x)$이다. (1)의 유일성에 의해 이 함수는 $u$이다. (나)이면 $x = a$로 두어 $u(a, t) = -u(a, t)$, 곧 (다)를 얻는다. (다)이면 모든 $t$에서 $F(a + ct) + H(a - ct) = 0$이므로 모든 실수 $s$에서 $H(a - s) = -F(a + s)$이고, $s$를 $-s$로 바꾸면 $H(a + s) = -F(a - s)$이다. 따라서
$$
\begin{aligned}
&u(2a - x, t) \\
&= F(a + (a - x + ct)) \\
&\quad + H(a + (a - x - ct)) \\
&= -H(a - (a - x + ct)) \\
&\quad - F(a - (a - x - ct)) \\
&= -H(x - ct) - F(x + ct) \\
&= -u(x, t)
\end{aligned}
$$
이다. 여기서 $t = 0$으로 두고, 또 $t$로 편미분한 뒤 $t = 0$으로 두면 (가)를 얻는다.

(ii) (가)에서 (나)는 (i)과 같다. (나)의 양쪽을 $x$로 편미분하면 $-\partial_1 u(2a - x, t) = \partial_1 u(x, t)$이고 $x = a$로 두면 (다)이다. (다)이면 모든 실수 $s$에서 $F'(a + s) + H'(a - s) = 0$이다. $s$에서의 값이 $F(a + s) - H(a - s)$인 함수는 도함수가 $0$이므로 상수 $K$이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)). 곧 모든 $s$에서 $F(a + s) = H(a - s) + K$이고 $H(a + s) = F(a - s) - K$이다. (i)의 계산에 이것을 넣으면
$$
\begin{aligned}
&u(2a - x, t) \\
&= H(x - ct) + K \\
&\quad + F(x + ct) - K \\
&= u(x, t)
\end{aligned}
$$
이다. (나)에서 (가)는 (i)과 같다.

(iii) (가)이면 $(x, t)$에서의 값이 $u(x + p, t)$인 함수는 해이고 초깃값이 $f$, $g$이므로 $u$이다. (나)에서 (다)는 분명하다. (다)이면 $u$와 $\partial_2 u$가 $\mathbb{R}^2$에서 연속이므로 $t \to 0^+$으로 보내 (가)를 얻는다.

**5의 증명.** $(x, t)$에서의 값이 $u(x, -t)$인 함수는 해이고([[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2), $\lambda_1 = 1$, $\lambda_2 = -1$) $t = 0$에서의 값은 $f(x)$, $\partial_2$의 값은 $-g(x)$이다. (1)의 유일성을 쓴다.
:::

## 예시와 반례

:::example[두 산으로 갈라지는 산]
$f(x) = \frac{1}{1 + x^2}$, $g = 0$이면
$$
\begin{aligned}
u(x, t) &= \frac{1}{2(1 + (x + ct)^2)} \\
&\quad + \frac{1}{2(1 + (x - ct)^2)}
\end{aligned}
$$
입니다. $t$가 크면 $x = ct$와 $x = -ct$ 가까이에 높이가 거의 $1/2$인 산이 하나씩 있습니다. $x = ct$에서의 높이는 정확히 $\frac{1}{2} + \frac{1}{2(1 + 4c^2t^2)}$입니다. 가운데 $x = 0$의 높이 $\frac{1}{1 + c^2t^2}$은 $0$에 가까워집니다.
:::

:::example[오른쪽으로만 가는 파동]
$\varphi : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하다고 합시다. $f = \varphi$, $g = -c\varphi'$이면 $\int_{x - ct}^{x + ct} g = -c\varphi(x + ct) + c\varphi(x - ct)$이므로 달랑베르 식은
$$
u(x, t) = \varphi(x - ct)
$$
입니다. 한쪽으로만 가는 파동을 만들려면 모양에 꼭 맞는 처음 속도를 함께 주어야 합니다. 모양만 주고 가만히 놓으면 절반은 왼쪽으로 갑니다.
:::

:::counterexample[한 점에서 두 번 미분가능하지 않은 처음 모양]
$f(x) = x|x|$는 연속미분가능하고 $f'(x) = 2|x|$이지만 $f'$은 $0$에서 미분가능하지 않습니다. $g = 0$으로 두고 달랑베르 식과 같은 식
$$
\begin{aligned}
u(x, t) &= \tfrac{1}{2}f(x + ct) \\
&\quad + \tfrac{1}{2}f(x - ct)
\end{aligned}
$$
를 만들어 봅시다. $\partial_1 u(x, t) = |x + ct| + |x - ct|$입니다. $t \ne 0$을 고정하면 $x = ct$에서 첫 항은 미분가능하고 둘째 항은 그렇지 않으므로 $\partial_1\partial_1 u(ct, t)$가 없습니다. $x = -ct$에서도 같습니다. 그래서 $u$는 고전적 해가 아닙니다. 처음에 한 점 $x = 0$에 있던 흠이 속도 $c$로 양쪽으로 옮겨 가면서 사라지지 않습니다.
:::

## 확인 질문

:::check[처음 속도가 상수 v 이고 처음 모양이 f 이면 해는 무엇인가?]
$\frac{1}{2c}\int_{x - ct}^{x + ct} v\,dy = \frac{1}{2c}\cdot 2ct \cdot v = tv$이므로 해는
$$
\begin{aligned}
u(x, t) &= \tfrac{1}{2}f(x + ct) \\
&\quad + \tfrac{1}{2}f(x - ct) + tv
\end{aligned}
$$
입니다. $f = 0$이면 $u = tv$이고, 이때 (3)의 부등식은 $M = 0$, $N = |v|$에서 등식이 됩니다. (3)의 $|t|\,N$을 더 작은 상수배로 바꿀 수 없습니다.
:::

:::check[c = 2, f(x) = sin x, g(x) = cos x 이면 u(0, t) 는 무엇이고, (4) 의 (i) 과 어긋나지 않는가?]
$u(0, t) = \frac{1}{2}(\sin(2t) + \sin(-2t)) + \frac{1}{4}\int_{-2t}^{2t}\cos y\,dy = \frac{1}{2}\sin(2t)$입니다. $f$는 $0$에 대하여 홀이지만 $g$는 홀이 아니므로 $a = 0$에서 (4)의 (i)의 (가)가 성립하지 않고, (다)도 성립하지 않습니다. $f$와 $g$가 모두 홀이어야 합니다.
:::
