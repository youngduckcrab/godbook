---
title: 열방정식의 에너지 방법
title_en: The Energy Method for the Heat Equation
aliases: [에너지 방법(열방정식), 열방정식의 에너지 등식, 제곱 적분으로 재는 감소, 로뱅 조건의 유일성, energy method for parabolic equations, energy estimate, L2 decay]
kind: method
field: partial-differential-equations
msc: ["35K20", "35B45", "35A02"]
level: grad
summary: "해를 방정식에 곱해 적분하면 온도의 제곱의 적분이 줄어드는 빠르기를 기울기와 경계항으로 적을 수 있다. 경계항의 부호를 보고 디리클레, 노이만, 로뱅 조건에서 유일성과 감소를 한 번에 얻는다. 계수가 변해도 쓸 수 있고, 점마다의 크기는 알려 주지 않는다."
requires: [derivative, vector-fields-and-forms, heat-equation-in-n-variables, bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, boundary-value-problems-for-the-laplacian, parameter-integrals-over-open-sets, integral-on-an-open-set, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, sobolev-space-h1-zero, boundary-trace-on-smooth-domains, approximation-on-smooth-domains, dirichlet-eigenvalues-of-a-bounded-open-set, neumann-eigenvalues, derivative-and-monotonicity, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, interior-regularity-for-the-heat-equation, symmetry-of-mixed-partial-derivatives, cauchy-schwarz-inequality, connected-space, exponential-function]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장, Addendum 절 (heat.tex:1793–1812)"
    checked: original
    note: "출처는 포물형 방정식을 다루는 고전적인 기법의 하나로 energy methods 를 이름만 든다. 절차와 (1)–(5)의 진술의 틀은 널리 알려진 것이고, 증명은 이 사이트에서 썼다."
  - ref: jakobsen-introduction-to-pdes
    loc: "7.6절 Stability theory, energy conservation and dispersion (PDF pp.94–101)"
    checked: original
    note: "출처의 이 절은 계수가 상수인 방정식에서 e^{ikx+λt} 꼴의 해의 크기가 시각에 따라 커지는지로 안정성을 따진다. 이 항목은 유계 영역에서 제곱의 적분으로 같은 것을 묻는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\Omega \subseteq \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며 $\nu$는 바깥쪽 단위법벡터이다. 연결이라고는 가정하지 않는다. 경계 위의 적분은 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]], $\partial_\nu$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]], $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이고, $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이며 $x$에 대한 것이다. $T > 0$이다.

**함수의 모임.** 다음을 만족하는 연속함수 $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$ 전체를 $\mathcal{E}_T$로 쓴다. $\Omega \times (0, T)$에서 모든 $\partial_tu$, $\partial_ju$, $\partial_i\partial_ju$가 있고 연속이며, 이 함수들이 $\overline{\Omega} \times (0, T)$의 연속함수로 늘어난다. 늘인 함수도 같은 기호로 쓴다. $t = 0$과 $t = T$에서는 도함수에 대해 아무것도 요구하지 않는다. $u \in \mathcal{E}_T$에 대하여
$$
\begin{aligned}
F &= \partial_tu - \operatorname{lap} u, \\
E(t) &= \int_\Omega u(x, t)^2\,dx, \\
D(t) &= \int_\Omega \lVert \operatorname{grad} u(x, t) \rVert^2\,dx
\end{aligned}
$$
로 둔다. $E$는 $[0, T]$에서, $D$는 $(0, T)$에서 정한다. $E$를 이 항목에서 $u$의 **에너지**(energy)라 한다. 물리의 에너지는 아니다.

**쓸 수 있는 때.** 방정식에 $u$를 곱해 부분적분하면 나오는 경계항 $u\,\partial_\nu u$의 부호를 경계 조건이 정해 줄 때이다. 해의 식을 몰라도 되고 계수가 변해도 된다. 해가 경계까지 한 번 미분할 수 있어야 한다.

**절차.**

