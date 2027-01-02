---
title: 상자의 단면과 경계 자취
title_en: Slices and Boundary Trace on a Box
aliases: [상자의 경계 자취, 자취 작용소, 면 위의 자취, 단면 작용소, trace operator on a box, boundary trace, slices of Sobolev functions]
kind: theorem
field: partial-differential-equations
msc: ["46E35"]
level: undergrad
summary: "상자 위의 𝐇¹ 의 원소에는 좌표 하나를 고정한 단면이 한 차원 낮은 상자의 𝐋² 의 원소로 정해진다. 단면은 고정한 좌표에 대하여 연속이고, 양 끝 면의 단면이 경계 자취이다. 경계항이 있는 부분적분의 식이 경계 자취로 성립한다. 𝐋² 의 원소만으로는 이런 단면을 정할 수 없다."
requires: [interior-and-closure, l2-space-of-an-open-set, weak-derivative, sobolev-space-h1, smooth-map-on-a-subset, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1-zero, product-and-change-of-variables-in-h1, change-of-variables-in-l2, local-approximation-in-h1, cauchy-schwarz-inequality, iterated-integrals-on-open-sets, change-of-variables-on-open-sets, extension-from-a-dense-subspace, mollification-in-l2, weak-derivatives-of-classical-functions]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "Theorem 2.5 (p.17)"
    checked: original
    note: "출처는 매끄러운 경계를 갖는 열린집합이나 다각형에서 경계 자취가 유계 작용소라는 것을 일반적인 지수로 증명 없이 적는다. 이 항목은 상자와 지수 2 만 다루고, 상수를 변의 길이로 적으며, 안쪽의 단면까지 함께 정한다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.1절, (S5), (S6) (p.5)"
    checked: original
    note: "립시츠 영역에서 경계 자취가 있다는 것과 경계까지 매끄러운 함수가 조밀하다는 것을 증명 없이 적는다. 상자에서의 (S6)이 (1)이다."
  - ref: dionne-partial-differential-equations
    loc: "Trace Operators 절, sobolev.tex:3708 의 명제"
    checked: original
    note: "경계가 C² 인 유계 열린집합에서 연속미분가능한 함수의 경계값의 노름을 𝐇¹ 노름으로 누른다. 이 항목의 (2)는 상자의 면에서 같은 일을 하되, 경계에 수직인 좌표로 한 번 적분하여 상수를 셈한다."
  - ref: laugesen-spectral-theory-pde
    loc: "Chapter 5, Robin Laplacian, 식 (5.2) (p.36)"
    checked: original
    note: "립시츠 영역에서 경계 자취가 유계 작용소라는 것, 폐포까지 연속인 함수에서는 경계값과 같다는 것, 𝐇¹₀ 의 원소에서는 0 이라는 것을 다른 책을 인용하여 적는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n \ge 2$이고 $Q = \{x \in \mathbb{R}^n : \text{모든 } i\text{에서 } a_i < x_i < b_i\}$라 하자($a_i < b_i$). $\overline{Q}$는 [[interior-and-closure|폐포]]이다. $\mathbf{L}^2(Q)$와 $J_Q$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathsf{D}_j$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(Q)$와 그 노름은 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다. $\overline{Q}$를 포함하는 열린집합에서 [[smooth-map-on-a-subset|매끄러운]] 함수를 $\overline{Q}$로 제한한 것 전체의 집합을 $C^\infty(\overline{Q})$로 쓴다. 연속함수 $f : \overline{Q} \to \mathbb{R}$를 $Q$로 제한한 함수가 주는 원소도 $J_Qf$로 쓴다.

$j \in \{1, \dots, n\}$을 고정하고 $a = a_j$, $b = b_j$, $\ell = b - a$로 쓴다. $Q$에서 $j$번째 좌표를 뺀 열린 상자를 $Q' \subseteq \mathbb{R}^{n-1}$이라 한다. 실수 $t$와 $y \in \mathbb{R}^{n-1}$에 대하여 $j$번째 좌표가 $t$이고 나머지 좌표가 차례로 $y_1, \dots, y_{n-1}$인 $\mathbb{R}^n$의 점을 $(t; y)_j$로 쓴다.

