---
title: 측지선과 지수 사상의 예
title_en: Examples of Geodesics and Exponential Maps
aliases: [구면의 지수 사상, 구면의 측지선, 상반평면의 측지선, 원기둥의 측지선, geodesics on the sphere, geodesics of the hyperbolic plane, great circles]
kind: proposition
field: differential-geometry
msc: ["53C22", "53A35"]
level: undergrad
summary: 내적이 일정한 공간, 구면, 상반평면, 원기둥에서 측지선을 모두 구한다. 구면에서는 측지선이 큰 원이고 지수 사상은 반지름이 반 바퀴의 길이인 공에서 반대쪽 점을 뺀 구면으로 가는 미분동형이다. 상반평면의 측지선은 수직선과 반원이다. 점을 뺀 평면에서는 유한한 시각에 끝나는 측지선이 있다.
requires: [riemannian-geodesic, exponential-map-of-a-riemannian-manifold, riemannian-metric-examples, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, subspace, levi-civita-connection, local-parametrization-of-a-manifold, tangent-space-of-a-manifold, heine-borel-in-rn, cauchy-schwarz-inequality, inverse-cosine, connection-examples, smooth-manifold-in-rn]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Definitions and basic properties 소절의 두 예 (원고 595–611행)"
    checked: original
    note: "출처는 유클리드 공간의 측지선이 직선이라는 것을 좌표의 방정식에서 얻고, 구면의 측지선이 큰 원에 들어 있다는 것을 좌표의 부호를 바꾸는 등거리사상과 유일성으로 보인다. 이 항목은 구면의 측지선을 식으로 적어 가속도가 접공간과 직교한다는 것을 확인한다."
  - ref: martelli-geometric-topology
    loc: "Example 1.2.6, p.17; 2.1.5 Lines, Proposition 2.1.12, p.48–49; 2.1.9 Geodesics in the conformal models, Proposition 2.1.24, p.55"
    checked: original
    note: "Example 1.2.6 은 유클리드 공간의 직선과 구면의 큰 원을 증명 없이 예로 든다. Proposition 2.1.12 는 단위구면과 유클리드 공간의 측지선을 식으로 적고, 쌍곡공간의 경우를 반사로 증명한 뒤 나머지는 비슷하다고 적는다. Proposition 2.1.24 는 상반공간에서 위로 곧게 오르는 측지선의 식이고 (3)의 (i)에 해당한다. 상반공간의 측지선이 수직인 반직선과 반원이라는 것은 같은 절에 있다."
  - ref: bishop-riemannian-geometry
    loc: "Example 4.5 에 이어지는 4.6절의 설명, p.27–28; Remark 4.9, p.28"
    checked: original
    note: "구면을 포함한 이차 초곡면의 측지선이 원점을 지나는 평면과의 교선이라는 것을 평면의 점을 고정하는 등거리사상으로 증명한다. 이 항목의 (2)는 식을 미분해 확인한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
