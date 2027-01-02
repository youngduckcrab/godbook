---
title: 일차함수의 노이만 보정 함수
title_en: The Corrector of a Linear Function for a Neumann Hole
aliases: [노이만 구멍의 보정 함수, 원판을 비켜 가는 흐름, 쌍극자 함수, corrector for a Neumann hole, dipole field, flow around a disc]
kind: lemma
field: partial-differential-equations
msc: ["35J05", "35B25", "31A05"]
level: undergrad
summary: "일차함수는 둥근 구멍의 원에서 노이만 조건을 만족하지 않는다. 거리에 반비례하여 작아지는 조화함수 하나를 더하면 조건이 정확히 맞는다는 것을 증명한다. 그 함수와 기울기의 제곱의 적분을 셈하고, 멀리서 잘라 내어 바깥 경계에서 0 이게 만든 것의 약한 꼴의 등식과 크기를 상수까지 적는다."
requires: [function-space-with-a-hole, inequalities-outside-a-small-disc, l2-space-of-an-open-set, vector-fields-and-forms, harmonic-function-in-rn, smooth-bump-functions, standard-inner-product, integral-in-spherical-coordinates, poisson-problem-with-a-neumann-hole, annulus-with-linear-data]
proof: full
sources:
  - ref: ammari-kang-voltage-potential-expansions
    loc: "3절, 분극 텐서의 정의에 쓰는 문제 (p.11)"
    checked: original
    note: "출처는 일반의 물체와 전도율 k 에 대하여 맞닿은 면의 조건과 무한히 먼 곳의 조건으로 함수 ψ_j 를 정하고 층 퍼텐셜로 나타낸다. 반지름이 1 인 원판에서 k = 0 으로 둔 문제의 해는 원판 바깥에서 이 항목의 ε = 1 인 보정 함수에 −1 을 곱한 것과 같다. 이 항목은 원판에서 식을 직접 적고 적분을 셈한다."
  - ref: felli-liverani-ognibene-neumann-small-holes
    loc: "6절, 보조정리 6.5 와 증명 (pp.28–30), 보조정리 6.7 (pp.30–31), 식 (6.22) (p.31)"
    checked: original
    note: "출처는 동심원 사이의 영역에서 원 위의 자료가 k 차 동차 다항식의 법선 도함수이고 바깥 원에서 노이만 조건을 준 문제를 푸리에 급수로 풀고, 보조정리 6.7 에서 그 에너지를 −Δ + 1 의 문제의 에너지와 견준다. 결과가 식 (6.22)이고, k = 1 일 때의 첫째 항 πε²|∇φ(0)|² 이 이 항목의 (5)의 첫째 항과 맞는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$, $\mathbf{V}_\varepsilon$은 [[function-space-with-a-hole|구멍 바깥의 함수공간]], $y(\theta)$, $\Lambda = \ln\frac{R}{\varepsilon}$, $\Gamma_g$는 [[inequalities-outside-a-small-disc|작은 원판 밖의 부등식]]의 것이다. $J_V$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 것이다.

**보정 함수.** $b \in \mathbb{R}^2$에 대하여 $K_b : \mathbb{R}^2 - \{z\} \to \mathbb{R}$를
$$
K_b(x) = \frac{\varepsilon^2\langle b, x - z \rangle}{\lVert x - z \rVert^2}
$$
로 정하고 $b$의 **노이만 보정 함수**라 한다. $K_b$는 $\varepsilon$에도 의존하고 $b$에 대하여 선형이다.

1. (모양) $K_b$는 조화함수이다. $r > 0$이고 $x = z + r\,y(\theta)$이면
   $$
   \begin{aligned}
   |K_b(x)| &\le \frac{\lVert b \rVert\varepsilon^2}{r}, \\
   \lVert \operatorname{grad} K_b(x) \rVert &= \frac{\lVert b \rVert\varepsilon^2}{r^2}
   \end{aligned}
   $$
   이다. $r = \varepsilon$이면
   $$
   \begin{aligned}
   K_b(x) &= \varepsilon\langle b, y(\theta) \rangle, \\
   \langle \operatorname{grad} K_b(x), y(\theta) \rangle &= -\langle b, y(\theta) \rangle
   \end{aligned}
   $$
   이다.
