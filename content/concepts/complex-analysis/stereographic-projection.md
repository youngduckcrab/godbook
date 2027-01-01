---
title: 입체사영
title_en: Stereographic Projection
aliases: [극사영, stereographic projection, 리만 구와 단위구면]
kind: theorem
field: complex-analysis
msc: ["30"]
level: undergrad
summary: "확장된 복소평면의 점을 단위구면의 점으로 옮기는 함수는 거리를 두 배로 하는 전단사이고 위상동형사상이다. 북극을 뺀 구면에서 복소평면으로 가는 역은 북극에서 나간 직선이 평면과 만나는 점을 찾는 입체사영이며, 켤레와 역수는 구면에서 좌표의 부호를 바꾸는 것이 된다."
requires: [extended-complex-plane, unit-sphere-in-rn, euclidean-metric-on-rn, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, homeomorphism, continuity-in-metric-spaces, metric-subspace-topology, subspace-and-continuity]
proof: full
sources:
  - ref: beck-first-course-complex-analysis
    loc: "Stereographic Projection 절, source/sec_stereoproj.ptx:5–32(단위구면과 북극), :34–51(정의), :63–81(좌표식), :82–126(증명), :206–220(다른 변환들), :221–264(1/z 이 구면에서 하는 일); 연습문제 source/exercises-chap3.ptx:444–464, :485–503"
    checked: original
    note: "출처는 ℂ 를 ℝ³ 의 평면 {(x, y, 0)} 으로 보고 북극과 구면의 점을 잇는 직선이 이 평면과 만나는 점으로 입체사영을 정한 뒤 두 방향의 좌표식을 구한다. 구면과 평면의 자리, 북극, 좌표식이 이 항목과 같다. 이 항목은 앞 항목의 식에서 시작하고 직선에 관한 말을 (3)의 (ii)로 증명한다. (4)에서 1/z 에 해당하는 것은 :221–264 의 '(x, y, z) to (x, −y, −z)' 이고, 출처는 이것을 x축 둘레의 180° 회전이라 설명한다. 연습문제 :454–464 는 구면의 네 점 (0, 0, −1), (0, 0, 1), (1, 0, 0), (0, 1, 0) 의 상을 묻는데, 예시 '구면의 여섯 점'과 겹친다. :206–220 과 연습문제 :485–503 은 회전, 실수배, 평행이동이 구면에서 하는 일을 살피게 한다."
  - ref: lebl-guide-complex-analysis
    loc: "1.3절 The Riemann sphere (p.19), Exercise 1.3.1–1.3.3; 1.4절 Linear fractional transformations, Figure 1.6 과 그 앞의 문단 (p.22)"
    checked: original
    note: "출처는 북극 (0, 0, 1) 과 구면의 점을 잇는 직선이 xy평면과 만나는 점을 Φ(p) 로, 북극을 ∞ 로 보내는 Φ 를 입체사영이라 한다. 여기서는 북극을 뺀 구면에서 ℂ 로 가는 함수만 입체사영이라 부르고, 북극까지 넣은 전단사는 Sph 의 역함수로 쓴다. Φ 가 전단사라는 것은 Exercise 1.3.1, 위상의 일치는 Exercise 1.3.3 으로 남겨져 있다. Exercise 1.3.2 는 구면좌표에서 Φ 의 식을 보이라고 한다. p.22 는 1/z 이 단위원에 대한 반전 1/z̄ 과 켤레의 합성이라고 설명하는데, (4)의 등식들이 구면에서 보여 주는 것과 같은 관계이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-23
---

