---
title: 섭동의 행렬식과 계수행렬
title_en: Derivatives of the Determinant and the Coefficient Matrix of a Perturbation
aliases: [섭동의 야코비 행렬식, 계수행렬 A(t), 행렬식의 일차 어림, derivative of the Jacobian determinant, transported coefficient matrix]
kind: lemma
field: real-analysis
msc: ["26B10", "49Q12", "15A15"]
level: undergrad
summary: 섭동 x + tV(x) 의 야코비 행렬식은 1 + t div V 로, 적분을 옮길 때 나오는 계수행렬 A(t) 는 I + tA′(0) 으로 어림된다. 두 어림의 오차는 점에 관계없이 t² 의 상수배 이하이고, 작은 t 에서 계수행렬은 고르게 양의 정부호이다.
requires: [domain-perturbation, matrix-vector-product, matrix-product, transpose, trace, determinant, inverse-matrix-properties, characteristic-polynomial, characteristic-polynomial-coefficients, determinant-of-product, standard-inner-product, self-adjoint-map, operator-norm, operator-norm-properties, largest-singular-value, continuity-into-linear-maps, invertible-linear-maps, jacobian-matrix, vector-fields-and-forms, rules-for-k-times-continuously-differentiable-maps, hessian-matrix, taylor-theorem, heine-borel-in-rn, chain-rule-for-total-derivative, finite-sum-of-reals]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "§3.2 Examples of tensor representations, 식 (3.19) 뒤의 ξ(t), A(t) 의 정의 (p.11), 식 (3.20) 뒤의 A′(0) (p.12); §5.3 의 식 (5.33) 앞의 문장 (p.19), 식 (5.36) 앞의 A′(t) 의 식 (p.20)"
    checked: original
    note: "출처는 흐름 Φ_t 에 대하여 ξ(t) := det(DΦ_t), A(t) := ξ(t)DΦ_t⁻¹DΦ_t⁻ᵀ 로 두고 p.12 에서 A′(0) 이 (div θ)I − Dθᵀ − Dθ 라고 적으며, p.20 에서는 0 이 아닌 t 에서의 A′(t) 의 식을 적는다. 두 곳 모두 식만 적고 유도는 쓰지 않는다. 이 항목의 δ(t) 는 출처의 ξ(t) 이다. p.19 에는 t 가 충분히 작으면 A(t) 가 위아래로 고르게 유계라는 문장이 증명 없이 있고, (4)의 뒤의 두 어림이 여기에 해당한다. 이 항목은 섭동 x + tV(x) 에 대하여 같은 일차항을 얻고, 오차가 점에 관계없이 t² 의 상수배 이하라는 것과 작은 t 에서의 위아래 어림을 상수를 밝혀 증명한다. 증명은 이 사이트가 새로 쓴 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. 변형장 $V : \mathbb{R}^n \to \mathbb{R}^n$, 그 섭동 $T_t(x) = x + tV(x)$, $\lVert DV(x) \rVert_{\mathrm{op}}$의 최댓값 $M_V$는 [[domain-perturbation|영역의 섭동]]의 것이고, $\operatorname{div} V$는 [[vector-fields-and-forms|벡터장과 형식]]의 것이다. $[DV(x)]$는 [[jacobian-matrix|야코비 행렬]], $B^T$는 [[transpose|전치행렬]], $I_n$은 단위행렬이다. $n \times n$ 행렬 $B$에 대하여 $x$에서의 값이 $Bx$인 선형사상의 [[operator-norm|연산자 노름]]을 $\lVert B \rVert_{\mathrm{op}}$로 쓴다.

