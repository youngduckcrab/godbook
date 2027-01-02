---
title: 정상 상태의 모형
title_en: Steady-State Models
aliases: [정상 상태, 균형의 가정, 구성 법칙, 가우스 법칙과 퍼텐셜, 다르시 법칙, 막의 평형, steady state, balance law, constitutive law, equilibrium of a membrane]
kind: definition
field: partial-differential-equations
msc: ["35J05", "35Q79"]
level: grad
summary: 시간에 따라 변하지 않는 온도, 퍼텐셜, 압력이 라플라스 방정식이나 푸아송 방정식을 만족하는 까닭을 정리한다. 모든 공에서 나가는 양과 생기는 양이 같다는 균형의 가정이 발산에 대한 방정식과 같은 말임을 증명하고, 흐름이 기울기에 비례한다는 구성 법칙을 넣는다. 막의 평형은 넓이를 에너지로 바꾸는 어림의 오차와 함께 다룬다.
requires: [divergence-theorem-on-balls-in-rn, spherical-mean-in-rn, harmonic-function-in-rn, vector-fields-and-forms, volume-of-the-n-ball, integral-on-an-open-set, dirichlet-principle, dirichlet-principle-with-existence, continuously-differentiable-map, second-partial-derivatives, open-set-in-metric-space, open-ball, standard-inner-product, norm-in-inner-product-space, integral-over-a-jordan-measurable-set]
sources:
  - ref: jakobsen-introduction-to-pdes
    loc: "3장, 식 (26)–(30) (p.12–13), 식 (33)–(36) (p.14–15), 10.2.3절 첫 문단 (p.139)"
    checked: original
    note: "물질의 양과 에너지의 보존에 픽의 법칙과 푸리에 법칙을 넣어 확산방정식을 얻고, 시간에 따르지 않는 경우로 라플라스 방정식을 적는다. 한 변수에서 계산하고 2차원과 3차원은 비슷하다고만 적는다. 10.2.3절은 직사각형 위에서 당겨진 막의 정상 상태의 변위를 라플라스 방정식의 예로 든다. 이 항목은 시간에 따르지 않는 균형을 n차원의 공에서 바로 적고 (1)을 증명한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "Appendix D 의 문단 Elasticity (p.216–217)"
    checked: original
    note: "경계를 고정한 막의 모양이 넓이를 가장 작게 한다고 두고, 변위가 크지 않으면 테일러 전개로 넓이의 범함수를 디리클레 에너지로 바꾼다. (3)의 출발점이다. 원문은 이 어림을 ∼ 기호로 적고, 이 항목은 두 적분의 차를 부등식으로 적는다."
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장의 첫머리, laplace.tex:3–8 과 47–62; Cylindrical and Spherical Coordinates 소절, laplace.tex:5580–5581"
    checked: original
    note: "라플라스 방정식과 푸아송 방정식의 이름, 라플라스 방정식을 퍼텐셜 방정식이라고도 한다는 말이 나온다. 출처는 푸아송 방정식을 lap u = f 로 적고, 이 항목의 (2)는 열원 f 의 부호를 살려 −γ lap u = f 로 적는다. 5580–5581행은 3차원에서 각에 따르지 않는 해가 C/r + D 라고 적으며, 예시 '공 모양의 껍질'의 해가 이 꼴이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수, $U \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린집합]]이다. $\operatorname{grad}$, $\operatorname{div}$, $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다. 구면 위의 평균 $\mathsf{m}$은 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]], $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $\int_{B(p, r)}$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다.

**흐름과 원천.** [[continuously-differentiable-map|연속미분가능]]한 $X : U \to \mathbb{R}^n$을 시간에 따라 변하지 않는 **흐름**, 연속함수 $f : U \to \mathbb{R}$를 부피의 단위마다 생기는 양의 밀도, 곧 **원천**(source)이라 부르자. $f < 0$인 곳에서는 양이 없어진다. 중심이 $p$이고 반지름이 $r > 0$인 공 $C(p, r) \subseteq U$의 겉면을 지나 밖으로 나가는 양은
$$
n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr)
$$
이다. $n\kappa_nr^{n-1}$은 겉면의 넓이이고, $n = 1$이면 이 식은 $X(p + r) - X(p - r)$이다.

**두 가정.** 다음 둘은 물질에 대한 가정이고 수학의 정리가 아니다.

- (**균형의 가정**) $C(p, r) \subseteq U$인 모든 $p \in U$와 $r > 0$에서
  $$
  \begin{aligned}
  &n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr) \\
  &\quad = \int_{B(p, r)} f
  \end{aligned}
  $$
  이다. 나가는 양이 안에서 생긴 양과 같아서 안에 쌓이는 것이 없다는 뜻이다.
