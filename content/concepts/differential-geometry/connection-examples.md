---
title: 접속과 평행 운반의 예
title_en: "Examples of Connections and Parallel Transport"
aliases: ["상반공간의 크리스토펠 기호", "위도선을 따른 평행 운반", "회전면의 크리스토펠 기호", "parallel transport on the sphere", "Christoffel symbols of the hyperbolic upper half-space", "holonomy of a circle of latitude"]
kind: proposition
field: differential-geometry
msc: ["53B20", "53A35"]
level: undergrad
summary: "상반공간과 극좌표 꼴의 계량에서 크리스토펠 기호를 계산하고, 상반평면의 수평선과 수직선, 구면의 위도선을 따라 평행 운반을 직접 구한다. 위도선을 한 바퀴 돌면 접벡터가 위도에 따라 정해지는 각만큼 돌아간다는 것을 보인다."
requires: [connection-on-a-manifold, levi-civita-connection, parallel-transport, derivatives-of-cosine-and-sine, riemannian-metric-examples, covariant-derivative-along-a-map, connection-of-a-submanifold, derivative-and-monotonicity]
proof: full
sources:
  - ref: chua-differential-geometry
    loc: "Curvature 소절 (원고 3919–3960행)"
    checked: original
    note: "출처는 구면의 세모꼴 길을 따라 평행 운반한 벡터가 처음과 다르다는 것을 그림으로 설명한다. (1)–(4)의 식은 레비치비타 접속의 크리스토펠 기호와 평행하다는 조건에서 직접 계산했다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 성립하지 않던 반례의 논법과 두 뜻으로 쓰인 기호를 고치고 크리스토펠 기호와 평행 운반의 식을 기호 계산으로 맞추었다. 지휘자가 진술·증명과 예의 계산을 다시 따라갔다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
크리스토펠 기호 $\Gamma^k_{ij}$는 [[connection-on-a-manifold|접속]], 레비치비타 접속 $\nabla$는 [[levi-civita-connection|레비치비타 접속]], 평행 운반 $\Pi^\gamma_{t_0, t_1}$은 [[parallel-transport|평행 운반]]의 것이다. $\mathbb{R}^n$의 열린집합에서 크리스토펠 기호는 $u$에서의 값이 $u$인 국소 매개화에 대한 것이고, $n$은 자연수이다. $\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$이다. $\cos$과 $\sin$은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 것이다.

1. (상반공간) $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$에 계량 $g_x(v, w) = x_n^{-2}\langle v, w \rangle$을 준다([[riemannian-metric-examples|리만 계량의 예]]의 (3)의 (iii)).
   - (i) 모든 $i, j, k \in \{1, \dots, n\}$에서
     $$
     \begin{aligned}
     &\Gamma^k_{ij}(x) = -\frac{1}{x_n}\bigl(\delta_{ik}\delta_{jn} \\
     &\quad + \delta_{jk}\delta_{in} - \delta_{ij}\delta_{kn}\bigr)
     \end{aligned}
     $$
     이다. $n = 2$이면 $\Gamma^2_{11} = 1/x_2$, $\Gamma^1_{12} = \Gamma^1_{21} = -1/x_2$, $\Gamma^2_{22} = -1/x_2$이고 나머지는 $0$이다.
   - (ii) (수평선) $n = 2$이고 $x_0 \in \mathbb{R}$, $y_0 > 0$이며 $\gamma : \mathbb{R} \to \mathsf{U}^2$가 $\gamma(t) = (x_0 + t, y_0)$이면, $\alpha = t/y_0$이라 할 때
     $$
     \begin{aligned}
     &\Pi^\gamma_{0, t}(v) \\
     &= (v_1\cos\alpha + v_2\sin\alpha, \\
     &\quad -v_1\sin\alpha + v_2\cos\alpha)
     \end{aligned}
     $$
     이다.
   - (iii) (수직선) $p \in \mathsf{U}^n$이고 $I$가 점이 둘 이상인 구간이며 $h : I \to \mathbb{R}$가 매끄럽고 값이 양수라 하자. $\gamma(t) = (p_1, \dots, p_{n-1}, h(t))$이면 $\Pi^\gamma_{t_0, t_1}(v) = h(t_0)^{-1}h(t_1)v$이다.
