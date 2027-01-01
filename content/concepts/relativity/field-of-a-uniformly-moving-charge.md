---
title: 등속으로 움직이는 전하의 장
title_en: The Field of a Uniformly Moving Charge
aliases: [움직이는 점전하의 전자기장, 쿨롱 장의 부스트, field of a moving point charge, boosted Coulomb field]
kind: theorem
field: relativity
msc: ["78A25", "83A05"]
level: undergrad
proof: full
summary: 가만히 있는 점전하의 역제곱 전기장을 로런츠 변환으로 옮겨, 일정한 속도로 움직이는 점전하의 전기장과 자기장을 얻는다. 전기장은 전하가 지금 있는 곳에서 뻗어 나가며 나아가는 방향으로는 약하고 수직인 방향으로는 강하다. 자기장은 속도와 전기장의 외적이다.
requires: [inertial-observer, lorentz-boost, electromagnetic-field, minkowski-form, definition-of-pi, electromagnetic-potential-and-plane-waves, pullback-of-a-form, k-times-continuously-differentiable, maxwell-equations, areas-of-closed-surfaces, cross-product, electromagnetic-field-invariants, rules-for-k-times-continuously-differentiable-maps, vector-fields-and-forms, no-vector-potential-from-flux, lorentz-invariance-of-maxwell-equations, flux-of-the-inverse-square-field, forms-on-r3-and-cross-product, lorentz-force-equation]
sources:
  - ref: zakamska-special-relativity
    loc: "9.1절, p.89; 9.3절, Problem 9.2와 식 (9.27)–(9.30), p.95"
    checked: original
    note: "출처는 함께 움직이는 좌표계에는 전기장만 있다는 것에서 시작해, 느린 전하에 대해 γ = 1 로 어림하여 B = v × E 를 얻는다((9.29)). 이 항목은 어림하지 않고 같은 길을 가며, (2)의 둘째 식은 속도가 얼마이든 정확하다. 장 전체의 식은 이 항목에서 계산했다."
  - ref: physlib-relativity
    loc: "Physlib/Electromagnetism/PointParticle/ThreeDimension.lean:149, 224"
    checked: original
    note: "출처는 가만히 있는 점전하의 퍼텐셜(149행)과 전기장(224행)을 분포로 다룬다. 이 항목은 전하가 있는 점을 뺀 열린집합 위의 함수로 다룬다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
공간의 차원은 $3$이고 $Q$는 실수, $u = \gamma(1, \mathbf{v})$는 [[inertial-observer|4-속도]]이다. 여기서 $\lVert \mathbf{v} \rVert < 1$이고 $\gamma$는 $\mathbf{v}$의 [[lorentz-boost|로런츠 인자]], $L_u$는 부스트이다. 전자기장과 ${\operatorname{wk}_a}$는 [[electromagnetic-field|전자기장]], $\eta$와 $q$는 [[minkowski-form|민코프스키 공간]], $\pi$는 [[definition-of-pi|원주율]]의 것이다. $y \in \mathbb{R}^{1+3}$의 $1$-형식 $y^\flat$은 $w$에서의 값이 $\eta(y, w)$인 것이고, 퍼텐셜은 [[electromagnetic-potential-and-plane-waves|퍼텐셜과 평면파]]의 것이다.

**가만히 있는 점전하의 장.** 열린집합 $U_0 = \mathbb{R} \times (\mathbb{R}^3 - \{0\})$ 위에서
$$
E_0(t, \mathbf{x}) = \frac{Q}{4\pi}\,\frac{\mathbf{x}}{\lVert \mathbf{x} \rVert^3}
$$
이라 하고 전자기장 $F_0 = {\operatorname{wk}_{E_0}} \wedge dt$를 원점에 가만히 있는 전하 $Q$의 장이라 한다. 자기장은 $0$이다.

**움직이는 점전하의 장.** $U_u = \mathbb{R}^{1+3} - \{su : s \in \mathbb{R}\}$이라 하고, $f(x) = L_u^{-1}x$에 의한 [[pullback-of-a-form|당김]] $F_u = f^*F_0$을 $\mathbf{v}$로 움직이는 전하 $Q$의 장이라 한다. 두 장 모두 전하가 지나는 세계선 위에서는 정의하지 않는다.

또 $x \in \mathbb{R}^{1+3}$에 대하여
$$
\varrho(x) = \sqrt{q(x) + \eta(x, u)^2}
$$
로 둔다. 근호 안은 $0$ 이상이고, $\varrho(x)$는 관찰자 $(0, u)$가 재는 $0$에서 $x$까지의 공간 거리이다.