:::statement
확장된 복소평면 $\mathbb{P}^1(\mathbb{C})$와 그 거리 $d_{\mathbb{P}}$, 함수 $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$, 무한원점 $[1 : 0]$, 함수 $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$는 [[extended-complex-plane|확장된 복소평면]]의 것이다. 곧 $P = [v_1 : v_2]$이면
$$
\begin{aligned}
&\operatorname{Sph}(P) = \frac{1}{|v_1|^2 + |v_2|^2}\,\bigl(2\operatorname{Re}(v_1\overline{v_2}), \\
&\qquad 2\operatorname{Im}(v_1\overline{v_2}),\ |v_1|^2 - |v_2|^2\bigr)
\end{aligned}
$$
이다. 단위구면 $\mathbb{S}^2 \subseteq \mathbb{R}^3$은 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고 [[euclidean-metric-on-rn|유클리드 거리]]의 부분공간 거리를 준다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$은 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레와 절댓값은 [[complex-conjugate]]와 [[modulus-of-complex-number]], 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. $\mathbb{S}^2$의 점 $e_3 = (0, 0, 1)$을 **북극**이라 한다.

**입체사영.** $x = (x_1, x_2, x_3) \in \mathbb{S}^2$가 북극이 아니면 $x_3 < 1$이다. 이런 $x$에서의 값이
$$
\frac{x_1 + x_2 i}{1 - x_3}
$$
인 함수 $\mathbb{S}^2 - \{e_3\} \to \mathbb{C}$를 **입체사영**(stereographic projection)이라 한다.

다음이 성립한다. 아래에서 $z$는 복소수이고 $x$는 $\mathbb{S}^2$의 점이다.

1. (구면과의 대응) $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$는 전단사이고 위상동형사상이다. 두 점 사이의 거리는 $\operatorname{Sph}$로 옮기면 $2$배가 된다.
2. (좌표식) $\operatorname{Sph}([1 : 0]) = e_3$이고
   $$
   \begin{aligned}
   &\operatorname{Sph}(\jmath(z)) = \frac{1}{|z|^2 + 1}\,\bigl(2\operatorname{Re} z, \\
   &\qquad 2\operatorname{Im} z,\ |z|^2 - 1\bigr)
   \end{aligned}
   $$
   이다. 셋째 좌표는 $1 - \dfrac{2}{|z|^2 + 1}$이다. 이 좌표가 $0$보다 작은 것, $0$인 것, $0$보다 큰 것은 각각 정확히 $|z| < 1$일 때, $|z| = 1$일 때, $|z| > 1$일 때이다.
3. (입체사영은 역이다)
   - (i) $x \ne e_3$이고 $z = (x_1 + x_2 i)/(1 - x_3)$이면 $\operatorname{Sph}(\jmath(z)) = x$이다. 입체사영은 $\mathbb{S}^2 - \{e_3\}$에서 $\mathbb{C}$로의 위상동형사상이고, 그 역함수의 $z$에서의 값은 $\operatorname{Sph}(\jmath(z))$이다.
   - (ii) (북극에서 나간 직선) $z$를 $\mathbb{R}^3$의 점 $p_z = (\operatorname{Re} z, \operatorname{Im} z, 0)$으로 나타내자. $x \ne e_3$일 때, $x = \operatorname{Sph}(\jmath(z))$인 것은 정확히 $x = e_3 + t(p_z - e_3)$인 실수 $t$가 있을 때이다. 이때 $t = 2/(|z|^2 + 1) = 1 - x_3$이다.
4. (켤레, 역수와 부호) $\operatorname{Sph}([v_1 : v_2]) = (x_1, x_2, x_3)$이면
   $$
   \begin{gathered}
   \operatorname{Sph}([\overline{v_1} : \overline{v_2}]) = (x_1, -x_2, x_3), \\
   \operatorname{Sph}([\overline{v_2} : \overline{v_1}]) = (x_1, x_2, -x_3), \\
   \operatorname{Sph}([v_2 : v_1]) = (x_1, -x_2, -x_3), \\
   \operatorname{Sph}([-\overline{v_2} : \overline{v_1}]) = -(x_1, x_2, x_3)
   \end{gathered}
   $$
   이다. $z \ne 0$이고 $[v_1 : v_2] = \jmath(z)$이면 왼쪽의 네 점은 차례로 $\jmath(\overline{z})$, $\jmath(1/\overline{z})$, $\jmath(1/z)$, $\jmath(-1/\overline{z})$이다.
