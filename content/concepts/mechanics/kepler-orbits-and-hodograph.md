---
title: 케플러 문제의 자취와 속도의 원
title_en: Trajectories of the Kepler Problem and the Hodograph
aliases: [케플러 제1법칙, 속도의 원, 호도그래프, Kepler's first law, hodograph]
kind: theorem
field: mechanics
msc: ["70F05"]
level: undergrad
summary: 각운동량이 0이 아닌 케플러 문제의 운동은 모든 시각에서 있고, 자취는 원점을 초점으로 하는 타원이나 포물선이나 쌍곡선의 한 가지 위에 있다. 어느 것인지는 에너지의 부호로 정해진다. 속도 벡터는 늘 한 원 위에 있다.
requires: [newton-equation-of-motion, central-force-motion, effective-potential, focal-conic, laplace-runge-lenz-vector, cross-product, heine-borel-in-rn, curves-and-mean-value-inequality, triangle-inequality-for-norm]
proof: full
sources:
  - ref: brauner-analytical-mechanics
    loc: "2.2절, 식 (2.19)–(2.22) (p.48), 긴반지름과 에너지의 식 (2.26) (p.50)과 (2.40) (p.54), 속도의 원은 문제 2.9 (p.56)와 그 풀이 (p.242)"
    checked: original
    note: "출처는 거리의 역수에 대한 미분방정식을 풀어 자취의 식을 얻고, 라플라스–룽게–렌츠 벡터로 같은 식을 다시 얻는다. 이 항목은 그 벡터로만 증명하고, 해의 정의역이 실수 전체라는 것과 같은 보존량을 가진 두 해가 시각을 옮긴 것이라는 것을 더해 증명한다. 출처의 문제 2.9 는 타원인 자취에 대한 것이고 이 항목의 (4)는 세 경우를 모두 다룬다."
  - ref: teschl-ode-dynamical-systems
    loc: "8.5절 The Kepler problem, 식 (8.94), (8.95) (p.248), 식 (8.96)과 연습문제 8.20 (p.249)"
    checked: original
    note: "출처는 에너지와 각운동량의 보존에서 거리를 각의 함수로 본 1계 방정식을 얻고, 거리의 역수를 새 변수로 삼아 푸는 것을 연습문제로 둔다. (8.96)의 이심률의 식은 (2)의 이심률의 식에 질량을 남겨 둔 것이다. 출처의 식은 분모가 1에서 코사인 항을 뺀 꼴이어서 각의 기준이 되는 방향이 이 항목의 A 와 반대이다."
  - ref: trench-differential-equations-bvp
    loc: "6.4절 Motion Under a Central Force, 식 (6.4.10), (6.4.11), book/chapters/06/6.4.tex:188–224; Exercise 6.4.2, 6.4.tex:279–292"
    checked: original
    note: "출처는 거리의 역수를 각의 함수로 본 2계 선형방정식을 풀어 자취를 얻는다. Exercise 6.4.2는 처음 상태로 이심률과 반통경과 각을 정하는 문제이고, 예시 '한 점에서 옆으로 던지기'는 처음 속도가 처음 자리에 수직인 경우를 라플라스–룽게–렌츠 벡터로 계산한다."
status: reviewed
review_note: "2026-12-30 자기 검토(경계값 대입, 인용 번호 대조, 수치 검산)와 지휘자의 확인을 거침"
updated: 2027-01-01
added: 2026-12-30
---

:::statement
$k$는 양수이다. 케플러 문제 $y'' = -k\lVert y \rVert^{-3}y$와 그 에너지 $E$, 각운동량 $L$, 라플라스–룽게–렌츠 벡터 $A$는 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]]의 것이고, 이차곡선 $\mathcal{C}(\mathbf{e}, p)$와 타원, 포물선, 쌍곡선의 한 가지, 이심률, 긴반지름은 [[focal-conic|초점과 이심률로 쓴 이차곡선]]의 것이다. 최대 해는 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 것이다.

$y : J \to \mathbb{R}^3$은 $L \ne 0$인 케플러 문제의 최대 해이고
$$
\begin{aligned}
\ell &= \lVert L \rVert, & p &= \frac{\ell^2}{k}, \\
\mathbf{e} &= \frac{1}{k}A, & \varepsilon &= \lVert \mathbf{e} \rVert
\end{aligned}
$$
라 하자. $\mathbf{e}$는 $L$에 수직이고, $\mathcal{C}(\mathbf{e}, p)$는 $L$에 수직인 평면에서 생각한 것이다. 다음이 성립한다.