측지선, 최대 측지선 $\gamma_{p,v}$와 그 구간 $I_{p,v}$는 [[riemannian-geodesic|리만 측지선]], 지수 사상 $\exp_p$와 그 정의역 $\mathscr{E}_p$는 [[exponential-map-of-a-riemannian-manifold|지수 사상]], 유도 계량과 상반공간의 계량은 [[riemannian-metric-examples|리만 계량의 예]]의 것이다. $\cosh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]], $\tanh$는 [[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 것이다. $N$, $n$은 자연수이고 $\lVert \cdot \rVert$는 표준 노름이다.

다음이 성립한다.

1. (일정한 내적) $E \subseteq \mathbb{R}^N$이 차원이 자연수인 [[subspace|부분공간]]이고 $\beta$가 $E$ 위의 내적이며 모든 점에서 $g_p = \beta$라 하자. $W$가 $E$에서 열린집합이고 $W$에 $g$를 제한한 계량을 주면, $p \in W$, $v \in E$일 때 $I_{p,v}$는 $0$을 품고 모든 점 $t$에서 $p + tv \in W$인 구간 가운데 가장 큰 것이고 $\gamma_{p,v}(t) = p + tv$이다. 특히 $W = E$이면 $\mathscr{E}_p = E$이고 $\exp_p(v) = p + v$이다. $\mathbb{R}^n$의 유도 계량은 $E = W = \mathbb{R}^n$인 경우이다.
2. (구면) $r > 0$이 실수이고 $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$에 유도 계량을 주자. $\mathbb{S}^n(r)$는 콤팩트인 $n$차원 다양체이고 $T_p\mathbb{S}^n(r) = \{v \in \mathbb{R}^{n+1} : \langle p, v \rangle = 0\}$이다. $p \in \mathbb{S}^n(r)$라 하자.
   - (i) $0$이 아닌 $v \in T_p\mathbb{S}^n(r)$에서 $I_{p,v} = \mathbb{R}$이고, $\omega = \lVert v \rVert/r$로 쓰면
     $$
     \begin{aligned}
     &\gamma_{p,v}(t) \\
     &= \cos(\omega t)\,p + \frac{\sin(\omega t)}{\omega}\,v
     \end{aligned}
     $$
     이다. $\exp_p(v)$는 이 식에서 $t = 1$로 둔 것이고 $\exp_p(0) = p$이다.
   - (ii) $\exp_p$는 $\{v \in T_p\mathbb{S}^n(r) : \lVert v \rVert < \pi r\}$에서 $\mathbb{S}^n(r) - \{-p\}$로 가는 매끄러운 미분동형이다. $\lVert v \rVert = \pi r$이면 $\exp_p(v) = -p$이다.
3. (상반평면) $\mathsf{U}^2 = \{x \in \mathbb{R}^2 : x_2 > 0\}$에 $g_x(v, w) = x_2^{-2}\langle v, w \rangle$를 주자.
   - (i) $a$, $\sigma$가 실수이고 $b > 0$이면 $\gamma(t) = (a, b\exp(\sigma t))$는 $\mathbb{R}$ 위의 측지선이고 속력은 $|\sigma|$이다.
   - (ii) $c$가 실수이고 $\rho > 0$이면
     $$
     \begin{aligned}
     &\gamma(t) \\
     &= \Bigl(c + \rho\tanh t,\ \frac{\rho}{\cosh t}\Bigr)
     \end{aligned}
     $$
     는 $\mathbb{R}$ 위의 측지선이고 속력은 $1$이며, 그 상은 반원 $\{x \in \mathsf{U}^2 : (x_1 - c)^2 + x_2^2 = \rho^2\}$이다.
   - (iii) 모든 $p \in \mathsf{U}^2$과 $v \in \mathbb{R}^2$에서 $I_{p,v} = \mathbb{R}$이다. $v_1 = 0$이면 $\gamma_{p,v}$는 (i)의 꼴이다. $v_1 \ne 0$이면 (ii)의 $\gamma$와 실수 $s$, $0$이 아닌 실수 $\alpha$가 있어 모든 $t$에서 $\gamma_{p,v}(t) = \gamma(\alpha t + s)$이다.
4. (원기둥) $\mathbb{S}^1 \frown \mathbb{R}^1 = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$에 유도 계량을 주자. $\alpha$, $z$, $a$, $b$가 실수이고 $p = (\cos\alpha, \sin\alpha, z)$, $v = (-a\sin\alpha, a\cos\alpha, b)$이면 $I_{p,v} = \mathbb{R}$이고
   $$
   \begin{aligned}
   &\gamma_{p,v}(t) = (\cos(\alpha + at), \\
   &\quad \sin(\alpha + at),\ z + bt)
   \end{aligned}
   $$
   이다. 모든 점과 모든 접벡터는 이런 꼴이다.
5. (점을 뺀 평면) $M = \mathbb{R}^2 - \{0\}$에 유도 계량을 주면 $p \in M$에서
   $$
   \mathscr{E}_p = \mathbb{R}^2 - \{-sp : s \ge 1\}
   $$
   이고 $\exp_p(v) = p + v$이다. $v = -p$이면 $I_{p,v} = \{t \in \mathbb{R} : t < 1\}$이다.
:::

:::english
Let $N$ and $n$ be positive integers and $\lVert \cdot \rVert$ the standard norm.

1. (Constant inner product) Let $E \subseteq \mathbb{R}^N$ be a linear subspace of positive dimension with an inner product $\beta$, and let $g_p = \beta$ at every point. Let $W$ be open in $E$ with the restricted metric. For $p \in W$ and $v \in E$, $I_{p,v}$ is the largest interval containing $0$ with $p + tv \in W$ for all its points $t$, and $\gamma_{p,v}(t) = p + tv$. In particular, if $W = E$, then $\mathscr{E}_p = E$ and $\exp_p(v) = p + v$. The induced metric of $\mathbb{R}^n$ is the case $E = W = \mathbb{R}^n$.
2. (Spheres) Let $r > 0$ and give $\mathbb{S}^n(r) = \{x \in \mathbb{R}^{n+1} : \lVert x \rVert = r\}$ the induced metric. It is a compact manifold of dimension $n$ with $T_p\mathbb{S}^n(r) = \{v \in \mathbb{R}^{n+1} : \langle p, v \rangle = 0\}$. Let $p \in \mathbb{S}^n(r)$.
   - (i) For $v \ne 0$ in $T_p\mathbb{S}^n(r)$ and $\omega = \lVert v \rVert/r$ we have $I_{p,v} = \mathbb{R}$ and $\gamma_{p,v}(t) = \cos(\omega t)p + \omega^{-1}\sin(\omega t)v$. The value $\exp_p(v)$ is obtained by setting $t = 1$, and $\exp_p(0) = p$.
   - (ii) $\exp_p$ is a smooth diffeomorphism from $\{v \in T_p\mathbb{S}^n(r) : \lVert v \rVert < \pi r\}$ onto $\mathbb{S}^n(r) - \{-p\}$. If $\lVert v \rVert = \pi r$, then $\exp_p(v) = -p$.
3. (Upper half-plane) Give $\mathsf{U}^2 = \{x \in \mathbb{R}^2 : x_2 > 0\}$ the metric $g_x(v, w) = x_2^{-2}\langle v, w \rangle$.
   - (i) For real $a$, $\sigma$ and $b > 0$, $\gamma(t) = (a, b\exp(\sigma t))$ is a geodesic on $\mathbb{R}$ with speed $|\sigma|$.
   - (ii) For real $c$ and $\rho > 0$, $\gamma(t) = (c + \rho\tanh t, \rho/\cosh t)$ is a geodesic on $\mathbb{R}$ with speed $1$, and its image is the half circle $\{x \in \mathsf{U}^2 : (x_1 - c)^2 + x_2^2 = \rho^2\}$.
   - (iii) $I_{p,v} = \mathbb{R}$ for all $p \in \mathsf{U}^2$ and $v \in \mathbb{R}^2$. If $v_1 = 0$, then $\gamma_{p,v}$ has the form (i). If $v_1 \ne 0$, there are a curve $\gamma$ as in (ii), a real $s$ and a real $\alpha \ne 0$ with $\gamma_{p,v}(t) = \gamma(\alpha t + s)$ for all $t$.
4. (Cylinder) Give $\mathbb{S}^1 \frown \mathbb{R}^1 = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 = 1\}$ the induced metric. If $\alpha$, $z$, $a$, $b$ are real, $p = (\cos\alpha, \sin\alpha, z)$ and $v = (-a\sin\alpha, a\cos\alpha, b)$, then $I_{p,v} = \mathbb{R}$ and $\gamma_{p,v}(t) = (\cos(\alpha + at), \sin(\alpha + at), z + bt)$. All points and all tangent vectors have this form.
5. (Punctured plane) For $M = \mathbb{R}^2 - \{0\}$ with the induced metric and $p \in M$, $\mathscr{E}_p = \mathbb{R}^2 - \{-sp : s \ge 1\}$ and $\exp_p(v) = p + v$. If $v = -p$, then $I_{p,v} = \{t \in \mathbb{R} : t < 1\}$.
:::

## 직관

구면에서 한 방향으로 똑바로 걸으면 구면의 중심을 지나는 평면을 벗어날 까닭이 없습니다. 그 평면의 왼쪽과 오른쪽이 똑같이 생겼기 때문입니다. 그래서 측지선은 큰 원을 돕니다. 북극에서 사방으로 동시에 출발한 사람들은 반 바퀴를 돈 순간 모두 남극에서 만납니다. 북극에서 펼친 지도는 그래서 반지름이 $\pi r$인 원판이고, 원판의 테두리 전체가 남극 한 점으로 모입니다((2)의 (ii)).

상반평면은 아래쪽으로 갈수록 눈금이 촘촘해서 같은 눈짐작의 길이도 더 길게 재집니다. 옆으로 멀리 갈 때에는 위쪽으로 올라갔다가 내려오는 편이 낫습니다. 눈에 보이는 측지선이 반원인 것은 이 때문입니다. 바닥 $x_2 = 0$은 눈으로는 가깝지만, 일정한 속력으로 곧장 내려가는 사람은 아무리 오래 걸어도 바닥에 닿지 못합니다.

원기둥은 세로로 잘라 펼치면 평평한 띠입니다. 띠의 직선을 다시 말면 나선이 됩니다.

## 증명

:::idea
측지선은 점과 속도로 하나뿐이므로, 답의 식을 적고 측지선의 조건과 초기 조건을 확인하면 된다. 유도 계량에서는 가속도가 접공간과 직교하는지 보고, 상반평면에서는 좌표의 방정식에 넣는다. 구면의 지수 사상의 역은 아크코사인으로 적는다.
:::

:::hint
구면의 점 $q \ne \pm p$가 주어졌을 때, $\langle p, q \rangle$에서 얼마나 돌았는지를, $q$에서 $p$ 방향의 성분을 뺀 것에서 출발 방향을 읽는다.
:::

:::hint
상반평면에서 접벡터 $v$를 $p_2$로 나누면 단위원의 점이 되도록 시각을 미리 맞추어 놓는다.
:::

:::proof
"측지선 (n)"은 리만 측지선, "지수 (n)"은 지수 사상의 번호이다.

**(1).** $E$의 기저 $b_1, \dots, b_k$로 만든 국소 매개화 $\psi(u) = \sum_i u_ib_i$에 대한 $g$의 성분은 상수이므로(리만 계량의 예의 (7)) 크리스토펠 기호는 모두 $0$이다([[levi-civita-connection|레비치비타 접속]]의 (4)). $\psi$를 $\psi^{-1}(W)$로 제한하면 $W$의 국소 매개화이고, 측지선 (1)에 의해 $W$ 안의 매끄러운 곡선이 측지선인 것은 정확히 좌표의 이계 도함수가 모두 $0$일 때이다. 곧 $p + tv$ 꼴일 때이다. $0$을 품고 모든 점 $t$에서 $p + tv \in W$인 구간 전체의 합집합을 $L$이라 하면 $L$은 그런 구간 가운데 가장 큰 것이다($W$가 열린집합이므로 그런 구간이 있다). $\gamma_{p,v}$는 $p + tv$ 꼴이므로 $I_{p,v} \subseteq L$이고, $L$ 위의 $p + tv$는 측지선이므로 측지선 (4)의 (ii)에 의해 $L \subseteq I_{p,v}$이다.

**(2).** $x$에서의 값이 $\lVert x \rVert^2 - r^2$인 함수의 전미분은 $h$를 $2\langle x, h \rangle$로 보내므로 $\lVert x \rVert = r$인 점에서 전사이다. [[local-parametrization-of-a-manifold|국소 매개화, 그래프, 방정식]]의 (1)의 (ii)와 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (3)에서 다양체라는 것과 접공간의 식이 나온다. 닫힌집합이고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다.

(i) 진술의 식의 오른쪽을 $\gamma(t)$라 하자. $\langle p, v \rangle = 0$이고 $\lVert v \rVert/\omega = r$이므로
$$
\begin{aligned}
&\lVert \gamma(t) \rVert^2 \\
&\quad = r^2(\cos\omega t)^2 + r^2(\sin\omega t)^2 \\
&\quad = r^2
\end{aligned}
$$
이다. $\gamma''(t) = -\omega^2\gamma(t)$이므로 $\gamma''(t)$는 $T_{\gamma(t)}\mathbb{S}^n(r)$과 직교하고, 측지선 (7)에 의해 $\gamma$는 측지선이다. $\gamma(0) = p$, $\gamma'(0) = v$이고 $\mathbb{R}$ 전체에서 정의되므로 측지선 (4)에 의해 $\gamma_{p,v} = \gamma$이다.

(ii) $\lVert v \rVert = \pi r$이면 $\omega = \pi$이므로 $\exp_p(v) = -p$이다. $V = \{v \in T_p\mathbb{S}^n(r) : \lVert v \rVert < \pi r\}$라 하자. $v \in V$, $v \ne 0$이면 $0 < \omega < \pi$이고
$$
\langle p, \exp_p(v) \rangle = r^2\cos\omega
$$
이므로 $\exp_p(v)$는 $p$도 $-p$도 아니다. 거꾸로 $q \in \mathbb{S}^n(r)$이고 $q \ne \pm p$라 하자. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]과 그 등호의 조건에 의해 $\kappa = r^{-2}\langle p, q \rangle$는 $-1 < \kappa < 1$을 만족한다. $\lVert q - \kappa p \rVert^2 = r^2(1 - \kappa^2)$이므로
$$
\mathscr{L}(q) = \frac{\arccos\kappa}{\sqrt{1 - \kappa^2}}\,(q - \kappa p)
$$
는 $T_p\mathbb{S}^n(r)$의 원소이고 노름이 $r\arccos\kappa$이며 이것은 $0$과 $\pi r$ 사이의 수이다([[inverse-cosine|아크코사인]]의 (3)과 (5)). $v = \mathscr{L}(q)$이면 $\omega = \arccos\kappa$, $\cos\omega = \kappa$, $\sin\omega = \sqrt{1 - \kappa^2}$이므로 $\exp_p(v) = \kappa p + (q - \kappa p) = q$이다. $v \in V$, $v \ne 0$이고 $\exp_p(v) = q$이면 $\kappa = \cos\omega$이고 $q - \kappa p = \omega^{-1}(\sin\omega)v$이므로 $\mathscr{L}(q) = v$이다. 그러므로 $\exp_p$는 $V$에서 $\mathbb{S}^n(r) - \{-p\}$로 가는 전단사이고, $q \ne p$에서 그 역은 $\mathscr{L}$이다.

