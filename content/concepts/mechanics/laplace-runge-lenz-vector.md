---
title: 케플러 문제와 라플라스–룽게–렌츠 벡터
title_en: The Kepler Problem and the Laplace–Runge–Lenz Vector
aliases: [케플러 문제, 라플라스-룽게-렌츠 벡터, 룽게-렌츠 벡터, LRL 벡터, Kepler problem, Laplace–Runge–Lenz vector, Runge–Lenz vector]
kind: theorem
field: mechanics
msc: ["70F05", "70H33"]
level: undergrad
summary: 거리의 제곱에 반비례하는 힘으로 원점에 끌리는 질점의 운동을 케플러 문제라 한다. 이 운동에서는 에너지와 각운동량 말고도 라플라스–룽게–렌츠 벡터라는 벡터가 보존된다. 이 벡터는 각운동량에 수직이고, 그 길이는 에너지와 각운동량으로 정해진다.
requires: [newton-equation-of-motion, energy-conservation-in-a-potential, angular-momentum-of-a-system, two-body-reduction, central-force-motion, cross-product, rotation-about-an-axis, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.2절의 첫 문단 (p.47), 2.2.4 소절, 식 (2.41)–(2.44) (pp.54–55)"
    checked: original
    note: "출처는 환산질량과 운동량으로 벡터를 적고 도함수가 0 임을 계산한다. 이 항목의 벡터는 출처의 식에서 질량을 1 로 둔 것이다. (2)–(5)를 운동에 대한 식이 아니라 상태공간의 모든 점에서 성립하는 항등식으로 적는다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
상태공간과 운동방정식은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]], 중심력과 퍼텐셜은 [[central-force-motion|중심력의 운동]], 에너지는 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]], $\times$는 [[cross-product|외적]]의 것이다.

**케플러 문제.** $k$가 양수이고 $Q = \{a \in \mathbb{R}^3 : a \ne 0\}$이라 하자. 질량이 $1$인 질점 하나의 운동방정식
$$
y'' = -\frac{k}{\lVert y \rVert^3}\,y
$$
를 **케플러 문제**(Kepler problem)라 한다. 이것은 퍼텐셜이 $U(r) = -k/r$인 중심력이다. 상태공간의 점 $a \frown b$, 곧 $a \in Q$, $b \in \mathbb{R}^3$에 대하여
$$
\begin{aligned}
E(a, b) &= \tfrac{1}{2}\lVert b \rVert^2 - \frac{k}{\lVert a \rVert}, \\
\mathbf{L}(a, b) &= a \times b, \\
\mathbf{A}(a, b) &= b \times (a \times b) \\
&\qquad - \frac{k}{\lVert a \rVert}\,a
\end{aligned}
$$
라 하자. $E$는 에너지, $\mathbf{L}$은 [[angular-momentum-of-a-system|각운동량]]이고, $\mathbf{A}$를 **라플라스–룽게–렌츠 벡터**(Laplace–Runge–Lenz vector)라 한다. 해 $y$를 따라서는 $E$, $L$, $A$로 쓴다. 곧 $L = y \times y'$이고 $A = y' \times L - k\lVert y \rVert^{-1}y$이다.

다음이 성립한다. (2)–(5)에서 $a \in Q$, $b \in \mathbb{R}^3$이고 $E$, $\mathbf{L}$, $\mathbf{A}$는 $(a, b)$에서의 값이며 $\ell = \lVert \mathbf{L} \rVert$이다. $\ell = 0$이어도 된다.

1. (보존량) 케플러 문제의 해마다 $E$, $L$, $A$는 $t$에 무관하다.
2. (수직) $\langle \mathbf{A}, \mathbf{L} \rangle = 0$이다.
3. (길이)
   $$
   \lVert \mathbf{A} \rVert^2 = k^2 + 2E\ell^2
   $$
   이다.
4. (자리와의 내적)
   $$
   \langle \mathbf{A}, a \rangle = \ell^2 - k\lVert a \rVert
   $$
   이다.
5. (속도의 식)
   $$
   \ell^2b = \mathbf{L} \times \mathbf{A} + \frac{k}{\lVert a \rVert}\,\mathbf{L} \times a
   $$
   이다. 따라서 $\ell \ne 0$이면 속도 $b$는 $a$와 $\mathbf{L}$과 $\mathbf{A}$로 정해진다.
6. (각운동량이 $0$인 점) $\ell = 0$이면 $\mathbf{A} = -k\lVert a \rVert^{-1}a$이고 $\lVert \mathbf{A} \rVert = k$이다.
:::

