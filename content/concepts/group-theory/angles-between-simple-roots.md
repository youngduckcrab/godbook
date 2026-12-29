---
title: 두 단순근 사이의 각
title_en: Angles Between Simple Roots
aliases: [단순근의 각, 두 단순 반사의 곱의 위수, 평면의 반사와 회전, angle between simple roots, dihedral angle of two simple reflections]
kind: theorem
field: group-theory
msc: ["20F55", "51F15"]
level: undergrad
summary: "반사 근계의 서로 다른 두 단순근에서 두 반사의 곱의 위수를 m이라 하면, m은 2 이상이고 길이를 1로 고친 두 단순근의 내적은 정확히 −cos(π/m)이다. 곧 두 단순근의 각은 위수 하나로 정해지고 언제나 π−π/m이다."
requires: [reflection-root-system, finite-reflection-group, simple-system-of-a-reflection-root-system, root-system, inner-product-space, norm-in-inner-product-space, orthogonal-map, orthonormal-basis, orthogonal-complement, standard-inner-product, plane-isometries-in-matrix-form, finite-rotation-groups-of-the-plane, matrix-vector-product, matrix-product, order-of-an-element, inverse-cosine, cosine-and-sine, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates]
proof: full
sources:
  - ref: singla-finite-coxeter-groups
    loc: "1.3절, Theorem 1.19 (2)와 그 뒤의 문단 p.5; 1.4절, Theorem 1.21 뒤의 문장 p.6"
    checked: original
    note: "출처는 유한 반사군이 단순근의 반사들과 두 개씩의 곱의 위수에 관한 관계식으로 주어진다는 것을 증명 없이 적는다. 이 항목의 (2)는 그 위수가 단순근의 내적을 정한다는 것이고, 증명은 평면의 회전으로 직접 한다. 성분이 −cos(π/m)인 행렬이 단순근에 관한 내적의 행렬이라는 것은 Theorem 1.21 뒤에 적혀 있고, (2)의 식이 이것이다. 예시 '좌표를 뒤섞는 군'의 단순근은 p.5 의 대칭군의 예와 같다."
  - ref: armstrong-noncrossing-partitions-coxeter
    loc: "2.1절, p.14–15; 2.2절, Figure 2.2 p.17"
    checked: original
    note: "출처는 위수 m 이 두 거울 사이의 각을 정하고 그 각이 π/m 이라고 적는다. 예시 '정오각형의 거울'은 Figure 2.2 의 단순계와 같은 m = 5 의 경우이다."
  - ref: geck-malle-reflection-groups
    loc: "2.11. Root systems, p.16"
    checked: original
    note: "두 단순근의 반사의 곱이 각 2π/m 의 회전이고, 내적의 제곱을 두 노름의 제곱으로 나눈 값이 cos²(π/m)이라고 증명 없이 적는다. (2)는 부호까지 정한 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 계산과 출처 위치를 다시 확인하고 빠진 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$E$는 유한차원 실내적공간, $\Phi$는 $E$ 안의 [[reflection-root-system|반사 근계]]이고 $\Delta$는 그 [[simple-system-of-a-reflection-root-system|단순계]]이다. $\hat{x}$는 반사 근계, $s_\alpha$는 [[root-system|근계]], $W(\Phi)$는 [[finite-reflection-group|유한 반사군]], 위수는 [[order-of-an-element|원소의 위수]]의 것이다. $\operatorname{Rt}(\theta)$와 $\operatorname{Rf}(\varphi)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 회전행렬과 반사행렬이다.

**평면의 단위벡터.** 실수 $\omega$에 대하여 $u(\omega) = (\cos\omega, \sin\omega) \in \mathbb{R}^2$로 쓴다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]을 준다.

다음이 성립한다. $\omega$, $\psi$는 실수이다.

1. (평면의 반사) $\mathbb{R}^2$의 모든 단위벡터는 $u(\omega)$ 꼴이다. 모든 $x \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   &s_{u(\psi)}(x) = \operatorname{Rf}(2\psi + \pi)\,x, \\
   &s_{u(\psi)}(s_{u(\omega)}(x)) \\
   &\quad = \operatorname{Rt}(2(\psi - \omega))\,x
   \end{aligned}
   $$
   이다. 또 $s_{u(\psi)}(u(\omega)) = u(2\psi - \omega + \pi)$이고 $\operatorname{Rt}(\psi)u(\omega) = u(\omega + \psi)$이다.