- 첫째, 방정식에 $u$를 곱하고 $\Omega$에서 적분한다. 왼쪽은 $\frac{1}{2}E'$이다.
- 둘째, 이계 도함수가 든 항을 부분적분한다. $-D$와 경계항이 나온다.
- 셋째, 경계 조건을 경계항에 넣는다.
- 넷째, $D$를 $E$로 아래에서 어림한다. 디리클레 조건이면 첫 디리클레 고윳값, 노이만 조건이면 평균을 뺀 뒤 $0$ 다음의 노이만 고윳값을 쓴다.
- 다섯째, 얻은 $E' \le \kappa E$를 푼다. $e^{-\kappa t}E(t)$가 줄어들므로 $E(t) \le e^{\kappa t}E(0)$이다.
- 유일성은 두 해의 차에 위의 것을 쓰면 나온다. $E(0) = 0$이면 $E = 0$이다.

**안 되는 때.** $E$는 적분이므로 한 점의 온도를 어림해 주지 않는다. 경계항의 부호가 나쁘면 줄어들지 않을 수 있다(유일성은 (2)의 (iii)처럼 얻을 수 있다). 해가 $\mathcal{E}_T$에 드는지는 이 방법이 알려 주지 않으므로 따로 확인해야 한다. 영역이 유계가 아니면 멀리서의 항이 사라지는 것도 따로 보여야 한다.

다음이 성립한다. $u \in \mathcal{E}_T$이다.

1. (**에너지 등식**) $E$는 $[0, T]$에서 연속이고 $(0, T)$에서 연속미분가능하며
   $$
   \begin{aligned}
   \frac{1}{2}E'(t) &= -D(t) + \int_{\partial\Omega} u\,\partial_\nu u\,d\sigma \\
   &\quad + \int_\Omega uF
   \end{aligned}
   $$
   이다.
2. (**세 경계 조건에서의 크기**) $F = 0$이라 하자. 경계 조건은 $\partial\Omega \times (0, T)$에서 성립한다고 하고, $0 \le t \le T$이다.
   - (i) (디리클레) $u = 0$이면 $E(t) \le e^{-2\lambda_1t}E(0)$이다. $\lambda_1$은 $\Omega$의 [[dirichlet-eigenvalues-of-a-bounded-open-set|디리클레 고윳값]] 가운데 가장 작은 것이다.
   - (ii) (노이만) $\partial_\nu u = 0$이면 평균 $m = \frac{1}{\operatorname{vol}(\Omega)}\int_\Omega u(x, t)\,dx$는 $t$에 따르지 않고 $E$는 단조감소이다. $\Omega$가 [[connected-space|연결]]이고 $\mu_2$가 $\Omega$의 둘째 [[neumann-eigenvalues|노이만 고윳값]]이면
     $$
     \begin{aligned}
     &\int_\Omega (u(x, t) - m)^2\,dx \\
     &\quad \le e^{-2\mu_2t} \\
     &\qquad \cdot \int_\Omega (u(x, 0) - m)^2\,dx
     \end{aligned}
     $$
     이다.
   - (iii) (로뱅 조건. [[boundary-value-problems-for-the-laplacian|경계 조건의 종류와 유일성]]) $\beta : \partial\Omega \to \mathbb{R}$가 연속이고 $\partial_\nu u + \beta u = 0$이라 하자. $\beta \ge 0$이면 $E$는 단조감소이다. 일반으로 실수 $b \ge 0$이 $\beta \ge -b$를 만족하면, $\Omega$만으로 정해지는 실수 $C \ge 0$으로
     $$
     \begin{aligned}
     &E(t) \le e^{\gamma t}E(0), \\
     &\gamma = 2bC + \tfrac{1}{2}b^2C^2
     \end{aligned}
     $$
     이다.
3. (**유일성**) $u, v \in \mathcal{E}_T$이고 $\partial_tu - \operatorname{lap} u = \partial_tv - \operatorname{lap} v$이며 $u(\cdot, 0) = v(\cdot, 0)$이라 하자. $\partial\Omega \times (0, T)$에서 $u = v$이거나, $\partial_\nu u = \partial_\nu v$이거나, 어떤 연속함수 $\beta : \partial\Omega \to \mathbb{R}$로 $\partial_\nu u + \beta u = \partial_\nu v + \beta v$이면 $u = v$이다. $\beta$의 부호는 상관없다.
4. (**기울기의 감소**) $F = 0$이고, $\partial\Omega \times (0, T)$에서 $u = 0$이거나 $\partial\Omega \times (0, T)$에서 $\partial_\nu u = 0$이며, 모든 $j$에서 $\partial_t\partial_ju$도 $\overline{\Omega} \times (0, T)$의 연속함수로 늘어난다고 하자. $0 < t < T$에서
   $$
   \begin{aligned}
   D'(t) &= -2\int_\Omega (\partial_tu)^2, \\
   D(t) &\le \frac{1}{2t}E(0)
   \end{aligned}
   $$
   이다.
