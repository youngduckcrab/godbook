---
title: 벡터장의 유량
title_en: Flux of a Vector Field through a Surface
aliases: [유량, 곡면을 지나는 유량, 벡터장의 면적분, 플럭스, flux, flux integral, surface integral of a vector field]
kind: definition
field: differential-geometry
msc: ["26B20", "58C35"]
level: undergrad
summary: "ℝ³ 의 벡터장이 2-입방체를 지나는 유량을 유량 형식의 적분으로 정하고, 두 편도함수의 외적과의 내적을 적분한 값과 같음을 증명한다. 단위 법벡터로 쓴 면적분 꼴, 벡터장의 크기와 넓이로 하는 어림, 매개변수를 바꿀 때의 부호, 그래프 곡면과 구면·원환면·원기둥 옆면·원판에서의 식을 얻는다."
requires: [standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, cube-in-rn, integral-of-a-form-over-a-cube, chain-of-cubes, cross-product, open-set-in-metric-space, vector-field-and-line-integral, vector-fields-and-forms, surface-integral-of-a-function, regular-parametrized-surface, unit-normal-of-parametrized-surface, reparametrization-of-a-cube, areas-of-closed-surfaces, boundary-of-a-cube, forms-on-r3-and-cross-product, cauchy-schwarz-inequality, linearity-and-monotonicity-on-a-box, integral-over-cubes-examples, real-number-arithmetic, order-properties-of-reals, square-root-exists, continuity-of-maps-into-rn]
proof: full
sources:
  - ref: guichard-calculus-online
    loc: "16.7 Surface Integrals, 유량을 설명하는 문단과 그 뒤의 식, Example 16.7.2, Exercises 16.7.5–16.7.12; 16.9 The Divergence Theorem, Example 16.9.3, Exercises 16.9.11, 16.9.12"
    checked: original
    note: "유량을 F·N 의 면적분으로 설명하고, 매개 곡면에서 (r_u × r_v)/|r_u × r_v| 를 N 으로 쓰면 F·(r_u × r_v) 의 이중적분이 된다는 식을 적는다. (1)과 (2)의 (i)이 그 식이다. 원하는 방향이 되도록 r_v × r_u 를 써야 할 수도 있다는 말은 (4)의 좌표 맞바꾸기에 해당한다. Example 16.7.2 는 원뿔을 아래쪽으로 지나는 유량을 구하고, Exercises 16.7.5–16.7.10 은 그래프 곡면을 위쪽으로 지나는 유량을 구하게 하므로 (5)를 쓰는 문제이다. Exercise 16.7.11 은 반지름 2 인 원기둥 옆면의 절반을 지나는 유량을 묻는다. Example 16.9.3 은 원기둥의 옆면과 위아래 원판을 지나는 유량을 따로 구하며 (6)의 (iii), (iv)와 같은 곡면을 쓴다. Exercise 16.9.11 은 상수 벡터장이 닫힌 곡면을 지나는 유량이 0 임을 보이게 하고, 반례 '구면을 지나는 유량이 0 인 상수 벡터장'은 구면의 경우이다. Exercise 16.9.12 는 부피가 ⟨x, y, z⟩ 의 유량의 1/3 임을 보이게 하고 Exercise 16.7.12 는 같은 벡터장이 정육면체를 지나는 유량을 쓰는 문제이며, 예시 '점의 위치를 값으로 갖는 벡터장'은 구면과 원환면에서 그 유량을 계산한다."
  - ref: sadun-differential-forms
    loc: "1. Forms on ℝⁿ, 6절 Integration on oriented manifolds, Exercise 11 (p.11); 2. Stokes' Theorem, 2절 뒤의 Exercise 2 (p.16); 4장 3절 Exercise 3 (p.31)"
    checked: original
    note: "Exercise 2 는 벡터장에 짝지은 2-형식을 곡면에서 적분한 것이 그 곡면을 지나는 유량임을 보이게 하고, Exercise 3 은 부피 형식에 벡터장을 끼워 넣은 형식이 같은 역할을 함을 평행사변형의 어림으로 보이게 한다. 이 항목은 형식의 적분을 유량의 정의로 삼고 (1)과 (2)로 그 식과 잇는다. 1장의 Exercise 11 은 단위구면에서 x dy∧dz + y dz∧dx + z dx∧dy 를 당겨서 적분하게 하며, 예시 '점의 위치를 값으로 갖는 벡터장'의 구면에서 r = 1 인 경우이다."
  - ref: chen-napkin
    loc: "Integrating differential forms 장, Back to Earth: A comparison to what you learned in vector calculus 절의 1-forms and 2-forms 문단, tex/diffgeo/stokes.tex:672–741"
    checked: original
    note: "유량을 F(r(u,v))·(r_u × r_v) 의 이중적분으로 적고, 그것이 F₁ dx₂∧dx₃ + F₂ dx₃∧dx₁ + F₃ dx₁∧dx₂ 를 당긴 것의 적분임을 설명한다. (1)과 같은 식이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^3$에는 [[standard-inner-product|ℝⁿ 의 표준내적]] $\langle \cdot, \cdot \rangle$, 그 노름 $\lVert \cdot \rVert$([[norm-in-inner-product-space|내적공간의 노름]])와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $2$-입방체 $c : T \to \mathbb{R}^3$과 그 상, 편도함수 $\partial_jc(t)$는 [[cube-in-rn|k-입방체]], 적분은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]], 사슬은 [[chain-of-cubes|입방체 사슬]], 외적 $\times$는 [[cross-product|외적]]의 것이다. $U$는 $\mathbb{R}^3$의 열린집합([[open-set-in-metric-space]])이고 $F$는 $U$ 위의 벡터장, 곧 연속인 사상 $U \to \mathbb{R}^3$이며([[vector-field-and-line-integral|벡터장의 선적분]]), ${\operatorname{fl}_F}$는 $F$의 유량 형식([[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]])이다. 면적분 $\int_c f\,dA$와 넓이 $\int_c 1\,dA$는 [[surface-integral-of-a-function|함수의 면적분]]의 것이다.

