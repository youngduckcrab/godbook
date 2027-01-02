---
title: 낮은 차수의 항이 있는 초깃값 문제
title_en: The Cauchy Problem with Lower-Order Terms
aliases: [낮은 차수 항이 있는 파동방정식, 일반 계수의 1차원 초깃값 문제, 감쇠항이 있는 파동방정식의 초깃값 문제, Cauchy problem for hyperbolic equations in two variables, wave equation with lower-order terms]
kind: theorem
field: partial-differential-equations
msc: ["35L15", "35A01", "35A02"]
level: grad
summary: 1차원 파동방정식에 계수가 변하는 일차항과 0차항을 더해도 초깃값 문제의 해가 정확히 하나 있고, 의존 영역은 처음과 같은 삼각형이다. 상수 계수이면 해를 적분 공식으로 적고, 밀도와 탄성이 변하는 줄의 초깃값 문제까지 푼다.
requires: [wave-equation-with-variable-coefficients, travel-time-coordinates, riemann-function, riemann-method, linear-change-of-variables-in-pde, bessel-function, symmetry-of-mixed-partial-derivatives, oriented-integral, change-of-variables, continuity-of-parameter-integral, leibniz-integral-rule, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, chain-rule-for-total-derivative, continuous-partials-imply-differentiable, rules-for-k-times-continuously-differentiable-maps, contraction-mapping, banach-fixed-point-theorem, complete-metric-space, space-of-bounded-functions-is-banach, exponential-function, laws-of-exponential-function]
proof: full
sources:
  - ref: minucci-hyperbolic-equations-and-general-relativity
    loc: "1.5절, 식 (1.60) (p.19), (1.74) (p.23), (1.83) (p.25)"
    checked: original
    note: "특성좌표로 적은 방정식과, 리만 함수로 초깃값 문제의 해를 적는 식이 여기에 있다. 공식 (3)은 그 식을 상수 계수에 쓴 것이다. 존재와 유일성의 증명과 (3)의 계산은 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "2.7.8절 Generalization: damping, 식 (2.61) (p.167)"
    checked: original
    note: "속도에 비례하는 항 b∂u/∂t 를 더한 감쇠 파동방정식과 그 뜻(공기 저항 따위로 줄의 진동이 잦아든다)이 있다. 예시 '마찰이 있는 줄'의 방정식에서 b = 2k 이다. 출처는 이 방정식의 차분식을 세운다."
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절 Stability theory, energy conservation and dispersion 의 끝 (pp.100–101)"
    checked: original
    note: "상수 계수의 낮은 차수의 항이 있는 두 방정식(Telegrapher’s equation, Klein-Gordon equation)에 지수함수 꼴의 파동을 넣어, 앞의 것은 소산형(dissipative), 뒤의 것은 진폭이 보존되는 분산형(dispersive)이라고 나눈다. 앞의 것은 예시 '마찰이 있는 줄'의 방정식이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$c > 0$이고 $Y$는 공집합이 아닌 열린구간, $I$는 점을 둘 이상 갖고 $0$을 원소로 갖는 구간이다.
$$
\begin{aligned}
\mathcal{D} = \{(x, t) :\ &x \in Y,\ t \in I, \\
&[x - c|t|,\ x + c|t|] \subseteq Y\}
\end{aligned}
$$
라 하자. $Y = \mathbb{R}$이면 $\mathcal{D} = \mathbb{R} \times I$이다. $\alpha, \beta, \gamma, h : Y \times I \to \mathbb{R}$는 연속미분가능하고($I$의 끝점에서 $t$에 대한 편도함수는 한쪽 미분계수이다), $f : Y \to \mathbb{R}$는 두 번 연속미분가능, $g : Y \to \mathbb{R}$는 연속미분가능하다. 적분은 [[oriented-integral|방향 있는 적분]]이고, $\partial_t$는 마지막 변수인 시각에 대한 편도함수이다.

방정식
$$
\begin{aligned}
\partial_t\partial_t u &= c^2\,\partial_1\partial_1 u + \alpha\,\partial_1 u \\
&\quad + \beta\,\partial_t u + \gamma u + h
\end{aligned} \qquad (\ast)
$$
에 대하여, 다음을 만족하는 $u : \mathcal{D} \to \mathbb{R}$를 **초깃값이 $f$, $g$인 해**라 한다. $u$는 $\mathcal{D}$에서 연속미분가능하고, $t \ne 0$이고 $t$가 $I$의 끝점이 아닌 점 $(x, t)$의 근처에서 두 번 연속미분가능하며 거기서 $(\ast)$를 만족하고, 모든 $x \in Y$에서 $u(x, 0) = f(x)$, $\partial_t u(x, 0) = g(x)$이다. 다음이 성립한다.