2. (단순근의 각) $\alpha, \beta \in \Delta$이고 $\alpha \ne \beta$라 하자. $s_\alpha s_\beta \in W(\Phi)$의 위수 $m$은 $2$ 이상이고
   $$
   \langle \hat{\alpha}, \hat{\beta} \rangle = -\cos(\pi/m)
   $$
   이다. $m = 2$인 것은 정확히 $\alpha \perp \beta$일 때이다.
3. (작은 위수의 값) (2)에서 $m = 2, 3, 4, 6$이면 $\langle \hat{\alpha}, \hat{\beta} \rangle$는 차례로 $0$, $-\tfrac{1}{2}$, $-\tfrac{\sqrt{2}}{2}$, $-\tfrac{\sqrt{3}}{2}$이다.
4. (각을 재는 평면) (2)에서 $D = \operatorname{span}\{\alpha, \beta\}$라 하면, $T(u(0)) = \hat{\alpha}$이고 $T(u(\pi - \pi/m)) = \hat{\beta}$이며 상이 $D$인 직교사상 $T : \mathbb{R}^2 \to E$가 있다.
:::

:::english
Let $\Delta$ be a simple system of a reflection root system $\Phi$ in $E$, and write $u(\omega) = (\cos\omega,\sin\omega)$.

1. Every unit vector of $\mathbb{R}^2$ is some $u(\omega)$. As maps of $\mathbb{R}^2$, $s_{u(\psi)}$ is given by $\operatorname{Rf}(2\psi+\pi)$ and $s_{u(\psi)}\circ s_{u(\omega)}$ by the rotation $\operatorname{Rt}(2(\psi-\omega))$. Moreover $s_{u(\psi)}(u(\omega)) = u(2\psi-\omega+\pi)$ and $\operatorname{Rt}(\psi)u(\omega)=u(\omega+\psi)$.
2. Let $\alpha\neq\beta$ in $\Delta$ and let $m$ be the order of $s_\alpha s_\beta$. Then $m\ge2$ and $\langle\hat\alpha,\hat\beta\rangle = -\cos(\pi/m)$. We have $m=2$ iff $\alpha\perp\beta$.
3. For $m=2,3,4,6$ the inner product is $0,-\frac12,-\frac{\sqrt2}2,-\frac{\sqrt3}2$.
4. With $D=\operatorname{span}\{\alpha,\beta\}$ there is a linear orthogonal map $T:\mathbb{R}^2\to E$ with image $D$, $T(u(0))=\hat\alpha$ and $T(u(\pi-\pi/m))=\hat\beta$.
:::

## 직관

거울 두 장에 잇달아 비추면 회전이 되고, 회전각은 두 거울이 이루는 각의 두 배입니다. 군이 유한하면 이 회전을 $m$번 해서 제자리로 돌아오므로 회전각은 $2\pi/m$의 정수배입니다. 그런데 정수배라고만 하면 한 배인지 두 배인지 알 수 없습니다. 정오각형의 거울 두 장은 $\pi/5$로도 $2\pi/5$로도 만날 수 있습니다.

단순근이라는 조건이 이것을 한 배로 못박습니다. 두 단순근의 거울이 이루는 각이 $\pi/m$보다 크면, 그 사이에 군이 만든 다른 거울이 끼어 있습니다. 그 거울의 근은 두 단순근으로 쓸 때 계수의 부호가 섞이게 되는데, 단순계에서는 그런 근이 없습니다. 단순근의 두 거울은 곁에 붙어 있는 두 거울입니다.

각으로 말하면 두 단순근은 언제나 $\pi - \pi/m$를 이룹니다. $m = 2$이면 직각이고, $m$이 커지면 거의 반대 방향을 봅니다.

## 증명

