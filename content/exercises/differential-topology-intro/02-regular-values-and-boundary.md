---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[$x_1^3 + x_2^3 + x_3^3 - 3x_1x_2x_3$의 등위집합]
$g : \mathbb{R}^3 \to \mathbb{R}$를 $g(x) = x_1^3 + x_2^3 + x_3^3 - 3x_1x_2x_3$으로 정하고, 실수 $c$에 대하여 $S_c = \{x \in \mathbb{R}^3 : g(x) = c\}$라 하자.

1. $g$의 임계점과 임계값을 모두 구하라.
2. $c \ne 0$이면 $S_c$가 공집합이 아닌 $2$차원 다양체임을 보이고, $S_2$의 점 $(1, 1, 0)$에서의 접공간을 구하라.
3. $S_0$은 평면 하나와 직선 하나의 합집합임을 보여라.
4. $S_0$은 $0$ 이상인 어떤 정수 $d$에 대해서도 $d$차원 다양체가 아님을 보여라.
:::

:::solution
전개하면
$$
\begin{aligned}
g(x) &= \tfrac{1}{2}(x_1 + x_2 + x_3)\,q(x), \\
q(x) &= (x_1 - x_2)^2 + (x_2 - x_3)^2 \\
&\qquad + (x_3 - x_1)^2
\end{aligned}
$$
이다.

1. $g$의 세 편미분계수는 $3(x_1^2 - x_2x_3)$, $3(x_2^2 - x_3x_1)$, $3(x_3^2 - x_1x_2)$이다. 셋이 모두 $0$이면 그 합 $\tfrac{3}{2}q(x)$가 $0$이므로 $x_1 = x_2 = x_3$이다. 거꾸로 세 성분이 같으면 셋은 모두 $0$이다. 따라서 임계점 전체는 직선 $\ell = \{(t, t, t) : t \in \mathbb{R}\}$이고, $g(t, t, t) = 0$이므로 임계값은 $0$ 하나이다.

