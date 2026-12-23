---
title: 복소 스펙트럼은 공집합이 아니다
title_en: Nonemptiness of the Spectrum over the Complex Numbers
aliases: [스펙트럼의 존재, 분해 등식, resolvent identity, nonemptiness of the spectrum]
kind: theorem
field: functional-analysis
msc: ["47A10", "30D20"]
level: undergrad
summary: 영공간이 아닌 복소 힐베르트 공간 위의 모든 유계 작용소는 스펙트럼이 공집합이 아님을 증명한다. 역작용소를 스칼라의 함수로 보고 내적을 취하면 정칙함수가 되고, 스펙트럼이 비어 있으면 리우빌 정리와 어긋난다. 실수 스칼라에서는 스펙트럼이 비는 예가 있다.
requires: [normed-space, hilbert-space, bounded-linear-operator, space-of-bounded-operators, invertible-operators-and-neumann-series, spectrum-of-an-operator, matrices-and-linear-maps-over-a-field, complex-derivative, liouville-theorem, compact-subsets-of-complex-plane, open-set-in-metric-space, operators-on-sequence-spaces]
proof: full
sources:
  - ref: arcozzi-functional-analysis
    loc: "6.1.2 Invertibility, resolvent, and spectrum, 식 (6.1.4)와 Theorem 6.3, Corollary 6.1 (p.138), Theorem 6.4 의 증명 (pp.138–139); 6.2 절의 Lemma 6.2 (p.147)"
    checked: original
    note: "출처는 바나흐 대수의 원소에 대하여 말한다. Theorem 6.4 의 증명은 역을 값으로 갖는 함수 자체가 평면 전체에서 정칙이고 유계이면 상수라고 하고, 그 값이 0 이 되어 적분 (6.1.7)과 어긋난다고 맺는다. 이 항목은 힐베르트 공간의 작용소만 다루고, 벡터 x, y 를 정해 내적을 취한 복소수값 함수에 리우빌 정리를 쓴다. (1)이 Lemma 6.2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{K}$는 [[normed-space|노름공간]]의 것이다. $\mathscr{L}(X)$는 [[space-of-bounded-operators|유계 작용소의 공간]], $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]], 가역은 [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]], 스펙트럼 $\operatorname{Sp}(T)$는 [[spectrum-of-an-operator|작용소의 스펙트럼]], 항등함수 $i_X$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. 정칙함수와 복소 미분계수는 [[complex-derivative|복소 미분]]의 것이다.

1. (**분해 등식**, resolvent identity) $X$가 $\mathbb{K}$ 위의 노름공간이고 $T \in \mathscr{L}(X)$이며 $\lambda, \mu \in \mathbb{K}$가 $\operatorname{Sp}(T)$에 들지 않으면
   $$
   \begin{aligned}
   &(\lambda i_X - T)^{-1} - (\mu i_X - T)^{-1} \\
   &\quad = (\mu - \lambda)\,(\lambda i_X - T)^{-1} \\
   &\qquad\quad (\mu i_X - T)^{-1}
   \end{aligned}
   $$
   이고 두 역은 서로 교환한다.
2. (역이 주는 정칙함수) $H$가 $\mathbb{C}$ 위의 [[hilbert-space|힐베르트 공간]]이고 $T \in \mathscr{L}(H)$이며 $x, y \in H$라 하자. $\mathbb{C} - \operatorname{Sp}(T)$는 $\mathbb{C}$의 열린집합이고, $z$에서의 값이
   $$
   f_{x,y}(z) = \langle (z i_H - T)^{-1}x,\ y \rangle
   $$
   인 함수 $f_{x,y} : \mathbb{C} - \operatorname{Sp}(T) \to \mathbb{C}$는 정칙함수이며 $f_{x,y}'(z) = -\langle ((z i_H - T)^{-1})^2 x, y \rangle$이다. $|z| > \lVert T \rVert_{\mathrm{op}}$이면
   $$
   |f_{x,y}(z)| \le \frac{\lVert x \rVert\, \lVert y \rVert}{|z| - \lVert T \rVert_{\mathrm{op}}}
   $$
   이다.