:::

:::english
The extended complex plane $\mathbb{P}^1(\mathbb{C})$ with its metric $d_{\mathbb{P}}$, the function $\jmath : \mathbb{C} \to \mathbb{P}^1(\mathbb{C})$, the point at infinity $[1 : 0]$ and the function $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$ are those of the entry on the extended complex plane. That is, for $P = [v_1 : v_2]$,
$$
\begin{aligned}
&\operatorname{Sph}(P) = \frac{1}{|v_1|^2 + |v_2|^2}\,\bigl(2\operatorname{Re}(v_1\overline{v_2}), \\
&\qquad 2\operatorname{Im}(v_1\overline{v_2}),\ |v_1|^2 - |v_2|^2\bigr).
\end{aligned}
$$
The unit sphere $\mathbb{S}^2 \subseteq \mathbb{R}^3$ is that of its entry and carries the subspace metric of the Euclidean metric. Complex numbers, $\operatorname{Re}$ and $\operatorname{Im}$, the operations of the field $\mathbb{C}$ and the convention of writing real numbers in place of complex numbers, the conjugate and the modulus, and homeomorphisms are those of their entries. The point $e_3 = (0, 0, 1)$ of $\mathbb{S}^2$ is called the **north pole**.

**Stereographic projection.** If $x = (x_1, x_2, x_3) \in \mathbb{S}^2$ is not the north pole, then $x_3 < 1$. The function $\mathbb{S}^2 - \{e_3\} \to \mathbb{C}$ whose value at such $x$ is
$$
\frac{x_1 + x_2 i}{1 - x_3}
$$
is called the **stereographic projection**.

The following hold. Below, $z$ is a complex number and $x$ is a point of $\mathbb{S}^2$.

1. (Correspondence with the sphere) $\operatorname{Sph} : \mathbb{P}^1(\mathbb{C}) \to \mathbb{S}^2$ is bijective and a homeomorphism. The distance between two points is multiplied by $2$ when they are transferred by $\operatorname{Sph}$.
2. (Coordinate formula) We have $\operatorname{Sph}([1 : 0]) = e_3$ and
   $$
   \begin{aligned}
   &\operatorname{Sph}(\jmath(z)) = \frac{1}{|z|^2 + 1}\,\bigl(2\operatorname{Re} z, \\
   &\qquad 2\operatorname{Im} z,\ |z|^2 - 1\bigr).
   \end{aligned}
   $$
   The third coordinate is $1 - \dfrac{2}{|z|^2 + 1}$. This coordinate is less than $0$, equal to $0$, greater than $0$ exactly when $|z| < 1$, $|z| = 1$, $|z| > 1$ respectively.
3. (Stereographic projection is the inverse)
   - (i) If $x \ne e_3$ and $z = (x_1 + x_2 i)/(1 - x_3)$, then $\operatorname{Sph}(\jmath(z)) = x$. The stereographic projection is a homeomorphism from $\mathbb{S}^2 - \{e_3\}$ to $\mathbb{C}$, and the value of its inverse function at $z$ is $\operatorname{Sph}(\jmath(z))$.
   - (ii) (The line from the north pole) Represent $z$ by the point $p_z = (\operatorname{Re} z, \operatorname{Im} z, 0)$ of $\mathbb{R}^3$. For $x \ne e_3$, we have $x = \operatorname{Sph}(\jmath(z))$ exactly when there is a real number $t$ with $x = e_3 + t(p_z - e_3)$. In that case $t = 2/(|z|^2 + 1) = 1 - x_3$.