1. (**존재와 유일성**) 초깃값이 $f$, $g$인 해가 정확히 하나 있다. 이 해의 이계 편도함수는 모두 $\mathcal{D}$의 모든 점에서 있고 연속이며, $(\ast)$는 $\mathcal{D}$ 전체에서 성립한다.
2. (**의존 영역**) $(x_0, t_0) \in \mathcal{D}$이고
   $$
   \begin{aligned}
   \Delta = \{&(y, s) : \\
   &s\text{는 }0\text{과 }t_0\text{ 사이}, \\
   &|y - x_0| \le c|t_0 - s|\}
   \end{aligned}
   $$
   라 하자($0$과 $t_0$ 사이에는 두 끝도 넣는다). 계수 $\alpha$, $\beta$, $\gamma$가 같은 두 방정식의 해 $u$, $\tilde{u}$가 있어, 그 $h$가 $\Delta$에서 같고 그 초깃값이 $[x_0 - c|t_0|, x_0 + c|t_0|]$에서 같으면, $\Delta$에서 $u = \tilde{u}$이다.
3. (**상수 계수**) $\alpha$, $\beta$, $\gamma$가 상수이고
   $$
   \begin{aligned}
   \lambda &= \frac{4c^2\gamma - \alpha^2 + c^2\beta^2}{16c^4}, \\
   \mathsf{K}(y, t) &= \exp\Bigl(\frac{\beta t}{2} - \frac{\alpha y}{2c^2}\Bigr) \\
   &\quad \cdot \mathcal{C}_0\bigl(\lambda(c^2t^2 - y^2)\bigr)
   \end{aligned}
   $$
   라 하자. $\mathcal{C}_0$은 [[bessel-function|베셀 함수]]의 함수 $\mathcal{C}_0(w) = \sum_{k=0}^{\infty}w^k/(k!)^2$이고, $\partial_t\mathsf{K}$는 둘째 변수에 대한 편도함수이다. (1)의 해는 $\mathcal{D}$의 모든 점에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \tfrac12 e^{\frac t2(\beta - \frac{\alpha}{c})}f(x - ct) \\
   &\ + \tfrac12 e^{\frac t2(\beta + \frac{\alpha}{c})}f(x + ct) \\
   &\ + \frac{1}{2c}\int_{x-ct}^{x+ct}\bigl[\mathsf{K}(x - y, t) \\
   &\qquad\ \cdot (g - \beta f)(y) \\
   &\qquad\ + \partial_t\mathsf{K}(x - y, t)\,f(y)\bigr]\,dy \\
   &\ + \frac{1}{2c}\int_0^t\Bigl(\int_{x-c(t-s)}^{x+c(t-s)} \\
   &\quad\ \mathsf{K}(x - y, t - s)\,h(y, s)\,dy\Bigr)ds
   \end{aligned}
   $$
   이다.
4. (**일차항을 없애기**) (3)의 설정에서 $u(x, t) = \exp\bigl(\frac{\beta t}{2} - \frac{\alpha x}{2c^2}\bigr)v(x, t)$로 두면, $u$가 $h = 0$인 $(\ast)$를 만족하는 것은 정확히 $v$가
   $$
   \partial_t\partial_t v = c^2\,\partial_1\partial_1 v + 4c^2\lambda\,v
   $$
   를 만족할 때이다. 따라서 $\lambda = 0$이고 $Y = \mathbb{R}$, $h = 0$이면 (3)에서 $\mathcal{C}_0$의 값은 $1$이고 $v$는 파동방정식의 해이다.
5. (**밀도와 탄성이 변하는 줄**) $J$, $\rho$, $p$, $q$, $\tau$는 [[wave-equation-with-variable-coefficients|계수가 변하는 1차원 파동방정식]]의 것이고, $\rho$, $p$가 세 번, $q : J \to \mathbb{R}$와 $h : J \times I \to \mathbb{R}$가 한 번 연속미분가능하다고 하자. $f : J \to \mathbb{R}$는 두 번, $g : J \to \mathbb{R}$는 한 번 연속미분가능하다.
   $$
   \begin{aligned}
   \mathcal{D}_J = \{&(x, t) : x \in J,\ t \in I, \\
   &\tau(x) - |t| \in \tau(J), \\
   &\tau(x) + |t| \in \tau(J)\}
   \end{aligned}
   $$
   라 하면, $\rho\,\partial_t\partial_t u = \partial_1(p\,\partial_1 u) - qu + h$의 초깃값이 $f$, $g$인 해(위의 뜻에서 $\mathcal{D}$를 $\mathcal{D}_J$로, $(\ast)$를 이 방정식으로 바꾼 것) $u : \mathcal{D}_J \to \mathbb{R}$가 정확히 하나 있다. $\tau(J) = \mathbb{R}$이면 $\mathcal{D}_J = J \times I$이다.
:::

