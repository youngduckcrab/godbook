---
title: 파동방정식의 에너지 방법
title_en: The Energy Method for the Wave Equation
aliases: [에너지 방법, 에너지 적분의 방법, 흡수 경계조건, 파동방정식의 경계조건과 에너지, 파동방정식의 로뱅 조건, energy method, energy method for the wave equation, absorbing boundary condition]
kind: method
field: partial-differential-equations
msc: ["35L05", "35L20", "35A02", "35B45"]
level: grad
summary: 방정식에 시각 미분을 곱해 적분하고 부분적분하여 해의 유일성과 에너지의 보존이나 감소를 얻는 방법이다. 경계가 매끄러운 영역과 상자에서 에너지의 변화율을 구하고, 경계를 붙잡은 것, 놓아둔 것, 용수철로 묶은 것, 파동을 흡수하는 것에서 에너지가 어떻게 되는지 정한다.
requires: [wave-equation-in-several-dimensions, energy-in-a-backward-cone, energy-of-the-wave-equation, bounded-domain-with-smooth-boundary, surface-integral-on-a-smooth-boundary, divergence-theorem-on-smooth-domains, parameter-integrals-over-open-sets, integral-on-an-open-set, stokes-theorem-on-a-box, boundary-of-a-cube, closed-box-in-rn, dalembert-formula, symmetry-of-mixed-partial-derivatives, derivative-and-monotonicity, derivative-rules, fundamental-theorem-of-calculus-first-form, fundamental-theorem-of-calculus-second-form, change-of-variables, continuous-on-compact-is-uniformly-continuous, heine-borel-in-rn, interior-and-closure, boundary, exponential-function, smooth-bump-functions, finite-sum-of-reals]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Uniqueness of the Solution 절, wave_equ_Rn.tex:85–221"
    checked: original
    note: "출처는 전체 공간에서 줄어드는 공에 이 방법을 쓴다. 두 해의 차, 에너지의 미분, 발산 정리, 부호라는 순서는 출처의 증명에서 왔다. 고정된 영역에서 쓴 (1)–(4)의 증명은 이 사이트에서 썼다."
  - ref: zuazua-exact-controllability-wave-equation
    loc: "1.1절, 식 (1.2)와 그 아래 (pp.1–2); 1.2.2절, 식 (1.23), (1.24) (pp.7–8)"
    checked: original
    note: "p.2 는 디리클레 조건에서 방정식에 시각 미분을 곱하고 부분적분해 에너지가 보존된다는 것을 얻는다. (2)의 (i)이다. p.8 은 경계 적분으로 적은 에너지의 도함수를 형식적으로 계산하고, 그것이 0 이하가 되도록 식 (1.24)의 경계조건을 고른다. (2)의 (iv)와 같은 꼴의 조건이고, 출처는 그것을 경계의 일부에 두고 나머지에서는 0 으로 둔다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "Problem 2.12, 식 (2.69), (2.70) (p.177)"
    checked: original
    note: "1차원에서 오른쪽 끝의 조건 u_t + cu_x = 0 은 오른쪽으로 가는 파동을, 왼쪽 끝의 조건 u_t − cu_x = 0 은 왼쪽으로 가는 파동을 그대로 내보낸다고 적는다. (4)의 양 끝의 조건과 같다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 에너지 밀도 $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$은 [[energy-in-a-backward-cone|거꾸로 선 빛원뿔 안의 에너지]]의 것이다. $0 < T$이고 $T$는 실수이거나 $\infty$이며, $\Omega \subseteq \mathbb{R}^n$은 공집합이 아닌 유계 열린집합이다. $\overline{\Omega}$는 [[interior-and-closure|폐포]], $\partial\Omega$는 [[boundary|경계]]이다.

**에너지 방법**(energy method)은 공간의 경계가 있는 영역에서 파동방정식의 해가 하나뿐인지, 에너지가 보존되거나 줄어드는지를 해의 공식 없이 알아보는 다음 절차이다.

- **쓸 수 있는 때.** 해가 아래의 뜻으로 경계까지 이어지고, 경계조건이 $\partial_tu$와 바깥쪽 법선도함수의 곱의 부호를 정해 줄 때. 이 방법은 해가 있다는 것을 보이지는 않는다.
- **1단계.** 유일성을 물으면 두 해의 차 $w$를 잡는다. $w$는 외력이 없고 초깃값이 $0$이며 경계조건의 오른쪽이 $0$인 문제의 해이다.
- **2단계.** 방정식의 양쪽에 $\partial_tu$를 곱해 $\Omega$에서 적분한다.
- **3단계.** 공간의 미분을 부분적분으로 옮겨 $\frac{d}{dt}\int_\Omega e_u$와 경계의 항 $c^2\int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma$로 나눈다.
- **4단계.** 경계조건을 넣어 경계의 항을 $0$ 이하인 것과 어떤 양의 시각 미분으로 나눈다. 뒤의 것은 에너지에 더한다.
- **5단계.** 고친 에너지가 $0$ 이상이고 늘지 않는다는 것에서 결론을 낸다. 남은 항이 에너지의 상수배로 눌리면 그론월 꼴의 어림을 쓴다.
- **쓸 수 없는 때.** 경계조건이 부호를 주지 않을 때, 해가 $\partial_tu$를 곱해 적분할 만큼 매끄럽지 않을 때. 또 이 방법이 주는 것은 제곱의 적분의 크기이므로 $|u|$의 최댓값은 바로 나오지 않는다.