5. (**변하는 계수**) $a_{ij} \in C^1(\overline{\Omega})$이고 $b_j, c : \overline{\Omega} \to \mathbb{R}$는 연속이며, 실수 $a_0 > 0$, $b_0 \ge 0$, $c_0$이 있어 모든 $x \in \overline{\Omega}$와 $\xi \in \mathbb{R}^n$에서 $\langle A(x)\xi, \xi \rangle \ge a_0\lVert \xi \rVert^2$, $\lVert b(x) \rVert \le b_0$, $c(x) \le c_0$이라 하자. $A = (a_{ij})$, $b = (b_1, \dots, b_n)$이다. $u$가 $\Omega \times (0, T)$에서
   $$
   \begin{aligned}
   \partial_tu &= \operatorname{div}(A\operatorname{grad} u) \\
   &\quad + \langle b, \operatorname{grad} u \rangle + cu
   \end{aligned}
   $$
   이고 $\partial\Omega \times (0, T)$에서 $u = 0$이면, $0 \le t \le T$에서
   $$
   E(t) \le \exp\Bigl(\Bigl(\frac{b_0^2}{2a_0} + 2c_0\Bigr)t\Bigr)E(0)
   $$
   이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary, not necessarily connected, with outward unit normal $\nu$, and let $T > 0$. Let $\mathcal{E}_T$ be the set of continuous $u : \overline{\Omega} \times [0, T] \to \mathbb{R}$ for which $\partial_tu$, $\partial_ju$, $\partial_i\partial_ju$ exist, are continuous on $\Omega \times (0, T)$ and extend continuously to $\overline{\Omega} \times (0, T)$. Put $F = \partial_tu - \operatorname{lap} u$, $E(t) = \int_\Omega u(x, t)^2\,dx$ (the **energy**) and $D(t) = \int_\Omega \lVert \operatorname{grad} u(x, t) \rVert^2\,dx$.

**When it applies.** When the boundary condition controls the sign of the boundary term $u\,\partial_\nu u$ that appears after multiplying the equation by $u$ and integrating by parts. No formula for the solution is needed and the coefficients may vary. The solution must be differentiable up to the boundary.

**Procedure.** Multiply by $u$ and integrate; integrate the second-order term by parts; insert the boundary condition; bound $D$ from below by $E$ using the first Dirichlet eigenvalue or, after subtracting the mean, the second Neumann eigenvalue; solve $E' \le \kappa E$ to get $E(t) \le e^{\kappa t}E(0)$. Applied to the difference of two solutions this gives uniqueness.

**When it fails.** $E$ gives no bound at a point. If the boundary term has the bad sign, decay may fail, although uniqueness survives as in (2)(iii). Membership in $\mathcal{E}_T$ must be checked separately, and on unbounded domains so must the vanishing of the terms at infinity.

Let $u \in \mathcal{E}_T$.

1. (**Energy identity**) $E$ is continuous on $[0, T]$, continuously differentiable on $(0, T)$, and $\frac{1}{2}E' = -D + \int_{\partial\Omega} u\,\partial_\nu u\,d\sigma + \int_\Omega uF$.
2. (**Size under three boundary conditions**) Let $F = 0$, let the boundary condition hold on $\partial\Omega \times (0, T)$, and let $0 \le t \le T$.
   - (i) (Dirichlet) If $u = 0$, then $E(t) \le e^{-2\lambda_1t}E(0)$, where $\lambda_1$ is the smallest Dirichlet eigenvalue.
   - (ii) (Neumann) If $\partial_\nu u = 0$, the mean $m$ of $u(\cdot, t)$ does not depend on $t$ and $E$ is decreasing. If $\Omega$ is connected and $\mu_2$ is the second Neumann eigenvalue, then $\int_\Omega (u(x, t) - m)^2\,dx \le e^{-2\mu_2t}\int_\Omega (u(x, 0) - m)^2\,dx$.
   - (iii) (Robin) Let $\beta$ be continuous on $\partial\Omega$ and $\partial_\nu u + \beta u = 0$. If $\beta \ge 0$, then $E$ is decreasing. In general, if $\beta \ge -b$ with $b \ge 0$, then $E(t) \le \exp\bigl((2bC + \frac{1}{2}b^2C^2)t\bigr)E(0)$ with $C \ge 0$ depending only on $\Omega$.