:::english
Let $k > 0$ and $Q = \{a \in \mathbb{R}^3 : a \ne 0\}$. The equation of motion $y'' = -ky/\lVert y \rVert^3$ of a single point mass of mass $1$ is called the **Kepler problem**; it is the central force with potential $U(r) = -k/r$. For $a \in Q$, $b \in \mathbb{R}^3$ put $E(a, b) = \tfrac{1}{2}\lVert b \rVert^2 - k/\lVert a \rVert$ (energy), $\mathbf{L}(a, b) = a \times b$ (angular momentum) and $\mathbf{A}(a, b) = b \times (a \times b) - ka/\lVert a \rVert$, the **Laplace–Runge–Lenz vector**. Along a solution write $E$, $L$, $A$. The following hold; in (2)–(5) the quantities are taken at $(a, b)$ and $\ell = \lVert \mathbf{L} \rVert$, where $\ell = 0$ is allowed.

1. (Conserved quantities) Along each solution of the Kepler problem $E$, $L$ and $A$ are independent of $t$.
2. (Orthogonality) $\langle \mathbf{A}, \mathbf{L} \rangle = 0$.
3. (Length) $\lVert \mathbf{A} \rVert^2 = k^2 + 2E\ell^2$.
4. (Inner product with the position) $\langle \mathbf{A}, a \rangle = \ell^2 - k\lVert a \rVert$.
5. (Formula for the velocity) $\ell^2b = \mathbf{L} \times \mathbf{A} + \frac{k}{\lVert a \rVert}\mathbf{L} \times a$. Hence if $\ell \ne 0$, the velocity $b$ is determined by $a$, $\mathbf{L}$ and $\mathbf{A}$.
6. (Zero angular momentum) If $\ell = 0$, then $\mathbf{A} = -ka/\lVert a \rVert$ and $\lVert \mathbf{A} \rVert = k$.
:::

## 직관

중심력이면 어느 것이든 에너지와 각운동량이 보존됩니다. 거리의 제곱에 반비례하는 힘에는 보존되는 양이 더 있습니다. 까닭은 증명의 한 줄에서 보입니다. 속도와 각운동량의 외적 $y' \times L$을 미분하면 힘과 $L$의 외적이 나오고, 단위벡터 $y/\lVert y \rVert$를 미분해도 $L$과 $y$의 외적이 나옵니다. 힘의 크기가 정확히 거리의 제곱에 반비례할 때 둘은 상수배만 다릅니다.

$\mathbf{A}$가 무엇을 가리키는지는 (4)에서 읽을 수 있습니다. (4)를 $k$로 나누면
$$
\lVert a \rVert = \frac{\ell^2}{k} - \Bigl\langle \frac{1}{k}\mathbf{A}, a \Bigr\rangle
$$
입니다. $\ell \ne 0$이면 이것은 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 정의식입니다. 원점이 초점이고, $\mathbf{A}/k$가 이심률의 벡터입니다. 방정식을 적분하지 않고도 자취가 나온 셈입니다.

보존되는 실수를 세면 $E$ 하나, $L$의 성분 셋, $A$의 성분 셋으로 모두 일곱이지만, (2)와 (3)의 관계가 있으므로 서로 아무 관계 없이 고를 수 있는 것은 아닙니다. 상태공간의 점은 실수 여섯 개로 정해지고, 보존량은 자취를 정할 뿐 지금이 자취의 어디인지는 말하지 않습니다.

두 물체의 문제에서 나온 상대 운동의 방정식([[two-body-reduction|두 질점의 문제를 하나로 줄이기]]의 (5))은 $k$가 만유인력 상수에 두 질량의 합을 곱한 것인 케플러 문제입니다.

## 증명

:::idea
항등식 (2)–(5)는 외적의 성질만으로 나온다. (1)에서 $A$의 도함수는 두 항의 도함수의 합이고, 단위벡터의 도함수를 각운동량으로 적은 식을 쓰면 두 항이 지워진다.
:::

:::hint
$y' \times L$의 도함수는 $y'' \times L$이다. 여기에 방정식을 넣고, $y/\lVert y \rVert$의 도함수가 $\lVert y \rVert^{-3}L \times y$라는 것과 견주라.
:::

:::proof
"외적 (n)"은 [[cross-product|외적]]의 번호이다. $h(r) = -k/r^2$은 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)에 의해 연속미분가능하고 $U(r) = -k/r$의 도함수는 $k/r^2 = -h(r)$이다. 따라서 케플러 문제는 $U$를 퍼텐셜로 하는 중심력의 방정식이고, 중심력의 운동의 결과를 쓸 수 있다.