4. (Conjugates, reciprocals and signs) If $\operatorname{Sph}([v_1 : v_2]) = (x_1, x_2, x_3)$, then
   $$
   \begin{gathered}
   \operatorname{Sph}([\overline{v_1} : \overline{v_2}]) = (x_1, -x_2, x_3), \\
   \operatorname{Sph}([\overline{v_2} : \overline{v_1}]) = (x_1, x_2, -x_3), \\
   \operatorname{Sph}([v_2 : v_1]) = (x_1, -x_2, -x_3), \\
   \operatorname{Sph}([-\overline{v_2} : \overline{v_1}]) = -(x_1, x_2, x_3).
   \end{gathered}
   $$
   If $z \ne 0$ and $[v_1 : v_2] = \jmath(z)$, the four points on the left are $\jmath(\overline{z})$, $\jmath(1/\overline{z})$, $\jmath(1/z)$, $\jmath(-1/\overline{z})$ in this order.
:::

## 직관

단위구면의 북극에 전등을 달고, 적도를 지나는 평면을 바닥으로 삼아 봅시다. 구면의 점 $x$를 지나는 빛은 평면의 한 점에 닿고, 이 점이 입체사영의 값입니다. 적도는 그대로 단위원이 되고, 아래쪽 반구는 단위원의 안으로, 북극을 뺀 위쪽 반구는 바깥으로 갑니다.

$x$가 북극에 다가가면 빛이 평면과 거의 나란해져 닿는 점이 한없이 멀어집니다. 북극에 해당하는 점이 평면에는 없고, 그 자리를 채우는 것이 $[1 : 0]$입니다. 그래서 $\mathbb{P}^1(\mathbb{C})$는 구면과 같은 모양이고, 무한원점은 구면에서 보면 여느 점과 다르지 않습니다.

(4)는 이 대칭을 식으로 쓴 것입니다. 켤레를 취하는 것은 구면을 세로 평면에 비추는 것이고, $1/\overline{z}$로 보내는 것은 적도 평면에 비추어 위아래를 바꾸는 것입니다. 둘을 이어서 하면 $1/z$이고, 이것은 첫째 좌표축 둘레의 반 바퀴 회전입니다.

:::figure{name="stereographic-projection" alt="단위구면과 적도를 지나는 평면. 북극에서 나간 직선이 구면의 위쪽 반구에서 점 x를, 평면에서 점 p_z를 지난다. x를 지나는 수평한 원과 경선, 그리고 평면 위에 놓인 그 상이 함께 그려져 있다."}
북극 $e_3$에서 나간 직선이 구면과 만나는 점이 $x = \operatorname{Sph}(\jmath(z))$, 평면과 만나는 점이 $p_z$입니다. $|z|$를 $1$보다 작게 하면 $x$가 아래쪽 반구로 내려가고, 크게 하면 북극에 다가갑니다. 점선과 속이 빈 점은 구면에 가려지거나 구면 안에 있는 부분이고, 좌표는 반올림한 값입니다.
:::

## 증명

:::idea
$\operatorname{Sph}$가 거리를 $2$배로 한다는 것은 이미 안다. 그래서 단사이고, 상이 구면 전체라는 것만 보이면 된다. 북극이 아닌 점 $x$에서 입체사영의 값 $z$를 좌표식에 넣으면 $x$가 돌아온다.
:::

:::hint
$x \in \mathbb{S}^2$이면 $x_1^2 + x_2^2 = (1 - x_3)(1 + x_3)$이다. 그래서 $|z|^2 = (1 + x_3)/(1 - x_3)$이고 $|z|^2 + 1 = 2/(1 - x_3)$이다.
:::

:::proof
$x \in \mathbb{S}^2$이면 $x_3^2 \le 1$이고, $x_3 = 1$이면 $x_1^2 + x_2^2 = 0$이므로 $x = e_3$이다. 따라서 $x \ne e_3$이면 $x_3 < 1$이고 입체사영의 식은 뜻이 있다.

**(2)** 정의의 식에 $(v_1, v_2) = (1, 0)$과 $(z, 1)$을 넣는다. 셋째 좌표는 $(|z|^2 - 1)/(|z|^2 + 1) = 1 - 2/(|z|^2 + 1)$이고, 분모가 양수이므로 부호는 $|z|^2 - 1$의 부호이다. $0 \le |z|$이므로 $|z|^2 < 1$은 $|z| < 1$과 같고 나머지도 같다.