$\exp_p$는 매끄럽다(지수 (2)). $\arccos$의 미분계수는 $-(1 - y^2)^{-1/2}$이므로 $\arccos$는 $(-1, 1)$에서 매끄럽고, $\mathscr{L}$은 $\mathbb{S}^n(r) - \{p, -p\}$에서 매끄럽다. $p$ 근방을 보자. 지수 (3)의 $V_0$을 $V$에 포함되게 줄이면($V_0$과 $V$의 교집합으로 바꾼다) $\exp_p(V_0)$은 $p$를 품는 열린집합이고, $V_0$에서의 역은 매끄러우며, $\exp_p$가 $V$에서 단사이므로 이것은 $V$에서의 역을 $\exp_p(V_0)$으로 제한한 것이다. 따라서 역은 모든 점에서 매끄럽다.

**(3).** [[connection-examples|접속과 평행 운반의 예]]의 (1)의 (i)에 의해 $0$이 아닌 크리스토펠 기호는 $\Gamma^2_{11} = 1/x_2$, $\Gamma^1_{12} = \Gamma^1_{21} = -1/x_2$, $\Gamma^2_{22} = -1/x_2$이다. 측지선 (1)의 방정식은
$$
\begin{gathered}
x_1'' - \frac{2x_1'x_2'}{x_2} = 0, \\
x_2'' + \frac{(x_1')^2 - (x_2')^2}{x_2} = 0
\end{gathered}
$$
이다.