**유량.** $c$가 상이 $U$에 포함되는 $2$-입방체일 때
$$
\int_c {\operatorname{fl}_F}
$$
를 $F$가 $c$를 지나는 **유량**(flux)이라 한다. $A$가 상이 $U$에 포함되는 $2$-입방체 사슬이면 $\int_A {\operatorname{fl}_F}$를 $F$가 $A$를 지나는 유량이라 한다. 유량은 집합 $c(T)$가 아니라 사상 $c$에 대하여 정해진다.

다음이 성립한다. $c : T \to \mathbb{R}^3$은 상이 $U$에 포함되는 $2$-입방체이다.

1. (외적으로 쓴 식)
   $$
   \begin{aligned}
   &\int_c {\operatorname{fl}_F} \\
   &\ = \int_T \langle F(c(t)), \\
   &\qquad\quad \partial_1c(t) \times \partial_2c(t) \rangle\,dt
   \end{aligned}
   $$
   이다.
2. (법벡터로 쓴 식)
   - (i) $\mathbf{x}$가 정의역이 $T$를 포함하는 [[regular-parametrized-surface|정칙 매개 곡면]]이고 $c = \mathbf{x}|_T$이면, 단위 법벡터 $\nu_{\mathbf{x}}$([[unit-normal-of-parametrized-surface]])에 대하여
     $$
     \begin{aligned}
     &\int_c {\operatorname{fl}_F} \\
     &\ = \int_T \langle F(c(t)), \nu_{\mathbf{x}}(t) \rangle \\
     &\qquad \cdot \lVert \partial_1c(t) \times \partial_2c(t) \rVert\,dt
     \end{aligned}
     $$
     이다.
   - (ii) $N : c(T) \to \mathbb{R}^3$이 연속이고 $T$의 모든 점 $t$에서
     $$
     \begin{aligned}
     &\partial_1c(t) \times \partial_2c(t) \\
     &\ = \lVert \partial_1c(t) \times \partial_2c(t) \rVert \\
     &\qquad \cdot N(c(t))
     \end{aligned}
     $$
     이면
     $$
     \int_c {\operatorname{fl}_F} = \int_c \langle F(x), N(x) \rangle\,dA
     $$
     이다. 외적이 $0$이 아닌 점 $t$에서는 $\lVert N(c(t)) \rVert = 1$이다.
3. (어림) 실수 $M$이 $c(T)$의 모든 점 $x$에서 $\lVert F(x) \rVert \le M$을 만족하면
   $$
   \Bigl| \int_c {\operatorname{fl}_F} \Bigr| \le M\int_c 1\,dA
   $$
   이다. 따라서 $c$의 넓이가 $0$이면 유량은 $0$이다.
