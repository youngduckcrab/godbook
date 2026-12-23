---
title: 구간 위의 열방정식의 초기–경계값 문제
title_en: Initial-Boundary Value Problems for the Heat Equation on an Interval
aliases: [열방정식의 초기 경계값 문제, 열방정식의 디리클레 문제, 열방정식의 노이만 문제, 디리클레 경계조건, 노이만 경계조건, 단열 경계조건, initial-boundary value problem for the heat equation, Dirichlet boundary condition, Neumann boundary condition, insulated ends]
kind: theorem
field: partial-differential-equations
msc: ["35K05", "35K20", "35A02"]
level: undergrad
summary: "막대의 처음 온도가 연속함수로 주어지고 두 끝의 온도가 그 끝값으로 고정되어 있으면, 또는 두 끝에서 기울기가 0 이면, t = 0 까지 연속인 열방정식의 해가 정확히 하나 있고 사인 급수나 코사인 급수로 쓰인다. 해의 크기와 안정성, t > 0 에서의 매끄러움, 길이와 계수를 바꾼 꼴, 처음 온도와 끝의 온도가 맞지 않을 때 연속인 해가 없다는 것도 적는다."
requires: [euclidean-metric-on-rn, partial-differential-equation, sine-series-solution-of-the-heat-equation, k-times-continuously-differentiable, derivative, even-and-odd-functions, heat-equation-on-the-circle, maximum-principle-for-the-heat-equation, one-sided-derivative, one-sided-limit, rules-for-k-times-continuously-differentiable-maps, linear-change-of-variables-in-pde, chain-rule, change-of-variables]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Maximum Principle 절, heat.tex:1040–1060 (유일성 따름정리); Separation of Variables 절, Cartesian Coordinates 소절, heat.tex:1066–1323"
    checked: original
    note: "끝값 0 인 막대에서 텐트 모양의 초기 온도 하나를 골라 사인 급수해가 t = 0 까지 연속인 해임을 보인다. 유일성은 Maximum Principle 절의 따름정리가 일반적인 영역에서 진술한다. 연속이라는 것은 계수의 절댓값의 급수가 수렴한다는 데에서 나온다. 이 항목은 끝값이 맞는 연속함수 전체에서 진술하고, t = 0 까지의 연속을 주기적 연장과 원 위의 열방정식으로 얻는다."
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, book/chapters/12/12.1.tex:125–189 (Definition 12.1.1 과 Theorem 12.1.2 의 앞뒤), 206–251 (Definition 12.1.3, Example 12.1.2), 526 (Exercise 12.1.9)"
    checked: original
    note: "길이 L, 계수 a² 의 디리클레 문제와 두 끝이 단열된 문제의 'formal solution' 을 사인 급수와 코사인 급수로 정하고, 사인 급수의 해는 f 가 연속이고 조각마다 매끄러우며 끝값이 0 이면 실제 해라고 말한다. (5)의 급수가 이 꼴이다. 확인 질문 '막힌 막대의 온도는 오래 지나면 어떻게 되는가?'의 f(x) = x 는 Example 12.1.2 의 초깃값과 같다. 연습문제 12.1.9 는 길이 4, 계수 9 에서 처음 온도가 1 이고 끝값이 0 인 문제의 급수해를 묻는다. 반례 '처음 온도가 1 이고 두 끝이 0 인 막대'와 같은 자료이다."
  - ref: lebl-diffyqs
    loc: "4.6절 PDEs, separation of variables, and the heat equation, 4.6.1 소절 Heat on an insulated wire (p.232–233), 4.6.3 소절 Insulated ends (p.238–240), 4.6.4 소절 Exercises (p.241–242); 4.9절 Steady-state temperature and the Laplacian (p.258)"
    checked: original
    note: "두 끝의 온도가 0 인 조건과 두 끝이 단열된 조건을 소개하고 각각의 급수해를 적는다. 연습문제 4.6.6 은 끝값이 0 과 100 인 문제를 일차함수 해를 빼서 풀라고 한다. (2)가 같은 방법이다. 연습문제 4.6.3 은 처음 온도가 100 이고 끝의 온도가 0 인 막대의 급수해를 묻는다. 반례 '처음 온도가 1 이고 두 끝이 0 인 막대'가 같은 종류의 자료이다. 확인 질문 '막힌 막대의 온도는 오래 지나면 어떻게 되는가?'의 결론, 곧 상수항이 처음 온도의 평균이고 온도가 그 값으로 간다는 것은 4.6.3 소절 끝(p.240)에 있고, 거기서 드는 f(x) = x 는 연습문제 4.6.5 의 처음 온도 10x/π 와 상수배만 다르다. 예시 '처음 온도가 같고 끝의 조건이 다른 두 막대'의 앞의 막대는 연습문제 4.6.4(처음 온도 3 cos x + cos 3x), 4.6.102(처음 온도 1 + 2 cos x)와 같은 종류이다. 두 끝의 온도가 T₁, T₂ 일 때 시간에 따라 변하지 않는 해가 두 값을 잇는 일차함수라는 것은 p.258 에 있다. (2)의 h 가 이것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고 점을 $(x, t)$로 쓴다. 열방정식의 해는 [[partial-differential-equation|편미분방정식과 고전적 해]], 연속함수 $\varphi : [0, \pi] \to \mathbb{R}$의 사인 계수 $b_n(\varphi)$와 코사인 계수 $a_n(\varphi)$는 [[sine-series-solution-of-the-heat-equation|사인 급수와 코사인 급수로 만든 열방정식의 해]], $m$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 이 항목에서
