---
title: 아다마르 공식
title_en: Hadamard's Formula
aliases: [에너지의 경계 공식, 모양 미분의 경계 적분 꼴, Hadamard formula, Hadamard variational formula, boundary form of the shape derivative]
kind: theorem
field: calculus-of-variations
msc: ["49Q10", "35J05", "26B20"]
level: undergrad
summary: 평면의 원판, 두 동심원 사이, 직사각형에서 해가 경계까지 두 번 연속미분가능하다고 가정하면, 에너지의 모양 미분은 해의 법선 방향 도함수의 제곱과 변형장의 법선 성분을 곱해 경계에서 적분한 값의 −1/2배이다. 경계를 바깥쪽으로 밀면 에너지의 모양 미분은 0 이하이다.
requires: [domain-perturbation, vector-fields-and-forms, derivatives-of-the-perturbation-coefficients, shape-derivative-of-the-dirichlet-energy, divergence-theorem-on-familiar-regions, integral-in-spherical-coordinates, jordan-measurable-set, properties-of-integral-over-jordan-sets, riemann-integral-on-a-box-in-low-dimensions, fubini-theorem-on-a-rectangle, fundamental-theorem-of-calculus-first-form, chain-rule-along-a-curve, symmetry-of-mixed-partial-derivatives, continuously-differentiable-rules, classical-and-weak-solutions, weak-derivatives-of-classical-functions, l2-space-of-an-open-set, square-integrable-functions-on-an-open-set, derivative-of-a-domain-integral]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "Proposition 3.3 의 식 (3.3) (p.7), §3.2 Examples of tensor representations, Non-homogeneous Dirichlet problem, 식 (3.20) 뒤의 g₁ 과 경계 적분 공식 (p.12), 식 (3.28)과 그 뒤의 문단 (p.13), Introduction 의 첫 문단 (p.1), Theorem 1.4 (p.4)"
    checked: original
    note: "출처는 해와 목표의 차의 제곱의 적분에 대한 경계 공식을 영역 적분의 꼴에서 끌어낸다. 이 항목은 에너지에서 같은 길을 가되, 발산이 되는 벡터장을 바로 적고 미분해서 확인한다. 출처의 식 (3.3)은 영역 적분의 두 텐서가 −div(S₁) + S₀ = 0 을 만족한다는 것이고, p.13 에서는 이 등식이 상태방정식과 수반 방정식이 점마다 성립하는 것에 대응한다고 적는다. (3)은 에너지에서 이 등식에 해당한다. 경계에서 해의 접선 방향 도함수가 0 이라는 것을 쓰는 점은 출처와 같다. 출처의 Theorem 1.4 는 경계가 매끄러운 일반적인 영역에서 모양 미분이 법선 성분만으로 정해진다는 구조 정리이고, 이 항목은 세 종류의 영역에서만 말한다. 1907년에 아다마르가 한 일은 출처 p.1 의 서술을 따랐다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$에서 생각한다. $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식]], 변형장과 모양 미분은 [[domain-perturbation|영역의 섭동]], $A'(0) = \operatorname{div} V\,I_2 - [DV] - [DV]^T$는 [[derivatives-of-the-perturbation-coefficients|섭동의 행렬식과 계수행렬]]의 것이고, 에너지 $E$는 [[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 것이다. $y(\theta) = (\cos\theta, \sin\theta)$로 쓴다.

**영역과 경계 적분.** $p \in \mathbb{R}^2$이고 $0 < r < R$이며 $\alpha_1 < \beta_1$, $\alpha_2 < \beta_2$라 하자. $\Omega$는 다음 셋 가운데 하나이다.
- (가) 원판 $\{x : \lVert x - p \rVert < R\}$
- (나) 두 원 사이 $\{x : r < \lVert x - p \rVert < R\}$
- (다) 직사각형 $\{x : \alpha_1 < x_1 < \beta_1,\ \alpha_2 < x_2 < \beta_2\}$