2. (보정한 일차함수) $w(x) = \langle b, x - z \rangle + K_b(x)$는 조화함수이고, $x = z + \varepsilon\,y(\theta)$에서 $\langle \operatorname{grad} w(x), y(\theta) \rangle = 0$이고 $w(x) = 2\langle b, x - z \rangle$이다.
3. (제곱의 적분) $\rho > \varepsilon$이고 $A = \{x : \varepsilon \le \lVert x - z \rVert \le \rho\}$이면
   $$
   \begin{aligned}
   \int_A K_b^2 &= \pi\lVert b \rVert^2\varepsilon^4\ln\frac{\rho}{\varepsilon}, \\
   \int_A \lVert \operatorname{grad} K_b \rVert^2 &= \pi\lVert b \rVert^2\varepsilon^2 \\
   &\quad \cdot \Bigl(1 - \frac{\varepsilon^2}{\rho^2}\Bigr)
   \end{aligned}
   $$
   이다.

**잘라 낸 보정 함수.** $\eta$는 $C(z, \frac{\rho_0}{2})$와 $B(z, \rho_0)$의 [[smooth-bump-functions|범프 함수]]이고, 실수 $M_\eta$는 모든 점에서 $\lVert \operatorname{grad} \eta \rVert \le M_\eta$, $|\operatorname{lap}\eta| \le M_\eta$인 수이다. $\eta$와 $M_\eta$는 $\varepsilon$, $b$와 관계없이 정해 둔다.
$$
\begin{aligned}
Z_b &= J_{\Omega_\varepsilon}(\eta K_b), \\
k_b &= -\operatorname{lap}(\eta K_b), \\
C_\eta &= \sqrt{\pi}\,M_\eta\Bigl(2 + \frac{8}{\rho_0}\Bigr)
\end{aligned}
$$
으로 둔다.

4. (약한 꼴의 등식) $Z_b \in \mathbf{V}_\varepsilon$이고, $g(\theta) = \langle b, y(\theta) \rangle$이면 모든 $v \in \mathbf{V}_\varepsilon$에서
   $$
   \langle \mathsf{D}v, \mathsf{D}Z_b \rangle = \Gamma_g(v) + \langle v, J_{\Omega_\varepsilon}k_b \rangle
   $$
   이다. $\lVert J_{\Omega_\varepsilon}k_b \rVert \le C_\eta\lVert b \rVert\varepsilon^2$이다.
5. (크기)
   $$
   \begin{aligned}
   \lVert Z_b \rVert^2 &\le \pi\lVert b \rVert^2\varepsilon^4\Lambda, \\
   \bigl|\lVert \mathsf{D}Z_b \rVert^2 &- \pi\lVert b \rVert^2\varepsilon^2\bigr| \\
   &\le 2\sqrt{\pi}\,C_\eta\lVert b \rVert^2\varepsilon^4
   \end{aligned}
   $$
   이다.
:::

:::english
Let $\Omega$, $z$, $\rho_0$, $R$, $\varepsilon$, $\Omega_\varepsilon$ and $\mathbf{V}_\varepsilon$ be as in the entry on the function space outside a hole, and $y(\theta)$, $\Lambda = \ln\frac{R}{\varepsilon}$ and $\Gamma_g$ as in the entry on inequalities outside a small disc. The notation $J_V$, $\operatorname{grad}$ and $\operatorname{lap}$ is that of the entries on the $\mathbf{L}^2$ space of an open set and on vector fields and forms, and harmonic functions are as in the entry on harmonic functions on $\mathbb{R}^n$.

**The corrector.** For $b \in \mathbb{R}^2$ define $K_b : \mathbb{R}^2 - \{z\} \to \mathbb{R}$ by
$$
K_b(x) = \frac{\varepsilon^2\langle b, x - z \rangle}{\lVert x - z \rVert^2}
$$
and call it the **Neumann corrector** of $b$. It also depends on $\varepsilon$, and it is linear in $b$.

1. (Shape) $K_b$ is harmonic. If $r > 0$ and $x = z + r\,y(\theta)$, then
   $$
   \begin{aligned}
   |K_b(x)| &\le \frac{\lVert b \rVert\varepsilon^2}{r}, \\
   \lVert \operatorname{grad} K_b(x) \rVert &= \frac{\lVert b \rVert\varepsilon^2}{r^2}.
   \end{aligned}
   $$
   If $r = \varepsilon$, then
   $$
   \begin{aligned}
   K_b(x) &= \varepsilon\langle b, y(\theta) \rangle, \\
   \langle \operatorname{grad} K_b(x), y(\theta) \rangle &= -\langle b, y(\theta) \rangle.
   \end{aligned}
   $$