(i) $x_1' = 0$이고 $x_2' = \sigma x_2$, $x_2'' = \sigma^2x_2$이므로 두 식이 성립한다. 속력은 $|x_2'|/x_2 = |\sigma|$이다.

(ii) $C = \cosh t$, $S = \sinh t$로 쓰면 $C^2 - S^2 = 1$이고
$$
\begin{aligned}
&x_1' = \frac{\rho}{C^2}, \qquad x_1'' = -\frac{2\rho S}{C^3}, \\
&x_2' = -\frac{\rho S}{C^2}, \\
&x_2'' = -\frac{\rho}{C} + \frac{2\rho S^2}{C^3}
\end{aligned}
$$
이다. $x_2'/x_2 = -S/C$이므로 첫째 식의 왼쪽은 $-2\rho S/C^3 + 2\rho S/C^3 = 0$이다. 둘째 식의 왼쪽에 $C^3/\rho$를 곱하면 $-C^2 + 2S^2 + 1 - S^2 = 0$이다. 속력의 제곱은
$$
\begin{aligned}
\frac{(x_1')^2 + (x_2')^2}{x_2^2} &= \frac{1 + S^2}{C^2} \\
&= 1
\end{aligned}
$$
이다. $(\tanh t)^2 + 1/C^2 = 1$이므로 상은 반원에 포함된다. 반원의 점 $x$에서는 $x_2 > 0$이므로 $|(x_1 - c)/\rho| < 1$이고, $\tanh$는 $\mathbb{R}$에서 $(-1, 1)$로 가는 전단사이므로 $\tanh t = (x_1 - c)/\rho$인 $t$가 있다. 이때 $\rho/C = \sqrt{\rho^2 - (x_1 - c)^2} = x_2$이다.