경계 $\partial\Omega$는 (가)에서 반지름이 $R$인 원, (나)에서 두 원, (다)에서 네 변이다. **바깥쪽 단위법벡터** $\nu$는 점 $p + R\,y(\theta)$에서 $y(\theta)$, (나)의 점 $p + r\,y(\theta)$에서 $-y(\theta)$이고, (다)에서는 $x_1 = \beta_1$인 변에서 $e_1$, $x_1 = \alpha_1$인 변에서 $-e_1$, $x_2 = \beta_2$인 변에서 $e_2$, $x_2 = \alpha_2$인 변에서 $-e_2$이다. 꼭짓점은 두 변에 들므로 $\nu$가 든 식은 변마다 그 변의 $\nu$로 읽는다. 원이나 변마다 연속인 함수 $h$의 **경계 적분** $\int_{\partial\Omega} h$는 (가)에서
$$
R\int_0^{2\pi} h(p + R\,y(\theta))\,d\theta
$$
이고, (나)에서는 이 값에 $R$를 $r$로 바꾼 값을 더한 것, (다)에서는 변마다 변의 길이를 따라 적분한 네 값의 합이다. 연속미분가능한 함수 $u$와 경계의 점에서 $\partial_\nu u = \langle \operatorname{grad} u, \nu \rangle$로 쓴다.

1. (발산 정리) $W$가 $\overline{\Omega}$를 포함하는 열린집합 위의 연속미분가능한 벡터장이면
   $$
   \int_\Omega \operatorname{div} W = \int_{\partial\Omega} \langle W, \nu \rangle
   $$
   이다.
2. (경계에서의 기울기) $u$가 $\overline{\Omega}$를 포함하는 열린집합에서 연속미분가능하고 $\partial\Omega$의 모든 점에서 $u = 0$이면, $\partial\Omega$의 모든 점에서
   $$
   \operatorname{grad} u = (\partial_\nu u)\,\nu
   $$
   이다. 직사각형의 꼭짓점에서는 $\operatorname{grad} u$가 영벡터이다.
3. (발산으로 쓰기) $O \subseteq \mathbb{R}^2$이 열린집합이고 $u : O \to \mathbb{R}$가 두 번 연속미분가능하며, $f : O \to \mathbb{R}$는 연속미분가능하고 $O$에서 $-\operatorname{lap} u = f$라 하자. $V$가 $O$ 위의 연속미분가능한 벡터장이면
   $$
   \begin{aligned}
   W = {}&\tfrac12\lVert \operatorname{grad} u \rVert^2\,V \\
   &- \langle V, \operatorname{grad} u \rangle \operatorname{grad} u \\
   &- fu\,V
   \end{aligned}
   $$
   는 연속미분가능하고 $O$에서
   $$
   \begin{aligned}
   \operatorname{div} W = {}&\tfrac12\langle A'(0)\operatorname{grad} u, \operatorname{grad} u \rangle \\
   &- \operatorname{div}(fV)\,u
   \end{aligned}
   $$
   이다.

(4)–(6)에서는 다음을 가정한다. $f : \mathbb{R}^2 \to \mathbb{R}$는 연속미분가능하고, $u$는 $\overline{\Omega}$를 포함하는 어떤 열린집합에서 두 번 연속미분가능하며, $\partial\Omega$에서 $u = 0$이고 $\Omega$에서 $-\operatorname{lap} u = f$이다. 해가 경계까지 이만큼 매끄럽다는 것은 가정이고, 모든 $f$에서 이런 $u$가 있다고 말하지 않는다.