- (**구성 법칙**, constitutive law) 연속미분가능하고 값이 양수인 $\gamma : U \to \mathbb{R}$와 [[second-partial-derivatives|두 번 연속미분가능]]한 $u : U \to \mathbb{R}$가 있어
  $$
  X = -\gamma\operatorname{grad} u
  $$
  이다. $\operatorname{grad} u \ne 0$인 점에서 흐름은 $u$가 가장 빨리 줄어드는 쪽을 향한다.

이 모양의 가정을 두는 네 경우는 다음과 같다.

- 온도: $u$는 온도, $X$는 열류, $\gamma$는 열전도율, $f$는 난로가 내는 열이다(푸리에 법칙).
- 농도: $u$는 농도, $X$는 물질의 흐름, $\gamma$는 확산계수이다(픽의 법칙).
- 정전기: $u$는 퍼텐셜, $-\operatorname{grad} u$는 전기장, $f$는 전하의 밀도, $\gamma$는 유전율이다. 균형의 가정은 **가우스 법칙**이다.
- 지하수: $u$는 압력, $X$는 물의 속도, $\gamma$는 물이 스미는 정도이다(**다르시 법칙**, Darcy's law).

다음이 성립한다.

1. (균형과 발산) $X$와 $f$가 균형의 가정을 만족하는 것은 정확히 $U$의 모든 점에서 $\operatorname{div} X = f$일 때이다.
2. (정상 상태의 방정식) $X$가 $\gamma$와 $u$로 구성 법칙을 만족한다고 하자. 균형의 가정이 성립하는 것은 정확히 $U$에서
   $$
   -\operatorname{div}(\gamma\operatorname{grad} u) = f
   $$
   일 때이다. $\gamma$가 상수이면 이 식은 **푸아송 방정식** $-\gamma\operatorname{lap} u = f$이고, $\gamma$가 상수이고 $f = 0$이면 $u$가 $U$ 위의 조화함수라는 것, 곧 **라플라스 방정식** $\operatorname{lap} u = 0$이다.
3. (막의 평형) $D$, $w$, $\mathcal{C}_w$, $\mathfrak{J}_g$는 [[dirichlet-principle|디리클레 원리]]의 것이고 $D$ 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]이다. $v \in \mathcal{C}_w$의 그래프를 테두리의 높이가 $w$인 막의 모양으로 본다.
   - (i) (넓이와 에너지) 모든 $v \in \mathcal{C}_w$에서
     $$
     \begin{aligned}
     0 &\le \int_D \Bigl(1 + \tfrac{1}{2}\lVert \operatorname{grad} v \rVert^2\Bigr) \\
     &\quad - \int_D \sqrt{1 + \lVert \operatorname{grad} v \rVert^2} \\
     &\le \frac{1}{8}\int_D \lVert \operatorname{grad} v \rVert^4
     \end{aligned}
     $$
     이다.
   - (ii) $\tau > 0$이 막의 장력이고 연속함수 $q : D \to \mathbb{R}$가 아래쪽으로 누르는 힘의 밀도라 하자. 막이
     $$
     \begin{aligned}
     &\int_D \Bigl(\tfrac{\tau}{2}\lVert \operatorname{grad} v \rVert^2 + qv\Bigr) \\
     &\quad = \tau\,\mathfrak{J}_{q/\tau}(v)
     \end{aligned}
     $$
     를 $\mathcal{C}_w$에서 가장 작게 하는 모양을 가진다고 가정하면, $u \in \mathcal{C}_w$가 막의 모양인 것은 정확히 $\operatorname{Int} D$에서 $\tau\operatorname{lap} u = q$일 때이다. $q = 0$이면 막의 모양은 조화함수이다.
:::

:::english
Let $n$ be a natural number and let $U \subseteq \mathbb{R}^n$ be open. Here $\mathsf{m}$ is the mean over the unit sphere and $\kappa_n$ is the volume of the unit ball.

**Flow and source.** Call a continuously differentiable $X : U \to \mathbb{R}^n$ a time-independent **flow** and a continuous $f : U \to \mathbb{R}$ the **source**, the amount produced per unit volume. Where $f < 0$ the quantity is consumed. For a ball $C(p, r) \subseteq U$ with $r > 0$ the amount leaving through its surface is
$$
n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr).
$$
The number $n\kappa_nr^{n-1}$ is the area of the surface, and for $n = 1$ the expression is $X(p + r) - X(p - r)$.