2. (The corrected linear function) The function $w(x) = \langle b, x - z \rangle + K_b(x)$ is harmonic, and at $x = z + \varepsilon\,y(\theta)$ we have $\langle \operatorname{grad} w(x), y(\theta) \rangle = 0$ and $w(x) = 2\langle b, x - z \rangle$.
3. (Integrals of squares) If $\rho > \varepsilon$ and $A = \{x : \varepsilon \le \lVert x - z \rVert \le \rho\}$, then
   $$
   \begin{aligned}
   \int_A K_b^2 &= \pi\lVert b \rVert^2\varepsilon^4\ln\frac{\rho}{\varepsilon}, \\
   \int_A \lVert \operatorname{grad} K_b \rVert^2 &= \pi\lVert b \rVert^2\varepsilon^2 \\
   &\quad \cdot \Bigl(1 - \frac{\varepsilon^2}{\rho^2}\Bigr).
   \end{aligned}
   $$

**The corrector cut off.** Let $\eta$ be the bump function of $C(z, \frac{\rho_0}{2})$ and $B(z, \rho_0)$, and let $M_\eta$ be a real number with $\lVert \operatorname{grad} \eta \rVert \le M_\eta$ and $|\operatorname{lap}\eta| \le M_\eta$ everywhere. Both $\eta$ and $M_\eta$ are fixed independently of $\varepsilon$ and $b$. Put
$$
\begin{aligned}
Z_b &= J_{\Omega_\varepsilon}(\eta K_b), \\
k_b &= -\operatorname{lap}(\eta K_b), \\
C_\eta &= \sqrt{\pi}\,M_\eta\Bigl(2 + \frac{8}{\rho_0}\Bigr).
\end{aligned}
$$

4. (The identity in weak form) $Z_b \in \mathbf{V}_\varepsilon$, and with $g(\theta) = \langle b, y(\theta) \rangle$ we have for all $v \in \mathbf{V}_\varepsilon$
   $$
   \langle \mathsf{D}v, \mathsf{D}Z_b \rangle = \Gamma_g(v) + \langle v, J_{\Omega_\varepsilon}k_b \rangle.
   $$
   Moreover $\lVert J_{\Omega_\varepsilon}k_b \rVert \le C_\eta\lVert b \rVert\varepsilon^2$.
5. (Size)
   $$
   \begin{aligned}
   \lVert Z_b \rVert^2 &\le \pi\lVert b \rVert^2\varepsilon^4\Lambda, \\
   \bigl|\lVert \mathsf{D}Z_b \rVert^2 &- \pi\lVert b \rVert^2\varepsilon^2\bigr| \\
   &\le 2\sqrt{\pi}\,C_\eta\lVert b \rVert^2\varepsilon^4.
   \end{aligned}
   $$
:::

## 직관

넓은 강이 한 방향으로 고르게 흐르는데 둥근 기둥을 세웠다고 합시다. 물은 기둥을 뚫고 지나갈 수 없으므로 옆으로 비켜 갑니다. 일차함수 $\langle b, x - z \rangle$의 기울기는 고른 흐름이고, 보정 함수의 기울기는 비켜 가느라 생긴 흐름입니다. 둘을 더한 (2)의 $w$에서는 기둥의 둘레를 가로지르는 흐름이 정확히 $0$입니다.

보정 함수의 기울기는 거리의 제곱에 반비례해 작아집니다. 기둥의 반지름의 열 배가 되는 곳에서는 기둥 바로 옆의 백분의 일입니다. 그래서 바깥 경계에서 $0$이 되도록 멀리서 잘라 내어도 잃는 것이 적고, (4)의 $k_b$가 그 잃은 것입니다.

(3)에서 기울기의 제곱의 적분은 거의 $\pi\varepsilon^2\lVert b \rVert^2$입니다. 구멍 자리에 있던 일차함수의 기울기의 제곱의 적분과 같은 수입니다. 하중이 없는 자리에서 구멍의 영향이 도려낸 몫과 비켜 가는 몫으로 거의 똑같이 나뉘는 것은 이 두 수가 같기 때문입니다.

## 증명

:::idea
원 위에서 법선 도함수가 $-\langle b, y \rangle$이고 멀리서 작아지는 조화함수를 $r^{-1}\langle b, y \rangle$의 상수배에서 찾는다. 잘라 낸 함수에는 구멍 바깥의 그린 등식을 쓴다.
:::

:::hint
$\langle b, x - z \rangle\lVert x - z \rVert^{-2}$은 $\ln\lVert x - z \rVert$의 편도함수의 일차결합이다.
:::