$$
\begin{aligned}
S &= [0, \pi] \times [0, \infty), \\
S^\circ &= (0, \pi) \times (0, \infty)
\end{aligned}
$$
로 쓴다. $f : [0, \pi] \to \mathbb{R}$는 연속함수이다.

**두 문제.** 함수 $u : S \to \mathbb{R}$에 대하여 다음 조건들을 생각한다.

- (가) $u$는 $S$에서 연속이다.
- (나) $u$는 $S^\circ$에서 열방정식 $\partial_2 u = \partial_1\partial_1 u$의 해이다.
- (다) 모든 $t > 0$에서 $u(0, t) = f(0)$이고 $u(\pi, t) = f(\pi)$이다.
- (다′) 모든 $t > 0$에서, $x$에서의 값이 $u(x, t)$인 함수 $[0, \pi] \to \mathbb{R}$는 $0$과 $\pi$에서 [[derivative|미분가능]]하고 그 미분계수는 $0$이다.
- (라) $[0, \pi]$의 모든 $x$에서 $u(x, 0) = f(x)$이다.

(가), (나), (다), (라)를 만족하는 $u$를 $f$를 초깃값으로 하는 **디리클레 문제의 해**, (가), (나), (다′), (라)를 만족하는 $u$를 $f$를 초깃값으로 하는 **노이만 문제의 해**라 한다. (다)를 디리클레 경계조건(Dirichlet boundary condition), (다′)을 노이만 경계조건(Neumann boundary condition)이라 한다. (다)의 두 수는 시각에 따라 변하지 않고, 초깃값의 끝값과 같다. 이 항목의 디리클레 문제는 열방정식의 문제이다. 라플라시안이 정해진 함수를 경계의 값으로 찾는 디리클레 문제와 이름은 같지만 다른 문제이다.

다음이 성립한다.

1. (끝값이 $0$인 디리클레 문제) $f(0) = f(\pi) = 0$이면 $f$를 초깃값으로 하는 디리클레 문제의 해 $u$가 정확히 하나 있고, $[0, \pi]$의 모든 $x$와 모든 $t > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \sum_{n=1}^{\infty} b_n(f)\exp(-n^2t) \\
   &\qquad\quad \cdot \sin(nx)
   \end{aligned}
   $$
   이다.
2. (일반적인 디리클레 문제) $f$를 초깃값으로 하는 디리클레 문제의 해 $u$가 정확히 하나 있다. $h(x) = f(0) + \bigl(f(\pi) - f(0)\bigr)x/\pi$로 두면 $[0, \pi]$의 모든 $x$와 모든 $t > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= h(x) \\
   &+ \sum_{n=1}^{\infty} b_n(f - h) \\
   &\quad \cdot \exp(-n^2t)\sin(nx)
   \end{aligned}
   $$
   이다.
