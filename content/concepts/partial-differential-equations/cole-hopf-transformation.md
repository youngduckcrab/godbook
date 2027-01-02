---
title: 콜–호프 변환
title_en: The Cole–Hopf Transformation
aliases: [콜-호프 변환, 호프–콜 변환, 점성 버거스 방정식의 풀이, 콜–호프 해, Cole-Hopf transformation, Hopf-Cole transformation, viscous Burgers equation]
kind: method
field: partial-differential-equations
msc: ["35K55", "35K05", "35L65"]
level: grad
summary: 점성을 넣은 버거스 방정식은 미지함수를 로그의 도함수로 적으면 열방정식으로 바뀐다. 초깃값을 적분해 지수를 씌우고 열핵으로 적분한 뒤 되돌리면 해의 공식을 얻는다. 해는 초깃값의 범위를 벗어나지 않고, 오르는 기울기가 시각에 반비례하여 눌리며, 연속이고 유계인 초깃값에서는 유계인 해가 이것뿐이다.
requires: [heat-kernel, initial-value-problem-for-the-heat-equation, tychonoff-uniqueness-theorem, error-function-and-step-data, k-times-continuously-differentiable, symmetry-of-mixed-partial-derivatives, partial-derivatives-of-improper-parameter-integrals, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, integrable-functions-continuous-in-time, mean-value-theorem, continuous-on-compact-is-uniformly-continuous, hyperbolic-tangent-and-inverses]
sources:
  - ref: bec-khanin-burgers-turbulence
    loc: "1절, 식 (1.4) (p.3), 2.1절, 식 (2.2)–(2.4) (p.4)"
    checked: original
    note: "출처는 여러 차원에서 바깥 힘이 있을 때 퍼텐셜에 로그를 써서 방정식을 선형으로 바꾸고 파인만–카츠 공식으로 적는다. 부호의 약속이 달라 지수의 부호가 반대이다. 이 항목은 바깥 힘이 없는 일차원에서 열핵 적분으로 적고, 성질 (가)–(바)의 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\nu > 0$이다. $E_T$, $G_T$와 상자마다 적분가능하다는 말은 [[integrable-functions-continuous-in-time|시각에 이어지는 유계함수]]의 것이다. 방정식
$$
\partial_2u + u\,\partial_1u = \nu\,\partial_1\partial_1u
$$
를 **점성 버거스 방정식**이라 하고 $\nu$를 **점성**이라 한다. 열린집합 $O \subseteq \mathbb{R}^2$에서 $u$가 이 방정식의 해라는 것은 $u$가 [[k-times-continuously-differentiable|두 번 연속미분가능]]하고 모든 점에서 등식이 성립한다는 뜻이다.

**쓸 수 있는 때.** 방정식이 점성 버거스 방정식이거나 (바)로 그것이 되고, 초깃값 $f : \mathbb{R} \to \mathbb{R}$가 유계이고 상자마다 적분가능할 때이다.

**절차.**

1. (적분) $h(y) = \int_0^y f$를 구한다.
2. (지수) 열방정식의 초깃값 $\exp(-h(y)/(2\nu))$를 만든다.
3. (열방정식) 열핵으로 적분한다. $t > 0$에서
   $$
   \begin{gathered}
   \mathsf{G}(x, t, y) = \frac{(x - y)^2}{2t} + h(y), \\
   \varphi^\nu(x, t) = \int_{-\infty}^{\infty} \frac{e^{-\mathsf{G}(x, t, y)/(2\nu)}}{\sqrt{4\pi\nu t}}\,dy
   \end{gathered}
   $$
   이다.
4. (되돌리기) $u^\nu = -2\nu\,\partial_1\varphi^\nu/\varphi^\nu$, 곧
   $$
   \begin{aligned}
   &u^\nu(x, t) \\
   &\ = \frac{\displaystyle\int_{-\infty}^{\infty} \frac{x - y}{t}\,e^{-\mathsf{G}(x, t, y)/(2\nu)}\,dy}{\displaystyle\int_{-\infty}^{\infty} e^{-\mathsf{G}(x, t, y)/(2\nu)}\,dy}
   \end{aligned}
   $$
   를 계산한다. $u^\nu(x, 0) = f(x)$, $\varphi^\nu(x, 0) = \exp(-h(x)/(2\nu))$로 둔다.

