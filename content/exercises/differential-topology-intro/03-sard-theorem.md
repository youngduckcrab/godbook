---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[$z^2 + 2\overline{z}$의 임계값과 역상]
복소수 $z = x_1 + x_2i$를 $z^2 + 2\overline{z}$로 보내는 사상을 두 실수 좌표로 적은
$$
\begin{aligned}
f(x) = (&x_1^2 - x_2^2 + 2x_1, \\
&2x_1x_2 - 2x_2)
\end{aligned}
$$
를 $f : \mathbb{R}^2 \to \mathbb{R}^2$이라 하자.

1. 임계점 전체의 집합 $C_f$를 구하라.
2. $f(C_f)$가 부피가 $0$인 콤팩트 집합임을 보이고, $f$의 정칙값 전체가 $\mathbb{R}^2$에서 조밀한 열린집합인지 답하라.
3. $f^{-1}(0)$과 $f^{-1}((8, 0))$을 구하고, 두 점이 정칙값임을 확인하라.
4. $0$에서 $(8, 0)$으로 가는 $\mathbb{R}^2$ 안의 모든 연속 경로가 $f(C_f)$와 만남을 보여라. ($\lVert f(x) \rVert \ge \lVert x \rVert^2 - 2\lVert x \rVert$를 써서 큰 닫힌 공으로 제한한다.)
:::

:::solution
1. $f$의 전미분의 행렬은
   $$
   \begin{pmatrix} 2x_1 + 2 & -2x_2 \\ 2x_2 & 2x_1 - 2 \end{pmatrix}
   $$
   이고 행렬식은 $4(x_1^2 + x_2^2 - 1)$이다. 따라서 $C_f = \{x : \lVert x \rVert = 1\} = \mathbb{S}^1$이다.

2. $C_f$는 콤팩트이므로 [[sard-theorem-in-rn|ℝⁿ 의 사드 정리]]의 (1)을 $K = C_f$에 쓰면 $f(C_f)$는 콤팩트이고 부피가 $0$이다. 같은 항목의 (3)에 의해 정칙값 전체 $\mathbb{R}^2 - f(C_f)$는 조밀한 열린집합이다. 정의역은 콤팩트가 아니지만 임계점의 집합이 콤팩트여서 열린집합이 된다.

3. 둘째 성분 $2x_2(x_1 - 1)$이 $0$이면 $x_2 = 0$이거나 $x_1 = 1$이다. $x_2 = 0$이면 첫째 성분은 $x_1^2 + 2x_1$이고 $x_1 = 1$이면 $3 - x_2^2$이다. 그러므로
   $$
   \begin{aligned}
   &f^{-1}(0) = \{(0, 0),\ (-2, 0), \\
   &\quad (1, \sqrt{3}),\ (1, -\sqrt{3})\}, \\
   &f^{-1}((8, 0)) = \{(2, 0),\ (-4, 0)\}
   \end{aligned}
   $$
   이다. ($3 - x_2^2 = 8$인 실수 $x_2$는 없다.) 여섯 점의 노름은 $0$, $2$, $2$, $2$, $2$, $4$이고 $1$이 아니므로 모두 정칙점이다.

4. $\gamma$가 $0$에서 $(8, 0)$으로 가는 연속 경로이고 그 상 $\Gamma$가 $f(C_f)$와 만나지 않는다고 하자. $\Gamma$는 콤팩트이므로 모든 $y \in \Gamma$에서 $\lVert y \rVert < R$인 실수 $R$가 있다. $\lVert f(x) \rVert$는 $|z^2 + 2\overline{z}| \ge |z|^2 - 2|z|$ 이상이다. $r^2 - 2r > R$이고 $r > 4$인 $r$를 잡고 $M = C(0, r) \subseteq \mathbb{R}^2$이라 하자. $t \ge r$이면 $t^2 - 2t \ge r^2 - 2r$이므로 $\Gamma$의 점의 역상은 모두 $\lVert x \rVert < r$인 점이다. 특히 $\Gamma$는 $f(\operatorname{bdry} M)$과 만나지 않고, $\Gamma$의 점은 모두 $f|_M$의 정칙값이다. $\Gamma$는 연결이므로 [[counting-preimages-of-regular-values|역상의 개수는 국소 상수이다]]의 (3)에 의해 $0$과 $(8, 0)$의 역상은 $M$ 안에서 개수가 같아야 한다. 그런데 3에 의해 $4$개와 $2$개이다. 모순이다.
:::