4. (매개변수를 바꿀 때의 부호) $\varphi : S \to \mathbb{R}^2$와 $\varepsilon \in \{1, -1\}$이 [[reparametrization-of-a-cube|입방체의 매개변수 바꾸기]]의 (2)의 가정을 만족하면
   $$
   \int_{c \circ \varphi} {\operatorname{fl}_F} = \varepsilon\int_c {\operatorname{fl}_F}
   $$
   이다. 특히 두 좌표를 맞바꾸거나 한 좌표를 뒤집으면 유량의 부호가 바뀐다.
5. (그래프 곡면) $g$가 $T$를 포함하는 $\mathbb{R}^2$의 열린집합 위의 연속미분가능한 실숫값 함수이고 $c(t) = (t_1, t_2, g(t))$이면 $\partial_1c(t) \times \partial_2c(t) = (-\partial_1g(t), -\partial_2g(t), 1)$이고
   $$
   \begin{aligned}
   &\int_c {\operatorname{fl}_F} \\
   &\ = \int_T \bigl(-F_1(c(t))\,\partial_1g(t) \\
   &\qquad\quad - F_2(c(t))\,\partial_2g(t) \\
   &\qquad\quad + F_3(c(t))\bigr)\,dt
   \end{aligned}
   $$
   이다. 외적의 셋째 값이 양수이므로 위쪽으로 지나는 유량이다.
6. (둥근 곡면의 바깥 방향) $p \in \mathbb{R}^3$, $r > 0$, $h > 0$이라 하자. 다음의 $c$와 $N$은 (2)의 (ii)의 가정을 만족한다.
   - (i) (구면) $c$가 구면 입방체 $s_{p,r}$([[areas-of-closed-surfaces|구면과 원환면의 넓이]])이면 $N(x) = r^{-1}(x - p)$이고, $c(T) \subseteq U$이면
     $$
     \begin{aligned}
     &\int_{s_{p,r}} {\operatorname{fl}_F} \\
     &\ = \frac{1}{r}\int_{s_{p,r}} \langle F(x), x - p \rangle\,dA
     \end{aligned}
     $$
     이다. $s_{p,r}$는 공의 입방체 $b_{p,r}$의 첫째 끝 면 $(b_{p,r})_1^+$와 같은 입방체이다([[boundary-of-a-cube|입방체의 경계]]의 (7)의 (iii)).
   - (ii) (원환면) $0 < r < R$이고 $c$가 원환면 입방체 $w_{R,r}$이면, $x \in c(T)$에서 $\varrho(x) = \sqrt{x_1^2 + x_2^2} > 0$으로 둘 때
     $$
     \begin{aligned}
     N(x) = \frac{1}{r}\Bigl(&x_1 - \frac{Rx_1}{\varrho(x)}, \\
     &x_2 - \frac{Rx_2}{\varrho(x)},\ x_3\Bigr)
     \end{aligned}
     $$
     이다. $w_{R,r}$는 속이 찬 원환면의 입방체 $v_{R,r}$의 첫째 끝 면 $(v_{R,r})_1^+$와 같은 입방체이다.
   - (iii) (원기둥의 옆면) $0 \le t_1 \le 2\pi$, $0 \le t_2 \le h$에서 $c(t) = p + (r\cos t_1, r\sin t_1, t_2)$이면 $N(x) = r^{-1}(x_1 - p_1, x_2 - p_2, 0)$이다.
   - (iv) (수평 원판) $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$에서 $c(t) = p + (t_1\cos t_2, t_1\sin t_2, 0)$이면 $N(x) = e_3$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^3$ be open and $F$ a vector field on $U$ with flux form ${\operatorname{fl}_F}$. For a $2$-cube $c$ with image in $U$, the **flux** of $F$ through $c$ is $\int_c {\operatorname{fl}_F}$; for a chain $A$ of $2$-cubes with image in $U$ it is $\int_A {\operatorname{fl}_F}$. The flux is attached to the map $c$, not to the set $c(T)$. Let $c : T \to \mathbb{R}^3$ be a $2$-cube with image in $U$.