4. (**아다마르 공식**, Hadamard's formula) 모든 변형장 $V$에서
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\quad = -\frac12\int_{\partial\Omega} (\partial_\nu u)^2\,\langle V, \nu \rangle
   \end{aligned}
   $$
   이다.
5. (법선 성분과 부호) 두 변형장의 법선 성분 $\langle V, \nu \rangle$가 $\partial\Omega$에서 같으면 두 방향의 $\mathrm{d}E(\Omega)$는 같다. 특히 $\partial\Omega$에서 $\langle V, \nu \rangle = 0$이면 $\mathrm{d}E(\Omega)[V] = 0$이다. $\partial\Omega$의 모든 점에서 $\langle V, \nu \rangle \ge 0$이면 $\mathrm{d}E(\Omega)[V] \le 0$이다.
6. (직사각형의 꼭짓점) $\Omega$가 직사각형이면 네 꼭짓점에서 $f = 0$이다. 따라서 $f$가 $0$이 아닌 상수함수이면 직사각형에서는 위의 가정을 만족하는 $u$가 없다.
:::

:::english
Work in $\mathbb{R}^2$. Deformation fields and shape derivatives are those of the entry on perturbations of a domain, $A'(0) = \operatorname{div} V\,I_2 - [DV] - [DV]^T$, and $E$ is the energy of the entry on the shape derivative of the Dirichlet energy. Write $y(\theta) = (\cos\theta, \sin\theta)$.

**Domains and boundary integrals.** Let $p \in \mathbb{R}^2$, $0 < r < R$, $\alpha_1 < \beta_1$ and $\alpha_2 < \beta_2$. Let $\Omega$ be one of the following.
- (a) The disc $\{x : \lVert x - p \rVert < R\}$
- (b) The annulus $\{x : r < \lVert x - p \rVert < R\}$
- (c) The rectangle $\{x : \alpha_1 < x_1 < \beta_1,\ \alpha_2 < x_2 < \beta_2\}$

The boundary $\partial\Omega$ is the circle of radius $R$ in (a), the two circles in (b) and the four sides in (c). The **outer unit normal** $\nu$ is $y(\theta)$ at $p + R\,y(\theta)$, $-y(\theta)$ at the point $p + r\,y(\theta)$ in (b), and in (c) it is $e_1$, $-e_1$, $e_2$, $-e_2$ on the sides $x_1 = \beta_1$, $x_1 = \alpha_1$, $x_2 = \beta_2$, $x_2 = \alpha_2$. A vertex lies on two sides, and expressions containing $\nu$ are read on each side with the normal of that side. For a function $h$ continuous on each circle or side, the **boundary integral** $\int_{\partial\Omega} h$ is, in (a),
$$
R\int_0^{2\pi} h(p + R\,y(\theta))\,d\theta ,
$$
in (b) this value plus the value with $R$ replaced by $r$, and in (c) the sum of the four integrals along the sides with respect to length. For a continuously differentiable function $u$ and a boundary point put $\partial_\nu u = \langle \operatorname{grad} u, \nu \rangle$.

1. (Divergence theorem) If $W$ is a continuously differentiable vector field on an open set containing $\overline{\Omega}$, then
   $$
   \int_\Omega \operatorname{div} W = \int_{\partial\Omega} \langle W, \nu \rangle .
   $$
2. (Gradient on the boundary) If $u$ is continuously differentiable on an open set containing $\overline{\Omega}$ and $u = 0$ at every point of $\partial\Omega$, then
   $$
   \operatorname{grad} u = (\partial_\nu u)\,\nu
   $$
   at every point of $\partial\Omega$. At the vertices of a rectangle $\operatorname{grad} u$ is the zero vector.
3. (Writing the integrand as a divergence) Let $O \subseteq \mathbb{R}^2$ be open, $u : O \to \mathbb{R}$ twice continuously differentiable, $f : O \to \mathbb{R}$ continuously differentiable and $-\operatorname{lap} u = f$ on $O$. If $V$ is a continuously differentiable vector field on $O$, then
   $$
   \begin{aligned}
   W = {}&\tfrac12\lVert \operatorname{grad} u \rVert^2\,V \\
   &- \langle V, \operatorname{grad} u \rangle \operatorname{grad} u \\
   &- fu\,V
   \end{aligned}
   $$
   is continuously differentiable and, on $O$,
   $$
   \begin{aligned}
   \operatorname{div} W = {}&\tfrac12\langle A'(0)\operatorname{grad} u, \operatorname{grad} u \rangle \\
   &- \operatorname{div}(fV)\,u .
   \end{aligned}
   $$

In (4)–(6) assume the following: $f : \mathbb{R}^2 \to \mathbb{R}$ is continuously differentiable, $u$ is twice continuously differentiable on some open set containing $\overline{\Omega}$, $u = 0$ on $\partial\Omega$ and $-\operatorname{lap} u = f$ in $\Omega$. That the solution is this smooth up to the boundary is an assumption; it is not claimed that such a $u$ exists for every $f$.

4. (**Hadamard's formula**) For every deformation field $V$,
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\quad = -\frac12\int_{\partial\Omega} (\partial_\nu u)^2\,\langle V, \nu \rangle .
   \end{aligned}
   $$
5. (Normal component and sign) If two deformation fields have the same normal component $\langle V, \nu \rangle$ on $\partial\Omega$, then $\mathrm{d}E(\Omega)$ has the same value in both directions. In particular $\mathrm{d}E(\Omega)[V] = 0$ if $\langle V, \nu \rangle = 0$ on $\partial\Omega$. If $\langle V, \nu \rangle \ge 0$ at every point of $\partial\Omega$, then $\mathrm{d}E(\Omega)[V] \le 0$.
6. (Vertices of a rectangle) If $\Omega$ is a rectangle, then $f = 0$ at its four vertices. Hence, if $f$ is a nonzero constant, no $u$ satisfies the assumptions on a rectangle.
:::

## 직관

테두리에 붙들린 막을 다시 생각합시다. 테두리를 바깥으로 조금 물리면 막이 더 내려앉을 자리가 생깁니다. 얼마나 더 내려앉는지는 테두리 바로 곁에서 막이 얼마나 가파른지에 달려 있습니다. 가파른 곳의 테두리를 물리면 에너지가 많이 줄고, 막이 거의 평평하게 닿는 곳의 테두리는 물려도 별 차이가 없습니다. 가파른 정도가 $\partial_\nu u$이고, 제곱이 나오는 것은 에너지가 기울기의 이차식이기 때문입니다.

테두리를 따라 미끄러지는 방향은 일차항에 보태는 것이 없습니다. 원의 점을 접선 방향으로 밀면 원을 조금 벗어나기는 하지만, 벗어나는 거리는 $t^2$의 크기여서 미분에는 잡히지 않습니다.

영역 적분의 꼴과 견주면 얻은 것과 잃은 것이 있습니다. 경계의 꼴은 짧고 어느 쪽으로 밀어야 에너지가 줄어드는지 바로 보여 줍니다. 그 대신 해가 경계까지 매끄럽다는 가정이 필요합니다. (6)은 그 가정이 생각보다 쉽게 깨진다는 것을 보여 줍니다.

## 증명

:::idea
영역 적분의 피적분함수가 어떤 벡터장의 발산이라는 것을 미분해서 확인하고 발산 정리를 쓴다. 경계에서는 해가 $0$이므로 기울기가 법선 방향이고, 벡터장의 유량이 한 항으로 줄어든다.
:::

:::hint
$\operatorname{grad}\langle V, \operatorname{grad} u \rangle$을 $[DV]^T$와 이계 편도함수로 쓰십시오. 이계 편도함수의 항은 $\frac12\lVert \operatorname{grad} u \rVert^2$에서 나온 것과 지워집니다.
:::

:::hint
(6)에서는 변 위에서 $u = 0$이라는 것을 변의 방향으로 두 번 미분하십시오.
:::

:::proof
"형식 ($k$)"는 벡터장과 형식의, "영역 ($k$)"는 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 번호이다. $G = \overline{\Omega}$는 닫힌 원판이거나 두 원을 포함한 두 원 사이이거나 닫힌 직사각형이고, 콤팩트이며 조르당 가측이다([[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4), [[jordan-measurable-set|조르당 가측 집합과 부피]]의 (4)). $G - \Omega = \partial\Omega$는 $\partial G$에 포함되므로 조르당 가측 집합과 부피의 (5)에 의해 부피가 $0$이고, [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (ii)에 의해 $G$에서 연속인 함수의 $G$ 위의 적분과 $\Omega$ 위의 적분은 같다.

**1의 증명.** (가) 영역 (2)의 (ii)와 (i)이다. (나) 영역 (2)의 (iii)과 (i)에 의해 $\int_G \operatorname{div} W$는 반지름이 $R$인 원에서의 $\langle W, y(\theta) \rangle$의 적분에서 반지름이 $r$인 원에서의 적분을 뺀 것이다. 안쪽 원에서 $\nu = -y(\theta)$이므로 이것은 $\int_{\partial\Omega} \langle W, \nu \rangle$이다.

(다) $W = (W_1, W_2)$라 하자. $\partial_1W_1$과 $\partial_2W_2$는 $G$에서 연속이므로 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (2)와 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5), [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해
$$
\begin{aligned}
&\int_G \partial_1W_1 \\
&\ = \int_{\alpha_2}^{\beta_2} \bigl( W_1((\beta_1, s)) \\
&\qquad\qquad - W_1((\alpha_1, s)) \bigr)\,ds
\end{aligned}
$$
이다. $W_1$은 $x_1 = \beta_1$인 변에서 $\langle W, \nu \rangle$이고 $-W_1$은 $x_1 = \alpha_1$인 변에서 $\langle W, \nu \rangle$이다. 같은 까닭으로 $\int_G \partial_2W_2$는 나머지 두 변에서의 $\langle W, \nu \rangle$의 적분의 합이다. 둘을 더한다.

**2의 증명.** 반지름이 $\rho$인 원의 점에서, $\theta$의 함수 $u(p + \rho\,y(\theta))$는 $0$이므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)에 의해 $\rho\langle \operatorname{grad} u, y'(\theta) \rangle = 0$이다. $y(\theta)$와 $y'(\theta) = (-\sin\theta, \cos\theta)$는 정규직교 기저이므로 $\operatorname{grad} u = \langle \operatorname{grad} u, y(\theta) \rangle\,y(\theta)$이다. $\nu = \pm y(\theta)$이고 부호는 두 번 곱해져 사라지므로 진술의 등식이 나온다. 직사각형에서 $x_1 = \beta_1$이거나 $x_1 = \alpha_1$인 변에서는 $s$의 함수 $u((x_1, s))$가 $0$이므로 변의 모든 점에서, 끝점을 포함하여, $\partial_2u = 0$이고 $\operatorname{grad} u = (\partial_1u)e_1 = (\partial_\nu u)\nu$이다. 나머지 두 변에서는 $\partial_1u = 0$이다. 꼭짓점은 두 종류의 변에 모두 들므로 $\partial_1u = \partial_2u = 0$이다.

**3의 증명.** $g = \operatorname{grad} u$로 쓰고, $H$를 $(i, j)$ 성분이 $\partial_i\partial_ju$인 행렬값 함수라 하자. [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $H$의 값은 대칭행렬이다. $g$의 성분, $f$, $u$, $V$의 성분은 연속미분가능하므로 $W$도 그렇다([[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (4)). 성분마다 곱의 규칙을 쓰면
$$
\begin{aligned}
\operatorname{grad}\bigl(\tfrac12\lVert g \rVert^2\bigr) &= Hg, \\
\operatorname{grad}\langle V, g \rangle &= [DV]^Tg + HV
\end{aligned}
$$
이다. 형식 (7)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{div}\bigl(\tfrac12\lVert g \rVert^2V\bigr) \\
&\quad = \tfrac12\lVert g \rVert^2\operatorname{div} V + \langle Hg, V \rangle, \\
&\operatorname{div}\bigl(\langle V, g \rangle g\bigr) \\
&\quad = \langle V, g \rangle\operatorname{lap} u \\
&\qquad + \langle [DV]^Tg, g \rangle + \langle HV, g \rangle, \\
&\operatorname{div}(u\,fV) \\
&\quad = u\operatorname{div}(fV) + f\langle g, V \rangle
\end{aligned}
$$
이다. $H$가 대칭이므로 $\langle Hg, V \rangle = \langle HV, g \rangle$이고, $\operatorname{lap} u = -f$이다. 첫 식에서 둘째와 셋째 식을 빼면 $\langle Hg, V \rangle$의 항과 $f\langle V, g \rangle$의 항이 지워지고
$$
\begin{aligned}
\operatorname{div} W = {}&\tfrac12\lVert g \rVert^2\operatorname{div} V \\
&- \langle [DV]^Tg, g \rangle \\
&- u\operatorname{div}(fV)
\end{aligned}
$$
가 남는다. $\langle [DV]g, g \rangle = \langle [DV]^Tg, g \rangle$이므로 앞의 두 항의 합은 $\frac12\langle A'(0)g, g \rangle$이다.

**4의 증명.** $u$는 $G$에서 연속이고 $\operatorname{lap} u = -f$는 $\Omega$에서 연속이며 유계이므로, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $J_\Omega u$는 $-\operatorname{lap} u = J_\Omega f$의 디리클레 문제의 약한 해이다. $\partial_ju$는 $G$에서 연속이므로 $\Omega$에서 유계이고, [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $\mathsf{D}_jJ_\Omega u = J_\Omega(\partial_ju)$이다. 에너지의 모양 미분의 (2)의 두 내적은 $\Omega$에서 연속이고 유계인 함수들의 곱의 적분이므로 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (1)과 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
&\mathrm{d}E(\Omega)[V] \\
&\ = \int_\Omega \Bigl( \tfrac12\langle A'(0)\operatorname{grad} u, \operatorname{grad} u \rangle \\
&\qquad\quad - \operatorname{div}(fV)\,u \Bigr)
\end{aligned}
$$
이다. (3)을 $O = \Omega$에 쓰면 피적분함수는 $\operatorname{div} W$이다. $W$의 식은 $G$를 포함하는 열린집합에서 연속미분가능하므로 (1)에 의해 이 값은 $\int_{\partial\Omega} \langle W, \nu \rangle$이다. $\partial\Omega$에서 $u = 0$이고 (2)에 의해 $\operatorname{grad} u = (\partial_\nu u)\nu$이며 $\lVert \nu \rVert = 1$이므로
$$
\begin{aligned}
\langle W, \nu \rangle &= \tfrac12(\partial_\nu u)^2\langle V, \nu \rangle \\
&\quad - (\partial_\nu u)^2\langle V, \nu \rangle \\
&= -\tfrac12(\partial_\nu u)^2\langle V, \nu \rangle
\end{aligned}
$$
이다.

**5의 증명.** (4)의 오른쪽에는 $V$가 $\langle V, \nu \rangle$로만 나오고, $(\partial_\nu u)^2 \ge 0$이다.

**6의 증명.** $x_2$가 $\alpha_2$나 $\beta_2$인 변에서 $s$의 함수 $u((s, x_2))$는 $[\alpha_1, \beta_1]$에서 $0$이므로 그 이계도함수 $\partial_1\partial_1u$는 변의 모든 점에서 $0$이다. 마찬가지로 $x_1$이 $\alpha_1$이나 $\beta_1$인 변에서 $\partial_2\partial_2u = 0$이다. 꼭짓점에서는 둘 다 $0$이므로 형식 (8)의 (i)에 의해 $\operatorname{lap} u = 0$이다. $\operatorname{lap} u$와 $f$는 $G$에서 연속이고 $\Omega$에서 $-\operatorname{lap} u = f$이며 꼭짓점은 $\Omega$의 점의 극한이므로, 꼭짓점에서도 $f = -\operatorname{lap} u = 0$이다.
:::

## 예시와 반례

:::example[정사각형을 한쪽으로 늘릴 때]
$\Omega$가 $0 < x_1 < 1$, $0 < x_2 < 1$인 정사각형이고 $u(x) = \sin(\pi x_1)\sin(\pi x_2)$, $f = 2\pi^2u$라 합시다. $u$는 평면 전체에서 매끄럽고 변에서 $0$이므로 가정이 성립합니다. 네 꼭짓점에서 $f = 0$이라는 것도 (6)과 맞습니다.

$\Omega$에서 $V(x) = (x_1, 0)$이면 $x_1 = 1$인 변만 바깥으로 움직입니다. 그 변에서 $\partial_\nu u = -\pi\sin(\pi x_2)$이므로 (4)에 의해 모양 미분은 $-\frac12\pi^2 \cdot \frac12 = -\frac14\pi^2$입니다. 영역 적분으로 셈하면 $A'(0)$은 대각성분이 $-1$, $1$인 대각행렬이어서 첫 항의 적분이 $0$이고, 빼는 항이 $\int_\Omega (f + x_1\partial_1f)u = 2\pi^2(\frac14 - \frac18) = \frac14\pi^2$이므로 같은 값입니다.
:::

:::counterexample[해를 고정하고 적분하는 영역만 움직이면 부호가 바뀐다]
$\Omega = B(0, R)$, $f = 1$이면 $u(x) = \frac14(R^2 - \lVert x \rVert^2)$이고 에너지는 $F = \frac12\lVert \operatorname{grad} u \rVert^2 - u$의 적분입니다. 식으로 적은 $F$를 평면에 고정해 두고 영역만 움직여 미분하면 [[derivative-of-a-domain-integral|영역 적분의 미분]]에 의해 경계에서 $F\langle V, \nu \rangle$를 적분하게 됩니다. 경계에서 $\langle V, \nu \rangle = 1$이면 $F = \frac18R^2$이므로 그 값은 $+\frac14\pi R^3$입니다.

실제의 모양 미분은 $\partial_\nu u = -\frac12R$이므로 $-\frac12 \cdot \frac14R^2 \cdot 2\pi R = -\frac14\pi R^3$입니다. 영역이 커지면 해도 새 경계에서 $0$이 되도록 바뀌는데, 그 몫을 빠뜨리면 이 경우에는 부호까지 틀립니다.
:::

## 역사와 맥락

아다마르는 1907년에 탄성판을 연구하면서, 매끄러운 영역의 경계를 법선 방향으로 밀어 모양 범함수의 도함수를 얻는 방법을 보였습니다(Laurain–Sturm, p.1). 같은 글은 범함수와 영역이 충분히 매끄러우면 모양 미분을 경계 위의 적분으로 쓸 수 있고, 모양 최적화의 문헌에서는 그것이 표준적인 꼴이라고 적고 있습니다(p.1).

## 확인 질문

:::check[두 동심원 사이에서 안쪽 원의 반지름만 늘리면 에너지의 모양 미분은 어느 부호를 갖는가?]
$0$ 이상입니다. 안쪽 원의 점을 원의 중심에서 멀어지는 쪽으로 밀면 그 원에서 $V = y(\theta)$이고 $\nu = -y(\theta)$이므로 $\langle V, \nu \rangle = -1$입니다. 바깥 원에서는 $V$가 영벡터입니다. 그래서 (4)의 값은 안쪽 원에서 $\frac12(\partial_\nu u)^2$을 적분한 것입니다. 구멍이 커져 영역이 줄어드는 경우입니다.
:::

:::check[f = 0 이면 아다마르 공식은 무엇을 말하는가?]
모든 방향의 모양 미분이 $0$이라는 것입니다. $f = 0$이면 $u = 0$이고 $\partial_\nu u = 0$입니다. 누르는 힘이 없으면 막은 테두리를 어디로 옮겨도 평평하고 에너지는 늘 $0$입니다.
:::
