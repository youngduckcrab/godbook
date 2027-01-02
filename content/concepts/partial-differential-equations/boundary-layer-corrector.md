---
title: 벽 가까이의 보정장
title_en: Boundary Layer Corrector
aliases: [보정장, 카토의 보정장, 층에서의 하디 부등식, 벽의 얇은 층, Kato corrector, Hardy inequality in a boundary layer]
kind: theorem
field: partial-differential-equations
msc: ["35Q30", "76D10", "35B25"]
level: grad
summary: "벽을 따라 미끄러지는 평면의 흐름에서 벽 가까이의 얇은 층에만 사는 발산이 없는 벡터장을 빼서 벽에서 0 인 흐름으로 바꾼다. 그 벡터장과 그 기울기의 크기를 층의 두께로 나타낸 어림을 증명하고, 벽에서 0 인 함수는 얇은 층에서 작다는 하디 꼴의 부등식을 증명한다."
requires:
  - bounded-domain-with-smooth-boundary
  - surface-integral-on-a-smooth-boundary
  - divergence-theorem-on-smooth-domains
  - distance-to-a-set
  - connected-space
  - smooth-bump-functions
  - sobolev-space-h1-zero
  - restriction-and-zero-extension-in-l2
  - vanishing-boundary-values-criterion
  - divergence-and-the-inf-sup-condition
  - solenoidal-spaces
  - characterization-of-solenoidal-spaces
  - hilbert-space-valued-functions-of-time
  - leibniz-integral-rule
  - parallel-flow-method
proof: full
sources:
  - ref: maekawa-mazzucato-inviscid-limit
    loc: "정리 3.7 과 그 앞뒤의 설명 (p.18), §3.2 의 대칭인 흐름의 설명 (pp.20–21)"
    checked: original
    note: "출처는 벽 가까이의 두께가 점성에 비례하는 띠에서의 소산으로 수렴을 판정하는 카토의 정리를 적는다. pp.20–21 에서는 원판에서 원을 따라 도는 흐름을 들고, 관을 지나는 흐름에서 경계 근처에만 받침이 있는 자름 함수를 보정장에 곱해 안쪽 어림을 만든다. 예 '원판에서 통째로 도는 흐름'은 앞의 흐름에 들고, 자름 함수로 층을 가르는 발상은 이 항목의 보정장과 같다. 이 항목은 카토의 판정의 증명에 쓸 벡터장과 부등식을 준비한다. 진술과 증명은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^2$는 [[connected-space|연결]]이고 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이며, $g : \mathbb{R}^2 \to \mathbb{R}$는 그 정의함수이다. 곧 $\Omega = \{g > 0\}$이고 $\partial\Omega = \{g = 0\}$이며 $\partial\Omega$에서 $\operatorname{grad} g \ne 0$이다. $H$와 $V$는 [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 틀 (D)의 것, $\operatorname{res}$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\operatorname{dist}$는 [[distance-to-a-set|점과 집합 사이의 거리]]의 것이다. 함수 $\psi$에 대하여 $\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi)$로 쓴다. $\psi$가 두 번 연속미분가능하면 이것은 [[parallel-flow-method|흐름 함수]]가 $\psi$인 흐름이고 발산이 $0$이다.

**층.** $\delta > 0$에 대하여
$$
\Gamma_\delta = \{x \in \Omega : g(x) < \delta\}
$$
로 둔다. $\Gamma_\delta$는 열린집합이다.

**벽에서 미끄러지는 흐름.** $T > 0$이고 $\psi : \overline{\Omega} \times [0, T] \to \mathbb{R}$는 연속이다. $\partial_i\psi$, $\partial_i\partial_j\psi$, $\partial_t\psi$, $\partial_i\partial_t\psi$가 $\Omega \times [0, T]$에서 있고 연속이며 $\overline{\Omega} \times [0, T]$ 위의 연속함수로 늘어난다. **모든 $x \in \partial\Omega$와 $t$에서 $\psi(x, t) = 0$이다.** $v = \nabla^\perp\psi$로 두고, $v(t)$로 $J_\Omega v(\cdot, t)$도 나타낸다.