**(1)** $E$와 $L$은 중심력의 운동의 (1)과 (2)에 의해 상수이다. $L' = 0$이므로 외적 (7)의 (iii)에 의해
$$
\begin{aligned}
(y' \times L)' &= y'' \times L \\
&= -\frac{k}{\lVert y \rVert^3}\,y \times L \\
&= \frac{k}{\lVert y \rVert^3}\,L \times y
\end{aligned}
$$
이고, 중심력의 운동의 (2)에 의해 $k\lVert y \rVert^{-1}y$의 도함수도 $k\lVert y \rVert^{-3}L \times y$이다. 따라서 $A' = 0$이고, 성분마다 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 쓰면 $A$는 상수이다.

**(2)** 외적 (3)에 의해 $\langle b \times \mathbf{L}, \mathbf{L} \rangle = 0$이고 $\langle a, \mathbf{L} \rangle = \langle a, a \times b \rangle = 0$이다.

**(4)** 외적 (2)에 의해
$$
\begin{aligned}
\langle b \times \mathbf{L}, a \rangle &= \langle a \times b, \mathbf{L} \rangle \\
&= \ell^2
\end{aligned}
$$
이다. 여기에서 $k\lVert a \rVert^{-1}\langle a, a \rangle = k\lVert a \rVert$를 뺀다.

**(3)** $\langle b, \mathbf{L} \rangle = 0$이므로 외적 (4)에 의해 $\lVert b \times \mathbf{L} \rVert^2 = \lVert b \rVert^2\ell^2$이다. (4)의 증명의 식을 쓰면
$$
\begin{aligned}
\lVert \mathbf{A} \rVert^2 &= \lVert b \times \mathbf{L} \rVert^2 \\
&\quad - \frac{2k}{\lVert a \rVert}\langle b \times \mathbf{L}, a \rangle + k^2 \\
&= \lVert b \rVert^2\ell^2 - \frac{2k}{\lVert a \rVert}\ell^2 + k^2 \\
&= 2E\ell^2 + k^2
\end{aligned}
$$
이다.

**(5)** [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (i), (iii)에 의해 $\mathbf{L} \times (\mathbf{L} \times b) = \langle \mathbf{L}, b \rangle\mathbf{L} - \ell^2b = -\ell^2b$이다. 따라서
$$
\begin{aligned}
\mathbf{L} \times (b \times \mathbf{L}) &= -\mathbf{L} \times (\mathbf{L} \times b) \\
&= \ell^2b
\end{aligned}
$$
이고, $\mathbf{L} \times \mathbf{A} = \ell^2b - k\lVert a \rVert^{-1}\mathbf{L} \times a$이다.

**(6)** $\ell = 0$이면 $\mathbf{L} = 0$이므로 $b \times \mathbf{L} = 0$이다.
:::

## 예시와 반례

:::example[등속 원운동]
반지름이 $r_0$인 등속 원운동 $y$에서는 $y'$이 $y$에 수직이고 $\ell^2 = kr_0$이며 $\lVert y' \rVert^2 = k/r_0$입니다. $y' \times L$은 $y$와 같은 방향이고 길이가 $\sqrt{k/r_0}\sqrt{kr_0} = k$이므로 $A = 0$입니다. (3)으로도 확인할 수 있습니다. $E = \tfrac{1}{2}k/r_0 - k/r_0 = -\tfrac{1}{2}k/r_0$이므로 $k^2 + 2E\ell^2 = 0$입니다. 원에는 특별한 방향이 없으니 보존되는 벡터가 가리킬 곳도 없습니다.
:::

:::example[좌표로 적은 한 점]
$k = 1$, $a = e_1$, $b = \beta e_2$라 합시다. $\mathbf{L} = \beta e_3$이고 $b \times \mathbf{L} = \beta^2e_1$이므로 $\mathbf{A} = (\beta^2 - 1)e_1$입니다. $E = \tfrac{1}{2}\beta^2 - 1$이므로 (3)의 오른쪽은 $1 + (\beta^2 - 2)\beta^2 = (\beta^2 - 1)^2$으로 왼쪽과 같습니다. $\beta^2 = 1$이면 원운동이고, $\beta^2 = 2$이면 $\lVert \mathbf{A} \rVert = 1 = k$이고 $E = 0$입니다. $\beta = 0$이면 $\mathbf{A} = -e_1$입니다.
:::

:::counterexample[다른 중심력에서는 보존되지 않는다]
힘을 $y'' = -y$로 바꾸고 $k = 1$인 식 $A = y' \times L - \lVert y \rVert^{-1}y$를 그대로 써 봅시다. $0$에서 $y = e_1$, $y' = 2e_2$인 해는 $y(t) = (\cos t)e_1 + 2(\sin t)e_2$이고 $L = 2e_3$입니다. $t = 0$에서 $A = 4e_1 - e_1 = 3e_1$이고, $t = \pi/2$에서는 $y = 2e_2$, $y' = -e_1$이므로 $A = 2e_2 - e_2 = e_2$입니다. $A$가 변합니다.
:::

## 확인 질문

:::check[$E$와 $\ell$의 값은 아무렇게나 고를 수 있는가?]
아닙니다. (3)의 왼쪽이 $0$ 이상이므로 $0 \le k^2 + 2E\ell^2$이어야 합니다. $\ell \ne 0$이면 에너지는 $-k^2/(2\ell^2)$보다 작을 수 없습니다. $\ell = 0$이면 이 부등식은 $E$를 전혀 제한하지 않습니다.
:::

:::check[$\ell = 0$인 해에서 $A$가 보존된다는 것은 무엇을 말하는가?]
(6)에 의해 $A = -k\lVert y \rVert^{-1}y$이므로 $y$의 방향이 변하지 않는다는 말입니다. 질점은 한 반직선 위에 있습니다.
:::