:::idea
두 단순근이 생성하는 평면으로 옮겨 $\hat{\alpha}$를 각 $0$, $\hat{\beta}$를 각 $\theta$에 둡니다. 각이 $\theta$와 $\pi$ 사이인 방향에는 근이 없습니다. 한편 군에는 각이 $2\pi/m$인 회전이 들어 있어서, $\beta$나 $-\beta$를 돌리면 각이 $\pi - \pi/m$인 근이 생깁니다. 두 사실이 함께 $\theta = \pi - \pi/m$을 줍니다.
:::

:::hint
$\theta = \pi - k\pi/m$으로 쓰세요. $k$가 홀수이면 $\hat{\beta}$를 몇 칸 돌려야 각 $\pi - \pi/m$에 닿을까요? $k$가 짝수이면 $m$이 홀수라는 것을 먼저 보이고 $-\hat{\beta}$를 돌려 보세요.
:::

:::proof
**(1)** 단위벡터 $(a, b)$는 $a^2 + b^2 = 1$이므로 [[inverse-cosine|아크코사인]]의 (4)의 (ii)에 의해 $\cos\omega = a$, $\sin\omega = b$인 $\omega$가 있다. 행렬로 적은 평면의 강체 운동의 (3)에서 $\varphi = 2\psi + \pi$로 두면, $\varphi/2 = \psi + \pi/2$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 그 항목의 두 벡터는
$$
\begin{aligned}
&(\cos(\psi + \tfrac{\pi}{2}), \sin(\psi + \tfrac{\pi}{2})) \\
&\quad = (-\sin\psi, \cos\psi), \\
&(-\sin(\psi + \tfrac{\pi}{2}), \cos(\psi + \tfrac{\pi}{2})) \\
&\quad = -u(\psi)
\end{aligned}
$$
이고, $\operatorname{Rf}(2\psi + \pi)$는 앞의 것을 고정하고 뒤의 것의 부호를 바꾼다. $s_{u(\psi)}$도 $u(\psi)$와 직교하는 앞의 벡터를 고정하고 $-u(\psi)$의 부호를 바꾼다. 두 벡터는 $\mathbb{R}^2$의 기저이고 두 사상은 선형이므로 같다. 둘째 식은 같은 항목의 (2)의 곱셈표 $\operatorname{Rf}(\varphi)\operatorname{Rf}(\varphi') = \operatorname{Rt}(\varphi - \varphi')$과 [[matrix-product|행렬의 곱]]의 (1)에서 나온다. $\operatorname{Rt}(\psi)u(\omega) = u(\omega + \psi)$는 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)이다. 끝으로 덧셈정리의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Rf}(\varphi)u(\omega) \\
&\quad = (\cos\varphi\cos\omega + \sin\varphi\sin\omega, \\
&\qquad\ \sin\varphi\cos\omega - \cos\varphi\sin\omega) \\
&\quad = u(\varphi - \omega)
\end{aligned}
$$
이므로 $\varphi = 2\psi + \pi$를 넣으면 셋째 식을 얻는다.

**(2)와 (4)** *평면으로 옮기기.* $c = \langle \hat{\alpha}, \hat{\beta} \rangle$라 하자. 단순계와 양근의 (1)의 (iii)에 의해 $c \le 0$이다. $\alpha$, $\beta$가 일차독립이므로 $\hat{\beta} - c\hat{\alpha} \ne 0_E$이다. $d = \lVert \hat{\beta} - c\hat{\alpha} \rVert > 0$, $b = d^{-1}(\hat{\beta} - c\hat{\alpha})$로 두면 $\langle \hat{\alpha}, b \rangle = d^{-1}(c - c) = 0$이므로 $\hat{\alpha}, b$는 평면 $D$의 [[orthonormal-basis|정규직교 기저]]이고, $\hat{\beta} = c\hat{\alpha} + db$이며 $c^2 + d^2 = 1$이다. 표준기저의 $e_1$, $e_2$를 $\hat{\alpha}$, $b$로 보내는 직교사상 $T : \mathbb{R}^2 \to D$가 있고 동형사상이다([[orthogonal-map|직교사상]]의 (7)). 공역을 $E$로 보아도 직교사상이다. $\theta = \arccos c$로 두면 아크코사인의 (4)의 (ii)에 의해 $\cos\theta = c$, $\sin\theta = d$이다. $c \le 0$이므로 $\pi/2 \le \theta$이고(아크코사인의 (5)), $\sin\theta > 0$이므로 $\theta < \pi$이다. 정리하면
$$
\begin{gathered}
T(u(0)) = \hat{\alpha}, \qquad T(u(\theta)) = \hat{\beta}, \\
\pi/2 \le \theta < \pi
\end{gathered}
$$
이다.