3. (노이만 문제) $f$를 초깃값으로 하는 노이만 문제의 해 $u$가 정확히 하나 있고, $[0, \pi]$의 모든 $x$와 모든 $t > 0$에서
   $$
   \begin{aligned}
   u(x, t) &= \frac{a_0(f)}{2} \\
   &+ \sum_{n=1}^{\infty} a_n(f)\exp(-n^2t) \\
   &\qquad\quad \cdot \cos(nx)
   \end{aligned}
   $$
   이다. $f$의 끝값이나 끝에서의 미분가능성에 대한 조건은 없다.
4. (크기, 안정성, 매끄러움) $u$가 $f$를 초깃값으로 하는 디리클레 문제의 해이거나 노이만 문제의 해라 하자.
   - (i) $S$의 모든 점에서 $\min f \le u(x, t) \le \max f$이다.
   - (ii) $\tilde{f} : [0, \pi] \to \mathbb{R}$도 연속이고 $\tilde{u}$가 $\tilde{f}$를 초깃값으로 하는 같은 종류의 문제의 해이며, 실수 $\eta$가 $[0, \pi]$에서 $|f - \tilde{f}| \le \eta$를 만족하면, $S$의 모든 점에서 $|u - \tilde{u}| \le \eta$이다.
   - (iii) $[0, \pi] \times (0, \infty)$에서 $u$와 같고, 모든 $m$에서 $m$번 연속미분가능하며, $\mathbb{R} \times (0, \infty)$에서 열방정식의 해인 함수 $\mathbb{R} \times (0, \infty) \to \mathbb{R}$가 있다.
5. (길이 $\ell$, 계수 $k$) $\ell > 0$, $k > 0$이고 $g : [0, \ell] \to \mathbb{R}$가 연속이라 하자. (가)–(라)에서 $\pi$를 $\ell$로, $f$를 $g$로, 방정식을 $\partial_2 w = k\,\partial_1\partial_1 w$로 바꾼 두 문제도 각각 해 $w : [0, \ell] \times [0, \infty) \to \mathbb{R}$를 정확히 하나 갖는다. $f(y) = g(\ell y/\pi)$로 두고 $u$를 $f$를 초깃값으로 하는 같은 종류의 문제의 해라 하면
   $$
   w(x, t) = u\Bigl(\frac{\pi x}{\ell}, \frac{k\pi^2t}{\ell^2}\Bigr)
   $$
   이다. 따라서 $t > 0$에서 $g(0) = g(\ell) = 0$인 디리클레 문제의 해는
   $$
   \begin{aligned}
   &w(x, t) \\
   &= \sum_{n=1}^{\infty} B_n\exp\Bigl(-\frac{kn^2\pi^2t}{\ell^2}\Bigr) \\
   &\qquad\quad \cdot \sin\frac{n\pi x}{\ell}, \\
   &B_n = \frac{2}{\ell}\int_0^\ell g(x)\sin\frac{n\pi x}{\ell}\,dx
   \end{aligned}
   $$
   이고, 노이만 문제의 해는
   $$
   \begin{aligned}
   w(x, t) &= \frac{A_0}{2} \\
   &+ \sum_{n=1}^{\infty} A_n\exp\Bigl(-\frac{kn^2\pi^2t}{\ell^2}\Bigr) \\
   &\qquad\quad \cdot \cos\frac{n\pi x}{\ell}, \\
   A_n &= \frac{2}{\ell}\int_0^\ell g(x)\cos\frac{n\pi x}{\ell}\,dx
   \end{aligned}
   $$
   이다.
6. (초깃값과 경계값이 맞아야 한다) $\alpha$, $\beta$가 실수이고, $u : S \to \mathbb{R}$가 연속이며 모든 $t > 0$에서 $u(0, t) = \alpha$, $u(\pi, t) = \beta$이고 $[0, \pi]$에서 $u(x, 0) = f(x)$이면, $f(0) = \alpha$이고 $f(\pi) = \beta$이다. 특히 $f(0) \ne 0$이거나 $f(\pi) \ne 0$이면, 초깃값이 $f$이고 $t > 0$에서 끝값이 $0$인 연속함수 $u : S \to \mathbb{R}$는 없다.
:::