$u^\nu : E_\infty \to \mathbb{R}$를 점성이 $\nu$이고 초깃값이 $f$인 **콜–호프 해**라 부르기로 한다.

**안 되는 때.** 일차식도 이차식도 아닌 유량함수에서는 이 변환이 방정식을 선형으로 바꾸지 못한다. 일차식이면 방정식이 이미 선형이다. $\nu = 0$에도 쓸 수 없다.

이 방법은 다음 성질을 가진다.

- (가) (변환) $O \subseteq \mathbb{R}^2$가 열린집합이고 $\varphi : O \to \mathbb{R}$가 양수 값을 가지며 세 번 연속미분가능하다고 하자. $\psi = -2\nu\ln\varphi$, $u = \partial_1\psi = -2\nu\,\partial_1\varphi/\varphi$로 둔다. $O$에서 $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$인 것은 정확히 $O$에서
  $$
  \partial_2\psi + \tfrac12(\partial_1\psi)^2 = \nu\,\partial_1\partial_1\psi
  $$
  일 때이고, 이때 $u$는 점성 버거스 방정식의 해이다.
- (나) (공식은 해이다) $\varphi^\nu$는 $E_\infty$에서 연속이고 양수 값을 가지며, $G_\infty$에서 모든 자연수 $m$에 대하여 $m$번 연속미분가능하고 $\partial_2\varphi^\nu = \nu\,\partial_1\partial_1\varphi^\nu$이다. 따라서 $u^\nu$는 $G_\infty$에서 점성 버거스 방정식의 해이다.
- (다) (크기와 기울기) 모든 $y$에서 $\alpha \le f(y) \le \beta$이면 $E_\infty$에서 $\alpha \le u^\nu \le \beta$이다. $t > 0$이면 모든 $x$에서
  $$
  \partial_1u^\nu(x, t) \le \frac1t
  $$
  이다.
- (라) (초깃값) $f$가 $x_0$에서 연속이면 $(x, t)$가 $E_\infty$에서 $(x_0, 0)$으로 갈 때 $u^\nu(x, t) \to f(x_0)$이다. $f$의 연속에 상관없이, 모든 $a < b$에서 $t \to 0$일 때
  $$
  \int_a^b u^\nu(x, t)\,dx \to \int_a^b f
  $$
  이다.
- (마) (유일성) $0 < T \le \infty$이고 $f$가 유계인 연속함수라 하자. $v : E_T \to \mathbb{R}$가 유계이고 연속이며, $G_T$에서 점성 버거스 방정식의 해이고 모든 $x$에서 $v(x, 0) = f(x)$이면, $E_T$에서 $v = u^\nu$이다.
- (바) (이차식인 유량함수) $F(s) = As^2 + Bs + C$이고 $A \ne 0$이라 하자. 두 번 연속미분가능한 $z$가 $\partial_2z + \partial_1(F(z)) = \nu\,\partial_1\partial_1z$를 만족하는 것은 정확히 $u = 2Az + B$가 점성 버거스 방정식의 해일 때이다.
:::

:::english
Let $\nu > 0$. $E_T$, $G_T$ and integrability on every box are those of the item on bounded functions continuous in time. The equation $\partial_2u + u\,\partial_1u = \nu\,\partial_1\partial_1u$ is called the **viscous Burgers equation** and $\nu$ the **viscosity**. A solution on an open set $O \subseteq \mathbb{R}^2$ is a twice continuously differentiable $u$ satisfying the equation at every point.

**When it applies.** The equation is the viscous Burgers equation or is reduced to it by (f), and the initial value $f : \mathbb{R} \to \mathbb{R}$ is bounded and integrable on every box.

**Procedure.**

