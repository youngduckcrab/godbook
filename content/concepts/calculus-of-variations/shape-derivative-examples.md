---
title: 모양 미분의 예
title_en: Examples of Shape Derivatives
aliases: [원판과 타원의 에너지, 타원의 비틀림 에너지, examples of shape derivatives, energy of a disc, energy of an ellipse]
kind: proposition
field: calculus-of-variations
msc: ["49Q10", "35J05"]
level: undergrad
summary: 하중이 1인 푸아송 방정식을 원판과 타원에서 풀어 에너지를 반지름과 반축의 식으로 적고, 그것을 바로 미분한 값과 모양 미분의 공식으로 얻은 값을 견준다. 넓이가 같은 타원 가운데 에너지가 가장 작은 것은 원판이다. 자리에 따라 다른 하중에서는 평행이동의 방향으로도 에너지가 변한다.
requires: [domain-perturbation, shape-derivative-of-the-dirichlet-energy, open-ball, integral-in-spherical-coordinates, classical-and-weak-solutions, jordan-measurable-set, properties-of-integral-over-jordan-sets, fundamental-theorem-of-calculus-first-form, hadamard-formula, derivative-of-a-domain-integral, change-of-variables-theorem]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, Non-homogeneous Dirichlet problem, 식 (3.18)–(3.20)과 경계 적분 공식 (pp.11–12)"
    checked: original
    note: "출처는 디리클레 문제의 해로 정해지는 범함수의 모양 미분을 일반적인 식으로 적는다. 이 항목은 에너지의 모양 미분의 공식을 원판, 타원, 자리를 옮긴 원판에 쓰고 해를 식으로 풀어 얻은 값과 견준다. 계산은 이 사이트가 새로 한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\mathbb{R}^2$에서 생각한다. 유계 열린집합 $\Omega$의 에너지 $E(\Omega)$와 디리클레 문제의 약한 해 $u_\Omega$는 [[shape-derivative-of-the-dirichlet-energy|에너지의 모양 미분]]의 것이고, 변형장과 모양 미분은 [[domain-perturbation|영역의 섭동]]의 것이다. $B(p, R)$는 중심이 $p$이고 반지름이 $R > 0$인 [[open-ball|열린 원판]], $\operatorname{vol}$은 넓이이다. $y(\theta) = (\cos\theta, \sin\theta)$로 쓴다. (1)–(4)에서 $f$는 값이 $1$인 상수함수이다.

1. (원판의 에너지) $\Omega = B(0, R)$에서 $u_\Omega$는 $\frac14(R^2 - \lVert x \rVert^2)$이 주는 원소이고
   $$
   E(B(0, R)) = -\frac{\pi R^4}{16}
   $$
   이다. $\Omega$에서 $V(x) = R^{-1}x$인 변형장 $V$에서 $T_t(\Omega) = B(0, R + t)$이고 $\mathrm{d}E(\Omega)[V] = -\frac14\pi R^3$이다.
2. (원판을 아무 방향으로나 밀 때) $\Omega = B(0, R)$이면 모든 변형장 $V$에서
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\ = -\frac{R^3}{8}\int_0^{2\pi} \\
   &\qquad \langle V(R\,y(\theta)), y(\theta) \rangle\,d\theta \\
   &\ = -\frac{R^2}{8}\,\mathrm{d}\!\operatorname{vol}(\Omega)[V]
   \end{aligned}
   $$
   이다. 따라서 넓이의 모양 미분이 $0$인 방향에서는 에너지의 모양 미분도 $0$이다.
3. (타원) $a, b > 0$이고
   $$
   \Omega_{a,b} = \Bigl\{x \in \mathbb{R}^2 : \frac{x_1^2}{a^2} + \frac{x_2^2}{b^2} < 1\Bigr\}
   $$
   이라 하자.
   - (i) $\Omega = \Omega_{a,b}$에서 $u_\Omega$는
     $$
     \frac{a^2b^2}{2(a^2 + b^2)}\Bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\Bigr)
     $$
     이 주는 원소이고
     $$
     E(\Omega_{a,b}) = -\frac{\pi a^3b^3}{8(a^2 + b^2)}
     $$
     이다.
   - (ii) $\Omega_{1,1} = B(0, 1)$에서 $V(x) = (x_1, 0)$인 변형장 $V$에서 $T_t(\Omega_{1,1}) = \Omega_{1+t,1}$이고 $\mathrm{d}E(\Omega_{1,1})[V] = -\frac18\pi$이다. 이것은 $a$의 함수 $E(\Omega_{a,1})$의 $a = 1$에서의 미분계수와 같다.
   - (iii) $\operatorname{vol}(\Omega_{a,b}) = \pi ab$이고, $ab = R^2$이면 $E(\Omega_{a,b}) \ge E(B(0, R))$이다. 등호가 성립하는 것은 정확히 $a = b$일 때이다.