3. (**Uniqueness**) Let $u, v \in \mathcal{E}_T$ with $\partial_tu - \operatorname{lap} u = \partial_tv - \operatorname{lap} v$ and $u(\cdot, 0) = v(\cdot, 0)$. If on $\partial\Omega \times (0, T)$ either $u = v$, or $\partial_\nu u = \partial_\nu v$, or $\partial_\nu u + \beta u = \partial_\nu v + \beta v$ for some continuous $\beta$ of any sign, then $u = v$.
4. (**Decay of the gradient**) Let $F = 0$, let $u = 0$ on $\partial\Omega \times (0, T)$ or $\partial_\nu u = 0$ on $\partial\Omega \times (0, T)$, and let every $\partial_t\partial_ju$ extend continuously to $\overline{\Omega} \times (0, T)$. For $0 < t < T$, $D'(t) = -2\int_\Omega (\partial_tu)^2$ and $D(t) \le E(0)/(2t)$.
5. (**Variable coefficients**) Let $a_{ij} \in C^1(\overline{\Omega})$, let $b_j$, $c$ be continuous on $\overline{\Omega}$, and let $a_0 > 0$, $b_0 \ge 0$, $c_0$ be real numbers with $\langle A(x)\xi, \xi \rangle \ge a_0\lVert \xi \rVert^2$, $\lVert b(x) \rVert \le b_0$, $c(x) \le c_0$. If $\partial_tu = \operatorname{div}(A\operatorname{grad} u) + \langle b, \operatorname{grad} u \rangle + cu$ and $u = 0$ on $\partial\Omega \times (0, T)$, then $E(t) \le \exp\bigl((b_0^2/(2a_0) + 2c_0)t\bigr)E(0)$ for $0 \le t \le T$.
:::

## 직관

온도의 들쭉날쭉함을 수 하나로 잰다고 합시다. 온도의 제곱의 적분 $E$가 그런 수입니다. 확산은 높은 곳에서 낮은 곳으로 열을 옮겨 들쭉날쭉함을 줄이고, 줄어드는 빠르기는 기울기가 클수록 큽니다. 에너지 등식의 $-D$가 그것입니다. 나머지 두 항은 겉면에서 드나드는 몫과 열원이 더하는 몫입니다.

겉면을 $0$으로 묶으면 온도가 어디서나 $0$이 아닌 한 어딘가에는 기울기가 있어야 하고, $D$는 $E$에 정해진 양수를 곱한 것보다 작을 수 없습니다. 그 비례상수가 첫 고윳값입니다. 단열된 겉면에서는 온도가 고르면 기울기가 없으므로 평균을 빼야 같은 말을 할 수 있습니다.

최대 원리도 유일성을 줍니다. 둘의 쓰임은 다릅니다. 최대 원리는 한 점씩 보므로 점마다의 크기를 주고, 겉면의 온도를 알 때 편합니다. 에너지는 전체를 보므로 점마다의 크기를 잃는 대신, 법선 방향의 도함수가 주어진 겉면도 부분적분 한 번으로 다룹니다.

## 왜 올바른가

**(1) 에너지 등식.** $u^2$은 $\overline{\Omega} \times [0, T]$에서 연속이고 유계이며, $\partial_t(u^2) = 2u\,\partial_tu$는 $0 < s < s' < T$일 때 $\overline{\Omega} \times [s, s']$에서 유계입니다. $\Omega$가 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (1)과 (4)에 의해 $E$는 $[0, T]$에서 연속이고 $(0, T)$에서 연속미분가능하며
$$
\begin{aligned}
\tfrac{1}{2}E'(t) &= \int_\Omega u\,\partial_tu \\
&= \int_\Omega u\operatorname{lap} u + \int_\Omega uF
\end{aligned}
$$
입니다. $0 < t < T$이면 $u(\cdot, t)$는 $C^1(\overline{\Omega})$와 $C^2(\Omega)$의 원소이고 $\operatorname{lap} u(\cdot, t)$는 유계이므로, 매끄러운 영역의 발산 정리와 그린 항등식의 (3)을 $v = u$로 쓰면 등식이 나옵니다.