1. (Integrate) Find $h(y) = \int_0^y f$.
2. (Exponentiate) Form the initial value $\exp(-h(y)/(2\nu))$ for the heat equation.
3. (Heat equation) Integrate against the heat kernel: for $t > 0$, $\mathsf{G}(x, t, y) = \frac{(x - y)^2}{2t} + h(y)$ and $\varphi^\nu(x, t) = \frac{1}{\sqrt{4\pi\nu t}}\int_{-\infty}^{\infty} e^{-\mathsf{G}(x, t, y)/(2\nu)}\,dy$.
4. (Return) Compute $u^\nu = -2\nu\,\partial_1\varphi^\nu/\varphi^\nu$. Explicitly, $u^\nu(x, t)$ is the quotient of $\int_{-\infty}^{\infty} \frac{x - y}{t}\,e^{-\mathsf{G}(x, t, y)/(2\nu)}\,dy$ by $\int_{-\infty}^{\infty} e^{-\mathsf{G}(x, t, y)/(2\nu)}\,dy$. Put $u^\nu(x, 0) = f(x)$ and $\varphi^\nu(x, 0) = \exp(-h(x)/(2\nu))$.

We call $u^\nu : E_\infty \to \mathbb{R}$ the **Cole–Hopf solution** with viscosity $\nu$ and initial value $f$.

**When it fails.** If the flux is neither affine nor quadratic the transformation does not make the equation linear. If it is affine the equation is already linear. It cannot be used for $\nu = 0$.

The method has the following properties.

- (a) (Transformation) Let $O \subseteq \mathbb{R}^2$ be open and let $\varphi : O \to \mathbb{R}$ be positive and three times continuously differentiable. Put $\psi = -2\nu\ln\varphi$ and $u = \partial_1\psi = -2\nu\,\partial_1\varphi/\varphi$. Then $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$ on $O$ exactly when $\partial_2\psi + \tfrac12(\partial_1\psi)^2 = \nu\,\partial_1\partial_1\psi$ on $O$, and in that case $u$ is a solution of the viscous Burgers equation.
- (b) (The formula gives a solution) $\varphi^\nu$ is continuous and positive on $E_\infty$, is $m$ times continuously differentiable on $G_\infty$ for every natural number $m$, and satisfies $\partial_2\varphi^\nu = \nu\,\partial_1\partial_1\varphi^\nu$ there. Hence $u^\nu$ is a solution of the viscous Burgers equation on $G_\infty$.
- (c) (Size and slope) If $\alpha \le f(y) \le \beta$ for all $y$, then $\alpha \le u^\nu \le \beta$ on $E_\infty$. For $t > 0$ and all $x$, $\partial_1u^\nu(x, t) \le \frac1t$.
- (d) (Initial value) If $f$ is continuous at $x_0$, then $u^\nu(x, t) \to f(x_0)$ as $(x, t) \to (x_0, 0)$ in $E_\infty$. Whether or not $f$ is continuous, $\int_a^b u^\nu(x, t)\,dx \to \int_a^b f$ as $t \to 0$ for all $a < b$.
- (e) (Uniqueness) Let $0 < T \le \infty$ and let $f$ be bounded and continuous. If $v : E_T \to \mathbb{R}$ is bounded and continuous, is a solution of the viscous Burgers equation on $G_T$, and $v(x, 0) = f(x)$ for all $x$, then $v = u^\nu$ on $E_T$.
- (f) (Quadratic fluxes) Let $F(s) = As^2 + Bs + C$ with $A \ne 0$. A twice continuously differentiable $z$ satisfies $\partial_2z + \partial_1(F(z)) = \nu\,\partial_1\partial_1z$ exactly when $u = 2Az + B$ is a solution of the viscous Burgers equation.
:::

## 직관

비선형 방정식이 선형 방정식의 변장인 경우가 드물게 있습니다. 점성 버거스 방정식이 그렇습니다. 먼저 $u = \partial_1\psi$로 적분하면 $\partial_2\psi + \tfrac12(\partial_1\psi)^2 = \nu\,\partial_1\partial_1\psi$가 됩니다. 걸리는 것은 제곱 하나입니다. 지수함수 $\varphi = e^{-\psi/(2\nu)}$를 두 번 미분하면 $\partial_1\partial_1\psi$와 $(\partial_1\psi)^2$이 함께 나오는데, $2\nu$라는 수는 그 둘의 비가 방정식과 꼭 맞도록 고른 것입니다. 그러면 제곱이 사라지고 열방정식만 남습니다.

