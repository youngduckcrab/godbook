---
title: 크루제–라비아르 요소
title_en: The Crouzeix–Raviart Element for the Stokes Equations
aliases: [크루제-라비아르 요소, 크루제–라비아르 유한요소, 비적합 일차 요소, 변의 가운데에서 이은 일차 요소, Crouzeix-Raviart element, nonconforming linear element, nonconforming P1-P0 pair]
kind: theorem
field: partial-differential-equations
msc: ["65N30", "76D07", "76M10"]
level: grad
summary: "삼각형마다 일차식인 속도를 변의 가운데 점에서만 이어 붙이고 압력은 삼각형마다 상수로 두는 유한요소이다. 변마다의 평균을 읽는 사상이 기울기의 평균을 그대로 지킨다는 것에서, 어떤 삼각형 분할에서도 원래의 상수로 하한-상한 조건이 성립하고 계산한 속도의 발산이 삼각형마다 0 임을 증명한다."
requires: [linear-finite-elements-on-triangles, l2-space-of-an-open-set, saddle-point-problem-and-brezzi-theorem, divergence-and-the-inf-sup-condition, change-of-variables-on-open-sets, sobolev-space-h1-zero, restriction-and-zero-extension-in-l2, cauchy-schwarz-inequality]
proof: full
sources:
  - ref: apel-kempf-linke-merdon-crouzeix-raviart
    loc: "2.4절, 어림 공간의 정의 (p.7), 보간의 정의 (p.8), 보조정리 3 (p.9), 3절, 보조정리 4 (p.9), 보조정리 5 와 그 뒤의 설명 (p.10)"
    checked: original
    note: "출처는 2차원과 3차원에서 면의 무게중심에서 값이 이어지는 조각마다 일차인 함수의 공간으로 이 요소를 정하고, 보간을 면마다의 평균으로 정한다. 보간이 기울기의 노름을 늘리지 않는다는 보조정리 4 는 다른 논문의 증명을 가리키고, 보조정리 5 에서 모든 분할의 하한-상한 조건을 얻으며 그 상수로 원래의 상수를 쓸 수 있다고 적는다. (3)과 (4)가 이것이다. 분할을 잘게 하면 이산 상수가 단조롭게 줄어든다는 결과도 인용하며, 예 '정사각형에서 잰 상수'의 표에서 보이는 모습이 그것이다. 이 항목은 평면으로 좁히고, 변마다의 평균이 기울기의 평균을 지킨다는 것을 삼각형 하나의 적분으로 증명한다. 기저와 삼각형 하나의 몫의 계산은 이 사이트에서 썼다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^2$의 공집합이 아닌 유계 열린집합이고 $\mathcal{T}$는 그 [[linear-finite-elements-on-triangles|삼각형 분할]]이다. 삼각형 $K$의 꼭짓점 $p_1, p_2, p_3$, 일차식 $\lambda_i$, 넓이 $|K|$, 내부 $K^\circ$는 그 항목의 것이다. $p_i$의 맞은편 변을 $e_i$, 그 가운데 점을 $m_i$, 길이를 $|e_i|$, $e_i$에서 $K$의 바깥을 향하는 단위법벡터를 $\hat{n}_i$로 쓴다($\nu$는 동점성계수이다). 변 $e$의 두 끝이 $a$, $b$일 때
$$
\int_ew = |e|\int_0^1w(a + t(b - a))\,dt
$$
이고 이것을 $|e|$로 나눈 것을 $e$ 위의 평균이라 한다. $\partial\Omega$에 포함되지 않는 변을 안쪽 변이라 한다. 안쪽 변에는 두 끝이 아닌 $\Omega$의 점이 있으므로 안쪽 변은 정확히 두 삼각형의 변이다.

**속도의 공간 $X_h$.** 삼각형 $K \in \mathcal{T}$마다 성분이 일차식인 $v_K : K \to \mathbb{R}^2$를 하나씩 정한 것 $v = (v_K)$로서 다음을 만족하는 것 전체이다.