3. (공집합이 아니다) $H$가 $\mathbb{C}$ 위의 힐베르트 공간이고 $H \ne \{0_H\}$이면 모든 $T \in \mathscr{L}(H)$에서 $\operatorname{Sp}(T) \ne \emptyset$이다.
4. (가정이 필요하다) $H = \{0_H\}$이면 $\operatorname{Sp}(o) = \emptyset$이다. $\mathbb{K} = \mathbb{R}$이고 표준내적을 준 $\mathbb{R}^2$에서 $R(x_1, x_2) = (-x_2, x_1)$이면 $\operatorname{Sp}(R) = \emptyset$이다. $\mathbb{K} = \mathbb{C}$이고 표준내적을 준 $\mathbb{C}^2$에서 같은 식으로 정한 $R$의 스펙트럼은 $\{i, -i\}$이다.
:::

:::english
$\mathbb{K}$ is as in the entry on normed spaces. $\mathscr{L}(X)$ is as in the entry on the space of bounded operators, $\lVert \cdot \rVert_{\mathrm{op}}$ is as in the entry on bounded operators and the operator norm, invertibility is as in the entry on invertible operators and the Neumann series, the spectrum $\operatorname{Sp}(T)$ is as in the entry on the spectrum of an operator, and the identity function $i_X$ is as in the entry on matrices and linear maps over a field. Holomorphic functions and complex derivatives are as in the entry on the complex derivative.

1. (**Resolvent identity**) If $X$ is a normed space over $\mathbb{K}$, $T \in \mathscr{L}(X)$, and $\lambda, \mu \in \mathbb{K}$ do not belong to $\operatorname{Sp}(T)$, then
   $$
   \begin{aligned}
   &(\lambda i_X - T)^{-1} - (\mu i_X - T)^{-1} \\
   &\quad = (\mu - \lambda)\,(\lambda i_X - T)^{-1} \\
   &\qquad\quad (\mu i_X - T)^{-1}
   \end{aligned}
   $$
   and the two inverses commute.
2. (Holomorphic functions given by the inverse) Let $H$ be a Hilbert space over $\mathbb{C}$, $T \in \mathscr{L}(H)$ and $x, y \in H$. Then $\mathbb{C} - \operatorname{Sp}(T)$ is an open set of $\mathbb{C}$, and the function $f_{x,y} : \mathbb{C} - \operatorname{Sp}(T) \to \mathbb{C}$ whose value at $z$ is
   $$
   f_{x,y}(z) = \langle (z i_H - T)^{-1}x,\ y \rangle
   $$
   is holomorphic with $f_{x,y}'(z) = -\langle ((z i_H - T)^{-1})^2 x, y \rangle$. If $|z| > \lVert T \rVert_{\mathrm{op}}$, then
   $$
   |f_{x,y}(z)| \le \frac{\lVert x \rVert\, \lVert y \rVert}{|z| - \lVert T \rVert_{\mathrm{op}}}.
   $$
3. (Not empty) If $H$ is a Hilbert space over $\mathbb{C}$ and $H \ne \{0_H\}$, then $\operatorname{Sp}(T) \ne \emptyset$ for every $T \in \mathscr{L}(H)$.
4. (The assumptions are needed) If $H = \{0_H\}$, then $\operatorname{Sp}(o) = \emptyset$. If $\mathbb{K} = \mathbb{R}$ and $R(x_1, x_2) = (-x_2, x_1)$ on $\mathbb{R}^2$ with its standard inner product, then $\operatorname{Sp}(R) = \emptyset$. If $\mathbb{K} = \mathbb{C}$, the spectrum of the $R$ given by the same formula on $\mathbb{C}^2$ with its standard inner product is $\{i, -i\}$.
:::

## 직관

복소 행렬에 고윳값이 있는 것은 특성다항식에 복소수 근이 있기 때문입니다. 무한차원에는 특성다항식이 없습니다. 대신 역 $(z i_H - T)^{-1}$을 $z$의 함수로 봅니다. $z$가 커지면 이 역은 $\frac{1}{z}$만큼 작아집니다. 만약 스펙트럼이 비어 있다면 이 함수는 복소평면 어디에서나 매끄럽게 정의되면서 멀리서 $0$으로 갑니다. 리우빌 정리는 그런 함수가 $0$뿐이라고 말합니다. 그런데 역은 $0$일 수 없습니다.