4. (평행이동) $\Omega$가 유계 열린집합이고 $b \in \mathbb{R}^2$이며 $\Omega$에서 $V(x) = b$이면 $\mathrm{d}E(\Omega)[V] = 0$이다.
5. (자리에 따라 다른 하중) $f(x) = x_1$이라 하자. 실수 $s$에 대하여 $p_s = (s, 0)$으로 쓰면
   $$
   E(B(p_s, 1)) = -\frac{\pi s^2}{16} - \frac{\pi}{192}
   $$
   이다. $B(p_s, 1)$에서 $V(x) = e_1$인 변형장 $V$에서 $\mathrm{d}E(B(p_s, 1))[V] = -\frac18\pi s$이다.

(3)의 (iii)은 타원끼리만 견준 것이고, 넓이가 같은 다른 영역에 관한 진술이 아니다.
:::

:::english
Work in $\mathbb{R}^2$. The energy $E(\Omega)$ of a bounded open set $\Omega$ and the weak solution $u_\Omega$ of the Dirichlet problem are those of the entry on the shape derivative of the Dirichlet energy; deformation fields and shape derivatives are those of the entry on perturbations of a domain. $B(p, R)$ is the open disc with centre $p$ and radius $R > 0$, and $\operatorname{vol}$ is the area. Write $y(\theta) = (\cos\theta, \sin\theta)$. In (1)–(4) $f$ is the constant function with value $1$.

1. (Energy of a disc) For $\Omega = B(0, R)$, $u_\Omega$ is the element given by $\frac14(R^2 - \lVert x \rVert^2)$ and
   $$
   E(B(0, R)) = -\frac{\pi R^4}{16} .
   $$
   For a deformation field $V$ with $V(x) = R^{-1}x$ on $\Omega$ we have $T_t(\Omega) = B(0, R + t)$ and $\mathrm{d}E(\Omega)[V] = -\frac14\pi R^3$.
2. (Pushing a disc in an arbitrary direction) If $\Omega = B(0, R)$, then for every deformation field $V$
   $$
   \begin{aligned}
   &\mathrm{d}E(\Omega)[V] \\
   &\ = -\frac{R^3}{8}\int_0^{2\pi} \\
   &\qquad \langle V(R\,y(\theta)), y(\theta) \rangle\,d\theta \\
   &\ = -\frac{R^2}{8}\,\mathrm{d}\!\operatorname{vol}(\Omega)[V] .
   \end{aligned}
   $$
   Hence the shape derivative of the energy is $0$ in every direction in which that of the area is $0$.
3. (Ellipses) Let $a, b > 0$ and
   $$
   \Omega_{a,b} = \Bigl\{x \in \mathbb{R}^2 : \frac{x_1^2}{a^2} + \frac{x_2^2}{b^2} < 1\Bigr\} .
   $$
   - (i) For $\Omega = \Omega_{a,b}$, $u_\Omega$ is the element given by
     $$
     \frac{a^2b^2}{2(a^2 + b^2)}\Bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\Bigr)
     $$
     and
     $$
     E(\Omega_{a,b}) = -\frac{\pi a^3b^3}{8(a^2 + b^2)} .
     $$
   - (ii) For a deformation field $V$ with $V(x) = (x_1, 0)$ on $\Omega_{1,1} = B(0, 1)$ we have $T_t(\Omega_{1,1}) = \Omega_{1+t,1}$ and $\mathrm{d}E(\Omega_{1,1})[V] = -\frac18\pi$. This equals the derivative at $a = 1$ of $E(\Omega_{a,1})$ as a function of $a$.
   - (iii) $\operatorname{vol}(\Omega_{a,b}) = \pi ab$, and if $ab = R^2$, then $E(\Omega_{a,b}) \ge E(B(0, R))$, with equality if and only if $a = b$.