:::english
Let $c > 0$, let $Y$ be a nonempty open interval, and let $I$ be an interval with at least two points containing $0$. Put
$$
\begin{aligned}
\mathcal{D} = \{(x, t) :\ &x \in Y,\ t \in I, \\
&[x - c|t|,\ x + c|t|] \subseteq Y\}.
\end{aligned}
$$
If $Y = \mathbb{R}$, then $\mathcal{D} = \mathbb{R} \times I$. Let $\alpha, \beta, \gamma, h : Y \times I \to \mathbb{R}$ be continuously differentiable (at endpoints of $I$ the partial derivative in $t$ is one-sided), $f : Y \to \mathbb{R}$ twice continuously differentiable and $g : Y \to \mathbb{R}$ continuously differentiable. Integrals are oriented integrals, and $\partial_t$ is the partial derivative in the last variable, time.

For the equation
$$
\begin{aligned}
\partial_t\partial_t u &= c^2\,\partial_1\partial_1 u + \alpha\,\partial_1 u \\
&\quad + \beta\,\partial_t u + \gamma u + h
\end{aligned} \qquad (\ast)
$$
a function $u : \mathcal{D} \to \mathbb{R}$ is called a **solution with initial data $f$, $g$** if it is continuously differentiable on $\mathcal{D}$, is twice continuously differentiable and satisfies $(\ast)$ near every point $(x, t)$ with $t \ne 0$ and $t$ not an endpoint of $I$, and $u(x, 0) = f(x)$, $\partial_t u(x, 0) = g(x)$ for all $x \in Y$. The following hold.

1. (**Existence and uniqueness**) There is exactly one solution with initial data $f$, $g$. All its second partial derivatives exist and are continuous at every point of $\mathcal{D}$, and $(\ast)$ holds on all of $\mathcal{D}$.
2. (**Domain of dependence**) Let $(x_0, t_0) \in \mathcal{D}$ and
   $$
   \begin{aligned}
   \Delta = \{&(y, s) : \\
   &s\text{ between }0\text{ and }t_0, \\
   &|y - x_0| \le c|t_0 - s|\}
   \end{aligned}
   $$
   (both ends $0$ and $t_0$ included). Let $u$, $\tilde{u}$ be solutions of two equations with the same coefficients $\alpha$, $\beta$, $\gamma$. If their functions $h$ agree on $\Delta$ and their initial data agree on $[x_0 - c|t_0|, x_0 + c|t_0|]$, then $u = \tilde{u}$ on $\Delta$.
3. (**Constant coefficients**) Let $\alpha$, $\beta$, $\gamma$ be constant and put
   $$
   \begin{aligned}
   \lambda &= \frac{4c^2\gamma - \alpha^2 + c^2\beta^2}{16c^4}, \\
   \mathsf{K}(y, t) &= \exp\Bigl(\frac{\beta t}{2} - \frac{\alpha y}{2c^2}\Bigr) \\
   &\quad \cdot \mathcal{C}_0\bigl(\lambda(c^2t^2 - y^2)\bigr).
   \end{aligned}
   $$
   Here $\mathcal{C}_0(w) = \sum_{k=0}^{\infty}w^k/(k!)^2$ is the function in the entry on Bessel functions, and $\partial_t\mathsf{K}$ is the partial derivative in the second variable. At every point of $\mathcal{D}$ the solution in (1) is
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \tfrac12 e^{\frac t2(\beta - \frac{\alpha}{c})}f(x - ct) \\
   &\ + \tfrac12 e^{\frac t2(\beta + \frac{\alpha}{c})}f(x + ct) \\
   &\ + \frac{1}{2c}\int_{x-ct}^{x+ct}\bigl[\mathsf{K}(x - y, t) \\
   &\qquad\ \cdot (g - \beta f)(y) \\
   &\qquad\ + \partial_t\mathsf{K}(x - y, t)\,f(y)\bigr]\,dy \\
   &\ + \frac{1}{2c}\int_0^t\Bigl(\int_{x-c(t-s)}^{x+c(t-s)} \\
   &\quad\ \mathsf{K}(x - y, t - s)\,h(y, s)\,dy\Bigr)ds.
   \end{aligned}
   $$
4. (**Removing the first-order terms**) In the setting of (3) put $u(x, t) = \exp\bigl(\frac{\beta t}{2} - \frac{\alpha x}{2c^2}\bigr)v(x, t)$. Then $u$ satisfies $(\ast)$ with $h = 0$ if and only if $v$ satisfies
   $$
   \partial_t\partial_t v = c^2\,\partial_1\partial_1 v + 4c^2\lambda\,v.
   $$
   Hence if $\lambda = 0$, $Y = \mathbb{R}$ and $h = 0$, the value of $\mathcal{C}_0$ in (3) is $1$ and $v$ solves the wave equation.