다음이 성립한다. $E$와 $B$는 $F_u$의 전기장과 자기장이다.

1. (해) $f^{-1}(U_0) = U_u$이고 $U_u$는 열린집합이다. $F_u$는 $U_u$에서 모든 $r$에 대하여 $r$번 [[k-times-continuously-differentiable|연속미분가능]]하고, $\mathcal{J} = 0$으로 [[maxwell-equations|맥스웰 방정식]]을 만족한다. $\mathbf{v} = 0$이면 $F_u = F_0$이다. 모든 $r > 0$에서 중심이 $0$이고 반지름이 $r$인 [[areas-of-closed-surfaces|구면 입방체]] $s_{0,r}$ 위의 $E_0(t, \cdot)$의 유량은 $Q$이다.
2. (**움직이는 전하의 장**) $x = (t, \mathbf{x}) \in U_u$이고 $\mathbf{y} = \mathbf{x} - t\mathbf{v}$라 하자. $\varrho(x)^2 = \lVert \mathbf{y} \rVert^2 + \gamma^2\langle \mathbf{v}, \mathbf{y} \rangle^2 > 0$이고
   $$
   \begin{aligned}
   E(x) &= \frac{Q}{4\pi}\,\frac{\gamma\,\mathbf{y}}{\varrho(x)^3}, \\
   B(x) &= \mathbf{v} \times E(x)
   \end{aligned}
   $$
   이다. $\times$는 [[cross-product|외적]]이다. 좌표를 고르지 않고 쓰면
   $$
   F_u(x) = \frac{Q}{4\pi\,\varrho(x)^3}\;u^\flat \wedge x^\flat
   $$
   이다.
3. (퍼텐셜) $A_u(x) = \dfrac{Q}{4\pi\,\varrho(x)}\,u^\flat$은 $U_u$에서 $F_u$의 퍼텐셜이다. 곧
   $$
   \phi = \frac{Q\gamma}{4\pi\,\varrho}, \qquad \mathbf{A} = \phi\,\mathbf{v}
   $$
   이다.
4. (불변량) $U_u$에서
   $$
   \begin{aligned}
   \langle E, B \rangle &= 0, \\
   \lVert E \rVert^2 - \lVert B \rVert^2 &= \frac{Q^2}{16\pi^2\,\varrho^4}
   \end{aligned}
   $$
   이다. 따라서 $Q \ne 0$이면 $F_u$는 어느 점에서도 [[electromagnetic-field-invariants|널]]이 아니고, 전기장의 길이가 늘 자기장의 길이보다 크다.
5. (방향에 따른 세기) (2)에서 $d = \lVert \mathbf{y} \rVert$라 하자. $\mathbf{y}$가 $\mathbf{v}$의 실수배이면
   $$
   \lVert E(x) \rVert = \frac{|Q|}{4\pi d^2} \cdot \frac{1}{\gamma^2}
   $$
   이고, $\langle \mathbf{v}, \mathbf{y} \rangle = 0$이면
   $$
   \lVert E(x) \rVert = \frac{|Q|}{4\pi d^2} \cdot \gamma
   $$
   이다. 아무 방향에서나 $\lVert E(x) \rVert$는 이 두 값 사이(끝을 포함한다)에 있다.
:::

:::english
The dimension of space is $3$, $Q$ is a real number, and $u = \gamma(1, \mathbf{v})$ is a four-velocity. Here $\lVert \mathbf{v} \rVert < 1$, $\gamma$ is the Lorentz factor of $\mathbf{v}$, and $L_u$ is the boost. Electromagnetic fields, ${\operatorname{wk}_a}$, $\eta$, $q$ and $\pi$ are as before. For $y \in \mathbb{R}^{1+3}$, $y^\flat$ is the $1$-form whose value at $w$ is $\eta(y, w)$, and potentials are as in the item on potentials and plane waves.

**The field of a point charge at rest.** On the open set $U_0 = \mathbb{R} \times (\mathbb{R}^3 - \{0\})$ put
$$
E_0(t, \mathbf{x}) = \frac{Q}{4\pi}\,\frac{\mathbf{x}}{\lVert \mathbf{x} \rVert^3} .
$$
The electromagnetic field $F_0 = {\operatorname{wk}_{E_0}} \wedge dt$ is called the field of a charge $Q$ at rest at the origin. Its magnetic field is $0$.

