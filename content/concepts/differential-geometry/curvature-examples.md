---
title: 곡률의 계산
title_en: "Computing Curvature"
aliases: ["상반공간의 곡률", "곱 계량의 곡률", "등각 계량의 곡률", "극좌표 꼴 계량의 곡률", "curvature of the hyperbolic upper half-space", "curvature of a product metric", "curvature of a conformally flat metric"]
kind: proposition
field: differential-geometry
msc: ["53B20", "53A35"]
level: undergrad
summary: "극좌표 꼴의 계량, 유클리드 계량을 함수로 나눈 계량, 곱 계량의 리만 곡률과 단면곡률을 계산한다. 상반공간의 단면곡률이 −1로 일정하다는 것과, 식 하나로 모든 실수를 상수곡률로 갖는 계량을 얻는다는 것을 보이고, 곱 공간에서 두 인자에 걸친 평면의 단면곡률이 0이 되는 것을 확인한다."
requires: [riemann-curvature-tensor, sectional-curvature, ricci-and-scalar-curvature, riemannian-metric-examples, levi-civita-connection, connection-examples, derivatives-of-cosine-and-sine, hyperbolic-cosine-and-sine, periodicity-of-trigonometric-functions, definition-of-pi, smooth-manifold-examples, smooth-manifold-in-rn, gauss-and-mean-curvature]
proof: full
sources:
  - ref: chua-riemannian-geometry
    loc: "Sectional curvature 소소절 (원고 334–402행)"
    checked: original
    note: "계산에 쓰는 단면곡률의 정의와 상수곡률의 식이 있다. 이 항목의 계량들은 크리스토펠 기호를 구해 리만 곡률의 좌표의 식에 넣어 직접 계산했다."
  - ref: bishop-riemannian-geometry
    loc: "5.3 Length and Energy, Example 5.14, Example 5.15, Example 5.16, p.34"
    checked: original
    note: "출처는 야코비 방정식의 예로 단위구면의 곡률을 적고, 쌍곡기하에서는 부호가 반대라고 말한다. 이 항목의 (3)의 (i), (5)의 (i)의 값과 맞는다."
  - ref: martelli-geometric-topology
    loc: "1.2.10 Constant sectional curvature, Example 1.2.16, p.21; 2.4.1 Area and curvature, Corollary 2.4.2, p.68–69"
    checked: original
    note: "Example 1.2.16 은 유클리드 공간의 곡률이 0 이고 반지름이 R 인 구면의 곡률이 1/R² 이라고 증명 없이 적는다((5)의 (i)). Corollary 2.4.2 는 쌍곡공간의 단면곡률이 −1 이라는 것을 쌍곡원판의 넓이의 전개에서 얻고, (3)의 (i)은 같은 값을 상반공간의 크리스토펠 기호로 계산한다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