**(3)의 (i)의 첫 문장.** $x \ne e_3$이고 $z = (x_1 + x_2 i)/(1 - x_3)$이라 하자. $x_1^2 + x_2^2 = 1 - x_3^2$이므로
$$
|z|^2 = \frac{1 - x_3^2}{(1 - x_3)^2} = \frac{1 + x_3}{1 - x_3}
$$
이고 $|z|^2 + 1 = 2/(1 - x_3)$이다. (2)에 의해 $\operatorname{Sph}(\jmath(z))$의 첫째 좌표는 $(1 - x_3)\operatorname{Re} z = x_1$, 둘째 좌표는 $(1 - x_3)\operatorname{Im} z = x_2$, 셋째 좌표는 $1 - (1 - x_3) = x_3$이다.

**(1)** 거리에 관한 문장은 [[extended-complex-plane|확장된 복소평면]]의 (1)이다. $\operatorname{Sph}(P) = \operatorname{Sph}(Q)$이면 $d_{\mathbb{P}}(P, Q) = 0$이고, 같은 항목의 (2)에 의해 $P = Q$이다. (2)와 방금 보인 것에 의해 $\mathbb{S}^2$의 모든 점은 $\operatorname{Sph}$의 값이다. 따라서 $\operatorname{Sph}$는 전단사이다. 거리가 $2$배가 되므로 [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)에서 $\operatorname{Sph}$에는 $\delta = \varepsilon/2$를, 역함수에는 $\delta = 2\varepsilon$을 쓰면 둘 다 연속이다. $\mathbb{S}^2$의 부분공간 거리가 정하는 위상은 [[metric-subspace-topology]]의 (1)에 의해 부분공간 위상과 같다.

**(3)** (i) $\jmath$는 $\mathbb{C}$에서 $\mathbb{P}^1(\mathbb{C}) - \{[1 : 0]\}$로의 위상동형사상이다(확장된 복소평면의 (4)). $\operatorname{Sph}([1 : 0]) = e_3$이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)에 의해 $\operatorname{Sph}$를 제한한 것은 이 집합에서 $\mathbb{S}^2 - \{e_3\}$로의 위상동형사상이다. 따라서 $z$에서의 값이 $\operatorname{Sph}(\jmath(z))$인 함수는 $\mathbb{C}$에서 $\mathbb{S}^2 - \{e_3\}$로의 위상동형사상이고, 첫 문장에 의해 입체사영은 그 역함수이다.

(ii) $e_3 + t(p_z - e_3) = (t\operatorname{Re} z, t\operatorname{Im} z, 1 - t)$이다. $t = 2/(|z|^2 + 1)$이면 이 점은 (2)에 의해 $\operatorname{Sph}(\jmath(z))$이다. 거꾸로 $x \ne e_3$이 $\mathbb{S}^2$의 점이고 실수 $t$에 대하여 이 꼴이라 하자. $x \ne e_3$이므로 $t \ne 0$이고, $\lVert x \rVert = 1$에서
$$
t^2|z|^2 + (1 - t)^2 = 1
$$
이다. 정리하면 $t\bigl(t(|z|^2 + 1) - 2\bigr) = 0$이므로 $t = 2/(|z|^2 + 1)$이고 $x = \operatorname{Sph}(\jmath(z))$이다. 셋째 좌표에서 $t = 1 - x_3$이다.

**(4)** $u = v_1\overline{v_2}$로 두자. 네 점의 대표에서 (첫째 좌표)와 (둘째 좌표의 켤레)의 곱은 차례로 $\overline{v_1}v_2 = \overline{u}$, $\overline{v_2}v_1 = u$, $v_2\overline{v_1} = \overline{u}$, $-\overline{v_2}v_1 = -u$이다. 절댓값의 제곱의 차는 첫째에서 $|v_1|^2 - |v_2|^2$이고 나머지 셋에서는 $|v_2|^2 - |v_1|^2$이다. 제곱의 합은 모두 $|v_1|^2 + |v_2|^2$이다. 이것을 정의의 식에 넣으면 네 등식을 얻는다. $v = (z, 1)$이고 $z \ne 0$이면 네 점은 $[\overline{z} : 1]$, $[1 : \overline{z}] = [1/\overline{z} : 1]$, $[1 : z] = [1/z : 1]$, $[-1 : \overline{z}] = [-1/\overline{z} : 1]$이다.
:::