4. (Translation) If $\Omega$ is a bounded open set, $b \in \mathbb{R}^2$ and $V(x) = b$ on $\Omega$, then $\mathrm{d}E(\Omega)[V] = 0$.
5. (A load depending on the place) Let $f(x) = x_1$. For real $s$ write $p_s = (s, 0)$. Then
   $$
   E(B(p_s, 1)) = -\frac{\pi s^2}{16} - \frac{\pi}{192} .
   $$
   For a deformation field $V$ with $V(x) = e_1$ on $B(p_s, 1)$, $\mathrm{d}E(B(p_s, 1))[V] = -\frac18\pi s$.

Part (iii) of (3) compares ellipses only; it is not a statement about other domains of the same area.
:::

## 직관

공식을 얻었으면 답을 아는 문제에 넣어 보아야 합니다. 새 저울을 들이면 무게를 아는 추부터 올려 보는 것과 같습니다. 원판과 타원에서는 해가 이차식이어서 에너지를 반지름과 반축의 식으로 바로 적을 수 있고, 이 식을 미분한 값이 추의 구실을 합니다.

(2)에는 눈여겨볼 점이 있습니다. 원판에서는 해의 기울기의 크기가 경계 어디에서나 같습니다. 그래서 경계의 어느 쪽을 밀든 에너지의 변화는 늘어난 넓이에만 비례하고, 넓이를 일차로 그대로 둔 채 밀면 에너지도 일차로는 변하지 않습니다. 타원에서 $a \ne b$이면 경계의 점마다 가파른 정도가 다르므로, 덜 가파른 곳을 들여 밀고 더 가파른 곳을 내밀어 넓이를 일차로 지키면서 에너지를 줄일 수 있습니다. 아래 반례의 반대 방향이 그런 방향입니다.

## 증명

:::idea
해를 이차식으로 적어 확인하고, 에너지가 해의 적분의 $-\frac12$배라는 것으로 값을 구한다. 모양 미분은 아다마르 공식과 에너지의 모양 미분으로 셈한다.
:::

:::hint
타원 위의 적분은 $x = (az_1, bz_2)$로 바꾸어 원판 위의 적분으로 옮기십시오.
:::

:::hint
(5)에서는 중심을 기준으로 $x_1 = s + (x_1 - s)$로 나누어 두 하중의 해를 더하십시오.
:::