[[riemann-curvature-tensor|리만 곡률]] $R$, [[sectional-curvature|단면곡률]] $K_g$와 $R^0(v, w)z = g(w, z)v - g(v, z)w$, [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 기호를 쓴다. $n$은 자연수이고 $\langle \cdot, \cdot \rangle$과 $\lVert \cdot \rVert$는 $\mathbb{R}^n$의 표준내적과 그 노름, $e_1, \dots, e_n$은 표준기저이다. $i = j$이면 $\delta_{ij} = 1$, 아니면 $\delta_{ij} = 0$이다. $\mathbb{R}^n$의 열린집합에서 좌표 벡터장 $\partial_i$는 값이 $e_i$인 상수 사상이다. 계량들은 [[riemannian-metric-examples|리만 계량의 예]]의 것이다.

1. (극좌표 꼴) $J \subseteq \mathbb{R}$가 열린구간이고 $f : J \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. $O \subseteq \{(r, \theta) \in \mathbb{R}^2 : r \in J\}$가 열린집합이고 계량이 $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$이면
   $$
   K_g(r, \theta) = -\frac{f''(r)}{f(r)}
   $$
   이다. 특히 $f(r) = r$($r > 0$)이면 $0$, $f(r) = \sin r$($0 < r < \pi$)이면 $1$, $f(r) = \sinh r$($r > 0$)이면 $-1$이다.
2. (유클리드 계량을 함수로 나눈 것) $O \subseteq \mathbb{R}^n$이 열린집합이고 $\varphi : O \to \mathbb{R}$가 매끄러우며 값이 양수라 하자. 계량은 $g_x(v, w) = \varphi(x)^{-2}\langle v, w \rangle$이다. $\varphi_i = \partial_i\varphi$, $\varphi_{ij} = \partial_i\partial_j\varphi$, $\mu = \sum_i \varphi_i^2$으로 쓴다.
   - (i) 모든 $i, j, k$에서
     $$
     \begin{aligned}
     &R(\partial_i, \partial_j)\partial_k \\
     &= \frac{1}{\varphi}\Bigl(\varphi_{jk}\partial_i - \varphi_{ik}\partial_j \\
     &\quad + \delta_{jk}\sum_{l=1}^{n} \varphi_{il}\partial_l \\
     &\quad - \delta_{ik}\sum_{l=1}^{n} \varphi_{jl}\partial_l\Bigr) \\
     &\quad - \frac{\mu}{\varphi^2}\bigl(\delta_{jk}\partial_i - \delta_{ik}\partial_j\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $i \ne j$이면 $K_g(\partial_i, \partial_j) = \varphi(\varphi_{ii} + \varphi_{jj}) - \mu$이다.
   - (iii) $x \in O$이고 실수 $c$가 있어 모든 $i, j$에서 $\varphi_{ij}(x) = c\,\delta_{ij}$이면, $x$에서의 모든 평면의 단면곡률은 $2c\,\varphi(x) - \mu(x)$이다.
   - (iv) $n = 2$이고 $h : O \to \mathbb{R}$가 매끄러우며 $g_x(v, w) = \exp(2h(x))\langle v, w \rangle$이면 $K_g = -\exp(-2h)(\partial_1\partial_1h + \partial_2\partial_2h)$이다.
3. (상수곡률의 예)
   - (i) 상반공간 $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$의 계량 $g_x(v, w) = x_n^{-2}\langle v, w \rangle$은 상수곡률 $-1$을 갖는다. 곧
     $$
     \begin{aligned}
     &R(v, w)z \\
     &\quad = -g(w, z)v + g(v, z)w
     \end{aligned}
     $$
     이다.
   - (ii) $\kappa$가 실수이고 $O_\kappa = \{x \in \mathbb{R}^n : 1 + \kappa\lVert x \rVert^2 > 0\}$이라 하자. $O_\kappa$ 위의 계량
     $$
     g_x(v, w) = \frac{4\langle v, w \rangle}{(1 + \kappa\lVert x \rVert^2)^2}
     $$
     은 상수곡률 $\kappa$를 갖는다.
4. (곱) $(M, g)$가 $m$차원, $(L, h)$가 $\ell$차원 리만 다양체이고 $m$, $\ell$은 자연수이며 $M \frown L$에 곱 계량 $g \oplus h$를 준다. $R^g$, $R^h$, $R$를 차례로 $g$, $h$, $g \oplus h$의 리만 곡률이라 하자. $p \in M$, $q \in L$이고 $v_1, v_2, v_3 \in T_pM$, $w_1, w_2, w_3 \in T_qL$이다.
   - (i) $R(v_1 \frown w_1, v_2 \frown w_2)(v_3 \frown w_3)$은 $\bigl(R^g(v_1, v_2)v_3\bigr) \frown \bigl(R^h(w_1, w_2)w_3\bigr)$과 같다.
   - (ii) $v_1$, $v_2$가 일차독립이면 $v_1 \frown 0$과 $v_2 \frown 0$이 이루는 평면의 단면곡률은 $K_g(v_1, v_2)$이다. $L$ 쪽도 같다. $v_1 \ne 0$이고 $w_2 \ne 0$이면 $v_1 \frown 0$과 $0 \frown w_2$가 이루는 평면의 단면곡률은 $0$이다.
   - (iii) $\operatorname{Ric}_{g \oplus h}(v_1 \frown w_1, v_2 \frown w_2)$는 $\operatorname{Ric}_g(v_1, v_2) + \operatorname{Ric}_h(w_1, w_2)$이고, $p \frown q$에서의 스칼라 곡률은 $\operatorname{scal}_g(p) + \operatorname{scal}_h(q)$이다.
5. (구면과 그 곱)
   - (i) $\rho > 0$이면 $\{x \in \mathbb{R}^3 : \lVert x \rVert = \rho\}$에 유도 계량을 준 것은 상수곡률 $\rho^{-2}$을 갖는다.
   - (ii) $\mathbb{S}^2 \subseteq \mathbb{R}^3$과 $\mathbb{R}^1$에 유도 계량을 주고 $\mathbb{S}^2 \frown \mathbb{R}^1$에 곱 계량을 주자. 점 $p \frown q$에서 $b_1, b_2$가 $T_p\mathbb{S}^2$의 정규직교 기저이면 $b_1 \frown 0$, $b_2 \frown 0$, $0 \frown e_1$은 정규직교 기저이고, 두 개씩 고른 세 평면의 단면곡률은 $1$, $0$, $0$이다. 따라서 이것은 상수곡률이 아니다.
   - (iii) $m = \ell = 1$인 곱, 이를테면 원기둥 $\mathbb{S}^1 \frown \mathbb{R}^1$과 $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$에서는 $R = 0$이다.
:::

:::english
We use the notation $R$, $K_g$, $\operatorname{Ric}$, $\operatorname{scal}$ and $R^0(v, w)z = g(w, z)v - g(v, z)w$. Let $n$ be a positive integer. On an open subset of $\mathbb{R}^n$ the coordinate vector field $\partial_i$ is the constant map with value $e_i$.

1. (Polar form) Let $J \subseteq \mathbb{R}$ be an open interval, $f : J \to \mathbb{R}$ smooth and positive, $O \subseteq \{(r, \theta) : r \in J\}$ open, and $g_{(r, \theta)}(v, w) = v_1w_1 + f(r)^2v_2w_2$. Then $K_g(r, \theta) = -f''(r)/f(r)$. In particular the value is $0$ for $f(r) = r$ ($r > 0$), $1$ for $f(r) = \sin r$ ($0 < r < \pi$) and $-1$ for $f(r) = \sinh r$ ($r > 0$).
2. (The Euclidean metric divided by a function) Let $O \subseteq \mathbb{R}^n$ be open, $\varphi : O \to \mathbb{R}$ smooth and positive, and $g_x(v, w) = \varphi(x)^{-2}\langle v, w \rangle$. Write $\varphi_i = \partial_i\varphi$, $\varphi_{ij} = \partial_i\partial_j\varphi$ and $\mu = \sum_i \varphi_i^2$.
   - (i) $R(\partial_i, \partial_j)\partial_k = \varphi^{-1}(\varphi_{jk}\partial_i - \varphi_{ik}\partial_j + \delta_{jk}\sum_l \varphi_{il}\partial_l - \delta_{ik}\sum_l \varphi_{jl}\partial_l) - \varphi^{-2}\mu(\delta_{jk}\partial_i - \delta_{ik}\partial_j)$.
   - (ii) For $i \ne j$, $K_g(\partial_i, \partial_j) = \varphi(\varphi_{ii} + \varphi_{jj}) - \mu$.
   - (iii) If $x \in O$ and $\varphi_{ij}(x) = c\,\delta_{ij}$ for some real $c$ and all $i$, $j$, every plane at $x$ has sectional curvature $2c\,\varphi(x) - \mu(x)$.
   - (iv) If $n = 2$ and $g_x(v, w) = \exp(2h(x))\langle v, w \rangle$ with $h : O \to \mathbb{R}$ smooth, then $K_g = -\exp(-2h)(\partial_1\partial_1h + \partial_2\partial_2h)$.
3. (Constant curvature)
   - (i) The metric $g_x(v, w) = x_n^{-2}\langle v, w \rangle$ on the upper half-space $\mathsf{U}^n = \{x \in \mathbb{R}^n : x_n > 0\}$ has constant curvature $-1$; that is, $R(v, w)z = -g(w, z)v + g(v, z)w$.
   - (ii) For real $\kappa$ let $O_\kappa = \{x \in \mathbb{R}^n : 1 + \kappa\lVert x \rVert^2 > 0\}$. The metric $g_x(v, w) = 4\langle v, w \rangle / (1 + \kappa\lVert x \rVert^2)^2$ on $O_\kappa$ has constant curvature $\kappa$.
4. (Products) Let $(M, g)$ and $(L, h)$ be Riemannian manifolds of positive dimensions $m$ and $\ell$, and give $M \frown L$ the product metric $g \oplus h$. Let $R^g$, $R^h$, $R$ be the Riemann curvatures of $g$, $h$, $g \oplus h$. Let $p \in M$, $q \in L$, $v_1, v_2, v_3 \in T_pM$ and $w_1, w_2, w_3 \in T_qL$.
   - (i) $R(v_1 \frown w_1, v_2 \frown w_2)(v_3 \frown w_3) = (R^g(v_1, v_2)v_3) \frown (R^h(w_1, w_2)w_3)$.
   - (ii) If $v_1$, $v_2$ are linearly independent, the plane spanned by $v_1 \frown 0$ and $v_2 \frown 0$ has sectional curvature $K_g(v_1, v_2)$; likewise for $L$. If $v_1 \ne 0$ and $w_2 \ne 0$, the plane spanned by $v_1 \frown 0$ and $0 \frown w_2$ has sectional curvature $0$.
   - (iii) $\operatorname{Ric}_{g \oplus h}(v_1 \frown w_1, v_2 \frown w_2) = \operatorname{Ric}_g(v_1, v_2) + \operatorname{Ric}_h(w_1, w_2)$, and the scalar curvature at $p \frown q$ is $\operatorname{scal}_g(p) + \operatorname{scal}_h(q)$.
5. (Spheres and their products)
   - (i) For $\rho > 0$ the set $\{x \in \mathbb{R}^3 : \lVert x \rVert = \rho\}$ with the induced metric has constant curvature $\rho^{-2}$.
   - (ii) Give $\mathbb{S}^2 \subseteq \mathbb{R}^3$ and $\mathbb{R}^1$ the induced metrics and $\mathbb{S}^2 \frown \mathbb{R}^1$ the product metric. If $b_1, b_2$ is an orthonormal basis of $T_p\mathbb{S}^2$, then $b_1 \frown 0$, $b_2 \frown 0$, $0 \frown e_1$ is an orthonormal basis at $p \frown q$, and the three planes spanned by two of these vectors have sectional curvatures $1$, $0$, $0$. Hence this is not a space of constant curvature.
   - (iii) If $m = \ell = 1$, for example for the cylinder $\mathbb{S}^1 \frown \mathbb{R}^1$ and for $\mathbb{S}^1 \frown \mathbb{S}^1 \subseteq \mathbb{R}^4$, then $R = 0$.
:::

## 직관

극좌표 꼴의 계량에서 $f(r)$는 중심에서 $r$만큼 떨어진 원이 얼마나 긴지를 나타냅니다. 각이 $\theta$만큼 벌어진 두 반직선은 거리 $r$에서 대략 $f(r)\theta$만큼 떨어져 있습니다. $f'' = 0$이면 두 길은 고르게 벌어지고 평면과 같습니다. $f'' < 0$이면 벌어지는 속도가 점점 줄고, 구면에서처럼 다시 모이기도 합니다. $f'' > 0$이면 벌어지는 속도가 점점 늡니다. 곡률 $-f''/f$의 부호가 이 세 경우를 가릅니다.

(2)의 계량은 각은 유클리드 공간과 같고 길이의 눈금만 점마다 다릅니다. $\varphi$가 작은 곳에서는 눈금이 촘촘해서 같은 그림이 더 길게 재어집니다. 눈금이 점마다 다르다는 것만으로도 공간이 굽습니다. 상반공간은 바닥으로 갈수록 눈금이 끝없이 촘촘해지는 공간이고, 어느 점의 어느 평면을 보아도 굽은 정도가 $-1$입니다.

곱 공간에서는 두 인자가 서로 간섭하지 않습니다. $M$ 쪽으로 한 걸음, $L$ 쪽으로 한 걸음 가는 일은 순서를 바꾸어도 똑같습니다. 그래서 두 쪽에 한 발씩 걸친 평면의 단면곡률은 $0$입니다.

## 증명

:::idea
크리스토펠 기호를 구해 리만 곡률의 좌표의 식에 넣는다. (2)는 $\nabla_{\partial_i}\partial_j$를 벡터장의 식으로 써서 한 번 더 미분하면 첨자가 네 개인 합을 다루지 않아도 된다. (3)은 이계 편도함수의 행렬이 단위행렬의 실수배인 경우이다.
:::

:::hint
(2)에서 $a_i = \varphi_i/\varphi$, $P = \sum_l a_l\partial_l$로 두면 $\nabla_{\partial_i}\partial_j = -a_j\partial_i - a_i\partial_j + \delta_{ij}P$이다. $\nabla_{\partial_i}P$를 먼저 계산하라.
:::

:::hint
(4)에서 곱 매개화에 대한 계량의 행렬은 두 덩어리로 나뉘고, 각 덩어리는 자기 쪽 변수에만 따른다. 두 쪽의 첨자가 섞인 크리스토펠 기호는 어떻게 되는가?
:::

:::proof
"곡률 (n)", "단면 (n)", "리치 (n)"은 [[riemann-curvature-tensor|리만 곡률]], [[sectional-curvature|단면곡률]], [[ricci-and-scalar-curvature|리치 곡률과 스칼라 곡률]]의 번호이고, "레비치비타 (n)"은 [[levi-civita-connection|레비치비타 접속]]의 번호이다.

**(1).** [[connection-examples|접속과 평행 운반의 예]]의 (2)에 의해 $0$이 아닐 수 있는 크리스토펠 기호는 $\Gamma^1_{22} = -ff'$과 $\Gamma^2_{12} = \Gamma^2_{21} = f'/f$이다. 곡률 (2)에서
$$
\begin{aligned}
R^1_{122} &= \partial_1\Gamma^1_{22} - \Gamma^2_{12}\Gamma^1_{22} \\
&= -(ff')' + (f')^2 \\
&= -ff''
\end{aligned}
$$
이다. 적지 않은 항은 모두 $0$이다. $g_{12} = 0$이므로 $g(R(\partial_1, \partial_2)\partial_2, \partial_1) = -ff''$이고, 이것을 $g_{11}g_{22} = f^2$으로 나눈다. $r'' = 0$, $\sin'' = -\sin$([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)), $\sinh'' = \sinh$([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4))이고, 주어진 구간에서 세 함수는 양수이다. $0 < r < \pi$이면 $\sin r = \cos(r - \pi/2)$이고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)) $|r - \pi/2| < \pi/2$이므로 양수이며([[definition-of-pi|원주율]]의 (2)의 (iii)), $r > 0$이면 쌍곡코사인과 쌍곡사인의 (3)의 (ii)에 의해 $\sinh r > 0$이다.

**(2).** (i) $a_i = \varphi_i/\varphi$라 하자. $g_{ij} = \varphi^{-2}\delta_{ij}$, $g^{ij} = \varphi^2\delta_{ij}$이고 $\partial_kg_{ij} = -2\varphi^{-2}a_k\delta_{ij}$이므로 레비치비타 (4)에서
$$
\Gamma^k_{ij} = -a_i\delta_{jk} - a_j\delta_{ik} + a_k\delta_{ij}
$$
이다. $\nabla_i = \nabla_{\partial_i}$, $P = \sum_l a_l\partial_l$로 쓰면 이것은
$$
\nabla_i\partial_j = -a_i\partial_j - a_j\partial_i + \delta_{ij}P
$$
라는 말이다. $a_{ij} = \partial_ia_j = \varphi_{ij}/\varphi - a_ia_j$라 하면 $a_{ij} = a_{ji}$이고
$$
\begin{aligned}
\nabla_iP &= \sum_{l=1}^{n} a_{il}\partial_l + \sum_{l=1}^{n} a_l\nabla_i\partial_l \\
&= \sum_{l=1}^{n} a_{il}\partial_l - a_iP \\
&\quad - \Bigl(\sum_{l=1}^{n} a_l^2\Bigr)\partial_i + a_iP \\
&= \sum_{l=1}^{n} a_{il}\partial_l - \frac{\mu}{\varphi^2}\partial_i
\end{aligned}
$$
이다. 또
$$
\begin{aligned}
&\nabla_i\nabla_j\partial_k \\
&= \nabla_i\bigl(-a_j\partial_k - a_k\partial_j + \delta_{jk}P\bigr) \\
&= -a_{ij}\partial_k - a_j\nabla_i\partial_k - a_{ik}\partial_j \\
&\quad - a_k\nabla_i\partial_j + \delta_{jk}\nabla_iP
\end{aligned}
$$
이다. $i$와 $j$를 바꾼 것을 빼면 $a_{ij}\partial_k$와 $a_k\nabla_i\partial_j$는 대칭이므로 지워지고
$$
\begin{aligned}
&R(\partial_i, \partial_j)\partial_k \\
&= a_{jk}\partial_i - a_{ik}\partial_j \\
&\quad - a_j\nabla_i\partial_k + a_i\nabla_j\partial_k \\
&\quad + \delta_{jk}\nabla_iP - \delta_{ik}\nabla_jP
\end{aligned}
$$
이다. 가운데 줄은
$$
\begin{aligned}
&-a_j\bigl(-a_i\partial_k - a_k\partial_i + \delta_{ik}P\bigr) \\
&\quad + a_i\bigl(-a_j\partial_k - a_k\partial_j + \delta_{jk}P\bigr) \\
&= a_ja_k\partial_i - a_ia_k\partial_j \\
&\quad + \delta_{jk}a_iP - \delta_{ik}a_jP
\end{aligned}
$$
이다. $a_{ij} + a_ia_j = \varphi_{ij}/\varphi$이고 $a_iP = \sum_l a_ia_l\partial_l$이므로
$$
\begin{aligned}
\nabla_iP + a_iP = \frac{1}{\varphi}\sum_{l=1}^{n} \varphi_{il}\partial_l - \frac{\mu}{\varphi^2}\partial_i
\end{aligned}
$$
이다. 모두 모으면 진술의 식이다.

(ii) (i)에서 $k = j \ne i$로 놓으면 $\partial_i$의 계수는 $\varphi^{-1}(\varphi_{jj} + \varphi_{ii}) - \varphi^{-2}\mu$이다. $g(R(\partial_i, \partial_j)\partial_j, \partial_i)$는 여기에 $\varphi^{-2}$을 곱한 것이고, 이것을 $g_{ii}g_{jj} = \varphi^{-4}$으로 나눈다.

(iii) $x$에서 (i)의 오른쪽은
$$
\Bigl(\frac{2c}{\varphi} - \frac{\mu}{\varphi^2}\Bigr)(\delta_{jk}\partial_i - \delta_{ik}\partial_j)
$$
이다. $R^0(\partial_i, \partial_j)\partial_k = \varphi^{-2}(\delta_{jk}\partial_i - \delta_{ik}\partial_j)$이므로 이것은 $(2c\varphi - \mu)R^0(\partial_i, \partial_j)\partial_k$이다. 양쪽이 세 자리에서 선형이므로 $R = (2c\varphi - \mu)R^0$이고, 단면 (3)을 쓴다.

(iv) $\varphi = \exp(-h)$라 하면 $\varphi^{-2} = \exp(2h)$이고 $\varphi_i = -\varphi\,\partial_ih$, $\varphi_{ii} = \varphi\bigl((\partial_ih)^2 - \partial_i\partial_ih\bigr)$이다. (ii)에 넣으면
$$
\begin{aligned}
K_g &= \varphi(\varphi_{11} + \varphi_{22}) - (\varphi_1^2 + \varphi_2^2) \\
&= -\varphi^2(\partial_1\partial_1h + \partial_2\partial_2h)
\end{aligned}
$$
이다.

**(3).** (i) (2)에서 $\varphi(x) = x_n$이다. $\varphi_{ij} = 0$이고 $\mu = 1$이므로 (2)의 (iii)에서 $c = 0$이고 모든 평면의 단면곡률이 $-1$이다. 식은 단면 (3)이다. (ii) $\varphi(x) = (1 + \kappa\lVert x \rVert^2)/2$이면 $\varphi_i = \kappa x_i$, $\varphi_{ij} = \kappa\delta_{ij}$, $\mu = \kappa^2\lVert x \rVert^2$이다. $c = \kappa$이므로 단면곡률은
$$
\begin{aligned}
&2\kappa\varphi(x) - \kappa^2\lVert x \rVert^2 \\
&= \kappa(1 + \kappa\lVert x \rVert^2) - \kappa^2\lVert x \rVert^2 \\
&= \kappa
\end{aligned}
$$
이다. $n = 1$이면 평면이 없어 (i), (ii)의 상수곡률은 약속에 의해 성립하고, (i)의 식은 양쪽이 모두 $0$이다.

**(4).** (i) $p$와 $q$를 상에 품는 국소 매개화 $\psi$와 $\chi$를 잡고 $u \frown u'$에서의 값이 $\psi(u) \frown \chi(u')$인 국소 매개화를 쓴다. 이것에 대한 계량의 행렬은 리만 계량의 예의 (4)에 의해 앞 $m$개 첨자끼리는 $g$의 행렬, 뒤 $\ell$개 첨자끼리는 $h$의 행렬이고 나머지는 $0$이다. 역행렬도 그렇다. 앞 덩어리는 $u$에만, 뒤 덩어리는 $u'$에만 따른다.

첨자 $i$, $j$, $k$가 모두 같은 쪽이 아니면 $\Gamma^k_{ij} = 0$이다. 레비치비타 (4)의 합에서 $g^{kl}$이 $0$이 아니려면 $l$은 $k$와 같은 쪽이어야 한다. 그때 $\partial_ig_{jl}$이 $0$이 아니려면 $j$와 $i$도 그쪽이어야 하고, $\partial_jg_{il}$과 $\partial_lg_{ij}$도 그렇기 때문이다. 세 첨자가 같은 쪽이면 $\Gamma^k_{ij}$는 그 쪽 계량의 크리스토펠 기호이고 그 쪽 변수에만 따른다. 그러므로 곡률 (2)의 식에서 $i$, $j$, $k$, $l$이 모두 같은 쪽이 아니면 $R^l_{ijk} = 0$이고, 같은 쪽이면 $R^l_{ijk}$는 그 쪽 계량의 것이다. 앞쪽 좌표 벡터장의 값은 $\partial_i^\psi(p) \frown 0$, 뒤쪽은 $0 \frown \partial_j^\chi(q)$이므로 좌표 벡터장에서 (i)이 성립하고, 선형성에 의해 모두 성립한다.

(ii) 앞의 둘은 (i)에서 바로 나온다. $R(v_1 \frown 0, 0 \frown w_2)(0 \frown w_2)$는 $(R^g(v_1, 0)0) \frown (R^h(0, w_2)w_2) = 0$이다.

(iii) $T_pM$과 $T_qL$의 정규직교 기저 $b_1, \dots, b_m$과 $b'_1, \dots, b'_\ell$에서 $b_i \frown 0$들과 $0 \frown b'_j$들은 곱 계량의 정규직교 기저이다. 리치 (1)의 합을 이 기저로 쓰고 (i)을 넣으면 앞 $m$개 항의 합이 $\operatorname{Ric}_g(v_1, v_2)$, 뒤 $\ell$개 항의 합이 $\operatorname{Ric}_h(w_1, w_2)$이다. 스칼라 곡률은 이것을 기저에서 더한 것이다.

**(5).** (i) 이 집합은 $2$차원 다양체이고($\rho = 1$이면 [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)이고, 일반적인 $\rho$는 $x$를 $\rho x$로 보내는 미분동형으로 옮긴다. [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (4)), 국소 매개화 $\psi$는 $\lVert \psi(u) \rVert = \rho$인 정칙 매개 곡면이다. 단면 (5)의 (ii)와 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]]의 (6)의 (ii)에 의해 단면곡률은 $\rho^{-2}$이다. (ii) 정규직교인 것은 곱 계량의 정의에서 바로 나오고, 값은 (i)과 (4)의 (ii)이다. (iii) 곡률 (5)의 (i)에 의해 $R^g = 0$, $R^h = 0$이므로 (4)의 (i)에서 나온다.
:::