$|t|\,M_V < 1$인 실수 $t$마다 영역의 섭동의 (1)에 의해 모든 $x \in \mathbb{R}^n$에서 $[DT_t(x)]$는 가역이고 행렬식이 양수이다.
$$
\begin{aligned}
\delta(t)(x) &= \det\,[DT_t(x)], \\
A(t)(x) &= \delta(t)(x)\,[DT_t(x)]^{-1} \\
&\qquad \cdot \bigl([DT_t(x)]^{-1}\bigr)^T
\end{aligned}
$$
로 정한 함수 $\delta(t) : \mathbb{R}^n \to \mathbb{R}$를 섭동의 **행렬식**, $x$마다 $n \times n$ 행렬을 주는 $A(t)$를 섭동의 **계수행렬**(coefficient matrix)이라 한다. 또
$$
\begin{aligned}
A'(0)(x) &= \operatorname{div} V(x)\,I_n \\
&\quad - [DV(x)] - [DV(x)]^T
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (모양) $|t|\,M_V < 1$이면 $\delta(t)$와 $A(t)$의 모든 성분은 $x$의 연속함수이고, $A(t)(x)$는 대칭행렬이다. $DV(x)$가 영사상인 점 $x$에서 $\delta(t)(x) = 1$이고 $A(t)(x) = I_n$이다.
2. ($n = 2$인 경우) $n = 2$이고 $|t|\,M_V < 1$이면 모든 $x$에서
   $$
   \begin{aligned}
   \delta(t)(x) &= 1 + t\operatorname{div} V(x) \\
   &\quad + t^2 \det\,[DV(x)]
   \end{aligned}
   $$
   이다.
3. (일차 어림) $V$만으로 정해지는 양수 $C$와 $t_0$이 있어 $t_0 M_V < 1$이고, $|t| \le t_0$인 모든 $t$와 모든 $x \in \mathbb{R}^n$에서
   $$
   \begin{gathered}
   |\delta(t)(x) - 1 - t\operatorname{div} V(x)| \\
   \le Ct^2, \\
   \lVert A(t)(x) - I_n - tA'(0)(x) \rVert_{\mathrm{op}} \\
   \le Ct^2
   \end{gathered}
   $$
   이다.
4. (위아래 어림) (3)의 $t_0$을 더 작게 잡아, $|t| \le t_0$인 모든 $t$와 모든 $x, \xi \in \mathbb{R}^n$에서 다음이 함께 성립하게 할 수 있다.
   $$
   \begin{gathered}
   \tfrac12 \le \delta(t)(x) \le 2, \\
   \langle A(t)(x)\xi, \xi \rangle \ge \tfrac14 \lVert \xi \rVert^2, \\
   \lVert A(t)(x) \rVert_{\mathrm{op}} \le 4
   \end{gathered}
   $$

따라서 점 $x$마다 $t$의 함수 $\delta(t)(x)$와 $A(t)(x)$의 성분은 $0$에서 미분가능하고, 그 미분계수는 $\operatorname{div} V(x)$와 $A'(0)(x)$의 성분이다.
:::

:::english
Let $n$ be a natural number. The deformation field $V : \mathbb{R}^n \to \mathbb{R}^n$, its perturbation $T_t(x) = x + tV(x)$ and the maximum $M_V$ of $\lVert DV(x) \rVert_{\mathrm{op}}$ are those of the entry on perturbations of a domain. For an $n \times n$ matrix $B$ write $\lVert B \rVert_{\mathrm{op}}$ for the operator norm of the linear map whose value at $x$ is $Bx$.

For every real $t$ with $|t|\,M_V < 1$ the matrix $[DT_t(x)]$ is invertible with positive determinant at every $x \in \mathbb{R}^n$. Put
$$
\begin{aligned}
\delta(t)(x) &= \det\,[DT_t(x)], \\
A(t)(x) &= \delta(t)(x)\,[DT_t(x)]^{-1} \\
&\qquad \cdot \bigl([DT_t(x)]^{-1}\bigr)^T .
\end{aligned}
$$
The function $\delta(t) : \mathbb{R}^n \to \mathbb{R}$ is called the **determinant** of the perturbation, and $A(t)$, which gives an $n \times n$ matrix at each $x$, its **coefficient matrix**. Write also
$$
\begin{aligned}
A'(0)(x) &= \operatorname{div} V(x)\,I_n \\
&\quad - [DV(x)] - [DV(x)]^T .
\end{aligned}
$$
Then the following hold.