- 안쪽 변 $e$를 가지는 두 삼각형 $K$, $K'$에서 $v_K$와 $v_{K'}$의 값이 $e$의 가운데 점에서 같다.
- $\partial\Omega$에 포함되는 변의 가운데 점에서 $v_K$의 값이 $0$이다.

$Dv_K$는 $(i, j)$ 성분이 $\partial_j(v_K)_i$인 상수 행렬이고, $\operatorname{div}v_K$도 상수이다. 행렬의 내적은 성분끼리 곱해 더한 것이고 $|\cdot|$은 그 노름이다.
$$
\begin{aligned}
\langle D_hv, D_hw \rangle &= \sum_{K \in \mathcal{T}}|K|\langle Dv_K, Dw_K \rangle, \\
\lVert D_hv \rVert &= \langle D_hv, D_hv \rangle^{1/2}
\end{aligned}
$$

**압력의 공간 $M_h$.** 삼각형마다 수 $q_K$를 하나씩 정한 것으로서 $\sum_K|K|q_K = 0$인 것 전체이다. $q \in M_h$는 $K^\circ$에서 $q_K$인 함수가 주는 [[l2-space-of-an-open-set|𝐋²(Ω)]]의 원소로도 본다. $\langle q, \operatorname{div}_hv \rangle = \sum_K|K|q_K\operatorname{div}v_K$로 쓴다.

**크루제–라비아르 요소**는 이 두 공간의 쌍이다. $v$는 변을 건널 때 가운데 점에서만 이어지므로 $X_h$는 $\mathbf{H}^1_0(\Omega)^2$의 부분공간이 아니다.

다음이 성립한다.

1. (삼각형 하나) $w$가 $K$를 포함하는 열린집합에서 연속미분가능한 실함수이면 $j = 1, 2$에서
   $$
   \int_{K^\circ}\partial_jw = \sum_{i=1}^{3}(\hat{n}_i)_j\int_{e_i}w
   $$
   이고 $\operatorname{grad}\lambda_i = -\frac{|e_i|}{2|K|}\hat{n}_i$이다. 일차식 $w$의 $e_i$ 위의 평균은 $w(m_i)$이다.
2. (기저) $\lVert D_h\cdot \rVert$는 $X_h$의 노름이다. 안쪽 변 $e$마다, $e = e_i$인 삼각형에서는 $1 - 2\lambda_i$이고 나머지 삼각형에서는 $0$인 $\varphi_e$를 정하면, $(\varphi_e, 0)$과 $(0, \varphi_e)$ 전체는 $X_h$의 기저이다. 곧 $X_h$의 차원은 안쪽 변의 개수의 두 배이다. 삼각형 하나의 몫은 $k \ne i$일 때
   $$
   \begin{aligned}
   &\int_{K^\circ}\langle \operatorname{grad}(1 - 2\lambda_i), \\
   &\qquad \operatorname{grad}(1 - 2\lambda_k) \rangle \\
   &\quad = \frac{|e_i||e_k|}{|K|}\langle \hat{n}_i, \hat{n}_k \rangle, \\
   &\int_{K^\circ}\partial_j(1 - 2\lambda_i) = |e_i|(\hat{n}_i)_j
   \end{aligned}
   $$
   이고, 첫 식은 $k = i$일 때도 성립한다.
3. (**변의 평균을 읽는 사상**) 모든 $v \in \mathbf{H}^1_0(\Omega)^2$에 대하여, 모든 $K \in \mathcal{T}$에서
   $$
   D(\Pi v)_K = \frac{1}{|K|}\int_{K^\circ}\mathsf{D}v
   $$
   인 $\Pi v \in X_h$가 정확히 하나 있다. 오른쪽의 $(i, j)$ 성분은 $\mathsf{D}_jv_i$와 $K^\circ$의 지시함수가 주는 원소의 내적을 $|K|$로 나눈 것이다. $\Pi$는 선형이고
   $$
   \begin{aligned}
   \lVert D_h\Pi v \rVert &\le \lVert \mathsf{D}v \rVert, \\
   \langle q, \operatorname{div}_h\Pi v \rangle &= \langle q, \operatorname{div}v \rangle
   \end{aligned}
   $$
   이 모든 $q \in M_h$에서 성립한다. $v$의 성분이 $C_c^\infty(\Omega)$의 함수이면 $(\Pi v)_K(m_i)$는 $e_i$ 위의 $v$의 평균이다.