1. (모든 시각에서 있다) $J = \mathbb{R}$이다.
2. (자취) 모든 실수 $t$에서 $y(t) \in \mathcal{C}(\mathbf{e}, p)$이다. 곧
   $$
   \lVert y(t) \rVert = p - \langle \mathbf{e}, y(t) \rangle
   $$
   이다. 이심률은
   $$
   \varepsilon^2 = 1 + \frac{2E\ell^2}{k^2}
   $$
   을 만족한다. 따라서 $E < 0$인 것은 정확히 $\varepsilon < 1$일 때, $E = 0$인 것은 정확히 $\varepsilon = 1$일 때, $0 < E$인 것은 정확히 $1 < \varepsilon$일 때이고, 이 순서로 $\mathcal{C}(\mathbf{e}, p)$는 타원, 포물선, 쌍곡선의 한 가지이다. 초점과 이심률로 쓴 이차곡선의 (2)와 (4)의 $a$는 $E < 0$이면 $-k/(2E)$, $0 < E$이면 $k/(2E)$이다.
3. (보존량과 한 자리가 운동을 정한다) $z : \mathbb{R} \to \mathbb{R}^3$도 케플러 문제의 최대 해이고 그 각운동량과 라플라스–룽게–렌츠 벡터가 $y$의 것과 같다고 하자. $y(t_1) = z(t_2)$인 실수 $t_1$, $t_2$가 있으면 모든 실수 $t$에서 $z(t) = y(t + t_1 - t_2)$이다.
4. (속도의 원) 모든 $t$에서 $y'(t)$는 $L$에 수직이고
   $$
   \Bigl\lVert y'(t) - \frac{1}{\ell^2}L \times A \Bigr\rVert = \frac{k}{\ell}
   $$
   이다. 곧 속도는 $L$에 수직인 평면에서 중심이 $\mathbf{q} = \ell^{-2}L \times A$이고 반지름이 $k/\ell$인 원 위에 있다. $\lVert \mathbf{q} \rVert = k\varepsilon/\ell$이므로 원점은 $E < 0$이면 이 원의 안에, $E = 0$이면 원 위에, $0 < E$이면 바깥에 있다. 이 원을 **속도의 원**이라 한다(영어 이름은 hodograph).
5. (가장 낮은 에너지) $-k^2/(2\ell^2) \le E$이고, 등호인 것은 정확히 $y$가 [[effective-potential|등속 원운동]]일 때이다. 이때 반지름은 $p$이다.
:::

:::english
Let $k > 0$ and let $y : J \to \mathbb{R}^3$ be a maximal solution of the Kepler problem $y'' = -ky/\lVert y \rVert^3$ with $L \ne 0$. Put $\ell = \lVert L \rVert$, $p = \ell^2/k$, $\mathbf{e} = A/k$ and $\varepsilon = \lVert \mathbf{e} \rVert$. Then $\mathbf{e}$ is orthogonal to $L$, and $\mathcal{C}(\mathbf{e}, p)$ is taken in the plane orthogonal to $L$. The following hold.

1. (Existence for all time) $J = \mathbb{R}$.
2. (The trajectory) $y(t) \in \mathcal{C}(\mathbf{e}, p)$, that is, $\lVert y(t) \rVert = p - \langle \mathbf{e}, y(t) \rangle$, for all $t$. The eccentricity satisfies $\varepsilon^2 = 1 + 2E\ell^2/k^2$. Hence $E < 0$, $E = 0$, $E > 0$ hold precisely when $\varepsilon < 1$, $\varepsilon = 1$, $\varepsilon > 1$, and $\mathcal{C}(\mathbf{e}, p)$ is respectively an ellipse, a parabola, a branch of a hyperbola. The number $a$ of the focal description is $-k/(2E)$ if $E < 0$ and $k/(2E)$ if $E > 0$.
3. (The conserved quantities and one position determine the motion) Let $z : \mathbb{R} \to \mathbb{R}^3$ be another maximal solution with the same angular momentum and the same Laplace–Runge–Lenz vector. If $y(t_1) = z(t_2)$ for some $t_1, t_2$, then $z(t) = y(t + t_1 - t_2)$ for all $t$.
4. (The circle of velocities) For all $t$ the velocity $y'(t)$ is orthogonal to $L$ and $\lVert y'(t) - \ell^{-2}L \times A \rVert = k/\ell$. So the velocity lies on the circle with center $\mathbf{q} = \ell^{-2}L \times A$ and radius $k/\ell$ in the plane orthogonal to $L$. Since $\lVert \mathbf{q} \rVert = k\varepsilon/\ell$, the origin lies inside, on, or outside this circle according as $E < 0$, $E = 0$, $E > 0$. This circle is called the **hodograph**.
5. (Lowest energy) $E \ge -k^2/(2\ell^2)$, with equality precisely when $y$ is uniform circular motion; its radius is then $p$.
:::