1. (Form) If $|t|\,M_V < 1$, then $\delta(t)$ and all entries of $A(t)$ are continuous functions of $x$, and $A(t)(x)$ is a symmetric matrix. At a point $x$ where $DV(x)$ is the zero map, $\delta(t)(x) = 1$ and $A(t)(x) = I_n$.
2. (The case $n = 2$) If $n = 2$ and $|t|\,M_V < 1$, then $\delta(t)(x) = 1 + t\operatorname{div} V(x) + t^2 \det\,[DV(x)]$ for every $x$.
3. (First-order estimate) There are positive numbers $C$ and $t_0$ determined by $V$ alone such that $t_0 M_V < 1$ and, for all $t$ with $|t| \le t_0$ and all $x \in \mathbb{R}^n$,
   $$
   \begin{gathered}
   |\delta(t)(x) - 1 - t\operatorname{div} V(x)| \\
   \le Ct^2, \\
   \lVert A(t)(x) - I_n - tA'(0)(x) \rVert_{\mathrm{op}} \\
   \le Ct^2 .
   \end{gathered}
   $$
4. (Two-sided bounds) The $t_0$ of (3) can be taken smaller so that, for all $t$ with $|t| \le t_0$ and all $x, \xi \in \mathbb{R}^n$, we also have $\tfrac12 \le \delta(t)(x) \le 2$, $\langle A(t)(x)\xi, \xi \rangle \ge \tfrac14 \lVert \xi \rVert^2$ and $\lVert A(t)(x) \rVert_{\mathrm{op}} \le 4$.

Hence, at each point $x$, the functions $\delta(t)(x)$ and the entries of $A(t)(x)$ are differentiable in $t$ at $0$, with derivatives $\operatorname{div} V(x)$ and the entries of $A'(0)(x)$.
:::

## 직관

옮긴 영역 $T_t(\Omega)$ 위의 적분을 $\Omega$ 위의 적분으로 되돌리면 두 가지가 바뀝니다. 작은 조각의 부피가 $\delta(t)$배가 되고, 함수의 그래디언트가 달라집니다. 그래디언트가 바뀌는 모양은 [[chain-rule-for-total-derivative|연쇄법칙]]이 알려 줍니다. 연속미분가능한 함수 $u$에 대하여 $w(x) = u(T_t(x))$로 두면 $\operatorname{grad} w(x)$는 행렬 $[DT_t(x)]^T$와 벡터 $(\operatorname{grad} u)(T_t(x))$의 곱입니다. 그래서 $(\operatorname{grad} u)(T_t(x))$는 $([DT_t(x)]^{-1})^T \operatorname{grad} w(x)$이고, 두 그래디언트의 내적에 부피의 배율을 곱하면 계수행렬이 나타납니다. 곧 $w_1$, $w_2$가 $u_1$, $u_2$에서 이렇게 나온 함수이면 $y = T_t(x)$에서
$$
\begin{aligned}
&\langle \operatorname{grad} u_1(y), \operatorname{grad} u_2(y) \rangle\,\delta(t)(x) \\
&\quad = \langle A(t)(x)\operatorname{grad} w_1(x), \operatorname{grad} w_2(x) \rangle
\end{aligned}
$$
입니다.

일차항도 세 조각으로 읽을 수 있습니다. $\operatorname{div} V$는 부피가 늘어나는 빠르기이고, $-[DV]$와 $-[DV]^T$는 두 그래디언트가 저마다 바뀌는 빠르기입니다. 오차가 점 $x$에 관계없이 $t^2$의 상수배 이하라는 것이 중요합니다. 그래야 이 어림을 영역 전체에서 적분해도 오차가 $t^2$의 상수배 이하로 남습니다.

## 증명