2. $c \ne 0$이면 $c$는 정칙값이므로 [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $S_c$는 $2$차원 다양체이다. $b^3 = c$인 실수 $b$에 대하여 $(b, 0, 0) \in S_c$이므로 공집합이 아니다. $(1, 1, 0)$에서 편미분계수는 $3$, $3$, $-3$이므로 접공간은 $\{v : v_1 + v_2 - v_3 = 0\}$이다.

3. $\Pi = \{x : x_1 + x_2 + x_3 = 0\}$이라 하자. 위의 곱의 꼴에서 $g(x) = 0$인 것은 정확히 $x \in \Pi$이거나 $q(x) = 0$일 때이고, $q(x) = 0$인 것은 정확히 $x \in \ell$일 때이다. 따라서 $S_0 = \Pi \cup \ell$이고 $\Pi \cap \ell = \{0\}$이다.

4. $S_0$이 $d$차원 다양체라 하자. $\ell$은 닫힌집합이므로 $S_0 - \ell = \Pi - \{0\}$은 $S_0$에서 열린집합이다. $\Pi$도 닫힌집합이므로 $S_0 - \Pi = \ell - \{0\}$도 $S_0$에서 열린집합이다. [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (2)에 의해 둘은 모두 $d$차원 다양체이다. 그런데 [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (4)에 의해 $\Pi - \{0\}$은 $2$차원, $\ell - \{0\}$은 $1$차원 다양체이고 둘 다 공집합이 아니다. [[tangent-space-of-a-manifold|다양체의 접공간]]의 (4)에 의해 $d = 2$이면서 $d = 1$이다. 모순이다.
:::

:::exercise[임계점을 피할 수 없는 사상]
$n \ge 1$이고 $M$은 공집합이 아닌 콤팩트 다양체이다.

1. 매끄러운 $f : M \to \mathbb{R}^n$에는 임계점이 적어도 하나 있음을 보여라.
2. 다음 셋 가운데 하나만 바꾸면 임계점이 없는 사상이 있음을 각각 예로 보여라.
   - (i) $M$이 콤팩트라는 가정을 뺀다.
   - (ii) $M$에 경계가 있는 것을 허락한다.
   - (iii) $\mathbb{R}^n$ 대신 공집합이 아닌 다른 $n$차원 다양체로 가는 사상을 생각한다.
:::

:::solution
1. $M$의 모든 점이 $f$의 정칙점이라 하자. [[regular-value-of-a-smooth-map|정칙점과 정칙값]]의 (6)에 의해 $f(M)$은 $\mathbb{R}^n$의 열린집합이고, [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (1)의 (i)에 의해 $n$차원 다양체이다. $M$이 콤팩트이고 $f$가 연속이므로 $f(M)$은 콤팩트이다. [[smooth-manifold-examples|다양체인 것과 아닌 것]]의 (6)에 의해 $f(M) = \emptyset$인데 $M \ne \emptyset$이므로 모순이다.

2. 셋 다 미분이 항등사상인 사상이다.
   - (i) 열린 공 $\{x \in \mathbb{R}^n : \lVert x \rVert < 1\}$에서 $\mathbb{R}^n$으로 가는 $f(x) = x$이다.
   - (ii) 닫힌 공 $C(0, 1) \subseteq \mathbb{R}^n$에서 $\mathbb{R}^n$으로 가는 $f(x) = x$이다. $C(0, 1)$은 [[manifold-with-boundary|경계가 있는 다양체]]의 (9)의 (ii)에 의해 경계가 있는 $n$차원 다양체이고, 모든 점에서 접공간이 $\mathbb{R}^n$이다.
   - (iii) $\mathbb{S}^n$에서 $\mathbb{S}^n$으로 가는 항등사상이다. 이때 상 $\mathbb{S}^n$은 과녁에서 열려 있으면서 콤팩트이다. 1의 증명은 $\mathbb{R}^n$ 안에 그런 집합이 공집합뿐이라는 것을 썼다.
:::

:::exercise[$A^TJA = J$인 $2 \times 2$ 행렬]
$J = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$이고 $\mathcal{G}$는 $A^TJA = J$인 $2 \times 2$ 실행렬 $A$ 전체의 집합이다. $X = \{\operatorname{vec} A : A \in \mathcal{G}\} \subseteq \mathbb{R}^4$로 쓴다.

1. $X$가 $1$차원 다양체임을 보여라.
2. $T_{\operatorname{vec} I_2}X$를 구하라.
3. $\mathcal{G}$의 원소를 모두 구하고 $X$의 연결 성분이 정확히 네 개임을 보여라.
4. $X$가 콤팩트가 아님을 보여라.
:::

:::solution
$A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면
$$
A^TJA = \begin{pmatrix} a^2 - c^2 & ab - cd \\ ab - cd & b^2 - d^2 \end{pmatrix}
$$
은 대칭이다.

1. $\operatorname{vec} A$에서의 값이 $A^TJA$의 세 성분을 늘어놓은 $(a^2 - c^2,\ ab - cd,\ b^2 - d^2)$인 매끄러운 사상을 $f : \mathbb{R}^4 \to \mathbb{R}^3$이라 하면 $X = f^{-1}((1, 0, -1))$이다. $\operatorname{vec} H$ 방향의 미분은 대칭행렬 $H^TJA + A^TJH$의 같은 세 성분이다. $A \in \mathcal{G}$이고 $S$가 $2 \times 2$ 대칭행렬이라 하자. $Y = \tfrac{1}{2}JS$, $H = AY$로 두면 $J^2 = I_2$이므로
   $$
   \begin{aligned}
   A^TJH &= (A^TJA)Y = JY \\
   &= \tfrac{1}{2}S, \\
   H^TJA &= Y^T(A^TJA) = Y^TJ \\
   &= \tfrac{1}{2}SJJ = \tfrac{1}{2}S
   \end{aligned}
   $$
   이고 합은 $S$이다. 따라서 $(1, 0, -1)$은 $f$의 정칙값이고, [[preimage-of-a-regular-value|정칙값의 역상]]의 (1)에 의해 $X$는 $4 - 3 = 1$차원 다양체이다.

2. 정칙값의 역상의 (1)에 의해 $H^TJ + JH = O$인 $H$를 찾으면 된다. $H = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$이면
   $$
   H^TJ + JH = \begin{pmatrix} 2p & q - r \\ q - r & -2s \end{pmatrix}
   $$
   이므로 접공간은 $t \in \mathbb{R}$에 대한 $\operatorname{vec}\begin{pmatrix} 0 & t \\ t & 0 \end{pmatrix}$ 전체이다.

3. $A \in \mathcal{G}$라 하자. $a^2 = 1 + c^2$이므로 $a \ne 0$이고, $ab = cd$에서 $\lambda = d/a$로 두면 $d = \lambda a$, $b = \lambda c$이다. $b^2 - d^2 = \lambda^2(c^2 - a^2) = -\lambda^2$이 $-1$이므로 $\lambda \in \{1, -1\}$이다. 거꾸로 $\varepsilon, \lambda \in \{1, -1\}$, $c \in \mathbb{R}$, $a = \varepsilon\sqrt{1 + c^2}$이면
   $$
   A_{\varepsilon, \lambda}(c) = \begin{pmatrix} a & \lambda c \\ c & \lambda a \end{pmatrix}
   $$
   는 $\mathcal{G}$의 원소이다. $X_{\varepsilon, \lambda} = \{\operatorname{vec} A_{\varepsilon, \lambda}(c) : c \in \mathbb{R}\}$라 하면 $X$는 이 네 집합의 합집합이다. 각각은 $\mathbb{R}$의 연속 상이므로 [[continuous-image-of-connected|연결공간의 연속 상]]의 (1)에 의해 연결이다. $\det A_{\varepsilon, \lambda}(c) = \lambda(a^2 - c^2) = \lambda$이므로 $X_{\varepsilon, \lambda}$는 $\varepsilon a > 0$이고 $\lambda\det A > 0$인 $X$의 점 전체이고, 따라서 $X$에서 열린집합이다. 네 집합은 서로 만나지 않으므로 각각의 여집합도 $X$에서 열려 있다. 공집합이 아니고 연결이며 열린집합이면서 닫힌집합인 부분집합은 연결 성분이므로 $X$의 연결 성분은 이 네 개이다.

4. $\lVert \operatorname{vec} A_{1, 1}(c) \rVert \ge |c|$이므로 $X$는 유계가 아니다. [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트가 아니다.
:::

:::exercise[구면에서 $(x_1, x_2x_3)$으로 가는 사상]
$f : \mathbb{S}^2 \to \mathbb{R}^2$을 $f(x) = (x_1, x_2x_3)$으로 정하자.

1. $f$의 임계점 전체와 임계값 전체를 구하라.
2. 모든 $(s, u) \in \mathbb{R}^2$에서 $f^{-1}((s, u))$의 원소의 개수를 구하라.
3. 2의 답을 [[counting-preimages-of-regular-values|역상의 개수는 국소 상수이다]]의 (3)과 견주어라. 정칙값 전체의 집합을 연결인 열린집합 둘로 나누고, 개수가 바뀌는 곳을 말하라.
:::

:::solution
1. 두 공간의 차원이 $2$로 같으므로 $x$가 임계점인 것은 정확히 $d_xf(v) = 0$인 $v \ne 0$이 $T_x\mathbb{S}^2$에 있을 때이다. $d_xf(v) = (v_1,\ x_3v_2 + x_2v_3)$이므로 이 조건은 $v_1 = 0$과
   $$
   \begin{aligned}
   x_3v_2 + x_2v_3 &= 0, \\
   x_2v_2 + x_3v_3 &= 0
   \end{aligned}
   $$
   이고, 둘째 식은 $\langle x, v \rangle = 0$에서 온다. $0$이 아닌 $(v_2, v_3)$이 있는 것은 정확히 $x_3^2 - x_2^2 = 0$일 때이다. 임계점 전체는 $\{x \in \mathbb{S}^2 : x_2^2 = x_3^2\}$이다. 이때 $x_1 = s$이면 $x_2^2 = x_3^2 = \tfrac{1}{2}(1 - s^2)$이고 부호는 마음대로 고를 수 있으므로 임계값 전체는
   $$
   \begin{aligned}
   \Gamma = \{&(s, u) : |s| \le 1, \\
   &|u| = \tfrac{1}{2}(1 - s^2)\}
   \end{aligned}
   $$
   이다.

2. $w = 1 - s^2$이라 하자. $f(x) = (s, u)$인 것은 정확히 $x_1 = s$이고
   $$
   \begin{aligned}
   (x_2 + x_3)^2 &= w + 2u, \\
   (x_2 - x_3)^2 &= w - 2u
   \end{aligned}
   $$
   일 때이다. $(x_2, x_3)$은 $x_2 + x_3$과 $x_2 - x_3$으로 정해지므로 개수는 두 식의 실수해의 개수의 곱이다.
   - $|u| < \tfrac{w}{2}$이면 $2 \cdot 2 = 4$개이다.
   - $|u| = \tfrac{w}{2}$이고 $w > 0$이면 오른쪽 하나는 $0$, 다른 하나는 양수이므로 $2$개이다.
   - $|u| = \tfrac{w}{2}$이고 $w = 0$이면, 곧 $(s, u) = (\pm 1, 0)$이면 $1$개이다.
   - $|u| > \tfrac{w}{2}$이면 오른쪽 하나가 음수이므로 $0$개이다.

3. $\mathbb{S}^2$은 콤팩트이고 경계가 없다. 정칙값 전체 $\mathbb{R}^2 - \Gamma$는
   $$
   \begin{aligned}
   R_1 &= \{(s, u) : |u| < \tfrac{1}{2}(1 - s^2)\}, \\
   R_2 &= \{(s, u) : |u| > \tfrac{1}{2}(1 - s^2)\}
   \end{aligned}
   $$
   의 합집합이다. $R_1$의 점 $(s, u)$는 선분으로 원점과 이어진다($0 \le t \le 1$이면 $t|u| \le \tfrac{t}{2}(1 - s^2) \le \tfrac{1}{2}(1 - t^2s^2)$이고, $t = 1$일 때는 처음 부등식이, $t < 1$일 때는 마지막 부등식이 엄격하다). $R_2$의 점 $(s, u)$에서는 $r \ge 1$이면 $r|u| > \tfrac{1}{2}(1 - r^2s^2)$이므로 원점에서 멀어지는 쪽으로 $R_2$ 안에서 반지름이 $2$ 이상인 곳까지 갈 수 있고, $\{y : \lVert y \rVert \ge 2\}$는 $R_2$에 포함된 경로연결 집합이다. 그러므로 둘 다 연결이고, 역상의 개수는 국소 상수이다의 (3)이 말하는 대로 개수는 $R_1$에서 늘 $4$, $R_2$에서 늘 $0$이다. 개수가 $4$에서 $0$으로 바뀌는 것은 임계값의 곡선 $\Gamma$를 지날 때이고, $\Gamma$ 위에서는 $2$나 $1$이다.
:::

:::exercise[위아래를 자른 쌍곡면과 첫째 좌표]
$$
\begin{aligned}
M = \{&x \in \mathbb{R}^3 : x_1^2 + x_2^2 - x_3^2 = 1, \\
&|x_3| \le 1\}
\end{aligned}
$$
이라 하고 $f : M \to \mathbb{R}$를 $f(x) = x_1$로 정하자.

1. $M$이 경계가 있는 콤팩트 $2$차원 다양체임을 보이고, $B = \operatorname{bdry} M$과 $x \in B$에서의 바깥쪽 벡터 하나를 구하라.
2. $f$와 $f|_B$의 임계점과 임계값을 구하라.
3. $c$가 $f$와 $f|_B$ 모두의 정칙값일 때 $f^{-1}(c)$의 경계점은 몇 개인가? $f^{-1}(0)$을 식으로 적어 확인하라.
4. $f^{-1}(\sqrt{2})$를 구하라. [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 (2)에서 무엇이 빠졌는가?
:::

:::solution
1. $P = \{x \in \mathbb{R}^3 : x_1^2 + x_2^2 - x_3^2 = 1\}$은 $0$이 아닌 값의 이차식의 역상이다. $x \in P$이면 $x \ne 0$이므로 $1$은 이 이차식의 정칙값이고, $P$는 $2$차원 다양체이며
   $$
   \begin{aligned}
   &T_xP = \{v : \\
   &\quad x_1v_1 + x_2v_2 - x_3v_3 = 0\}
   \end{aligned}
   $$
   이다. $g : P \to \mathbb{R}$를 $g(x) = 1 - x_3^2$으로 두면 $M = \{x \in P : g(x) \ge 0\}$이고 $d_xg(v) = -2x_3v_3$이다. $g(x) = 0$이면 $x_3^2 = 1$, $x_1^2 + x_2^2 = 2$이다. $w = (x_1, x_2, 2x_3)$은 $x_1^2 + x_2^2 - 2x_3^2 = 0$이므로 $T_xP$의 원소이고 $d_xg(w) = -4x_3^2 = -4$이다. 그러므로 $0$은 $g$의 정칙값이고, [[manifold-with-boundary|경계가 있는 다양체]]의 (8)에 의해 $M$은 경계가 있는 $2$차원 다양체이며
   $$
   \begin{aligned}
   B = \{x : {} &x_1^2 + x_2^2 = 2, \\
   &x_3 \in \{1, -1\}\}
   \end{aligned}
   $$
   은 두 원이고 $w$는 바깥쪽 벡터이다. $M$은 닫혀 있고 $x_1^2 + x_2^2 \le 2$, $|x_3| \le 1$이므로 유계이다. 따라서 콤팩트이다.

2. $x \in M$이면 $T_xM = T_xP$이고 $d_xf(v) = v_1$이다. $v_1$이 $T_xP$에서 늘 $0$인 것은 정확히 $x_2 = x_3 = 0$일 때이다. ($x_2 \ne 0$이면 $(x_2, -x_1, 0)$이, $x_3 \ne 0$이면 $(x_3, 0, x_1)$이 $T_xP$의 원소이다. $x_2 = x_3 = 0$이면 $x_1 \ne 0$이고 방정식이 $v_1 = 0$이다.) 그러므로 $f$의 임계점은 $\pm e_1$, 임계값은 $\pm 1$이다.

   $x \in B$이면 $T_xB = \operatorname{Ker} d_xg$는 $(-x_2, x_1, 0)$의 실수배 전체이고 $d_x(f|_B)(-x_2, x_1, 0) = -x_2$이다. $f|_B$의 임계점은 $x_2 = 0$인 네 점 $(\pm\sqrt{2}, 0, \pm 1)$이고 임계값은 $\pm\sqrt{2}$이다.

3. 경계가 있을 때 정칙값의 역상의 (2)에 의해 $S = f^{-1}(c)$는 경계가 있는 $1$차원 다양체이고 $\operatorname{bdry} S = S \cap B$는 $x_1 = c$, $x_2^2 = 2 - c^2$, $x_3^2 = 1$인 점 전체이다. $|c| < \sqrt{2}$이고 $|c| \ne 1$이면 경계점은 $4$개, $|c| > \sqrt{2}$이면 $0$개이다(이때는 $S = \emptyset$이다). $c = 0$이면
   $$
   \begin{aligned}
   f^{-1}(0) = \{&(0, \varepsilon\sqrt{1 + t^2}, t) : \\
   &\varepsilon \in \{1, -1\},\ |t| \le 1\}
   \end{aligned}
   $$
   은 만나지 않는 곡선 둘이고, 끝점은 $(0, \pm\sqrt{2}, \pm 1)$ 네 개이다.

4. $x_1 = \sqrt{2}$이면 $1 + x_2^2 = x_3^2 \le 1$이므로 $x_2 = 0$, $x_3 = \pm 1$이다. 역상은 두 점 $(\sqrt{2}, 0, \pm 1)$이고, 공집합이 아닌 유한집합은 $0$차원 다양체이지 경계가 있는 $1$차원 다양체가 아니다. $\sqrt{2}$는 $f$의 정칙값이지만 $f|_B$의 임계값이다. 두 정칙값 조건 가운데 경계 쪽이 빠졌다.
:::

:::exercise[원환면을 끝없이 감는 직선]
$F : \mathbb{R}^1 \to \mathbb{R}^4$를
$$
\begin{aligned}
F(te_1) = (&\cos t,\ \sin t, \\
&\cos(\sqrt{2}\,t),\ \sin(\sqrt{2}\,t))
\end{aligned}
$$
로 정하자.

1. $F$가 단사인 잠김임을 보여라.
2. 모든 자연수 $q$에 대하여 $\lVert F(2\pi ke_1) - F(0_{\mathbb{R}^1}) \rVert \le \tfrac{2\pi}{q}$인 자연수 $k$가 있음을 비둘기집 원리로 보여라.
3. $F$가 매장이 아님을 보여라. [[immersions-and-embeddings|잠김과 매장]]의 (3)의 어느 가정이 빠졌는가?
4. $r > 0$이면 $\{te_1 : |t| < r\}$로 $F$를 제한한 것은 매장임을 보여라.
:::

:::solution
1. $t$로 미분한 벡터의 노름은 $\sqrt{1 + 2} = \sqrt{3} \ne 0$이므로 $F$는 잠김이다. $F(te_1) = F(se_1)$이면 앞의 두 성분에서 $t - s = 2\pi k$, 뒤의 두 성분에서 $\sqrt{2}(t - s) = 2\pi l$인 정수 $k$, $l$이 있다. 따라서 $\sqrt{2}\,k = l$이다. $k \ne 0$이면 $\sqrt{2} = l/k$가 유리수가 되어 [[sqrt2-is-irrational|√2는 무리수이다]]에 어긋난다. 그러므로 $k = 0$이고 $t = s$이다.

2. 정수 $i = 0, 1, \dots, q$마다 $l_i \le \sqrt{2}\,i < l_i + 1$인 정수 $l_i$를 잡고 $\theta_i = \sqrt{2}\,i - l_i \in [0, 1)$로 두자. $[0, 1)$을 길이가 $\tfrac{1}{q}$인 구간 $[\tfrac{j-1}{q}, \tfrac{j}{q})$ $q$개로 나누면, [[pigeonhole-principle|비둘기집 원리]]의 (2)에 의해 $i < i'$이고 $\theta_i$와 $\theta_{i'}$이 같은 구간에 드는 $i$, $i'$이 있다. $k = i' - i \ge 1$, $l = l_{i'} - l_i$로 두면 $\delta = \sqrt{2}\,k - l$은 $|\delta| < \tfrac{1}{q}$을 만족한다. $F(2\pi ke_1) = (1, 0, \cos(2\pi\delta), \sin(2\pi\delta))$이므로
   $$
   \begin{aligned}
   &\lVert F(2\pi ke_1) - F(0_{\mathbb{R}^1}) \rVert \\
   &\quad = \sqrt{2 - 2\cos(2\pi\delta)} \\
   &\quad = 2|\sin(\pi\delta)| \le 2\pi|\delta| < \tfrac{2\pi}{q}
   \end{aligned}
   $$
   이다.

3. $F$가 매장이면 역함수 $F(\mathbb{R}^1) \to \mathbb{R}^1$이 연속이다. 자연수 $q$마다 2의 $k$ 가운데 가장 작은 것을 $k_q$라 하면 $F(2\pi k_qe_1)$은 $F(0_{\mathbb{R}^1})$로 수렴하므로 $2\pi k_qe_1$은 $0_{\mathbb{R}^1}$로 수렴해야 한다. 그런데 $2\pi k_q \ge 2\pi$이다. 모순이다. 빠진 가정은 정의역이 콤팩트라는 것이다.

4. $K = \{te_1 : |t| \le r\}$는 콤팩트이고 $F|_K$는 연속인 단사이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (3)의 (ii)에 의해 $K \to F(K)$는 위상동형사상이다. 이것을 $\{te_1 : |t| < r\}$로 제한한 것도 상 위로의 위상동형사상이고, 1에 의해 잠김이므로 매장이다.
:::

:::exercise[마주 보는 두 점만 겹치는 사상]
$f : \mathbb{S}^2 \to \mathbb{R}^4$를 $f(x) = (x_1^2 - x_2^2,\ x_1x_2,\ x_1x_3,\ x_2x_3)$으로 정하자.

1. $x, y \in \mathbb{S}^2$에서 $f(x) = f(y)$인 것은 정확히 $y = x$이거나 $y = -x$일 때임을 보여라.
2. $f$가 잠김임을 보여라.
3. $f$는 단사가 아니지만 $f(\mathbb{S}^2)$이 콤팩트한 $2$차원 다양체임을 보여라.
:::

:::solution
1. $f(-x) = f(x)$는 분명하다. $f(x) = f(y)$라 하자. 복소수 $z = x_1 + x_2i$, $w = y_1 + y_2i$에서 $z^2 = (x_1^2 - x_2^2) + 2x_1x_2i$이므로 $z^2 = w^2$이고 $w = \varepsilon z$인 $\varepsilon \in \{1, -1\}$이 있다. $z \ne 0$이면 $x_1$이나 $x_2$가 $0$이 아니고, 셋째와 넷째 성분에서 $x_1x_3 = \varepsilon x_1y_3$, $x_2x_3 = \varepsilon x_2y_3$이므로 $y_3 = \varepsilon x_3$이다. 따라서 $y = \varepsilon x$이다. $z = 0$이면 $w = 0$이고 $x$, $y$는 모두 $e_3$이거나 $-e_3$이다.

2. $v \in T_x\mathbb{S}^2$이고 $d_xf(v) = 0$이라 하자. 앞의 두 성분은
   $$
   \begin{aligned}
   2x_1v_1 - 2x_2v_2 &= 0, \\
   x_2v_1 + x_1v_2 &= 0
   \end{aligned}
   $$
   이고 계수의 행렬식은 $2(x_1^2 + x_2^2)$이다. 이것이 $0$이 아니면 $v_1 = v_2 = 0$이고, 뒤의 두 성분 $x_3v_1 + x_1v_3 = 0$, $x_3v_2 + x_2v_3 = 0$에서 $v_3 = 0$이다. $x_1 = x_2 = 0$이면 $x_3 = \pm 1$이고, 뒤의 두 성분에서 $v_1 = v_2 = 0$, $\langle x, v \rangle = 0$에서 $v_3 = 0$이다. 어느 쪽이든 $v = 0$이다.

3. $X = f(\mathbb{S}^2)$은 콤팩트 집합의 연속 상이므로 콤팩트이다. $p \in \mathbb{S}^2$이라 하자. [[immersions-and-embeddings|잠김과 매장]]의 (1)에 의해 $p$를 품고 $\mathbb{S}^2$에서 열린집합인 $M_0$가 있어 $f|_{M_0}$는 매장이고, (2)에 의해 $f(M_0)$는 $2$차원 다양체이다. $-M_0 = \{-x : x \in M_0\}$도 $\mathbb{S}^2$에서 열린집합이므로
   $$
   K = \mathbb{S}^2 - (M_0 \cup (-M_0))
   $$
   은 콤팩트이고 $f(K)$는 $\mathbb{R}^4$의 닫힌집합이다. 1에 의해 $f(x) \in f(M_0)$인 것은 정확히 $x \in M_0 \cup (-M_0)$일 때이므로 $f(M_0) = X - f(K)$이고, $f(M_0)$는 $X$에서 열린집합이다. $X$의 모든 점이 이런 $f(M_0)$에 들므로 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]]의 (2)에 의해 $X$는 $2$차원 다양체이다.
:::
