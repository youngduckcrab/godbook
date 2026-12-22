---
title: 반지름과 방향으로 나누어 적분하기
title_en: Integration by Radius and Direction
aliases: [구면 좌표로 하는 적분, 극좌표로 하는 적분, 공껍질 위의 적분, 방사형 함수의 적분, integration in spherical coordinates, integration in polar coordinates, radial function]
kind: theorem
field: real-analysis
msc: ["26B15", "26B20"]
level: undergrad
summary: "공이나 공껍질 위의 연속함수의 적분을, 반지름마다 방향에 대해 먼저 적분하고 반지름의 제곱을 곱해 다시 적분하는 식으로 바꾼다. 중심까지의 거리로만 정해지는 함수이면 4π 와 한 변수 적분의 곱이 된다. 원판과 두 원 사이의 집합에서는 반지름의 제곱 대신 반지름을, 4π 대신 2π 를 곱한다."
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, real-number-arithmetic, order-properties-of-reals, interval, metric-space-examples, continuous-map, composition-of-continuous-maps, subspace-and-continuity, compact-space, open-ball, interior-and-closure, continuous-function, continuity-of-sum-and-product, riemann-integral, fundamental-theorem-of-calculus-first-form, standard-basis, norm-in-inner-product-space, determinant, matrix-of-a-linear-map, invertible-linear-maps, determinant-and-invertibility, euclidean-metric-on-rn, continuity-of-maps-into-rn, rn-identifications-and-concatenation, closed-box-in-rn, riemann-integral-on-a-box, linearity-and-monotonicity-on-a-box, riemann-integral-on-a-box-in-low-dimensions, iterated-integrals-on-a-box, jordan-measurable-set, integral-over-a-jordan-measurable-set, change-of-variables-with-degenerate-boundary, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, cube-in-rn, polar-cylindrical-and-spherical-cubes]
proof: full
sources:
  - ref: teo-mathematical-analysis-2
    loc: "6.5.2 Polar Coordinates, Theorem 6.63 (p.469), 6.5.3 Spherical Coordinates, Theorem 6.64 (p.479), Example 6.58 (p.481–482)"
    checked: original
    note: "두 정리는 각마다 반지름의 범위가 두 연속함수 사이인 영역에서, 반지름으로 먼저 적분하고 각으로 나중에 적분하는 반복 적분의 식을 준다. (1)과 (4)는 반지름의 범위가 각에 따르지 않는 경우이고 적분의 순서가 반대이다. 출처의 구면 좌표의 각 φ 는 여위도이므로 cos t₂ 자리에 sin φ 가 있다. Example 6.58 은 반지름 3 인 반구에서 x² + 4z 를 적분하며 x² 의 적분을 x² + y² + z² 의 적분의 3분의 1로 바꾼다. 예시 '방사형이 아닌 함수'는 공껍질에서 좌표의 제곱 하나를 적분한다."
  - ref: trench-real-analysis
    loc: "7.3 Change of Variables in Multiple Integrals, trench_real_analysis.tex:35757–35775 (Polar Coordinates), 35778–35813 (Example 7.3.2), 35864–35891 (Spherical Coordinates, 식 (7.3.58), (7.3.59)), 36363–36370 (Exercise 7.3.19)"
    checked: original
    note: "극좌표와 구면 좌표의 변수 바꾸기 식을 매개변수의 집합 S 위의 적분으로 적는다. 구면 좌표의 순서가 (반지름, 경도, 위도)이고 행렬식이 r²cos φ 인 것이 이 항목과 같다. 반지름과 방향을 나눈 반복 적분의 꼴은 이 항목이 상자 위의 반복 적분으로 얻는다. Example 7.3.2 는 반지름이 1 과 2 인 두 원 사이에서 x² + y 를 극좌표로 적분하며, (4)의 K₂ 와 같은 꼴의 집합이다. Exercise 7.3.19 는 반지름이 3 과 5 인 공껍질에서 e^{x²+y²+z²}/√(x²+y²+z²) 의 적분을 구하게 하며, (3)을 쓸 수 있는 방사형 함수이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$와 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를, 그 부분집합에는 부분공간 거리([[metric-space-examples]]의 (3))를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. 상자 위의 적분은 [[riemann-integral-on-a-box|상자 위의 리만 적분]], 조르당 가측은 [[jordan-measurable-set|조르당 가측 집합과 부피]], 그 위의 적분은 [[integral-over-a-jordan-measurable-set|조르당 가측 집합 위의 적분]]의 것이고, $C(p, r)$은 중심이 $p$이고 반지름이 $r$인 닫힌 공([[open-ball]])이다.