이 논법은 대수학의 기본정리를 리우빌 정리로 보이는 논법과 같은 모양입니다. 거기서는 $\frac{1}{p(z)}$가 하던 일을 여기서는 역작용소가 합니다. 작용소값 함수의 정칙을 따로 정의하지 않으려고, 두 벡터 $x$, $y$를 끼워 복소수값 함수로 바꿉니다.

## 증명

:::idea
분해 등식에서 $f_{x,y}$의 차분몫이 바로 계산된다. 역이 연속으로 변하므로 차분몫의 극한이 있다. 스펙트럼이 비어 있으면 $f_{x,y}$는 유계인 정함수이고 리우빌 정리에 의해 상수이며, 멀리서의 어림에 의해 그 상수는 $0$이다.
:::

:::hint
(1)에서는 $\lambda i_X - T$와 $\mu i_X - T$의 차가 $(\lambda - \mu)i_X$라는 것을 두 역 사이에 끼워 넣으라.
:::

:::hint
(3)에서 모든 $y$에 대하여 $\langle (z i_H - T)^{-1}x, y \rangle = 0$이면 $(z i_H - T)^{-1}x$는 무엇인가?
:::

:::proof
**(1).** $A = \lambda i_X - T$, $B = \mu i_X - T$라 하자. $B - A = (\mu - \lambda)i_X$이므로
$$
\begin{aligned}
A^{-1} - B^{-1} &= A^{-1}(B - A)B^{-1} \\
&= (\mu - \lambda)A^{-1}B^{-1}
\end{aligned}
$$
이다. $AB = BA$이므로 양변의 역을 취하면 $B^{-1}A^{-1} = A^{-1}B^{-1}$이다.

**(2).** 작용소의 스펙트럼의 (3)에 의해 $G = \mathbb{C} - \operatorname{Sp}(T)$는 열린집합이다. $z_0, z \in G$이고 $z \ne z_0$이라 하자. (1)에 의해
$$
\begin{aligned}
&\frac{f_{x,y}(z) - f_{x,y}(z_0)}{z - z_0} \\
&\quad = -\langle (z i_H - T)^{-1} \\
&\qquad\quad (z_0 i_H - T)^{-1}x,\ y \rangle
\end{aligned}
$$
이다. $z$가 $z_0$에 가까워지면 $z i_H - T$는 $z_0 i_H - T$로 가고, [[invertible-operators-and-neumann-series|가역인 작용소와 노이만 급수]]의 (5)에 의해 그 역도 $\mathscr{L}(H)$에서 $(z_0 i_H - T)^{-1}$로 간다. $S \in \mathscr{L}(H)$와 $u = (z_0 i_H - T)^{-1}x$에 대하여 $|\langle Su, y \rangle| \le \lVert S \rVert_{\mathrm{op}}\, \lVert u \rVert\, \lVert y \rVert$이므로 차분몫은 $-\langle ((z_0 i_H - T)^{-1})^2 x, y \rangle$로 수렴한다. 어림은 가역인 작용소와 노이만 급수의 (4)의 (ii)와 코시–슈바르츠 부등식에서 나온다.

**(3).** $\operatorname{Sp}(T) = \emptyset$이라 하자. $x, y \in H$이면 (2)에 의해 $f_{x,y}$는 정함수이다. $\rho = \lVert T \rVert_{\mathrm{op}} + 1$이라 하면 $|z| \ge \rho$에서 $|f_{x,y}(z)| \le \lVert x \rVert\, \lVert y \rVert$이다. $f_{x,y}$는 연속이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 부분집합]]의 (2)와 (4)에 의해 $|z| \le \rho$에서도 유계이다. 따라서 [[liouville-theorem|리우빌 정리]]의 (1)에 의해 $f_{x,y}$는 상수함수이다. $n$이 자연수일 때 (2)의 어림에 의해 이 상수의 절댓값은 $\lVert x \rVert\, \lVert y \rVert\, n^{-1}$ 이하이다($|z| = \lVert T \rVert_{\mathrm{op}} + n$인 $z$를 넣는다). 그러므로 상수는 $0$이다.

이제 모든 $x, y \in H$에서 $\langle (-T)^{-1}x, y \rangle = f_{x,y}(0) = 0$이다. $y = (-T)^{-1}x$를 넣으면 모든 $x \in H$에서 $(-T)^{-1}x = 0_H$이고, $x = (-T)(-T)^{-1}x = 0_H$이다. 이것은 $H \ne \{0_H\}$와 어긋난다.