:::english
Write points of $\mathbb{R}^2$ as $(x, t)$, put $S = [0, \pi] \times [0, \infty)$ and $S^\circ = (0, \pi) \times (0, \infty)$, and let $f : [0, \pi] \to \mathbb{R}$ be continuous. A function $u : S \to \mathbb{R}$ is the **solution of the Dirichlet problem** with initial value $f$ if it is continuous on $S$, solves $\partial_2 u = \partial_1\partial_1 u$ on $S^\circ$, satisfies $u(0, t) = f(0)$ and $u(\pi, t) = f(\pi)$ for all $t > 0$, and $u(x, 0) = f(x)$ on $[0, \pi]$. It is the **solution of the Neumann problem** if the condition at the ends is replaced by: for every $t > 0$ the function on $[0, \pi]$ with value $u(x, t)$ at $x$ is differentiable at $0$ and $\pi$ with derivative $0$. The coefficients $b_n$, $a_n$ are the real sine and cosine coefficients of continuous functions on $[0, \pi]$.

1. (Dirichlet problem with end values $0$) If $f(0) = f(\pi) = 0$, there is exactly one solution $u$ of the Dirichlet problem, and $u(x, t) = \sum_{n=1}^{\infty} b_n(f)\exp(-n^2t)\sin(nx)$ for $t > 0$.
2. (General Dirichlet problem) There is exactly one solution $u$ of the Dirichlet problem. With $h(x) = f(0) + (f(\pi) - f(0))x/\pi$ we have $u(x, t) = h(x) + \sum_{n=1}^{\infty} b_n(f - h)\exp(-n^2t)\sin(nx)$ for $t > 0$.
3. (Neumann problem) There is exactly one solution $u$ of the Neumann problem, and $u(x, t) = \frac{a_0(f)}{2} + \sum_{n=1}^{\infty} a_n(f)\exp(-n^2t)\cos(nx)$ for $t > 0$. No condition is imposed on the end values of $f$ or on differentiability of $f$ at the ends.
4. (Size, stability, smoothness) Let $u$ be the solution of either problem. (i) $\min f \le u \le \max f$ on $S$. (ii) If $\tilde{u}$ is the solution of the problem of the same kind with initial value $\tilde{f}$ and $|f - \tilde{f}| \le \eta$ on $[0, \pi]$, then $|u - \tilde{u}| \le \eta$ on $S$. (iii) There is a function on $\mathbb{R} \times (0, \infty)$ that agrees with $u$ on $[0, \pi] \times (0, \infty)$, is $m$ times continuously differentiable for every $m$, and solves the heat equation.
5. (Length $\ell$, coefficient $k$) Let $\ell, k > 0$ and let $g : [0, \ell] \to \mathbb{R}$ be continuous. The two problems with $\pi$, $f$ and the equation replaced by $\ell$, $g$ and $\partial_2 w = k\,\partial_1\partial_1 w$ each have exactly one solution $w$, and $w(x, t) = u(\pi x/\ell, k\pi^2t/\ell^2)$ where $u$ is the solution of the problem of the same kind with initial value $f(y) = g(\ell y/\pi)$. For $t > 0$ the Dirichlet solution with $g(0) = g(\ell) = 0$ is the sum over $n \ge 1$ of $B_n\exp(-kn^2\pi^2t/\ell^2)\sin(n\pi x/\ell)$, with $B_n = \frac{2}{\ell}\int_0^\ell g(x)\sin(n\pi x/\ell)\,dx$, and the Neumann solution is $\frac{A_0}{2}$ plus the sum over $n \ge 1$ of $A_n\exp(-kn^2\pi^2t/\ell^2)\cos(n\pi x/\ell)$, with $A_n = \frac{2}{\ell}\int_0^\ell g(x)\cos(n\pi x/\ell)\,dx$.
6. (Initial and boundary values must match) If $u : S \to \mathbb{R}$ is continuous, $u(0, t) = \alpha$ and $u(\pi, t) = \beta$ for all $t > 0$, and $u(x, 0) = f(x)$ on $[0, \pi]$, then $f(0) = \alpha$ and $f(\pi) = \beta$. In particular, if $f(0) \ne 0$ or $f(\pi) \ne 0$, no continuous $u : S \to \mathbb{R}$ has initial value $f$ and end values $0$ for $t > 0$.
:::