:::proof
"에너지 ($k$)"는 에너지의 모양 미분의 번호이고, "반지름 (4)"는 [[integral-in-spherical-coordinates|반지름과 방향으로 나누어 적분하기]]의 (4)이다. 아래의 함수는 모두 다항식이므로 $\mathbb{R}^2$에서 두 번 연속미분가능하다. 다항식 $u_*$가 $\partial\Omega$에서 $0$이고 $-\operatorname{lap} u_* = f$이면 [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (1)에 의해 $u_\Omega = J_\Omega u_*$이고, 에너지 (1)에 의해 $E(\Omega) = -\frac12\int_\Omega fu_*$이다. 원판과 타원은 조르당 가측이고 경계의 부피가 $0$이므로 적분을 닫힌 집합에서 셈해도 된다([[jordan-measurable-set|조르당 가측 집합과 부피]]의 (5), [[properties-of-integral-over-jordan-sets|조르당 가측 집합 위의 적분의 성질]]의 (6)의 (ii)).

$\frac12(\theta + \sin\theta\cos\theta)$의 도함수가 $\cos^2\theta$이므로 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (1)에 의해 $\int_0^{2\pi} \cos^2\theta\,d\theta = \pi$이다. 마찬가지로 $\sin\theta - \frac13\sin^3\theta$의 도함수가 $\cos^3\theta$이므로 $\int_0^{2\pi} \cos^3\theta\,d\theta = 0$이다.

**1의 증명.** $u_*(x) = \frac14(R^2 - \lVert x \rVert^2)$는 반지름이 $R$인 원에서 $0$이고 $-\operatorname{lap} u_* = 1$이다. 반지름 (4)에 의해
$$
\begin{aligned}
\int_\Omega u_* &= 2\pi\int_0^R \frac{\rho(R^2 - \rho^2)}{4}\,d\rho \\
&= \frac{\pi R^4}{8}
\end{aligned}
$$
이므로 $E$의 식이 나온다. $V(x) = R^{-1}x$이면 $|t|\,M_V < 1$일 때 $M_V \ge R^{-1}$이므로 $R + t > 0$이고, $T_t(x) = R^{-1}(R + t)x$이므로 $T_t(\Omega) = B(0, R + t)$이다. 모양 미분은 $R + t$에서의 값을 $t$로 미분한 것이므로 $-\frac14\pi R^3$이다.

**2의 증명.** 경계에서 $\partial_\nu u_* = \langle -\frac12x, R^{-1}x \rangle = -\frac12R$이므로 [[hadamard-formula|아다마르 공식]]의 (4)에 의해 첫 등식이 나온다. 연속이므로 $V$의 경계에서의 값을 $\Omega$에서의 값의 극한으로 읽으면, (1)의 $V$에서 오른쪽은 $-\frac18R^3 \cdot 2\pi$로 (1)과 같다. [[derivative-of-a-domain-integral|영역 적분의 미분]]의 (5), (4)의 (ii)에 의해 $\mathrm{d}\!\operatorname{vol}(\Omega)[V] = R\int_0^{2\pi} \langle V(R\,y(\theta)), y(\theta) \rangle\,d\theta$이므로 둘째 등식이 나온다.

**3의 증명.** (i) 진술의 이차식을 $u_*$라 하자. 타원의 경계에서 $0$이고
$$
\begin{aligned}
-\operatorname{lap} u_* &= \frac{a^2b^2}{2(a^2 + b^2)}\Bigl(\frac{2}{a^2} + \frac{2}{b^2}\Bigr) \\
&= 1
\end{aligned}
$$
이다. $g(z) = (az_1, bz_2)$는 닫힌 원판 $C(0, 1)$을 닫힌 타원으로 옮기는 행렬식이 $ab$인 선형사상이므로, [[change-of-variables-theorem|변수 바꾸기 정리]]의 (1), (2)와 반지름 (4)에 의해 타원은 조르당 가측이고 넓이는 $\pi ab$이며
$$
\begin{aligned}
&\int_{\Omega_{a,b}} \Bigl(1 - \frac{x_1^2}{a^2} - \frac{x_2^2}{b^2}\Bigr)\,dx \\
&\ = ab \cdot 2\pi\int_0^1 \rho(1 - \rho^2)\,d\rho = \frac{\pi ab}{2}
\end{aligned}
$$
이다. $-\frac12$과 $\frac{a^2b^2}{2(a^2 + b^2)}$을 곱하면 $E$의 식이다.

(ii) $|t|\,M_V < 1$이면 $M_V \ge 1$이므로 $1 + t > 0$이고, $T_t(x) = ((1 + t)x_1, x_2)$는 $\Omega_{1,1}$을 $\Omega_{1+t,1}$로 옮긴다. $E(\Omega_{a,1}) = -\frac{\pi}{8} \cdot \frac{a^3}{a^2 + 1}$이고 $\frac{a^3}{a^2 + 1}$의 $a = 1$에서의 미분계수는 $\frac{3 \cdot 2 - 2}{4} = 1$이므로 값은 $-\frac18\pi$이다. (2)로 셈해도 $\langle V(y(\theta)), y(\theta) \rangle = \cos^2\theta$이므로 $-\frac18 \cdot \pi$이다.

(iii) $ab = R^2$이면 $E(\Omega_{a,b}) = -\frac{\pi R^6}{8(a^2 + b^2)}$이고, $a^2 + b^2 = (a - b)^2 + 2R^2 \ge 2R^2$이므로 $E(\Omega_{a,b}) \ge -\frac{\pi R^4}{16} = E(B(0, R))$이다. 등호는 정확히 $a = b$일 때 성립한다.

**4의 증명.** $f$가 상수함수이므로 에너지 (4)의 (i)이다.

**5의 증명.** $\Omega = B(p_s, 1)$이고 $x = p_s + z$, $\rho = \lVert z \rVert$로 쓰자.
$$
\begin{aligned}
u_*(x) &= \frac{s}{4}(1 - \rho^2) \\
&\quad + \frac18z_1(1 - \rho^2)
\end{aligned}
$$
는 $\rho = 1$에서 $0$이다. $\operatorname{lap}(z_1\rho^2) = 4z_1 + 2 \cdot 2z_1 = 8z_1$이므로 $-\operatorname{lap} u_* = s + z_1 = x_1$이다. 반지름 (4)를 $(s + z_1)u_*$에 쓰자. $\int_0^{2\pi} \cos\theta\,d\theta = 0$이므로 $z_1$이 한 번만 곱해진 항은 사라지고
$$
\begin{aligned}
&\int_\Omega x_1u_* \\
&\ = \frac{s^2}{4} \cdot 2\pi\int_0^1 \rho(1 - \rho^2)\,d\rho \\
&\quad + \frac18 \cdot \pi\int_0^1 \rho^3(1 - \rho^2)\,d\rho \\
&\ = \frac{\pi s^2}{8} + \frac{\pi}{96}
\end{aligned}
$$
이다. $-\frac12$을 곱하면 $E$의 식이다. $\Omega$에서 $V(x) = e_1$이면 $T_t(\Omega) = B(p_{s+t}, 1)$이므로 모양 미분은 $E(B(p_s, 1))$을 $s$로 미분한 $-\frac18\pi s$이다.

아다마르 공식으로도 같은 값이 나온다. $x = p_s + y(\theta)$에서 $\partial_\nu u_* = -\frac{s}{2} - \frac14\cos\theta$이고 $\langle V, \nu \rangle = \cos\theta$이므로
$$
\begin{aligned}
&-\frac12\int_0^{2\pi} \Bigl(\frac{s}{2} + \frac14\cos\theta\Bigr)^2\cos\theta\,d\theta \\
&\quad = -\frac12 \cdot \frac{s}{4} \cdot \pi = -\frac{\pi s}{8}
\end{aligned}
$$
이다. $\cos\theta$와 $\cos^3\theta$의 적분은 $0$이다.
:::

## 예시와 반례

:::example[길쭉한 타원의 에너지]
넓이를 $\pi$로 두고 $a = 2$, $b = \frac12$인 타원을 생각합시다. $a^2 + b^2 = \frac{17}{4}$이므로 $E = -\frac{\pi}{34}$이고 약 $-0.0924$입니다. 같은 넓이의 원판에서는 $-\frac{\pi}{16}$, 약 $-0.1963$입니다. 컴플라이언스는 에너지의 $-2$배이므로 길쭉한 타원의 컴플라이언스는 원판의 절반이 안 됩니다. 테두리가 안쪽 가까이까지 막을 붙들고 있기 때문입니다.
:::

:::counterexample[타원에서는 넓이를 일차로 지켜도 에너지가 변할 수 있다]
(2)의 마지막 문장은 원판에서의 이야기입니다. $\Omega_{2,1}$을 $V(x) = (x_1, -x_2)$ 방향으로 밀면 $\operatorname{div} V = 0$이므로 넓이의 모양 미분은 $0$입니다. $T_t(\Omega_{2,1}) = \Omega_{2(1+t),1-t}$이고 $ab = 2(1 - t^2)$, $a^2 + b^2 = 4(1 + t)^2 + (1 - t)^2$이므로 에너지의 미분계수는
$$
\frac{\pi \cdot 2^3}{8 \cdot 5^2} \cdot (8 - 2) = \frac{6\pi}{25}
$$
입니다. $0$이 아닙니다. 넓이를 일차로 지킨 채 이미 긴 쪽을 더 늘이면 에너지가 커집니다.
:::

:::remark[원판이 으뜸이라는 말의 범위]
(2)와 (3)의 (iii)은 원판이 넓이가 같은 영역 가운데 에너지가 가장 작은 영역일 것이라는 짐작을 부릅니다. 그러나 여기서 증명한 것은 일차 조건과 타원끼리의 비교뿐입니다. 모양 미분이 $0$이라는 것만으로는 최솟값이라고 말할 수 없습니다.
:::

## 확인 질문

:::check[반지름이 R 인 원판에서 넓이를 아주 조금 h 만큼 늘리면 에너지는 대략 얼마나 변하는가? 늘리는 자리에 따라 달라지는가?]
(2)에 의해 일차로는 $-\frac18R^2h$이고, 경계의 어느 자리에서 늘리는지에 따라 달라지지 않습니다. 원판에서는 해의 기울기의 크기가 경계의 모든 점에서 $\frac12R$로 같기 때문입니다.
:::

:::check[(5)에서 모양 미분이 0 이 되는 원판은 어느 것인가? 그 원판에서 에너지가 가장 작은가?]
중심이 원점인 원판, 곧 $s = 0$일 때입니다. 가장 작지는 않고 오히려 이런 원판들 가운데 가장 큽니다. $E(B(p_s, 1)) = -\frac{1}{16}\pi s^2 - \frac{1}{192}\pi$이므로 $s$가 $0$에서 멀어질수록 에너지가 줄어듭니다. 하중의 크기 $|x_1|$이 큰 곳으로 원판을 옮기면 막이 더 많이 눌리기 때문입니다.
:::