**The field of a moving point charge.** Put $U_u = \mathbb{R}^{1+3} - \{su : s \in \mathbb{R}\}$. The pullback $F_u = f^*F_0$ by $f(x) = L_u^{-1}x$ is called the field of a charge $Q$ moving with velocity $\mathbf{v}$. Neither field is defined on the world line of the charge.

For $x \in \mathbb{R}^{1+3}$ put
$$
\varrho(x) = \sqrt{q(x) + \eta(x, u)^2} .
$$
The number under the root is at least $0$, and $\varrho(x)$ is the spatial distance from $0$ to $x$ measured by the observer $(0, u)$.

The following hold, where $E$ and $B$ are the electric and magnetic fields of $F_u$.

1. (Solution) $f^{-1}(U_0) = U_u$, and $U_u$ is open. The field $F_u$ is $r$ times continuously differentiable on $U_u$ for every $r$, and it satisfies Maxwell's equations with $\mathcal{J} = 0$. If $\mathbf{v} = 0$, then $F_u = F_0$. For every $r > 0$, the flux of $E_0(t, \cdot)$ through the sphere cube $s_{0,r}$ of centre $0$ and radius $r$ is $Q$.
2. (**The field of a moving charge**) Let $x = (t, \mathbf{x}) \in U_u$ and $\mathbf{y} = \mathbf{x} - t\mathbf{v}$. Then $\varrho(x)^2 = \lVert \mathbf{y} \rVert^2 + \gamma^2\langle \mathbf{v}, \mathbf{y} \rangle^2 > 0$ and
   $$
   \begin{aligned}
   E(x) &= \frac{Q}{4\pi}\,\frac{\gamma\,\mathbf{y}}{\varrho(x)^3}, \\
   B(x) &= \mathbf{v} \times E(x) .
   \end{aligned}
   $$
   Without choosing coordinates,
   $$
   F_u(x) = \frac{Q}{4\pi\,\varrho(x)^3}\;u^\flat \wedge x^\flat .
   $$
3. (Potential) $A_u(x) = \dfrac{Q}{4\pi\,\varrho(x)}\,u^\flat$ is a potential of $F_u$ on $U_u$. That is,
   $$
   \phi = \frac{Q\gamma}{4\pi\,\varrho}, \qquad \mathbf{A} = \phi\,\mathbf{v} .
   $$
4. (Invariants) On $U_u$,
   $$
   \begin{aligned}
   \langle E, B \rangle &= 0, \\
   \lVert E \rVert^2 - \lVert B \rVert^2 &= \frac{Q^2}{16\pi^2\,\varrho^4} .
   \end{aligned}
   $$
   Hence, if $Q \ne 0$, $F_u$ is null at no point, and the electric field is always longer than the magnetic field.
5. (Strength in each direction) In (2), let $d = \lVert \mathbf{y} \rVert$. If $\mathbf{y}$ is a real multiple of $\mathbf{v}$, then
   $$
   \lVert E(x) \rVert = \frac{|Q|}{4\pi d^2} \cdot \frac{1}{\gamma^2} ,
   $$
   and if $\langle \mathbf{v}, \mathbf{y} \rangle = 0$, then
   $$
   \lVert E(x) \rVert = \frac{|Q|}{4\pi d^2} \cdot \gamma .
   $$
   In every direction, $\lVert E(x) \rVert$ lies between these two values, inclusive.
:::

## 직관

일정한 속도로 움직이는 전하는, 전하와 함께 움직이는 이에게는 가만히 있는 전하입니다. 그가 재는 장은 누구나 아는 역제곱 전기장입니다. 그것을 우리의 좌표로 옮겨 적기만 하면 됩니다. 전하가 움직일 때의 장을 새로 가정할 필요가 없습니다.

벡터 $\mathbf{y} = \mathbf{x} - t\mathbf{v}$는 시각 $t$에 전하가 있는 곳에서 우리가 재는 곳까지의 벡터입니다. (2)에서 전기장은 $\mathbf{y}$의 배수입니다. 곧 전기장은 바로 그 순간에 전하가 있는 곳에서 곧게 뻗어 나갑니다(전하가 음수이면 그쪽으로 모입니다). 세기는 방향마다 다릅니다. $\mathbf{v} \ne 0$이면 나아가는 방향으로는 가만히 있을 때보다 약하고 옆으로는 강해서, 빠른 전하의 장은 나아가는 방향에 수직인 평면 쪽으로 납작하게 몰립니다.