4. (**모든 분할에서 같은 하한-상한 상수**) $\beta > 0$이고, 평균이 $0$인 모든 $q \in \mathbf{L}^2(\Omega)$에서
   $$
   \beta\lVert q \rVert \le \sup_{\lVert \mathsf{D}v \rVert \le 1}\langle q, \operatorname{div}v \rangle
   $$
   라 하자. 상한은 $v \in \mathbf{H}^1_0(\Omega)^2$에 걸친 것이다. 그러면 모든 $q \in M_h$에서
   $$
   \beta\lVert q \rVert \le \sup_{\lVert D_hv \rVert \le 1}\langle q, \operatorname{div}_hv \rangle
   $$
   이다. 상한은 $v \in X_h$에 걸친 것이다.
5. (**이산 스토크스 문제**) (4)의 $\beta$가 있고 $\nu > 0$이며 $F : X_h \to \mathbb{R}$가 선형이라 하자. 모든 $v \in X_h$와 $q \in M_h$에서
   $$
   \begin{aligned}
   &\nu\langle D_hu_h, D_hv \rangle - \langle p_h, \operatorname{div}_hv \rangle \\
   &\quad = F(v), \\
   &\langle q, \operatorname{div}_hu_h \rangle = 0
   \end{aligned}
   $$
   인 $(u_h, p_h) \in X_h \times M_h$가 정확히 하나 있다. 모든 $K$에서 $\operatorname{div}(u_h)_K = 0$이다. 모든 $v$에서 $|F(v)| \le c\lVert D_hv \rVert$이면 $\lVert D_hu_h \rVert \le c/\nu$, $\lVert p_h \rVert \le 2c/\beta$이다.
:::

:::english
Let $\Omega$ be a nonempty bounded open subset of $\mathbb{R}^2$ with a triangulation $\mathcal{T}$. The vertices $p_i$, the affine functions $\lambda_i$, the area $|K|$ and the interior $K^\circ$ of a triangle $K$ are those of the entry on linear finite elements. Let $e_i$ be the edge opposite $p_i$, $m_i$ its midpoint, $|e_i|$ its length and $\hat{n}_i$ the unit normal on $e_i$ pointing out of $K$; the letter $\nu$ is the viscosity. For an edge $e$ with end points $a$, $b$ put $\int_ew = |e|\int_0^1w(a + t(b - a))\,dt$; divided by $|e|$ this is the mean over $e$. An edge not contained in $\partial\Omega$ is called interior. It contains points of $\Omega$ besides its end points, so it belongs to exactly two triangles.

**Velocity space $X_h$.** All families $v = (v_K)$ of maps $v_K : K \to \mathbb{R}^2$ with affine components such that the values of the two neighbours agree at the midpoint of every interior edge, and the value is $0$ at the midpoint of every edge in $\partial\Omega$. Put $\langle D_hv, D_hw \rangle = \sum_K|K|\langle Dv_K, Dw_K \rangle$ and $\lVert D_hv \rVert = \langle D_hv, D_hv \rangle^{1/2}$.

**Pressure space $M_h$.** All families $(q_K)$ of numbers with $\sum_K|K|q_K = 0$, also regarded as elements of $\mathbf{L}^2(\Omega)$. We write $\langle q, \operatorname{div}_hv \rangle = \sum_K|K|q_K\operatorname{div}v_K$.