## 직관

자취가 이차곡선 위에 있다는 것은 라플라스–룽게–렌츠 벡터의 항등식 $\langle \mathbf{A}, a \rangle = \ell^2 - k\lVert a \rVert$를 $k$로 나눈 것일 뿐입니다. 이차곡선이 나온 까닭은 원점까지의 거리가 자리의 일차식이 된다는 데에 있습니다.

에너지의 부호가 모양을 정하는 것도 자연스럽습니다. 에너지가 음수이면 $k/\lVert y \rVert$가 $-E$ 이상이어야 하므로 질점은 멀리 갈 수 없습니다. 에너지가 $0$ 이상이면 멀리 가는 것을 막는 것이 없습니다.

(1)이 필요한 까닭은 케플러 문제의 방정식이 원점에서 정의되지 않기 때문입니다. 원점에 닿는 운동은 유한한 시각에 끝납니다. 각운동량이 $0$이 아니면 질점은 원점에서 $p/(1 + \varepsilon)$보다 가까이 갈 수 없어 그런 일이 없습니다.

속도의 원은 뜻밖의 사실입니다. 자취는 타원이나 쌍곡선처럼 여러 모양이지만, 속도 벡터의 시작점을 원점에 모으면 끝점은 언제나 원 위를 움직입니다. $\varepsilon$이 바꾸는 것은 원의 중심이 원점에서 얼마나 벗어나는지뿐입니다.

여기서는 자취가 곡선 위에 있다고만 했습니다. 곡선을 모두 지나는지는 시간에 따라 어떻게 움직이는지를 알아야 답할 수 있습니다.

:::figure{name="kepler-orbits-and-hodograph" alt="왼쪽은 원점을 초점으로 하는 타원 자취와 그 위의 질점, 질점에서 나가는 속도벡터이다. 오른쪽은 같은 속도벡터를 원점에서 시작하게 그린 것으로, 끝점이 중심 q인 원 위에 있고 원점은 그 원의 안에 있다."}
아래 예시처럼 $k = 1$이고 $e_1$에서 $\beta e_2$로 던진 운동입니다. 자리를 옮기면 왼쪽의 질점과 오른쪽 속도의 원 위의 끝점이 함께 움직입니다. $\beta^2$을 키우면 자취는 타원에서 포물선($\beta^2 = 2$)을 거쳐 쌍곡선의 한 가지로 바뀌지만, 속도의 끝점은 언제나 원 위에 있습니다. 바뀌는 것은 원의 크기와 중심 $\mathbf{q}$의 자리입니다.
:::

## 증명

:::idea
보존량의 항등식을 $k$나 $\ell^2$으로 나누면 (2)와 (4)이다. (1)은 원점까지의 거리의 아래 한계와 에너지로 속도의 한계를 얻어, 유한한 시각에 끝나지 않는다는 조건을 확인한다. (3)은 속도가 자리와 보존량으로 정해진다는 것과 해의 유일성이다.
:::

:::hint
(1)에서 $J$가 위로 유계라고 가정하면 속도가 유계이므로 자리도 유계이다. 자리는 원점에서도 떨어져 있으므로 $\mathbb{R}^3 - \{0\}$의 콤팩트 부분집합에 머문다.
:::