1. (Formula with the cross product) $\int_c {\operatorname{fl}_F} = \int_T \langle F(c(t)), \partial_1c(t) \times \partial_2c(t) \rangle\,dt$.
2. (Formula with a normal) (i) If $\mathbf{x}$ is a regular parametrized surface whose domain contains $T$ and $c = \mathbf{x}|_T$, then $\int_c {\operatorname{fl}_F} = \int_T \langle F(c(t)), \nu_{\mathbf{x}}(t) \rangle \lVert \partial_1c(t) \times \partial_2c(t) \rVert\,dt$. (ii) If $N : c(T) \to \mathbb{R}^3$ is continuous and $\partial_1c(t) \times \partial_2c(t) = \lVert \partial_1c(t) \times \partial_2c(t) \rVert\,N(c(t))$ for all $t \in T$, then $\int_c {\operatorname{fl}_F} = \int_c \langle F(x), N(x) \rangle\,dA$. Where the cross product is not $0$ we have $\lVert N(c(t)) \rVert = 1$.
3. (Estimate) If $\lVert F(x) \rVert \le M$ for all $x \in c(T)$, then $|\int_c {\operatorname{fl}_F}| \le M\int_c 1\,dA$. Hence the flux is $0$ if the area of $c$ is $0$.
4. (Sign under a change of parameters) If $\varphi : S \to \mathbb{R}^2$ and $\varepsilon \in \{1, -1\}$ satisfy the hypotheses of (2) of the reparametrization of a cube, then $\int_{c \circ \varphi} {\operatorname{fl}_F} = \varepsilon\int_c {\operatorname{fl}_F}$. In particular, interchanging the two coordinates or reversing one of them changes the sign of the flux.
5. (Graphs) If $g$ is a continuously differentiable real-valued function on an open set containing $T$ and $c(t) = (t_1, t_2, g(t))$, then $\partial_1c(t) \times \partial_2c(t) = (-\partial_1g(t), -\partial_2g(t), 1)$ and $\int_c {\operatorname{fl}_F} = \int_T (-F_1(c(t))\,\partial_1g(t) - F_2(c(t))\,\partial_2g(t) + F_3(c(t)))\,dt$. The third entry of the cross product is positive, so this is the upward flux.
6. (Outward direction on round surfaces) Let $p \in \mathbb{R}^3$, $r > 0$, $h > 0$. The following $c$ and $N$ satisfy the hypotheses of (2)(ii). (i) For the sphere cube $c = s_{p,r}$, $N(x) = r^{-1}(x - p)$, and $\int_{s_{p,r}} {\operatorname{fl}_F} = \frac{1}{r}\int_{s_{p,r}} \langle F(x), x - p \rangle\,dA$ if $c(T) \subseteq U$; moreover $s_{p,r}$ is the first end face $(b_{p,r})_1^+$ of the cube of the ball. (ii) For the torus cube $c = w_{R,r}$, $0 < r < R$, put $\varrho(x) = \sqrt{x_1^2 + x_2^2} > 0$ for $x \in c(T)$; then $N(x) = \frac{1}{r}(x_1 - \frac{Rx_1}{\varrho(x)}, x_2 - \frac{Rx_2}{\varrho(x)}, x_3)$, and $w_{R,r} = (v_{R,r})_1^+$ is the first end face of the cube of the solid torus. (iii) For the side of a cylinder $c(t) = p + (r\cos t_1, r\sin t_1, t_2)$, $0 \le t_1 \le 2\pi$, $0 \le t_2 \le h$, $N(x) = r^{-1}(x_1 - p_1, x_2 - p_2, 0)$. (iv) For the horizontal disc $c(t) = p + (t_1\cos t_2, t_1\sin t_2, 0)$, $0 \le t_1 \le r$, $0 \le t_2 \le 2\pi$, $N(x) = e_3$.
:::

## 직관

강물에 그물을 치고 한 단위의 시간에 그물을 지나는 물의 양을 재 봅시다. 물살이 세고 그물이 넓을수록 많이 지나갑니다. 그런데 그물을 물살과 나란히 두면 한 방울도 지나지 않습니다. 그래서 물의 속도 가운데 그물에 수직인 몫만 셉니다.

작은 그물 조각이 두 벡터 $\partial_1c$와 $\partial_2c$가 만드는 평행사변형이면, 그 조각을 지난 물은 평행사변형을 밑면으로 하고 속도 $F$를 옆 모서리로 하는 기운 상자를 채웁니다. 상자의 부피는 부호까지 넣어 $\langle F, \partial_1c \times \partial_2c \rangle$입니다. 이것을 모두 더한 것이 (1)입니다. 유량 형식은 이 부피를 두 벡터의 함수로 적은 것이라, 정의의 적분이 바로 이 합이 됩니다.