움직이는 전하 둘레에는 자기장도 생깁니다. $B = \mathbf{v} \times E$이므로 자기장은 나아가는 방향을 축으로 감기고, 느린 전하에서는 전기장에 비해 아주 작습니다.

여기서는 이 장을 정지한 전하의 장을 옮긴 것으로 정의합니다. 맥스웰 방정식은 전하의 움직임만으로 장을 하나로 정하지 않습니다.

## 증명

:::idea
맥스웰 방정식의 로런츠 불변성 덕분에 정지한 경우만 확인하면 된다. 옮긴 식은 성분으로 계산하지 않고, 정지한 장을 4-속도 $e_0$과 위치 $x$만으로 쓴 다음 $e_0$을 $u$로 바꾼다.
:::

:::hint
$e_0^\flat \wedge x^\flat = {\operatorname{wk}_{\mathbf{x}}} \wedge dt$입니다. $f^*$로 당기면 $e_0^\flat$은 $u^\flat$이 됩니다.
:::

:::hint
$u^\flat \wedge u^\flat = 0$이므로 $u^\flat \wedge x^\flat$에서 $x$를 $x - \frac{t}{\gamma}u = (0, \mathbf{y})$로 바꾸어도 됩니다.
:::

:::proof
**$\varrho$에 관하여.** 관찰자 $(0, u)$가 재는 $x$의 공간 부분은 $r_{0,u}(x) = x + \eta(x, u)u$이므로 $q(r_{0,u}(x)) = q(x) + \eta(x, u)^2$이다. [[inertial-observer|관성 관찰자와 4-속도]]의 (1)의 (ii)와 (iv)에 의해 이것은 $0$ 이상이고, $0$인 것은 정확히 $x$가 세계선 $\{su\}$ 위에 있을 때이다. $u = e_0$이면 $\varrho(x) = \lVert \mathbf{x} \rVert$이다. $f(x) = L_u^{-1}x$이면 $\eta(f(x), e_0) = \eta(x, L_ue_0) = \eta(x, u)$이고 $q(f(x)) = q(x)$이므로 $f(x)$의 공간 성분의 길이는 $\varrho(x)$이다. 따라서 $f(x) \in U_0$인 것은 정확히 $x \in U_u$일 때이다.

**(1)의 증명.** $U_0$은 열린집합이고 $f$는 연속이므로 $U_u = f^{-1}(U_0)$도 열린집합이다. $\lVert \mathbf{x} \rVert^{-3}$은 $U_0$에서 모든 번 연속미분가능하므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2), (6)) $F_0$도 그렇고, 당긴 $F_u$도 그렇다([[pullback-of-a-form|형식의 당김]]의 (1)).

$\mathbf{x} \ne 0$에서 $\phi_0(\mathbf{x}) = \lVert \mathbf{x} \rVert^{-1}$이면 $\partial_j\phi_0 = -x_j\lVert \mathbf{x} \rVert^{-3}$이므로 $E_0 = -\frac{Q}{4\pi}\operatorname{grad} \phi_0$이고 $\operatorname{curl} E_0 = 0$이다([[vector-fields-and-forms|벡터장과 형식]]의 (6)). [[no-vector-potential-from-flux|유량이 0 이 아니면 벡터 퍼텐셜이 없다]]의 (3)의 (i)에 의해 $\operatorname{div} E_0 = 0$이다. $E_0$은 $t$에 따르지 않고 자기장은 $0$이므로 맥스웰 방정식의 (1)과 (2)의 네 식이 $\rho = 0$, $j = 0$으로 모두 성립한다. [[lorentz-invariance-of-maxwell-equations|맥스웰 방정식의 로런츠 불변성]]의 (4)에 의해 $F_u$도 $\mathcal{J} = 0$으로 만족한다. $\mathbf{v} = 0$이면 $L_u = I_4$이다. 유량은 [[flux-of-the-inverse-square-field|역제곱 벡터장의 유량]]의 (4)의 (i)에 $\frac{Q}{4\pi}$를 곱한 것이다.