:::idea
$B = [DV(x)]$로 두면 $[DT_t(x)] = I_n + tB$이고, $x$가 바뀌어도 $B$의 성분은 모두 $[-M_V, M_V]$에 듭니다. 그래서 행렬 $B$ 하나에 대한 어림을 $B$에 관계없는 상수로 얻으면 됩니다. 행렬식은 $s$와 $B$의 성분의 다항식이므로 $s$에 대한 이계 도함수가 콤팩트 집합 위에서 유계이고, 역행렬은 $(I_n + tB)^{-1} = I_n - tB(I_n + tB)^{-1}$을 두 번 써서 펼칩니다.
:::

:::hint
$\det(I_n + sB)$를 $s$로 미분한 $0$에서의 값은 $s \ne 0$에서 $\det(I_n + sB) = s^n p_B(-1/s)$라고 쓰고 특성다항식 $p_B$의 계수를 보면 나옵니다.
:::

:::hint
$R = (I_n + tB)^{-1}$이면 $R = I_n - tB + t^2B^2R$입니다. 이 식과 그 전치를 곱해 $RR^T$의 일차항을 읽으십시오.
:::

:::proof
행렬 $B$, $B'$에 대하여 $\lVert B + B' \rVert_{\mathrm{op}} \le \lVert B \rVert_{\mathrm{op}} + \lVert B' \rVert_{\mathrm{op}}$, $\lVert BB' \rVert_{\mathrm{op}} \le \lVert B \rVert_{\mathrm{op}} \lVert B' \rVert_{\mathrm{op}}$이다. 행렬의 합과 곱에는 선형사상의 합과 합성이 짝지어지므로([[matrix-vector-product|행렬과 벡터의 곱]]의 (4), [[matrix-product|행렬의 곱]]의 (1)) 이것은 [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (2), (3)의 (i)이다. 또 연산자 노름 항목의 (1)과 [[largest-singular-value|가장 큰 특잇값과 행렬의 크기]]의 (7)에 의해 $\lVert B^T \rVert_{\mathrm{op}} = \lVert B \rVert_{\mathrm{op}}$이고, 연산자 노름 항목의 (4)에 의해 $\lVert I_n \rVert_{\mathrm{op}} = 1$이다. 아래에서 $M = M_V$로 쓰고, $x$를 정할 때마다 $B = [DV(x)]$, $S = I_n + tB$, $R = S^{-1}$로 쓴다. 영역의 섭동의 (1)에 의해 $S = [DT_t(x)]$이다. $\lVert B \rVert_{\mathrm{op}} \le M$이므로 연산자 노름 항목의 (5)의 (i)에 의해 $B$의 모든 성분의 절댓값은 $M$ 이하이다. $\operatorname{div} V(x)$는 $B$의 대각성분의 합, 곧 [[trace|대각합]] $\operatorname{tr} B$이므로 $|\operatorname{div} V(x)| \le nM$이다.

**1의 증명.** $T_t$는 연속미분가능하고 모든 점에서 전미분이 가역이다. 그래서 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (9)를 $k = 0$으로 쓰면 $\delta(t)$와, $[DT_t(x)]^{-1}$의 모든 성분은 $x$의 연속함수이다. $A(t)$의 성분은 이들의 곱의 합이므로 연속이다. 전치행렬 항목의 (1), (4)에 의해 $(RR^T)^T = RR^T$이므로 $A(t)(x)$는 [[self-adjoint-map|대칭행렬]]이다. $DV(x)$가 영사상이면 $S = I_n$이므로 행렬식은 $1$이고 $A(t)(x) = I_nI_n^T = I_n$이다.

**2의 증명.** $B$의 성분을 $b_{j,k}$로 쓰면 [[determinant|행렬식]]의 (4)에 의해
$$
\begin{aligned}
\det S &= (1 + tb_{1,1})(1 + tb_{2,2}) \\
&\quad - t^2 b_{2,1}b_{1,2} \\
&= 1 + t(b_{1,1} + b_{2,2}) \\
&\quad + t^2(b_{1,1}b_{2,2} - b_{2,1}b_{1,2})
\end{aligned}
$$
이다.