## 직관

길이가 $\pi$인 막대의 옆면은 열이 새지 않게 감싸고, 처음 온도 $f$를 알고 있다고 합시다. 그 뒤의 온도를 정하려면 두 끝에서 무슨 일이 있는지 말해야 합니다. 디리클레 문제는 두 끝을 정해진 온도에 붙들어 두는 것이고, 노이만 문제는 두 끝도 막아 열이 드나들지 못하게 하는 것입니다. 열은 온도의 기울기를 따라 흐르므로 끝에서 흐름이 없다는 말은 기울기가 $0$이라는 말입니다.

풀이는 막대를 고리로 바꾸는 것입니다. 끝값이 $0$인 $f$를 홀함수로 $[-\pi, 0]$까지 뒤집어 넓히고 $2\pi$마다 되풀이하면 연속인 주기함수가 됩니다. 고리 위의 문제는 이미 풀었습니다. 처음 온도가 홀이면 해도 언제나 홀이므로, $x = 0$과 $x = \pi$에서 값이 저절로 $0$입니다. 두 끝이 막힌 막대에서는 짝함수로 넓힙니다. 해가 언제나 짝이고 매끄러우므로 $x = 0$과 $x = \pi$에서 기울기가 저절로 $0$입니다.

끝값이 $0$이 아니면 두 끝값을 잇는 일차함수 $h$를 먼저 뺍니다. 일차함수는 시간이 지나도 변하지 않는 해입니다. 막대의 온도는 이 일차함수와, 끝값이 $0$이고 차츰 사라지는 온도의 합입니다.

유일성도 두 문제에서 다릅니다. 디리클레 문제에서는 최대 원리를 바로 쓰면 됩니다. 노이만 문제에서는 옆변에서 값을 모르므로, 해의 차에서 작은 포물선 모양의 함수를 빼서 옆변에 최대점이 생기지 못하게 합니다.

(6)은 처음 온도와 끝의 온도가 서로 맞지 않으면 $S$의 귀퉁이에서 연속일 수 없다는 말입니다. 뜨거운 막대의 끝을 갑자기 얼음에 대는 문제가 그렇습니다. 그런 문제를 다룰 수 없다는 말은 아니고, 귀퉁이에서의 연속을 요구하지 않는 다른 뜻의 해가 필요하다는 말입니다.

## 증명

:::idea
존재는 홀 또는 짝인 주기적 연장을 써서 원 위의 열방정식에서 가져옵니다. 유일성은 최대 원리입니다. 노이만 문제의 유일성에서는 $(x - \pi/2)^2 + 3t$를 $\varepsilon$배 해서 뺍니다.
:::

:::hint
홀인 $2\pi$-주기함수의 $x = \pi$에서의 값은 얼마일까요?
:::

:::hint
노이만 문제의 두 해의 차를 $w$라 하고 $v = w - \varepsilon\bigl((x - \pi/2)^2 + 3t\bigr)$의 최대점을 보세요. $x = 0$에서 $v$의 기울기는 $\varepsilon\pi$입니다.
:::

:::hint
(5)에서는 $\psi(x, t) = (\pi x/\ell, k\pi^2t/\ell^2)$로 변수를 바꾸세요.
:::

:::proof
**1의 증명.** *존재.* [[even-and-odd-functions|짝함수와 홀함수]]의 (6)의 (i)과 (ii)를 $\iota \circ f$에 쓰면, $[0, \pi]$에서 $f$와 같은 연속인 홀 $2\pi$-주기함수가 하나 있다. 그 값은 $f$의 값이거나 그 부호를 바꾼 것이므로 실함수 $F : \mathbb{R} \to \mathbb{R}$로 본다. $F$를 초깃값으로 하는 [[heat-equation-on-the-circle|원 위의 열방정식]]의 해를 $U$라 하고 $u = U|_S$로 두자. (가), (나), (라)는 바로 나온다. 원 위의 열방정식의 (4)에 의해 $U(-x, t) = -U(x, t)$이므로 $U(0, t) = 0$이고, 주기까지 쓰면 $U(\pi, t) = U(-\pi, t) = -U(\pi, t)$이므로 $U(\pi, t) = 0$이다. 곧 (다)가 성립한다. 원 위의 열방정식의 (2)의 계수는, 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (ii)에 의해 $\alpha_n = 0$, $\beta_n = b_n(f)$이다. 이로써 급수의 식을 얻는다.