:::exercise[직교행렬의 대각합]
$n$은 자연수이고 $M = \operatorname{vec}(\operatorname{O}(n)) \subseteq \mathbb{R}^{n^2}$이다. 매끄러운 $\tau : M \to \mathbb{R}$를 $\tau(\operatorname{vec} A) = \operatorname{tr} A$로 정하자.

1. $\operatorname{vec} A$가 $\tau$의 임계점인 것은 정확히 $A$가 대칭일 때임을 보여라. ($X = A^T - A$를 넣어 보라.)
2. $\tau$의 임계값이 정확히 $n - 2k$($k = 0, 1, \dots, n$)임을 보여라.
3. $\{\operatorname{vec} A : A \in \operatorname{O}(3),\ \operatorname{tr} A = 0\}$이 공집합이 아닌 콤팩트 $2$차원 다양체임을 보여라.
:::

:::solution
1. $A \in \operatorname{O}(n)$이라 하자. [[preimage-examples|정칙값의 역상의 예: 직교군과 원환면]]의 (1)에 의해 $\operatorname{vec} A$에서의 접벡터는 $X \in \mathfrak{so}(n)$에 대한 $\operatorname{vec}(AX)$이고, 대각합은 선형이므로 $\tau$의 미분은 이 벡터를 $\operatorname{tr}(AX)$로 보낸다. 따라서 $\operatorname{vec} A$가 임계점인 것은 정확히 모든 $X \in \mathfrak{so}(n)$에서 $\operatorname{tr}(AX) = 0$일 때이다.

   $A^T = A$이고 $X^T = -X$라 하자. [[trace|대각합]]의 (3)과 [[trace-of-product|곱의 대각합]]의 (1)에 의해
   $$
   \begin{aligned}
   \operatorname{tr}(AX) &= \operatorname{tr}\bigl((AX)^T\bigr) \\
   &= \operatorname{tr}(X^TA^T) \\
   &= -\operatorname{tr}(XA) \\
   &= -\operatorname{tr}(AX)
   \end{aligned}
   $$
   이므로 $\operatorname{tr}(AX) = 0$이다. 거꾸로 $\operatorname{vec} A$가 임계점이라 하자. $X = A^T - A$는 반대칭이므로 $\operatorname{tr}(AA^T) - \operatorname{tr}(AA) = 0$이다. 그런데 $\operatorname{tr}(A^TA) = \operatorname{tr}(AA^T)$이고 $\operatorname{tr}(A^TA^T) = \operatorname{tr}(AA)$이므로
   $$
   \begin{aligned}
   &\lVert A - A^T \rVert_F^2 \\
   &= \operatorname{tr}\bigl((A - A^T)^T(A - A^T)\bigr) \\
   &= 2\operatorname{tr}(AA^T) - 2\operatorname{tr}(AA) = 0
   \end{aligned}
   $$
   이다. 따라서 $A = A^T$이다.

2. $A$가 대칭인 직교행렬이라 하자. [[spectral-theorem|실스펙트럼 정리]]의 (3)에 의해 $A = QDQ^T$인 직교행렬 $Q$와 대각행렬 $D$가 있고 $D$의 대각성분은 $A$의 고윳값이다. [[orthogonal-matrix|직교행렬]]의 (6)에 의해 그것은 $1$이거나 $-1$이다. $-1$의 개수를 $k$라 하면 $Q^T = Q^{-1}$이므로 곱의 대각합의 (3)에 의해 $\operatorname{tr} A = \operatorname{tr} D = n - 2k$이다. 거꾸로 $k = 0, 1, \dots, n$에서 대각성분 $k$개가 $-1$이고 나머지가 $1$인 대각행렬은 대칭인 직교행렬이고 대각합이 $n - 2k$이다. $n = 1$이면 $M$은 두 점이고 임계값은 $1$과 $-1$이다.

