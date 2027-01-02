---
title: 열전도의 모형
title_en: A Model of Heat Conduction
aliases: [푸리에 법칙, 열전도 방정식의 유도, 열류, 뉴턴의 냉각 법칙, 픽의 법칙, 로뱅 경계 조건, 로빈 경계 조건, Fourier's law, derivation of the heat equation, heat flux, Newton's law of cooling, Fick's law]
kind: definition
field: partial-differential-equations
msc: ["35K05", "80A19"]
level: grad
summary: 상자마다 에너지가 보존된다는 것과 열류가 온도의 기울기에 비례한다는 푸리에 법칙을 가정으로 두면, 보존은 정확히 편미분방정식 cρ ∂ₜu = div(A grad u) + F 와 같다. 성질이 고른 물질에서는 확산계수가 A₀/(cρ) 인 열방정식이 된다. 경계 조건 세 가지와 단위도 적는다.
requires: [heat-equation-in-n-variables, vector-fields-and-forms, divergence-theorem-on-familiar-regions, closed-box-in-rn, fubini-theorem-on-a-box, riemann-integral-on-a-box, riemann-integral-on-a-box-in-low-dimensions, continuous-functions-on-a-box-are-integrable, linearity-and-monotonicity-on-a-box, fundamental-theorem-of-calculus-second-form, positive-definite-matrix, continuously-differentiable-map, partial-derivative, standard-inner-product, rn-identifications-and-concatenation, finite-sum-of-reals, linear-change-of-variables-in-pde]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "3.2절 Diffusion, 식 (25)–(30) (pp.12–13); 3.3절 Heat conduction, 식 (31)–(35) (pp.14–15); 4장의 경계 조건 (pp.20–21)"
    checked: original
    note: "출처는 1차원 구간에서 질량과 에너지의 보존을 적고, 픽의 법칙 f = −ku_x 와 푸리에 법칙 f = −qT_x 를 넣어 확산방정식과 열방정식을 얻은 뒤 D = q/(Cρ) 로 쓴다. 2차원과 3차원의 식은 결과만 적는다. 픽의 법칙을 'only a phenomenological approximate relation' 이라 부른다. 4장은 디리클레, 노이만, 로뱅 조건을 적고 열의 말로 읽는다. 이 항목은 ℝⁿ 의 상자와 시간 구간에서 보존을 적고, 방정식과 같다는 것을 두 방향 모두 증명한다. 전도율이 행렬인 경우는 이 사이트에서 썼다."
  - ref: langtangen-linge-finite-difference-computing
    loc: "3.8.1절 Diffusion of a substance (pp.366–368); 3.8.2절 Heat conduction, 식 (3.124), (3.125) (pp.368–371); Problem 3.9 (pp.380–381)"
    checked: original
    note: "출처는 임의의 부피 V 에서 보존을 적고 발산 정리로 방정식을 얻으며, 열원 f 와 푸리에 법칙 q = −k∇T 를 넣어 여러 변수의 열방정식을 얻는다. 이 항목의 보존과 방정식의 관계와 같은 발상이다. Problem 3.9 는 표면의 온도가 주기적으로 변할 때 땅속의 온도를 길이 √(2α/ω) 를 단위로 재는 문제이고, 예시 '땅속에서 1년 동안 온도가 퍼지는 거리'와 같은 발상이다."
  - ref: dionne-partial-differential-equations
    loc: "Heat Equation 장의 첫머리, heat.tex:13–39"
    checked: original
    note: "출처는 경계의 온도를 정하는 조건, 바깥 법선 방향의 미분계수를 정하는 조건(0 이면 단열), 둘을 섞은 조건, 바깥과의 온도 차에 비례해 열이 흐른다는 조건을 적고 마지막 것을 Newton's Law of heating 이라 부른다. 이 항목의 경계 조건과 같은 대상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $\Omega \subseteq \mathbb{R}^n$은 열린집합, $I$는 열린구간이고, $\mathbb{R}^{n+1}$의 점 $(x, t)$와 $\partial_t$, $\operatorname{lap}$은 [[heat-equation-in-n-variables|ℝⁿ 의 열방정식]]의 것이다. 그래디언트, 발산, 유량 형식 $\operatorname{fl}$은 [[vector-fields-and-forms|벡터장과 형식]], 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], 비퇴화 닫힌 상자는 [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]], 상자 위의 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 것이다.

**물질과 양.** 다음이 주어졌다고 하자.

- 양수를 값으로 갖는 연속함수 $c, \rho : \Omega \to \mathbb{R}$. $c$는 비열, $\rho$는 밀도이다.
- $x \in \Omega$마다 대칭이고 [[positive-definite-matrix|양의 정부호인]] $n \times n$ 행렬 $A(x)$. 성분 $A_{ij}$는 $\Omega$에서 연속미분가능하다. $A$는 전도율이다.
- 연속함수 $F : \Omega \times I \to \mathbb{R}$. 부피와 시간의 단위마다 생기는 열이다.
- 연속함수 $u : \Omega \times I \to \mathbb{R}$. 온도이다. $\partial_ju$, $\partial_i\partial_ju$($1 \le i, j \le n$)와 $\partial_tu$가 있고 연속이라 하자.

**두 가정.** 물질의 성질에 대한 다음 두 말을 이 항목의 모형의 가정으로 둔다. 둘 다 수학의 정리가 아니다.

- (**푸리에 법칙**) 열류는 벡터장
  $$
  q(x, t) = -A(x)\operatorname{grad} u(x, t)
  $$
  이다. $\operatorname{grad}$는 $x$에 대한 것이다.
- (**에너지의 보존**) $\Omega$에 포함되는 모든 비퇴화 닫힌 상자 $R$와 $t_1 < t_2$인 $I$의 모든 원소 $t_1$, $t_2$에서
  $$
  \begin{aligned}
  &\int_R c\rho\,\bigl(u(x, t_2) - u(x, t_1)\bigr)\,dx \\
  &\ = -\int_{t_1}^{t_2} \Phi_R(t)\,dt \\
  &\quad + \int_{t_1}^{t_2}\Bigl(\int_R F(x, t)\,dx\Bigr)\,dt
  \end{aligned}
  $$
  이다. 여기서 $\Phi_R(t) = \int_{\partial i_R} {\operatorname{fl}_{q(\cdot, t)}}$는 $R$의 겉면을 지나 밖으로 나가는 유량이고, 포함 입방체 $i_R$의 경계 위의 적분은 [[divergence-theorem-on-familiar-regions|상자, 공, 원기둥, 원환면의 발산 정리]]의 (1)의 것이다.

**경계 조건.** $\Omega$가 열린구간 $(a, b)$, 반공간 $\{x : x_n > 0\}$, 열린 상자 가운데 하나이고 $p$가 $\Omega$의 면의 안쪽 점이라 하자(구간이면 끝점). $\nu$를 그 면의 바깥쪽 단위 법선벡터라 한다. 구간의 $a$에서는 $-1$, $b$에서는 $1$이고, 반공간에서는 $-e_n$이며, 상자의 면에서는 $e_j$나 $-e_j$이다. $u$가 $p$까지 연속으로 늘어날 때 극한
$$
\begin{aligned}
&\partial_\nu u(p, t) \\
&\ = \lim_{s \to 0+} \frac{u(p, t) - u(p - s\nu, t)}{s}
\end{aligned}
$$
가 있으면 이것을 바깥쪽 법선 도함수라 한다. 전도율이 $A(x) = A_0I_n$($A_0 > 0$은 상수)인 물질에서 다음을 차례로 **디리클레 조건**, **노이만 조건**, **로뱅 조건**이라 한다.

- (온도를 정한다) $u(p, t) = g(p, t)$
- (열류를 정한다) $-A_0\,\partial_\nu u(p, t) = g(p, t)$. $g$는 밖으로 나가는 열류이고, $g = 0$이면 단열이라 한다.
- (**뉴턴의 냉각**) $-A_0\,\partial_\nu u(p, t) = h\bigl(u(p, t) - u_{\mathrm{out}}\bigr)$. $h > 0$은 상수이고 $u_{\mathrm{out}}$은 바깥의 온도이다.

다음이 성립한다.

1. (**보존과 방정식은 같은 말이다**) 푸리에 법칙을 가정하자. 에너지의 보존이 성립하는 것은 정확히 $\Omega \times I$의 모든 점에서
   $$
   c\rho\,\partial_tu = \operatorname{div}(A\operatorname{grad} u) + F
   $$
   일 때이다.
2. (고른 물질) $c$, $\rho$가 상수이고 $A(x) = A_0I_n$이면 (1)의 방정식은 정확히
   $$
   \partial_tu = \kappa\operatorname{lap} u + \frac{F}{c\rho}, \quad \kappa = \frac{A_0}{c\rho}
   $$
   이다.
3. (**좌표로 쓴 경계 조건**) 왼쪽 끝이 $0$인 구간의 $0$에서와 반공간의 면 $x_n = 0$에서, 디리클레가 아닌 두 조건은 차례로
   $$
   \begin{aligned}
   A_0\,\partial_nu(p, t) &= g(p, t), \\
   A_0\,\partial_nu(p, t) &= h\bigl(u(p, t) - u_{\mathrm{out}}\bigr)
   \end{aligned}
   $$
   이다(구간이면 $n = 1$). 여기서 $\partial_nu(p, t)$는 오른쪽 미분계수이다. 구간의 오른쪽 끝에서는 왼쪽 미분계수를 쓰고 왼쪽 변에 $-1$을 곱한다. 로뱅 조건의 $A_0/h$의 단위는 길이이다.
4. (**단위**) $L$, $\Theta$가 양수이고 $u$가 $\partial_tu = \kappa\operatorname{lap} u$의 해이면, 길이를 $L$, 시간을 $\Theta$ 단위로 잰 $v(y, s) = u(Ly, \Theta s)$는
   $$
   \partial_sv = \frac{\kappa\Theta}{L^2}\operatorname{lap} v
   $$
   의 해이다. 그래서 $\kappa$의 단위는 길이의 제곱을 시간으로 나눈 것이고, $L = \sqrt{\kappa\Theta}$로 잡으면 $v$는 열방정식의 해이다.
5. (**같은 방정식, 다른 양**) $u$가 농도이고 $q = -A\operatorname{grad} u$가 물질의 흐름이며(**픽의 법칙**) $c\rho = 1$이면, 에너지의 보존은 물질의 양의 보존이 되고 (1)에 의해 그것은 정확히 $\partial_tu = \operatorname{div}(A\operatorname{grad} u) + F$이다.
6. (열은 더운 쪽에서 찬 쪽으로 흐른다) 푸리에 법칙의 $q$에 대하여 $\langle q, \operatorname{grad} u \rangle \le 0$이고, 등호가 성립하는 것은 정확히 $\operatorname{grad} u = 0$인 점에서이다.
:::

:::english
Let $n$ be a natural number, $\Omega \subseteq \mathbb{R}^n$ an open set and $I$ an open interval. Points $(x, t)$ of $\mathbb{R}^{n+1}$, $\partial_t$ and $\operatorname{lap}$ are as in the entry on the heat equation in $n$ space variables. The gradient, the divergence, the flux form $\operatorname{fl}$, continuous differentiability, nondegenerate closed boxes and integrals over boxes are those of their entries.

**The material and the quantities.** Suppose the following are given.

- Continuous functions $c, \rho : \Omega \to \mathbb{R}$ with positive values. Here $c$ is the specific heat and $\rho$ the density.
- For each $x \in \Omega$ a symmetric positive definite $n \times n$ matrix $A(x)$ whose entries $A_{ij}$ are continuously differentiable on $\Omega$. This is the conductivity.
- A continuous function $F : \Omega \times I \to \mathbb{R}$, the heat produced per unit of volume and time.
- A continuous function $u : \Omega \times I \to \mathbb{R}$, the temperature, such that $\partial_ju$, $\partial_i\partial_ju$ ($1 \le i, j \le n$) and $\partial_tu$ exist and are continuous.

**Two assumptions.** The following two statements about the material are assumptions of the model in this entry. Neither is a theorem of mathematics.

- (Fourier's law) The heat flux is the vector field $q(x, t) = -A(x)\operatorname{grad} u(x, t)$, with the gradient taken in $x$.
- (Conservation of energy) For every nondegenerate closed box $R$ contained in $\Omega$ and all $t_1 < t_2$ in $I$,
  $$
  \begin{aligned}
  &\int_R c\rho\,\bigl(u(x, t_2) - u(x, t_1)\bigr)\,dx \\
  &\ = -\int_{t_1}^{t_2} \Phi_R(t)\,dt \\
  &\quad + \int_{t_1}^{t_2}\Bigl(\int_R F(x, t)\,dx\Bigr)\,dt.
  \end{aligned}
  $$
  Here $\Phi_R(t) = \int_{\partial i_R} {\operatorname{fl}_{q(\cdot, t)}}$ is the outward flux through the surface of $R$, and the integral over the boundary of the inclusion cube $i_R$ is that of (1) of the entry on the divergence theorem for familiar regions.

**Boundary conditions.** Let $\Omega$ be an open interval $(a, b)$, the half-space $\{x : x_n > 0\}$ or an open box, and let $p$ be an interior point of a face of $\Omega$ (an endpoint for an interval). Let $\nu$ be the outward unit normal of that face: $-1$ at $a$ and $1$ at $b$ for an interval, $-e_n$ for the half-space, and $e_j$ or $-e_j$ for the faces of a box. If $u$ extends continuously up to $p$ and the limit $\partial_\nu u(p, t) = \lim_{s \to 0+} \frac{u(p, t) - u(p - s\nu, t)}{s}$ exists, it is called the outward normal derivative. For a material with $A(x) = A_0I_n$, $A_0 > 0$ constant, the following are called the **Dirichlet**, the **Neumann** and the **Robin condition**, in this order.

- (Prescribed temperature) $u(p, t) = g(p, t)$.
- (Prescribed flux) $-A_0\,\partial_\nu u(p, t) = g(p, t)$. Here $g$ is the outward heat flux, and the boundary is called insulated if $g = 0$.
- (Newton's cooling) $-A_0\,\partial_\nu u(p, t) = h\bigl(u(p, t) - u_{\mathrm{out}}\bigr)$. Here $h > 0$ is a constant and $u_{\mathrm{out}}$ is the temperature outside.

The following hold.

1. (Conservation and the equation say the same) Assume Fourier's law. Conservation of energy holds exactly when $c\rho\,\partial_tu = \operatorname{div}(A\operatorname{grad} u) + F$ at every point of $\Omega \times I$.
2. (Homogeneous materials) If $c$ and $\rho$ are constant and $A(x) = A_0I_n$, then the equation in (1) is exactly $\partial_tu = \kappa\operatorname{lap} u + F/(c\rho)$ with $\kappa = A_0/(c\rho)$.
3. (Boundary conditions in coordinates) At the left endpoint $0$ of an interval and on the face $x_n = 0$ of the half-space, the two conditions other than Dirichlet's are $A_0\,\partial_nu(p, t) = g(p, t)$ and $A_0\,\partial_nu(p, t) = h\bigl(u(p, t) - u_{\mathrm{out}}\bigr)$, in this order (with $n = 1$ for the interval). Here $\partial_nu(p, t)$ is the right derivative. At the right endpoint of an interval one uses the left derivative and multiplies the left side by $-1$. The unit of $A_0/h$ in the Robin condition is that of length.
4. (Units) Let $L$ and $\Theta$ be positive and let $u$ solve $\partial_tu = \kappa\operatorname{lap} u$. Measuring length in units of $L$ and time in units of $\Theta$, the function $v(y, s) = u(Ly, \Theta s)$ solves $\partial_sv = \frac{\kappa\Theta}{L^2}\operatorname{lap} v$. So the unit of $\kappa$ is length squared divided by time, and for $L = \sqrt{\kappa\Theta}$ the function $v$ solves the heat equation.
5. (The same equation for other quantities) If $u$ is a concentration, $q = -A\operatorname{grad} u$ is the flow of the substance (Fick's law) and $c\rho = 1$, then conservation of energy becomes conservation of the amount of the substance, and by (1) it is exactly $\partial_tu = \operatorname{div}(A\operatorname{grad} u) + F$.
6. (Heat flows from hot to cold) The flux $q$ of Fourier's law satisfies $\langle q, \operatorname{grad} u \rangle \le 0$, with equality exactly at the points where $\operatorname{grad} u = 0$.
:::

## 직관

모형은 두 층으로 되어 있습니다. 보존은 장부입니다. 상자 안의 열은 겉면으로 드나든 만큼과 안에서 생긴 만큼만 바뀝니다. 장부만으로는 온도를 정할 수 없습니다. 열이 어디로 얼마나 흐르는지를 온도로 나타내는 말이 하나 더 있어야 하고, 그것이 푸리에 법칙입니다.

푸리에 법칙은 정리가 아니라 가정입니다. 온도의 기울기가 지나치게 크지 않은 많은 물질에서 잘 맞는 관계라고 보고 쓰는 것이고, 다른 관계를 넣으면 다른 방정식이 나옵니다. 이 가정에서 수학으로 따라 나오는 것이 (1)과 (6)입니다.

(1)은 상자마다 적은 장부와 점마다 적은 방정식이 정확히 같은 말이라고 합니다. 상자를 한 점으로 줄이면 장부가 방정식이 되고, 방정식을 상자에서 적분하면 장부가 됩니다. 수치 방법 가운데는 방정식이 아니라 장부를 그대로 흉내 내는 것이 있습니다.

로뱅 조건에는 길이 $A_0/h$가 들어 있습니다((3)). 디리클레 조건과 단열 조건에는 이런 길이가 없습니다.

## 증명

:::idea
시간에 대해서는 미적분의 기본정리를, 공간에 대해서는 상자의 발산 정리를 써서 장부의 세 항을 모두 $R \times [t_1, t_2]$ 위의 적분으로 바꾼다. 연속함수의 적분이 모든 상자에서 $0$이면 그 함수는 $0$이다.
:::

:::hint
연속함수가 한 점에서 양수이면 그 점을 포함하는 작은 상자 전체에서 양수이다.
:::

:::proof
**1의 증명.** $g = c\rho\,\partial_tu - \operatorname{div}(A\operatorname{grad} u) - F$로 두자. $A\operatorname{grad} u$의 $i$번째 성분은 $\sum_j A_{ij}\partial_ju$이고 그 $i$번째 편도함수는 $\sum_j(\partial_iA_{ij}\,\partial_ju + A_{ij}\,\partial_i\partial_ju)$이므로 $g$는 $\Omega \times I$에서 연속이다.

$R \subseteq \Omega$가 비퇴화 닫힌 상자이고 $t_1 < t_2$라 하자. $(x, t)$를 $x \frown te_1$로 보면 $R \times [t_1, t_2]$는 $\mathbb{R}^{n+1}$의 비퇴화 닫힌 상자이고([[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (8)), 그 위의 연속함수는 적분가능하며 두 반복 적분이 같다([[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)). 1차원 상자 위의 적분은 구간 위의 적분이다([[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]).

$x \in R$마다 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]에 의해 $u(x, t_2) - u(x, t_1) = \int_{t_1}^{t_2} \partial_tu(x, t)\,dt$이다. $t$마다 $q(\cdot, t)$는 $\Omega$의 연속미분가능한 벡터장이므로 [[divergence-theorem-on-familiar-regions|상자의 발산 정리]]의 (1)에 의해
$$
\begin{aligned}
\Phi_R(t) &= \int_R \operatorname{div} q(x, t)\,dx \\
&= -\int_R \operatorname{div}(A\operatorname{grad} u)(x, t)\,dx
\end{aligned}
$$
이고, 푸비니 정리에 의해 $\Phi_R$는 적분가능하다. 세 항을 모으면 에너지의 보존의 등식에서 왼쪽에서 오른쪽을 뺀 값은
$$
\int_{R \times [t_1, t_2]} g
$$
이다. 그래서 모든 점에서 $g = 0$이면 보존이 성립한다.

거꾸로 보존이 성립하면 이 적분은 모든 $R$와 $t_1 < t_2$에서 $0$이다. $g(p) \ne 0$인 점 $p = (x_0, t_0)$가 있다고 하자. $g$를 $-g$로 바꾸어도 가정이 그대로이므로 $g(p) > 0$이라 해도 된다. $g$가 $p$에서 연속이므로 $x_0$을 중심으로 하는 작은 비퇴화 닫힌 상자 $R \subseteq \Omega$와 $t_1 < t_0 < t_2$가 있어 $R \times [t_1, t_2]$에서 $g \ge \frac{1}{2}g(p)$이다. [[riemann-integral-on-a-box|상자 위의 리만 적분]]의 (3)에 의해 이 상자 위의 적분은 $\frac{1}{2}g(p)\operatorname{vol}(R)(t_2 - t_1) > 0$ 이상이므로 모순이다.

**2의 증명.** $\operatorname{div}(A_0\operatorname{grad} u) = A_0\operatorname{lap} u$이므로 방정식의 양변을 양수 $c\rho$로 나눈다.

**3의 증명.** 그 면에서 $\nu = -e_n$이므로 $p - s\nu = p + se_n$이고
$$
\begin{aligned}
&\partial_\nu u(p, t) \\
&\ = -\lim_{s \to 0+} \frac{u(p + se_n, t) - u(p, t)}{s}
\end{aligned}
$$
이다. 곧 $\partial_\nu u = -\partial_nu$이고, 이것을 두 조건에 넣는다. 오른쪽 끝에서는 $\nu = 1$이므로 $\partial_\nu u$가 왼쪽 미분계수이다. $A_0\,\partial_\nu u$와 $h(u - u_{\mathrm{out}})$의 단위가 같고 $\partial_\nu u$의 단위는 온도를 길이로 나눈 것이므로 $A_0/h$의 단위는 길이이다.

**4의 증명.** [[linear-change-of-variables-in-pde|편미분방정식의 일차 변수 바꾸기]]의 (2)에 의해 $v$의 필요한 편도함수는 모두 있고 연속이며 $\partial_sv(y, s) = \Theta\,\partial_tu(Ly, \Theta s)$, $\operatorname{lap} v(y, s) = L^2\operatorname{lap} u(Ly, \Theta s)$이다. 따라서 $\partial_sv = \Theta\kappa L^{-2}\operatorname{lap} v$이다. $L^2 = \kappa\Theta$이면 계수는 $1$이다.

**5의 증명.** 에너지의 보존의 식에 $c\rho = 1$을 넣으면 왼쪽은 $R$ 안의 물질의 양 $\int_R u(x, t)\,dx$의 변화이다. 방정식은 (1)의 것이다.

**6의 증명.** $\langle q, \operatorname{grad} u \rangle = -\langle A\operatorname{grad} u, \operatorname{grad} u \rangle$이다. $A(x)$가 양의 정부호이므로 이것은 $\operatorname{grad} u(x, t) \ne 0$이면 음수이고 $\operatorname{grad} u(x, t) = 0$이면 $0$이다.
:::

## 예시와 반례

:::example[땅속에서 1년 동안 온도가 퍼지는 거리]
흙의 확산계수를 $\kappa = 0.7 \times 10^{-6}\ \mathrm{m^2/s}$라 가정합시다. 계산을 보이기 위한 값이고 흙의 종류와 물기에 따라 다릅니다. $1$년은 약 $3.16 \times 10^7$초이므로 (4)의 길이는
$$
\begin{aligned}
L &= \sqrt{0.7 \times 10^{-6} \times 3.16 \times 10^7} \\
&\approx 4.7\ \mathrm{m}
\end{aligned}
$$
입니다. 시간을 하루로 바꾸면 길이는 $\sqrt{365}$로 나뉘어 약 $0.25\ \mathrm{m}$가 됩니다. 낮과 밤의 온도 차는 땅 표면 가까이에만 미치고 계절의 온도 차는 몇 미터까지 미친다는 짐작을 방정식을 풀지 않고 얻습니다.
:::

:::example[양 끝의 온도를 다르게 둔 막대]
$\Omega = (0, \ell)$, $F = 0$, 전도율이 상수 $A_0$이고 $u(0, t) = T_0$, $u(\ell, t) = T_1$이면 $u(x, t) = T_0 + (T_1 - T_0)x/\ell$은 시각에 따르지 않는 해입니다. 열류는 $q = -A_0(T_1 - T_0)/\ell$로 어디서나 같습니다. $T_0 > T_1$이면 $q > 0$이고 열은 오른쪽, 곧 찬 쪽으로 흐릅니다. 온도가 멈추어 있어도 열은 흐르고, 막대의 모든 조각에서 들어온 만큼 나갑니다.
:::

:::counterexample[방향마다 전도율이 다르면 열은 기울기의 반대 방향으로 흐르지 않을 수 있다]
$n = 2$이고 $A = \operatorname{diag}(4, 1)$, $u(x, t) = x_1 + x_2$이면 $\operatorname{grad} u = (1, 1)$이지만 $q = (-4, -1)$입니다. 나뭇결처럼 한 방향으로 열이 잘 통하는 물질에서 이런 일이 생깁니다. 이때에도 $\langle q, \operatorname{grad} u \rangle = -5 < 0$이므로 (6)은 성립합니다.
:::

## 확인 질문

:::check[구간의 왼쪽 끝에서 단위 시간에 1만큼의 열을 안으로 넣는다는 조건을 x 에 대한 도함수로 쓰면 어떻게 되는가?]
밖으로 나가는 열류가 $-1$이므로 (3)에서 $A_0\,\partial_1u(0, t) = -1$, 곧 $-A_0\,\partial_1u(0, t) = 1$입니다. $q = -A_0\,\partial_1u$가 오른쪽으로 흐르는 열류이므로 부호가 맞습니다.
:::

:::check[푸리에 법칙을 쓰지 않고 보존만으로 얻는 방정식은 무엇인가?]
$q$가 $x$에 대해 연속미분가능하고 $\operatorname{div} q$가 연속이면, 같은 증명으로 $c\rho\,\partial_tu = -\operatorname{div} q + F$를 얻습니다. 미지의 함수가 $u$와 $q$ 둘인데 방정식은 하나이므로 이것만으로는 온도를 정할 수 없습니다.
:::