*유일성.* $u$와 $w$가 둘 다 해라 하고 $T > 0$이라 하자. $[0, \pi] \times [0, T]$에 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (3)을 쓴다. 포물 경계에서 $u = w$이므로 $[0, \pi] \times [0, T]$에서 $u = w$이다. $T$는 아무 양수이다. 이 논법은 $f$의 끝값이 $0$이라는 것을 쓰지 않으므로 (2)의 유일성도 증명한다.

**2의 증명.** $h$는 일차 이하의 다항함수이고 $H(x, t) = h(x)$로 정한 $H$는 $\partial_2 H = 0 = \partial_1\partial_1 H$이므로 $\mathbb{R}^2$에서 열방정식의 해이다. $h(0) = f(0)$, $h(\pi) = f(\pi)$이므로 $f - h$는 끝값이 $0$인 연속함수이다. (1)에서 $f - h$를 초깃값으로 하는 해를 $w$라 하면 $H + w$는 조건 (가), (나), (다), (라)를 만족한다. 유일성은 (1)의 증명에서 보였다.

**3의 증명.** *존재.* 짝함수와 홀함수의 (5)의 (i)과 (ii)에 의해 $[0, \pi]$에서 $f$와 같은 연속인 짝 $2\pi$-주기 실함수 $F$가 있다. $F$를 초깃값으로 하는 원 위의 열방정식의 해를 $U$라 하고 $u = U|_S$로 두자. (가), (나), (라)는 바로 나온다. 원 위의 열방정식의 (2)와 사인 급수와 코사인 급수로 만든 열방정식의 해의 (5)의 (ii)에 의해 $t > 0$에서 $U$는 $\alpha_n = a_n(f)$, $\beta_n = 0$인 급수이고, 같은 항목의 (4)의 (ii)에 의해 $\partial_1 U(0, t) = \partial_1 U(\pi, t) = 0$이다. $x$에서의 값이 $u(x, t)$인 $[0, \pi]$ 위의 함수는 $x$에서의 값이 $U(x, t)$인 $\mathbb{R}$ 위의 함수의 제한이므로, [[derivative|미분계수와 도함수]]의 (2)에 의해 (다′)이 성립한다.

*유일성.* $u_1$, $u_2$가 둘 다 해라 하고 $w = u_1 - u_2$로 두자. $T > 0$, $\varepsilon > 0$이라 하고 $Q = [0, \pi] \times [0, T]$에서
$$
\begin{aligned}
v(x, t) &= w(x, t) \\
&\quad - \varepsilon\Bigl(\Bigl(x - \frac{\pi}{2}\Bigr)^2 + 3t\Bigr)
\end{aligned}
$$
라 하자. $v$는 $Q$에서 연속이고, $0 < x < \pi$, $0 < t < T$에서
$$
\begin{aligned}
&\partial_2 v - \partial_1\partial_1 v \\
&\quad = \partial_2 w - \partial_1\partial_1 w - 3\varepsilon + 2\varepsilon \\
&\quad = -\varepsilon \le 0
\end{aligned}
$$
이다. 최대 원리의 (1)의 (i)에 의해 $Q$의 포물 경계에 $v$의 최대점 $(x_0, t_0)$이 있다.