(iii) $v_1 = 0$이면 (i)에서 $a = p_1$, $b = p_2$, $\sigma = v_2/p_2$로 둔다. $v_1 \ne 0$이라 하자. $\lambda = |v|_g = \lVert v \rVert/p_2$라 하고 $\alpha$를 부호가 $v_1$과 같고 절댓값이 $\lambda$인 수라 하자. $|v_2/(\alpha p_2)| = |v_2|/\lVert v \rVert < 1$이므로 $\tanh s = -v_2/(\alpha p_2)$인 실수 $s$가 있다. $\rho = p_2\cosh s$, $c = p_1 - \rho\tanh s$로 둔 (ii)의 곡선을 $\gamma$라 하면 $\gamma(s) = p$이고
$$
\alpha\gamma'(s) = \alpha p_2\Bigl(\frac{1}{\cosh s},\ -\tanh s\Bigr)
$$
이다. 둘째 성분은 $v_2$이다. $1/\cosh s = \sqrt{1 - (\tanh s)^2} = |v_1|/\lVert v \rVert$이고 $\alpha p_2$는 부호가 $v_1$과 같고 절댓값이 $\lVert v \rVert$이므로 첫째 성분은 $v_1$이다. 측지선 (5)에 의해 $\gamma(\alpha t + s)$는 $\mathbb{R}$ 위의 측지선이고 $0$에서의 값과 속도가 $p$와 $v$이므로 $\gamma_{p,v}$이다.

