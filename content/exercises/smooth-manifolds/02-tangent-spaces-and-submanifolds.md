---
written_by: Claude
status: reviewed
sources:
  - ref: benedetti-differential-topology
    loc: "Corollary 6.8, p.135; Proposition 5.40, pp.122–123 — 문제 '차원이 두 배인 공간에 잠그기'와 같은 발상(접벡터의 방향이 아닌 방향을 골라 그 방향으로 사영해 차원을 하나 낮춘다)"
added: 2027-01-02
---

:::exercise[두 차트에서 읽은 속도]
$\mathbb{R}\mathrm{P}^2$에서 $\gamma(t) = [(1, t, t^2)]$로 정한 곡선 $\gamma : (0, \infty) \to \mathbb{R}\mathrm{P}^2$과 점 $p = \gamma(1) = [(1, 1, 1)]$을 생각하자. $\{[v] : v_1 \ne 0\}$ 위의 차트를 $x = (v_2/v_1, v_3/v_1)$, $\{[v] : v_3 \ne 0\}$ 위의 차트를 $y = (v_1/v_3, v_2/v_3)$이라 하자.

1. $x$와 $y$에 관한 $\gamma'(1)$의 성분을 각각 구하고, 두 답이 좌표 바꾸기의 식을 만족함을 확인하라.
2. $f([v]) = v_1v_2/\lVert v \rVert^2$으로 정한 $f : \mathbb{R}\mathrm{P}^2 \to \mathbb{R}$가 매끄러움을 보이고, $\gamma'(1)(f)$를 세 가지 방법(차트 $x$, 차트 $y$, $f \circ \gamma$의 미분)으로 구하라.
3. $\ker d_pf$의 기저를 $x$에 관한 좌표 접벡터로 나타내어라.
:::