**(2)의 증명.** $e_0^\flat = -dt$이고 $x^\flat = -t\,dt + {\operatorname{wk}_{\mathbf{x}}}$이므로
$$
e_0^\flat \wedge x^\flat = -dt \wedge {\operatorname{wk}_{\mathbf{x}}} = {\operatorname{wk}_{\mathbf{x}}} \wedge dt
$$
이다. 따라서 $U_0$에서
$$
F_0(x) = \frac{Q}{4\pi\lVert \mathbf{x} \rVert^3}\;e_0^\flat \wedge x^\flat
$$
이다. $y \in \mathbb{R}^{1+3}$이면 $\eta(y, L_u^{-1}w) = \eta(L_uy, w)$이므로 $f$의 선형사상으로 $y^\flat$을 당기면 $(L_uy)^\flat$이다. $y = e_0$이면 $u^\flat$이고 $y = f(x)$이면 $x^\flat$이므로
$$
\begin{aligned}
F_u(x) &= (f^*F_0)(x) \\
&= \frac{Q}{4\pi\,\varrho(x)^3}\;u^\flat \wedge x^\flat
\end{aligned}
$$
이다.

$tu/\gamma = (t, t\mathbf{v})$이므로 $x = \frac{t}{\gamma}u + (0, \mathbf{y})$이다. $u^\flat \wedge u^\flat = 0$이므로 [[forms-on-r3-and-cross-product|벡터 끼워 넣기와 ℝ³ 의 교대형식]]의 (7)의 (iii)에 의해
$$
\begin{aligned}
u^\flat \wedge x^\flat &= u^\flat \wedge (0, \mathbf{y})^\flat \\
&= \gamma(-dt + {\operatorname{wk}_{\mathbf{v}}}) \wedge {\operatorname{wk}_{\mathbf{y}}} \\
&= {\operatorname{wk}_{\gamma\mathbf{y}}} \wedge dt + {\operatorname{fl}_{\gamma\mathbf{v} \times \mathbf{y}}}
\end{aligned}
$$
이다. $r_{0,u}(x) = r_{0,u}((0, \mathbf{y}))$이므로
$$
\begin{aligned}
\varrho(x)^2 &= q((0, \mathbf{y})) + \eta((0, \mathbf{y}), u)^2 \\
&= \lVert \mathbf{y} \rVert^2 + \gamma^2\langle \mathbf{v}, \mathbf{y} \rangle^2
\end{aligned}
$$
이다. 이것을 넣어 전기장과 자기장을 읽으면 된다.

**(3)의 증명.** $U_0$에서 $A_0 = \frac{Q}{4\pi\lVert \mathbf{x} \rVert}e_0^\flat = -\frac{Q}{4\pi}\phi_0\,dt$라 하면, 퍼텐셜과 평면파의 (1)과 $E_0 = -\frac{Q}{4\pi}\operatorname{grad} \phi_0$에 의해 $dA_0 = F_0$이다. 그 항목의 (4)에 의해 $f^*A_0$은 $F_u$의 퍼텐셜이고, (2)의 증명처럼 $f^*A_0 = A_u$이다. $u^\flat = -\gamma\,dt + {\operatorname{wk}_{\gamma\mathbf{v}}}$에서 $\phi$와 $\mathbf{A}$를 읽는다.

**(4)의 증명.** $F_0$의 자기장은 $0$이고 전기장의 길이는 $\frac{|Q|}{4\pi\lVert \mathbf{x} \rVert^2}$이다. $L_u^{-1}$의 행렬식은 $1$이므로 [[electromagnetic-field-invariants|전자기장의 불변량과 표준꼴]]의 (1)에 의해 $F_u$의 $x$에서의 불변량은 $F_0$의 $f(x)$에서의 불변량과 같고, $f(x)$의 공간 성분의 길이는 $\varrho(x)$이다.

**(5)의 증명.** (2)에 의해 $\lVert E \rVert = \frac{|Q|}{4\pi}\gamma d\,\varrho^{-3}$이다. $\mathbf{y}$가 $\mathbf{v}$의 실수배이면 $\langle \mathbf{v}, \mathbf{y} \rangle^2 = \lVert \mathbf{v} \rVert^2d^2$이고 $1 + \gamma^2\lVert \mathbf{v} \rVert^2 = \gamma^2$이므로 $\varrho = \gamma d$이다. $\langle \mathbf{v}, \mathbf{y} \rangle = 0$이면 $\varrho = d$이다. 일반으로는 $0 \le \langle \mathbf{v}, \mathbf{y} \rangle^2 \le \lVert \mathbf{v} \rVert^2d^2$이므로 $d \le \varrho \le \gamma d$이다.
:::

## 예시와 반례