3. $n = 3$이면 임계값은 $3$, $1$, $-1$, $-3$이므로 $0$은 정칙값이다. $M$은 콤팩트한 $3$차원 다양체이므로 [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)과 (3)에 의해 $\tau^{-1}(0)$은 콤팩트한 $2$차원 다양체이다. $e_1$, $e_2$, $e_3$을 차례로 $e_2$, $e_3$, $e_1$로 보내는 행렬은 직교행렬이고 대각성분이 모두 $0$이므로 $\tau^{-1}(0)$은 공집합이 아니다.
:::

:::exercise[계수가 움직이는 삼차방정식의 근]
$a, b : [-1, 1] \to \mathbb{R}$가 연속이고
$$
\begin{aligned}
&A = \{x \in \mathbb{R}^2 : |x_1| \le 1, \\
&\quad x_2^3 + a(x_1)x_2 + b(x_1) = 0\}
\end{aligned}
$$
이라 하자.

1. $A$가 콤팩트임을 보여라.
2. $A$는 부피가 $0$임을 보여라. ($a$와 $b$가 미분가능하다는 가정은 없다.)
3. $N$이 자연수이고 $0 \le m < N$이며 $M \subseteq \mathbb{R}^N$이 $m$차원 다양체이면 $M$은 $\mathbb{R}^N$의 영집합이고, $M$이 콤팩트이면 부피가 $0$임을 보여라.
4. 3에서 콤팩트라는 가정을 빼면 부피가 $0$이 아닐 수 있음을 보여라.
:::

:::solution
1. $a$, $b$가 연속이므로 $A$는 $\mathbb{R}^2$의 닫힌집합이다. $a$와 $b$는 콤팩트 구간에서 연속이므로 모든 $t \in [-1, 1]$에서 $|a(t)| + |b(t)| \le s$인 실수 $s$가 있다. $x \in A$이고 $|x_2| > 1$이면
   $$
   \begin{aligned}
   |x_2|^3 &\le |a(x_1)||x_2| + |b(x_1)| \\
   &\le s|x_2|
   \end{aligned}
   $$
   이므로 $|x_2| < |x_2|^2 \le s$이다. 어느 경우든 $|x_2| \le 1 + s$이다. $A$는 닫혀 있고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이다.