**부등식을 푸는 법.** $(0, T)$에서 $E' \le \kappa E$이면 $e^{-\kappa t}E(t)$의 도함수는 $0$ 이하이므로 이 함수는 $(0, T)$에서 단조감소이고([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)), $E$가 $[0, T]$에서 연속이므로 $[0, T]$에서도 그렇습니다. 따라서 $E(t) \le e^{\kappa t}E(0)$입니다.

**(2)의 (i).** $0 < t < T$를 고정합니다. $w \in C^1(\overline{\Omega})$이면 모든 시험함수 $\varphi$에서 $\int_\Omega w\,\partial_j\varphi = -\int_\Omega \varphi\,\partial_jw$이므로(발산 정리 항목의 (2)) $J_\Omega w$([[l2-space-of-an-open-set|열린집합의 𝐋² 공간]])는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 원소이고 그 [[weak-derivative|약한 도함수]]는 $J_\Omega(\partial_jw)$입니다. 따라서 $w = u(\cdot, t)$에서 $\lVert \mathsf{D}J_\Omega w \rVert^2 = D(t)$입니다. $w$는 $\partial\Omega$에서 $0$이므로 [[boundary-trace-on-smooth-domains|매끄러운 경계에서의 경계 자취]]의 (1), (4)에 의해 $J_\Omega w$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 원소입니다. 디리클레 고윳값 항목의 (1)의 (ii)에 의해 $D(t) \ge \lambda_1E(t)$이고, 경계항이 $0$이므로 $E' = -2D \le -2\lambda_1E$입니다.

**(2)의 (ii).** $\int_\Omega u$를 (1)처럼 미분하고 발산 정리 항목의 (3)을 $v = 1$로 쓰면 도함수는 $\int_\Omega \operatorname{lap} u = \int_{\partial\Omega} \partial_\nu u\,d\sigma = 0$입니다. 연속이므로 $[0, T]$에서 상수입니다. 에너지 등식에서 $E' = -2D \le 0$입니다. $\Omega$가 연결이라 합시다. [[approximation-on-smooth-domains|매끄러운 영역에서의 어림과 콤팩트 포함]]의 (3)에 의해 노이만 고윳값의 가정이 성립하므로, 그 항목의 (2)와 (3)에 의해 $\mu_2 > 0$이고 $\int_\Omega (u - m)^2 \le \frac{1}{\mu_2}D$입니다. $u - m$도 $\mathcal{E}_T$의 원소이고 같은 조건을 만족하며 기울기가 $u$와 같으므로, 그 에너지의 도함수는 $-2D$이고 $-2\mu_2\int_\Omega (u - m)^2$ 이하입니다.

**(2)의 (iii).** 경계항은 $-\int_{\partial\Omega} \beta u^2\,d\sigma$입니다. $\beta \ge 0$이면 $E' \le 0$입니다. $\beta \ge -b$이면 발산 정리 항목의 (6)의 상수 $C$와 [[square-integrable-functions-on-an-open-set|코시–슈바르츠 부등식]]으로
$$
\begin{aligned}
\tfrac{1}{2}E' &\le -D + b\int_{\partial\Omega} u^2\,d\sigma \\
&\le -D + bCE + bC\sqrt{E}\sqrt{D} \\
&\le \bigl(bC + \tfrac{1}{4}b^2C^2\bigr)E
\end{aligned}
$$
입니다. 마지막 줄에는 $pq \le p^2 + \frac{1}{4}q^2$을 $p = \sqrt{D}$, $q = bC\sqrt{E}$로 썼습니다.