:::proof
"벡터 (n)"은 [[laplace-runge-lenz-vector|케플러 문제와 라플라스–룽게–렌츠 벡터]], "이차곡선 (n)"은 [[focal-conic|초점과 이심률로 쓴 이차곡선]], "뉴턴 (n)"은 [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 번호이다. 벡터 (1)에 의해 $E$, $L$, $A$는 상수이고, 벡터 (2)에 의해 $\mathbf{e}$는 $L$에 수직이다.

**(2)** 중심력의 운동([[central-force-motion|중심력의 운동]])의 (3)의 (i)에 의해 $y(t)$는 $L$에 수직인 평면에 있다. 벡터 (4)를 $k$로 나누면 $\langle \mathbf{e}, y \rangle = p - \lVert y \rVert$이므로 $t \in J$에서 $y(t) \in \mathcal{C}(\mathbf{e}, p)$이다. 벡터 (3)을 $k^2$으로 나누면 $\varepsilon^2$의 식이다. $0 < 2\ell^2/k^2$이므로 $\varepsilon^2 - 1$과 $E$의 부호가 같고, $0 \le \varepsilon$이므로 $\varepsilon - 1$의 부호와도 같다. $E < 0$이면
$$
\begin{aligned}
\frac{p}{1 - \varepsilon^2} &= \frac{\ell^2}{k}\cdot\frac{-k^2}{2E\ell^2} \\
&= -\frac{k}{2E}
\end{aligned}
$$
이고, $0 < E$이면 부호를 바꾸어 $p/(\varepsilon^2 - 1) = k/(2E)$이다.

**(1)** $\rho = p/(1 + \varepsilon)$으로 두면 이차곡선 (5)에 의해 모든 $t \in J$에서 $\rho \le \lVert y(t) \rVert$이다. 따라서
$$
\begin{aligned}
\lVert y'(t) \rVert^2 &= 2E + \frac{2k}{\lVert y(t) \rVert} \\
&\le 2E + \frac{2k}{\rho}
\end{aligned}
$$
이고, 오른쪽의 제곱근을 $R$라 하면 $\lVert y' \rVert \le R$이다. $J$가 위로 유계라 가정하고 $\beta = \sup J$, $t_1 \in J$라 하자. $t_1 \le t$인 $t \in J$에서 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (6)에 의해 $\lVert y(t) - y(t_1) \rVert \le R(\beta - t_1)$이므로, [[triangle-inequality-for-norm|노름의 삼각부등식]]에 의해 $y(t)$는
$$
\begin{aligned}
K_0 = \{&x \in \mathbb{R}^3 : \rho \le \lVert x \rVert, \\
&\lVert x \rVert \le \lVert y(t_1) \rVert \\
&\qquad + R(\beta - t_1)\}
\end{aligned}
$$
에 든다. $K_0$은 $\mathbb{R}^3$의 닫힌집합이고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, $0 \notin K_0$이다. 뉴턴 (4)의 (i)에 의해 $J$는 위로 유계가 아니므로 모순이다. 아래로 유계인 경우는 $\inf J$를 써서 같은 방법으로 하고, 뉴턴 (4)의 마지막 문장을 쓴다. 따라서 $J = \mathbb{R}$이다.

**(3)** 자리가 $y(t_1) = z(t_2)$로 같고 $L$과 $A$가 같으며 $\ell \ne 0$이므로 벡터 (5)에 의해 $y'(t_1) = z'(t_2)$이다. $t$에서의 값이 $y(t + t_1 - t_2)$인 곡선은 뉴턴 (2)에 의해 최대 해이고, $t_2$에서의 처음 상태가 $z$와 같다. 뉴턴 (2)의 유일성에 의해 둘은 같다.

**(4)** 중심력의 운동의 (3)의 (i)에 의해 $y'$은 $L$에 수직이다. 벡터 (5)를 $\ell^2$으로 나누면
$$
y' - \mathbf{q} = \frac{k}{\ell^2\lVert y \rVert}\,L \times y
$$
이다. $y$는 $L$에 수직이므로 [[cross-product|외적]]의 (4)에 의해 $\lVert L \times y \rVert = \ell\lVert y \rVert$이고, 오른쪽의 노름은 $k/\ell$이다. 외적의 (3)에 의해 $\mathbf{q}$는 $L$에 수직이고, $A$는 $L$에 수직이므로 $\lVert \mathbf{q} \rVert = \ell^{-2}\ell\lVert A \rVert = k\varepsilon/\ell$이다. 이것을 반지름 $k/\ell$과 견주면 (2)에 의해 마지막 문장이 나온다.

**(5)** $0 \le \varepsilon^2 = 1 + 2E\ell^2/k^2$에서 부등식이 나오고, 등호인 것은 정확히 $\varepsilon = 0$일 때이다. $\varepsilon = 0$이면 (2)에 의해 $\lVert y \rVert$는 값이 $p$인 상수함수이므로 유효 퍼텐셜과 원운동의 (3)의 (i)에 의해 $y$는 반지름이 $p$인 등속 원운동이다. 거꾸로 $y$가 반지름이 $r_0$인 등속 원운동이면 그 항목의 (3)의 (ii)에 의해 $\ell^2 = r_0^3 \cdot k/r_0^2 = kr_0$이고, (1)에 의해
$$
\begin{aligned}
E &= -\frac{k}{r_0} + \frac{\ell^2}{2r_0^2} \\
&= -\frac{k}{2r_0} = -\frac{k^2}{2\ell^2}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[한 점에서 옆으로 던지기]
$k = 1$이고 $0$에서 $y = e_1$, $y' = \beta e_2$($0 < \beta$)라 합시다. $\ell = \beta$, $p = \beta^2$, $\mathbf{e} = (\beta^2 - 1)e_1$, $E = \tfrac{1}{2}\beta^2 - 1$입니다.

- $\beta < 1$이면 이심률이 $1 - \beta^2$인 타원이고, 처음 자리는 원점에서 가장 먼 점입니다.
- $\beta = 1$이면 원운동입니다.
- $1 < \beta < \sqrt{2}$이면 이심률이 $\beta^2 - 1$인 타원이고, 처음 자리는 원점에 가장 가까운 점입니다.
- $\beta = \sqrt{2}$이면 $E = 0$이고 포물선입니다.
- $\sqrt{2} < \beta$이면 쌍곡선의 한 가지입니다.

같은 자리에서 같은 방향으로 던져도 빠르기에 따라 모든 경우가 나옵니다.
:::

:::example[속도의 원을 재기]
앞의 예에서 $L \times A = \beta(\beta^2 - 1)e_3 \times e_1 = \beta(\beta^2 - 1)e_2$이므로 속도의 원의 중심은 $\beta^{-1}(\beta^2 - 1)e_2$이고 반지름은 $\beta^{-1}$입니다. 처음 속도 $\beta e_2$는 중심에서 $\beta - \beta^{-1}(\beta^2 - 1) = \beta^{-1}$만큼 떨어져 있습니다. $\beta = \sqrt{2}$이면 중심까지의 거리와 반지름이 모두 $\tfrac{1}{\sqrt{2}}$이어서 원점이 원 위에 있습니다.
:::

:::counterexample[각운동량이 $0$이면 모든 시각에서 있지 않을 수 있다]
$r(t) = \bigl(\tfrac{9}{2}k\bigr)^{1/3}t^{2/3}$이라 하면 $t > 0$에서 $r'' = -k/r^2$입니다. 중심력의 운동의 (3)의 (ii)에 의해 단위벡터 $u$에 대하여 $r(t)u$는 $L = 0$인 케플러 문제의 해입니다. $t$가 $0$으로 갈 때 $r$가 $0$으로 가므로 이 해는 $0$까지 이어지지 않습니다. (1)에서 $L \ne 0$을 뺄 수 없습니다.
:::

## 확인 질문

:::check[같은 $L$과 같은 $E$를 가진 두 해의 자취는 같은 곡선 위에 있는가?]
그렇지 않을 수 있습니다. $L$과 $E$는 $\varepsilon$과 $p$, 곧 모양과 크기를 정하지만, $\mathbf{e}$의 방향은 정하지 않습니다. 원점 둘레로 평면 안에서 돌린 곡선이 모두 가능합니다. $\varepsilon = 0$이면 돌려도 같은 원입니다.
:::

:::check[$L \ne 0$인 운동은 멈추는 순간이 없다. $E < 0$일 때 이것을 속도의 원에서 어떻게 읽는가?]
원점이 원의 안쪽에 있으므로 원 위의 점인 속도는 $0$이 될 수 없습니다. 원점에서 원까지의 가장 짧은 거리가 $k(1 - \varepsilon)/\ell$이므로 빠르기는 늘 이 값 이상입니다. $E = 0$이면 원점은 원 위에 있지만, $\lVert y' \rVert^2 = 2k/\lVert y \rVert$이므로 속도는 역시 $0$이 되지 않습니다.
:::