4단계의 식은 평균으로 읽으십시오. $\tfrac{x - y}{t}$는 시각 $0$에 $y$를 떠나 시각 $t$에 $x$에 닿는 직선의 빠르기입니다. 공식은 모든 출발점의 빠르기를 무게 $e^{-\mathsf{G}/(2\nu)}$로 평균합니다. $\mathsf{G}$가 작은 출발점이 큰 무게를 받습니다. 점성이 작으면 $\mathsf{G}$의 최소점 가까이에 무게가 몰립니다.

(다)의 두 부등식도 같은 그림에서 나옵니다. 평균은 범위를 벗어나지 않습니다. 기울기에서는 $x$를 움직일 때 빠르기가 $\tfrac1t$로 커지는 몫에서, 무게가 옮겨 가며 생기는 분산의 몫을 뺍니다. 분산은 음수가 아니므로 기울기는 $\tfrac1t$을 넘지 못합니다.

## 증명

:::idea
(가)는 직접 미분이다. (나), (라)는 [[initial-value-problem-for-the-heat-equation|열방정식의 초깃값 문제]]의 결과를 시각 $\nu t$에서 읽은 것이다. (다)는 초깃값을 옮긴 것과 견주거나 분산의 꼴로 적어서, (마)는 주어진 해를 거꾸로 변환해 [[tychonoff-uniqueness-theorem|티호노프 유일성]]을 써서 얻는다.
:::

:::hint
(다)의 첫째에서는 $k > 0$일 때 $\varphi^\nu(x + k, t)$가 초깃값 $\exp(-h(y + k)/(2\nu))$의 열핵 적분이라는 것을 쓰세요.
:::

:::hint
(마)에서는 시각 $0$ 대신 $\varepsilon > 0$에서 시작하고, 마지막에 $\int_0^x v(z, t)\,dz$만 견주세요.
:::

:::proof
$g(y) = \exp(-h(y)/(2\nu))$로 두고 $|f| \le M$인 양수 $M$을 잡는다. $h$는 연속이고 $|h(y)| \le M|y|$이다([[fundamental-theorem-of-calculus-second-form|미적분학의 기본정리의 둘째 꼴]]의 (2)). 모든 $a > 0$에서 $\tfrac{M|y|}{2\nu} \le ay^2 + \tfrac{M^2}{16a\nu^2}$이므로 $0 < g(y) \le A_a\exp(ay^2)$인 실수 $A_a$가 있다. 따라서 $g$의 열핵 적분 $\Phi$는 $E_\infty$ 전체에서 정해지고 $\varphi^\nu(x, t) = \Phi(x, \nu t)$이다. $H$는 [[heat-kernel|열핵]]이다.

**(가)의 증명.** $\varphi = e^{-\psi/(2\nu)}$이므로
$$
\begin{aligned}
\partial_2\varphi &= -\frac{\partial_2\psi}{2\nu}\,\varphi, \\
\partial_1\partial_1\varphi &= \Bigl(\frac{(\partial_1\psi)^2}{4\nu^2} - \frac{\partial_1\partial_1\psi}{2\nu}\Bigr)\varphi
\end{aligned}
$$
이고
$$
\begin{aligned}
&\partial_2\varphi - \nu\,\partial_1\partial_1\varphi \\
&\ = -\frac{\varphi}{2\nu}\Bigl(\partial_2\psi + \frac{(\partial_1\psi)^2}{2} - \nu\,\partial_1\partial_1\psi\Bigr)
\end{aligned}
$$
이다. $\varphi > 0$이므로 첫 주장을 얻는다. $\psi$의 식을 $x$로 미분하고 $\partial_1\partial_2\psi = \partial_2\partial_1\psi$를 쓰면([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭성]]) $\partial_2u + u\,\partial_1u = \nu\,\partial_1\partial_1u$이다.