## 예시와 반례

:::example[구면의 여섯 점]
좌표축이 구면과 만나는 여섯 점은 다음 점에 대응합니다.

- $(1, 0, 0)$과 $(-1, 0, 0)$은 $\jmath(1)$과 $\jmath(-1)$
- $(0, 1, 0)$과 $(0, -1, 0)$은 $\jmath(i)$와 $\jmath(-i)$
- $(0, 0, -1)$은 $\jmath(0)$, $(0, 0, 1)$은 $[1 : 0]$

마주 보는 두 점의 대응은 (4)의 마지막 등식과 맞습니다. $-1/\overline{i} = -1/(-i) = 1/i = -i$입니다. 축 위에 있지 않은 점으로는 $z = 1 + i$가 있습니다. $|z|^2 = 2$이므로 $\operatorname{Sph}(\jmath(1 + i)) = \bigl(\tfrac{2}{3}, \tfrac{2}{3}, \tfrac{1}{3}\bigr)$입니다.
:::

:::example[위도를 뒤집기]
중심이 $0$이고 반지름이 $r > 0$인 원 $|z| = r$은 (2)에 의해 구면에서 셋째 좌표가 $(r^2 - 1)/(r^2 + 1)$인 수평한 원에 대응합니다. $r = 2$이면 높이가 $3/5$이고 $r = 1/2$이면 $-3/5$입니다. $z$를 $1/\overline{z}$로 보내면 두 원이 맞바뀌고, (4)에 의해 이것은 구면을 적도 평면에 비춘 것입니다.
:::

:::counterexample[원의 중심은 옮겨지지 않는다]
$1$과 $3$은 $2$에서 같은 거리에 있습니다. 구면에서는 그렇지 않습니다. 확장된 복소평면의 (3)으로 계산하면
$$
\begin{aligned}
d_{\mathbb{P}}(\jmath(2), \jmath(1))^2 &= \frac{1}{5 \cdot 2} = \frac{1}{10}, \\
d_{\mathbb{P}}(\jmath(2), \jmath(3))^2 &= \frac{1}{5 \cdot 10} = \frac{1}{50}
\end{aligned}
$$
입니다. 중심이 $2$이고 반지름이 $1$인 원의 점들을 구면으로 옮겨도, $2$를 옮긴 점은 그 점들에서 같은 거리에 있지 않습니다.
:::

## 확인 질문

:::check[남극 $(0, 0, -1)$에서 나간 직선으로 하면 어떤 함수가 됩니까?]
$x \in \mathbb{S}^2$가 남극이 아니면, 남극과 $x$를 잇는 직선은 평면의 점 $(x_1 + x_2 i)/(1 + x_3)$에서 $x_3 = 0$인 평면과 만납니다. $x = \operatorname{Sph}(\jmath(z))$이고 $z \ne 0$이면 $1 + x_3 = 2|z|^2/(|z|^2 + 1)$이므로 이 점은 $z/|z|^2 = 1/\overline{z}$입니다. 셋째 좌표의 부호를 바꾼 뒤 북극에서 사영한 것과 같으므로 (4)의 둘째 등식과 맞습니다.
:::

:::check[실수축은 구면의 어디로 갑니까?]
$\operatorname{Im} z = 0$인 것은 (2)에 의해 정확히 $x_2 = 0$일 때입니다. 그래서 실수 $t$의 점 $\jmath(t)$ 전체와 $[1 : 0]$을 합한 것은 구면이 평면 $x_2 = 0$과 만나는 큰 원에 대응합니다. 평면에서는 양쪽으로 끝없이 뻗은 직선이 구면에서는 북극에서 이어져 한 바퀴를 돕니다.
:::