*위수와 각.* $g = s_\alpha s_\beta$라 하자. 근계의 (1)의 (iii), (iv)와 이 항목의 (1)에 의해, 모든 $x \in \mathbb{R}^2$에서
$$
g(T(x)) = T(\operatorname{Rt}(-2\theta)x)
$$
이다. $D$와 직교하는 벡터는 $g$가 고정하고, $E$의 모든 벡터는 $D$의 원소와 $D$의 직교 여공간의 원소의 합이다([[orthogonal-complement|직교 여공간]]의 (3)). 따라서 정수 $k$에 대하여 $g^k = i_E$인 것은 정확히 $\operatorname{Rt}(-2k\theta) = I$, 곧 $k\theta \in \pi\mathbb{Z}$일 때이다(행렬로 적은 평면의 강체 운동의 (1), (2)). $W(\Phi)$가 유한군이므로 $g$의 위수 $m$은 유한하고, $m$은 $m\theta \in \pi\mathbb{Z}$인 가장 작은 자연수이다. $m\theta = m\pi - k\pi$인 정수 $k$를 잡으면
$$
\theta = \pi - \frac{k\pi}{m}, \qquad 0 < k \le \frac{m}{2}
$$
이다. $k \ge 1$이므로 $m \ge 2$이다. $k$와 $m$이 둘 다 짝수라면 $(m/2)\theta = (m/2)\pi - (k/2)\pi \in \pi\mathbb{Z}$가 되어 $m$이 가장 작다는 데 어긋난다. 따라서 $k$와 $m$ 가운데 적어도 하나는 홀수이다.

*근이 없는 방향.* $\theta < \omega < \pi$이면 $T(u(\omega))$의 양수배인 근이 없다는 것을 보이자. 덧셈정리로 셈하면
$$
\begin{aligned}
u(\omega) &= \frac{\sin(\theta - \omega)}{\sin\theta}\,u(0) \\
&\quad + \frac{\sin\omega}{\sin\theta}\,u(\theta)
\end{aligned}
$$
이다. 둘째 좌표는 $\sin 0 = 0$이므로 맞고, 첫째 좌표는 $\sin(\theta - \omega) + \sin\omega\cos\theta = \sin\theta\cos\omega$에서 나온다. $0 < \omega - \theta < \pi$이고 $0 < \omega < \pi$이므로 첫 계수는 음수이고 둘째 계수는 양수이다. $T(u(\omega))$의 양수배인 근이 있으면 그 $\alpha$의 계수는 음수이고 $\beta$의 계수는 양수가 되어 단순계의 조건에 어긋난다.

*회전으로 근을 옮기기.* $\operatorname{Rt}(-2\theta)$는 위수가 $m$이므로 그 거듭제곱 전체는 원소가 $m$개인 $\operatorname{SO}(2)$의 부분군이다. [[finite-rotation-groups-of-the-plane|평면의 유한 회전군]]의 (2)에 의해 이것은 $\{\operatorname{Rt}(2\pi j/m) : j \in \mathbb{Z}\}$이다. $g$의 거듭제곱은 $\Phi$를 $\Phi$로 옮기고 노름을 지키므로, $\gamma \in \Phi$이고 $\hat{\gamma} = T(u(\omega))$이면 모든 정수 $j$에서 $T(u(\omega + 2\pi j/m))$의 양수배인 근이 있다.

- $k$가 홀수이면, $\hat{\beta} = T(u(\theta))$인 $\beta$에 $j = (k-1)/2$를 쓴다. 각은
  $$
  \pi - \frac{k\pi}{m} + \frac{(k-1)\pi}{m} = \pi - \frac{\pi}{m}
  $$
  이다.