**방향의 매개변수.** 이 항목에서
$$
\begin{aligned}
E = \{t \in \mathbb{R}^2 :\ &0 \le t_1 \le 2\pi, \\
&-\pi/2 \le t_2 \le \pi/2\}
\end{aligned}
$$
로 쓰고, $t \in E$에 대하여
$$
\begin{aligned}
y(t) = (&\cos t_2\cos t_1, \\
&\cos t_2\sin t_1,\ \sin t_2) \in \mathbb{R}^3
\end{aligned}
$$
로 쓴다. $\lVert y(t) \rVert = 1$이고, $t_1$은 경도, $t_2$는 위도이다.

(1)–(3)에서는 $p \in \mathbb{R}^3$, $0 \le r_1 < r_2$이고
$$
\begin{aligned}
K = \{&x \in \mathbb{R}^3 : \\
&r_1 \le \lVert x - p \rVert \le r_2\}
\end{aligned}
$$
이다. $r_1 = 0$이면 $K = C(p, r_2)$이다.

1. (공과 공껍질) $K$는 콤팩트이고 조르당 가측이다. $f : K \to \mathbb{R}$가 연속이면, 모든 $\rho \in [r_1, r_2]$에서
   $$
   h(\rho) = \int_E f(p + \rho\,y(t))\cos t_2\,dt
   $$
   가 정해지고, $h : [r_1, r_2] \to \mathbb{R}$는 연속이며
   $$
   \int_K f = \int_{r_1}^{r_2} \rho^2 h(\rho)\,d\rho
   $$
   이다.
2. (방향 전체의 크기) $\int_E \cos t_2\,dt = 4\pi$이다. $f$가 (1)의 것이고 실수 $\alpha$와 $\rho \in [r_1, r_2]$에 대하여 $\lVert x - p \rVert = \rho$인 모든 $x$에서 $f(x) = \alpha$이면 $h(\rho) = 4\pi\alpha$이다.
3. (방사형 함수) $\varphi : [r_1, r_2] \to \mathbb{R}$가 연속이고 모든 $x \in K$에서 $f(x) = \varphi(\lVert x - p \rVert)$이면 $f$는 연속이고
   $$
   \int_K f = 4\pi \int_{r_1}^{r_2} \rho^2\varphi(\rho)\,d\rho
   $$
   이다. 특히 $\operatorname{vol}(K) = \frac{4}{3}\pi(r_2^3 - r_1^3)$이다.
4. (원판과 두 원 사이) $p \in \mathbb{R}^2$, $0 \le r_1 < r_2$이고 $K_2 = \{x \in \mathbb{R}^2 : r_1 \le \lVert x - p \rVert \le r_2\}$라 하자. $K_2$는 콤팩트이고 조르당 가측이다. $f : K_2 \to \mathbb{R}$가 연속이면
   $$
   \begin{aligned}
   &h_2(\rho) \\
   &\ = \int_0^{2\pi} f(p + \rho(\cos\theta, \sin\theta))\,d\theta
   \end{aligned}
   $$
   로 정한 $h_2 : [r_1, r_2] \to \mathbb{R}$는 연속이고
   $$
   \int_{K_2} f = \int_{r_1}^{r_2} \rho\,h_2(\rho)\,d\rho
   $$
   이다. $\varphi : [r_1, r_2] \to \mathbb{R}$가 연속이고 모든 $x \in K_2$에서 $f(x) = \varphi(\lVert x - p \rVert)$이면
   $$
   \int_{K_2} f = 2\pi \int_{r_1}^{r_2} \rho\,\varphi(\rho)\,d\rho
   $$
   이다.
:::

:::english
$\mathbb{R}^2$ and $\mathbb{R}^3$ carry the Euclidean norm and distance; $C(p, r)$ is the closed ball. In this entry $E = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 2\pi,\ -\pi/2 \le t_2 \le \pi/2\}$ and $y(t) = (\cos t_2\cos t_1,\ \cos t_2\sin t_1,\ \sin t_2)$ for $t \in E$; then $\lVert y(t) \rVert = 1$, and $t_1$ is the longitude and $t_2$ the latitude. In (1)–(3), $p \in \mathbb{R}^3$, $0 \le r_1 < r_2$ and $K = \{x \in \mathbb{R}^3 : r_1 \le \lVert x - p \rVert \le r_2\}$, which is $C(p, r_2)$ if $r_1 = 0$.