$t_0 = 0$임을 보인다. $t_0 > 0$이라 하면 $x_0 = 0$이거나 $x_0 = \pi$이다. $x$에서의 값이 $v(x, t_0)$인 $[0, \pi]$ 위의 함수를 $\varphi$라 하면, (다′)에 의해 $\varphi$는 $0$과 $\pi$에서 미분가능하고 $\varphi'(0) = \varepsilon\pi$, $\varphi'(\pi) = -\varepsilon\pi$이다. $x_0 = 0$이면 $0 < x \le \pi$에서 $(\varphi(x) - \varphi(0))/x \le 0$이므로 $\varphi'(0) \le 0$이어서 어긋나고, $x_0 = \pi$이면 $0 \le x < \pi$에서 $(\varphi(x) - \varphi(\pi))/(x - \pi) \ge 0$이므로 $\varphi'(\pi) \ge 0$이어서 어긋난다([[one-sided-derivative|한쪽 미분계수]]의 (3), [[one-sided-limit|한쪽 극한]]의 (5)의 (vi)과 (8)). 따라서 $t_0 = 0$이다.

$w(x_0, 0) = 0$이므로 $v(x_0, 0) \le 0$이고, $Q$의 모든 점에서 $v \le 0$, 곧
$$
\begin{aligned}
w(x, t) &\le \varepsilon\Bigl(\Bigl(x - \frac{\pi}{2}\Bigr)^2 + 3t\Bigr) \\
&\le \varepsilon\Bigl(\frac{\pi^2}{4} + 3T\Bigr)
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $w \le 0$이다. $u_1$과 $u_2$를 바꾸면 $w \ge 0$이므로 $Q$에서 $w = 0$이고, $T$는 아무 양수이다.

**4의 증명.** (i)과 (ii). 디리클레 문제에서는 $T > 0$마다 $[0, \pi] \times [0, T]$에 최대 원리의 (1)과 (3)을 쓴다. 포물 경계에서 $u$의 값은 $f(x)$이거나 $f(0)$이거나 $f(\pi)$이므로 모두 $\min f$와 $\max f$ 사이에 있고, 같은 까닭으로 포물 경계에서 $|u - \tilde{u}| \le \eta$이다. 노이만 문제에서는 $u$가 (3)의 증명의 $U$의 제한이고, 짝인 주기적 연장 $F$의 값은 모두 $f$의 값이므로 $\min F = \min f$, $\max F = \max f$이다. $F$와 $\tilde{f}$의 연장의 차도 모든 점에서 $\eta$ 이하이므로 원 위의 열방정식의 (3)에서 결론을 얻는다.

(iii) (1)과 (3)의 $U$를 $\mathbb{R} \times (0, \infty)$로 제한한 것이 원 위의 열방정식의 (2)에 의해 말한 함수이다. (2)에서는 거기에 $H$를 더한다. $H$와 그 합은 모든 $m$에서 $m$번 연속미분가능하다([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)).