:::solution
**1.** $x(\gamma(t)) = (t, t^2)$이고 $y(\gamma(t)) = (t^{-2}, t^{-1})$이다. [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (3)의 (i)에 의해 $x$에 관한 성분은 $(1, 2t)$의 $t = 1$에서의 값 $(1, 2)$이고, $y$에 관한 성분은 $(-2t^{-3}, -t^{-2})$의 값 $(-2, -1)$이다.

$v_1v_3 \ne 0$인 곳에서 $v_1/v_3 = 1/(v_3/v_1)$, $v_2/v_3 = (v_2/v_1)/(v_3/v_1)$이므로 $\varphi = y \circ x^{-1}$은 $\varphi(a, b) = (1/b, a/b)$이다. 따라서
$$
\begin{aligned}
D\varphi(a, b) &= \begin{pmatrix} 0 & -1/b^2 \\ 1/b & -a/b^2 \end{pmatrix}, \\
D\varphi(1, 1)\begin{pmatrix} 1 \\ 2 \end{pmatrix} &= \begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}\begin{pmatrix} 1 \\ 2 \end{pmatrix} \\
&= \begin{pmatrix} -2 \\ -1 \end{pmatrix}
\end{aligned}
$$
이다. 이것은 [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (4)의 식이다.

**2.** $v$를 $0$이 아닌 실수배로 바꾸어도 값이 같으므로 $f$는 잘 정해진다. 세 차트에서 $f$는 분모가 $0$이 되지 않는 유리식이므로 [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (1)의 (iv)에 의해 매끄럽다. 두 차트에서 쓰면
$$
\begin{aligned}
(f \circ x^{-1})(a, b) &= \frac{a}{1 + a^2 + b^2}, \\
(f \circ y^{-1})(c, d) &= \frac{cd}{1 + c^2 + d^2}
\end{aligned}
$$
이고, 셋째 차트 $(v_1/v_2, v_3/v_2)$에서는 $(c, d)$에서의 값이 $c/(1 + c^2 + d^2)$이다.

*차트 $x$.* 편도함수는 $\dfrac{1 - a^2 + b^2}{(1 + a^2 + b^2)^2}$과 $\dfrac{-2ab}{(1 + a^2 + b^2)^2}$이고 $(1, 1)$에서의 값은 $\dfrac19$, $-\dfrac29$이다. 따라서 $\gamma'(1)(f) = 1 \cdot \dfrac19 + 2 \cdot \Bigl(-\dfrac29\Bigr) = -\dfrac13$이다.

*차트 $y$.* 편도함수는 $\dfrac{d(1 - c^2 + d^2)}{(1 + c^2 + d^2)^2}$과 $\dfrac{c(1 + c^2 - d^2)}{(1 + c^2 + d^2)^2}$이고 $(1, 1)$에서의 값은 둘 다 $\dfrac19$이다. 따라서 $\gamma'(1)(f) = -2 \cdot \dfrac19 - 1 \cdot \dfrac19 = -\dfrac13$이다.

*곡선.* $f(\gamma(t)) = \dfrac{t}{1 + t^2 + t^4}$의 도함수는 $\dfrac{1 - t^2 - 3t^4}{(1 + t^2 + t^4)^2}$이고 $t = 1$에서의 값은 $-\dfrac39 = -\dfrac13$이다.

**3.** 도함수로 정의한 접공간의 (3)에 의해 $w \in T_p\mathbb{R}\mathrm{P}^2$은 $w = w_1\frac{\partial}{\partial x_1}\big|_p + w_2\frac{\partial}{\partial x_2}\big|_p$의 꼴이고, 2의 계산에서 $d_pf(w) = w(f) = \frac19(w_1 - 2w_2)$이다. 따라서 $\ker d_pf$는 $1$차원이고
$$
2\frac{\partial}{\partial x_1}\Big|_p + \frac{\partial}{\partial x_2}\Big|_p
$$
가 그 기저이다.
:::

:::exercise[제곱이 정해진 행렬의 집합]
$M_{2 \times 2}(\mathbb{R})$을 $4$차원 다양체로 보고 $F(A) = A^2$이라 하자.

1. $d_AF(H) = AH + HA$임을 보이고, 이것이 동형사상인 것은 정확히 $\operatorname{tr} A \ne 0$이고 $\det A \ne 0$일 때임을 보여라.
2. $\{A : A^2 = -I_2\}$는 $2$차원 부분다양체임을 보여라.
3. $\{A : A^2 = I_2\}$는 어떤 $k$에 대해서도 $k$차원 부분다양체가 아님을 보여라.
:::

:::solution
[[cayley-hamilton-examples|케일리–해밀턴의 예]]의 (1)에 의해 모든 $A$에서
$$
A^2 = (\operatorname{tr} A)A - (\det A)I_2
$$
이다. 이 식을 (ㄱ)이라 하자.

**1.** $F(A + sH) = A^2 + s(AH + HA) + s^2H^2$을 $s = 0$에서 미분하면 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (3)의 (i)에 의해 $d_AF(H) = AH + HA$이다. 정의역과 공역의 차원이 같으므로 동형사상인 것은 단사인 것과 같다.

*$\operatorname{tr} A \ne 0$, $\det A \ne 0$일 때.* $AH = -HA$라 하자. $A^2H = -AHA = HA^2$이다. (ㄱ)을 넣으면 $(\operatorname{tr} A)(AH - HA) = O$이므로 $AH = HA$이다. 따라서 $2AH = O$이고 $A$가 가역이므로 $H = O$이다.

*$\det A = 0$일 때.* $Au = 0$인 열벡터 $u \ne 0$과 $w^TA = 0$인 열벡터 $w \ne 0$이 있다. $H = uw^T$는 $O$가 아니고 $AH = (Au)w^T = O$, $HA = u(w^TA) = O$이다.

*$\operatorname{tr} A = 0$일 때.* $\operatorname{tr} H = 0$이고 $\operatorname{tr}(AH) = 0$인 $H$의 공간은 차원이 적어도 $4 - 2 = 2$이므로 $O$가 아닌 그런 $H$가 있다. $A$, $H$, $A + H$는 대각합이 $0$이므로 (ㄱ)에 의해 그 제곱은 모두 $I_2$의 실수배이다. 따라서 $AH + HA = (A + H)^2 - A^2 - H^2 = cI_2$인 실수 $c$가 있고, 대각합을 비교하면 [[trace-of-product|곱의 대각합]]의 (1)에 의해 $2c = 2\operatorname{tr}(AH) = 0$이다. 곧 $d_AF(H) = O$이다.

**2.** $A^2 = -I_2$이면 (ㄱ)에 의해 $(\operatorname{tr} A)A = (\det A - 1)I_2$이다. $\operatorname{tr} A \ne 0$이면 $A = \lambda I_2$이고 $\lambda^2 = -1$이어서 모순이다. 따라서 $\operatorname{tr} A = 0$이고 $\det A = 1$이다. 거꾸로 $\operatorname{tr} A = 0$, $\det A = 1$이면 (ㄱ)에 의해 $A^2 = -I_2$이다. 곧 이 집합은 $G(A) = (\operatorname{tr} A, \det A)$로 정한 매끄러운 $G : M_{2 \times 2}(\mathbb{R}) \to \mathbb{R}^2$의 역상 $G^{-1}(\{(0, 1)\})$이다.

$A = \begin{pmatrix} a & b \\ c & -a \end{pmatrix}$, $H = (h_{ij})$이면
$$
\begin{aligned}
&d_AG(H) = (h_{11} + h_{22}, \\
&\quad -ah_{11} + ah_{22} \\
&\quad - ch_{12} - bh_{21})
\end{aligned}
$$
이다. 두 성분은 $H$의 일차식이고 첫째는 $0$이 아니다. 둘째가 첫째의 실수배이면 $b = c = 0$이고 $-a = a$이므로 $A = O$이다. 따라서 $\operatorname{tr} A = 0$이고 $A \ne O$이면 두 일차식은 일차독립이고 $d_AG$는 전사이다. 이것을 (ㄴ)이라 하자. $\det A = 1$이면 $A \ne O$이므로 $(0, 1)$은 $G$의 정칙값이고, [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (4)에 의해 이 집합은 닫힌 $4 - 2 = 2$차원 부분다양체이다. (1에 의해 이 집합의 점에서 $d_AF$는 동형사상이 아니다. 그래서 $F$ 대신 $G$를 썼다.)

**3.** $S = \{A : A^2 = I_2\}$라 하자. $A \in S$이면 (ㄱ)에 의해 $(\operatorname{tr} A)A = (\det A + 1)I_2$이다. $\operatorname{tr} A \ne 0$이면 $A = \lambda I_2$, $\lambda^2 = 1$이므로 $A = I_2$이거나 $A = -I_2$이다. $\operatorname{tr} A = 0$이면 $\det A = -1$이다. 거꾸로 이 행렬들은 $S$의 원소이므로
$$
\begin{aligned}
S &= \{I_2, -I_2\} \cup K, \\
K &= \{A : \operatorname{tr} A = 0,\ \det A = -1\}
\end{aligned}
$$
이다. (ㄴ)에 의해 $(0, -1)$도 $G$의 정칙값이므로 $K$는 $2$차원 부분다양체이고, $\operatorname{diag}(1, -1) \in K$이다.

$S$가 $k$차원 부분다양체라 하자. $S$에서 $\operatorname{tr}$의 값은 $2$, $-2$, $0$뿐이므로 $\{I_2\}$는 $S$의 열린집합이다. 한 점 집합이 $k$차원 다양체이므로 $\mathbb{R}^k$의 열린집합 가운데 한 점 집합이 있고 $k = 0$이다. 한편 $K$도 $S$의 열린집합이고, 부분다양체의 구조는 부분다양체와 잠긴 부분다양체의 (1)에 의해 하나이므로 $K$의 차원 $2$는 $k$와 같다. $0 \ne 2$이므로 모순이다.
:::

:::exercise[한 점에서 사라지는 함수의 곱]
$M$이 $m$차원 다양체이고 $p \in M$이라 하자. $\mathfrak{m} = \{f \in C^\infty(M) : f(p) = 0\}$이라 하고, $\mathfrak{m}$의 두 원소의 곱 $gh$를 유한 개 더한 것 전체를 $\mathfrak{m}^2$이라 하자.

1. $f \in \mathfrak{m}$에 대하여 $f \in \mathfrak{m}^2$인 것은 정확히 $d_pf = 0$일 때임을 보여라.
2. $f + \mathfrak{m}^2$을 $d_pf$로 보내는 사상이 몫공간 $\mathfrak{m}/\mathfrak{m}^2$에서 $T_p^*M$으로 가는 동형사상임을 보여라.
3. $C(M)$을 연속함수 $M \to \mathbb{R}$ 전체라 하자. 선형사상 $v : C(M) \to \mathbb{R}$가 모든 $f, g \in C(M)$에서 $v(fg) = f(p)v(g) + g(p)v(f)$를 만족하면 $v = 0$임을 보여라. 1의 어느 곳이 연속함수에서 달라지는가?
:::

:::solution
**1.** $g, h \in \mathfrak{m}$이면 모든 $v \in T_pM$에서 $v(gh) = g(p)v(h) + h(p)v(g) = 0$이다. $v(f) = d_pf(v)$이므로([[differential-and-curves|사상의 미분과 곡선의 속도]]의 (2)) $f \in \mathfrak{m}^2$이면 $d_pf = 0$이다.

거꾸로 $f \in \mathfrak{m}$이고 $d_pf = 0$이라 하자. $p \in U$, $x(p) = 0$인 차트 $(U, x)$와 $B(0, r) \subseteq x(U)$인 $r > 0$을 잡고 $O = x^{-1}(B(0, r))$로 둔다. 공은 별 모양이므로 $m \ge 1$이면 [[smooth-division-lemma|매끄러운 함수의 나눗셈]]의 (2)에 의해 $B(0, r)$에서 매끄러운 $g_1, \dots, g_m$이 있어 $O$ 위에서
$$
f = \sum_{i=1}^m x_i\,(g_i \circ x)
$$
이고 $g_i(0) = \partial_i(f \circ x^{-1})(0) = \frac{\partial}{\partial x_i}\big|_p(f) = 0$이다. [[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (6)에 의해 $\rho(p) = 1$이고 $\operatorname{supp} \rho \subseteq O$인 $\rho \in C^\infty(M)$이 있고, 그 항목의 (7)의 (i)에 의해 $\rho x_i$와 $\rho\,(g_i \circ x)$는 $O$ 밖에서 $0$으로 늘린 $C^\infty(M)$의 원소이다. 모두 $p$에서 $0$이다. 따라서
$$
\begin{aligned}
f &= (1 - \rho^2)f + \rho^2f \\
&= (1 - \rho^2)f \\
&\quad + \sum_{i=1}^m (\rho x_i)\bigl(\rho\,(g_i \circ x)\bigr)
\end{aligned}
$$
이고, $1 - \rho^2$과 $f$도 $p$에서 $0$이므로 $f \in \mathfrak{m}^2$이다. $m = 0$이면 $\{p\}$가 열린집합이므로 $O = \{p\}$로 잡는다. $\rho^2f = 0$이므로 $f = (1 - \rho^2)f \in \mathfrak{m}^2$이다.

**2.** $f$를 $d_pf$로 보내는 $\mathfrak{m} \to T_p^*M$은 선형이고 1에 의해 그 핵은 $\mathfrak{m}^2$이다. 전사인 것만 보이면 된다. $m = 0$이면 $T_p^*M = \{0\}$이다. $m \ge 1$이면 1의 $\rho x_i$는, $\rho$를 $p$를 품는 어떤 열린집합 위에서 $1$이 되게 잡으면(다양체 사이의 매끄러운 사상의 (6)) $p$ 가까이에서 $x_i$와 같으므로 $d_p(\rho x_i)\bigl(\frac{\partial}{\partial x_j}\big|_p\bigr)$는 $i = j$이면 $1$, 아니면 $0$이다. [[tangent-space-as-derivations|도함수로 정의한 접공간]]의 (3)에 의해 이 여접벡터들은 $T_p^*M$의 기저이므로 사상은 전사이다.

**3.** $f = g = 1$을 넣으면 $v(1) = 2v(1)$이므로 $v(1) = 0$이고 상수함수에서 $v$의 값은 $0$이다. $f \in C(M)$이고 $f(p) = 0$이라 하자.
$$
\begin{aligned}
g &= \sqrt{|f|}, \\
h(q) &= \begin{cases} \sqrt{f(q)} & (f(q) \ge 0) \\ -\sqrt{-f(q)} & (f(q) < 0) \end{cases}
\end{aligned}
$$
로 두면 $g$와 $h$는 연속이고 $gh = f$이며 $g(p) = h(p) = 0$이다. 따라서 $v(f) = g(p)v(h) + h(p)v(g) = 0$이다. 일반의 $f$에서는 $v(f) = v(f - f(p)) + v(f(p)) = 0$이다.

연속함수에서는 $p$에서 $0$인 함수가 모두 $p$에서 $0$인 두 함수의 곱이다. 매끄러운 함수에서는 1에 의해 $d_pf \ne 0$이면 그렇게 쓸 수 없고, 그 장애를 재는 공간이 $T_p^*M$이다.
:::

:::exercise[불변인 단면과 몫의 접다발]
군 $\Gamma$가 $m$차원 다양체 $M$에 미분동형으로 작용하고 [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 조건 (가), (나)를 만족한다고 하자. $\theta_\gamma(p) = \gamma \cdot p$로 쓰고 $q : M \to \Gamma \backslash M$을 표준 몫사상이라 하자. $m \ge 1$이다.

1. $TM$의 매끄러운 단면 $s$가 모든 $\gamma$, $p$에서 $d_p\theta_\gamma(s_p) = s_{\gamma \cdot p}$를 만족하면, $S_{q(p)} = d_pq(s_p)$로 $\Gamma \backslash M$의 접다발의 매끄러운 단면 $S$가 잘 정해짐을 보여라. 또 $\Gamma \backslash M$의 모든 매끄러운 단면은 이런 $s$ 하나에서 나옴을 보여라.
2. 모든 자연수 $n$에서 $\mathbb{S}^{n-1} \times \mathbb{S}^1$은 평행화 가능함을 보여라. (단원 1의 연습문제 "두 배씩 늘리는 작용의 몫"을 써도 된다.)
3. $\mathbb{Z}$가 $\mathbb{R}^2$에 $k \cdot (x, y) = (x + k, (-1)^ky)$로 작용할 때 몫다양체는 평행화 가능하지 않음을 보여라.
:::

:::solution
**1.** $q \circ \theta_\gamma = q$이므로 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (1)에 의해
$$
\begin{aligned}
d_{\gamma \cdot p}q(s_{\gamma \cdot p}) &= d_{\gamma \cdot p}q(d_p\theta_\gamma(s_p)) \\
&= d_pq(s_p)
\end{aligned}
$$
이다. 곧 $S_{q(p)}$는 궤도의 어느 점으로 계산해도 같다. $q$는 국소 미분동형이므로 $p$마다 $q|_O : O \to q(O)$가 미분동형인 열린집합 $O \ni p$가 있고, $q(O)$ 위에서 $S = Tq \circ s \circ (q|_O)^{-1}$이다. [[tangent-bundle-of-an-abstract-manifold|접다발]]의 (2)에 의해 이것은 매끄럽다.

거꾸로 $S$가 $\Gamma \backslash M$의 매끄러운 단면이면 $s_p = (d_pq)^{-1}(S_{q(p)})$로 둔다. 위의 $O$에서 $s = T\bigl((q|_O)^{-1}\bigr) \circ S \circ q$이므로 매끄럽다. $d_{\gamma \cdot p}q \circ d_p\theta_\gamma = d_pq$에서 $d_{\gamma \cdot p}q(d_p\theta_\gamma(s_p)) = S_{q(p)} = d_{\gamma \cdot p}q(s_{\gamma \cdot p})$이고 $d_{\gamma \cdot p}q$는 단사이므로 $d_p\theta_\gamma(s_p) = s_{\gamma \cdot p}$이다. $S_{q(p)} = d_pq(s_p)$인 $s_p$는 하나뿐이다.

**2.** $M = \mathbb{R}^n - \{0\}$에서 $\theta_k(p) = 2^kp$라 하자. $i \in \{1, \dots, n\}$에 대하여 $(s_i)_p = \lVert p \rVert e_i$로 두면 $s_i$는 매끄러운 단면이고
$$
\begin{aligned}
d_p\theta_k((s_i)_p) &= 2^k\lVert p \rVert e_i \\
&= \lVert 2^kp \rVert e_i = (s_i)_{2^kp}
\end{aligned}
$$
이다. 1에 의해 $\mathbb{Z} \backslash M$의 매끄러운 단면 $S_1, \dots, S_n$을 얻는다. $(s_1)_p, \dots, (s_n)_p$는 $T_pM$의 기저이고 $d_pq$는 동형사상이므로 $S_1, \dots, S_n$은 모든 점에서 기저이다. 곧 $\mathbb{Z} \backslash M$은 평행화 가능하다. 단원 1의 그 연습문제에 의해 미분동형 $F : \mathbb{Z} \backslash M \to \mathbb{S}^{n-1} \times \mathbb{S}^1$이 있고, $TF \circ S_i \circ F^{-1}$이 모든 점에서 기저가 되는 $\mathbb{S}^{n-1} \times \mathbb{S}^1$의 매끄러운 단면들이다.

**3.** 이 작용은 등거리사상으로 작용하고, $k \ne 0$이면 $\lVert k \cdot p - p \rVert \ge |k| \ge 1$이므로 작용으로 나눈 몫다양체의 (5)에 의해 (가)와 (나)가 성립한다. 몫이 평행화 가능하다고 하고, 모든 점에서 기저인 단면 $S_1$, $S_2$를 잡자. 1에 의해 이들은 $\mathbb{R}^2$의 매끄러운 단면 $s_1$, $s_2$에서 나오고, $d_pq$가 동형사상이므로 $s_1$, $s_2$는 모든 점에서 기저이다. $\mathbb{R}^2$의 접벡터를 $\mathbb{R}^2$의 벡터로 보고 $D(p) = \det\bigl((s_1)_p, (s_2)_p\bigr)$로 두면 $D : \mathbb{R}^2 \to \mathbb{R}$는 연속이고 $0$이 되지 않는다. $d_p\theta_1$의 행렬은 $\operatorname{diag}(1, -1)$이므로
$$
\begin{aligned}
&D(x + 1, -y) \\
&\quad = \det \operatorname{diag}(1, -1)\,D(x, y) \\
&\quad = -D(x, y)
\end{aligned}
$$
이다. 특히 $D(1, 0) = -D(0, 0)$이므로 $t$에서의 값이 $D(t, 0)$인 연속함수는 $0$과 $1$에서 부호가 다르고, [[intermediate-value-theorem|중간값 정리]]에 의해 $0$이 되는 점이 있다. 모순이다.
:::

:::exercise[두 번 해도 같은 매끄러운 사상의 상]
$M$이 공집합이 아닌 연결 다양체이고 $\sigma : M \to M$이 $\sigma \circ \sigma = \sigma$인 매끄러운 사상이라 하자. $S = \sigma(M)$이라 하자.

1. $S = \{p \in M : \sigma(p) = p\}$이고, $d_p\sigma$의 계수는 모든 $p \in S$에서 같은 수 $k$임을 보여라.
2. $S$를 포함하는 어떤 열린집합에서 $\sigma$의 계수가 $k$로 일정함을 보여라.
3. $S$가 $M$의 닫힌 $k$차원 부분다양체임을 보여라.
4. $M$이 연결이라는 가정을 빼면, 또는 $\sigma$가 연속이기만 하면 3이 성립하지 않을 수 있음을 예로 보여라.
:::

:::solution
$M$의 차원을 $m$이라 하자.

**1.** $p = \sigma(p')$이면 $\sigma(p) = \sigma(\sigma(p')) = p$이고, $\sigma(p) = p$이면 $p \in S$이다. $p \in S$이면 $P = d_p\sigma : T_pM \to T_pM$은 [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (1)에 의해 $P \circ P = P$이다. $v = Pv + (v - Pv)$이고 $P(v - Pv) = 0$이며, $v = Pw$이고 $Pv = 0$이면 $v = P(Pw) = Pv = 0$이다. 따라서 $T_pM$은 $P$의 상과 핵의 직합이다. 상의 기저와 핵의 기저를 이은 기저에서 $P$의 행렬은 $\operatorname{diag}(1, \dots, 1, 0, \dots, 0)$이므로, [[trace-of-product|곱의 대각합]]의 (3)에 의해 어느 기저로 계산해도 $P$의 대각합은 계수와 같다.

$p_0 \in S$를 품는 차트 $(U, x)$를 잡으면 $U \cap \sigma^{-1}(U)$는 $p_0$를 품는 열린집합이고, 그 안의 $p \in S$에서 $d_p\sigma$의 대각합은 $D(x \circ \sigma \circ x^{-1})(x(p))$의 대각합이므로 $p$의 연속함수이다. 곧 계수는 $S$ 위의 정숫값 연속함수이다. $S$는 연결공간 $M$의 연속 상이므로 연결이고([[continuous-image-of-connected|연결공간의 연속 상]]의 (1)), 정숫값 연속함수는 그 위에서 상수이다(같은 항목의 (3)의 (i)). $m = 0$이면 모든 계수가 $0$이다.

**2.** $p \in M$이면 $d_p\sigma = d_{\sigma(p)}\sigma \circ d_p\sigma$이고 $\sigma(p) \in S$이므로 $p$에서의 계수는 $\sigma(p)$에서의 계수 $k$ 이하이다. [[constant-rank-theorem|계수 정리]]의 (2)에 의해 $S$의 점마다 계수가 $k$ 이상인 근방이 있다. 계수가 $k$ 이상인 점 전체는 $S$를 포함하는 열린집합이고 그 위에서 계수는 $k$이다.

**3.** $M$은 하우스도르프이므로 $\sigma(p) = p$인 점 전체 $S$는 닫힌집합이다. $p_0 \in S$라 하자. 2와 계수 정리의 (1)에 의해 $p_0$를 품는 차트 $(U, x)$와 $(V, y)$가 있어 $\sigma(U) \subseteq V$, $x(p_0) = 0$, $y(p_0) = 0$이고
$$
\begin{aligned}
&(y \circ \sigma \circ x^{-1})(u) \\
&\quad = (u_1, \dots, u_k, 0, \dots, 0)
\end{aligned}
$$
이다. $q \in V$에 대하여 $a(q) = (y_1(q), \dots, y_k(q), 0, \dots, 0) \in \mathbb{R}^m$으로 쓰고
$$
V' = \{q \in U \cap V : a(q) \in x(U)\}
$$
로 둔다. $V'$은 열린집합이고 $a(p_0) = 0 = x(p_0)$이므로 $p_0 \in V'$이다. 차트 $(V', y|_{V'})$이 $S$의 조각 차트임을 보이자.

- $q \in V' \cap S$이면 $q \in U$이고 $y(q) = y(\sigma(q)) = (x_1(q), \dots, x_k(q), 0, \dots, 0)$이므로 $y_{k+1}(q) = \dots = y_m(q) = 0$이다.
- $q \in V'$이고 $y_{k+1}(q) = \dots = y_m(q) = 0$이면 $y(q) = a(q) \in x(U)$이다. $p = x^{-1}(a(q))$로 두면 $y(\sigma(p)) = a(q) = y(q)$이므로 $q = \sigma(p) \in S$이다.

따라서 $S$는 [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 정의에 의해 $k$차원 부분다양체이다.

**4.** *연결이 아닐 때.* $M$을 $\mathbb{R}^2$의 두 열린 공 $B((0, 0), 1)$과 $B((3, 0), 1)$의 합집합이라 하고, $\sigma$를 첫째 공에서 $(x, y)$를 $(x, 0)$으로, 둘째 공에서 자신으로 보내는 사상이라 하자. $\sigma$는 매끄럽고 $\sigma \circ \sigma = \sigma$이다. $S$는 선분 $\{(x, 0) : |x| < 1\}$과 둘째 공의 합집합이고 두 부분은 $S$의 열린집합이다. 앞은 $1$차원, 뒤는 $2$차원이므로 $S$는 한 $k$에 대한 $k$차원 부분다양체가 아니다.

*연속이기만 할 때.* $\sigma(x, y) = (x, |x|)$로 정한 $\sigma : \mathbb{R}^2 \to \mathbb{R}^2$은 연속이고 $\sigma \circ \sigma = \sigma$이며 $S = \{(x, |x|) : x \in \mathbb{R}\}$이다. $S$가 $k$차원 부분다양체라 하자. $S - \{(0, 0)\}$은 $S$의 공집합이 아닌 열린집합이고 $\mathbb{R}^2$의 $1$차원 부분다양체이므로 $k = 1$이다. 그러면 $T_{(0,0)}S$에 $0$이 아닌 $v$가 있고, 사상의 미분과 곡선의 속도의 (3)의 (ii)에 의해 $S$의 점만 지나고 $c(0) = (0, 0)$, $c'(0) = v$인 매끄러운 곡선 $c = (c_1, c_2)$가 있다. $c_2 = |c_1| \ge 0$이고 $c_2(0) = 0$이므로 $c_2$는 $0$에서 최솟값을 갖고 $c_2'(0) = 0$이다. $|c_1(t)/t| = |c_2(t)/t|$의 오른쪽이 $t \to 0$일 때 $0$으로 가므로 $c_1'(0) = 0$이다. 곧 $v = 0$이 되어 모순이다.
:::

:::exercise[차원이 두 배인 공간에 잠그기]
$m \ge 1$이고 $M$이 공집합이 아닌 콤팩트 $m$차원 다양체라 하자.

1. 매장 $g : M \to \mathbb{R}^{2m+1}$을 하나 정하고, $\mathbb{R}^{2m+1}$의 점을 $(y, t)$, $y \in \mathbb{R}^{2m}$, $t \in \mathbb{R}$로 쓰자. $h(p, v)$를 $d_pg(v)$의 마지막 성분이라 할 때
   $$
   \begin{aligned}
   X = \{&(p, v) \in TM : \\
   &h(p, v) = 1\}
   \end{aligned}
   $$
   가 $TM$의 $2m - 1$차원 부분다양체임을 보여라.
2. 잠김 $M \to \mathbb{R}^{2m}$이 있음을 보여라.
3. 잠김 $M \to \mathbb{R}^m$은 없음을 보여라.
:::

:::solution
**1.** $g$는 [[whitney-embedding-theorem|휘트니의 매장 정리]]의 (3)이 주는 것이다. [[tangent-bundle-of-an-abstract-manifold|접다발]]의 (2)에 의해 $(p, v)$를 $(g(p), d_pg(v))$로 보내는 $Tg$는 매끄럽고, $\mathbb{R}^{2m+1}$의 접다발의 차트가 $(a, w)$를 $a \frown w$로 보내는 사상이므로 $h : TM \to \mathbb{R}$는 매끄럽다.

$(p, v) \in X$라 하자. $s \in (-1, 1)$에서 $c(s) = (p, (1 + s)v)$로 정한 곡선은 접다발의 차트로 쓰면 $s$의 일차식이므로 매끄럽고, $h(c(s)) = (1 + s)h(p, v) = 1 + s$이다. [[differential-and-curves|사상의 미분과 곡선의 속도]]의 (3)의 (i)에 의해 $d_{(p,v)}h(c'(0)) = 1$이므로 $d_{(p,v)}h$는 전사이다. 곧 $1$은 $h$의 정칙값이고, [[submanifold-of-an-abstract-manifold|부분다양체와 잠긴 부분다양체]]의 (4)에 의해 $X$는 $2m - 1$차원 부분다양체이다.

**2.** $(p, v) \in X$를 $d_pg(v)$의 처음 $2m$개 성분으로 보내는 사상을 $\phi : X \to \mathbb{R}^{2m}$이라 하자. 1에서와 같이 $TM$에서 매끄러운 사상을 부분다양체로 제한한 것이므로 매끄럽다(부분다양체와 잠긴 부분다양체의 (2)의 (i)). $2m - 1 < 2m$이므로 휘트니의 매장 정리의 (1)에 의해 $\mathbb{R}^{2m} - \phi(X)$는 조밀하고, 특히 공집합이 아니다. $q \in \mathbb{R}^{2m} - \phi(X)$를 하나 잡고 $\pi_q(y, t) = y - tq$에 대하여 $\pi_q \circ g : M \to \mathbb{R}^{2m}$을 생각하자.

$v \in T_pM$이고 $d_p(\pi_q \circ g)(v) = 0$이라 하자. $\pi_q$는 선형이므로 $\pi_q(d_pg(v)) = 0$이고, $d_pg(v) = c\,(q, 1)$인 실수 $c$가 있다. $c \ne 0$이면 $d_pg(c^{-1}v) = (q, 1)$이므로 $(p, c^{-1}v) \in X$이고 $\phi(p, c^{-1}v) = q$이다. 이것은 $q$를 잡은 방법과 어긋난다. 따라서 $c = 0$이고, $d_pg$가 단사이므로 $v = 0$이다. 곧 $\pi_q \circ g$는 잠김이다.

**3.** $F : M \to \mathbb{R}^m$이 잠김이라 하자. 차원이 같으므로 $d_pF$는 모두 동형사상이고, 사상의 미분과 곡선의 속도의 (4)에 의해 $F$는 국소 미분동형이다. 따라서 $F(M)$은 $\mathbb{R}^m$의 열린집합이다([[smooth-map-between-abstract-manifolds|다양체 사이의 매끄러운 사상]]의 (4)의 (i)). $M$이 콤팩트하므로 $F(M)$은 콤팩트하고, [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)에 의해 닫혀 있다. $\mathbb{R}^m$은 연결이고 $F(M) \ne \emptyset$이므로 $F(M) = \mathbb{R}^m$이다. 그런데 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 $\mathbb{R}^m$은 콤팩트가 아니므로 모순이다. 그래서 $m = 1$이면 2의 차원 $2m = 2$를 더 낮출 수 없다.
:::