## 예시와 반례

:::example[기울어진 평면]
(5)의 (ii)의 공간에서 $v = b_1 \frown 0$과 $w = b_2 \frown e_1$이 이루는 평면을 봅시다. (4)의 (i)에 의해 분자는 $\langle R^g(b_1, b_2)b_2, b_1 \rangle = 1$이고, $|v|^2|w|^2 - 0 = 1 \cdot 2 = 2$이므로 단면곡률은 $1/2$입니다. 평면을 돌리면 값이 $1$에서 $0$까지 이어져 변합니다.
:::

:::example[구면의 세 얼굴]
상수곡률 $1$인 $2$차원 계량을 이 항목에서 세 번 만났습니다. $\mathbb{R}^3$의 단위구면, $dr^2 + (\sin r)^2d\theta^2$, 그리고 (3)의 (ii)에서 $\kappa = 1$, $n = 2$인 $4(1 + \lVert x \rVert^2)^{-2}\langle v, w \rangle$입니다. 마지막 것은 평면 전체에 정해져 있고, 원점에서 먼 곳일수록 길이가 짧게 재어집니다. $\kappa = -1$이면 (ii)의 식은 단위 원판의 계량이 됩니다.
:::

:::counterexample[계량의 식이 상수가 아니어도 평평할 수 있다]
$\mathbb{R}^2$에서 $h(x) = x_1x_2$라 하고 계량을 $\exp(2x_1x_2)\langle v, w \rangle$로 정합시다. $\partial_1\partial_1h = \partial_2\partial_2h = 0$이므로 (2)의 (iv)에 의해 단면곡률은 $0$입니다. 눈금이 점마다 다르지만 굽어 있지 않습니다. $h(x) = \lVert x \rVert^2/2$이면 $K_g = -2\exp(-\lVert x \rVert^2)$로 모든 점에서 음수이고 상수가 아닙니다.
:::