**5의 증명.** $\psi(x, t) = (\pi x/\ell, k\pi^2t/\ell^2)$라 하자. $\psi$는 $[0, \ell] \times [0, \infty)$를 $S$로, $(0, \ell) \times (0, \infty)$를 $S^\circ$로 옮기는 전단사이고, 옆변은 옆변으로, 아랫변은 아랫변으로 옮긴다. [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (3)에서 $x_0 = t_0 = 0$, $\lambda = \pi/\ell$로 두면, 함수 $u : S \to \mathbb{R}$가 (가)와 (나)를 만족하는 것은 정확히 $w = u \circ \psi$가 $[0, \ell] \times [0, \infty)$에서 연속이고 $(0, \ell) \times (0, \infty)$에서 $\partial_2 w = k\,\partial_1\partial_1 w$의 해일 때이다. $f(y) = g(\ell y/\pi)$이므로 (라)와 $w(x, 0) = g(x)$가 서로 같은 말이고, (다)도 그렇다. (다′)은 [[chain-rule|연쇄 법칙]]에 의해 끝에서의 미분계수에 $\pi/\ell \ne 0$이 곱해질 뿐이므로 서로 같은 말이다. 따라서 $w$의 문제의 해는 $u$의 문제의 해와 일대일로 짝지어지고, (2)와 (3)에서 존재와 유일성을 얻는다. 계수는 [[change-of-variables|치환적분]]의 (3)에서 $m = \pi/\ell$로 두면
$$
\begin{aligned}
b_n(f) &= \frac{2}{\pi}\int_0^\pi g\Bigl(\frac{\ell y}{\pi}\Bigr)\sin(ny)\,dy \\
&= \frac{2}{\ell}\int_0^\ell g(x)\sin\frac{n\pi x}{\ell}\,dx \\
&= B_n
\end{aligned}
$$
이고 $a_n(f) = A_n$도 같은 계산이다. (1)과 (3)의 급수에 $\psi$를 넣는다.

**6의 증명.** $t$에서의 값이 $u(0, t)$인 함수는 $[0, \infty)$에서 연속이고 $t > 0$에서 $\alpha$이므로 $f(0) = u(0, 0) = \alpha$이다. $x = \pi$에서도 같다. 둘째 문장은 $\alpha = \beta = 0$일 때의 대우이다.
:::

## 예시와 반례

:::example[처음 온도가 같고 끝의 조건이 다른 두 막대]
$f(x) = \cos x$라 합시다. 두 끝이 막힌 막대의 온도는
$$
u(x, t) = \exp(-t)\cos x
$$
입니다. 두 끝을 처음의 온도 $1$과 $-1$에 붙들어 둔 막대에서는 $h(x) = 1 - 2x/\pi$이고, $f - h$의 사인 계수를 계산하면 홀수 $n$에서는 $0$, $n = 2m$에서는
$$
b_{2m}(f - h) = \frac{2}{\pi m(4m^2 - 1)}
$$
입니다. 그래서 온도는
$$
\begin{aligned}
&1 - \frac{2x}{\pi} \\
&\quad + \sum_{m=1}^{\infty} \frac{2\exp(-4m^2t)}{\pi m(4m^2 - 1)}\sin(2mx)
\end{aligned}
$$
입니다. 앞의 것은 $0$으로, 뒤의 것은 일차함수 $1 - 2x/\pi$로 가까이 갑니다.
:::

:::example[끝에서 기울기가 0 이 아닌 처음 온도]
노이만 문제에서 $f(x) = \sin x$라 합시다. $f'(0) = 1$, $f'(\pi) = -1$이지만 (3)에 의해 해가 있고, 모든 $t > 0$에서 끝의 기울기는 $0$입니다. $a_0(f) = 4/\pi$이므로 해의 상수항은 $2/\pi$입니다. 양 끝이 $0$도였던 막대가 막혀 있으면 가운데의 열이 끝으로 퍼져 끝의 온도가 올라갑니다.
:::

:::counterexample[처음 온도가 1 이고 두 끝이 0 인 막대]
$f = 1$이라 하고 $t > 0$에서 두 끝의 온도를 $0$으로 두려고 하면, (6)에 의해 $S$에서 연속인 함수로는 그럴 수 없습니다. 급수 $\sum_{n=1}^{\infty} b_n(f)\exp(-n^2t)\sin(nx)$는 $t > 0$에서 열방정식의 해이고 끝값이 $0$입니다. 그러나 이 함수를 귀퉁이 $(0, 0)$까지 연속이게 하면서 $t = 0$에서 $1$이 되게 넓힐 수는 없습니다.
:::

## 확인 질문

:::check[막힌 막대의 온도는 오래 지나면 어떻게 되는가?]
$a_0(f)/2 = \frac{1}{\pi}\int_0^\pi f(x)\,dx$, 곧 처음 온도의 평균으로 가까이 갑니다. $|a_n(f)| \le 2\max|f|$이므로, 급수의 꼬리의 어림에서 $N = 0$으로 두면 $t > 0$에서 차가
$$
\frac{2\max|f| \cdot \exp(-t)}{1 - \exp(-t)}
$$
이하입니다. 예를 들어 $f(x) = x$이면 온도는 어디서나 $\pi/2$로 갑니다.
:::

:::check[조건 (다′)을 t = 0 에서도 요구하면 무엇이 달라지는가?]
$t = 0$에서 그 조건은 $f$가 $0$과 $\pi$에서 미분가능하고 미분계수가 $0$이라는 말이 됩니다. 그러면 $f(x) = x$ 같은 처음 온도를 다룰 수 없습니다. (3)은 그런 $f$에서도 해가 있고, $t > 0$이 되자마자 끝의 기울기가 $0$이라고 말합니다.
:::