**3의 증명.** *행렬식.* $n \times n$ 행렬 $B$의 성분을 차례로 늘어놓아 $\mathbb{R}^{n^2}$의 점으로 보고, $s \in \mathbb{R}$와 이어 붙여 $\mathbb{R}^{1 + n^2}$의 점 $(s, B)$로 쓴다. $g(s, B) = \det(I_n + sB)$로 정한 함수 $g$는 성분 $s\,b_{j,k}$와 상수의 합으로 된 행렬의 행렬식이므로, k번 연속미분가능한 사상의 규칙의 (1), (2), (7)에 의해 두 번 연속미분가능하다. 그래서 $s$에 대한 이계 편도함수 $\partial_1\partial_1 g$는 연속이다. $|s| \le 1$이고 $B$의 모든 성분의 절댓값이 $M$ 이하인 점 $(s, B)$ 전체의 집합은 유계인 닫힌집합이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3), (4)에 의해 이 집합에서 $|\partial_1\partial_1 g| \le 2C_0$인 $0$ 이상의 실수 $C_0$이 있다. $C_0$은 $n$과 $M$만으로 정해진다.

$B$의 모든 성분의 절댓값이 $M$ 이하라 하고 $\varphi(s) = g(s, B)$로 $\varphi : [-1, 1] \to \mathbb{R}$를 정하자. [[hessian-matrix|헤세 행렬]]의 (4)를 점 $(0, B)$와 첫째 표준기저 벡터의 방향에 쓰면 $\varphi$는 $2$번 미분가능하고 $\varphi''(s) = \partial_1\partial_1 g(s, B)$이므로 $|\varphi''(s)| \le 2C_0$이다. 또 $\varphi(0) = \det I_n = 1$이다. $\varphi'(0) = \operatorname{tr} B$임을 보이자. $s \ne 0$이면 [[determinant-of-product|곱의 행렬식]]의 (4)와 [[characteristic-polynomial|특성다항식]] $p_B$의 정의에 의해
$$
\begin{aligned}
\varphi(s) &= \det\bigl(s(B - (-s^{-1})I_n)\bigr) \\
&= s^n\,p_B(-s^{-1})
\end{aligned}
$$
이다. [[characteristic-polynomial-coefficients|특성다항식의 계수와 대각합]]의 (3)에 의해 $p_B$의 $n$차 계수는 $(-1)^n$, $n - 1$차 계수는 $(-1)^{n-1}\operatorname{tr} B$이다. $k \le n - 2$인 $k$차 계수를 $c_k$로 쓰면
$$
\begin{aligned}
\varphi(s) &= 1 + s\operatorname{tr} B \\
&\quad + \sum_{k=0}^{n-2} (-1)^k c_k\,s^{n-k}
\end{aligned}
$$
이다($n = 1$이면 마지막 합은 없다). 마지막 합의 항은 모두 $s$의 거듭제곱의 지수가 $2$ 이상이므로 $(\varphi(s) - 1)/s$는 $s$가 $0$으로 갈 때 $\operatorname{tr} B$로 수렴한다. 이제 $0$에서의 일차 테일러 다항식이 $1 + s\operatorname{tr} B$이므로 [[taylor-theorem|테일러 정리]]의 (4)에 의해 $|s| \le 1$에서
$$
|\det(I_n + sB) - 1 - s\operatorname{tr} B| \le C_0 s^2
$$
이다. $B = [DV(x)]$, $s = t$로 두면 $|t| \le 1$이고 $|t|M < 1$인 모든 $t$와 모든 $x$에서
$$
|\delta(t)(x) - 1 - t\operatorname{div} V(x)| \le C_0t^2
$$
이다.