:::hint
(5)의 둘째 식은 (4)에 $v = Z_b$를 넣으면 된다. 작은 원판 밖의 부등식의 (4)로 $\Gamma_g(Z_b)$를 셈하여라.
:::

:::proof
$y = y(\theta)$로 줄여 쓴다.

**(1).** ℝⁿ 의 조화함수의 (5)에 의해 $\ln\lVert x - z \rVert$는 $\mathbb{R}^2 - \{z\}$에서 조화함수이고 매끄러우므로, 편미분의 순서를 바꾸면 그 편도함수도 조화함수이다. $K_b$는 이 편도함수들의 일차결합이다. $x = z + ry$이면 $K_b(x) = \frac{\varepsilon^2}{r}\langle b, y \rangle$이므로 첫 부등식은 [[standard-inner-product|코시–슈바르츠 부등식]]이다. 미분하면
$$
\operatorname{grad} K_b(x) = \frac{\varepsilon^2}{r^2}\bigl(b - 2\langle b, y \rangle y\bigr)
$$
이고, $\lVert b - 2\langle b, y \rangle y \rVert^2 = \lVert b \rVert^2 - 4\langle b, y \rangle^2 + 4\langle b, y \rangle^2 = \lVert b \rVert^2$이다. $y$와 내적하면 $-\frac{\varepsilon^2}{r^2}\langle b, y \rangle$이다. $r = \varepsilon$을 넣는다.

**(2).** 일차함수는 조화함수이고 $y$ 방향의 도함수가 $\langle b, y \rangle$이다. (1)의 마지막 두 식을 더한다.

**(3).** [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)를 쓴다. $\int_0^{2\pi} \langle b, y \rangle^2\,d\theta = \pi\lVert b \rVert^2$이므로
$$
\begin{aligned}
\int_A K_b^2 &= \int_\varepsilon^\rho r\cdot\frac{\varepsilon^4}{r^2}\,\pi\lVert b \rVert^2\,dr \\
&= \pi\lVert b \rVert^2\varepsilon^4\ln\frac{\rho}{\varepsilon}
\end{aligned}
$$
이고
$$
\begin{aligned}
\int_A \lVert \operatorname{grad} K_b \rVert^2 &= 2\pi\lVert b \rVert^2\varepsilon^4\int_\varepsilon^\rho \frac{dr}{r^3} \\
&= \pi\lVert b \rVert^2\varepsilon^4\Bigl(\frac{1}{\varepsilon^2} - \frac{1}{\rho^2}\Bigr)
\end{aligned}
$$
이다.

**(4).** $\eta K_b$는 $\Omega - \{z\}$에서 매끄럽고 $C(z, \rho_0)$ 밖에서 $0$이므로 구멍 바깥의 함수공간의 (3)에 의해 $Z_b \in \mathbf{V}_\varepsilon$이고 $\mathsf{D}_jZ_b = J_{\Omega_\varepsilon}(\partial_j(\eta K_b))$이다. $\eta$는 $C(z, \frac{\rho_0}{2})$의 점에서 가장 큰 값 $1$을 가지므로 거기서 $\operatorname{grad} \eta = 0$이다. $\varepsilon \le \frac{\rho_0}{2}$이므로 원 위에서 $\operatorname{grad}(\eta K_b) = \operatorname{grad} K_b$이고, (1)에 의해 그 $y$ 방향의 성분은 $-g(\theta)$이다. [[poisson-problem-with-a-neumann-hole|노이만 구멍의 푸아송 문제]]의 (2)를 $w = \eta K_b$에 쓰면 $v = J_{\Omega_\varepsilon}\varphi$, $\varphi \in C_c^1(\Omega)$에서 등식이 성립하고, 양변이 연속이므로 $\mathbf{V}_\varepsilon$에서 성립한다.

$K_b$가 조화함수이므로
$$
\begin{aligned}
k_b = {}&-K_b\operatorname{lap}\eta \\
&- 2\langle \operatorname{grad} \eta, \operatorname{grad} K_b \rangle
\end{aligned}
$$
이다. $\lVert x - z \rVert < \frac{\rho_0}{2}$이거나 $\lVert x - z \rVert > \rho_0$이면 $k_b(x) = 0$이고, $\frac{\rho_0}{2} \le \lVert x - z \rVert \le \rho_0$이면 (1)에 의해
$$
|k_b(x)| \le M_\eta\Bigl(\frac{2}{\rho_0} + \frac{8}{\rho_0^2}\Bigr)\lVert b \rVert\varepsilon^2
$$
이다. 이 고리의 넓이는 $\pi\rho_0^2$ 이하이므로 $k_b$의 노름은 오른쪽의 $\sqrt{\pi}\,\rho_0$배 이하이고, 그것이 $C_\eta\lVert b \rVert\varepsilon^2$이다.