5. (**Strings of variable density and elasticity**) Let $J$, $\rho$, $p$, $q$, $\tau$ be as in the entry on the one-dimensional wave equation with variable coefficients, with $\rho$, $p$ three times and $q : J \to \mathbb{R}$, $h : J \times I \to \mathbb{R}$ once continuously differentiable. Let $f : J \to \mathbb{R}$ be twice and $g : J \to \mathbb{R}$ once continuously differentiable. Put
   $$
   \begin{aligned}
   \mathcal{D}_J = \{&(x, t) : x \in J,\ t \in I, \\
   &\tau(x) - |t| \in \tau(J), \\
   &\tau(x) + |t| \in \tau(J)\}.
   \end{aligned}
   $$
   Then $\rho\,\partial_t\partial_t u = \partial_1(p\,\partial_1 u) - qu + h$ has exactly one solution $u : \mathcal{D}_J \to \mathbb{R}$ with initial data $f$, $g$ (in the sense above, with $\mathcal{D}$ replaced by $\mathcal{D}_J$ and $(\ast)$ by this equation). If $\tau(J) = \mathbb{R}$, then $\mathcal{D}_J = J \times I$.
:::

## 직관

파동이 얼마나 빨리 퍼지는지는 이계도함수의 항이 정합니다. 마찰이나 복원력 같은 낮은 차수의 항은 파동이 지나가면서 조금씩 커지거나 작아지게 하고 지나간 자리에 꼬리를 남길 수 있지만, 더 빨리 가게 하지는 못합니다. (2)가 이 말입니다.

증명의 생각은 구르사 문제와 같습니다. 특성좌표에서 $\kappa = \partial_1\partial_2 w$를 미지수로 놓으면 나머지가 모두 $\kappa$의 적분이 됩니다. 이번에는 적분이 두 특성선 대신 초기 직선에서 출발합니다.

(3)의 공식은 세 부분으로 읽습니다. 처음 두 항은 특성선을 따라 온 처음 모양이고, 지수는 오는 동안의 늘고 줄음입니다. 선분 위의 적분은 중간 자리에서 출발한 영향, 곧 꼬리입니다. 마지막 항은 삼각형 안에서 계속 더해진 힘 $h$의 영향입니다.

## 증명

:::idea
특성좌표로 옮기면 방정식은 $\mathsf{L}w = H$가 된다. $\kappa = \partial_1\partial_2 w$에 대한 고정점 방정식을 콤팩트한 띠에서 풀고, 유일성으로 이어 붙인다. 상수 계수의 공식은 리만의 방법에서 나온다.
:::

:::hint
$\xi = \eta$ 위에서 $w = f$, $\partial_1 w = \frac12(f' + g/c)$, $\partial_2 w = \frac12(f' - g/c)$이다. 두 편도함수의 합은 $f'$이다.
:::

:::hint
두 번 연속미분가능함을 보일 때는 $r = \partial_1 w$를 $\eta$에 대한 일계 선형 방정식의 해로 적고 그 공식을 $\xi$로 미분한다.
:::