1. (Balls and shells) $K$ is compact and Jordan measurable. If $f : K \to \mathbb{R}$ is continuous, then $h(\rho) = \int_E f(p + \rho\,y(t))\cos t_2\,dt$ is defined for all $\rho \in [r_1, r_2]$, the function $h$ is continuous on $[r_1, r_2]$, and $\int_K f = \int_{r_1}^{r_2} \rho^2 h(\rho)\,d\rho$.
2. (Size of all directions) $\int_E \cos t_2\,dt = 4\pi$. If $f$ is as in (1) and, for a real $\alpha$ and some $\rho \in [r_1, r_2]$, $f(x) = \alpha$ for all $x$ with $\lVert x - p \rVert = \rho$, then $h(\rho) = 4\pi\alpha$.
3. (Radial functions) If $\varphi : [r_1, r_2] \to \mathbb{R}$ is continuous and $f(x) = \varphi(\lVert x - p \rVert)$ for all $x \in K$, then $f$ is continuous and $\int_K f = 4\pi\int_{r_1}^{r_2} \rho^2\varphi(\rho)\,d\rho$. In particular $\operatorname{vol}(K) = \frac{4}{3}\pi(r_2^3 - r_1^3)$.
4. (Discs and annuli) Let $p \in \mathbb{R}^2$, $0 \le r_1 < r_2$ and $K_2 = \{x \in \mathbb{R}^2 : r_1 \le \lVert x - p \rVert \le r_2\}$. This set is compact and Jordan measurable. If $f : K_2 \to \mathbb{R}$ is continuous, then $h_2(\rho) = \int_0^{2\pi} f(p + \rho(\cos\theta, \sin\theta))\,d\theta$ is continuous on $[r_1, r_2]$ and $\int_{K_2} f = \int_{r_1}^{r_2} \rho\,h_2(\rho)\,d\rho$. If $\varphi : [r_1, r_2] \to \mathbb{R}$ is continuous and $f(x) = \varphi(\lVert x - p \rVert)$ for all $x \in K_2$, then $\int_{K_2} f = 2\pi\int_{r_1}^{r_2} \rho\,\varphi(\rho)\,d\rho$.
:::

## 직관

양파를 떠올려 봅시다. 공은 반지름이 다른 얇은 구면들이 겹겹이 쌓인 것입니다. (1)은 한 겹씩 먼저 더하고($h(\rho)$) 겹들을 모아 더하는 식입니다. 반지름이 $\rho$인 겹은 반지름이 $1$인 겹을 두 방향으로 $\rho$배씩 늘인 것이라 $\rho^2$이 곱해집니다. 평면에서는 겹이 원이고 늘어나는 방향이 하나뿐이라 $\rho$만 곱해집니다.

$\cos t_2$는 위도에 따라 달라지는 무게입니다. 경도를 같은 각만큼 움직여도 적도에서는 길게 가고 극 가까이에서는 거의 움직이지 않습니다. 이 무게를 곱하지 않으면 극 근처가 너무 많이 세어집니다.

(3)은 함수가 중심까지의 거리로만 정해질 때 삼중 적분이 한 변수 적분 하나로 줄어든다고 말합니다. 방향에 대한 적분은 $4\pi$로 한꺼번에 끝나기 때문입니다. $f$가 $K$ 전체에서 연속이라는 가정은 반복 적분을 쓰는 데 필요하고, 공이면 중심에서도 연속이어야 합니다.

## 증명

:::idea
공의 입방체를 반지름이 $r_1$에서 $r_2$까지인 상자로 제한해 변수를 바꾸고, 그 상자를 반지름의 구간과 방향의 상자로 나누어 반복 적분한다.
:::

:::hint
- 상자 $\{t : r_1 \le t_1 \le r_2,\ (t_2, t_3) \in E\}$를 $R \frown E$ 꼴로 볼 수 있다. $R$는 무엇인가?
- $h$의 연속은 $\rho^2$을 곱하기 전의 함수에 반복 적분의 정리를 써서 얻는다.
:::

:::proof
**1의 증명.** $b = b_{p,r_2}$를 [[polar-cylindrical-and-spherical-cubes|원판, 원기둥, 공, 원환면의 입방체]]의 공의 입방체, $T_0$을 그 정의역이라 하고
$$
T = \{t \in T_0 : r_1 \le t_1 \le r_2\}
$$
이라 하자. $T$는 비퇴화 닫힌 상자이고 $t \in T_0$에서 $b(t) = p + t_1\,y((t_2, t_3))$이다. $\lVert y \rVert = 1$이므로 $\lVert b(t) - p \rVert = t_1$이고, 그 항목의 (3)에 의해 $b(T_0) = C(p, r_2)$이므로 $b(T) = K$이다.