**경계까지 이어지는 해.** 연속함수 $u : \overline{\Omega} \times [0, T) \to \mathbb{R}$가 $\Omega \times (0, T)$에서 두 번 연속미분가능하고, $\partial_1u, \dots, \partial_nu, \partial_tu$는 $\overline{\Omega} \times [0, T)$의 연속함수로, $\partial_t\partial_1u, \dots, \partial_t\partial_nu, \partial_t\partial_tu, \operatorname{lap} u$는 $\overline{\Omega} \times (0, T)$의 연속함수로 넓혀질 때 $u \in \mathcal{W}_T(\Omega)$로 쓴다. 넓힌 함수는 하나뿐이고 같은 기호로 쓴다. $u \in \mathcal{W}_T(\Omega)$이면 $u$는 $\overline{\Omega} \times (0, T)$의 연속함수 $h = \partial_t\partial_tu - c^2\operatorname{lap} u$를 외력으로 하는 방정식의 해이다. $0 \le t < T$에서
$$
\mathfrak{E}_u(t) = \int_\Omega e_u(x, t)\,dx
$$
를 $u$의 $\Omega$에서의 **에너지**(energy)라 한다. $\mathcal{W}_T(\Omega)$는 이 항목에서만 쓰는 기호이다.

다음이 성립한다. (1)과 (2)에서 $\Omega$의 [[bounded-domain-with-smooth-boundary|경계는 매끄럽고]], $\partial_\nu u$는 [[divergence-theorem-on-smooth-domains|바깥쪽 법선도함수]], $d\sigma$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 것이다. $n = 1$이면 경계 위의 적분은 끝점에서의 값의 합이다.

1. (**에너지 등식**) $u \in \mathcal{W}_T(\Omega)$이고 $h = \partial_t\partial_tu - c^2\operatorname{lap} u$이면 $\mathfrak{E}_u$는 $[0, T)$에서 연속이고 $(0, T)$에서 연속미분가능하며
   $$
   \begin{aligned}
   \mathfrak{E}_u'(t) &= c^2\int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma \\
   &\quad + \int_\Omega h\,\partial_tu\,dx
   \end{aligned}
   $$
   이다.
2. (**네 가지 경계조건**) $u \in \mathcal{W}_T(\Omega)$이고 $h = 0$이며, $\alpha, \beta : \partial\Omega \to \mathbb{R}$는 연속이고 $0$ 이상이라 하자. 조건은 $\partial\Omega \times (0, T)$의 모든 점에서 요구한다.
   - (i) (디리클레) $u = 0$이면 $\mathfrak{E}_u$는 $[0, T)$에서 상수이다.
   - (ii) (노이만) $\partial_\nu u = 0$이면 $\mathfrak{E}_u$는 $[0, T)$에서 상수이다.
   - (iii) (로뱅) $\partial_\nu u + \beta u = 0$이면
     $$
     \mathfrak{E}_u(t) + \frac{c^2}{2}\int_{\partial\Omega} \beta\,u(\cdot, t)^2\,d\sigma
     $$
     은 $[0, T)$에서 상수이다.
   - (iv) (흡수) $\partial_\nu u = -\alpha\,\partial_tu$이면 $\mathfrak{E}_u$는 $[0, T)$에서 [[derivative-and-monotonicity|단조감소]]이고 $(0, T)$에서 $\mathfrak{E}_u'(t) = -c^2\int_{\partial\Omega} \alpha\,(\partial_tu)^2\,d\sigma$이다.
   - (v) (유일성) $u_1, u_2 \in \mathcal{W}_T(\Omega)$의 외력이 같고 초깃값이 같으며, $w = u_1 - u_2$가 (i)–(iv)의 조건 가운데 하나를 만족하면 $\overline{\Omega} \times [0, T)$에서 $u_1 = u_2$이다. $\Omega$는 연결이 아니어도 된다.
3. (**상자**) $\overline{\Omega} = Q$가 $a$와 $b$가 정하는 비퇴화 [[closed-box-in-rn|닫힌 상자]]이고 $\Omega = \{x : a_i < x_i < b_i\}$라 하자. $u \in \mathcal{W}_T(\Omega)$이고 $h = \partial_t\partial_tu - c^2\operatorname{lap} u$라 하고 $z_i = \partial_tu\,\partial_iu$로 쓴다. 좌표 끼워 넣기 $j_{i,\sigma}$와 상자 $Q_{\hat{\imath}}$은 [[boundary-of-a-cube|입방체의 경계]]의 것이다. $\mathfrak{E}_u$는 $[0, T)$에서 연속이고 $(0, T)$에서 연속미분가능하며, $n \ge 2$이면
   $$
   \begin{aligned}
   &\mathfrak{E}_u'(t) = \int_\Omega h\,\partial_tu\,dx \\
   &\ + c^2\sum_{i=1}^{n} \int_{Q_{\hat{\imath}}} \bigl( z_i(j_{i,b_i}(s), t) \\
   &\qquad\qquad - z_i(j_{i,a_i}(s), t) \bigr)\,ds
   \end{aligned}
   $$
   이고, $n = 1$이면 둘째 줄과 셋째 줄이 $c^2\bigl(z_1(b_1e_1, t) - z_1(a_1e_1, t)\bigr)$이다. 면 $\{x \in Q : x_i = a_i\}$, $\{x \in Q : x_i = b_i\}$마다 모든 $t \in (0, T)$에서 $u = 0$이거나 모든 $t \in (0, T)$에서 $\partial_iu = 0$이고 $h = 0$이면 $\mathfrak{E}_u$는 상수이다. $u_1, u_2 \in \mathcal{W}_T(\Omega)$의 외력과 초깃값이 같고 $u_1 - u_2$가 면마다 이 조건을 만족하면 $u_1 = u_2$이다.
