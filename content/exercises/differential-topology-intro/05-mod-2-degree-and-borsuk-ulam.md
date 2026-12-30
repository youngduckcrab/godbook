---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[세 겹으로 접힌 구면]
$x \in \mathbb{R}^3$에 대하여
$$
F(x) = (x_1,\ x_2,\ 4x_3^3 - 3x_3)
$$
으로 두고, $\rho$를 노름으로 나누는 사상 $\mathbb{R}^3 - \{0_{\mathbb{R}^3}\} \to \mathbb{S}^2$라 하자.

1. $x \in \mathbb{S}^2$이면 $F(x) \ne 0_{\mathbb{R}^3}$임을 보여라. $f(x) = \rho(F(x))$로 정한 매끄러운 사상 $f : \mathbb{S}^2 \to \mathbb{S}^2$에서 $f^{-1}(e_1)$과 $f^{-1}(e_3)$을 구하라.
2. $e_1$이 $f$의 정칙값임을 보이고 $\deg_2 f$를 구하라.
3. 점을 세지 않고 $\deg_2 f$를 두 가지 방법으로 다시 구하라. 하나는 $f$가 홀함수라는 것을, 다른 하나는 $f$와 항등사상을 견주는 것을 쓴다.
:::

:::solution
1. $F(x) = 0_{\mathbb{R}^3}$이면 $x_1 = x_2 = 0$이므로 $x_3 = \pm 1$이고 $4x_3^3 - 3x_3 = x_3 \ne 0$이 되어 모순이다. $\rho$는 [[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)에 의해 매끄러우므로 $f$도 매끄럽다.

   $f(x) = e_1$인 것은 $F(x)$가 $e_1$의 양수배일 때, 곧 $x_1 > 0$, $x_2 = 0$, $x_3(4x_3^2 - 3) = 0$일 때이다. $x_1^2 + x_3^2 = 1$이므로
   $$
   \begin{aligned}
   f^{-1}(e_1) = \bigl\{&(1, 0, 0),\ \bigl(\tfrac{1}{2}, 0, \tfrac{\sqrt{3}}{2}\bigr), \\
   &\bigl(\tfrac{1}{2}, 0, -\tfrac{\sqrt{3}}{2}\bigr)\bigr\}
   \end{aligned}
   $$
   이다. $f(x) = e_3$이면 $x_1 = x_2 = 0$이고 $4x_3^3 - 3x_3 > 0$이다. $x_3 = 1$이면 이 값은 $1$, $x_3 = -1$이면 $-1$이므로 $f^{-1}(e_3) = \{e_3\}$이다.

2. $y \ne 0_{\mathbb{R}^3}$과 $h \in \mathbb{R}^3$에서 $\rho(y) = \langle y, y \rangle^{-1/2}y$를 미분하면
   $$
   \begin{aligned}
   &D\rho(y)h \\
   &\quad = \lVert y \rVert^{-1}\bigl(h - \langle h, \rho(y) \rangle\,\rho(y)\bigr)
   \end{aligned}
   $$
   이다. 따라서 $D\rho(y)h = 0$이면 $h$는 $y$의 실수배이다.

   $x \in f^{-1}(e_1)$이라 하자. $F(x) = x_1e_1$이고 $DF(x)$는 세 좌표에 차례로 $1$, $1$, $12x_3^2 - 3$을 곱하는 사상이다. $12x_3^2 - 3$은 $x_3 = 0$이면 $-3$, $x_3 = \pm\tfrac{\sqrt{3}}{2}$이면 $6$이므로 $0$이 아니다. $v \in T_x\mathbb{S}^2$이고 $d_xf(v) = 0$이라 하자. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (1)과 (3)에 의해 $D\rho(F(x))DF(x)v = 0$이므로 $DF(x)v$는 $e_1$의 실수배이고, $v_2 = v_3 = 0$이다. [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (1)에 의해 $\langle x, v \rangle = x_1v_1 = 0$이고 $x_1 > 0$이므로 $v = 0$이다. 곧 $d_xf$는 단사이고, 두 접공간의 차원이 모두 $2$이므로 전사이다.

   $e_1$은 정칙값이고 역상의 원소는 $3$개이므로 [[mod-2-degree|법 2 차수]]의 정의에 의해 $\deg_2 f = 1$이다. ($f^{-1}(e_3)$의 원소는 하나이다. 개수는 다르지만 둘 다 홀수이다.)

3. *홀함수.* $F(-x) = -F(x)$이므로 $f(-x) = -f(x)$이다. [[odd-maps-have-odd-winding-number|구면 위의 홀함수의 법 2 감음수]]의 (2)에 의해 $\deg_2 f = 1$이다.

   *항등사상과 견주기.* $f(x) = -x$인 $x \in \mathbb{S}^2$가 있으면 $F(x) = -cx$인 $c > 0$이 있다. $x_1 = -cx_1$, $x_2 = -cx_2$에서 $x_1 = x_2 = 0$이고, 그러면 $x_3 = \pm 1$, $F(x) = x$가 되어 모순이다. 따라서 매끄러운 호모토피의 (4)의 (ii)에 의해 $f$는 항등사상과 매끄럽게 호모토픽이고, 법 2 차수의 (4)와 (7)의 (i)에 의해 $\deg_2 f = 1$이다.
:::

:::exercise[8자 곡선 둘레의 법 2 감음수]
$F : \mathbb{R}^2 \to \mathbb{R}^2$를 $F(x) = (2x_1x_2,\ x_2)$로 정하고, $f = F|_{\mathbb{S}^1}$이라 하자. $f(\cos\theta, \sin\theta) = (\sin 2\theta, \sin\theta)$이고 $f$의 상은 원점에서 스스로 만나는 8자 모양의 곡선이다.

1. $z \in \mathbb{R}^2$일 때 $F(x) = z$인 $x \in \mathbb{R}^2$를 모두 구하고, $z \ne 0_{\mathbb{R}^2}$이면 $z$가 $F$의 정칙값임을 보여라.
2. $z \in \mathbb{R}^2 - f(\mathbb{S}^1)$일 때 $W_2(f, z) = 1$일 조건을 $z$의 좌표로 적어라. $z$가 $(\tfrac{1}{2}, \tfrac{1}{2})$, $(0, \tfrac{9}{10})$, $(\tfrac{3}{4}, \tfrac{1}{4})$, $(\tfrac{1}{10}, 0)$일 때 값을 구하라.
3. 원점을 품는 모든 열린집합에 $W_2(f, z) = 0$인 $z$와 $W_2(f, z) = 1$인 $z$가 함께 있음을 보여라. 이것이 $W_2(f, z)$가 $z$의 국소 상수 함수라는 것과 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
1. $F(x) = z$이면 $x_2 = z_2$이고 $2x_1z_2 = z_1$이다. $z_2 \ne 0$이면 해는 $\bigl(\tfrac{z_1}{2z_2}, z_2\bigr)$ 하나이다. $z_2 = 0$이고 $z_1 \ne 0$이면 해가 없다. $z = 0_{\mathbb{R}^2}$이면 해는 $x_2 = 0$인 $x$ 전체이다.

   $$
   DF(x) = \begin{pmatrix} 2x_2 & 2x_1 \\ 0 & 1 \end{pmatrix}
   $$
   의 행렬식은 $2x_2$이므로 $z_2 \ne 0$이면 하나뿐인 해에서 $DF(x)$는 가역이고 $z$는 정칙값이다. $z_2 = 0$, $z_1 \ne 0$이면 $z$는 $F$의 값이 아니므로 정칙값이다.

2. $W = C(0_{\mathbb{R}^2}, 1)$은 [[manifold-with-boundary|경계가 있는 다양체]]의 (9)의 (ii)에 의해 경계가 $\mathbb{S}^1$인 콤팩트 $2$차원 다양체이다. $f(e_1) = 0_{\mathbb{R}^2}$이므로 $z \notin f(\mathbb{S}^1)$이면 $z \ne 0_{\mathbb{R}^2}$이고, 1에 의해 $z$는 $F|_W$의 정칙값이다. [[mod-2-winding-number|법 2 감음수]]의 (3)에 의해 $W_2(f, z)$는 $W$에 드는 해의 개수의 짝홀이다. 해는 많아야 하나이므로 $W_2(f, z) = 1$인 것은 정확히
   $$
   z_2 \ne 0, \quad \Bigl(\frac{z_1}{2z_2}\Bigr)^2 + z_2^2 < 1
   $$
   일 때이다. (왼쪽이 $1$이면 해가 $\mathbb{S}^1$에 들어 $z \in f(\mathbb{S}^1)$이 된다.)

   네 점에서 왼쪽의 값을 셈하면 $(\tfrac{1}{2}, \tfrac{1}{2})$에서 $\tfrac{1}{4} + \tfrac{1}{4} = \tfrac{1}{2}$, $(0, \tfrac{9}{10})$에서 $\tfrac{81}{100}$, $(\tfrac{3}{4}, \tfrac{1}{4})$에서 $\tfrac{9}{4} + \tfrac{1}{16} > 1$이고, $(\tfrac{1}{10}, 0)$에서는 $z_2 = 0$이다. 어느 것도 $1$이 아니고 마지막 점은 $F$의 값이 아니므로 네 점은 모두 $f(\mathbb{S}^1)$ 밖에 있다. 값은 차례로 $1$, $1$, $0$, $0$이다.

3. $0 < s < 1$이면 $(0, s)$는 2의 조건을 만족하고 $s^2 \ne 1$이므로 $f(\mathbb{S}^1)$ 밖에 있으며 $W_2(f, (0, s)) = 1$이다. $(s, 0)$은 $F$의 값이 아니고 $W_2(f, (s, 0)) = 0$이다. $s$를 작게 잡으면 두 점은 원점을 품는 주어진 열린집합에 든다.

   법 2 감음수의 (1)은 $W_2(f, z)$가 열린집합 $\mathbb{R}^2 - f(\mathbb{S}^1)$에서 국소 상수 함수라고 말한다. 원점은 $f$의 값이므로 이 집합에 들지 않고, 원점에서는 $W_2$가 정해지지도 않는다.
:::

:::exercise[곱 사상의 법 2 차수]
$m, \ell \ge 0$이 정수이고, $M$, $L$은 콤팩트 $m$차원, $\ell$차원 다양체, $P$, $Q$는 공집합이 아닌 연결 $m$차원, $\ell$차원 다양체이며, $f : M \to P$와 $g : L \to Q$는 매끄럽다고 하자. $h : M \frown L \to P \frown Q$를 $h(x \frown y) = f(x) \frown g(y)$로 정한다.

1. $\deg_2 h$가 정해지고 $\deg_2 h = \deg_2 f \cdot \deg_2 g$임을 보여라.
2. $a$, $b$가 자연수일 때 $h : \mathbb{S}^1 \frown \mathbb{S}^1 \to \mathbb{S}^1 \frown \mathbb{S}^1$이 $z \frown w$를 $z^a \frown w^b$로 보낸다고 하자. 여기서 $\mathbb{S}^1$의 점은 절댓값이 $1$인 복소수로 본다. $\deg_2 h = 1$일 조건은 무엇인가?
3. $m \ge 1$이고 $M$과 $L$이 공집합이 아니고 연결이라 하자. $x_0 \in M$일 때 $x \frown y$를 $x_0 \frown y$로 보내는 사상 $M \frown L \to M \frown L$은 항등사상과 매끄럽게 호모토픽이 아님을 보여라.
:::

:::solution
1. [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 $M \frown L$과 $P \frown Q$는 $m + \ell$차원 다양체이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (4)의 (vii)에 의해 $M \frown L$은 콤팩트이고, 같은 항목의 (4)의 (v)와 [[product-of-connected-spaces|두 연결공간의 곱]]의 (1)에 의해 $P \frown Q$는 연결이다(이어 붙이기는 곱공간과의 위상동형이다). $h$는 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]]의 (3)과 (5)에 의해 매끄럽다. 따라서 $\deg_2 h$가 정해진다.

   [[mod-2-degree|법 2 차수]]의 (3)에 의해 $f$의 정칙값 $y$와 $g$의 정칙값 $z$가 있다. $h(p \frown q) = y \frown z$인 것은 정확히 $f(p) = y$이고 $g(q) = z$일 때이다. 이때 [[tangent-space-of-a-manifold|다양체의 접공간]]의 (6)에 의해 $T_{p \frown q}(M \frown L)$의 원소는 $v \frown w$ ($v \in T_pM$, $w \in T_qL$)이고, 두 성분의 곡선을 이어 붙여 미분하면
   $$
   \begin{aligned}
   &d_{p \frown q}h(v \frown w) \\
   &\quad = d_pf(v) \frown d_qg(w)
   \end{aligned}
   $$
   이다. $d_pf$와 $d_qg$가 전사이므로 $d_{p \frown q}h$도 전사이고, $y \frown z$는 $h$의 정칙값이다. 그 역상의 원소의 개수는 $\#f^{-1}(y) \cdot \#g^{-1}(z)$이다. 두 정수의 곱이 홀수인 것은 정확히 둘 다 홀수일 때이므로 $\deg_2 h = \deg_2 f \cdot \deg_2 g$이다.

2. $\varphi(z) = z^a$라 하고 $\gamma(\theta) = (\cos\theta, \sin\theta)$로 쓰자. $\varphi(\gamma(\theta)) = \gamma(a\theta)$이므로 $d_{\gamma(\theta)}\varphi(\gamma'(\theta)) = a\gamma'(a\theta) \ne 0$이다. 접공간은 모두 $1$차원이므로 모든 점이 $\varphi$의 정칙점이고 $e_1$은 정칙값이다. $\varphi(\gamma(\theta)) = e_1$인 것은 $a\theta$가 $2\pi$의 정수배일 때이고, $0 \le \theta < 2\pi$에서 그런 $\theta$는 $a$개이다. 따라서 $\deg_2 \varphi$는 $a$가 홀수이면 $1$, 짝수이면 $0$이다. $b$도 같다. 1에 의해 $\deg_2 h = 1$인 것은 정확히 $a$와 $b$가 모두 홀수일 때이다.

3. 이 사상은 $f : M \to M$이 값이 $x_0$인 상수 사상이고 $g$가 $L$의 항등사상일 때의 $h$이다. 법 2 차수의 (5)에 의해 $\deg_2 f = 0$이므로 1에 의해 $\deg_2 h = 0$이다. $M \frown L$의 항등사상의 법 2 차수는 법 2 차수의 (7)의 (i)에 의해 $1$이다. 법 2 차수의 (4)에 의해 두 사상은 매끄럽게 호모토픽이 아니다.
:::

:::exercise[단순근의 개수와 역상의 콤팩트성]
1. $d$가 자연수이고
   $$
   \begin{aligned}
   p(t) = {}&t^d + a_{d-1}t^{d-1} + \cdots \\
   &+ a_1t + a_0
   \end{aligned}
   $$
   이 실수 계수 다항함수이며, $p(t) = 0$인 모든 실수 $t$에서 $p'(t) \ne 0$이라 하자. $p$의 실근의 개수와 $d$의 짝홀이 같음을, $q(t) = (t - 1)(t - 2) \cdots (t - d)$에서 $p$로 가는 호모토피로 보여라.
2. $f, g : \mathbb{R}^1 \to \mathbb{R}^1$을 $f(te_1) = te_1$, $g(te_1) = \exp(t)e_1$로 정하자. $f$와 $g$는 매끄럽게 호모토픽이고 $0_{\mathbb{R}^1}$은 둘 모두의 정칙값이지만, 역상의 개수의 짝홀이 다름을 보여라. 1의 논증은 여기서 어디가 깨지는가?
:::

:::solution
1. $M = P = \mathbb{R}^1$이고 $Z = \{se_1 \frown te_1 : 0 \le s \le 1,\ t \in \mathbb{R}\}$라 하자. $r_s(t) = (1 - s)q(t) + sp(t)$로 두고 $F(se_1 \frown te_1) = r_s(t)e_1$로 정하면 $F$는 $q(t)e_1$을 값으로 하는 사상에서 $p(t)e_1$을 값으로 하는 사상으로의 [[smooth-homotopy|매끄러운 호모토피]]이다. $p$에 대한 가정에 의해 $0_{\mathbb{R}^1}$은 뒤의 것의 정칙값이다. $q$의 근은 $1, \dots, d$이고 근 $j$에서 $q'(j)$는 $i \ne j$인 $i$에 대한 $j - i$들의 곱이므로($d = 1$이면 $1$) $0$이 아니다. 따라서 $0_{\mathbb{R}^1}$은 앞의 것의 정칙값이기도 하다.

   $F^{-1}(0_{\mathbb{R}^1})$이 콤팩트임을 보이자. $p$와 $q$의 $t^d$ 아닌 항의 계수의 절댓값이 모두 $C$ 이하가 되게 $C > 0$을 잡는다. $r_s$의 최고차항의 계수는 $1$이고 나머지 계수의 절댓값도 $C$ 이하이다. $r_s(t) = 0$이고 $|t| > 1$이면
   $$
   \begin{aligned}
   |t|^d &\le C\bigl(|t|^{d-1} + \cdots + 1\bigr) \\
   &\le dC|t|^{d-1}
   \end{aligned}
   $$
   이므로 $|t| \le dC$이다. 어느 경우에나 $|t| \le 1 + dC$이므로 $F^{-1}(0_{\mathbb{R}^1})$은 유계이다. $F$는 연속이고 $Z$는 $\mathbb{R}^2$의 닫힌집합이므로 이것은 닫힌집합이고, [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다.

   [[mod-2-degree|법 2 차수]]의 (2)에 의해 $p$의 실근의 개수와 $q$의 실근의 개수 $d$는 짝홀이 같다.

2. $F(se_1 \frown te_1) = \bigl((1 - s)t + s\exp(t)\bigr)e_1$은 $f$에서 $g$로의 매끄러운 호모토피이다. $f^{-1}(0_{\mathbb{R}^1})$은 한 점이고 그 점에서 도함수는 $1$이다. $\exp(t) > 0$이므로 $g^{-1}(0_{\mathbb{R}^1})$은 공집합이다. 따라서 $0_{\mathbb{R}^1}$은 둘 모두의 정칙값이고 개수는 $1$과 $0$이다.

   깨지는 것은 $F^{-1}(0_{\mathbb{R}^1})$이 콤팩트라는 단계이다. 자연수 $k$마다
   $$
   s_k = \frac{k}{k + \exp(-k)}
   $$
   로 두면 $0 \le s_k \le 1$이고
   $$
   \begin{aligned}
   &(1 - s_k)(-k) + s_k\exp(-k) \\
   &= -k + s_k(k + \exp(-k)) = 0
   \end{aligned}
   $$
   이다. 따라서 $F^{-1}(0_{\mathbb{R}^1})$은 $t = -k$인 점을 모든 자연수 $k$에서 품고, 유계가 아니므로 콤팩트가 아니다. 근이 음의 무한대 쪽으로 달아나 $s = 1$에서 사라진 것이다.
:::

:::exercise[구멍이 둘인 원판의 세 테두리]
$\mathbb{R}^2$에서 $c_1 = 2e_1$, $c_2 = -2e_1$로 두고
$$
\begin{aligned}
W = \{x \in \mathbb{R}^2 : {}&\lVert x \rVert \le 4, \\
&\lVert x - c_1 \rVert \ge 1, \\
&\lVert x - c_2 \rVert \ge 1\}
\end{aligned}
$$
이라 하자. $C_0$은 중심이 원점이고 반지름이 $4$인 원, $C_1$과 $C_2$는 중심이 $c_1$, $c_2$이고 반지름이 $1$인 원이다.

1. $W$는 경계가 있는 콤팩트 $2$차원 다양체이고 $\operatorname{bdry} W = C_0 \cup C_1 \cup C_2$임을 보여라.
2. $F : W \to \mathbb{S}^1$이 매끄러우면 $\deg_2(F|_{C_0}) + \deg_2(F|_{C_1}) + \deg_2(F|_{C_2})$가 짝수임을 보여라.
3. 세 수가 차례로 $\varepsilon_0$, $\varepsilon_1$, $\varepsilon_2$인 매끄러운 $F : W \to \mathbb{S}^1$이 있는 $(\varepsilon_0, \varepsilon_1, \varepsilon_2)$를 모두 구하라.
:::

:::solution
1. $g_0(x) = 16 - \lVert x \rVert^2$, $i = 1, 2$에서 $g_i(x) = \lVert x - c_i \rVert^2 - 1$로 두고 $g = g_0g_1g_2$라 하자. $\lVert x \rVert > 4$이면 $\lVert x - c_i \rVert > 2$이므로 $g_0(x) < 0$, $g_1(x), g_2(x) > 0$이고 $g(x) < 0$이다. $\lVert x - c_1 \rVert < 1$이면 $\lVert x \rVert < 3$이고 $\lVert x - c_2 \rVert > 3$이므로 $g_1$만 음수이고 $g(x) < 0$이다. $c_1$과 $c_2$를 맞바꾸어도 같다. $x \in W$이면 세 인수가 모두 $0$ 이상이다. 따라서 $W = \{x : g(x) \ge 0\}$이다.

   $g(x) = 0$이면 $x$는 세 원 가운데 하나에 든다. $C_0$ 위에서는 $g_1, g_2 > 0$이고, $C_1$ 위에서는 $\lVert x \rVert \le 3$, $\lVert x - c_2 \rVert \ge 3$이므로 $g_0, g_2 > 0$이며, $C_2$ 위에서도 같은 까닭으로 $g_0, g_1 > 0$이다. 곧 정확히 한 인수만 $0$이다. 그 점에서 $Dg(x)$는 $0$이 된 인수의 전미분에 나머지 두 인수의 양수인 값을 곱한 것이고, $Dg_0(x)h = -2\langle x, h \rangle$와 $Dg_i(x)h = 2\langle x - c_i, h \rangle$는 그 원 위에서 영사상이 아니다. 따라서 $0$은 $g$의 정칙값이고, [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의해 $W$는 경계가 $\{x : g(x) = 0\} = C_0 \cup C_1 \cup C_2$인 $2$차원 다양체이다. $W$는 닫힌집합이고 유계이므로 콤팩트이다([[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)).

2. 세 원은 서로 만나지 않는 닫힌집합이고 합집합이 $\operatorname{bdry} W$이므로 저마다 $\operatorname{bdry} W$에서 열린집합이다. [[mod-2-degree|법 2 차수]]의 (8)에 의해 세 수의 합은 $\deg_2(F|_{\operatorname{bdry} W})$와 짝홀이 같고, [[mod-2-degree-and-boundary|경계에서 온 사상의 법 2 차수]]의 (1)에 의해 이 차수는 $0$이다.

3. 2에 의해 가능한 것은 합이 짝수인 네 가지
   $$
   \begin{aligned}
   &(0, 0, 0),\ (1, 1, 0), \\
   &(1, 0, 1),\ (0, 1, 1)
   \end{aligned}
   $$
   뿐이다. 네 가지 모두 있음을 보인다. $\alpha(x) = \rho(x - c_1)$, $\beta(x) = \rho(x - c_2)$는 $W$에서 $\mathbb{S}^1$로 가는 매끄러운 사상이다.

   - $(0, 0, 0)$: 상수 사상이면 된다(법 2 차수의 (5)).
   - $(1, 1, 0)$: $\alpha$를 잡는다. $C_1$에서 $\alpha(x) = x - c_1$은 미분동형이므로 $\deg_2(\alpha|_{C_1}) = 1$이다(법 2 차수의 (7)의 (i)). $x \in C_2$이면 $x - c_1$의 첫째 좌표는 $-3$ 이하이므로 $\alpha|_{C_2}$는 $e_1$을 값으로 갖지 않고, 법 2 차수의 (5)에 의해 $\deg_2(\alpha|_{C_2}) = 0$이다. 2에 의해 $\deg_2(\alpha|_{C_0}) = 1$이다.
   - $(1, 0, 1)$: $\beta$를 잡는다. $C_2$에서 $\beta(x) = x - c_2$는 미분동형이고, $x \in C_1$이면 $x - c_2$의 첫째 좌표는 $3$ 이상이므로 $\beta|_{C_1}$은 $-e_1$을 값으로 갖지 않는다. $\deg_2(\beta|_{C_0}) = 1$은 다시 2에서 나온다.
   - $(0, 1, 1)$: 값을 복소수로 보고 곱한 $\gamma = \alpha\beta$를 잡는다. $x \in C_1$에서 $\gamma(x) = -\alpha(x)$이면 $\beta(x) = -1$인데 그런 $x$는 없다. 따라서 [[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (ii)에 의해 $\gamma|_{C_1}$은 $\alpha|_{C_1}$과 매끄럽게 호모토픽이고 법 2 차수는 $1$이다. $C_2$에서는 $-\beta$와 견준다. $\gamma(x) = -(-\beta(x))$이면 $\alpha(x) = 1$인데 그런 $x \in C_2$는 없다. $-\beta|_{C_2}$는 미분동형이므로 $\deg_2(\gamma|_{C_2}) = 1$이다. 2에 의해 $\deg_2(\gamma|_{C_0}) = 0$이다.
:::

:::exercise[홀수 차수인 식이 변수보다 적을 때]
$k$가 자연수이고 $d_1, \dots, d_k$가 자연수라 하자. $p_1, \dots, p_k : \mathbb{R}^{k+1} \to \mathbb{R}$는 연속함수이고, 모든 $i$, 모든 실수 $t$, 모든 $x \in \mathbb{R}^{k+1}$에서 $p_i(tx) = t^{d_i}p_i(x)$이다.

1. $d_1, \dots, d_k$가 모두 홀수이면 $p_1(x) = \cdots = p_k(x) = 0$이고 $x \ne 0_{\mathbb{R}^{k+1}}$인 $x$가 있음을 보여라.
2. 다음 두 등식을 함께 만족하고 셋이 모두 $0$은 아닌 실수 $x_1$, $x_2$, $x_3$이 있음을 보여라.
   $$
   \begin{aligned}
   x_1^3 + x_2^2x_3 &= x_3^3, \\
   x_2^5 &= x_1^2x_3^3
   \end{aligned}
   $$
3. 모든 자연수 $k$에서, $d_i$ 가운데 하나만 짝수여도 1의 결론이 성립하지 않는 $p_1, \dots, p_k$가 있음을 보여라. 식이 $k + 1$개이면 차수가 모두 홀수여도 같은 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
1. $f(x) = (p_1(x), \dots, p_k(x))$로 정한 $f : \mathbb{S}^k \to \mathbb{R}^k$는 연속이다. $d_i$가 홀수이므로 $p_i(-x) = (-1)^{d_i}p_i(x) = -p_i(x)$이고 $f$는 홀함수이다. [[borsuk-ulam-theorem|보르수크–울람 정리]]의 (1)에 의해 $f(x) = 0_{\mathbb{R}^k}$인 $x \in \mathbb{S}^k$가 있고, $\lVert x \rVert = 1$이므로 $x$는 영벡터가 아니다.

2. $k = 2$이고
   $$
   \begin{aligned}
   p_1(x) &= x_1^3 + x_2^2x_3 - x_3^3, \\
   p_2(x) &= x_2^5 - x_1^2x_3^3
   \end{aligned}
   $$
   으로 둔다. 항의 차수가 $p_1$에서는 모두 $3$, $p_2$에서는 모두 $5$이므로 $d_1 = 3$, $d_2 = 5$로 가정이 성립한다. 1을 쓰면 된다.

3. $p_1(x) = x_1^2 + \cdots + x_{k+1}^2$으로 두고 $2 \le i \le k$에서 $p_i(x) = x_i$로 두자. $d_1 = 2$이고 나머지는 $1$이다. $p_1(x) = 0$이면 $x = 0_{\mathbb{R}^{k+1}}$이므로 영벡터가 아닌 공통 영점은 없다.

   식이 $k + 1$개일 때는 $1 \le i \le k + 1$에서 $p_i(x) = x_i$로 둔다. 차수는 모두 $1$이고 공통 영점은 영벡터뿐이다.
:::

:::exercise[대척점에서의 값과 법 2 차수]
$k$가 자연수이고 $f : \mathbb{S}^k \to \mathbb{S}^k$가 매끄럽다고 하자.

1. 모든 $x \in \mathbb{S}^k$에서 $f(-x) = f(x)$이면 $\deg_2 f = 0$임을 보여라.
2. $\deg_2 f = 1$이면 $f(-x) = -f(x)$인 $x \in \mathbb{S}^k$가 있음을 보여라.
3. $\deg_2 f = 0$이면 $f(-x) = f(x)$인 $x \in \mathbb{S}^k$가 있음을 보여라.
4. 2의 역이 $k = 1$에서 성립하지 않음을 $f(x) = \bigl(\cos\tfrac{\pi x_1}{2},\ \sin\tfrac{\pi x_1}{2}\bigr)$로 보여라.
:::

:::solution
1. $y$가 $f$의 정칙값이라 하자([[mod-2-degree|법 2 차수]]의 (3)). $f^{-1}(y)$는 유한집합이고, $x$가 들면 $-x$도 든다. $x \ne -x$이므로 $f^{-1}(y)$는 $\{x, -x\}$ 꼴의 서로 만나지 않는 두 점 집합들로 나뉜다. 따라서 원소의 개수는 짝수이고 $\deg_2 f = 0$이다.

2. 모든 $x$에서 $f(-x) \ne -f(x)$라 하자. 그러면 $f(x) + f(-x)$는 영벡터가 아니고, $h(x) = \rho(f(x) + f(-x))$로 정한 $h : \mathbb{S}^k \to \mathbb{S}^k$는 매끄럽다([[smooth-homotopy|매끄러운 호모토피]]의 (4)의 (i)). $h(-x) = h(x)$이므로 1에 의해 $\deg_2 h = 0$이다.

   $h(x) = -f(x)$인 $x$가 있으면 $f(x) + f(-x) = -cf(x)$인 $c > 0$이 있고 $f(-x) = -(1 + c)f(x)$이다. 두 변의 노름을 견주면 $1 = 1 + c$가 되어 모순이다. 따라서 매끄러운 호모토피의 (4)의 (ii)에 의해 $f$는 $h$와 매끄럽게 호모토픽이고, 법 2 차수의 (4)에 의해 $\deg_2 f = \deg_2 h = 0$이다. 이것의 대우가 보일 것이다.

3. 모든 $x$에서 $f(-x) \ne f(x)$라 하자. $h(x) = \rho(f(x) - f(-x))$로 정한 $h : \mathbb{S}^k \to \mathbb{S}^k$는 매끄럽고 $h(-x) = -h(x)$이므로 [[odd-maps-have-odd-winding-number|구면 위의 홀함수의 법 2 감음수]]의 (2)에 의해 $\deg_2 h = 1$이다. $h(x) = -f(x)$인 $x$가 있으면 $f(x) - f(-x) = -cf(x)$인 $c > 0$이 있고 $f(-x) = (1 + c)f(x)$가 되어 노름에서 모순이다. 따라서 $f$는 $h$와 매끄럽게 호모토픽이고 $\deg_2 f = 1$이다.

4. $-1 \le x_1 \le 1$이므로 $f(x)$의 첫째 좌표는 $0$ 이상이다. $f$는 $-e_1$을 값으로 갖지 않으므로 법 2 차수의 (5)에 의해 $\deg_2 f = 0$이다. 그런데 $f(e_1) = (0, 1)$이고 $f(-e_1) = (0, -1)$이므로 $x = e_1$에서 $f(-x) = -f(x)$이다. (3이 말하는 점은 $x = e_2$이다. $f(e_2) = f(-e_2) = e_1$이다.)
:::