2. (극좌표 꼴의 계량) $J \subseteq \mathbb{R}$가 열린구간이고 $f : J \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. $O \subseteq \{(r, \theta) \in \mathbb{R}^2 : r \in J\}$가 열린집합이고 계량이 $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$이면
   $$
   \begin{aligned}
   \Gamma^1_{22} &= -f(r)f'(r), \\
   \Gamma^2_{12} &= \Gamma^2_{21} = \frac{f'(r)}{f(r)}
   \end{aligned}
   $$
   이고 나머지는 $0$이다.
3. (구면의 위도선) 단위구면 $\mathbb{S}^2 = \{x \in \mathbb{R}^3 : \lVert x \rVert = 1\}$에 유도 계량을 준다. $0 < \theta_0 < \pi$이고 $\gamma : [0, 2\pi] \to \mathbb{S}^2$가
   $$
   \begin{aligned}
   \gamma(t) &= (\sin\theta_0\cos t, \\
   &\qquad \sin\theta_0\sin t, \cos\theta_0)
   \end{aligned}
   $$
   라 하자. 남쪽과 동쪽의 단위 접벡터
   $$
   \begin{aligned}
   S(t) &= (\cos\theta_0\cos t, \\
   &\qquad \cos\theta_0\sin t, -\sin\theta_0), \\
   T(t) &= (-\sin t, \cos t, 0)
   \end{aligned}
   $$
   는 $T_{\gamma(t)}\mathbb{S}^2$의 정규직교 기저이다. 실수 $a$, $b$와 $\alpha = t\cos\theta_0$에 대하여
   $$
   \begin{aligned}
   &\Pi^\gamma_{0, t}\bigl(aS(0) + bT(0)\bigr) \\
   &= (a\cos\alpha + b\sin\alpha)S(t) \\
   &\quad + (-a\sin\alpha + b\cos\alpha)T(t)
   \end{aligned}
   $$
   이다. 한 바퀴 돈 $\Pi^\gamma_{0, 2\pi} : T_{\gamma(0)}\mathbb{S}^2 \to T_{\gamma(0)}\mathbb{S}^2$는 $(S(0), T(0))$의 순서로 각 $-2\pi\cos\theta_0$만큼 돌리는 것이고, 이것은 $2\pi(1 - \cos\theta_0)$만큼 돌리는 것과 같다. 적도($\theta_0 = \pi/2$)에서는 항등사상이다.
4. (성분이 상수인 계량) $M \subseteq \mathbb{R}^n$이 열린집합이고 $g_p(e_i, e_j)$가 모두 $p$에 대하여 상수이며 $I$가 점이 둘 이상인 구간, $\gamma : I \to M$이 매끄럽다고 하자. $\gamma$를 따른 벡터장이 평행한 것은 정확히 상수일 때이고, 모든 $\Pi^\gamma_{t_0, t_1}$은 $\mathbb{R}^n$의 항등사상이다.
:::

:::english
On open sets of $\mathbb{R}^n$, $n$ a positive integer, Christoffel symbols are those of the Levi-Civita connection for the local parametrization with value $u$ at $u$. $\delta_{ij}$ is $1$ if $i = j$ and $0$ otherwise. $\Pi^\gamma_{t_0, t_1}$ is parallel transport.

1. (Upper half-space) Give $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$ the metric $g_x(v, w) = x_n^{-2}\langle v, w \rangle$.
   - (i) $\Gamma^k_{ij}(x) = -x_n^{-1}(\delta_{ik}\delta_{jn} + \delta_{jk}\delta_{in} - \delta_{ij}\delta_{kn})$ for all $i, j, k \in \{1, \dots, n\}$. For $n = 2$: $\Gamma^2_{11} = 1/x_2$, $\Gamma^1_{12} = \Gamma^1_{21} = -1/x_2$, $\Gamma^2_{22} = -1/x_2$, and the others are $0$.
   - (ii) (Horizontal lines) Let $n = 2$, $x_0 \in \mathbb{R}$, $y_0 > 0$ and $\gamma(t) = (x_0 + t, y_0)$ for $t \in \mathbb{R}$. With $\alpha = t/y_0$, $\Pi^\gamma_{0, t}(v) = (v_1\cos\alpha + v_2\sin\alpha, -v_1\sin\alpha + v_2\cos\alpha)$.
   - (iii) (Vertical lines) Let $p \in \mathsf{U}^n$, $I$ an interval with at least two points, and $h : I \to \mathbb{R}$ smooth with positive values. If $\gamma(t) = (p_1, \dots, p_{n-1}, h(t))$, then $\Pi^\gamma_{t_0, t_1}(v) = h(t_0)^{-1}h(t_1)v$.
2. (Metrics in polar form) Let $J \subseteq \mathbb{R}$ be an open interval and $f : J \to \mathbb{R}$ smooth with positive values. Let $O \subseteq \{(r, \theta) \in \mathbb{R}^2 : r \in J\}$ be open with metric $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$. Then $\Gamma^1_{22} = -f(r)f'(r)$, $\Gamma^2_{12} = \Gamma^2_{21} = f'(r)/f(r)$, and the others are $0$.
3. (Circles of latitude) Give the unit sphere $\mathbb{S}^2 \subseteq \mathbb{R}^3$ the induced metric. Let $0 < \theta_0 < \pi$ and $\gamma(t) = (\sin\theta_0\cos t, \sin\theta_0\sin t, \cos\theta_0)$ for $t \in [0, 2\pi]$. The unit tangent vectors to the south and east, $S(t) = (\cos\theta_0\cos t, \cos\theta_0\sin t, -\sin\theta_0)$ and $T(t) = (-\sin t, \cos t, 0)$, form an orthonormal basis of $T_{\gamma(t)}\mathbb{S}^2$. For real $a$, $b$ and $\alpha = t\cos\theta_0$, $\Pi^\gamma_{0, t}(aS(0) + bT(0)) = (a\cos\alpha + b\sin\alpha)S(t) + (-a\sin\alpha + b\cos\alpha)T(t)$. Once around, $\Pi^\gamma_{0, 2\pi}$ is the rotation by the angle $-2\pi\cos\theta_0$ with respect to the order $(S(0), T(0))$, which is the same as the rotation by $2\pi(1 - \cos\theta_0)$. On the equator ($\theta_0 = \pi/2$) it is the identity.
4. (Metrics with constant components) Let $M \subseteq \mathbb{R}^n$ be open, let all $g_p(e_i, e_j)$ be independent of $p$, and let $\gamma : I \to M$ be smooth on an interval $I$ with at least two points. A vector field along $\gamma$ is parallel if and only if it is constant, and every $\Pi^\gamma_{t_0, t_1}$ is the identity of $\mathbb{R}^n$.
:::

## 직관

지구의 북위 $60$도를 따라 화살표를 들고 한 바퀴 돈다고 합시다. 발밑의 땅 안에서는 조금도 돌리지 않으면서 옮겼는데도 제자리에 오면 화살표의 방향이 달라져 있습니다. 위도선의 둘레에 접하는 원뿔을 씌워 펼치면 까닭이 보입니다. 원뿔은 평평한 부채꼴로 펼쳐지고, 그 위에서 화살표는 나란히 옮겨집니다. 그런데 부채꼴의 두 변을 다시 붙이면 벌어진 틈의 각만큼 방향이 어긋납니다. 적도에서는 원뿔 대신 원기둥이 씌워지므로 어긋나지 않습니다.

상반평면에서도 비슷한 일이 생깁니다. 눈으로 보기에 곧은 수평선을 따라 오른쪽으로 가면 평행한 화살표는 시계 방향으로 돕니다. 수평선은 이 평면에서 굽은 길이기 때문입니다. 수직선을 따라가면 방향은 그대로이고 눈으로 본 크기만 높이에 비례해 변합니다. 높은 곳에서는 눈금이 커서 같은 길이로 재려면 더 길게 그려야 합니다.

## 증명

:::idea
크리스토펠 기호는 계량의 성분을 미분해 레비치비타 접속의 식에 넣으면 나온다. 평행 운반은 답을 적어 놓고 공변미분이 $0$임을 확인한다. 평행한 벡터장은 처음 값으로 하나뿐이므로 이것으로 충분하다.
:::

:::hint
위도선에서는 $S'$과 $T'$을 공간에서 미분하고 접평면으로 사영해 보라.
:::

:::proof
"레비치비타 (n)"은 [[levi-civita-connection|레비치비타 접속]], "공변미분 (n)"은 [[covariant-derivative-along-a-map|사상을 따른 공변미분]]의 번호이다.

**(1).** (i) $g_{ij}(x) = x_n^{-2}\delta_{ij}$, $g^{ij}(x) = x_n^2\delta_{ij}$이고 $\partial_kg_{ij}(x) = -2x_n^{-3}\delta_{kn}\delta_{ij}$이다. 레비치비타 (4)에서
$$
\begin{aligned}
&\Gamma^k_{ij}(x) \\
&= \frac{1}{2}x_n^2\bigl(\partial_ig_{jk} + \partial_jg_{ik} - \partial_kg_{ij}\bigr)(x) \\
&= -\frac{1}{x_n}\bigl(\delta_{in}\delta_{jk} + \delta_{jn}\delta_{ik} - \delta_{kn}\delta_{ij}\bigr)
\end{aligned}
$$
이다. $n = 2$이면 첨자를 넣어 본다.

(ii) 공변미분 (2)에 $c = \gamma$, $c' = e_1$을 넣으면 $V = (\nu_1, \nu_2)$의 공변미분의 성분은
$$
\begin{aligned}
&\nu_1' + \Gamma^1_{12}\nu_2 = \nu_1' - y_0^{-1}\nu_2, \\
&\nu_2' + \Gamma^2_{11}\nu_1 = \nu_2' + y_0^{-1}\nu_1
\end{aligned}
$$
이다. 진술의 오른쪽을 $t$의 함수로 보고 미분하면 $\nu_1' = y_0^{-1}\nu_2$, $\nu_2' = -y_0^{-1}\nu_1$이므로 둘 다 $0$이다. $t = 0$에서의 값은 $v$이다.

(iii) $c' = h'e_n$이고 (i)에서 $\Gamma^k_{nb} = -x_n^{-1}\delta_{bk}$이다. $b = k = n$일 때도 세 항을 더한 값은 $1 + 1 - 1 = 1$이다. 따라서 공변미분의 $k$번째 성분은 $\nu_k' - h^{-1}h'\nu_k$이고, $\nu(t) = h(t_0)^{-1}h(t)v$이면 이것은 $0$이다.

**(2).** $g_{11} = 1$, $g_{12} = 0$, $g_{22} = f(r)^2$이므로 $0$이 아닐 수 있는 편도함수는 $\partial_1g_{22} = 2f(r)f'(r)$뿐이다. 레비치비타 (4)에서 $\Gamma^1_{22} = -\frac{1}{2}\partial_1g_{22}$, $\Gamma^2_{12} = \frac{1}{2}f(r)^{-2}\partial_1g_{22}$이고, 나머지 기호의 식에는 이 편도함수가 나오지 않는다.

**(3).** $S(t)$, $T(t)$, $\gamma(t)$는 길이가 $1$이고 서로 직교한다. $T_{\gamma(t)}\mathbb{S}^2$은 $\gamma(t)$와 직교하는 벡터 전체이므로 $S(t)$, $T(t)$는 그 정규직교 기저이다. 미분하면
$$
\begin{aligned}
&S' = \cos\theta_0\,T, \\
&T' = (-\cos t, -\sin t, 0)
\end{aligned}
$$
이고 $\langle T', S \rangle = -\cos\theta_0$, $\langle T', T \rangle = 0$이다. [[connection-of-a-submanifold|부분다양체의 접속은 사영이다]]의 (3)에 의해 공변미분은 $\mathbb{R}^3$에서 미분한 것의 접평면으로의 직교사영이므로
$$
\begin{aligned}
\nabla_tS &= \cos\theta_0\,T, \\
\nabla_tT &= -\cos\theta_0\,S
\end{aligned}
$$
이다. 매끄러운 $\mu, \nu : [0, 2\pi] \to \mathbb{R}$에 대하여
$$
\begin{aligned}
\nabla_t(\mu S + \nu T) &= (\mu' - \nu\cos\theta_0)S \\
&\quad + (\nu' + \mu\cos\theta_0)T
\end{aligned}
$$
이다. $\mu = a\cos\alpha + b\sin\alpha$, $\nu = -a\sin\alpha + b\cos\alpha$이면 $\mu' = \nu\cos\theta_0$, $\nu' = -\mu\cos\theta_0$이므로 이것은 $0$이고, $t = 0$에서의 값은 $aS(0) + bT(0)$이다.

$t = 2\pi$이면 $S(2\pi) = S(0)$, $T(2\pi) = T(0)$이고, $\beta = -2\pi\cos\theta_0$이라 하면 $S(0)$은 $\cos\beta\,S(0) + \sin\beta\,T(0)$으로, $T(0)$은 $-\sin\beta\,S(0) + \cos\beta\,T(0)$으로 간다. 이것이 각 $\beta$만큼 돌리는 것이다. $2\pi$를 더해도 코사인과 사인의 값이 같다. $\theta_0 = \pi/2$이면 $\beta = 0$이다.

**(4).** 레비치비타 (6)의 (i)에 의해 $\nabla$는 표준 접속이고 크리스토펠 기호가 모두 $0$이므로 $\nabla_tV = V'$이다. 구간에서 도함수가 $0$인 것은 정확히 상수일 때이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)).
:::

## 예시와 반례

:::example[북위 30도]
북위 $30$도는 $\theta_0 = \pi/3$이고 $\cos\theta_0 = 1/2$입니다. 한 바퀴 돌면 각 $-\pi$만큼 돌아가므로 모든 접벡터 $v$가 $-v$가 됩니다. 남쪽을 가리키던 화살표가 북쪽을 가리킵니다. 두 바퀴를 돌면 처음으로 돌아옵니다.
:::

:::example[세 가지 극좌표]
(2)에서 $f(r) = r$이면 평면의 극좌표의 기호 $\Gamma^1_{22} = -r$, $\Gamma^2_{12} = 1/r$입니다. $f(r) = \sin r$($0 < r < \pi$)이면 구면에서 북극으로부터 잰 각과 경도로 적은 계량이고 $\Gamma^1_{22} = -\sin r\cos r$입니다. $f$가 상수이면 모두 $0$이고, 원기둥을 펼친 것에 해당합니다.
:::

:::counterexample[크리스토펠 기호가 0이 아니어도 굽은 것은 아니다]
평면의 극좌표에서는 크리스토펠 기호가 $0$이 아니지만 평행 운반은 길에 따르지 않습니다. 기호가 $0$이 아닌 것은 좌표 벡터장이 평행하지 않다는 뜻일 뿐입니다. 구면의 위도선에서처럼 한 바퀴 돌아온 벡터가 달라지는 일은 평면에서 일어나지 않습니다.
:::

:::counterexample[적도에서 항등사상이라고 구면이 평평한 것은 아니다]
적도를 한 바퀴 돌면 (3)에 의해 모든 접벡터가 제자리로 돌아옵니다. 그러나 다른 위도선에서는 그렇지 않습니다. 닫힌 곡선 하나에서 평행 운반이 항등사상이라는 것만으로는 다른 곡선에서의 평행 운반을 알 수 없습니다.
:::

## 확인 질문

:::check[(1)의 (ii)에서 평행 운반이 길이를 지킨다는 것을 직접 확인할 수 있는가?]
예. 수평선에서는 $x_2$의 값이 $y_0$으로 일정하므로 계량은 표준내적의 $y_0^{-2}$배이고, 오른쪽 식은 $v$를 돌린 것이어서 표준내적의 길이가 같습니다. (iii)에서는 벡터의 길이가 $h(t_1)/h(t_0)$배가 되고 계량의 노름은 표준 노름을 높이로 나눈 것이므로 역시 같습니다.
:::

:::check[$\theta_0$가 $0$에 가까우면 한 바퀴 돈 평행 운반은 어떤 사상에 가까운가?]
항등사상에 가깝습니다. $2\pi(1 - \cos\theta_0)$이 $0$에 가까워지기 때문입니다. 북극 둘레의 작은 원 안에서는 구면이 평면과 거의 같습니다.
:::