2. 실수 $t$에서의 단면 $A_t \subseteq \mathbb{R}^1$은 $|t| > 1$이면 공집합이고, $|t| \le 1$이면 최고차항의 계수가 $1$인 삼차 다항함수의 근 $y$에 대한 $ye_1$ 전체이므로 [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (1)에 의해 원소가 세 개 이하이다. [[set-of-content-zero|부피가 0 인 집합]]의 (1)에 의해 모든 단면은 부피가 $0$이다. $A$가 콤팩트이므로 [[slices-of-content-zero|단면이 모두 부피 0 인 콤팩트 집합]]의 (2)에 의해 $A$는 부피가 $0$이다.

3. $f(x) = x$인 사상 $f : M \to \mathbb{R}^N$은 매끄럽다. $m < N$이므로 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (6)에 의해 $C_f = M$이고, 같은 항목의 (2)를 $P = \mathbb{R}^N$과 $\mathbb{R}^N$의 항등사상인 매개화에 쓰면 $f(C_f) = M$은 $\mathbb{R}^N$의 영집합이다. $M$이 콤팩트이면 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (2)에 의해 부피가 $0$이다.

4. $\mathbb{R}^2$ 안의 직선 $M = \{(t, 0) : t \in \mathbb{R}\}$은 $1$차원 다양체이다. 부피가 $0$인 집합의 (3)의 (i)에 의해 부피가 $0$인 집합은 유계인데 $M$은 유계가 아니므로 $M$은 부피가 $0$이 아니다. 3에 의해 영집합이기는 하다.
:::

:::exercise[한 다양체를 밀어서 다른 다양체와 만나게 하기]
$M \subseteq \mathbb{R}^N$은 $m$차원, $L \subseteq \mathbb{R}^N$은 $\ell$차원 다양체이고, $a \in \mathbb{R}^N$에 대하여 $a + M = \{a + x : x \in M\}$이라 하자. 매끄러운 사상 $F : M \frown L \to \mathbb{R}^N$을 $F(x \frown y) = y - x$로 정한다.

1. $m + \ell < N$이면 $(a + M) \cap L = \emptyset$인 $a$ 전체가 $\mathbb{R}^N$에서 조밀함을 보여라.
2. $m + \ell \ge N$이고 $a$가 $F$의 정칙값이면 $(a + M) \cap L$은 $m + \ell - N$차원 다양체임을 보여라.
3. $N = 2$이고 $M = L = \mathbb{S}^1$일 때 $F$의 임계값 전체를 구하고, $(a + \mathbb{S}^1) \cap \mathbb{S}^1$을 $\lVert a \rVert$에 따라 나누어 말하라.
4. $m + \ell = N$이면 1의 결론이 성립하지 않을 수 있음을 보여라.
:::

:::solution
[[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (3)에 의해 $M \frown L$은 $m + \ell$차원 다양체이다. $a + x = y$인 것은 $y - x = a$인 것과 같으므로, $(a + M) \cap L$은 $F(x \frown y) = a$인 $x \frown y$의 $y$ 전체이다.

1. $(a + M) \cap L = \emptyset$인 것은 정확히 $a \notin F(M \frown L)$일 때이다. $m + \ell < N$이므로 [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (6)에 의해 $\mathbb{R}^N - F(M \frown L)$은 조밀하다.

2. [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $S = F^{-1}(a)$는 $m + \ell - N$차원 다양체이다. $\pi : S \to \mathbb{R}^N$을 $\pi(x \frown y) = y$로, $\kappa : \mathbb{R}^N \to \mathbb{R}^{2N}$을 $\kappa(y) = (y - a) \frown y$로 정하자. 둘은 매끄럽고, $x \frown y \in S$이면 $x = y - a$이므로 $\kappa(\pi(x \frown y)) = x \frown y$이다. 연쇄법칙에 의해 $d\kappa \circ d\pi$는 $S$의 접공간의 항등사상이므로 $\pi$의 미분은 점마다 단사이다. 또 $\pi : S \to \pi(S)$의 역함수는 $\kappa$의 제한이므로 연속이다. 곧 $\pi$는 매장이고, [[immersions-and-embeddings|잠김과 매장]]의 (2)에 의해 $\pi(S) = (a + M) \cap L$은 $m + \ell - N$차원 다양체이다.

3. $x \frown y$에서 $F$의 미분은 $v \in T_x\mathbb{S}^1$, $w \in T_y\mathbb{S}^1$에 대한 $v \frown w$를 $w - v$로 보내므로 그 상은 $T_x\mathbb{S}^1 + T_y\mathbb{S}^1$이다. 두 접공간은 $1$차원이므로 상이 $\mathbb{R}^2$이 아닌 것은 정확히 $T_x\mathbb{S}^1 = T_y\mathbb{S}^1$일 때, 곧 $y = x$이거나 $y = -x$일 때이다. 이때 $F$의 값은 $0$이거나 $-2x$이다. 임계값 전체는 $\{0\} \cup \{a : \lVert a \rVert = 2\}$이다.
   - $0 < \lVert a \rVert < 2$이면 $a$는 정칙값이고 교집합은 $0$차원 다양체이다. 실제로 $\lVert y \rVert = \lVert y - a \rVert = 1$인 $y$는 $\langle y, a \rangle = \tfrac{1}{2}\lVert a \rVert^2$을 만족하는 두 점이다.
   - $\lVert a \rVert > 2$이면 $a$는 $F$의 값이 아니므로 정칙값이고 교집합은 공집합이다.
   - $\lVert a \rVert = 2$이면 교집합은 $\tfrac{1}{2}a$ 하나이다.
   - $a = 0$이면 교집합은 $\mathbb{S}^1$ 전체이고 차원이 $m + \ell - N = 0$이 아니다.

4. $\mathbb{R}^2$에서 $M$을 $e_1$의 실수배 전체, $L$을 $e_2$의 실수배 전체라 하자. $m + \ell = 2 = N$이고, 모든 $a \in \mathbb{R}^2$에서 $(a + M) \cap L = \{(0, a_2)\}$는 공집합이 아니다.
:::

:::exercise[닫힌 곡선의 그림자]
$N \ge 2$이고 $\gamma : \mathbb{S}^1 \to \mathbb{R}^N$은 단사인 잠김이다. $a \in \mathbb{S}^{N-1}$에 대하여 $P_a(z) = z - \langle z, a \rangle a$로 정한 선형사상 $P_a : \mathbb{R}^N \to \mathbb{R}^N$은 $a$ 방향으로 내린 그림자이다.

1. $N \ge 3$이면 $P_a \circ \gamma$가 잠김인 $a$ 전체가 $\mathbb{S}^{N-1}$에서 조밀함을 보여라.
2. $N \ge 4$이면 $P_a \circ \gamma$가 매장인 $a$ 전체가 $\mathbb{S}^{N-1}$에서 조밀함을 보여라.
3. $N = 2$이면 $P_a \circ \gamma$가 잠김인 $a$가 하나도 없음을 보여라.
:::

:::solution
$P_a(z) = 0$인 것은 정확히 $z$가 $a$의 실수배일 때이다. $x \in \mathbb{S}^1$에서 $t(x) = (-x_2, x_1)$은 $T_x\mathbb{S}^1$의 단위벡터이고, $\gamma$가 잠김이므로 $w(x) = d_x\gamma(t(x)) \ne 0$이다. $\tau(x) = \lVert w(x) \rVert^{-1}w(x)$로 정한 $\tau : \mathbb{S}^1 \to \mathbb{S}^{N-1}$은 매끄럽다. ($\Gamma$가 $\gamma$의 매끄러운 연장이면 $w(x) = D\Gamma(x)t(x)$이다.)

1. $d_x(P_a \circ \gamma)(t(x)) = P_a(w(x))$가 $0$인 것은 정확히 $a = \tau(x)$이거나 $a = -\tau(x)$일 때이다. 따라서 $P_a \circ \gamma$가 잠김인 것은 정확히 $a$가 $\tau$의 값도 $-\tau$의 값도 아닐 때이다. $N \ge 3$이면 $1 < N - 1$이므로 [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (2)에 의해 이것은 $a$가 $\tau$와 $-\tau$ 모두의 정칙값이라는 것과 같다. [[sard-theorem-for-manifolds|정칙값은 조밀하다]]의 (5)에 의해 그런 $a$ 전체는 조밀하다.

2. $Y = \{x \frown y \in \mathbb{S}^1 \frown \mathbb{S}^1 : x \ne y\}$는 $\mathbb{S}^1 \frown \mathbb{S}^1$에서 열린집합이므로 $2$차원 다양체이다. $\gamma$가 단사이므로 $Y$에서
   $$
   \kappa(x \frown y) = \frac{\gamma(x) - \gamma(y)}{\lVert \gamma(x) - \gamma(y) \rVert}
   $$
   로 매끄러운 $\kappa : Y \to \mathbb{S}^{N-1}$이 정해진다. $x \ne y$이고 $P_a(\gamma(x)) = P_a(\gamma(y))$이면 $\gamma(x) - \gamma(y)$는 $a$의 $0$이 아닌 실수배이므로 $a$는 $\kappa(x \frown y)$이거나 $-\kappa(x \frown y) = \kappa(y \frown x)$이다. 따라서 $a$가 $\kappa$의 값이 아니면 $P_a \circ \gamma$는 단사이다. $N \ge 4$이면 $1 < N - 1$이고 $2 < N - 1$이므로, $\tau$, $-\tau$, $\kappa$ 모두의 정칙값인 $a$는 셋 가운데 어느 것의 값도 아니고, 정칙값은 조밀하다의 (5)에 의해 그런 $a$ 전체는 조밀하다. 이런 $a$에서 $P_a \circ \gamma$는 콤팩트 다양체 $\mathbb{S}^1$에서의 단사인 잠김이므로 [[immersions-and-embeddings|잠김과 매장]]의 (3)에 의해 매장이다.

3. $N = 2$이면 $a$에 수직인 단위벡터 $b$가 있고 $P_a(z) = \langle z, b \rangle b$이다. $g(x) = \langle \gamma(x), b \rangle$는 콤팩트 집합 $\mathbb{S}^1$의 어떤 점 $p$에서 최댓값을 갖고, [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (8)에 의해 $d_pg = 0$이다. 따라서 $d_p(P_a \circ \gamma)(v) = d_pg(v)\,b = 0$이고 $P_a \circ \gamma$는 $p$에서 미분이 단사가 아니다.
:::

:::exercise[원점이나 직선을 뺀 공간 안의 닫힌 곡선]
1. $0 \le m < n$이면 연속함수 $f, g : \mathbb{S}^m \to \mathbb{R}^{n+1} - \{0\}$은 늘 서로 호모토픽함을 보여라.
2. $m = n$이면 1의 결론이 성립하지 않음을 보여라.
3. $\ell = \{x \in \mathbb{R}^3 : x_1 = x_2 = 0\}$이라 하자. 연속함수 $\mathbb{S}^1 \to \mathbb{R}^3 - \{0\}$은 모두 서로 호모토픽하지만, 연속함수 $\mathbb{S}^1 \to \mathbb{R}^3 - \ell$에는 서로 호모토픽하지 않은 둘이 있음을 보여라.
:::

:::solution
$n \ge 0$에서 $X_n = \mathbb{R}^{n+1} - \{0\}$으로 쓰고, $\rho : X_n \to \mathbb{S}^n$을 $\rho(x) = \lVert x \rVert^{-1}x$, $j : \mathbb{S}^n \to X_n$을 $j(x) = x$라 하자. [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (2)에 의해 $X_n$은 $\mathbb{S}^n$으로 변형 수축되고 그것이 주는 수축사상은 $\rho$이다. [[deformation-retraction|변형 수축]]의 (1)의 (a)에 의해 $j \circ \rho$는 $X_n$의 항등함수와 호모토픽이다.

1. [[homotopy-of-maps|연속사상의 호모토피]]의 (4)에 의해 $f$는 $j \circ \rho \circ f$와, $g$는 $j \circ \rho \circ g$와 호모토픽이다. $\rho \circ f$와 $\rho \circ g$는 연속함수 $\mathbb{S}^m \to \mathbb{S}^n$이고 $m < n$이므로 [[maps-from-lower-dimensional-spheres|낮은 차원에서 구면으로 가는 사상]]의 (4)에 의해 서로 호모토픽이다. 연속사상의 호모토피의 (3)에 의해 여기에 $j$를 합성한 둘도 호모토픽이다. 호모토픽은 동치관계이므로([[homotopy-is-an-equivalence-relation|호모토피는 동치관계이다]]의 (3)) $f$와 $g$는 호모토픽이다.

2. $f = j$와 상수함수 $g$를 잡는다. 둘이 호모토픽이면 $\rho$를 합성한 $\rho \circ j$, 곧 $\mathbb{S}^n$의 항등함수가 상수함수 $\rho \circ g$와 호모토픽이다. 이것은 [[sphere-is-not-a-retract-of-ball|구면은 공의 수축이 아니다]]의 (1)에 어긋난다.

3. 앞부분은 1에서 $m = 1$, $n = 2$인 경우이다. 뒷부분을 위해 $f(x) = (x_1, x_2, 0)$과 모든 값이 $e_1$인 상수함수 $g$를 $\mathbb{S}^1$에서 $\mathbb{R}^3 - \ell$로 가는 함수로 보자. $q(x) = (x_1, x_2)$는 연속함수 $q : \mathbb{R}^3 - \ell \to X_1$이고 $q \circ f = j$이다. $f$와 $g$가 호모토픽이면 $q$를 합성한 $j$와 상수함수 $q \circ g$가 $X_1$에서 호모토픽인데, 2에서 $n = 1$일 때 본 것처럼 그럴 수 없다. 점 하나를 뺀 $\mathbb{R}^3$에서는 닫힌 곡선이 비켜 갈 수 있지만 직선을 빼면 그렇지 않다.
:::