$b$의 확장 $\hat{b}$에 [[change-of-variables-with-degenerate-boundary|안쪽에서만 단사인 변수 바꾸기]]의 (4)의 (ii)를 $T$에서 쓴다. [[closed-box-in-rn|ℝⁿ 의 닫힌 상자와 부피]]의 (5)에 의해 $\operatorname{Int} T \subseteq \operatorname{Int} T_0$이므로 $b$는 $\operatorname{Int} T$에서 단사이고 $\det\,[Db(t)] = t_1^2\cos t_3 > 0$이며(앞 항목의 (3)과 (5)), 행렬식이 $0$이 아니면 전미분은 가역이다([[determinant-and-invertibility|행렬식과 가역성]]의 (1), [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)). 따라서 $K$는 콤팩트이고 조르당 가측이며
$$
\int_K f = \int_T t_1^2\,f(b(t))\cos t_3\,dt
$$
이다. $T$에서 행렬식이 $0$ 이상이므로 절댓값을 뗐다.

$R = \{\rho e_1 : r_1 \le \rho \le r_2\} \subseteq \mathbb{R}^1$이라 하면 $T = R \frown E$이고, $\rho e_1 \in R$, $s \in E$에서 $b(\rho e_1 \frown s) = p + \rho\,y(s)$이다. $f(b(t))\cos t_3$은 $T$에서 연속이므로 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (1)에 의해 $h(\rho)$가 정해지고 $\rho e_1$에서의 값이 $h(\rho)$인 함수 $R \to \mathbb{R}$는 연속이다. $\rho$에서의 값이 $\rho e_1$인 함수도 연속이므로 $h$는 연속이다. $t_1^2f(b(t))\cos t_3$에 같은 항목의 (2)를 쓰면, $\rho e_1$에서의 단면의 적분은 상수 $\rho^2$을 꺼내 $\rho^2h(\rho)$이므로
$$
\begin{aligned}
\int_K f &= \int_R (x_1)^2\,h(x_1)\,dx \\
&= \int_{r_1}^{r_2} \rho^2h(\rho)\,d\rho
\end{aligned}
$$
이다. 마지막 등호는 [[riemann-integral-on-a-box-in-low-dimensions|1차원·2차원 적분과 상자 위의 적분]]의 (1)의 (iv)이다.

**2의 증명.** 상자 위의 반복 적분의 (4)로 $t_2$에 대해 먼저 적분하면, $\sin' = \cos$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]) [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 안쪽 적분은 $\sin(\pi/2) - \sin(-\pi/2) = 2$이다. 따라서 $\int_E \cos t_2\,dt = \int_0^{2\pi} 2\,dt_1 = 4\pi$이다. 둘째 문장은 $\lVert (p + \rho\,y(t)) - p \rVert = \rho$이므로 $h(\rho) = \int_E \alpha\cos t_2\,dt$인 데서 나온다.

**3의 증명.** $x$에서의 값이 $\lVert x - p \rVert$인 함수 $K \to [r_1, r_2]$는 연속이므로 $f$는 연속함수의 합성으로 연속이다. (2)에 의해 $h(\rho) = 4\pi\varphi(\rho)$이고 (1)에 넣으면 된다. $\varphi = 1$이면 $\int_K 1 = \operatorname{vol}(K)$이고 $\int_{r_1}^{r_2} \rho^2\,d\rho = \frac{1}{3}(r_2^3 - r_1^3)$이다.

**4의 증명.** (1)과 같게 한다. $q = q_{p,r_2}$를 원판의 입방체라 하고 $T = \{t : r_1 \le t_1 \le r_2,\ 0 \le t_2 \le 2\pi\}$라 하면, $\lVert q(t) - p \rVert = t_1$이므로 $q(T) = K_2$이고, $\operatorname{Int} T$에서 $q$는 단사이며 $\det\,[Dq(t)] = t_1 > 0$이다. 따라서 $K_2$는 콤팩트이고 조르당 가측이며 $\int_{K_2} f = \int_T t_1f(q(t))\,dt$이다. $R$는 (1)의 것이고 $S = \{\theta e_1 : 0 \le \theta \le 2\pi\}$이면 $T = R \frown S$이고 $q(\rho e_1 \frown \theta e_1) = p + \rho(\cos\theta, \sin\theta)$이다. $S$ 위의 적분을 1차원·2차원 적분과 상자 위의 적분의 (1)의 (iv)로 $\int_0^{2\pi}$로 고치고, 상자 위의 반복 적분의 (1)과 (2)를 $f(q(t))$와 $t_1f(q(t))$에 쓰면 $h_2$의 연속과 등식을 얻는다. $f(x) = \varphi(\lVert x - p \rVert)$이면 $h_2(\rho) = \int_0^{2\pi} \varphi(\rho)\,d\theta = 2\pi\varphi(\rho)$이다.
:::