부호는 어느 쪽으로 지나는 것을 양수로 셀지를 나타냅니다. 외적 $\partial_1c \times \partial_2c$가 가리키는 쪽이 양의 쪽입니다. 매개변수 둘의 순서를 바꾸면 외적이 뒤집히므로 유량의 부호도 바뀝니다. 함수의 면적분은 외적의 노름만 쓰므로 이런 일이 없습니다.

## 증명

:::idea
$\mathbb{R}^3$에서 유량 형식의 값은 외적과의 내적이다. 나머지는 외적을 노름과 방향으로 나누고 알고 있는 식을 넣는다.
:::

:::hint
- ${\operatorname{fl}_a}(v, w)$를 외적으로 쓰면 무엇인가?
- (2)의 (ii)에서 외적이 $0$인 점에서는 무엇을 확인해야 하는가?
:::

:::proof
**1의 증명.** 입방체 위의 적분의 정의에서 피적분함수는 ${\operatorname{fl}_{F(c(t))}}(\partial_1c(t), \partial_2c(t))$이고, [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (ii)에 의해 $\langle F(c(t)), \partial_1c(t) \times \partial_2c(t) \rangle$이다.

**2의 증명.** (i) $\nu_{\mathbf{x}}$의 정의에 의해 $T$의 모든 점에서 $\partial_1c(t) \times \partial_2c(t) = \lVert \partial_1c(t) \times \partial_2c(t) \rVert\,\nu_{\mathbf{x}}(t)$이다. (1)에 넣는다.

(ii) $x$에서의 값이 $\langle F(x), N(x) \rangle$인 함수 $c(T) \to \mathbb{R}$는 연속인 성분의 곱의 합이라 연속이다. 가정을 (1)에 넣으면 피적분함수가 $\langle F(c(t)), N(c(t)) \rangle\,\lVert \partial_1c(t) \times \partial_2c(t) \rVert$가 되고, 이것은 면적분의 피적분함수이다. 외적이 $0$이 아니면 가정의 양변의 노름을 견주어 $\lVert N(c(t)) \rVert = 1$이다.

**3의 증명.** [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 (1)의 피적분함수의 절댓값은 $M\lVert \partial_1c(t) \times \partial_2c(t) \rVert$ 이하이다. [[linearity-and-monotonicity-on-a-box|상자 위의 적분의 선형성과 단조성]]의 (3), (4)에 의해 유량의 절댓값은 이 함수의 적분, 곧 $M\int_c 1\,dA$ 이하이다.

**4의 증명.** ${\operatorname{fl}_F}$는 연속인 $2$-형식이므로 입방체의 매개변수 바꾸기의 (2)이다. 두 좌표를 맞바꾸는 것과 한 좌표를 뒤집는 것은 그 항목의 (4)의 (iv)와 (iii)에 의해 $\varepsilon = -1$이다.

**5의 증명.** $\partial_1c(t) = (1, 0, \partial_1g(t))$, $\partial_2c(t) = (0, 1, \partial_2g(t))$이므로 외적은 적힌 것과 같다. (1)에 넣는다. 이것은 [[integral-over-cubes-examples|입방체 위의 적분의 예]]의 (1)과 같은 식이다.

**6의 증명.** 네 $N$은 모두 연속이다. (ii)에서는 $c(T)$에서 $\varrho(x) \ge R - r > 0$임을 쓴다.

(i) 구면과 원환면의 넓이의 (2)에 의해 외적은 $r\cos t_2\,(s_{p,r}(t) - p)$이고 그 노름은 $r^2\cos t_2$이므로, 외적은 노름의 $r^{-1}(s_{p,r}(t) - p)$배이다. $\cos t_2 = 0$이면 양변이 $0$이다. (2)의 (ii)에 넣고 상수 $r^{-1}$을 밖으로 낸다(함수의 면적분의 (2)). 두 입방체는 정의역이 같고 식이 같다.

(ii) 같은 항목의 (5)의 (iii)에 의해 외적은 노름의 $(\cos t_2\cos t_1, \cos t_2\sin t_1, \sin t_2)$배이다. $x = w_{R,r}(t)$에서 $\varrho(x) = R + r\cos t_2$이고 $x_1 = \varrho(x)\cos t_1$, $x_2 = \varrho(x)\sin t_1$이므로 $x_1 - Rx_1/\varrho(x) = r\cos t_2\cos t_1$, $x_2 - Rx_2/\varrho(x) = r\cos t_2\sin t_1$이고 $x_3 = r\sin t_2$이다. 두 입방체가 같다는 것은 입방체의 경계의 (7)의 (iv)의 식에서 안다.

(iii), (iv) 같은 항목의 (6)에 의해 외적은 $(r\cos t_1, r\sin t_1, 0)$과 $(0, 0, t_1)$이고 노름은 $r$과 $t_1$이다. $t_1 = 0$이면 (iv)의 양변이 $0$이다.
:::

## 예시와 반례

:::example[점의 위치를 값으로 갖는 벡터장]
$F(x) = x$가 구면 $s_{0,r}$을 지나는 유량은 (6)의 (i)에 의해
$$
\begin{aligned}
&\frac{1}{r}\int_{s_{0,r}} \langle x, x \rangle\,dA \\
&\quad = r \cdot 4\pi r^2 = 4\pi r^3
\end{aligned}
$$
입니다. 원환면 $w_{R,r}$에서는 $x_1 = \varrho\cos t_1$, $x_2 = \varrho\sin t_1$, $\varrho = R + r\cos t_2$이므로 $\langle x, N(x) \rangle = \varrho\cos t_2 + r(\sin t_2)^2 = R\cos t_2 + r$이고, 유량은
$$
\begin{aligned}
&2\pi\int_0^{2\pi} (R\cos u + r) \\
&\qquad \cdot r(R + r\cos u)\,du \\
&\quad = 2\pi r(\pi Rr + 2\pi Rr) \\
&\quad = 6\pi^2Rr^2
\end{aligned}
$$
입니다. 두 값은 각각 공의 부피 $\frac{4}{3}\pi r^3$과 속이 찬 원환면의 부피 $2\pi^2Rr^2$의 $3$배입니다.
:::

:::example[그래프 곡면을 위쪽으로 지나는 유량]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 2\}$, $g(t) = t_1^2 + t_1t_2$, $F(x) = (x_2, x_3, x_1)$이라 합시다. (5)의 피적분함수는
$$
\begin{aligned}
&-t_2(2t_1 + t_2) \\
&\quad - (t_1^2 + t_1t_2)t_1 + t_1
\end{aligned}
$$
이고, 항마다 적분하면 $-2 - \frac{8}{3} - \frac{1}{2} - \frac{2}{3} + 1 = -\frac{29}{6}$입니다. 음수이므로 전체로 보면 아래쪽으로 지나는 양이 더 많습니다.
:::

:::counterexample[구면을 지나는 유량이 0 인 상수 벡터장]
상수 벡터장 $F(x) = e_3$이 구면 $s_{0,r}$을 지나는 유량은 $\frac{1}{r}\int_{s_{0,r}} x_3\,dA$이고, 구면의 식을 넣으면 $\int_{-\pi/2}^{\pi/2} \sin u\cos u\,du = 0$이 들어 있어 $0$입니다. 아래 반구로 들어온 만큼 위 반구로 나갑니다. 유량이 $0$이라는 것은 드나든 양이 비겼다는 말이지 아무것도 지나지 않는다는 말이 아닙니다.
:::

## 확인 질문

:::check[(3)의 등호는 언제 일어나는가? 구면에서 예를 들어 보라.]
$F(x) = r^{-1}(x - p)$이면 구면 $s_{p,r}$ 위에서 $\lVert F(x) \rVert = 1$이고 $\langle F(x), N(x) \rangle = 1$이므로 유량은 넓이 $4\pi r^2$과 같습니다. $M = 1$에서 등호입니다. 벡터장이 곡면에 수직이고 크기가 $M$으로 일정하며 늘 양의 쪽을 향하면 이렇게 됩니다.
:::

:::check[입방체 c 와 그 상 c(T) 만 알려 준 집합 가운데 유량이 정해지는 것은 어느 쪽인가?]
$c$입니다. 두 좌표를 맞바꾼 입방체는 상이 같지만 유량의 부호가 반대입니다. 원기둥 옆면을 $0 \le t_1 \le 4\pi$로 두 바퀴 감으면 상은 그대로인데 유량이 두 배가 됩니다. 집합만 알려 주려면 어느 쪽을 양으로 셀지와 한 번만 덮는다는 약속을 함께 말해야 합니다.
:::