**(3) 유일성.** $w = u - v$는 $\mathcal{E}_T$의 원소이고 $F = 0$, $w(\cdot, 0) = 0$이며 경계 조건은 오른쪽이 $0$인 것이 됩니다. $\partial\Omega$가 콤팩트하므로 연속함수 $\beta$는 아래로 유계입니다. (2)에 의해 모든 $t$에서 $\int_\Omega w(x, t)^2\,dx = 0$이고, $w$가 연속이므로 $\Omega$에서, 따라서 $\overline{\Omega}$에서도 $w = 0$입니다([[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)).

**(4) 기울기의 감소.** $u$는 안쪽에서 매끄러우므로([[interior-regularity-for-the-heat-equation|열방정식의 해의 안쪽 매끄러움]]의 (1)) $\partial_t\partial_ju = \partial_j\partial_tu$입니다([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)). 따라서 $0 < t < T$에서 $\partial_tu(\cdot, t) \in C^1(\overline{\Omega})$이고, (1)과 같은 미분과 그린 항등식으로
$$
\begin{aligned}
\tfrac{1}{2}D' &= \int_\Omega \langle \operatorname{grad} u, \operatorname{grad} \partial_tu \rangle \\
&= \int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma \\
&\quad - \int_\Omega \partial_tu\operatorname{lap} u
\end{aligned}
$$
입니다. $\partial_\nu u = 0$이면 경계항은 $0$입니다. $u = 0$인 경우를 봅시다. $x \in \Omega$이고 $0 < s < t < T$이면 $u(x, t) - u(x, s) = \int_s^t \partial_tu(x, \tau)\,d\tau$이고([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]), 양쪽이 $\overline{\Omega}$까지 연속이므로 $x \in \partial\Omega$에서도 그렇습니다. 그때 왼쪽은 $0$이므로 늘인 $\partial_tu(x, \cdot)$은 $0$입니다([[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]). 어느 경우에도 경계항은 $0$이고 $\operatorname{lap} u = \partial_tu$이므로 첫 식을 얻습니다.

따라서 $D$는 단조감소입니다. $0 < s < t < T$이면 $E' = -2D$이므로
$$
\begin{aligned}
E(s) &\ge E(s) - E(t) \\
&= 2\int_s^t D(\tau)\,d\tau \\
&\ge 2(t - s)D(t)
\end{aligned}
$$
이고, $s \to 0$으로 보내면 둘째 식입니다.

**(5) 변하는 계수.** $0 < t < T$에서 벡터장 $X = uA\operatorname{grad} u$는 $\overline{\Omega}$에서 연속이고 $\Omega$에서 연속미분가능하며
$$
\begin{aligned}
\operatorname{div} X &= u\operatorname{div}(A\operatorname{grad} u) \\
&\quad + \langle A\operatorname{grad} u, \operatorname{grad} u \rangle
\end{aligned}
$$
은 유계입니다. $\partial\Omega$에서 $X = 0$이므로 발산 정리에 의해 그 적분은 $0$입니다. 방정식에 $u$를 곱해 적분하면
$$
\begin{aligned}
\tfrac{1}{2}E' &= -\int_\Omega \langle A\operatorname{grad} u, \operatorname{grad} u \rangle \\
&\quad + \int_\Omega u\langle b, \operatorname{grad} u \rangle + \int_\Omega cu^2 \\
&\le -a_0D + b_0\sqrt{E}\sqrt{D} + c_0E \\
&\le \Bigl(\frac{b_0^2}{4a_0} + c_0\Bigr)E
\end{aligned}
$$
입니다.

## 예시와 반례

:::example[끝에서 식는 막대: 절차를 끝까지]
$\Omega = (0, \ell)$이고 $u \in \mathcal{E}_T$, $F = 0$이며 두 끝에서 $\partial_\nu u + \beta u = 0$, $\beta > 0$은 상수라 합시다. 뉴턴의 냉각입니다. 바깥쪽 법선이 왼쪽 끝에서는 $-1$이므로 $\partial_1u(0, t) = \beta u(0, t)$, $\partial_1u(\ell, t) = -\beta u(\ell, t)$입니다.

첫째와 둘째 걸음의 결과에 경계 조건을 넣으면
$$
\begin{aligned}
&\tfrac{1}{2}E' \\
&= -D - \beta\bigl(u(0, t)^2 + u(\ell, t)^2\bigr)
\end{aligned}
$$
입니다. 넷째 걸음에서 $D$만으로는 부족합니다. 온도가 고르면 $D = 0$이기 때문입니다. 끝의 온도를 함께 씁니다. $u(x, t) = u(0, t) + \int_0^x \partial_1u$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에서와 같이
$$
u(x, t)^2 \le 2u(0, t)^2 + 2\ell D
$$
이고, 적분하면 $E \le 2\ell u(0, t)^2 + 2\ell^2D$입니다. 따라서 $D + \beta u(0, t)^2 \ge \min\bigl\{\frac{1}{2\ell^2}, \frac{\beta}{2\ell}\bigr\}E$이고, 다섯째 걸음에서
$$
\begin{aligned}
&E(t) \\
&\ \le \exp\Bigl(-\min\Bigl\{\frac{1}{\ell^2}, \frac{\beta}{\ell}\Bigr\}t\Bigr)E(0)
\end{aligned}
$$
입니다. $\beta \le \frac{1}{\ell}$이면 이 어림의 빠르기는 $\frac{\beta}{\ell}$입니다. 끝이 열을 잘 내보내지 못하면 막대 안의 확산이 아니라 끝에서 새는 몫이 식는 빠르기를 누릅니다.
:::

:::example[이동하는 항이 있을 때 얼마나 잃는가]
$\Omega = (0, \pi)$, $\partial_tu = \partial_1\partial_1u + b\,\partial_1u$($b$는 상수), 두 끝에서 $0$이라 합시다. (5)는 $E(t) \le e^{b^2t/2}E(0)$을 줍니다. 그러나 부분적분을 한 번 더 하면 $\int_0^\pi bu\,\partial_1u = \frac{b}{2}(u(\pi, t)^2 - u(0, t)^2) = 0$이므로 $E' = -2D \le -2E$이고 $E(t) \le e^{-2t}E(0)$입니다. 일반 어림보다 그 문제의 경계항을 직접 보는 쪽이 낫습니다. 이것도 가장 좋은 것은 아닙니다.
$$
u(x, t) = e^{-bx/2}e^{-(1 + b^2/4)t}\sin x
$$
는 해이고 그 에너지는 $e^{-(2 + b^2/2)t}$의 배율로 줄어듭니다.
:::

:::counterexample[부호가 나쁜 로뱅 조건에서는 커진다]
$a > 0$, $\Omega = (-1, 1)$이고 $u(x, t) = e^{a^2t}(e^{ax} + e^{-ax})$라 합시다. $\partial_tu = a^2u = \partial_1\partial_1u$이고, 두 끝에서 바깥쪽 법선도함수는 $a\,e^{a^2t}(e^a - e^{-a})$입니다. 그래서 $\beta = -a\dfrac{e^a - e^{-a}}{e^a + e^{-a}}$으로 두면 $\partial_\nu u + \beta u = 0$입니다. 열원이 없는데도 $E(t) = e^{2a^2t}E(0)$으로 커집니다. 끝의 온도가 높을수록 그 끝으로 열이 더 들어오는 조건이기 때문입니다. (3)에 의해 이때에도 해는 하나뿐입니다.
:::

:::counterexample[에너지가 작아도 온도는 클 수 있다]
$\Omega = (0, 1)$이고 $N \ge 2$인 자연수일 때, 가운데의 너비 $2N^{-3}$인 구간에서만 $0$이 아니고 높이가 $N$인 뾰족한 삼각형 모양의 온도를 생각합시다. 제곱의 적분은 $N^2 \cdot 2N^{-3} = \frac{2}{N}$ 이하로 작지만 최댓값은 $N$입니다. $E$만으로는 점마다의 온도를 누를 수 없습니다.
:::

## 확인 질문

:::check[디리클레 조건에서는 평균을 빼지 않는데 노이만 조건에서는 왜 빼야 하는가?]
단열된 영역에서 $u = 1$은 해이고 $D = 0$, $E = \operatorname{vol}(\Omega)$입니다. 그러므로 $D \ge \kappa E$인 양수 $\kappa$가 없습니다. 평균을 빼면 상수인 부분이 없어지고, 연결인 영역에서는 $0$ 다음의 고윳값 $\mu_2$가 그 자리를 맡습니다. 디리클레 조건에서는 $0$이 아닌 상수가 경계 조건을 만족하지 않으므로 이 문제가 없습니다.
:::

:::check[처음 온도와 겉면의 온도가 모서리에서 맞지 않으면 (3)을 쓸 수 있는가?]
쓸 수 없습니다. 예컨대 처음에 $1$이고 그 뒤 겉면을 $0$으로 묶으면 $\partial\Omega \times \{0\}$에서 어떤 값을 주어도 $u$는 $\overline{\Omega} \times [0, T]$에서 연속이 되지 않으므로 $\mathcal{E}_T$의 원소가 아닙니다. $E$가 $t = 0$까지 연속이라는 것을 따로 보이면 같은 절차를 쓸 수 있습니다.
:::