## 예시와 반례

:::example[ε 이 바뀌어도 적분이 그대로인 함수]
$\varepsilon > 0$이고 $B = C(0_{\mathbb{R}^3}, \varepsilon)$에서
$$
f(x) = \frac{15}{2\varepsilon^5}\bigl(\varepsilon^2 - \lVert x \rVert^2\bigr)
$$
이라 합시다. (3)에 의해
$$
\begin{aligned}
\int_B f &= 4\pi \cdot \frac{15}{2\varepsilon^5} \int_0^\varepsilon (\varepsilon^2\rho^2 - \rho^4)\,d\rho \\
&= 4\pi \cdot \frac{15}{2\varepsilon^5} \cdot \Bigl(\frac{\varepsilon^5}{3} - \frac{\varepsilon^5}{5}\Bigr) \\
&= 4\pi \cdot \frac{15}{2} \cdot \frac{2}{15} = 4\pi
\end{aligned}
$$
입니다. $\varepsilon$이 작아지면 $f$는 중심에서 점점 커지지만 적분은 늘 $4\pi$입니다.
:::

:::example[방사형이 아닌 함수]
$p = 0_{\mathbb{R}^3}$, $r_1 = 1$, $r_2 = 2$인 공껍질 $K$에서 $f(x) = x_3^2$을 적분해 봅시다. $f(\rho\,y(t)) = \rho^2(\sin t_2)^2$이고, $u$에서의 값이 $(\sin u)^3/3$인 함수의 도함수가 $(\sin u)^2\cos u$이므로
$$
\begin{aligned}
h(\rho) &= \rho^2 \cdot 2\pi \cdot \frac{2}{3} = \frac{4\pi}{3}\rho^2, \\
\int_K f &= \frac{4\pi}{3}\int_1^2 \rho^4\,d\rho \\
&= \frac{4\pi}{3} \cdot \frac{31}{5} = \frac{124\pi}{15}
\end{aligned}
$$
입니다.
:::

:::counterexample[cos t₂ 를 빼면 높이의 제곱의 평균이 달라진다]
반지름이 $1$인 구면의 방향에 대해 $x_3^2$의 평균을 냅시다. 무게 $\cos t_2$를 쓰면
$$
\begin{aligned}
&\frac{1}{4\pi}\int_E (\sin t_2)^2\cos t_2\,dt \\
&\quad = \frac{1}{4\pi} \cdot 2\pi \cdot \frac{2}{3} = \frac{1}{3}
\end{aligned}
$$
입니다. $x_1^2 + x_2^2 + x_3^2 = 1$이고 세 좌표의 평균이 같다면 나와야 할 값입니다. 무게를 빼고 $E$의 넓이 $2\pi^2$으로 나누면 $(\sin u)^2 = \frac{1}{2}(1 - \cos 2u)$이므로
$$
\begin{aligned}
&\frac{1}{2\pi^2}\int_E (\sin t_2)^2\,dt \\
&\quad = \frac{1}{2\pi^2} \cdot 2\pi \cdot \frac{\pi}{2} = \frac{1}{2}
\end{aligned}
$$
이 됩니다. 극 가까이의 좁은 띠가 적도의 넓은 띠와 똑같이 세어진 결과입니다.
:::

## 확인 질문

:::check[원점에서 값이 정해지지 않는 1/‖x‖ 에 (3)을 바로 쓸 수 있는가?]
$r_1 = 0$이면 쓸 수 없습니다. (1)과 (3)은 $f$가 $K$ 전체에서 연속일 때의 진술이고, $\varphi(\rho) = 1/\rho$는 $[0, r_2]$에서 연속함수가 아닙니다. $0 < r_1$이면 쓸 수 있고, 공껍질에서
$$
\begin{aligned}
\int_K \frac{1}{\lVert x - p \rVert}\,dx &= 4\pi\int_{r_1}^{r_2} \rho\,d\rho \\
&= 2\pi(r_2^2 - r_1^2)
\end{aligned}
$$
입니다.
:::

:::check[평면의 식에는 왜 ρ 가 한 번만 곱해지는가?]
원판의 입방체의 행렬식이 $t_1$이기 때문입니다. 반지름이 $\rho$인 원은 반지름이 $1$인 원을 한 방향으로만 $\rho$배 늘인 것입니다. 구면은 경도와 위도의 두 방향으로 늘어나므로 $\rho^2$이 됩니다.
:::