- $k$가 짝수이면 $m$은 홀수이다. $-\hat{\beta} = T(u(\theta + \pi))$인 근 $-\beta$에 $j = (k - 1 - m)/2$를 쓴다. $k - 1 - m$은 짝수이므로 $j$는 정수이고, 각은
  $$
  \begin{aligned}
  &2\pi - \frac{k\pi}{m} + \frac{(k - 1 - m)\pi}{m} \\
  &\quad = \pi - \frac{\pi}{m}
  \end{aligned}
  $$
  이다.

어느 경우에나 $T(u(\pi - \pi/m))$의 양수배인 근이 있다. $k \ge 2$이면 $\theta < \pi - \pi/m < \pi$이므로 앞의 결과에 어긋난다. 따라서 $k = 1$이고 $\theta = \pi - \pi/m$이다. 이것이 (4)이고, 아크코사인의 (1)의 (iii)에 의해 $c = \cos(\pi - \pi/m) = -\cos(\pi/m)$이다. $\cos$는 $[0, \pi]$에서 순감소이고 $\cos(\pi/2) = 0$이므로, $0 < \pi/m \le \pi/2$에서 $\cos(\pi/m) = 0$인 것은 정확히 $m = 2$일 때이다.

**(3)** $\cos(\pi/2) = 0$이고, $\cos(\pi/3)$, $\cos(\pi/4)$, $\cos(\pi/6)$의 값은 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)과 (2)이다.
:::

## 예시와 반례

:::example[좌표를 뒤섞는 군]
$\mathbb{R}^4$에서 $\{e_i - e_j : i \ne j\}$의 단순계 $e_1 - e_2$, $e_2 - e_3$, $e_3 - e_4$를 봅시다. 길이를 $1$로 고친 뒤 내적하면 이웃한 둘은 $-\tfrac{1}{2}$, 떨어진 둘은 $0$입니다. 그래서 $m$은 차례로 $3$과 $2$입니다. 실제로 이웃한 두 자리바꿈의 곱은 세 좌표를 돌리는 것이어서 세 번 하면 제자리이고, 떨어진 두 자리바꿈은 순서를 바꾸어도 같습니다.
:::

:::example[정오각형의 거울]
$\Phi = \{u(k\pi/5) : 0 \le k \le 9\}$의 단순근 $u(0)$과 $u(4\pi/5)$에서 두 반사의 곱은 (1)에 의해 각이 $-8\pi/5$인 회전입니다. 이것은 각이 $2\pi/5$인 회전과 같고 위수는 $5$입니다. 두 단순근의 각은 $4\pi/5 = \pi - \pi/5$이므로 (2)와 맞습니다.
:::

:::counterexample[단순근이 아닌 두 근]
같은 $\Phi$에서 $u(0)$과 $u(3\pi/5)$를 봅시다. 두 반사의 곱은 각이 $-6\pi/5$인 회전이고 위수는 역시 $5$입니다. 그러나 내적은 $\cos(3\pi/5) = -\cos(2\pi/5)$이고 $-\cos(\pi/5)$가 아닙니다. 각 $4\pi/5$인 방향에 다른 근이 있어서 이 둘은 단순계가 아닙니다. 두 근이 한 단순계에 함께 들 때에만 위수로 각을 읽을 수 있습니다.
:::

## 확인 질문

:::check[두 단순근의 각이 5π/7 인 반사 근계가 있을까요?]
없습니다. 각은 $\pi - \pi/m$ 꼴이어야 하는데 $\pi - 5\pi/7 = 2\pi/7$이고, $2/7 = 1/m$인 자연수 $m$은 없습니다. 각이 $5\pi/7$인 두 근에서도 두 반사의 곱의 위수는 $7$입니다. 하지만 그러면 군이 각 $6\pi/7$인 방향에도 근을 만들어 두 근은 단순계가 되지 못합니다.
:::

:::check[두 단순근의 길이가 다르면 (2)의 식은 어떻게 될까요?]
$\langle \alpha, \beta \rangle = -\lVert \alpha \rVert \lVert \beta \rVert \cos(\pi/m)$입니다. 근의 길이를 $1$로 고쳐도 반사는 그대로이므로 $m$도 각도 그대로입니다.
:::