1. (조밀성) $\{J_Qf : f \in C^\infty(\overline{Q})\}$는 $\mathbf{H}^1(Q)$에서 조밀하다.
2. (단면) $t \in [a, b]$마다, 모든 $f \in C^\infty(\overline{Q})$에서
   $$
   \mathsf{s}^j_t(J_Qf) = J_{Q'}\bigl(f((t; \cdot)_j)\bigr)
   $$
   인 연속 사상 $\mathsf{s}^j_t : \mathbf{H}^1(Q) \to \mathbf{L}^2(Q')$이 정확히 하나 있다. $\mathsf{s}^j_t$는 선형이고, 모든 $u \in \mathbf{H}^1(Q)$와 $s, t \in [a, b]$에서
   $$
   \begin{gathered}
   \lVert \mathsf{s}^j_tu \rVert \le \ell^{-1/2}\lVert u \rVert + \ell^{1/2}\lVert \mathsf{D}_ju \rVert, \\
   \lVert \mathsf{s}^j_tu - \mathsf{s}^j_su \rVert \le |t - s|^{1/2}\lVert \mathsf{D}_ju \rVert
   \end{gathered}
   $$
   이다. $\mathsf{s}^j_tu$를 $u$의 $x_j = t$에서의 **단면**이라 하고, $\mathsf{s}^j_au$와 $\mathsf{s}^j_bu$를 면 $x_j = a$와 $x_j = b$에서의 **경계 자취**(boundary trace)라 한다.
3. (부분적분) 모든 $u, v \in \mathbf{H}^1(Q)$에서
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = \langle \mathsf{s}^j_bu, \mathsf{s}^j_bv \rangle - \langle \mathsf{s}^j_au, \mathsf{s}^j_av \rangle
   \end{aligned}
   $$
   이다.
4. (단면으로 적분하기) 모든 $u, v \in \mathbf{H}^1(Q)$에서 $t$의 함수 $\langle \mathsf{s}^j_tu, \mathsf{s}^j_tv \rangle$는 $[a, b]$에서 연속이고
   $$
   \langle u, v \rangle = \int_a^b\langle \mathsf{s}^j_tu, \mathsf{s}^j_tv \rangle\,dt
   $$
   이다.
5. (이미 아는 함수) $f : \overline{Q} \to \mathbb{R}$가 연속이고 $J_Qf \in \mathbf{H}^1(Q)$이면, $f$가 매끄럽지 않아도 모든 $t \in [a, b]$에서 $\mathsf{s}^j_t(J_Qf) = J_{Q'}(f((t; \cdot)_j))$이다.
6. (곱과 자르기) $u \in \mathbf{H}^1(Q)$라 하자.
   - (i) $\eta \in C^\infty(\overline{Q})$이고 $\eta_t = \eta((t; \cdot)_j)$이면 $\mathsf{s}^j_t(\mathsf{M}_\eta u) = \mathsf{M}_{\eta_t}(\mathsf{s}^j_tu)$이다. $\mathsf{M}_\eta$는 [[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]이다.
   - (ii) $a \le a' < b' \le b$이고 $P = \{x \in Q : a' < x_j < b'\}$이면, $a' \le t \le b'$인 모든 $t$에서 $u$의 단면 $\mathsf{s}^j_tu$는 $\mathbf{H}^1(P)$의 원소 $\operatorname{res}_Pu$의 $x_j = t$에서의 단면과 같다.
   - (iii) $u \in \mathbf{H}^1_0(Q)$이면 $\mathsf{s}^j_au = 0$이고 $\mathsf{s}^j_bu = 0$이다. $\mathbf{H}^1_0(Q)$는 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]이다.
7. ($\mathbf{L}^2$에서는 안 된다) $t \in [a, b]$라 하자. 모든 $f \in C^\infty(\overline{Q})$에서 $\lVert J_{Q'}(f((t; \cdot)_j)) \rVert \le C\lVert J_Qf \rVert$인 실수 $C$는 없다. 따라서 (2)의 첫째 식을 만족하는 연속 사상 $\mathbf{L}^2(Q) \to \mathbf{L}^2(Q')$은 없다.
:::

:::english
Let $n \ge 2$ and $Q = \{x \in \mathbb{R}^n : a_i < x_i < b_i \text{ for every } i\}$ with $a_i < b_i$. Let $C^\infty(\overline{Q})$ be the set of restrictions to $\overline{Q}$ of functions smooth on an open set containing $\overline{Q}$. For continuous $f : \overline{Q} \to \mathbb{R}$ write $J_Qf$ also for the element given by the restriction of $f$ to $Q$.

Fix $j \in \{1, \dots, n\}$ and write $a = a_j$, $b = b_j$, $\ell = b - a$. Let $Q' \subseteq \mathbb{R}^{n-1}$ be the open box obtained from $Q$ by deleting the $j$-th coordinate, and for real $t$ and $y \in \mathbb{R}^{n-1}$ let $(t; y)_j$ be the point of $\mathbb{R}^n$ whose $j$-th coordinate is $t$ and whose remaining coordinates are $y_1, \dots, y_{n-1}$ in order.

1. (Density) $\{J_Qf : f \in C^\infty(\overline{Q})\}$ is dense in $\mathbf{H}^1(Q)$.
2. (Slices) For each $t \in [a, b]$ there is exactly one continuous map $\mathsf{s}^j_t : \mathbf{H}^1(Q) \to \mathbf{L}^2(Q')$ with
   $$
   \mathsf{s}^j_t(J_Qf) = J_{Q'}\bigl(f((t; \cdot)_j)\bigr)
   $$
   for every $f \in C^\infty(\overline{Q})$. It is linear, and for all $u \in \mathbf{H}^1(Q)$ and $s, t \in [a, b]$
   $$
   \begin{gathered}
   \lVert \mathsf{s}^j_tu \rVert \le \ell^{-1/2}\lVert u \rVert + \ell^{1/2}\lVert \mathsf{D}_ju \rVert, \\
   \lVert \mathsf{s}^j_tu - \mathsf{s}^j_su \rVert \le |t - s|^{1/2}\lVert \mathsf{D}_ju \rVert.
   \end{gathered}
   $$
   Call $\mathsf{s}^j_tu$ the **slice** of $u$ at $x_j = t$, and $\mathsf{s}^j_au$, $\mathsf{s}^j_bu$ the **boundary traces** of $u$ on the faces $x_j = a$ and $x_j = b$.
3. (Integration by parts) For all $u, v \in \mathbf{H}^1(Q)$
   $$
   \begin{aligned}
   &\langle \mathsf{D}_ju, v \rangle + \langle u, \mathsf{D}_jv \rangle \\
   &\quad = \langle \mathsf{s}^j_bu, \mathsf{s}^j_bv \rangle - \langle \mathsf{s}^j_au, \mathsf{s}^j_av \rangle.
   \end{aligned}
   $$
4. (Integrating by slices) For all $u, v \in \mathbf{H}^1(Q)$ the function $\langle \mathsf{s}^j_tu, \mathsf{s}^j_tv \rangle$ of $t$ is continuous on $[a, b]$ and
   $$
   \langle u, v \rangle = \int_a^b\langle \mathsf{s}^j_tu, \mathsf{s}^j_tv \rangle\,dt.
   $$
5. (Known functions) If $f : \overline{Q} \to \mathbb{R}$ is continuous and $J_Qf \in \mathbf{H}^1(Q)$, then $\mathsf{s}^j_t(J_Qf) = J_{Q'}(f((t; \cdot)_j))$ for every $t \in [a, b]$, even if $f$ is not smooth.
6. (Products and cutting) Let $u \in \mathbf{H}^1(Q)$.
   - (i) If $\eta \in C^\infty(\overline{Q})$ and $\eta_t = \eta((t; \cdot)_j)$, then $\mathsf{s}^j_t(\mathsf{M}_\eta u) = \mathsf{M}_{\eta_t}(\mathsf{s}^j_tu)$.
   - (ii) If $a \le a' < b' \le b$ and $P = \{x \in Q : a' < x_j < b'\}$, then for $a' \le t \le b'$ the slice $\mathsf{s}^j_tu$ equals the slice at $x_j = t$ of the element $\operatorname{res}_Pu$ of $\mathbf{H}^1(P)$.
   - (iii) If $u \in \mathbf{H}^1_0(Q)$, then $\mathsf{s}^j_au = 0$ and $\mathsf{s}^j_bu = 0$.
7. (Not on $\mathbf{L}^2$) Let $t \in [a, b]$. There is no real $C$ with $\lVert J_{Q'}(f((t; \cdot)_j)) \rVert \le C\lVert J_Qf \rVert$ for every $f \in C^\infty(\overline{Q})$. Hence no continuous map $\mathbf{L}^2(Q) \to \mathbf{L}^2(Q')$ satisfies the first formula in (2).
:::

## 직관

$\mathbf{L}^2$의 원소는 부피가 $0$인 집합에서의 값을 기억하지 않습니다. 상자의 면은 부피가 $0$이므로 "면 위의 값"은 처음부터 뜻이 없는 말처럼 보입니다. 그런데 기울기까지 제곱적분가능하면 사정이 달라집니다.

면과 나란한 얇은 판들을 떠올려 봅시다. 이웃한 두 판에 나타나는 무늬의 차이는 그 사이를 지나며 기울기를 적분한 것입니다. 두 판의 거리가 $|t - s|$이면 차이의 크기는 $|t - s|^{1/2}$에 기울기의 크기를 곱한 것을 넘지 못합니다. 그래서 판을 면 쪽으로 옮기면 무늬가 하나로 모이고, 그 극한이 경계 자취입니다.

경계 자취는 면의 점마다의 값이 아니라 면 위의 $\mathbf{L}^2$의 원소입니다. 한 점에서의 값을 읽는 것은 아닙니다. 차원을 하나만 낮추었기 때문에 가능한 일입니다.

(3)은 미적분에서 쓰던 부분적분의 식과 모양이 같습니다. 경계에서 $0$인 원소에서는 오른쪽이 사라지고, 일반 원소에서는 두 면에서 드나드는 양이 남습니다.

## 증명

:::idea
먼저 경계까지 매끄러운 함수가 조밀하다는 것을 보입니다. 상자의 중심에서 원소를 조금 늘이면 더 큰 상자 위의 원소가 되고, 그것을 매끄럽게 하면 됩니다. 매끄러운 함수에서는 한 변수의 미적분으로 어림하고 적분한 뒤, 조밀성으로 모든 원소에 넓힙니다.
:::

:::hint
$T(x) = c + s(x - c)$이고 $s$가 $1$보다 조금 작으면 $T$는 $Q$보다 큰 상자를 $Q$로 보냅니다.
:::

:::hint
(5)에서는 $\eta(t)\psi(y)$ 꼴의 시험함수와의 내적을 (4)로 셈하여 비교하십시오.
:::

:::proof
**1의 증명.** $u \in \mathbf{H}^1(Q)$라 하고 $c$를 $Q$의 중심이라 하자. $\frac12 < s < 1$에 대하여 $T_s(x) = c + s(x - c)$, $Q_s = \{x : T_s(x) \in Q\}$로 둔다. $Q_s$는 $\overline{Q}$를 포함하는 열린 상자이다. 당김 $u_s = T_s^*u$는 $\mathbf{H}^1(Q_s)$의 원소이고 $\mathsf{D}_iu_s = s\,T_s^*(\mathsf{D}_iu)$이다([[product-and-change-of-variables-in-h1|약한 도함수의 곱과 변수변환]]의 (4)의 (ii)). $w \in \mathbf{L}^2(Q)$이고 $\widetilde{w} = \operatorname{ext}_{\mathbb{R}^n}w$이면 [[change-of-variables-in-l2|𝐋² 에서의 변수변환]]의 (2)의 (iv)에 의해 $\operatorname{res}_Q(T_s^*w)$는 $T_s$를 $\mathbb{R}^n$의 사상으로 본 당김 $T_s^*\widetilde{w}$의 $Q$로의 제한이고, 그 (4)에 의해 $s \to 1$일 때 $\widetilde{w}$의 제한, 곧 $w$로 수렴한다. 이것을 $u$와 모든 $\mathsf{D}_iu$에 쓰면 $\operatorname{res}_Qu_s$는 $\mathbf{H}^1(Q)$에서 $u$로 수렴한다. $s$를 고정하면 $\overline{Q}$는 $Q_s$에 포함되는 콤팩트 집합이므로 [[local-approximation-in-h1|매끄러운 함수로 하는 안쪽 어림]]의 (2)의 (i)에 의해, 작은 $\varepsilon$에서 $u_s^{[\varepsilon]}$은 $\overline{Q}$를 포함하는 열린집합에서 매끄럽고 $\varepsilon \to 0$일 때 $J_Q(u_s^{[\varepsilon]})$은 $\mathbf{H}^1(Q)$에서 $\operatorname{res}_Qu_s$로 수렴한다.

**2의 증명.** $f \in C^\infty(\overline{Q})$라 하고 $f_t(y) = f((t; y)_j)$로 쓴다. $y \in Q'$과 $s, t \in [a, b]$에서 미적분의 기본정리와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
&(f_t(y) - f_s(y))^2 \\
&\quad \le |t - s|\int_a^b(\partial_jf((\tau; y)_j))^2\,d\tau
\end{aligned}
$$
이다. $y$에 대하여 적분하면 $\lVert J_{Q'}f_t - J_{Q'}f_s \rVert \le |t - s|^{1/2}\lVert J_Q\partial_jf \rVert$이다. 반복적분은 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (2)와 [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)에 의한 좌표의 순서 바꾸기이다. 따라서 $\lVert J_{Q'}f_t \rVert \le \lVert J_{Q'}f_s \rVert + \ell^{1/2}\lVert J_Q\partial_jf \rVert$이고, $s$에 대하여 $[a, b]$에서 평균하면
$$
\begin{aligned}
\lVert J_{Q'}f_t \rVert &\le \frac1\ell\int_a^b\lVert J_{Q'}f_s \rVert\,ds \\
&\quad + \ell^{1/2}\lVert J_Q\partial_jf \rVert \\
&\le \ell^{-1/2}\lVert J_Qf \rVert \\
&\quad + \ell^{1/2}\lVert J_Q\partial_jf \rVert
\end{aligned}
$$
이다. 마지막은 코시–슈바르츠 부등식이다. [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 (2)의 (iii)에 의해 $J_Qf$는 $Q$에서의 $f$를 정하고, 따라서 연속인 $f$를 $\overline{Q}$에서 정하므로, $J_Qf$를 $J_{Q'}f_t$로 보내는 사상이 잘 정해지고 선형이며 $\mathbf{H}^1(Q)$의 노름에 대하여 유계이다. (1)과 [[extension-from-a-dense-subspace|조밀한 부분집합에서의 연장]]의 (4)에 의해 이것은 정확히 하나의 연속 사상 $\mathsf{s}^j_t$로 늘어나고, 두 부등식은 극한에서 유지된다.

**3의 증명.** $u = J_Qf$, $v = J_Qg$($f, g \in C^\infty(\overline{Q})$)이면 $\partial_j(fg)$를 $j$번째 좌표로 먼저 적분하여 식을 얻는다. 양변은 $u$와 $v$에 대하여 $\mathbf{H}^1(Q)$의 노름으로 연속이므로 (1)에서 모든 $u$, $v$로 넓어진다.

**4의 증명.** (2)의 둘째 부등식에 의해 $\mathsf{s}^j_tu$와 $\mathsf{s}^j_tv$는 $t$에 대하여 연속이므로 내적도 연속이다. $C^\infty(\overline{Q})$의 함수에서는 반복적분의 식이다. 양변은 $\mathbf{H}^1(Q)$의 노름으로 연속이므로($t$에 따르지 않는 어림 (2)에 의해) 모든 $u$, $v$에서 성립한다.

**5의 증명.** $u = J_Qf$라 하자. $\eta \in C_c^\infty((a, b))$, $\psi \in C_c^\infty(Q')$이고 $g((t; y)_j) = \eta(t)\psi(y)$라 하자. $g \in C^\infty(\overline{Q})$로 볼 수 있고 $\mathsf{s}^j_t(J_Qg) = \eta(t)J_{Q'}\psi$이므로 (4)에 의해
$$
\langle u, J_Qg \rangle = \int_a^b\eta(t)\langle \mathsf{s}^j_tu, J_{Q'}\psi \rangle\,dt
$$
이다. 한편 반복적분으로 왼쪽은 $\int_a^b\eta(t)\bigl(\int_{Q'}f((t; y)_j)\psi(y)\,dy\bigr)dt$이다. $\eta$는 아무 것이나 되고 괄호 안의 함수와 $\langle \mathsf{s}^j_tu, J_{Q'}\psi \rangle$는 $t$에 대하여 $[a, b]$에서 연속이므로, 모든 $t \in [a, b]$에서
$$
\langle \mathsf{s}^j_tu, J_{Q'}\psi \rangle = \langle J_{Q'}f_t, J_{Q'}\psi \rangle
$$
이다. $\psi$가 아무 매끄러운 시험함수이므로 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $\mathsf{s}^j_tu = J_{Q'}f_t$이다.

**6의 증명.** (i) $u = J_Qf$, $f \in C^\infty(\overline{Q})$이면 정의에서 나오고, $\mathsf{M}_\eta$는 $\mathbf{H}^1(Q)$에서 연속이므로(약한 도함수의 곱과 변수변환의 (1)) 조밀성으로 넓어진다. (ii) $f \in C^\infty(\overline{Q})$이면 $f$를 $\overline{P}$로 제한한 것은 $C^\infty(\overline{P})$의 원소이므로 $u = J_Qf$에서 성립하고, $\operatorname{res}_P$는 $\mathbf{H}^1(Q)$에서 $\mathbf{H}^1(P)$로 연속이므로 모든 $u$로 넓어진다. (iii) $\varphi \in C_c^\infty(Q)$를 $0$으로 늘인 것은 $C^\infty(\overline{Q})$의 원소이고 면 위에서 $0$이다. $\mathbf{H}^1_0(Q)$는 이런 $J_Q\varphi$ 전체의 폐포이고 $\mathsf{s}^j_a$, $\mathsf{s}^j_b$는 연속이다.

**7의 증명.** 자연수 $m$에 대하여 $f_m(x) = \exp(-m(x_j - t)^2)$으로 둔다. $f_m$은 매끄럽고 $x_j = t$에서 $1$이므로 $\lVert J_{Q'}f_m((t; \cdot)_j) \rVert^2 = \operatorname{vol}(Q')$이다. 한편 $\delta > 0$마다 $|x_j - t| \ge \delta$에서 $f_m^2 \le \exp(-2m\delta^2)$이므로 $\lVert J_Qf_m \rVert^2 \le \operatorname{vol}(Q')(2\delta + \ell\exp(-2m\delta^2))$이고, 이것은 $\delta$를 작게, 그다음 $m$을 크게 잡으면 얼마든지 작아진다. 연속인 선형사상은 유계이고, 첫째 식을 만족하는 연속 사상은 조밀한 부분공간에서 선형이므로 선형이어서 마지막 문장이 나온다.
:::

## 예시와 반례

:::example[곱으로 된 함수]
$Q = (0, 1) \times (0, 1)$이고 $f(x) = x_1x_2$라 합시다. $\mathsf{s}^1_t(J_Qf)$는 $y$에서의 값이 $ty$인 함수가 주는 $\mathbf{L}^2((0, 1))$의 원소이고 노름은 $t/\sqrt3$입니다. 면 $x_1 = 0$의 경계 자취는 $0$, 면 $x_1 = 1$의 경계 자취는 $y$가 주는 원소입니다. (4)의 오른쪽은 $\int_0^1\frac{t^2}{3}\,dt = \frac19$이고 $\int_Qf^2 = \frac19$과 같습니다.
:::

:::example[부분적분의 확인]
같은 $f$에서 $u = v = J_Qf$로 두면 (3)의 왼쪽은 $2\int_Qx_2 \cdot x_1x_2 = 2 \cdot \frac12 \cdot \frac13 = \frac13$입니다. 오른쪽은 $\lVert \mathsf{s}^1_1u \rVert^2 - \lVert \mathsf{s}^1_0u \rVert^2 = \frac13$입니다.
:::

:::counterexample[정사각형의 절반에서만 1 인 함수]
$Q = (0, 1) \times (0, 1)$에서 $x_1 > \frac12$이면 $1$, 그 밖에서 $0$인 함수가 주는 원소를 $w$라 합시다. $w \in \mathbf{L}^2(Q)$이지만 $\mathsf{D}_1w$가 없으므로 $w \notin \mathbf{H}^1(Q)$입니다. $x_1 = t$에 놓인 무늬는 $t < \frac12$에서 $0$, $t > \frac12$에서 $1$이고, $t$가 $\frac12$을 지날 때 뜁니다. (2)의 둘째 부등식과 같은 연속성은 $\mathbf{H}^1(Q)$의 원소여서 생기는 것입니다.
:::

## 확인 질문

:::check[3차원 상자에서 좌표 둘을 고정한 직선 위의 단면도 같은 방법으로 정할 수 있는가?]
정할 수 없습니다. 원점을 중심으로 하는 상자를 생각합시다. 셋째 축까지의 거리 $\rho = (x_1^2 + x_2^2)^{1/2}$로 적은 로그 잘라내기 $\chi_\delta(x_1, x_2)$([[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (5))는 $x_1 = x_2 = 0$인 직선 위에서 늘 $1$입니다. 그런데 $\mathbf{H}^1$의 노름은 $\delta \to 0$일 때 $0$으로 갑니다. 직선 위의 크기를 $\mathbf{H}^1$의 노름으로 누르는 상수가 없습니다.
:::

:::check[안쪽의 단면도 경계 자취로 볼 수 있는가?]
볼 수 있습니다. $a < t < b$이면 (6)의 (ii)에서 $a' = a$, $b' = t$로 두어, $\mathsf{s}^j_tu$는 잘라 낸 상자 $\{x \in Q : x_j < t\}$의 면 $x_j = t$에서의 경계 자취입니다. 반대쪽 상자에서 보아도 같은 원소입니다.
:::