**보정장.** 매끄러운 $\chi : \mathbb{R} \to [0, 1]$을 $s \le \frac12$에서 $\chi(s) = 1$, $s \ge \frac34$에서 $\chi(s) = 0$인 것으로 하나 정하고([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (3)), $\delta > 0$에 대하여
$$
z_\delta = \nabla^\perp\bigl(\chi(g/\delta)\,\psi\bigr)
$$
로 둔다. 이 강의에서 $z_\delta$를 $v$의 두께 $\delta$인 **보정장**(corrector)이라 부른다.

실수 $\delta_0 \in (0, 1]$과 $C \ge 1$이 있어 다음이 모두 성립한다. $\delta_0$은 $\Omega$와 $g$만으로, $C$는 $\Omega$, $g$, $\chi$, $\psi$만으로 정해지고 둘 다 $\delta$와 $t$에 따르지 않는다. (1)과 (2)에서는 $C$를 $\Omega$와 $g$만으로 정해지는 것으로 잡을 수 있다.

1. (**층과 거리**) 모든 $x \in \Omega$에서 $g(x) \le C\operatorname{dist}(x, \partial\Omega)$이고, $x \in \Gamma_{2\delta_0}$이면 $\operatorname{dist}(x, \partial\Omega) \le Cg(x)$이다.
2. (**층에서의 하디 부등식**) $0 < \delta \le \delta_0$이고 $\varphi \in \mathbf{H}^1_0(\Omega)$이면
   $$
   \begin{aligned}
   &\lVert \operatorname{res}_{\Gamma_\delta}\varphi \rVert^2 \\
   &\ \le C\delta^2\sum_{j=1}^{2}\lVert \operatorname{res}_{\Gamma_{2\delta}}\mathsf{D}_j\varphi \rVert^2
   \end{aligned}
   $$
   이다.
3. (**받침과 크기**) $0 < \delta \le \delta_0$이라 하자. $z_\delta$는 $g(x) \ge \frac34\delta$인 점에서 $0$이고 $g(x) \le \frac12\delta$인 점에서 $v$와 같다. $\Omega \times [0, T]$에서
   $$
   \begin{gathered}
   |z_\delta| \le C, \quad |\partial_tz_\delta| \le C, \\
   |\partial_jz_\delta| \le \frac{C}{\delta}
   \end{gathered}
   $$
   이고, 모든 $t$에서
   $$
   \begin{gathered}
   \lVert z_\delta(t) \rVert + \lVert \partial_tz_\delta(t) \rVert \le C\delta^{1/2}, \\
   \lVert \mathsf{D}z_\delta(t) \rVert \le C\delta^{-1/2}
   \end{gathered}
   $$
   이다. 마지막 식의 왼쪽은 보통의 편도함수로 계산한다.
4. (**벽에서 $0$인 흐름**) $v \in C^1([0, T]; H)$이다. $0 < \delta \le \delta_0$이면
   $$
   \begin{gathered}
   v - z_\delta \in C([0, T]; V), \\
   v - z_\delta \in C^1([0, T]; H)
   \end{gathered}
   $$
   이고 $v(\cdot, t) - z_\delta(\cdot, t)$는 $\Omega$에 포함되는, $t$에 따르지 않는 콤팩트 집합 밖에서 $0$이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^2$ be a connected bounded open set with smooth boundary and $g$ a defining function: $\Omega = \{g > 0\}$, $\partial\Omega = \{g = 0\}$, $\operatorname{grad} g \ne 0$ on $\partial\Omega$. $H$ and $V$ belong to the frame (D), and $\nabla^\perp\psi = (\partial_2\psi, -\partial_1\psi)$.

**Layer.** $\Gamma_\delta = \{x \in \Omega : g(x) < \delta\}$.

**Slipping flow.** Let $\psi : \overline{\Omega} \times [0, T] \to \mathbb{R}$ be continuous, with $\partial_i\psi$, $\partial_i\partial_j\psi$, $\partial_t\psi$, $\partial_i\partial_t\psi$ continuous on $\Omega \times [0, T]$ and extending continuously to $\overline{\Omega} \times [0, T]$, and $\psi = 0$ on all of $\partial\Omega \times [0, T]$. Put $v = \nabla^\perp\psi$.

**Corrector.** Fix a smooth $\chi : \mathbb{R} \to [0, 1]$ equal to $1$ for $s \le \frac12$ and $0$ for $s \ge \frac34$; $z_\delta = \nabla^\perp(\chi(g/\delta)\psi)$ is the corrector of $v$ of thickness $\delta$.

There are $\delta_0 \in (0, 1]$, depending only on $\Omega$ and $g$, and $C \ge 1$, depending only on $\Omega$, $g$, $\chi$, $\psi$, both independent of $\delta$ and $t$, such that the following hold; in (1) and (2), $C$ can be chosen depending only on $\Omega$ and $g$:

1. (Layer and distance) $g(x) \le C\operatorname{dist}(x, \partial\Omega)$ for $x \in \Omega$, and $\operatorname{dist}(x, \partial\Omega) \le Cg(x)$ for $x \in \Gamma_{2\delta_0}$.
2. (Hardy inequality in the layer) For $0 < \delta \le \delta_0$ and $\varphi \in \mathbf{H}^1_0(\Omega)$, $\lVert \operatorname{res}_{\Gamma_\delta}\varphi \rVert^2 \le C\delta^2\sum_j\lVert \operatorname{res}_{\Gamma_{2\delta}}\mathsf{D}_j\varphi \rVert^2$.
3. (Support and size) For $0 < \delta \le \delta_0$, $z_\delta = 0$ where $g \ge \frac34\delta$ and $z_\delta = v$ where $g \le \frac12\delta$; $|z_\delta| \le C$, $|\partial_tz_\delta| \le C$, $|\partial_jz_\delta| \le C/\delta$ on $\Omega \times [0, T]$; and $\lVert z_\delta(t) \rVert + \lVert \partial_tz_\delta(t) \rVert \le C\delta^{1/2}$, $\lVert \mathsf{D}z_\delta(t) \rVert \le C\delta^{-1/2}$ for all $t$.
4. (Flow vanishing at the wall) $v \in C^1([0, T]; H)$. For $0 < \delta \le \delta_0$, $v - z_\delta \in C([0, T]; V)$ and $v - z_\delta \in C^1([0, T]; H)$, and $v(\cdot, t) - z_\delta(\cdot, t)$ vanishes outside a compact subset of $\Omega$ independent of $t$.
:::

## 직관

점성이 없는 흐름 $v$는 벽을 따라 미끄러지고, 점성이 있는 흐름은 벽에서 멈춥니다. 둘을 비교하려면 $v$를 벽에서 멈추게 고쳐야 합니다. 고치는 곳은 벽 가까이의 얇은 층뿐이어야 하고, 고친 뒤에도 발산이 없어야 합니다.

속도에 직접 $\chi$를 곱하면 발산이 생깁니다. 그래서 속도가 아니라 흐름 함수에 $\chi$를 곱합니다. 흐름 함수에서 만든 벡터장은 언제나 발산이 없습니다. 대신 곱의 미분에서 $\frac1\delta\chi'\psi\,\nabla^\perp g$라는 항이 나오는데, $\frac1\delta$이 커도 걱정할 것이 없습니다. 벽에서 $\psi = 0$이므로 층 안에서 $\psi$의 크기는 $\delta$ 정도이고 둘이 지워집니다. $\psi = 0$이라는 가정을 쓰는 곳이 여기입니다.

크기는 세기만 하면 됩니다. $z_\delta$는 크기가 $1$ 정도이고 넓이가 $\delta$ 정도인 층에만 있으므로 $\lVert z_\delta \rVert^2$은 $\delta$ 정도입니다. 기울기는 $\delta$만큼 가는 동안 $1$ 정도 변하므로 $\frac1\delta$ 정도이고, $\lVert \mathsf{D}z_\delta \rVert^2$은 $\frac{1}{\delta^2} \cdot \delta = \frac1\delta$ 정도입니다. 얇은 층일수록 에너지는 작지만 기울기는 큽니다.

하디 부등식은 벽에서 $0$인 함수가 벽에서 $\delta$만큼 떨어진 곳에서 가질 수 있는 크기를 재는 것입니다. 기울기가 $G$이면 $\delta G$ 정도를 넘지 못합니다.

## 증명

:::idea
(1)은 가장 가까운 경계점에서 $g$를 일차식으로 어림한다. (2)는 벽에 수직인 벡터장 $Y$의 발산이 층에서 양수이게 만들고 $\varphi^2Y$의 발산을 적분한다. (3)은 (1)에서 나오는 $|\psi| \le Cg$와 곱의 미분이고, (4)는 $v - z_\delta = \nabla^\perp((1 - \chi(g/\delta))\psi)$가 벽 가까이에서 $0$이라는 것이다.
:::

:::hint
$x$에서 가장 가까운 경계점을 $p$라 하면 $x - p$는 $p$에서 벽에 수직입니다. 왜 그럴까요?
:::

:::hint
$h(s) = (2\delta - s)^2/(4\delta)$로 두고 $Y = -h(g)\operatorname{grad} g/|\operatorname{grad} g|^2$의 발산을 구하세요. $h^2 \le \delta^2|h'|$입니다.
:::

:::proof
증명에서 $C$는 줄마다 다를 수 있는, 진술에 적힌 것만으로 정해지는 수이고 마지막에 가장 큰 것을 고른다. $d(x) = \operatorname{dist}(x, \partial\Omega)$로 쓴다.

**$\delta_0$.** $\operatorname{grad} g$는 연속이고 콤팩트 집합 $\partial\Omega$에서 $0$이 아니므로, $\partial\Omega$를 품는 열린집합 $O$와 $m > 0$이 있어 $O$에서 $|\operatorname{grad} g| \ge m$이다. $\overline{\Omega}$를 품는 닫힌 공에서 $g$의 일계와 이계 편도함수는 유계이다. $d_0 > 0$을, $x \in \Omega$이고 $d(x) < d_0$이면 $x \in O$이고 아래의 (1)의 어림이 맞을 만큼 작게 잡는다. 콤팩트 집합 $\{x \in \overline{\Omega} : d(x) \ge d_0\}$에서 $g$는 양수이므로(이 집합이 비어 있지 않으면) 최솟값 $g_0 > 0$을 갖는다. $2\delta_0 \le g_0$이게 잡으면 $x \in \Gamma_{2\delta_0}$에서 $d(x) < d_0$이다. $\delta_0$은 아래에서 더 줄인다.

**1의 증명.** $x \in \Omega$이고 $p \in \partial\Omega$가 $|x - p| = d(x)$인 점이라 하자. $\partial\Omega$가 콤팩트하므로 있다. $d = d(x)$인 열린 공 $B(x, d)$는 $\partial\Omega$와 만나지 않고 연결이므로 $\Omega$에 포함된다. 특히 선분에서 $p$를 뺀 부분은 $\Omega$에 든다. 그 위에서 평균값 정리를 쓰면 $g(x) = g(x) - g(p) \le Cd(x)$이다.

$x - p$는 안쪽 법선 방향이다. $\langle \xi, \hat{n}(p) \rangle > 0$이고 $\langle \xi, x - p \rangle > 0$인 $\xi$가 있다고 하자. 작은 $t > 0$에서 경계가 매끄러운 유계 열린집합 항목의 (2)의 (ii)에 의해 $p + t\xi \notin \overline{\Omega}$인데, $|p + t\xi - x|^2 = d^2 - 2t\langle \xi, x - p \rangle + t^2|\xi|^2 < d^2$이므로 $p + t\xi \in B(x, d) \subseteq \Omega$가 되어 모순이다. 그런 $\xi$가 없으려면 $x - p = -d\,\hat{n}(p)$여야 한다. $\hat{n}(p) = -\operatorname{grad} g(p)/|\operatorname{grad} g(p)|$이므로 테일러 전개에서
$$
\begin{aligned}
g(x) &\ge \langle \operatorname{grad} g(p), x - p \rangle - Cd^2 \\
&= |\operatorname{grad} g(p)|\,d - Cd^2 \\
&\ge (m - Cd)\,d
\end{aligned}
$$
이다. $d_0$을 $Cd_0 \le \frac m2$이게 잡았다고 하면 $d(x) < d_0$에서 $g(x) \ge \frac m2d(x)$이다.

**2의 증명.** $\Gamma_{2\delta_0}$을 품는 $O$에서 $X = \operatorname{grad} g/|\operatorname{grad} g|^2$은 매끄럽고 $\langle X, \operatorname{grad} g \rangle = 1$이며 $|X| \le \frac1m$이다. $\Gamma_{2\delta_0}$에서 $|\operatorname{div} X| \le M$인 $M > 0$을 잡는다. $0 < \delta \le \delta_0$이라 하고, $0 \le s \le 2\delta$에서 $h(s) = \frac{(2\delta - s)^2}{4\delta}$, $s \ge 2\delta$에서 $h(s) = 0$으로 둔다. $h$는 연속미분가능하고 $s \le 2\delta$에서 $|h'(s)| = \frac{2\delta - s}{2\delta}$이며 $h' \le 0$이다. $0 \le 2\delta - s \le 2\delta$이므로
$$
\begin{aligned}
h &\le \frac{2\delta - s}{2} = \delta|h'|, \\
h^2 &= \frac{(2\delta - s)^4}{16\delta^2} \\
&\le \frac{\delta(2\delta - s)}{2} = \delta^2|h'|
\end{aligned}
$$
이고, $s \le \delta$이면 $|h'| \ge \frac12$이다. $\Gamma_{2\delta}$에서 $Y = -h(g)X$, 나머지에서 $Y = 0$인 $Y$는 $\Omega$에서 연속미분가능하고 $\Gamma_{2\delta}$에서
$$
\begin{aligned}
\operatorname{div} Y &= |h'(g)| - h(g)\operatorname{div} X \\
&\ge (1 - M\delta)|h'(g)|
\end{aligned}
$$
이다. $\delta_0 \le \frac{1}{2M}$이게 줄이면 $\operatorname{div} Y \ge \frac12|h'(g)|$이다.

$\varphi \in C_c^\infty(\Omega)$라 하자. $\varphi^2Y$는 연속미분가능하고 콤팩트 집합 밖에서 $0$이므로 그 발산의 적분은 $0$이다([[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리]]의 (1)). $A = \int_{\Gamma_{2\delta}}|h'(g)|\varphi^2$으로 두면
$$
\begin{aligned}
\tfrac12A &\le \int_\Omega\varphi^2\operatorname{div} Y \\
&= -2\int_\Omega\varphi\,\langle \operatorname{grad}\varphi, Y \rangle \\
&\le \frac{2\delta}{m}\int_{\Gamma_{2\delta}}|h'(g)|^{1/2}|\varphi|\,|\operatorname{grad}\varphi| \\
&\le \frac{2\delta}{m}A^{1/2}\Bigl(\int_{\Gamma_{2\delta}}|\operatorname{grad}\varphi|^2\Bigr)^{1/2}
\end{aligned}
$$
이다. 그러므로 $A \le \frac{16\delta^2}{m^2}\int_{\Gamma_{2\delta}}|\operatorname{grad}\varphi|^2$이고, $\Gamma_\delta$에서 $|h'(g)| \ge \frac12$이므로 $\int_{\Gamma_\delta}\varphi^2 \le 2A$이다. 두 쪽은 $\mathbf{H}^1(\Omega)$의 노름으로 연속이고 $C_c^\infty(\Omega)$의 원소가 주는 것은 $\mathbf{H}^1_0(\Omega)$에서 조밀하므로([[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]) 모든 $\varphi \in \mathbf{H}^1_0(\Omega)$에서 성립한다.

**3의 증명.** $x \in \Gamma_{2\delta_0}$이고 $p$가 (1)의 점이면 $\psi(p, t) = 0$이고 선분 위에서 $|\operatorname{grad}\psi| \le C$이므로 $|\psi(x, t)| \le Cd(x) \le Cg(x)$이다. 경계점 $p$에서 모든 $t$에 대하여 $\psi(p, t) = 0$이고, $\psi(x, t) - \psi(x, s) = \int_s^t\partial_t\psi(x, r)\,dr$에서 $x \to p$로 보내면 늘인 $\partial_t\psi$도 $\partial\Omega$에서 $0$이다. 그래서 같은 논법으로 $|\partial_t\psi(x, t)| \le Cg(x)$이다.

$s = g/\delta$로 쓰면
$$
\begin{aligned}
z_\delta &= \chi(s)\,v + \frac1\delta\chi'(s)\,\psi\,\nabla^\perp g
\end{aligned}
$$
이다. 받침과 벽 가까이의 값에 대한 말은 $\chi$의 성질이다($s < \frac12$와 $s > \frac34$에서는 $\chi' = 0$이고, 연속이므로 끝에서도 그렇다). $z_\delta \ne 0$인 점에서 $g \le \delta$이고 $|\psi| \le C\delta$이므로 $|z_\delta| \le C$이다. 한 번 더 미분하면 $\partial_jz_\delta$는 $\chi\,\partial_jv$와
$$
\begin{gathered}
\frac1\delta\chi'\,\partial_jg\,v, \quad \frac{1}{\delta^2}\chi''\,\partial_jg\,\psi\,\nabla^\perp g, \\
\frac1\delta\chi'\,\partial_j\psi\,\nabla^\perp g, \quad \frac1\delta\chi'\,\psi\,\partial_j\nabla^\perp g
\end{gathered}
$$
의 합이고, $|\psi| \le C\delta$와 $\delta \le 1$에서 어느 것이나 $\frac C\delta$ 이하이다. $\psi(x, t) = \psi(x, 0) + \int_0^t\partial_t\psi(x, r)\,dr$을 [[leibniz-integral-rule|라이프니츠 적분 규칙]]으로 $x_i$에 대하여 미분하면 $\partial_t\partial_i\psi = \partial_i\partial_t\psi$이므로 $\partial_tz_\delta = \nabla^\perp(\chi(g/\delta)\,\partial_t\psi)$이고, 같은 계산으로 $|\partial_tz_\delta| \le C$이다. [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (6)에 의해, $\delta_0$을 그 항목의 $s_0$ 이하로 줄이면 $\Gamma_\delta$의 넓이는 $C\delta$ 이하이다. 세 함수는 $\Gamma_\delta$ 밖에서 $0$이므로 제곱의 적분은 각각 $C\delta$, $C\delta$, $C\delta^{-2}\delta$ 이하이다.

**4의 증명.** $y = v - z_\delta = \nabla^\perp((1 - \chi(g/\delta))\psi)$는 $x$에 대하여 연속미분가능하고 발산이 $0$이며, 콤팩트 집합 $\{x \in \overline{\Omega} : g(x) \ge \frac\delta2\} \subseteq \Omega$ 밖에서 $0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 성분은 $\mathbf{H}^1_0(\Omega)$의 원소이고, [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (5)와 [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $y(t) \in V$이다. $y$, $\partial_jy$, $\partial_ty$는 $\overline{\Omega} \times [0, T]$ 위의 연속함수로 늘어나므로, [[hilbert-space-valued-functions-of-time|시각의 힐베르트 공간 값 함수]]의 (4)에 의해 $y \in C([0, T]; V)$이고 $y \in C^1([0, T]; \mathbf{L}^2(\Omega)^2)$이다. $H$가 닫혀 있으므로 $y'(t) \in H$이다.

같은 까닭에 $v \in C^1([0, T]; \mathbf{L}^2(\Omega)^2)$이다. $\delta \to 0$일 때 (3)에서 $\lVert v(t) - (v - z_\delta)(t) \rVert = \lVert z_\delta(t) \rVert \to 0$이고 $(v - z_\delta)(t) \in H$이므로 $v(t) \in H$이다. 따라서 $v'(t) \in H$이다.
:::

## 예시와 반례

:::example[원판에서 통째로 도는 흐름]
$\Omega$가 단위원판, $g = 1 - |x|^2$, $\psi = \frac12(1 - |x|^2)$이면 $v = (-x_2, x_1)$이고 벽에서의 속력은 $1$입니다. $\psi = \frac12g$, $\nabla^\perp g = 2v$이므로 $s = g/\delta$로
$$
z_\delta = \theta(s)\,v, \quad \theta(s) = \chi(s) + s\chi'(s)
$$
입니다. $|v|^2 = 1 - g$이고 $r = |x|$로 적분하며 $g$로 바꾸면
$$
\begin{aligned}
\lVert z_\delta \rVert^2 &= \pi\int_0^\delta\theta(g/\delta)^2(1 - g)\,dg \\
&= \pi\delta\int_0^1\theta(s)^2(1 - \delta s)\,ds
\end{aligned}
$$
입니다. $\delta$에 비례하는 것이 그대로 보입니다. $\theta$는 벽에서 $1$이고 $s = 1$에서 $0$입니다. $\int_0^{3/4}\theta = \bigl[s\chi(s)\bigr]_0^{3/4} = 0$이므로 $\theta$는 도중에 음수가 됩니다. 보정장은 벽에서 유체를 멈추게 하는 만큼 그 바로 안쪽에서 반대로 밉니다.
:::

:::counterexample[속도에 직접 곱하면 발산이 생긴다]
단위원판에서 $\psi = (1 - |x|^2)x_1$, $g = 1 - |x|^2$이라 합시다. $v = (-2x_1x_2,\ 3x_1^2 + x_2^2 - 1)$이고
$$
\begin{aligned}
&\operatorname{div}\bigl(\chi(g/\delta)\,v\bigr) \\
&\ = \frac1\delta\chi'(g/\delta)\langle \operatorname{grad} g, v \rangle \\
&\ = \frac1\delta\chi'(g/\delta)\,2x_2\,g
\end{aligned}
$$
입니다. $x_2 \ne 0$이고 $\chi'(g/\delta) \ne 0$인 점에서 $0$이 아니므로 $(1 - \chi(g/\delta))v$는 $V$의 원소가 아닙니다.
:::

:::counterexample[흐름 함수가 경계에서 0 이 아닐 때]
고리 $\{1 < |x| < 2\}$에서 $v = (-x_2, x_1)/|x|^2$을 봅시다. 벽을 따라 도는 흐름이고 흐름 함수는 $\psi = c - \ln|x|$입니다. 이 고리는 연결이므로 흐름 함수는 상수 $c$를 빼면 하나뿐이고, $c$를 어떻게 골라도 두 원 모두에서 $0$일 수 없습니다. $\psi$가 한 원에서 $0$이 아니면 $\frac1\delta\chi'\psi\,\nabla^\perp g$의 크기는 $\frac1\delta$ 정도여서 (3)이 깨집니다. 구멍이 있는 영역에서는 $\psi = 0$이 정말 가정입니다.
:::

:::remark[이 항목이 다루지 않는 것]
$\mathbb{R}^3$의 영역에서는 흐름 함수가 없으므로 이 만드는 법을 그대로 쓸 수 없습니다. 경계의 원마다 $\psi$의 값이 다른 경우는 원마다 다른 상수를 빼서 비슷하게 만들 수 있지만 여기서는 다루지 않습니다.
:::

## 확인 질문

:::check[δ 를 줄이면 z_δ 의 에너지와 기울기의 크기는 각각 어떻게 되는가?]
에너지 $\lVert z_\delta \rVert^2$은 $\delta$의 상수배 이하이므로 $0$으로 갑니다. $\lVert \mathsf{D}z_\delta \rVert^2$의 어림 $C/\delta$는 커집니다. 이 어림은 괜히 큰 것이 아닙니다. $\lVert \mathsf{D}z_\delta \rVert$가 $\delta \to 0$에서 유계로 남는다면 $v - z_\delta$가 $V$에서 유계이고 $H$에서 $v$로 수렴하므로 $v \in V$가 되는데, 벽에서 미끄러지는 $v$는 그렇지 않습니다.
:::

:::check[(2)에서 φ 가 벽에서 0 이라는 것을 빼면 무엇이 깨지는가?]
$\varphi = 1$이면 오른쪽은 $0$이고 왼쪽은 층의 넓이여서 부등식이 거짓입니다. 증명에서는 $\varphi^2Y$의 발산을 적분할 때 벽의 항이 남습니다.
:::

:::check[벽에서 v 도 0 이면 보정장은 필요한가?]
필요하지 않습니다. 그때는 $v$ 자신이 $V$의 원소이므로 그대로 시험장으로 쓸 수 있습니다.
:::