**(4).** $\mathbb{S}^1 = \mathbb{S}^1(1)$은 (2)에 의해, $\mathbb{S}^1 \frown \mathbb{R}^1$은 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 다양체이다. 점 $q$에서의 접공간은 $q_1v_1 + q_2v_2 = 0$인 $v$ 전체이다((2)와 다양체의 접공간의 (6)). $q = (\cos\alpha, \sin\alpha, z)$이면 이것은 진술의 $v$의 꼴이고, $\mathbb{S}^1$의 모든 점은 $(\cos\alpha, \sin\alpha)$ 꼴이다. 진술의 곡선을 $\gamma$라 하면 $\gamma''(t) = -a^2(\cos(\alpha + at), \sin(\alpha + at), 0)$이고 이것은 $\gamma(t)$에서의 접공간과 직교한다. $\gamma(0) = p$, $\gamma'(0) = v$이므로 측지선 (7)과 (4)에서 결론이 나온다.

**(5).** (1)에서 $E = \mathbb{R}^2$, $W = M$이다. 지수 (2)에 의해 $v \in \mathscr{E}_p$인 것은 정확히 $1 \in I_{p,v}$일 때, 곧 모든 $t \in [0, 1]$에서 $p + tv \ne 0$일 때이다. $p + tv = 0$인 $t \in [0, 1]$이 있는 것은 정확히 $v = -t^{-1}p$인 $0 < t \le 1$이 있을 때이고, $s = t^{-1}$로 쓰면 $v = -sp$, $s \ge 1$이다. $v = -p$이면 $p + tv = (1 - t)p$이고 이것이 $0$인 것은 $t = 1$일 때뿐이다.
:::