:::proof
**특성좌표.** $u(x, t) = w(x + ct, x - ct)$로 둔다. 점 $(\xi, \eta)$는 $x = \frac12(\xi + \eta)$, $t = (\xi - \eta)/(2c)$에 해당하고, $(x, t) \in \mathcal{D}$인 것은 정확히
$$
\xi, \eta \in Y, \qquad \frac{\xi - \eta}{2c} \in I
$$
일 때이다. 이런 $(\xi, \eta)$의 집합을 $D$라 하자. $\partial_1 u = \partial_1 w + \partial_2 w$, $\partial_t u = c(\partial_1 w - \partial_2 w)$이고 $u$가 두 번 연속미분가능한 곳에서 $\partial_t\partial_t u - c^2\,\partial_1\partial_1 u = -4c^2\,\partial_1\partial_2 w$이므로 $(\ast)$는
$$
\begin{aligned}
&\partial_1\partial_2 w + a\,\partial_1 w \\
&\quad + b\,\partial_2 w + qw = H, \\
&a = \frac{\alpha + c\beta}{4c^2}, \quad b = \frac{\alpha - c\beta}{4c^2}, \\
&q = \frac{\gamma}{4c^2}, \quad H = -\frac{h}{4c^2}
\end{aligned} \qquad (1)
$$
와 같다($\alpha$, $\beta$, $\gamma$, $h$는 대응하는 $(x, t)$에서의 값이다). 초깃값은 $s \in Y$에서
$$
\begin{aligned}
&w(s, s) = f(s), \\
&\partial_1 w(s, s) = r_0(s) \\
&\quad = \tfrac12\bigl(f'(s) + g(s)/c\bigr), \\
&\partial_2 w(s, s) = s_0(s) \\
&\quad = \tfrac12\bigl(f'(s) - g(s)/c\bigr)
\end{aligned} \qquad (2)
$$
와 같다. $r_0$, $s_0$은 연속미분가능하고 $r_0 + s_0 = f'$이다.

**(2)와 유일성.** $w$를 두 해의 차에 대응하는 함수라 하자. $t_0 > 0$이라 하고 $(x_0, t_0)$에 대응하는 점을 $(\xi_0, \eta_0)$이라 하면, $\Delta$는 $\{\eta_0 \le \eta \le \xi \le \xi_0\}$에 대응한다. 그 안의 $(\xi_0, \eta_0)$이 아닌 점에서는 $t < t_0$이므로 $\xi > \eta$이면 $w$가 근처에서 두 번 연속미분가능하고 $H = 0$인 (1)을 만족하며, 대각선 위에서 $w = \partial_1 w = \partial_2 w = 0$이다.

$\Delta$에서 $|a|$, $|b|$, $|q|$가 $M$ 이하라 하고 $\mu = 3M + 2$,
$$
\begin{aligned}
N = \max_{\Delta}\ &e^{-\mu(\xi - \eta)} \\
&\cdot \max\{|w|, |\partial_1 w|, |\partial_2 w|\}
\end{aligned}
$$
이라 하자. $(\xi_0, \eta_0)$이 아닌 $(\xi, \eta)$와 $\eta < \eta' < \xi$에서 $|\partial_2\partial_1 w(\xi, \eta')| \le 3MNe^{\mu(\xi - \eta')}$이고 $\partial_1 w$는 $\eta' = \xi$까지 연속이므로
$$
\begin{aligned}
|\partial_1 w(\xi, \eta)| &\le \int_\eta^{\xi}3MNe^{\mu(\xi - \eta')}\,d\eta' \\
&\le \frac{3M}{\mu}Ne^{\mu(\xi - \eta)}
\end{aligned}
$$
이다. $\partial_2 w$는 $\xi$에 대해 적분하여 같은 어림을 얻고, $w(\xi, \eta) = -\int_\eta^{\xi}\partial_2 w(\xi, \eta')\,d\eta'$이므로 $|w| \le Ne^{\mu(\xi - \eta)}/\mu$이다. 연속에 의해 $(\xi_0, \eta_0)$에서도 같다. 그래서 $N \le \frac{3M + 1}{\mu}N$이고 $N = 0$이다. $t_0 < 0$이면 $\xi$와 $\eta$의 구실을 바꾸고, $t_0 = 0$이면 $\Delta$는 한 점이다. 이것이 (2)이고, 모든 $(x_0, t_0) \in \mathcal{D}$에 쓰면 (1)의 유일성이다.

**존재: 계수를 열린구간으로 늘이기.** $I$가 끝점 $T$를 원소로 가지면, $\theta \in \{\alpha, \beta, \gamma, h\}$를 $T$ 너머의 가까운 $t$에서 $2\theta(x, T) - \theta(x, 2T - t)$로 늘인다. $t = T$에서 값과 두 편도함수가 이어지므로 늘인 함수도 연속미분가능하다. 다른 끝점에서도 그렇게 하면 $I$를 품는 열린구간 $\tilde{I}$가 있어 네 함수가 $Y \times \tilde{I}$의 연속미분가능한 함수로 늘어난다. $\tilde{I}$에서 얻은 해를 $\mathcal{D}$로 제한하면 되므로 $I$가 열린구간이라 해도 된다.

**존재: 콤팩트한 띠에서.** $Y$의 점 $y_1 < y_2$와 $I$의 점 $t_1 < 0 < t_2$를 잡고
$$
\begin{aligned}
D' = \Bigl\{(\xi, \eta) :\ &\xi, \eta \in [y_1, y_2], \\
&t_1 \le \frac{\xi - \eta}{2c} \le t_2\Bigr\}
\end{aligned}
$$
라 하자. $D'$은 콤팩트이고 $(\xi, \eta) \in D'$이면 두 점 $(\xi, \eta)$, $(\xi, \xi)$를 잇는 선분과 $(\xi, \eta)$, $(\eta, \eta)$를 잇는 선분이 $D'$에 들어간다. $\kappa \in C(D')$에 대하여
$$
\begin{aligned}
&r(\xi, \eta) \\
&\quad = r_0(\xi) + \int_\xi^{\eta}\kappa(\xi, \eta')\,d\eta', \\
&\sigma(\xi, \eta) \\
&\quad = s_0(\eta) + \int_\eta^{\xi}\kappa(\xi', \eta)\,d\xi', \\
&w(\xi, \eta) \\
&\quad = f(\xi) + \int_\xi^{\eta}\sigma(\xi, \eta')\,d\eta'
\end{aligned} \qquad (3)
$$
라 하자. $\eta' = \xi + \theta(\eta - \xi)$로 바꾸면 $[0, 1]$ 위의 매개변수 적분이 되므로 셋 모두 $D'$에서 연속이다. $\partial_2 r = \kappa$, $\partial_1\sigma = \kappa$, $\partial_2 w = \sigma$이고, [[leibniz-integral-rule|라이프니츠 적분 규칙]]과 연쇄법칙에 의해
$$
\begin{aligned}
\partial_1 w(\xi, \eta) &= f'(\xi) - \sigma(\xi, \xi) \\
&\quad + \int_\xi^{\eta}\kappa(\xi, \eta')\,d\eta' \\
&= r(\xi, \eta)
\end{aligned}
$$
이다. $\sigma(\xi, \xi) = s_0(\xi)$, $f' - s_0 = r_0$을 썼다. 그러므로 $w$는 (2)를 만족하고 $\partial_1\partial_2 w = \partial_2\partial_1 w = \kappa$이다. $w$가 (1)을 만족하는 것은 정확히 $\kappa$가
$$
\mathsf{T}\kappa = H - ar - b\sigma - qw
$$
의 고정점일 때이다.

$D'$에서 $|a|, |b|, |q| \le M$이고 $\mu = 6M + 1$이라 하자. $C(D')$에 노름 $\max_{D'}e^{-\mu|\xi - \eta|}|\kappa|$를 준다. 최댓값 노름과 서로 상수배로 눌리므로 완비이다([[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (4), [[complete-metric-space|완비 거리공간]]의 (5)). $\kappa$와 $\tilde{\kappa}$의 차의 노름이 $N$이면 $r$과 $\sigma$의 차는 $Ne^{\mu|\xi - \eta|}/\mu$ 이하이고 $w$의 차는 $Ne^{\mu|\xi - \eta|}/\mu^2$ 이하이다. 따라서 $\mathsf{T}$는 축소 상수가 $M(2/\mu + 1/\mu^2) \le \frac12$인 [[contraction-mapping|축소 사상]]이고, [[banach-fixed-point-theorem|바나흐 고정점 정리]]의 (2)에 의해 고정점 $\kappa$가 있다.

**존재: 두 번 연속미분가능.** 이 $\kappa$의 $w$가 $D'$의 안쪽에서 두 번 연속미분가능함을 보인다. $r$은 $\partial_2 r + ar = m$, $m = H - b\sigma - qw$, $r(\xi, \xi) = r_0(\xi)$를 만족하므로 $A(\xi, \eta) = \int_\xi^{\eta}a(\xi, \eta')\,d\eta'$라 하면
$$
\begin{aligned}
&r(\xi, \eta) = e^{-A(\xi, \eta)}\Bigl(r_0(\xi) \\
&\quad + \int_\xi^{\eta}e^{A(\xi, \eta')}m(\xi, \eta')\,d\eta'\Bigr)
\end{aligned}
$$
이다. $a$, $b$, $q$, $H$는 연속미분가능하고 $\partial_1\sigma = \kappa$, $\partial_1 w = r$은 연속이므로 $\partial_1 a$, $\partial_1 m$이 있고 연속이다. 그래서 $\partial_1 A = -a(\xi, \xi) + \int_\xi^{\eta}\partial_1 a\,d\eta'$이 연속이고, 같은 규칙으로 $\partial_1 r = \partial_1\partial_1 w$도 있고 연속이다. $\sigma$에 대해서도 두 변수의 구실을 바꾸면 $\partial_2\partial_2 w$가 있고 연속이다.

**존재: 이어 붙이기.** $D$의 모든 점은 어떤 $D'$의 안쪽에 있다($I$와 $Y$가 열린구간이다). $D'$마다 위에서 얻은 $w$를 $w_{D'}$이라 하자. 두 띠 $D' \subseteq D''$에서 $w_{D''}$을 $D'$으로 제한한 것과 $w_{D'}$은 같은 초깃값을 가지고 같은 (1)을 만족하므로, 위의 유일성의 계산에 의해 같다. 두 띠는 늘 더 큰 띠에 함께 들어가므로 모든 $w_{D'}$은 겹치는 곳에서 같고, 하나의 $w : D \to \mathbb{R}$를 이룬다. $u(x, t) = w(x + ct, x - ct)$는 $\mathcal{D}$에서 두 번 연속미분가능하고 $(\ast)$와 초깃값의 조건을 만족한다. 이것으로 (1)이 증명되었다.

**(3).** 앞에서처럼 $I$가 열린구간이라 해도 된다. $t = 0$이면 두 쪽 모두 $f(x)$이다. $t > 0$이라 하고 $\xi_0 = x + ct$, $\eta_0 = x - ct$, $P = (\xi_0, \eta_0)$으로 둔다. (1)의 해에 대응하는 $w$는 [[riemann-method|리만의 방법]]의 삼각형을 품는 열린집합에서 두 번 연속미분가능하다. (1)식의 상수 $a$, $b$, $q$에 대하여 $z = R(\cdot; P)$는 [[riemann-function|리만 함수]]의 (5)의 것이다. $\xi = y + cs$, $\eta = y - cs$이면
$$
\begin{aligned}
&b(\xi - \xi_0) + a(\eta - \eta_0) \\
&\quad = (a + b)(y - x) \\
&\qquad + c(a - b)(t - s) \\
&\quad = -\frac{\alpha(x - y)}{2c^2} + \frac{\beta(t - s)}{2}, \\
&(\xi_0 - \xi)(\eta_0 - \eta) \\
&\quad = (x - y)^2 - c^2(t - s)^2
\end{aligned}
$$
이고 $q - ab = \lambda$이므로 $z(y + cs, y - cs) = \mathsf{K}(x - y, t - s)$이다.

리만의 방법의 $(\ast)$의 각 항을 본다. 삼각형의 두 꼭짓점 $(\eta_0, \eta_0)$, $(\xi_0, \xi_0)$은 $s = 0$, $y = x \mp ct$이고, 거기서 $\mathcal{C}_0$의 인수는 $0$이므로 $z$의 값은 각각 $e^{\frac t2(\beta - \frac{\alpha}{c})}$, $e^{\frac t2(\beta + \frac{\alpha}{c})}$이다. 대각선 위에서는 $\partial_1 w - \partial_2 w = g/c$이고, $z$를 $s$로 미분한 것이 $c(\partial_1 z - \partial_2 z)$이므로 $\partial_1 z - \partial_2 z = -\frac1c\,\partial_t\mathsf{K}(x - y, t)$이며, $b - a = -\beta/(2c)$이다. 따라서
$$
\begin{aligned}
D(y) &= \frac{1}{2c}\bigl(\mathsf{K}(x - y, t)(g - \beta f)(y) \\
&\qquad + \partial_t\mathsf{K}(x - y, t)f(y)\bigr)
\end{aligned}
$$
이다. 마지막 항에서는 $\mathsf{L}w = H = -h/(4c^2)$이므로 $F = zh$의 삼각형 위의 적분의 $1/(4c^2)$배를 계산한다. 안쪽 적분에서 $\eta = \xi - 2cs$로 바꾸면
$$
\begin{aligned}
&\int_{\eta_0}^{\xi_0}\Bigl(\int_{\eta_0}^{\xi}F\,d\eta\Bigr)d\xi \\
&= 2c\int_{\eta_0}^{\xi_0}\Bigl(\int_0^{(\xi - \eta_0)/(2c)} \\
&\qquad\quad F(\xi, \xi - 2cs)\,ds\Bigr)d\xi
\end{aligned}
$$
이다. $s$ 대신 $\eta_0 + 2cs$를 변수로 쓰면 이것도 같은 삼각형 위의 적분이므로 리만의 방법의 $(\ast\ast)$로 순서를 바꿀 수 있고
$$
2c\int_0^t\Bigl(\int_{\eta_0 + 2cs}^{\xi_0}F(\xi, \xi - 2cs)\,d\xi\Bigr)ds
$$
가 된다. $\xi = y + cs$로 바꾸면 $y$는 $x - c(t - s)$에서 $x + c(t - s)$까지 움직이고 $F$의 점은 $(y + cs, y - cs)$이다. $\frac{2c}{4c^2} = \frac{1}{2c}$이므로 마지막 항을 얻는다.

$t < 0$이면 $\tilde{u}(x, t) = u(x, -t)$를 쓴다. $\tilde{u}$는 $\beta$, $g$, $h(x, t)$를 $-\beta$, $-g$, $h(x, -t)$로 바꾼 문제의 해이고, 그 문제의 $\mathsf{K}$는 $\mathsf{K}(y, -t)$이다. $-t > 0$에서 얻은 식을 옮기면, 처음 두 항은 서로 자리를 바꾸고, 두 적분에서는 적분의 방향이 뒤집힌 것과 피적분함수의 부호가 맞아 같은 식이 된다.

**(4).** $E = \exp\bigl(\frac{\beta t}{2} - \frac{\alpha x}{2c^2}\bigr)$이라 하자. $u = Ev$에서
$$
\begin{aligned}
&\partial_t\partial_t u - \beta\,\partial_t u \\
&\quad = E\Bigl(\partial_t\partial_t v - \frac{\beta^2}{4}v\Bigr), \\
&c^2\,\partial_1\partial_1 u + \alpha\,\partial_1 u \\
&\quad = E\Bigl(c^2\,\partial_1\partial_1 v - \frac{\alpha^2}{4c^2}v\Bigr)
\end{aligned}
$$
이다. 그래서 방정식은 $\partial_t\partial_t v = c^2\,\partial_1\partial_1 v + \bigl(\gamma + \frac{\beta^2}{4} - \frac{\alpha^2}{4c^2}\bigr)v$와 같고 괄호 안은 $4c^2\lambda$이다. $\lambda = 0$이면 $\mathcal{C}_0(0) = 1$이다.

**(5).** $Y = \tau(J)$라 하고 [[travel-time-coordinates|주행 시간 좌표]]의 $X$, $s$, $Q$를 쓴다. $\rho$, $p$가 세 번 연속미분가능하므로 $c = \sqrt{p/\rho}$와 $\tau$, $X$, $s$도 세 번 연속미분가능하고, $Q$와 $y$, $t$의 함수 $\frac{s(y)}{\rho(X(y))}h(X(y), t)$는 연속미분가능하다. $v(y, t) = s(y)u(X(y), t)$로 두면 $\mathcal{D}_J$는 속도 $1$의 $\mathcal{D}$에 대응하고, $X$와 $s$가 두 번 연속미분가능하며 $s > 0$이므로 연속미분가능과 두 번 연속미분가능은 두 쪽에서 같다. 주행 시간 좌표의 (1)에 의해 $u$가 방정식을 만족하는 것은 정확히 $v$가
$$
\begin{aligned}
\partial_t\partial_t v &= \partial_1\partial_1 v - Qv \\
&\quad + \frac{s(y)}{\rho(X(y))}h(X(y), t)
\end{aligned}
$$
를 만족할 때이고, 초깃값은 $s\cdot(f \circ X)$, $s\cdot(g \circ X)$로 바뀐다. 이것들은 각각 두 번, 한 번 연속미분가능하므로 (1)을 쓰면 된다.
:::

## 예시와 반례

:::example[마찰이 있는 줄]
$\alpha = \gamma = h = 0$이고 $\beta = -2k$, $k > 0$이면 방정식은 $\partial_t\partial_t u + 2k\,\partial_t u = c^2\,\partial_1\partial_1 u$입니다. $\lambda = k^2/(4c^2) > 0$이고 (4)에 의해 $u = e^{-kt}v$, $\partial_t\partial_t v = c^2\,\partial_1\partial_1 v + k^2v$입니다. 특성선을 따라 온 두 항 $\frac12e^{-kt}f(x \mp ct)$는 같은 빠르기 $c$로 가면서 줄어듭니다. $f = 0$, $g = 1$이면 해는 $x$에 따르지 않는 $(1 - e^{-2kt})/(2k)$이고, $t$가 커지면 $0$이 아니라 $1/(2k)$로 갑니다. 줄이 마찰로 멈출 때까지 움직인 거리입니다.
:::

:::example[바람이 부는 것처럼 보이는 항]
$\alpha \ne 0$이고 $\beta = \gamma = h = 0$이면 오른쪽에서 온 모양 $f(x + ct)$에는 $e^{\alpha t/(2c)}$, 왼쪽에서 온 모양 $f(x - ct)$에는 $e^{-\alpha t/(2c)}$가 곱해집니다. 한쪽으로 가는 파동은 커지고 다른 쪽으로 가는 파동은 작아지지만, 두 파동의 빠르기는 여전히 $c$입니다. 속도를 바꾸는 것은 이계도함수의 계수뿐입니다.
:::

:::counterexample[모양을 바꾸지 않는 전파]
$\lambda \ne 0$이면 처음 값의 받침이 지나간 뒤에도 값이 계속 변할 수 있습니다. $\alpha = \beta = h = 0$, $\gamma > 0$, $f = 0$이고 $g \ge 0$이 $[-1, 1]$ 밖에서 $0$인 영함수 아닌 함수라 합시다. $|x| < ct - 1$이면 $u(x, t) = \frac{1}{2c}\int_{-1}^{1}\mathcal{C}_0\bigl(\lambda(c^2t^2 - (x - y)^2)\bigr)g(y)\,dy$이고, $\mathcal{C}_0$은 $0$ 이상의 수에서 순증가하므로 $t$가 커질수록 커집니다. $\gamma = 0$이면 같은 곳에서 상수 $\frac{1}{2c}\int_{-1}^{1}g$입니다.
:::

## 확인 질문

:::check[$Y = (0, 1)$, $c = 1$이고 $I$가 $0$ 이상인 실수 전체일 때 $\mathcal{D}$는 어떤 모양입니까? 그 밖에서는 왜 해를 말하지 않습니까?]
$0 < x - t$이고 $x + t < 1$인 $t \ge 0$의 점, 곧 밑변이 $(0, 1)$이고 꼭대기가 $(\frac12, \frac12)$인 삼각형입니다(밑변은 들어가고 빗변은 빠집니다). 그 밖의 점에서는 과거로 그은 특성선이 $x = 0$이나 $x = 1$에 먼저 닿습니다. 거기서 들어오는 파동을 정하려면 경계 조건이 더 있어야 하고, 초깃값만으로는 값이 하나로 정해지지 않습니다.
:::

:::check[$f$가 연속미분가능하지만 두 번 미분가능하지 않으면 (1)은 왜 그대로 쓸 수 없습니까?]
해의 이계도함수가 특성선을 따라 $f''$의 영향을 그대로 받기 때문입니다. 낮은 차수의 항이 없는 $u(x, t) = \frac12(f(x - ct) + f(x + ct))$만 보아도, $f$가 두 번 미분가능하지 않은 점 $x_1$이 하나뿐이면 $t \ne 0$인 직선 $x - ct = x_1$ 위의 점에서 $\partial_1\partial_1 u$가 없습니다. 이런 함수도 해라고 부르려면 해의 뜻을 넓혀야 합니다.
:::