**(4).** 첫 문장은 작용소의 스펙트럼의 (1)이다. $R^2 = -i_H$이므로($H$는 $\mathbb{R}^2$이나 $\mathbb{C}^2$) 모든 스칼라 $\lambda$에서
$$
\begin{aligned}
&(\lambda i_H - R)(\lambda i_H + R) \\
&\quad = (\lambda i_H + R)(\lambda i_H - R) \\
&\quad = (\lambda^2 + 1)\,i_H
\end{aligned}
$$
이다. $\lambda^2 + 1 \ne 0$이면 오른쪽이 가역이고, 가역인 작용소와 노이만 급수의 (2)의 (ii)에 의해 $\lambda i_H - R$도 가역이다. 실수 $\lambda$에서는 늘 $\lambda^2 + 1 \ne 0$이므로 $\mathbb{R}^2$에서 스펙트럼은 공집합이다. $\mathbb{C}^2$에서 스펙트럼은 $\{i, -i\}$에 포함된다. $R(1, -i) = (i, 1) = i\,(1, -i)$이고 $R(1, i) = (-i, 1) = -i\,(1, i)$이므로 두 수는 고윳값이다.
:::

## 예시와 반례

:::example[역이 주는 함수의 계산]
$\mathbb{C}^2$에서 (4)의 $R$를 봅시다. $z^2 \ne -1$이면 $(z i_H - R)^{-1} = (z^2 + 1)^{-1}(z i_H + R)$입니다. $x = y = (1, 0)$이면 $f_{x,y}(z) = \frac{z}{z^2 + 1}$입니다. 이 함수는 스펙트럼 $\{i, -i\}$ 밖에서 정칙이고, 스펙트럼의 두 점 가까이에서 유계가 아닙니다. $|z|$가 커지면 $0$으로 갑니다. $R$의 노름은 $1$이고, $z = 2$에서 $\frac{2}{5}$는 (2)의 어림 $\frac{1}{2 - 1} = 1$보다 작습니다.
:::

:::example[고윳값 없이 얻는 스펙트럼]
$\mathbb{C}$ 위의 $\ell^2(\mathbb{N})$에서 [[operators-on-sequence-spaces|오른쪽 밀기]] $\mathsf{S}_{+}$에는 고윳값이 없습니다. 그래도 (3)은 스펙트럼에 점이 있다고 말합니다. 실제로 $\mathsf{S}_{+}$는 전사가 아니므로 $0$이 스펙트럼에 듭니다. 유한차원에서는 스펙트럼의 점이 모두 고윳값이므로 (3)에서 고윳값이 있다는 것까지 나옵니다.
:::

:::counterexample[실수 힐베르트 공간 ℓ² 에서 비어 있는 스펙트럼]
$\mathbb{K} = \mathbb{R}$인 $\ell^2(\mathbb{N})$에서 모든 자연수 $n$에 대하여 $(Rx)(2n - 1) = -x(2n)$, $(Rx)(2n) = x(2n - 1)$로 정합시다. 이웃한 두 좌표마다 (4)의 회전을 하는 것입니다. $R$는 노름을 지키고 $R^2 = -i_H$입니다. (4)의 증명의 계산이 그대로 되므로 $\operatorname{Sp}(R) = \emptyset$입니다. 무한차원의 실수 힐베르트 공간에서도 (3)은 성립하지 않습니다.
:::

## 확인 질문

:::check[(3)의 증명에서 스칼라가 $\mathbb{C}$라는 것은 어디에 쓰이는가?]
리우빌 정리에 쓰입니다. $\mathbb{R}$ 위에서는 모든 실수에서 매끄럽고 유계이며 멀리서 $0$으로 가는 상수 아닌 함수가 있습니다. (4)의 $R$에서 $x = y = (1, 0)$으로 두면 $\frac{t}{t^2 + 1}$이 그런 함수입니다. 분모가 실수에서 $0$이 되지 않아 스펙트럼이 비어 있어도 어긋나는 것이 없습니다.
:::

:::check[$H \ne \{0_H\}$라는 가정은 (3)의 증명의 어느 곳에서 쓰이는가?]
마지막 문장에서만 쓰입니다. $H = \{0_H\}$이면 $f_{x,y}$는 모두 $0$이고, "모든 $x$가 $0_H$이다"는 어긋남이 아니라 사실입니다.
:::