The **Crouzeix–Raviart element** is this pair of spaces. Since $v$ is continuous across edges only at midpoints, $X_h$ is not a subspace of $\mathbf{H}^1_0(\Omega)^2$.

1. (One triangle) If $w$ is continuously differentiable on an open set containing $K$, then $\int_{K^\circ}\partial_jw = \sum_i(\hat{n}_i)_j\int_{e_i}w$, and $\operatorname{grad}\lambda_i = -\frac{|e_i|}{2|K|}\hat{n}_i$. The mean of an affine $w$ over $e_i$ is $w(m_i)$.
2. (Basis) $\lVert D_h\cdot \rVert$ is a norm on $X_h$. For each interior edge $e$ let $\varphi_e$ be $1 - 2\lambda_i$ on the triangles with $e = e_i$ and $0$ on the others. The elements $(\varphi_e, 0)$ and $(0, \varphi_e)$ form a basis of $X_h$, so its dimension is twice the number of interior edges. One triangle contributes $\int_{K^\circ}\langle \operatorname{grad}(1 - 2\lambda_i), \operatorname{grad}(1 - 2\lambda_k) \rangle = \frac{|e_i||e_k|}{|K|}\langle \hat{n}_i, \hat{n}_k \rangle$, also for $k = i$, and $\int_{K^\circ}\partial_j(1 - 2\lambda_i) = |e_i|(\hat{n}_i)_j$.
3. (The map reading edge means) For every $v \in \mathbf{H}^1_0(\Omega)^2$ there is exactly one $\Pi v \in X_h$ with $D(\Pi v)_K = |K|^{-1}\int_{K^\circ}\mathsf{D}v$ for all $K$, the entries on the right being inner products of $\mathsf{D}_jv_i$ with the indicator of $K^\circ$, divided by $|K|$. The map $\Pi$ is linear, $\lVert D_h\Pi v \rVert \le \lVert \mathsf{D}v \rVert$, and $\langle q, \operatorname{div}_h\Pi v \rangle = \langle q, \operatorname{div}v \rangle$ for all $q \in M_h$. If the components of $v$ are in $C_c^\infty(\Omega)$, then $(\Pi v)_K(m_i)$ is the mean of $v$ over $e_i$.
4. (The same inf-sup constant on every triangulation) Let $\beta > 0$ satisfy $\beta\lVert q \rVert \le \sup\{\langle q, \operatorname{div}v \rangle : v \in \mathbf{H}^1_0(\Omega)^2, \lVert \mathsf{D}v \rVert \le 1\}$ for all $q \in \mathbf{L}^2(\Omega)$ of mean $0$. Then $\beta\lVert q \rVert \le \sup\{\langle q, \operatorname{div}_hv \rangle : v \in X_h, \lVert D_hv \rVert \le 1\}$ for all $q \in M_h$.
5. (Discrete Stokes problem) Assume $\beta$ as in (4), $\nu > 0$ and $F : X_h \to \mathbb{R}$ linear. There is exactly one $(u_h, p_h) \in X_h \times M_h$ with $\nu\langle D_hu_h, D_hv \rangle - \langle p_h, \operatorname{div}_hv \rangle = F(v)$ and $\langle q, \operatorname{div}_hu_h \rangle = 0$ for all $v \in X_h$, $q \in M_h$. Moreover $\operatorname{div}(u_h)_K = 0$ for every $K$. If $|F(v)| \le c\lVert D_hv \rVert$ for all $v$, then $\lVert D_hu_h \rVert \le c/\nu$ and $\lVert p_h \rVert \le 2c/\beta$.
:::

## 직관

삼각형 하나에 드나드는 양은 세 변에서 정해집니다. 그러니 속도를 꼭짓점이 아니라 변에서 읽는 것이 자연스럽습니다. 변의 가운데 점의 값 하나는 일차식에서 그 변 위의 평균과 같고, 법선 방향의 성분에 변의 길이를 곱하면 그 변을 지나는 양이 됩니다. 이웃한 두 삼각형이 가운데 점에서 같은 값을 가지면 한쪽에서 나간 양이 다른 쪽으로 그대로 들어갑니다.