:::example[빠른 전하의 납작한 장]
$\mathbf{v} = (\frac{3}{5}, 0, 0)$, $\gamma = \frac{5}{4}$이고 $Q = 4\pi$라 합시다. 시각 $0$에 전하는 원점에 있습니다. 앞쪽의 점 $\mathbf{x} = (1, 0, 0)$에서 $E = (\frac{16}{25}, 0, 0)$이고 $B = 0$입니다. 옆의 점 $\mathbf{x} = (0, 1, 0)$에서는 $E = (0, \frac{5}{4}, 0)$이고 $B = \mathbf{v} \times E = (0, 0, \frac{3}{4})$입니다. 거리가 같은데 세기가 두 배 가까이 차이 납니다. 옆의 점에서 $\lVert E \rVert^2 - \lVert B \rVert^2 = \frac{25}{16} - \frac{9}{16} = 1$이고 $\varrho = 1$이므로 (4)와 맞습니다.
:::

:::example[나란히 달리는 두 전하]
전하 $Q$가 $\mathbf{v}$로 움직이고, 전하가 $Q'$인 입자가 $\mathbf{v}$에 수직인 방향으로 $d$만큼 떨어져 같은 속도로 움직이는 순간을 봅시다. [[lorentz-force-equation|로런츠 힘]]의 식에서 입자의 운동량의 변화율은
$$
\begin{aligned}
&Q'(E + \mathbf{v} \times B) \\
&\ = Q'\bigl(E + \mathbf{v} \times (\mathbf{v} \times E)\bigr) \\
&\ = Q'\bigl(1 - \lVert \mathbf{v} \rVert^2\bigr)E
\end{aligned}
$$
입니다. $\lVert E \rVert = \gamma|Q|/(4\pi d^2)$이므로 크기는 $|QQ'|/(4\pi d^2\gamma)$입니다. 옆으로 센 전기장을 자기장이 되돌려 놓고도 남아, 가만히 있을 때의 $\frac{1}{\gamma}$이 됩니다.
:::

:::counterexample[같은 전하에 맞는 다른 장]
전하와 전류가 없는 맥스웰 방정식의 해인 [[electromagnetic-potential-and-plane-waves|평면파]]를 $F_0$에 더한 장도 $U_0$에서 $\mathcal{J} = 0$으로 맥스웰 방정식을 만족합니다. 평면파는 $\mathbb{R}^{1+3}$ 전체에서 전하 없는 해이므로 더해도 전하를 새로 들여오지 않습니다. 그러므로 $F_u$를 "그 전하가 만드는 하나뿐인 장"이라고 말할 수는 없습니다. 이 항목의 이름은 정지한 전하의 역제곱 장을 옮긴 것에 붙인 것입니다.
:::

:::counterexample[좌표만 밀어서는 안 된다]
정지한 장의 $\mathbf{x}$를 $\mathbf{y} = \mathbf{x} - t\mathbf{v}$로 바꾼 $E = \frac{Q}{4\pi}\lVert \mathbf{y} \rVert^{-3}\mathbf{y}$, $B = 0$은 $Q \ne 0$, $\mathbf{v} \ne 0$이면 전하가 지나는 선 밖에서 $\mathcal{J} = 0$인 해가 아닙니다. $\operatorname{curl} B = 0$인데 $\partial_tE \ne 0$인 점이 있어 $\operatorname{curl} B - \partial_tE = 0$이 깨집니다. 예컨대 $\mathbf{y} = (1, 0, 0)$이고 $\mathbf{v} = (v, 0, 0)$이면 $\partial_tE = \frac{Q}{4\pi}(2v, 0, 0)$입니다.
:::

## 확인 질문

:::check[전하가 지나가는 직선 위에서는 자기장이 얼마인가?]
그 직선 위의 점에서 $\mathbf{y}$는 $\mathbf{v}$의 실수배이므로 $B = \mathbf{v} \times E = 0$입니다. 전하가 있는 점 $\mathbf{y} = 0$에서는 장을 정의하지 않습니다. $\mathbf{v} = 0$이면 어디서나 $B = 0$입니다.
:::

:::check[움직이는 전하의 전기장을 없애는 관찰자가 있는가?]
$Q \ne 0$이면 없습니다. (4)에 의해 어느 점에서나 전기장이 자기장보다 길고, 이 길이의 제곱의 차는 관찰자에 따라 바뀌지 않습니다. 자기장을 없애는 관찰자는 있습니다. 4-속도가 $u$인 관찰자, 곧 전하와 함께 움직이는 이입니다.
:::