**(나)의 증명.** 초깃값 문제의 (1), (2)에 의해 $\Phi$는 $E_\infty$에서 연속이고 $G_\infty$에서 몇 번이든 연속미분가능하며 $\partial_2\Phi = \partial_1\partial_1\Phi$이다. $g > 0$이고 $H > 0$이므로 $\Phi > 0$이다. $\partial_1H(x, s) = -\tfrac{x}{2s}H(x, s)$이므로, 같은 (1)의 미분의 식에 의해
$$
\begin{aligned}
&-2\nu\,\partial_1\varphi^\nu(x, t) \\
&\ = \int_{-\infty}^{\infty} \frac{x - y}{t}H(x - y, \nu t)g(y)\,dy
\end{aligned}
$$
이다. $H(x - y, \nu t)g(y) = \tfrac{1}{\sqrt{4\pi\nu t}}e^{-\mathsf{G}(x, t, y)/(2\nu)}$이므로 4단계의 두 식은 같다. 마지막 문장은 (가)이다.

**(다)의 증명.** $t = 0$이면 첫 주장은 가정이다. $t > 0$, $k > 0$이라 하자. 모든 $y$에서 $\alpha k \le h(y + k) - h(y) \le \beta k$이므로
$$
\begin{aligned}
e^{-\beta k/(2\nu)}g(y) &\le g(y + k) \\
&\le e^{-\alpha k/(2\nu)}g(y)
\end{aligned}
$$
이다. 초깃값 문제의 (6)의 (ii)에 의해 $y$에서의 값이 $g(y + k)$인 함수의 열핵 적분은 $\Phi(x + k, \cdot)$이고 $H > 0$이므로, 같은 부등식이 $\varphi^\nu(x + k, t)$와 $\varphi^\nu(x, t)$ 사이에서 성립한다. $-2\nu\ln$을 씌우면
$$
\begin{aligned}
\alpha k &\le -2\nu\ln\varphi^\nu(x + k, t) \\
&\quad + 2\nu\ln\varphi^\nu(x, t) \\
&\le \beta k
\end{aligned}
$$
이고, $k$로 나누고 $k \to 0$으로 보내면 $\alpha \le u^\nu(x, t) \le \beta$이다.

$(x, t)$를 정하고 $q(y) = \tfrac{x - y}{t}$라 하자. 함수 $p$를 무게 $H(x - y, \nu t)g(y)$로 평균한 값을
$$
\begin{aligned}
\langle p \rangle &= \frac{1}{\varphi^\nu(x, t)} \\
&\quad \cdot \int_{-\infty}^{\infty} p(y)H(x - y, \nu t)g(y)\,dy
\end{aligned}
$$
로 쓴다. $\langle q \rangle = u^\nu(x, t)$이고, 열핵의 (1)의 $\partial_1\partial_1H$의 식에 의해
$$
\frac{\partial_1\partial_1\varphi^\nu}{\varphi^\nu} = \frac{\langle q^2 \rangle}{4\nu^2} - \frac{1}{2\nu t}
$$
이다. 그러므로
$$
\begin{aligned}
\partial_1u^\nu &= -2\nu\,\frac{\partial_1\partial_1\varphi^\nu}{\varphi^\nu} + \frac{(u^\nu)^2}{2\nu} \\
&= \frac1t - \frac{\langle q^2 \rangle - \langle q \rangle^2}{2\nu}
\end{aligned}
$$
이다. $\langle q^2 \rangle - \langle q \rangle^2 = \langle (q - \langle q \rangle)^2 \rangle \ge 0$이므로 결론을 얻는다.