그 대신 함수가 변을 따라 이어지지 않습니다. 가운데 점에서만 못을 박은 타일처럼 양 끝에서는 조금씩 벌어집니다. 이런 요소를 비적합 요소라 부릅니다. 꼭짓점에서 이으면 자유도가 모자라 압력을 감당하지 못할 수 있는데, 변은 꼭짓점보다 많으므로 여유가 생깁니다.

(3)이 이 항목의 중심입니다. 아무 속도 $v$나 변마다 평균만 읽어 $X_h$로 옮깁니다. 그러면 삼각형마다 기울기가 원래 기울기의 평균이 됩니다. 평균을 내면 제곱의 합은 늘지 않으므로 크기가 커지지 않고, 발산의 평균도 그대로이므로 조각마다 상수인 압력은 바뀐 것을 알아차리지 못합니다. 이것은 [[saddle-point-problem-and-brezzi-theorem|브레치의 정리]] 항목의 포르탱 판정법과 같은 생각이고, 늘어나는 배수가 $1$이라서 하한-상한 조건의 상수를 하나도 잃지 않습니다. 삼각형이 아무리 납작해도 그렇습니다.

(4)와 (5)의 가정에 있는 $\beta$는 영역만의 수입니다. 볼록한 다각형처럼 사슬 영역이면 [[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (3)이 그런 $\beta$를 줍니다.

## 증명

:::idea
(1)은 삼각형을 기준 삼각형으로 펴고 두 변의 방향으로 미분적분학의 기본정리를 쓴다. 그러면 변마다의 평균을 맞춘 일차식의 기울기가 원래 기울기의 평균이라는 것이 바로 나온다. 매끄러운 $v$에서 얻은 것을 $\mathbf{H}^1_0$으로 넓힐 때는 유한차원 부분공간이 닫혀 있다는 것만 쓴다.
:::

:::hint
$\widehat{K} = \{(s, t) : s, t > 0,\ s + t < 1\}$에서 $\int_{\widehat{K}}\partial_s\widehat{w}$를 $s$로 먼저 적분하면 두 변 위의 적분의 차가 된다.
:::

:::hint
$\lVert D_hv \rVert = 0$이면 $v$는 삼각형마다 상수이다. 한 삼각형의 안에서 꼭짓점을 피해 곧게 나아가 $\partial\Omega$에 닿을 때까지 건너는 변들을 보라.
:::

:::proof
**(1).** $\widehat{w}(s, t) = w(p_1 + s(p_2 - p_1) + t(p_3 - p_1))$로 둔다. [[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)와 (3)에 의해 $\widehat{K}$ 위의 적분에 $2|K|$를 곱하면 $K^\circ$ 위의 적분이다. $w$의 $e_i$ 위의 평균을 $\overline{w}_i$라 하자. $t$마다 $s$로 먼저 적분하면
$$
\begin{aligned}
&\int_{K^\circ}\langle \operatorname{grad}w, p_2 - p_1 \rangle = 2|K|\int_{\widehat{K}}\partial_s\widehat{w} \\
&= 2|K|\int_0^1\bigl(\widehat{w}(1 - t, t) - \widehat{w}(0, t)\bigr)\,dt \\
&= 2|K|(\overline{w}_1 - \overline{w}_2)
\end{aligned}
$$
이다. 같은 방법으로 $p_3 - p_1$ 방향에서는 $2|K|(\overline{w}_1 - \overline{w}_3)$이다.

$c \in \mathbb{R}^2$라 하자. $\langle \operatorname{grad}\lambda_i, p_k - p_1 \rangle = \lambda_i(p_k) - \lambda_i(p_1)$이므로 두 벡터 $p_2 - p_1$, $p_3 - p_1$과 내적하여 보면
$$
\begin{aligned}
c &= \langle c, \operatorname{grad}\lambda_2 \rangle(p_2 - p_1) \\
&\quad + \langle c, \operatorname{grad}\lambda_3 \rangle(p_3 - p_1)
\end{aligned}
$$
이다(양쪽의 $\operatorname{grad}\lambda_2$, $\operatorname{grad}\lambda_3$과의 내적이 같고 이 두 벡터는 일차독립이다). $\lambda_1 + \lambda_2 + \lambda_3 = 1$이므로 세 기울기의 합은 $0$이고, 위의 두 식에서
$$
\begin{aligned}
&\int_{K^\circ}\langle \operatorname{grad}w, c \rangle \\
&\ = -2|K|\sum_i\langle c, \operatorname{grad}\lambda_i \rangle\overline{w}_i
\end{aligned} \qquad (\mathrm{A})
$$
이다. $\lambda_i$는 $e_i$에서 $0$이고 $K$에서 $0$ 이상이므로 $\operatorname{grad}\lambda_i$는 $-\hat{n}_i$의 양의 배수이다. 그 크기는 $p_i$에서 $e_i$까지의 높이의 역수이고 높이는 $2|K|/|e_i|$이다. 이것을 (A)에 넣고 $c$를 표준기저의 벡터로 두면 첫 식이다. 일차식은 $t$의 일차식을 $0$에서 $1$까지 적분하는 것이므로 평균이 가운데 값이다.

**(2).** $\lVert D_hv \rVert = 0$이라 하자. $v_K$는 모두 상수이다. $K$의 내부의 점에서 출발하는 반직선 가운데 $\mathcal{T}$의 꼭짓점을 지나지 않는 것을 잡는다. 꼭짓점은 유한 개이므로 그런 것이 있다. $\Omega$는 유계이므로 이 반직선은 $\overline{\Omega}$를 떠난다. 처음으로 $\partial\Omega$에 닿을 때까지 지나는 삼각형을 차례로 적으면 이웃한 둘은 안쪽 변을 함께 가지고 마지막 삼각형은 $\partial\Omega$에 포함되는 변을 가진다. 상수는 가운데 점에서 같으므로 차례로 같고 마지막 것은 $0$이다. 따라서 $v_K = 0$이다. 나머지 노름의 성질은 내적의 꼴에서 나온다.

$1 - 2\lambda_i$는 $m_i$에서 $1$이고, 다른 두 변의 가운데 점에서는 $\lambda_i = \tfrac12$이므로 $0$이다. 그래서 $\varphi_e$는 $e$의 가운데 점에서 $1$, 나머지 변의 가운데 점에서 $0$이고 $(\varphi_e, 0), (0, \varphi_e) \in X_h$이다. 일차식은 한 직선 위에 있지 않은 세 점 $m_1$, $m_2$, $m_3$의 값으로 정해지므로 $v \in X_h$는 안쪽 변의 가운데 점의 값을 계수로 하는 일차결합으로 하나로 쓰인다. $\operatorname{grad}(1 - 2\lambda_i) = \frac{|e_i|}{|K|}\hat{n}_i$이므로 나머지 두 식이 나온다.

**(3).** 행렬을 삼각형마다 하나씩 정한 것 전체의 공간을 $Y$라 하고, $v$에 오른쪽의 평균들을 보내는 사상을 $S : \mathbf{H}^1_0(\Omega)^2 \to Y$라 하자. $S$는 선형이고 연속이다. $v$의 성분이 $C_c^\infty(\Omega)$의 함수일 때 $e_i$ 위의 평균을 $m_i$에서의 값으로 하는 일차식 $v_K$를 삼각형마다 잡는다. 안쪽 변의 평균은 두 삼각형에서 같고 $\partial\Omega$의 변에서는 $0$이므로 $(v_K) \in X_h$이다. $v$와 $v_K$는 세 변에서 평균이 같으므로 (A)에 의해 $K^\circ$ 위의 기울기의 적분이 같고, $Dv_K$는 상수이므로 $Sv = (Dv_K)$이다. 곧 $Sv$는 $Y$의 부분공간 $Y_0 = \{(Dw_K) : w \in X_h\}$에 든다. $C_c^\infty(\Omega)^2$의 원소가 주는 것은 [[sobolev-space-h1-zero|공간 𝐇¹₀(Ω)]]의 정의에 의해 조밀하고 유한차원 공간의 부분공간 $Y_0$은 닫혀 있으므로, 모든 $v$에서 $Sv \in Y_0$이다. $Sv = (Dw_K)$인 $w \in X_h$는 (2)에 의해 하나뿐이다. 그것이 $\Pi v$이고, $S$가 선형이므로 $\Pi$도 선형이다.

[[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 (3)에 의해 $\Omega$ 위의 내적은 $K^\circ$마다의 내적의 합이다. 변들의 합집합은 뺄 수 있는 집합이기 때문이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\mathsf{D}_jv_i$의 $K^\circ$ 위의 적분의 제곱은 $|K|$와 $\lVert \operatorname{res}_{K^\circ}\mathsf{D}_jv_i \rVert^2$의 곱 이하이므로, $|K|$로 나누어 더하면 첫 부등식이다. 둘째 식은 $q$가 $K^\circ$마다 상수 $q_K$이므로
$$
\begin{aligned}
\langle q, \operatorname{div}v \rangle &= \sum_Kq_K\int_{K^\circ}\operatorname{div}v \\
&= \sum_K|K|q_K\operatorname{div}(\Pi v)_K
\end{aligned}
$$
에서 나온다.

**(4).** $v \in \mathbf{H}^1_0(\Omega)^2$, $\lVert \mathsf{D}v \rVert \le 1$이면 (3)에 의해 $\lVert D_h\Pi v \rVert \le 1$이고 $\langle q, \operatorname{div}v \rangle = \langle q, \operatorname{div}_h\Pi v \rangle$이다. $v$에 걸쳐 상한을 취하면 된다.

**(5).** $X_h$에 내적 $\langle D_hv, D_hw \rangle$를, $M_h$에 $\mathbf{L}^2(\Omega)$의 내적을 주고 [[saddle-point-problem-and-brezzi-theorem|안장점 문제와 브레치의 정리]]의 (2)를 쓴다. $a(u, v) = \nu\langle D_hu, D_hv \rangle$, $b(v, q) = -\langle q, \operatorname{div}_hv \rangle$, $\psi = 0$이다. 유한차원이므로 모든 형식이 유계이고, $A = \alpha = \nu$로 둘 수 있으며, $v$를 $-v$로 바꾸어도 상한은 같으므로 (4)가 하한-상한 조건이다. 두 어림도 그 정리에서 나온다.

$v \in X_h$이면 (1)에 의해
$$
\begin{aligned}
&\sum_K|K|\operatorname{div}v_K \\
&\quad = \sum_K\sum_{i=1}^{3}|e_i|\langle \hat{n}_i, v_K(m_i) \rangle = 0
\end{aligned}
$$
이다. 안쪽 변의 두 몫은 법벡터가 반대 방향이라 지워지고 $\partial\Omega$의 변에서는 값이 $0$이다. 따라서 $q_K = \operatorname{div}(u_h)_K$는 $M_h$의 원소이다. 둘째 식에 넣으면 $\sum_K|K|(\operatorname{div}(u_h)_K)^2 = 0$이다.
:::

## 예시와 반례

:::example[삼각형 두 개로 푸는 스토크스 방정식]
$\Omega = (0, 1)^2$을 왼쪽 아래에서 오른쪽 위로 가는 대각선으로 나눕니다. 안쪽 변은 대각선 하나이고 $\varphi = \varphi_e$의 기울기는 아래 삼각형에서 $(-2, 2)$, 위 삼각형에서 $(2, -2)$입니다. $X_h = \{(c_1\varphi, c_2\varphi)\}$는 $2$차원이고, $M_h$는 아래에서 $s$, 위에서 $-s$인 압력으로 $1$차원입니다.
$$
\begin{aligned}
\lVert D_hv \rVert^2 &= 8(c_1^2 + c_2^2), \\
\langle q, \operatorname{div}_hv \rangle &= 2s(c_2 - c_1)
\end{aligned}
$$
이므로 상한은 $|s| = \lVert q \rVert$이고 하한-상한 조건의 가장 좋은 상수는 $1$입니다. 힘이 상수 $(f_1, f_2)$이면 $\int\varphi = \tfrac13$입니다. 발산의 식에서 $c_1 = c_2 = c$이고, $v = (\varphi, \varphi)$와 $v = (-\varphi, \varphi)$를 넣으면
$$
c = \frac{f_1 + f_2}{48\nu}, \quad s = \frac{f_1 - f_2}{12}
$$
입니다.
:::

:::example[정사각형에서 잰 상수]
$(0, 1)^2$을 한 변에 $N$개씩 칸으로 나누고 칸마다 같은 방향의 대각선을 그으면 안쪽 변은 $3N^2 - 2N$개, 삼각형은 $2N^2$개입니다. $X_h$는 $6N^2 - 4N$차원이고 $M_h$는 $2N^2 - 1$차원입니다. 행렬로 계산한 하한-상한 조건의 가장 좋은 상수 $\beta_h$는 다음과 같습니다(반올림).

| $N$ | $X_h$의 차원 | $M_h$의 차원 | $\beta_h$ |
|---|---|---|---|
| $2$ | $16$ | $7$ | $0.781$ |
| $4$ | $80$ | $31$ | $0.670$ |
| $8$ | $352$ | $127$ | $0.586$ |
| $16$ | $1472$ | $511$ | $0.532$ |

격자를 잘게 하면 줄어들지만 (4)에 의해 정사각형의 $\beta$ 아래로는 내려가지 않습니다.
:::

:::counterexample[속도는 이어지지 않는다]
위의 삼각형 두 개에서 $\varphi$는 대각선의 양 끝에서도 두 삼각형의 값이 모두 $1$입니다. $\varphi = 1 - 2|x - y|$이므로 대각선에서는 이어집니다. 그러나 오른쪽 변 $x = 1$에서는 값이 $2y - 1$이라, 가운데 점에서만 $0$이고 모서리 $(1, 0)$에서는 $-1$입니다. 경계에서 $0$이라는 조건을 평균의 뜻으로만 지키는 것입니다. 그래서 오차를 어림할 때 변에서 벌어진 만큼의 항이 따로 나옵니다.
:::

## 확인 질문

:::check[안쪽 변이 하나도 없는 분할은 어떤 것인가? 그때 (5)는 무엇을 말하는가?]
어느 두 삼각형도 안쪽 변을 함께 가지지 않는 분할입니다. $X_h = \{0\}$입니다. 삼각형이 하나이면 $M_h = \{0\}$이라 답은 $u_h = 0$, $p_h = 0$입니다. 둘 이상이면 $\Omega$가 이어지지 않아서 삼각형마다 다른 상수인 압력의 상한이 $0$이 되므로 (4)의 $\beta$가 없고 (5)를 쓸 수 없습니다.
:::

:::check[$\operatorname{div}(u_h)_K = 0$이 모든 삼각형에서 성립하면 $u_h$의 한 변을 지나는 양은 어떻게 되는가?]
삼각형마다 세 변으로 나가는 양의 합이 $0$이고, 안쪽 변에서는 두 삼각형이 읽는 양이 크기가 같고 부호가 반대입니다. 그래서 유체의 양이 삼각형마다 정확히 맞습니다. 꼭짓점에서 이은 일차 요소에서 발산을 평균으로만 맞추면 이런 정확한 균형을 얻지 못할 수 있습니다.
:::