:::counterexample[두 인자가 상수곡률이어도 곱은 그렇지 않다]
$M$과 $L$이 둘 다 상수곡률 $1$인 구면 $\mathbb{S}^2$이면 곱에는 단면곡률이 $1$인 평면과 $0$인 평면이 함께 있습니다. 일반적으로 $m \ge 2$이거나 $\ell \ge 2$인 곱이 상수곡률 $\kappa$를 가지면, 섞인 평면의 값이 $0$이므로 $\kappa = 0$이고 $R = 0$입니다.
:::

## 확인 질문

:::check[극좌표 꼴에서 $K_g = 0$이 되는 $f$는 무엇인가?]
$f'' = 0$이므로 $f(r) = ar + b$ 꼴이고 값이 양수인 것입니다. $f(r) = r$는 평면, $f(r) = 1$은 원기둥을 펼친 것, $a$가 $0$과 $1$ 사이인 $f(r) = ar$는 원뿔을 펼친 것에 해당합니다. 원뿔의 옆면은 꼭짓점을 빼면 평평합니다.
:::

:::check[상반공간의 계량에 $4$를 곱하면 단면곡률은 얼마인가?]
$-1/4$입니다. 단면곡률의 (4)의 (ii)에 의해 계량을 $c$배 하면 단면곡률은 $c^{-1}$배가 됩니다. 같은 방법으로 상수곡률이 주어진 음수인 계량을 모두 상반공간의 계량의 실수배로 얻을 수 있습니다. 상수곡률 $\kappa < 0$을 원하면 $c = -1/\kappa$를 곱합니다.
:::