**(라)의 증명.** $\varepsilon > 0$이라 하고, $|y - x_0| \le 2\delta$이면 $|f(y) - f(x_0)| \le \varepsilon$인 $\delta \in (0, 1)$을 잡는다. $t > 0$이라 하고 $0 < k < \delta$일 때
$$
\rho_k(y) = \frac1k\Bigl(\frac{g(y + k)}{g(y)} - 1\Bigr)
$$
로 둔다. $|h(y + k) - h(y)| \le Mk$이므로 [[mean-value-theorem|평균값 정리]]에 의해 모든 $y$에서 $|\rho_k(y)| \le C = \tfrac{M}{2\nu}e^{M/(2\nu)}$이다. $|y - x_0| \le \delta$이면 $h(y + k) - h(y)$는 $(f(x_0) \pm \varepsilon)k$ 사이에 있으므로, $y$에 상관없이 $0$으로 가는 $o_k$가 있어 $\bigl|\rho_k(y) + \tfrac{f(x_0)}{2\nu}\bigr| \le \tfrac{\varepsilon}{2\nu} + o_k$이다. $\tfrac1k(\varphi^\nu(x + k, t) - \varphi^\nu(x, t))$는 $\rho_kg$를 열핵으로 적분한 것이므로, $k \to 0$으로 보내면
$$
\begin{aligned}
&\Bigl|\partial_1\varphi^\nu(x, t) + \frac{f(x_0)}{2\nu}\varphi^\nu(x, t)\Bigr| \\
&\ \le \frac{\varepsilon}{2\nu}\varphi^\nu(x, t) \\
&\quad + C'\!\int_{|y - x_0| > \delta}\! H(x - y, \nu t)g(y)\,dy
\end{aligned}
$$
이다($C' = C + \tfrac{M}{2\nu}$). $\chi : \mathbb{R} \to [0, 1]$을 $|y - x_0| \le \tfrac\delta2$에서 $0$, $|y - x_0| \ge \delta$에서 $1$인 연속함수라 하자. 마지막 적분은 $\chi g$의 열핵 적분 이하이고, 초깃값 문제의 (2)에 의해 $(x, t) \to (x_0, 0)$일 때 $\chi(x_0)g(x_0) = 0$으로 간다. $\varphi^\nu(x, t) \to g(x_0) > 0$이므로 $-\tfrac{2\nu}{\varphi^\nu}$를 곱하면 $|u^\nu(x, t) - f(x_0)|$의 상극한은 $\varepsilon$ 이하이다. $t = 0$인 점에서는 $f$의 연속이다.

둘째 주장은, $t > 0$에서
$$
\begin{aligned}
&\int_a^b u^\nu(x, t)\,dx \\
&\ = -2\nu\ln\varphi^\nu(b, t) + 2\nu\ln\varphi^\nu(a, t)
\end{aligned}
$$
이고([[fundamental-theorem-of-calculus-first-form|미적분학의 기본정리의 첫째 꼴]]의 (2)) $\varphi^\nu$가 $E_\infty$에서 연속이므로 오른쪽이 $h(b) - h(a)$로 가기 때문이다.

**(마)의 증명.** $0 < T' < T$라 하고 $|v| \le M$이 되게 $M$을 키운다. $0 < \varepsilon < T'$일 때 $G_T$에서
$$
\begin{aligned}
\psi_\varepsilon(x, t) &= \int_0^x v(z, t)\,dz \\
&\ + \int_\varepsilon^t \Bigl(\nu\,\partial_1v - \frac{v^2}{2}\Bigr)(0, s)\,ds
\end{aligned}
$$
로 둔다. $\partial_1\psi_\varepsilon = v$이다. 첫 적분을 $t$로 미분하면([[partial-derivatives-of-improper-parameter-integrals|매개변수를 가진 적분의 편미분]]의 (4))
$$
\begin{aligned}
\int_0^x \partial_2v\,dz &= \int_0^x \partial_1\Bigl(\nu\,\partial_1v - \frac{v^2}{2}\Bigr)dz
\end{aligned}
$$
이므로 $\partial_2\psi_\varepsilon = \nu\,\partial_1v - \tfrac12v^2$이다. 따라서 $\psi_\varepsilon$은 두 번 연속미분가능하고 (가)의 $\psi$의 방정식을 만족하며, (가)의 첫 계산에 의해 $\varphi_\varepsilon = e^{-\psi_\varepsilon/(2\nu)}$는 $\partial_2\varphi_\varepsilon = \nu\,\partial_1\partial_1\varphi_\varepsilon$을 만족한다(이 계산에는 두 번의 미분만 쓰인다). $\varepsilon \le t \le T'$에서 $|\psi_\varepsilon(x, t)| \le M|x| + C_\varepsilon$인 실수 $C_\varepsilon$이 있으므로 $\varphi_\varepsilon \le A\exp(ax^2)$인 꼴이다. $h_\varepsilon(y) = \int_0^y v(z, \varepsilon)\,dz$, $g_\varepsilon = e^{-h_\varepsilon/(2\nu)}$라 하고 $g_\varepsilon$의 열핵 적분을 $\Phi_\varepsilon$이라 하면, $(x, s)$에서의 값이 $\varphi_\varepsilon(x, \varepsilon + s/\nu)$인 함수에 티호노프 유일성의 (3)의 (i)을 써서 $\varphi_\varepsilon(x, t) = \Phi_\varepsilon(x, \nu(t - \varepsilon))$를 얻는다. 그러므로 $\varepsilon \le t \le T'$에서
$$
\begin{aligned}
&\int_0^x v(z, t)\,dz \\
&\ = -2\nu\ln\frac{\Phi_\varepsilon(x, \nu(t - \varepsilon))}{\Phi_\varepsilon(0, \nu(t - \varepsilon))}
\end{aligned}
$$
이다.

$x$와 $t \in (0, T']$을 정하고 $\varepsilon \to 0$으로 보낸다. $4a\nu T' < 1$인 $a > 0$을 정하고 $\eta_\varepsilon = \sup_y |g_\varepsilon(y) - g(y)|e^{-ay^2}$이라 하자. $g_\varepsilon$과 $g$는 모두 $e^{M|y|/(2\nu)}$ 이하이므로 $|y| \ge R$에서의 상한은 $R$을 크게 하면 $\varepsilon$에 상관없이 작다. $|y| \le R$에서는 $v$가 $[-R, R] \times [0, T']$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 $h_\varepsilon \to h$가 고르다. 따라서 $\eta_\varepsilon \to 0$이다. 초깃값 문제의 (3)과 (6)의 (i)에 의해 $\Phi_\varepsilon - \Phi$는 $[-|x|, |x|] \times [0, \nu T']$에서 $\eta_\varepsilon$의 상수배 이하이고, $\Phi$는 연속이므로 $\Phi_\varepsilon(x, \nu(t - \varepsilon)) \to \Phi(x, \nu t) = \varphi^\nu(x, t)$이다. $x = 0$에서도 같다. 그러므로
$$
\begin{aligned}
\int_0^x v(z, t)\,dz &= -2\nu\ln\frac{\varphi^\nu(x, t)}{\varphi^\nu(0, t)} \\
&= \int_0^x u^\nu(z, t)\,dz
\end{aligned}
$$
이다. $x$로 미분하면 $v(x, t) = u^\nu(x, t)$이다.

**(바)의 증명.** $F'(z) = 2Az + B = u$이므로 $\partial_2z + u\,\partial_1z = \nu\,\partial_1\partial_1z$이다. $2A$를 곱하면 $u$의 방정식이고, $A \ne 0$이므로 거꾸로도 된다.
:::

## 예시와 반례

:::example[계단에서 출발한 해]
$f$가 $x < 0$에서 $a$, $x \ge 0$에서 $b$라 합시다. $y < 0$에서 $h(y) = ay$입니다. 완전제곱으로 고치면
$$
\begin{aligned}
&\frac{(x - y)^2}{2t} + ay \\
&\ = \frac{(y - x + at)^2}{2t} + ax - \frac{a^2t}{2}
\end{aligned}
$$
이므로, [[error-function-and-step-data|오차함수]]의 $\operatorname{erfc}$로
$$
\begin{aligned}
P &= e^{-(2ax - a^2t)/(4\nu)}\operatorname{erfc}\Bigl(\frac{x - at}{2\sqrt{\nu t}}\Bigr), \\
Q &= e^{-(2bx - b^2t)/(4\nu)}\operatorname{erfc}\Bigl(\frac{bt - x}{2\sqrt{\nu t}}\Bigr)
\end{aligned}
$$
라 하면 $\varphi^\nu = \tfrac12(P + Q)$입니다. $x$로 미분할 때 $\operatorname{erfc}$에서 나오는 두 항은 크기가 같고 부호가 반대라 지워지고
$$
u^\nu(x, t) = \frac{aP + bQ}{P + Q}
$$
가 남습니다. 두 값의 가중평균입니다. $a = 1$, $b = -1$이면 $x = 0$에서 $P = Q$이므로 $u^\nu(0, t) = 0$입니다.
:::

:::example[열방정식의 쉬운 해에서 얻는 해]
$\varphi = e^{x/(2\nu) + t/(4\nu)} + e^{-x/(2\nu) + t/(4\nu)}$는 $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$를 만족하는 양수 값의 함수입니다. (가)에 의해
$$
u = -2\nu\,\frac{\partial_1\varphi}{\varphi} = -\tanh\frac{x}{2\nu}
$$
는 해입니다([[hyperbolic-tangent-and-inverses|쌍곡탄젠트]]). 시각에 따라 변하지 않고, 왼쪽의 $1$에서 오른쪽의 $-1$로 매끄럽게 내려갑니다. 넘어가는 곳의 너비는 $\nu$에 비례합니다.
:::

:::counterexample[해의 두 배는 해가 아니다]
앞의 $u = -\tanh\tfrac{x}{2\nu}$에서 $u\,\partial_1u = \nu\,\partial_1\partial_1u$입니다. $v = 2u$이면 $v\,\partial_1v = 4u\,\partial_1u$이고 $\nu\,\partial_1\partial_1v = 2u\,\partial_1u$이므로 $x \ne 0$에서 같지 않습니다. 더하거나 상수배를 할 수 있는 것은 $\varphi$이지 $u$가 아닙니다. $\varphi$에 양의 상수를 곱하면 $u$는 그대로입니다.
:::

:::counterexample[양수라는 조건을 빼면 해가 터진다]
$\varphi(x, t) = e^{-\nu t}\cos x$도 $\partial_2\varphi = \nu\,\partial_1\partial_1\varphi$를 만족합니다. $|x| < \tfrac{\pi}{2}$에서는 양수이고 $u = 2\nu\tan x$가 나옵니다. 이 $u$는 그 띠에서 해이지만 $x \to \tfrac{\pi}{2}$일 때 한없이 커집니다. $\varphi$가 $0$이 되는 곳에서는 변환이 무너집니다. 공식의 $\varphi^\nu$는 지수함수의 평균이라 $0$이 되지 않습니다.
:::

## 확인 질문

:::check[f 대신 f + c를 초깃값으로 쓰면 콜–호프 해는 어떻게 바뀌는가?]
$u^\nu(x - ct, t) + c$가 됩니다. $h(y)$에 $cy$가 더해지고
$$
\begin{aligned}
&\frac{(x - y)^2}{2t} + cy \\
&\ = \frac{(x - ct - y)^2}{2t} + cx - \frac{c^2t}{2}
\end{aligned}
$$
이므로 $\varphi^\nu$는 $x - ct$에서의 값에 $e^{-(2cx - c^2t)/(4\nu)}$를 곱한 것이 됩니다. 로그를 취해 미분하면 $c$가 더해집니다.
:::

:::check[컴퓨터로 u^ν를 계산할 때 ν가 작으면 무엇을 조심해야 하는가?]
$e^{-\mathsf{G}/(2\nu)}$가 너무 작거나 너무 커서 분자와 분모가 모두 $0$이나 넘침이 될 수 있습니다. 비만 필요하므로 $\mathsf{G}$의 최솟값을 먼저 빼고 계산하면 됩니다. 분자와 분모에 같은 수가 곱해질 뿐이라 값은 바뀌지 않습니다.
:::