*역행렬.* $t_0$을 $t_0 \le 1$, $t_0M \le \frac14$인 양수라 하고 $|t| \le t_0$이라 하자. $\lVert I_n - S \rVert_{\mathrm{op}} = |t|\,\lVert B \rVert_{\mathrm{op}} \le \frac14$이므로 [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (3)에 의해
$$
\lVert R \rVert_{\mathrm{op}} \le \frac{1}{1 - 1/4} = \frac43
$$
이다. $SR = I_n$에서 $R = I_n - tBR$이고, 오른쪽의 $R$에 이 식을 다시 넣으면
$$
R = I_n - tB + t^2B^2R
$$
이다. $P = I_n - tB$, $E = t^2B^2R$로 쓰면 $\lVert P \rVert_{\mathrm{op}} \le \frac54$이고 $\lVert E \rVert_{\mathrm{op}} \le \frac43M^2t^2$이다. $R = P + E$이므로
$$
\begin{aligned}
RR^T &= PP^T + PE^T + ER^T, \\
PP^T &= I_n - t(B + B^T) + t^2BB^T
\end{aligned}
$$
이고, 따라서 $Q = RR^T - I_n + t(B + B^T)$로 두면
$$
\begin{aligned}
\lVert Q \rVert_{\mathrm{op}} &\le M^2t^2 + \tfrac54 \cdot \tfrac43M^2t^2 \\
&\quad + \tfrac43M^2t^2 \cdot \tfrac43 \\
&= \tfrac{40}{9}M^2t^2
\end{aligned}
$$
이다. $|t|M \le \frac14$을 한 번 쓰면
$$
\begin{aligned}
\lVert RR^T - I_n \rVert_{\mathrm{op}} &\le 2M|t| + \tfrac{40}{9}M^2t^2 \\
&\le 4M|t|
\end{aligned}
$$
이기도 하다($2 + \frac{10}{9} \le 4$).

*계수행렬.* $\rho = \det S - 1 - t\operatorname{tr} B$로 쓰면 $|\rho| \le C_0t^2$이고
$$
\begin{aligned}
A(t)(x) &= (1 + t\operatorname{tr} B + \rho)\,RR^T \\
&= I_n - t(B + B^T) + Q \\
&\quad + t\operatorname{tr} B\,I_n \\
&\quad + t\operatorname{tr} B\,(RR^T - I_n) \\
&\quad + \rho RR^T
\end{aligned}
$$
이다. $A'(0)(x) = \operatorname{tr} B\,I_n - B - B^T$이므로 $A(t)(x) - I_n - tA'(0)(x)$의 연산자 노름은
$$
\begin{aligned}
&\tfrac{40}{9}M^2t^2 + nM|t| \cdot 4M|t| + C_0t^2 \cdot \tfrac{16}{9} \\
&\quad \le (5M^2 + 4nM^2 + 2C_0)\,t^2
\end{aligned}
$$
이하이다. $C = 5M^2 + 4nM^2 + 2C_0 + 1$로 두면 $C$는 양수이고 $C_0 \le C$이므로 두 어림이 모두 성립한다.

**4의 증명.** $t_0$을 더 작게 잡아 $t_0(nM + C) \le \frac12$이게 한다. $|t| \le t_0 \le 1$이면 (3)에 의해 $|\delta(t)(x) - 1| \le nM|t| + Ct^2 \le \frac12$이므로 $\frac12 \le \delta(t)(x) \le \frac32 \le 2$이다.

$\xi \in \mathbb{R}^n$이라 하고 $\eta = R^T\xi$로 두자. [[standard-inner-product|표준내적]]의 (4)와 [[transpose|전치행렬]]의 (1)에 의해 $\langle RR^T\xi, \xi \rangle = \langle R^T\xi, R^T\xi \rangle = \lVert \eta \rVert^2$이다. [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $R^T = (S^T)^{-1}$이므로 $\xi = S^T\eta$이고 $\lVert \xi \rVert \le \lVert S^T \rVert_{\mathrm{op}}\lVert \eta \rVert \le \frac54\lVert \eta \rVert$이다. 그래서
$$
\begin{aligned}
\langle A(t)(x)\xi, \xi \rangle &= \delta(t)(x)\,\lVert \eta \rVert^2 \\
&\ge \tfrac12 \cdot \tfrac{16}{25}\lVert \xi \rVert^2 \\
&\ge \tfrac14\lVert \xi \rVert^2
\end{aligned}
$$
이다. 또 $\lVert A(t)(x) \rVert_{\mathrm{op}} \le 2 \cdot \left(\frac43\right)^2 = \frac{32}{9} \le 4$이다.

**마지막 문장.** (3)의 두 어림을 $t \ne 0$으로 나누면 차분몫과 일차항의 차는 $C|t|$ 이하이다. 행렬의 성분의 차는 연산자 노름의 차 이하이므로([[continuity-into-linear-maps|선형사상값 함수의 연속과 성분]]의 (1)) 성분마다 성립한다.
:::

## 예시와 반례

:::example[원점 둘레를 고르게 늘리는 변형장]
원점 근처에서 $V(x) = x$인 변형장을 봅시다. 그 점들에서 $[DV(x)] = I_n$이므로 $\delta(t)(x) = (1 + t)^n$이고
$$
A(t)(x) = (1 + t)^{n-2}I_n
$$
입니다. 일차항은 $\operatorname{div} V = n$과 $A'(0)(x) = (n - 2)I_n$으로 (3)과 맞습니다. $n = 2$이면 $A(t)(x)$는 모든 $t$에서 단위행렬입니다. 평면에서는 그래디언트의 길이의 제곱이 줄어드는 비율과 넓이가 늘어나는 비율이 꼭 맞아 지워집니다. $n = 3$이면 $A(t)(x) = (1 + t)I_3$이어서 지워지지 않습니다.
:::

:::counterexample[넓이를 바꾸지 않아도 바뀌는 계수행렬]
$n = 2$이고 어떤 열린집합에서 $V(x) = (x_2, 0)$인 변형장을 봅시다. 그 점들에서
$$
\begin{aligned}
[DT_t(x)] &= \begin{pmatrix} 1 & t \\ 0 & 1 \end{pmatrix}, \\
A(t)(x) &= \begin{pmatrix} 1 + t^2 & -t \\ -t & 1 \end{pmatrix}
\end{aligned}
$$
입니다. $\operatorname{div} V = 0$이고 $\delta(t)(x) = 1$이지만 $A'(0)(x) = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$은 영행렬이 아닙니다. 부피를 보존하는 것만으로는 그래디언트의 적분이 그대로라고 말할 수 없습니다.
:::

## 확인 질문

:::check[평면에서 원점 근처를 돌리는 변형장 (−x₂, x₁) 의 계수행렬은 무엇인가?]
단위행렬입니다. 그 점들에서 $[DT_t(x)] = \begin{pmatrix} 1 & -t \\ t & 1 \end{pmatrix}$이고 행렬식은 $1 + t^2$입니다. 이 행렬과 그 전치의 곱은 $(1 + t^2)I_2$이므로 역행렬과 그 전치의 곱은 $(1 + t^2)^{-1}I_2$이고, 행렬식을 곱하면 $I_2$입니다. $\operatorname{div} V = 0$이고 $[DV(x)] + [DV(x)]^T$가 영행렬이므로 $A'(0)(x)$가 영행렬이라는 것과 맞습니다.
:::

:::check[두 번째 어림의 오차가 0 이 아닌 때가 있는가?]
있습니다. 위의 반례에서 $A(t)(x) - I_2 - tA'(0)(x)$는 $(1, 1)$ 성분이 $t^2$이고 나머지 성분이 $0$인 행렬입니다. 그 연산자 노름은 $t^2$이므로 이 변형장에서 오차는 $t \ne 0$이면 $0$이 아닙니다. 같은 반례에서 행렬식의 오차는 $0$입니다.
:::