**Two assumptions.** The following are assumptions about the material, not theorems of mathematics.

- (**Balance**) For all $p \in U$ and $r > 0$ with $C(p, r) \subseteq U$,
  $$
  \begin{aligned}
  &n\kappa_nr^{n-1}\,\mathsf{m}\bigl(\langle X(p + r\omega), \omega \rangle\bigr) \\
  &\quad = \int_{B(p, r)} f.
  \end{aligned}
  $$
  What leaves equals what is produced inside, so nothing accumulates.
- (**Constitutive law**) There are a continuously differentiable $\gamma : U \to \mathbb{R}$ with positive values and a twice continuously differentiable $u : U \to \mathbb{R}$ with
  $$
  X = -\gamma\operatorname{grad} u.
  $$
  Where $\operatorname{grad} u \ne 0$ the flow points in the direction in which $u$ decreases fastest.

Four cases in which assumptions of this form are made are the following.

- Temperature: $u$ is the temperature, $X$ the heat flux, $\gamma$ the conductivity and $f$ the heat given off by a heater (Fourier's law).
- Concentration: $u$ is the concentration, $X$ the flow of the substance and $\gamma$ the diffusion coefficient (Fick's law).
- Electrostatics: $u$ is the potential, $-\operatorname{grad} u$ the electric field, $f$ the charge density and $\gamma$ the permittivity. The balance assumption is **Gauss's law**.
- Groundwater: $u$ is the pressure, $X$ the velocity of the water and $\gamma$ measures how easily water seeps through (**Darcy's law**).

The following hold.

1. (Balance and divergence) $X$ and $f$ satisfy the balance assumption if and only if $\operatorname{div} X = f$ at every point of $U$.
2. (Steady-state equation) Let $X$ satisfy the constitutive law with $\gamma$ and $u$. The balance assumption holds if and only if
   $$
   -\operatorname{div}(\gamma\operatorname{grad} u) = f
   $$
   in $U$. If $\gamma$ is constant this is the **Poisson equation** $-\gamma\operatorname{lap} u = f$, and if $\gamma$ is constant and $f = 0$ it says that $u$ is harmonic in $U$, which is the **Laplace equation** $\operatorname{lap} u = 0$.
3. (Equilibrium of a membrane) Let $D$, $w$, $\mathcal{C}_w$ and $\mathfrak{J}_g$ be as in the Dirichlet principle. We regard the graph of $v \in \mathcal{C}_w$ as the shape of a membrane whose rim has height $w$.
   - (i) (Area and energy) For every $v \in \mathcal{C}_w$
     $$
     \begin{aligned}
     0 &\le \int_D \Bigl(1 + \tfrac{1}{2}\lVert \operatorname{grad} v \rVert^2\Bigr) \\
     &\quad - \int_D \sqrt{1 + \lVert \operatorname{grad} v \rVert^2} \\
     &\le \frac{1}{8}\int_D \lVert \operatorname{grad} v \rVert^4.
     \end{aligned}
     $$
   - (ii) Let $\tau > 0$ be the tension and let the continuous function $q : D \to \mathbb{R}$ be the density of a downward force. Assume that the membrane takes a shape minimising
     $$
     \begin{aligned}
     &\int_D \Bigl(\tfrac{\tau}{2}\lVert \operatorname{grad} v \rVert^2 + qv\Bigr) \\
     &\quad = \tau\,\mathfrak{J}_{q/\tau}(v)
     \end{aligned}
     $$
     over $\mathcal{C}_w$. Then $u \in \mathcal{C}_w$ is the shape of the membrane if and only if $\tau\operatorname{lap} u = q$ in $\operatorname{Int} D$. If $q = 0$ the shape is a harmonic function.
:::

## 직관

겨울에 난로를 켜 둔 방을 생각합시다. 처음에는 온도가 계속 오르지만 한참 지나면 더 오르지 않습니다. 난로가 꺼진 것이 아니라, 난로가 내는 열과 벽으로 빠지는 열이 같아진 것입니다. 이것은 방 전체에서만 맞는 말이 아닙니다. 방 안에 어떤 풍선을 띄워 놓아도 풍선 안의 온도가 변하지 않으므로, 풍선 안에서 생기는 열과 풍선을 빠져나가는 열이 같습니다. 모든 풍선에서 맞는 이 등식을 점 하나로 줄이면 $\operatorname{div} X = f$가 됩니다.

균형만으로는 온도를 구할 수 없습니다. $X$의 성분은 $n$개인데 방정식은 하나뿐입니다. 열이 온도가 가장 빨리 떨어지는 쪽으로 흐른다는 가정을 넣으면 모르는 것이 함수 $u$ 하나로 줄고, 방정식도 하나가 됩니다. 온도와 전하와 지하수가 같은 방정식을 따르는 까닭은 두 가정의 모양이 같기 때문입니다.

막은 다른 길로 같은 방정식에 이릅니다. 여기에는 흐르는 것이 없고, 막이 넓이를 줄이려 한다는 가정이 있습니다. 경사가 작으면 넓이는 바닥의 넓이에 $\frac12\lVert \operatorname{grad} v \rVert^2$의 적분을 더한 것과 거의 같습니다. 이것을 가장 작게 하는 함수가 조화함수입니다.

온도가 시간에 따라 변할 때의 방정식은 정상 상태의 방정식에 시간에 대한 도함수가 더해진 것입니다. 이 항목의 해가 오랜 시간 뒤의 온도인지는 그 방정식을 풀어야 답할 수 있습니다. 공 하나가 아니라 일반 영역에서 에너지를 최소로 하는 함수가 있는지는 [[dirichlet-principle-with-existence|최솟값이 있는 디리클레 원리]]가 다룹니다.

## 증명

:::idea
공 위의 발산 정리가 균형의 가정을 "모든 공에서 $\operatorname{div} X - f$의 적분이 $0$"으로 바꾼다. 연속함수의 적분이 모든 작은 공에서 $0$이면 그 함수는 $0$이다.
:::

:::hint
(1)에서 $\operatorname{div} X(p) \ne f(p)$인 점이 있으면 그 점을 중심으로 하는 작은 공에서 차의 부호가 한 가지입니다.
:::

:::proof
**(1).** $C(p, r) \subseteq U$이면 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (1)에 의해 균형의 가정의 왼쪽은 $\int_{B(p, r)} \operatorname{div} X$이다. 따라서 $h = \operatorname{div} X - f$로 두면 균형의 가정은 $C(p, r) \subseteq U$인 모든 공에서 $\int_{B(p, r)} h = 0$이라는 것과 같다. $h = 0$이면 이것이 성립한다. 거꾸로 이것이 성립하는데 $h(p) \ne 0$인 $p \in U$가 있다고 하자. $X$와 $f$의 부호를 함께 바꾸어 $h(p) > 0$이라 해도 된다. $h$는 연속이므로 $C(p, r) \subseteq U$이고 $C(p, r)$에서 $h \ge h(p)/2$인 $r > 0$이 있다. 그러면 $\int_{B(p, r)} h \ge \frac12h(p)\kappa_nr^n > 0$이 되어 모순이다.

**(2).** $\gamma$가 연속미분가능하고 $u$가 두 번 연속미분가능하므로 $X = -\gamma\operatorname{grad} u$는 연속미분가능하다. (1)을 쓴다. $\gamma$가 상수이면 $\operatorname{div}(\gamma\operatorname{grad} u) = \gamma\operatorname{lap} u$이고, $\gamma > 0$이므로 $f = 0$일 때의 식은 $\operatorname{lap} u = 0$과 같다.

**(3).** (i) $s \ge 0$인 모든 실수에서
$$
1 + \frac{s^2}{2} - \frac{s^4}{8} \le \sqrt{1 + s^2} \le 1 + \frac{s^2}{2}
$$
임을 보이면 된다. $s = \lVert \operatorname{grad} v(x) \rVert$를 넣고 $D$에서 적분하면 (i)이 나오기 때문이다. 오른쪽 부등식은 $(1 + s^2/2)^2 = 1 + s^2 + s^4/4$에서 나온다. 왼쪽 부등식에서 $b = 1 + s^2/2 - s^4/8$로 두자. $s^2 > 8$이면 $b = 1 + \frac{s^2}{2}\bigl(1 - \frac{s^2}{4}\bigr) < 1 - \frac{s^2}{2} < 0$이다. $s^2 \le 8$이면
$$
b^2 = 1 + s^2 - \frac{s^6}{8}\Bigl(1 - \frac{s^2}{8}\Bigr) \le 1 + s^2
$$
이므로 $b \le \sqrt{1 + s^2}$이다.

(ii) $\tau > 0$이므로 $\tau\,\mathfrak{J}_{q/\tau}$를 최소로 하는 것과 $\mathfrak{J}_{q/\tau}$를 최소로 하는 것은 같다. [[dirichlet-principle|디리클레 원리]]의 (3)을 $g = q/\tau$로 쓴다.
:::

## 예시와 반례

:::example[양 끝을 식힌 막대]
$n = 1$, $U = (0, 1)$, $\gamma$는 상수이고 $f = 1$이라 합시다. (2)는 $-\gamma u'' = 1$이고, 양 끝의 온도를 $0$으로 두면 $u(x) = \dfrac{x(1 - x)}{2\gamma}$입니다. 흐름은 $X(x) = -\gamma u'(x) = x - \frac12$입니다. 가운데에서는 흐르지 않고 양쪽 끝으로 $\frac12$씩 빠져나가며, 그 합 $1$이 막대 전체에서 생기는 열입니다.
:::

:::example[벽을 지나는 열]
두께가 $L$인 벽 $\{x \in \mathbb{R}^3 : 0 < x_1 < L\}$의 안쪽 면의 온도가 $a$, 바깥쪽 면의 온도가 $b$라 합시다. 열원이 없고 $\gamma$가 상수이면 $u(x) = a + (b - a)x_1/L$은 조화함수이고 두 면에서 맞는 값을 가집니다. 흐름은 $X = \gamma\dfrac{a - b}{L}e_1$입니다. 벽을 두 배로 두껍게 하면 빠지는 열이 절반이 됩니다.
:::

:::example[공 모양의 껍질]
$n = 3$이고 $1 < \lVert x \rVert < 2$인 껍질의 안쪽 면의 온도가 $a$, 바깥쪽 면의 온도가 $b$라 합시다. $\lVert x \rVert^{-1}$은 [[harmonic-function-in-rn|조화함수]]이므로
$$
u(x) = 2b - a + \frac{2(a - b)}{\lVert x \rVert}
$$
도 조화함수이고, $\lVert x \rVert = 1$에서 $a$, $\lVert x \rVert = 2$에서 $b$입니다. 두께의 한가운데 $\lVert x \rVert = \frac32$에서 온도는 $\frac13a + \frac23b$입니다. $a \ne b$이면 두 온도의 평균보다 바깥의 온도에 가깝습니다. $X = 2\gamma(a - b)\lVert x \rVert^{-3}x$이므로 반지름이 $r$인 구면을 지나는 열은 $4\pi r^2 \cdot 2\gamma(a - b)/r^2 = 8\pi\gamma(a - b)$입니다. $r$에 따르지 않는 것이 균형입니다.
:::

:::counterexample[중심이 한 점인 공에서만 균형이 맞는 경우]
$U = \mathbb{R}^n$, $X(x) = \frac12x_1^2e_1$, $f = 0$이라 합시다. $\operatorname{div} X = x_1$은 홀함수이므로 원점을 중심으로 하는 모든 공에서 적분이 $0$이고 균형의 등식이 맞습니다. 그러나 $x_1 \ne 0$인 점에서 $\operatorname{div} X \ne f$입니다. 균형의 가정은 모든 중심의 공에 대한 것이어야 합니다.
:::

:::counterexample[경사가 큰 막]
(3)의 (i)의 차는 경사가 크면 작지 않습니다. $D$가 정사각형이고 $v(x) = cx_1$이면 넓이는 $\pi^2\sqrt{1 + c^2}$이고 에너지로 어림한 값은 $\pi^2(1 + c^2/2)$입니다. $c = 0.1$이면 앞의 인수는 $1.004988$과 $1.005$로 거의 같지만 $c = 4$이면 $4.123$과 $9$입니다. 막의 방정식을 라플라스 방정식으로 쓰는 것은 경사가 작을 때의 어림입니다.
:::

## 확인 질문

:::check[난로가 없고 $\gamma$가 상수인 방의 정상 상태에서, 벽에서 떨어진 안쪽의 한 점이 주위의 모든 점보다 더 따뜻할 수 있습니까?]
없습니다. $f = 0$이면 $u$는 조화함수이고, [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)에 의해 $u(p)$는 $p$를 중심으로 하는 작은 구면에서의 평균과 같습니다. 그 구면의 모든 점에서 온도가 $u(p)$보다 낮으면 평균도 $u(p)$보다 낮아야 하므로 모순입니다. 그런 점에는 열을 내는 것이 있어야 합니다.
:::

:::check[열전도율이 자리에 따라 다르면 $f = 0$일 때 $u$는 조화함수입니까?]
일반으로는 아닙니다. 방정식은 $\operatorname{div}(\gamma\operatorname{grad} u) = 0$입니다. $n = 1$, $U = (0, 1)$, $\gamma(x) = 1 + x$이면 $(1 + x)u'$이 상수이므로 $u(x) = \ln(1 + x)$가 해이고 $u'' \ne 0$입니다.
:::