4. (**파동을 모두 내보내는 끝**) $n = 1$, $0 < r < R$이고 $\Omega = (-R, R)$라 하자. $f : \mathbb{R} \to \mathbb{R}$는 두 번 연속미분가능하고 $g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하며 둘 다 $[-r, r]$ 밖에서 $0$이라 하자. $u$를 $f$, $g$의 [[dalembert-formula|달랑베르 식]]을 $[-R, R] \times [0, \infty)$로 제한한 것이라 하자.
   - (i) $u$는 $\mathcal{W}_\infty(\Omega)$의 원소 가운데 외력이 $0$이고 초깃값이 $f$, $g$이며 모든 $t > 0$과 양 끝에서
     $$
     c\,\partial_\nu u = -\partial_tu
     $$
     인 오직 하나의 것이다.
   - (ii) $t \ge (R + r)/c$이면 $[-R, R]$의 모든 점에서
     $$
     u(x, t) = \frac{1}{2c}\int_{-r}^{r} g
     $$
     이고 $\mathfrak{E}_u(t) = 0$이다.
   - (iii) $\mathfrak{E}_u(0) = \frac{1}{2}\int_{-r}^{r} (g^2 + c^2f'^2)$이고, 오른쪽 끝과 왼쪽 끝으로 나간 에너지는 차례로
     $$
     \begin{aligned}
     &c\int_0^{2R/c} \partial_tu(R, t)^2\,dt \\
     &\quad = \frac{1}{4}\int_{-r}^{r} (g - cf')^2, \\
     &c\int_0^{2R/c} \partial_tu(-R, t)^2\,dt \\
     &\quad = \frac{1}{4}\int_{-r}^{r} (g + cf')^2
     \end{aligned}
     $$
     이며 그 합은 $\mathfrak{E}_u(0)$이다.
:::

:::english
Let $n$ be a natural number and $c$ a positive real number. Points $(x, t)$, $\partial_t$, $\operatorname{grad}$, $\operatorname{lap}$, solutions and initial data are those of the entry on the wave equation in several dimensions, and the energy density $e_u = \frac{1}{2}(\partial_tu)^2 + \frac{c^2}{2}\lVert \operatorname{grad} u \rVert^2$ is that of the entry on the energy in a backward light cone. Let $0 < T$, where $T$ is real or $\infty$, and let $\Omega \subseteq \mathbb{R}^n$ be a nonempty bounded open set with closure $\overline{\Omega}$ and boundary $\partial\Omega$.

The **energy method** is the following procedure for deciding, without a formula for the solution, whether a solution of the wave equation in a region with boundary is unique and whether its energy is conserved or decreases.

- **When it applies.** The solution extends to the boundary in the sense below, and the boundary condition determines the sign of the product of $\partial_tu$ and the outward normal derivative. The method does not show that a solution exists.
- **Step 1.** For uniqueness, take the difference $w$ of two solutions. It solves the problem with no forcing term, zero initial data and zero right-hand side in the boundary condition.
- **Step 2.** Multiply both sides of the equation by $\partial_tu$ and integrate over $\Omega$.
- **Step 3.** Move the space derivatives by integration by parts, which splits the result into $\frac{d}{dt}\int_\Omega e_u$ and the boundary term $c^2\int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma$.
- **Step 4.** Insert the boundary condition and split the boundary term into a part that is at most $0$ and the time derivative of some quantity. Add the latter to the energy.
- **Step 5.** Conclude from the fact that the modified energy is nonnegative and does not increase. If the remaining terms are bounded by a multiple of the energy, use an estimate of Gronwall type.
- **When it does not apply.** The boundary condition gives no sign, or the solution is not smooth enough to multiply by $\partial_tu$ and integrate. Moreover, the method controls integrals of squares, so the maximum of $|u|$ does not follow directly.

**Solutions that extend to the boundary.** We write $u \in \mathcal{W}_T(\Omega)$ if the continuous function $u : \overline{\Omega} \times [0, T) \to \mathbb{R}$ is twice continuously differentiable on $\Omega \times (0, T)$, the functions $\partial_1u, \dots, \partial_nu, \partial_tu$ extend to continuous functions on $\overline{\Omega} \times [0, T)$, and $\partial_t\partial_1u, \dots, \partial_t\partial_nu, \partial_t\partial_tu, \operatorname{lap} u$ extend to continuous functions on $\overline{\Omega} \times (0, T)$. The extensions are unique and are written with the same symbols. If $u \in \mathcal{W}_T(\Omega)$, then $u$ is a solution of the equation whose forcing term is the continuous function $h = \partial_t\partial_tu - c^2\operatorname{lap} u$ on $\overline{\Omega} \times (0, T)$. For $0 \le t < T$, $\mathfrak{E}_u(t) = \int_\Omega e_u(x, t)\,dx$ is the **energy** of $u$ in $\Omega$. The symbol $\mathcal{W}_T(\Omega)$ is used in this entry only.

The following hold. In (1) and (2) the boundary of $\Omega$ is smooth, $\partial_\nu u$ is the outward normal derivative and $d\sigma$ refers to the integral over a smooth boundary. For $n = 1$ the integral over the boundary is the sum of the values at the end points.

1. (Energy identity) If $u \in \mathcal{W}_T(\Omega)$ and $h = \partial_t\partial_tu - c^2\operatorname{lap} u$, then $\mathfrak{E}_u$ is continuous on $[0, T)$ and continuously differentiable on $(0, T)$ with $\mathfrak{E}_u'(t) = c^2\int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma + \int_\Omega h\,\partial_tu\,dx$.
2. (Four boundary conditions) Let $u \in \mathcal{W}_T(\Omega)$ with $h = 0$, and let $\alpha, \beta : \partial\Omega \to \mathbb{R}$ be continuous and nonnegative. The conditions are required at all points of $\partial\Omega \times (0, T)$.
   - (i) (Dirichlet) If $u = 0$, then $\mathfrak{E}_u$ is constant on $[0, T)$.
   - (ii) (Neumann) If $\partial_\nu u = 0$, then $\mathfrak{E}_u$ is constant on $[0, T)$.
   - (iii) (Robin) If $\partial_\nu u + \beta u = 0$, then $\mathfrak{E}_u(t) + \frac{c^2}{2}\int_{\partial\Omega} \beta\,u(\cdot, t)^2\,d\sigma$ is constant on $[0, T)$.
   - (iv) (Absorbing) If $\partial_\nu u = -\alpha\,\partial_tu$, then $\mathfrak{E}_u$ is decreasing (in the weak sense) on $[0, T)$, and $\mathfrak{E}_u'(t) = -c^2\int_{\partial\Omega} \alpha\,(\partial_tu)^2\,d\sigma$ on $(0, T)$.
   - (v) (Uniqueness) If $u_1, u_2 \in \mathcal{W}_T(\Omega)$ have the same forcing term and the same initial data, and $w = u_1 - u_2$ satisfies one of the conditions in (i)–(iv), then $u_1 = u_2$ on $\overline{\Omega} \times [0, T)$. Here $\Omega$ need not be connected.
3. (Boxes) Let $\overline{\Omega} = Q$ be the nondegenerate closed box determined by $a$ and $b$, and $\Omega = \{x : a_i < x_i < b_i\}$. Let $u \in \mathcal{W}_T(\Omega)$, $h = \partial_t\partial_tu - c^2\operatorname{lap} u$, and write $z_i = \partial_tu\,\partial_iu$. The maps $j_{i,\sigma}$ that insert a coordinate and the boxes $Q_{\hat{\imath}}$ are those of the entry on the boundary of a cube. Then $\mathfrak{E}_u$ is continuous on $[0, T)$ and continuously differentiable on $(0, T)$. For $n \ge 2$, $\mathfrak{E}_u'(t) = \int_\Omega h\,\partial_tu\,dx + c^2\sum_{i=1}^{n} \int_{Q_{\hat{\imath}}} \bigl( z_i(j_{i,b_i}(s), t) - z_i(j_{i,a_i}(s), t) \bigr)\,ds$; for $n = 1$ the second term is $c^2\bigl(z_1(b_1e_1, t) - z_1(a_1e_1, t)\bigr)$. If on each face $\{x \in Q : x_i = a_i\}$, $\{x \in Q : x_i = b_i\}$ either $u = 0$ for all $t \in (0, T)$ or $\partial_iu = 0$ for all $t \in (0, T)$, and $h = 0$, then $\mathfrak{E}_u$ is constant. If $u_1, u_2 \in \mathcal{W}_T(\Omega)$ have the same forcing term and initial data and $u_1 - u_2$ satisfies this condition on each face, then $u_1 = u_2$.
4. (Ends that let every wave out) Let $n = 1$, $0 < r < R$ and $\Omega = (-R, R)$. Let $f : \mathbb{R} \to \mathbb{R}$ be twice and $g : \mathbb{R} \to \mathbb{R}$ once continuously differentiable, both zero outside $[-r, r]$. Let $u$ be the restriction of the d'Alembert expression of $f$, $g$ to $[-R, R] \times [0, \infty)$.
   - (i) $u$ is the only element of $\mathcal{W}_\infty(\Omega)$ with forcing term $0$ and initial data $f$, $g$ that satisfies $c\,\partial_\nu u = -\partial_tu$ at both ends for all $t > 0$.
   - (ii) For $t \ge (R + r)/c$, $u(x, t) = \frac{1}{2c}\int_{-r}^{r} g$ at all points of $[-R, R]$, and $\mathfrak{E}_u(t) = 0$.
   - (iii) $\mathfrak{E}_u(0) = \frac{1}{2}\int_{-r}^{r} (g^2 + c^2f'^2)$, and the energies that leave through the right and the left end are $c\int_0^{2R/c} \partial_tu(R, t)^2\,dt = \frac{1}{4}\int_{-r}^{r} (g - cf')^2$ and $c\int_0^{2R/c} \partial_tu(-R, t)^2\,dt = \frac{1}{4}\int_{-r}^{r} (g + cf')^2$. Their sum is $\mathfrak{E}_u(0)$.
:::

## 직관

힘에 속도를 곱하면 일률입니다. 방정식에 $\partial_tu$를 곱하는 것은 운동 법칙에 속도를 곱해 에너지의 수지를 적는 일이고, 그래서 다른 것이 아니라 $\partial_tu$를 곱합니다.

3단계를 마치면 영역 안의 에너지가 바뀌는 길은 둘만 남습니다. 외력이 하는 일과, 경계에서 드나드는 것입니다. 경계의 항 $c^2\,\partial_tu\,\partial_\nu u$를 보고 경계조건을 읽으면 그 뜻이 드러납니다.

- 붙잡은 경계에서는 경계가 움직이지 않으므로($\partial_tu = 0$) 일을 하지 않습니다.
- 놓아둔 경계에서는 힘이 없으므로($\partial_\nu u = 0$) 일을 하지 않습니다.
- 용수철로 묶은 경계에서는 에너지가 용수철로 들어갔다 나옵니다. 용수철에 든 에너지 $\frac{c^2}{2}\beta u^2$까지 세면 보존됩니다.
- 흡수하는 경계에서는 경계의 속도와 반대로 힘이 작용하여 에너지가 빠져나가기만 합니다.

공간이 한 차원이고 $\alpha = 1/c$이면 흡수하는 끝은 밖으로 나가는 파동 $F(x - ct)$가 본래 만족하는 식 $\partial_1u = -\frac{1}{c}\partial_tu$와 같습니다. 끝이 거기에 있다는 것을 파동이 알아채지 못하므로 반사가 없습니다. 넓은 공간의 파동을 유한한 구간에서 계산할 때 끝에 이런 조건을 두는 까닭입니다.

구간에서의 계산은 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]에서 이미 했습니다. 여기서 더한 것은 공간의 차원과 경계조건의 가짓수입니다.

## 왜 올바른가

**경계에서의 시각 미분.** $u \in \mathcal{W}_T(\Omega)$이면 모든 $x \in \overline{\Omega}$와 $s, t \in [0, T)$에서
$$
\begin{aligned}
&u(x, t) - u(x, s) \\
&\quad = \int_s^t \partial_tu(x, \tau)\,d\tau \qquad (\dagger)
\end{aligned}
$$
입니다. $x \in \Omega$이면 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 (6)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 첫째 꼴]]의 (2)이고, $x \in \partial\Omega$이면 $\Omega$의 점에서 $x$로 가는 극한을 취합니다. $\partial_tu$는 콤팩트 집합 $\overline{\Omega} \times [s, t]$에서 [[continuous-on-compact-is-uniformly-continuous|고르게 연속]]이므로 적분도 수렴합니다. 따라서 [[fundamental-theorem-of-calculus-second-form|둘째 꼴]]의 (4)에 의해 경계의 점 $x$에서도 $u(x, \cdot)$의 도함수는 넓힌 함수 $\partial_tu(x, \cdot)$입니다. 특히 경계의 어떤 점에서 모든 $t \in (0, T)$에 대하여 $u = 0$이면 그 점에서 $\partial_tu = 0$입니다.

**에너지의 미분.** $e_u$는 $\overline{\Omega} \times [0, T)$의 연속함수로 넓혀지고
$$
\begin{aligned}
\partial_te_u &= \partial_tu\,\partial_t\partial_tu \\
&\quad + c^2\langle \operatorname{grad} u, \operatorname{grad} \partial_tu \rangle
\end{aligned}
$$
는 $\overline{\Omega} \times (0, T)$의 연속함수로 넓혀집니다. 여기서 $\partial_t\partial_ju = \partial_j\partial_tu$([[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2))를 썼습니다. 시각의 콤팩트한 구간마다 이 함수들은 유계이고 $\Omega$도 유계이므로, [[parameter-integrals-over-open-sets|매개변수가 있는 열린집합 위의 적분]]의 (1)과 (4)에 의해 $\mathfrak{E}_u$는 $[0, T)$에서 연속이고 $(0, T)$에서 연속미분가능하며 $\mathfrak{E}_u'(t) = \int_\Omega \partial_te_u(x, t)\,dx$입니다. 여기까지는 $\Omega$의 경계가 매끄럽지 않아도 됩니다.

**(1) 에너지 등식.** $0 < t < T$를 고정합니다. $u(\cdot, t)$는 $C^1(\overline{\Omega})$와 $C^2(\Omega)$의 원소이고 $\operatorname{lap} u(\cdot, t)$는 유계이며, $\partial_tu(\cdot, t)$는 $C^1(\overline{\Omega})$의 원소입니다. [[divergence-theorem-on-smooth-domains|매끄러운 경계의 발산 정리]]의 (3)을 $v = \partial_tu(\cdot, t)$로 쓰면
$$
\begin{aligned}
&\int_\Omega \langle \operatorname{grad} u, \operatorname{grad} \partial_tu \rangle \\
&= \int_{\partial\Omega} \partial_tu\,\partial_\nu u\,d\sigma - \int_\Omega \partial_tu\operatorname{lap} u
\end{aligned}
$$
입니다. 이것을 $\int_\Omega \partial_te_u$에 넣으면 $\int_\Omega \partial_tu(\partial_t\partial_tu - c^2\operatorname{lap} u) = \int_\Omega h\,\partial_tu$가 남습니다.

**(2) 네 가지 경계조건.** (i)에서는 위에서 본 대로 경계에서 $\partial_tu = 0$이고 (ii)에서는 $\partial_\nu u = 0$이므로 $(0, T)$에서 $\mathfrak{E}_u' = 0$입니다. (iv)에서는 적은 식이 바로 나오고 그 값은 $0$ 이하입니다. $\mathfrak{E}_u$가 $[0, T)$에서 연속이므로 [[derivative-and-monotonicity|도함수의 부호와 단조]]에 의해 상수이거나 단조감소입니다.

(iii)에서 $b(t) = \int_{\partial\Omega} \beta\,u(\cdot, t)^2\,d\sigma$로 둡니다. $u$는 $\partial\Omega \times [0, T)$에서 연속이므로 $s \to t$일 때 $u(\cdot, s)^2$은 $\partial\Omega$에서 $u(\cdot, t)^2$으로 고르게 수렴하고, [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $b$는 연속입니다. $0 < t < T$이면 $(\dagger)$에 의해
$$
\frac{u(x, s) - u(x, t)}{s - t}
$$
는 $s \to t$일 때 $x \in \partial\Omega$에 대하여 고르게 $\partial_tu(x, t)$로 수렴하고, $u(x, s) + u(x, t)$는 고르게 $2u(x, t)$로 수렴합니다. 곱해서 적분하면 $b'(t) = 2\int_{\partial\Omega} \beta u\,\partial_tu\,d\sigma$입니다. (1)에 $\partial_\nu u = -\beta u$를 넣으면 $\mathfrak{E}_u'(t) = -c^2\int_{\partial\Omega} \beta u\,\partial_tu\,d\sigma = -\frac{c^2}{2}b'(t)$이므로 $\mathfrak{E}_u + \frac{c^2}{2}b$의 도함수는 $0$입니다.

(v) $w \in \mathcal{W}_T(\Omega)$의 외력은 $\Omega \times (0, T)$에서 $0$이므로 연속에 의해 $\overline{\Omega} \times (0, T)$에서 $0$입니다. $\mathfrak{F}$를 (iii)에서는 $\mathfrak{E}_w + \frac{c^2}{2}\int_{\partial\Omega} \beta w^2\,d\sigma$, 나머지에서는 $\mathfrak{E}_w$라 합시다. $\mathfrak{F}$는 $0$ 이상이고 단조감소입니다. $w(\cdot, 0) = 0$이므로 여러 차원의 파동방정식의 (6)에 의해 $\operatorname{grad} w(\cdot, 0) = 0$이고, $\partial_tw(\cdot, 0) = 0$이며, 경계에서도 연속에 의해 $w(\cdot, 0) = 0$입니다. 따라서 $\mathfrak{F}(0) = 0$이고 모든 $t$에서 $\mathfrak{F}(t) = 0$, 곧 $\mathfrak{E}_w(t) = 0$입니다. $e_w$는 연속이고 $0$ 이상이므로 [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $\Omega$에서 $\partial_tw = 0$이고, $(\dagger)$에 의해 $w(x, t) = w(x, 0) = 0$입니다. $x$마다 시각의 방향으로만 따라갔으므로 $\Omega$가 연결이라는 것은 쓰지 않았습니다.

**(3) 상자.** 앞의 "에너지의 미분"은 상자에서도 성립하므로 $\int_\Omega \operatorname{div}(\partial_tu\operatorname{grad} u)$만 구하면 됩니다. $t$를 고정하고 $X = \partial_tu\operatorname{grad} u$라 하면 $X$는 $Q$에서 연속, $\Omega$에서 연속미분가능하고 $\operatorname{div} X = \langle \operatorname{grad} \partial_tu, \operatorname{grad} u \rangle + \partial_tu\operatorname{lap} u$는 유계입니다. 작은 $\delta > 0$에 대하여 $Q$의 모든 변을 양쪽에서 $\delta$씩 줄인 상자를 $Q^\delta$라 하면, $\Omega$는 $Q^\delta$를 포함하는 열린집합이므로 [[stokes-theorem-on-a-box|상자 위의 스토크스 정리]]의 (4)에 의해 $n \ge 2$일 때
$$
\begin{aligned}
&\int_{Q^\delta} \operatorname{div} X \\
&= \sum_{i=1}^{n} \int_{(Q^\delta)_{\hat{\imath}}} \bigl( z_i(j_{i,b_i-\delta}(s), t) \\
&\qquad\qquad - z_i(j_{i,a_i+\delta}(s), t) \bigr)\,ds
\end{aligned}
$$
입니다. $\delta \to 0$으로 보냅니다. $Q - Q^\delta$의 부피가 $0$으로 가고 $\operatorname{div} X$가 유계이므로 왼쪽은 $\int_\Omega \operatorname{div} X$로 수렴합니다. $z_i(\cdot, t)$는 $Q$에서 고르게 연속이므로 피적분함수는 $\delta = 0$일 때의 것으로 고르게 가까워지고, $Q_{\hat{\imath}} - (Q^\delta)_{\hat{\imath}}$의 부피도 $0$으로 가므로 오른쪽은 적은 식으로 수렴합니다. $n = 1$이면 같은 항목의 $k = 1$인 식을 씁니다. 면에서 $u = 0$이면 그 면에서 $\partial_tu = 0$이므로 어느 조건에서든 $z_i = 0$이고 $\mathfrak{E}_u' = 0$입니다. 유일성은 (2)의 (v)와 같습니다.

**(4) 파동을 모두 내보내는 끝.** 달랑베르 식은 $\mathbb{R}^2$에서 두 번 연속미분가능한 해이므로 그 제한은 $\mathcal{W}_\infty(\Omega)$의 원소이고 외력은 $0$, 초깃값은 $f$, $g$입니다. $x \ge r$이고 $t \ge 0$이면 $x + ct \ge r$이므로
$$
\begin{aligned}
u(x, t) &= P(x - ct), \\
P(s) &= \tfrac{1}{2}f(s) + \tfrac{1}{2c}\int_s^r g
\end{aligned}
$$
입니다. $r < R$이므로 $x = R$의 둘레에서 이 식을 쓸 수 있고 $\partial_\nu u = \partial_1u = P'(R - ct) = -\frac{1}{c}\partial_tu$입니다. 같은 방법으로 $x \le -r$이면 $u(x, t) = N(x + ct)$, $N(s) = \frac{1}{2}f(s) + \frac{1}{2c}\int_{-r}^s g$이고, $x = -R$에서 $\partial_\nu u = -\partial_1u = -\frac{1}{c}\partial_tu$입니다. 하나뿐이라는 것은 $\alpha = 1/c$인 (2)의 (iv)와 (v)입니다.

(ii) $|x| \le R$이고 $ct \ge R + r$이면 $x + ct \ge r$, $x - ct \le -r$이므로 달랑베르 식에서 $f$의 항은 $0$이고 적분은 $\int_{-r}^r g$입니다. 일계 편도함수가 모두 $0$이므로 에너지도 $0$입니다.

(iii) 첫 식은 초깃값을 넣은 것입니다. $\partial_tu(R, t) = -cP'(R - ct)$이고 $cP' = \frac{1}{2}(cf' - g)$이므로 $s = R - ct$로 [[change-of-variables|치환]]하면
$$
\begin{aligned}
&c\int_0^{2R/c} \partial_tu(R, t)^2\,dt \\
&= \int_{-R}^{R} c^2P'(s)^2\,ds = \frac{1}{4}\int_{-r}^{r} (g - cf')^2
\end{aligned}
$$
입니다. 왼쪽 끝도 $cN' = \frac{1}{2}(cf' + g)$로 같습니다. 두 값을 더하면 $\frac{1}{4}\int (2g^2 + 2c^2f'^2) = \mathfrak{E}_u(0)$입니다.

## 예시와 반례

:::example[마찰이 있고 경계를 용수철로 묶은 막의 유일성]
경계가 매끄러운 $\Omega$에서 $\kappa \ge 0$, $\beta \ge 0$일 때
$$
\begin{aligned}
&\partial_t\partial_tu = c^2\operatorname{lap} u - 2\kappa\,\partial_tu + h_0, \\
&\partial_\nu u + \beta u = k \quad (\partial\Omega \text{에서})
\end{aligned}
$$
의 해가 $\mathcal{W}_T(\Omega)$ 안에서 초깃값마다 많아야 하나임을 보입니다. $h_0$과 $k$는 주어진 연속함수입니다.

**1단계.** 두 해의 차 $w$는 $\partial_t\partial_tw - c^2\operatorname{lap} w = -2\kappa\,\partial_tw$와 $\partial_\nu w + \beta w = 0$을 만족하고 초깃값이 $0$입니다.

**2단계와 3단계.** (1)을 $h = -2\kappa\,\partial_tw$로 쓰면
$$
\begin{aligned}
\mathfrak{E}_w'(t) &= c^2\int_{\partial\Omega} \partial_tw\,\partial_\nu w\,d\sigma \\
&\quad - 2\kappa\int_\Omega (\partial_tw)^2\,dx
\end{aligned}
$$
입니다.

**4단계.** $\partial_\nu w = -\beta w$를 넣으면 경계의 항은 $-c^2\int_{\partial\Omega} \beta w\,\partial_tw\,d\sigma$이고, 이것은 $-\frac{c^2}{2}\int_{\partial\Omega} \beta w^2\,d\sigma$의 시각 미분입니다. 왼쪽으로 옮겨
$$
\mathfrak{F}(t) = \mathfrak{E}_w(t) + \frac{c^2}{2}\int_{\partial\Omega} \beta w^2\,d\sigma
$$
로 두면 $\mathfrak{F}'(t) = -2\kappa\int_\Omega (\partial_tw)^2\,dx \le 0$입니다.

**5단계.** $\mathfrak{F}(0) = 0$이고 $\mathfrak{F} \ge 0$이므로 $\mathfrak{F} = 0$입니다. 따라서 $\partial_tw = 0$이고 $w(x, t) = w(x, 0) = 0$입니다.
:::

:::example[가운데를 친 줄의 에너지가 양 끝으로 반씩 나간다]
(4)에서 $f = 0$이면 처음 에너지는 $\frac{1}{2}\int g^2$이고 양 끝으로 $\frac{1}{4}\int g^2$씩 나갑니다. $t \ge (R + r)/c$에는 줄이 높이 $\frac{1}{2c}\int g$에서 편평하게 멈춥니다. 에너지가 $0$이 되어도 높이가 $0$으로 돌아가는 것은 아닙니다. 이 조건은 줄의 높이를 말하지 않고 기울기와 속도만 말하기 때문입니다.

$g = cf'$이면 오른쪽 끝으로 나가는 에너지는 $0$입니다. 이때 $u(x, t) = f(x + ct)$이고 파동은 왼쪽으로만 갑니다.
:::

:::counterexample[로뱅 조건의 계수가 음수일 때]
$n = 1$, $\Omega = (-1, 1)$이고 $k > 0$일 때 $u(x, t) = e^{ckt}\cosh(kx)$를 봅니다. 여기서 $\cosh y = \frac{1}{2}(e^y + e^{-y})$, $\sinh y = \frac{1}{2}(e^y - e^{-y})$이고 서로가 서로의 도함수입니다. $\theta = \sinh k/\cosh k > 0$으로 둡니다. $\partial_t\partial_tu = c^2k^2u = c^2\,\partial_1\partial_1u$이므로 해이고, 양 끝에서 $\partial_\nu u = k\theta u$이므로 $\beta = -k\theta < 0$인 로뱅 조건을 만족합니다. (2)의 (iii)의 양은 여전히 상수인데, 계산하면
$$
\begin{aligned}
&\tfrac{1}{2}c^2k^2e^{2ckt} \\
&\ \cdot \int_{-1}^{1} (\cosh^2 kx + \sinh^2 kx)\,dx \\
&\quad - c^2k\theta\,e^{2ckt}\cosh^2 k = 0
\end{aligned}
$$
입니다. 첫 항의 적분이 $\frac{2}{k}\sinh k\cosh k$이기 때문입니다. 고친 에너지가 $0$인데 해는 $0$이 아니고 한없이 커집니다. 고친 에너지가 $0$ 이상이라는 것을 쓸 수 없으므로 5단계가 막힙니다. 이 계산이 유일성이 거짓임을 보이는 것은 아닙니다. 이 방법이 그대로는 답을 주지 않는다는 것입니다.
:::

:::counterexample[흡수 경계에서 시각을 거꾸로 돌릴 수 없다]
(4)에서 $f = 0$이고 $\int g = 0$이지만 $g$가 영함수가 아니면, $t \ge (R + r)/c$에서 $u = 0$입니다. 영함수도 같은 방정식과 같은 경계조건을 만족하므로, 시각 $2R/c$에서의 높이와 속도가 같은 두 해의 과거가 서로 다릅니다. 디리클레와 노이만과 로뱅 조건에서는 에너지가 보존되므로 시각을 거꾸로 보아도 유일하지만, 흡수 조건에서는 $t$가 늘어나는 쪽으로만 유일합니다. 시각을 뒤집으면 $\partial_\nu u = \alpha\,\partial_tu$가 되어 (iv)의 부호가 바뀝니다.
:::

:::counterexample[에너지가 작아도 높이는 작지 않다]
$n = 3$이고 $\varphi$가 $C(0, 1)$ 밖에서 $0$이고 $\varphi(0) = 1$인 [[smooth-bump-functions|매끄러운 범프 함수]]라 합시다. $0 < \varepsilon < 1$에서 $f_\varepsilon(x) = \varphi(x/\varepsilon)$의 최댓값은 늘 $1$ 이상이지만, $y = x/\varepsilon$으로 치환하면 $\int \lVert \operatorname{grad} f_\varepsilon \rVert^2 = \varepsilon\int \lVert \operatorname{grad} \varphi \rVert^2$이므로 처음 속도가 $0$일 때의 에너지는 얼마든지 작습니다. 에너지만으로는 최댓값을 누를 수 없고, 더 높은 미분의 에너지나 다른 방법이 필요합니다.
:::

## 확인 질문

:::check[노이만 조건에서 $\Omega$가 서로 떨어진 두 조각이면 한 조각에만 상수를 더한 해가 있습니다. 유일성에 어긋나지 않습니까?]
어긋나지 않습니다. 한 조각에서 $1$, 다른 조각에서 $0$인 함수는 외력이 없고 노이만 조건을 만족하는 해이지만 초깃값이 $0$이 아닙니다. 초깃값까지 같은 두 해는 같습니다. 시각이 없는 노이만 문제에서는 초깃값이 없으므로 이런 상수를 정할 수 없습니다.
:::

:::check[경계의 일부는 붙잡고 나머지는 놓아둔 상자에서도 에너지가 보존됩니까?]
면을 단위로 나눈 것이면 그렇습니다. (3)은 면마다 둘 가운데 하나를 고르는 것을 허락합니다. 경계가 매끄러운 영역에서도 경계의 항 $\partial_tu\,\partial_\nu u$는 점마다 $0$이므로, $\mathcal{W}_T(\Omega)$의 해라면 경계의 점마다 둘 가운데 하나가 모든 시각에 성립하는 것으로 충분합니다.
:::