**(5).** $0 \le \eta \le 1$이고 $B(z, \rho_0)$ 밖에서 $\eta = 0$이므로 (3)에 의해 $\lVert Z_b \rVert^2 \le \pi\lVert b \rVert^2\varepsilon^4\ln\frac{\rho_0}{\varepsilon}$이고 $\rho_0 < R$이다. (4)에 $v = Z_b$를 넣자. 작은 원판 밖의 부등식의 (4)와 (1)에 의해
$$
\begin{aligned}
\Gamma_g(Z_b) &= \varepsilon\int_0^{2\pi} \langle b, y \rangle\cdot\varepsilon\langle b, y \rangle\,d\theta \\
&= \pi\lVert b \rVert^2\varepsilon^2
\end{aligned}
$$
이다. $k_b$가 $0$이 아닌 곳에서는 $|\eta K_b| \le \frac{2}{\rho_0}\lVert b \rVert\varepsilon^2$이고 그곳의 넓이는 $\pi\rho_0^2$ 이하이므로, 코시–슈바르츠 부등식에 의해
$$
\begin{aligned}
&|\langle Z_b, J_{\Omega_\varepsilon}k_b \rangle| \\
&\quad \le \frac{2}{\rho_0}\lVert b \rVert\varepsilon^2\cdot\sqrt{\pi}\,\rho_0\cdot C_\eta\lVert b \rVert\varepsilon^2 \\
&\quad = 2\sqrt{\pi}\,C_\eta\lVert b \rVert^2\varepsilon^4
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[기둥의 앞과 옆]
$z = 0$, $b = (1, 0)$이면
$$
w(x) = x_1\Bigl(1 + \frac{\varepsilon^2}{\lVert x \rVert^2}\Bigr)
$$
입니다. 흐름이 부딪히는 점 $(\varepsilon, 0)$과 $(-\varepsilon, 0)$에서는 $\operatorname{grad} w = (0, 0)$이고, 옆의 점 $(0, \varepsilon)$과 $(0, -\varepsilon)$에서는 $\operatorname{grad} w = (2, 0)$입니다. 기둥의 옆에서 흐름은 멀리서보다 두 배 빠릅니다. 이 $w$에 $\frac{1}{1 + \varepsilon^2}$을 곱한 것이 [[annulus-with-linear-data|일차함수를 경계값으로 준 구멍 난 원판]]에 나온 해입니다.
:::

:::counterexample[잘라 내지 않은 보정 함수]
$b \ne 0$이면 (3)의 첫 적분은 $\rho$가 커질 때 한없이 커집니다. 그래서 $K_b$는 원판 바깥 전체 $\{x : \lVert x - z \rVert > \varepsilon\}$에서 제곱적분가능하지 않습니다. 기울기의 제곱의 적분은 $\pi\lVert b \rVert^2\varepsilon^2$을 넘지 않습니다. 평면에서 보정 함수의 크기를 잴 때 로그가 나오는 것은 이 때문입니다.
:::

:::counterexample[로그 함수로 보정하기]
구멍 둘레에서 법선 도함수를 고치는 조화함수로 $\ln\lVert x - z \rVert$의 상수배를 쓸 수는 없을까요? 그 법선 도함수는 원 위에서 상수입니다. $b \ne 0$이면 $\langle b, y \rangle$는 상수가 아니므로 맞출 수 없습니다. 로그 함수가 필요한 것은 구멍 자리에 하중이 있어 원을 지나는 열의 합이 $0$이 아닐 때입니다.
:::

## 확인 질문

:::check[$b = 0$이면 $Z_b$는 무엇인가?]
$0$입니다. 그때 일차함수는 상수함수 $0$이고 이미 노이만 조건을 만족하므로 보정할 것이 없습니다.
:::

:::check[$\varepsilon$을 반으로 줄이면 고정된 점 $x$에서 $K_b(x)$는 몇 배가 되는가?]
$x$가 구멍 밖에 있으면 $K_b(x)$는 $\varepsilon^2$에 비례하므로 $\frac{1}{4}$배가 됩니다. 원 위에서의 가장 큰 값은 $\lVert b \rVert\varepsilon$이므로 $\frac{1}{2}$배가 됩니다.
:::