## 예시와 반례

:::example[지구 위의 두 도시]
반지름이 $r$인 구면의 두 점 $p$, $q$가 적도에서 경도가 $\pi/2$만큼 떨어져 있다고 합시다. $\langle p, q \rangle = 0$이므로 $\arccos 0 = \pi/2$이고, $p$에서 $q$로 가는 접벡터 $v = \tfrac{\pi}{2}q$의 길이는 $\tfrac{\pi}{2}r$입니다. $q$를 그대로 접벡터로 볼 수 있는 것은 $q$가 $p$와 직교하기 때문입니다.
:::

:::example[상반평면에서 옆 점으로 가기]
$p = (-1, 1)$과 $q = (1, 1)$을 지나는 반원은 $c = 0$, $\rho = \sqrt{2}$입니다. $p$는 $\tanh t = -1/\sqrt{2}$인 시각에, $q$는 $\tanh t = 1/\sqrt{2}$인 시각에 지나므로 그 사이의 길이는 $2\operatorname{artanh}(1/\sqrt{2})$이고 약 $1.763$입니다. 수평선을 따라가면 높이가 $1$로 일정하므로 길이가 $2$입니다. 반원 쪽이 짧습니다.
:::

:::counterexample[위도선은 적도가 아니면 측지선이 아니다]
단위구면에서 $0 < \theta_0 < \pi$이고 $\gamma(t) = (\sin\theta_0\cos t, \sin\theta_0\sin t, \cos\theta_0)$이라 합시다. 속력은 $\sin\theta_0$으로 일정하지만 $\gamma''(t) = (-\sin\theta_0\cos t, -\sin\theta_0\sin t, 0)$과 남쪽 접벡터 $(\cos\theta_0\cos t, \cos\theta_0\sin t, -\sin\theta_0)$의 내적은 $-\sin\theta_0\cos\theta_0$입니다. 이것이 $0$인 것은 $\theta_0 = \pi/2$일 때뿐입니다.
:::

:::counterexample[원기둥에서 두 점을 잇는 측지선은 하나가 아니다]
(4)에서 $p = (1, 0, 0)$, $q = (1, 0, 1)$이라 합시다. 정수 $k$마다 $a = 2\pi k$, $b = 1$인 측지선은 시각 $1$에 $q$에 닿습니다. $k = 0$이면 수직선이고, $k$가 $0$이 아니면 $|k|$바퀴를 도는 나선입니다. 길이는 $\sqrt{4\pi^2k^2 + 1}$이므로 서로 다른 길이의 측지선이 한없이 많습니다.
:::

## 확인 질문

:::check[구면에서 $\lVert v \rVert = 2\pi r$이면 $\exp_p(v)$는 무엇인가?]
$\omega = 2\pi$이므로 $\cos\omega = 1$, $\sin\omega = 0$이고 $\exp_p(v) = p$입니다. 큰 원을 한 바퀴 돌아 제자리로 옵니다.
:::

:::check[(5)에서 원점을 향해 가는 측지선과 지수 사상의 (6)은 서로 맞는가?]
맞습니다. $I_{p,-p}$는 위로 유계이므로 (6)에 의해 $M$의 모든 콤팩트 집합을 결국 벗어나야 합니다. 실제로 콤팩트 집합 $C \subseteq M$은 원점에서 어떤 양수 $\delta$ 이상 떨어져 있고, $(1 - t)p$의 노름은 $t$가 $1$에 가까워지면 $\delta$보다 작아집니다.
:::
