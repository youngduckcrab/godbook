---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[단항식 네 개의 공통 영점]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고
$$
\begin{aligned}
V = \mathbf{Z}(&X_1X_2,\ X_1X_3, \\
&X_1X_4,\ X_2X_3) \subseteq k^4
\end{aligned}
$$
라 하자.

1. $V$의 기약 성분과 그 차원, $\dim V$를 구하여라.
2. 같은 네 식의 공통 영점으로 정한 닫힌집합 $X \subseteq \mathbb{P}^3(k)$는 어떤 집합인가? $\dim X$를 구하여라.
3. $V \cap \mathbf{Z}(g_1, \dots, g_r) = \{0\}$이고 차수가 $1$ 이상인 [[total-degree-and-homogeneous-polynomials|동차다항식]] $g_1, \dots, g_r$이 있는 가장 작은 $r$을 구하여라.
:::

:::solution
**1.** $x \in V$라 하자. $x_1 \ne 0$이면 앞의 세 식에서 $x_2 = x_3 = x_4 = 0$이다. $x_1 = 0$이면 남는 식은 $x_2x_3 = 0$이다. 따라서 $V$는 세 부분공간
$$
\begin{aligned}
W_1 &= \{x_1 = x_2 = 0\}, \\
W_2 &= \{x_1 = x_3 = 0\}, \\
W_3 &= \{x_2 = x_3 = x_4 = 0\}
\end{aligned}
$$
의 합집합이다. 부분공간은 어떤 $k^m$과 동형이므로 기약이고, 차원은 차례로 $2, 2, 1$이다([[dimension-of-a-variety|다양체의 차원]]의 (7)). 어느 둘도 한쪽이 다른 쪽에 포함되지 않으므로 이 셋이 $V$의 기약 성분이고([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)), $\dim V = 2$이다(다양체의 차원의 (3)).

**2.** $X$의 점은 $V - \{0\}$의 점이 정하는 점이므로 $X = \mathbb{P}(W_1) \cup \mathbb{P}(W_2) \cup \mathbb{P}(W_3)$이다. 두 직선 $x_1 = x_2 = 0$, $x_1 = x_3 = 0$과 점 $[1 : 0 : 0 : 0]$의 합집합이고 $\dim X = 1$이다. $V$는 $X$의 원뿔이고 차원이 $1$ 크다.

**3.** 답은 $2$이다. $V \ne \{0\}$이므로 $r \ne 0$이다. $r = 1$이라 하자. $g_1$은 차수가 $1$ 이상인 동차다항식이므로 $g_1(0) = 0$이다. $W_1$은 기약이고 $2$차원이다. $g_1$이 $W_1$에서 $0$이면 $W_1 \cap \mathbf{Z}(g_1) = W_1$이고, 아니면 $W_1 \cap \mathbf{Z}(g_1)$의 모든 성분은 $1$차원이다([[hypersurface-sections|방정식의 개수와 차원]]의 (1)의 (i)). 어느 쪽이든 $\{0\}$이 아니다.

$r = 2$일 때 $g_1 = X_4$, $g_2 = X_1 + X_2 + X_3$이라 하자. $W_1$에서는 $x_4 = x_3 = 0$, $W_2$에서는 $x_4 = x_2 = 0$, $W_3$에서는 $x_1 = 0$이 되어 세 성분 모두에서 공통 영점이 원점뿐이다.
:::

:::exercise[행렬의 대각합과 행렬식을 정하기]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]라 하자. $2 \times 2$ 행렬 $A = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ 전체의 공간 $M$을 $k^4$로 보고, $A$를 $(\operatorname{tr} A, \det A)$로 보내는 정칙사상을 $\varphi : M \to k^2$이라 하자.

1. $\varphi$가 전사이고, $k^2$의 모든 점 위의 올이 기약인 $2$차원 다양체임을 보여라.
2. $\{A \in M : A^2 = O\}$가 기약이고 $2$차원임을 보여라. $O$는 영행렬이다.
3. $\{A \in M : A^2 = I_2\}$의 기약 성분과 그 차원을 구하여라. 표수가 $2$인 경우와 아닌 경우를 나누어라.
:::

:::solution
**1.** $(t, D) \in k^2$이라 하자. $\begin{pmatrix} t & -D \\ 1 & 0 \end{pmatrix}$의 대각합은 $t$이고 행렬식은 $D$이므로 $\varphi$는 전사이다. $(t, D)$ 위의 올에서는 $d = t - a$이고, 남은 조건은 $a(t - a) - bc = D$이다. 따라서 $A$를 $(a, c, b)$로 보내면 올은 부정원이 $X_1, X_2, X_3$일 때
$$
f = X_2X_3 + X_1^2 - tX_1 + D
$$
의 영점 $\mathbf{Z}(f) \subseteq k^3$과 동형이다. $X_2$는 기약원이고, $X_1^2 - tX_1 + D$는 $X_2$가 나타나지 않는 $0$이 아닌 다항식이므로 $X_2$로 나누어떨어지지 않는다. 따라서 $f$는 기약원이고([[rational-variety-examples|유리 다양체의 예]]의 (1)) $\mathbf{Z}(f)$는 기약이다([[irreducible-algebraic-sets|기약인 대수적 집합과 소 아이디얼]]의 (6)). 차원은 $3 - 1 = 2$이다([[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (i)). 이것은 $\dim M - \dim k^2$이므로 [[dimension-of-fibres|올의 차원]]의 (1)이 주는 아래 한계와 같고, 이 사상에서는 올의 차원이 뛰는 점이 없다.

**2.** 직접 곱해 보면 모든 $A \in M$에서
$$
A^2 = (\operatorname{tr} A)A - (\det A)I_2
$$
이다. $A^2 = O$이면 $(\det A)^2 = \det(A^2) = 0$이므로 $\det A = 0$이고, 식은 $(\operatorname{tr} A)A = O$가 된다. $A = O$이거나 $\operatorname{tr} A = 0$인데 어느 쪽이든 $\operatorname{tr} A = 0$이다. 거꾸로 대각합과 행렬식이 모두 $0$이면 $A^2 = O$이다. 따라서 이 집합은 $(0, 0)$ 위의 올이고 1에 의해 기약이고 $2$차원이다.

**3.** $E = \{A \in M : A^2 = I_2\}$라 하자. $A \in E$이면 2의 식에서 $(\operatorname{tr} A)A = (1 + \det A)I_2$이다. $\operatorname{tr} A = 0$이면 $\det A = -1$이다. $\operatorname{tr} A \ne 0$이면 $A = sI_2$ 꼴이고 $s^2 = 1$이므로 $A = I_2$이거나 $A = -I_2$이다. 거꾸로 대각합이 $0$이고 행렬식이 $-1$이면 $A^2 = I_2$이다. 따라서 $E$는 $(0, -1)$ 위의 올 $E_0$과 $\{I_2, -I_2\}$의 합집합이다.

$\operatorname{char} k \ne 2$이면 $\operatorname{tr}(\pm I_2) = \pm 2 \ne 0$이므로 $\pm I_2 \notin E_0$이다. 이때 기약 성분은 $2$차원인 $E_0$과 $0$차원인 $\{I_2\}$, $\{-I_2\}$의 셋이다. $\operatorname{char} k = 2$이면 $-I_2 = I_2$이고 그 대각합은 $0$, 행렬식은 $1 = -1$이므로 $I_2 \in E_0$이다. 이때 $E = E_0$은 기약이고 $2$차원이다.
:::

:::exercise[계수가 1 이하인 행렬의 차원]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $m, n \ge 1$이라 하자. $m \times n$ 행렬 전체를 $k^{mn}$으로 보고
$$
\begin{aligned}
R = \{&A \in M_{m \times n}(k) : \\
&\operatorname{rank} A \le 1\}
\end{aligned}
$$
이라 하자.

1. $R$이 기약인 대수적 집합이고 $\dim R = m + n - 1$임을 보여라.
2. $m = 2$, $n = 3$이라 하고, $A$의 $i$번째 열과 $j$번째 열로 만든 $2 \times 2$ 행렬의 행렬식을 $\delta_{ij}(A)$라 하자. $R$은 세 식 $\delta_{12} = \delta_{13} = \delta_{23} = 0$으로 정해진다. 이 가운데 두 식 $\delta_{12} = \delta_{13} = 0$만으로 정해지는 집합 $E$의 기약 성분과 그 차원을 구하여라.
:::

:::solution
**1.** 계수가 $1$인 행렬은 정확히 $0$이 아닌 $x \in k^m$, $y \in k^n$으로 만든 $(i, j)$ 성분이 $x_iy_j$인 행렬이다. 열이 모두 하나의 $x$의 상수배이고, 그 상수를 늘어놓은 것이 $y$이기 때문이다. 따라서 $R$은 [[segre-embedding-and-products|세그레 매장과 곱]]의 $\sigma$에 대하여
$$
\sigma(\mathbb{P}^{m-1}(k) \times \mathbb{P}^{n-1}(k)) \subseteq \mathbb{P}^{mn-1}(k)
$$
의 원뿔이다. $\mathbb{P}^{m-1}(k)$와 $\mathbb{P}^{n-1}(k)$가 기약이므로 이 상은 기약인 닫힌집합이고(세그레 매장과 곱의 (1), (5)), 그 원뿔 $R$은 기약인 대수적 집합이다([[homogeneous-coordinate-ring|동차 좌표환과 원뿔]]의 (1), (3)). 상의 차원은 $(m - 1) + (n - 1)$이고 원뿔의 차원은 이보다 $1$ 크므로([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (4), (5)) $\dim R = m + n - 1$이다. $m = 1$이면 $R$은 전체 공간이고 이 수는 $n$이 되어 맞는다.

**2.** $E_0$을 첫째 열이 $0$인 행렬 전체라 하자. $A \in E$라 하자. 첫째 열이 $0$이 아니면, $\delta_{12}(A) = 0$에서 둘째 열이, $\delta_{13}(A) = 0$에서 셋째 열이 첫째 열의 상수배이므로 $A \in R$이다. 거꾸로 $R$과 $E_0$의 행렬은 모두 $\delta_{12} = \delta_{13} = 0$을 만족한다. 따라서 $E = R \cup E_0$이다.

$R$은 1에 의해 기약이고 $2 + 3 - 1 = 4$차원이다. $E_0$은 $4$차원 부분공간이므로 기약이고 $4$차원이다([[dimension-of-a-variety|다양체의 차원]]의 (7)). 첫째 열만 $0$이 아닌 행렬은 $R$에 속하고 $E_0$에 속하지 않으며, 둘째와 셋째 열이 일차독립이고 첫째 열이 $0$인 행렬은 그 반대이다. 따라서 $E$의 기약 성분은 정확히 $R$과 $E_0$이다([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)).

두 성분의 차원은 $6 - 2 = 4$로, 식 두 개가 주는 아래 한계와 같다([[hypersurface-sections|방정식의 개수와 차원]]의 (2)). 셋째 식 $\delta_{23} = 0$은 차원을 더 낮추지 않고 군더더기인 성분 $E_0$에서 $R$에 속하지 않는 점을 없앤다.
:::

:::exercise[행렬과 그 행렬이 없애는 벡터의 짝]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이라 하자.
$$
\begin{aligned}
E = \{&(A, v) \in M_{n \times n}(k) \times k^n : \\
&Av = 0\}
\end{aligned}
$$
을 $k^{n^2 + n}$의 대수적 집합으로 보자.

1. $E^{\circ} = \{(A, v) \in E : v \ne 0\}$이 기약이고 $n^2$차원임을 보여라.
2. $E$의 기약 성분이 정확히 둘이고 모두 $n^2$차원임을 보여라.
3. 두 성분 가운데 $E^{\circ}$를 품는 것이 다음과 같음을 보여라.
   $$
   \{(A, v) \in E : \det A = 0\}
   $$
:::

:::solution
**1.** $1 \le i \le n$일 때 $E_i = \{(A, v) \in E : v_i \ne 0\}$이라 하자. $A$의 열을 $\mathbf{a}_1, \dots, \mathbf{a}_n$이라 하면 $Av = v_1\mathbf{a}_1 + \cdots + v_n\mathbf{a}_n$이므로, $v_i \ne 0$일 때 $Av = 0$은
$$
\mathbf{a}_i = -v_i^{-1}\sum_{j \ne i} v_j\mathbf{a}_j
$$
와 같다. 따라서 $(A, v)$에서 $\mathbf{a}_i$를 빼는 함수는 $E_i$에서 $k^{n^2 - n + n} = k^{n^2}$의 열린집합 $\{v_i \ne 0\}$으로 가는 동형사상이다. $k^{n^2}$이 기약이므로 $E_i$는 기약이고 $n^2$차원이다([[dimension-of-a-variety|다양체의 차원]]의 (2)). $E_1, \dots, E_n$은 $E^{\circ}$의 열린집합이고 합집합이 $E^{\circ}$이며, 모든 성분이 $1$인 $v$와 영행렬의 짝을 모두 품으므로 서로 만난다. 따라서 $E^{\circ}$는 기약이고([[irreducible-topological-space|기약인 위상공간]]의 (6)) 차원은 $n^2$이다.

**2.** $E' = \{(A, 0) : A \in M_{n \times n}(k)\}$라 하고 $E''$을 $E^{\circ}$의 $E$에서의 폐포라 하자. $E'$은 $n^2$차원 부분공간이므로 기약인 닫힌집합이고, $E''$은 기약인 공간의 폐포이므로 기약이며 $E^{\circ}$가 그 열린집합이므로 $n^2$차원이다. $E = E' \cup E''$이다. $E^{\circ}$의 원소는 $E'$에 속하지 않는다. 또 $(A, v) \in E^{\circ}$이면 $v \ne 0$이고 $Av = 0$이므로 $\det A = 0$이다([[determinant-over-a-field|체 위의 행렬식의 유일성, 곱, 가역성]]의 (4)의 (ㄱ)). $\det A = 0$은 닫힌 조건이므로 $E''$의 모든 원소가 이것을 만족하고, 따라서 $(I_n, 0) \in E'$은 $E''$에 속하지 않는다. 두 집합은 어느 쪽도 다른 쪽에 포함되지 않으므로 $E'$과 $E''$이 $E$의 기약 성분 전부이다([[irreducible-components-of-a-space|위상공간의 기약 성분]]의 (3)).

**3.** $E'' \subseteq \{(A, v) \in E : \det A = 0\}$은 2에서 보았다. 거꾸로 $(A, v) \in E$이고 $\det A = 0$이라 하자. $v \ne 0$이면 $(A, v) \in E^{\circ}$이다. $v = 0$이면 $Aw = 0$인 $w \ne 0$을 잡는다. $c$를 $(A, cw)$로 보내는 함수 $\theta : k^1 \to E$는 정칙사상이고 $c \ne 0$이면 값이 $E^{\circ}$에 속한다. $\theta^{-1}(E'')$은 $k^1$의 닫힌집합이고 $k^1 - \{0\}$을 품으므로 $k^1$ 전체이다. 따라서 $(A, 0) = \theta(0) \in E''$이다.

$n = 1$이면 $E = \mathbf{Z}(X_1X_2) \subseteq k^2$이고 두 성분은 두 좌표축이다.
:::

:::exercise[이차원뿔에서 식 하나로 자를 수 없는 평면]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $V = \mathbf{Z}(X_1X_4 - X_2X_3) \subseteq k^4$라 하자. $V$는 기약이고 $3$차원이다. $Z = \{x \in k^4 : x_1 = x_2 = 0\}$이라 하자.

1. $Z \subseteq V$이고 $\dim Z = \dim V - 1$이지만, $Z = V \cap \mathbf{Z}(f)$인 $f \in k[X_1, X_2, X_3, X_4]$는 없음을 보여라.
2. $\ell$이 $\mathbb{P}^3(k)$의 직선 $x_1 = x_2 = 0$이고 $Q = \mathbf{Z}_{\mathbb{P}}(X_1X_4 - X_2X_3)$일 때, $\ell = Q \cap \mathbf{Z}_{\mathbb{P}}(F)$인 동차다항식 $F$가 없음을 보여라.
3. $V$를 $k^3$으로 바꾸면 1과 같은 일이 일어날 수 없다. 까닭을 말하여라.
:::

:::solution
**1.** $x_1 = x_2 = 0$이면 $x_1x_4 - x_2x_3 = 0$이므로 $Z \subseteq V$이고, $Z$는 $2$차원 부분공간이다. $Z' = \{x \in k^4 : x_3 = x_4 = 0\}$도 $V$에 포함되는 $2$차원 부분공간이고 $Z \cap Z' = \{0\}$이다. $Z = V \cap \mathbf{Z}(f)$라고 가정하자. $Z'$과의 교집합을 잡으면
$$
\begin{aligned}
Z' \cap \mathbf{Z}(f) &= Z' \cap V \cap \mathbf{Z}(f) \\
&= Z' \cap Z = \{0\}
\end{aligned}
$$
이다. 따라서 $f$는 $Z'$에서 영함수가 아니고 $Z'$에 영점을 갖는다. $Z'$은 기약이고 $2$차원이므로 $Z' \cap \mathbf{Z}(f)$의 모든 성분은 $1$차원이다([[hypersurface-sections|방정식의 개수와 차원]]의 (1)의 (i)). 한 점의 차원은 $0$이므로 모순이다.

**2.** $\ell'$이 직선 $x_3 = x_4 = 0$이라 하자. $\ell' \subseteq Q$이고 $\ell \cap \ell' = \emptyset$이다. $\ell = Q \cap \mathbf{Z}_{\mathbb{P}}(F)$이면 $\ell' \cap \mathbf{Z}_{\mathbb{P}}(F) = \ell' \cap \ell = \emptyset$이다. $F$의 차수가 $1$ 이상이면 $\dim \ell' = 1$이므로 $F$는 $\ell'$에 영점을 가져야 한다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (2)의 (ii)). 이것은 모순이다. $F$가 $0$차이면 $\mathbf{Z}_{\mathbb{P}}(F)$는 공집합이거나 $\mathbb{P}^3(k)$이므로 $Q$와의 교집합이 $\ell$이 아니다.

**3.** 방정식의 개수와 차원의 (3)의 (i)에 의해, $k^3$의 닫힌집합 가운데 모든 성분이 $2$차원인 것은 언제나 식 하나의 영점이다. 그 증명은 다항식환이 유일 인수분해 정역이라는 것에 기댄다. $V$의 좌표환에서는 $x_1x_4 = x_2x_3$이라는 관계 때문에 같은 논법을 쓸 수 없다. $V$에서 $Z$를 정하려면 $x_1 = 0$, $x_2 = 0$의 두 식이면 충분하고, $x_1 = 0$ 하나로는 $Z$와 평면 $x_1 = x_3 = 0$의 합집합을 얻는다.
:::

:::exercise[기약이 아닌 평면곡선 전체의 차원]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $S = k[X, Y, Z]$, $d \ge 2$라 하자. $S_d$는 $d$차 동차다항식 전체의 공간이고 $N_d = \dim_k S_d - 1$이라 하면 $N_d = d(d + 3)/2$이다. $\mathbb{P}(S_d) = \mathbb{P}^{N_d}(k)$에서 기약원이 아닌 $F$의 점 $[F]$ 전체의 집합을 $\mathcal{R}_d$라 하자.

1. $1 \le e \le d - 1$인 정수 $e$마다 $N_e + N_{d-e} = N_d - e(d - e)$임을 보여라.
2. $\mathcal{R}_d$가 $\mathbb{P}(S_d)$의 닫힌집합이고 $\dim \mathcal{R}_d = N_d - (d - 1)$임을 보여라.
3. $d$차 기약 곡선 $[F]$ 전체가 $\mathbb{P}(S_d)$의 조밀한 열린집합임을 보여라. $d$가 얼마일 때 $\mathcal{R}_d$가 식 하나로 정해지는가?
:::

:::solution
**1.** $N_e + N_{d-e}$의 두 배는
$$
\begin{aligned}
&e^2 + (d - e)^2 + 3d \\
&\quad = d^2 - 2e(d - e) + 3d
\end{aligned}
$$
이고 이것은 $2N_d - 2e(d - e)$이다.

**2.** $\mathbb{P}(S_e) \times \mathbb{P}(S_{d-e})$에서 $([G], [H])$를 $[GH]$로 보내는 함수를 $\mu_e$라 하자. $GH$의 계수는 $G$의 계수와 $H$의 계수에 대한 $(1, 1)$차 쌍동차다항식이고, $S$가 정역이므로 $GH \ne 0$이다. 따라서 $\mu_e$는 $\mathbb{P}(S_d)$로 가는 정칙사상이다. 정의역이 사영 다양체이므로 상 $\mathcal{R}_{d,e}$는 닫혀 있고([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (2)), 차원은 정의역의 차원 $N_e + N_{d-e}$ 이하이다([[dimension-of-products-and-finite-maps|유한 다항사상과 곱의 차원]]의 (3), (4)).

$F \in S_d$가 $0$이 아니고 기약원이 아니면 $F = GH$이고 $G, H$가 상수가 아닌 것이 있다. 동차다항식의 인수는 동차이므로([[homogenization|동차화]]의 (4)) $[F] \in \mathcal{R}_{d,e}$인 $e$가 있다. 거꾸로 $\mathcal{R}_{d,e}$의 원소는 기약원이 아니다. 따라서 $\mathcal{R}_d$는 $\mathcal{R}_{d,1}, \dots, \mathcal{R}_{d,d-1}$의 합집합이고 닫힌집합이다. $(e - 1)(d - e - 1) \ge 0$이므로 $e(d - e) \ge d - 1$이고, 1에 의해 $\dim \mathcal{R}_{d,e} \le N_d - (d - 1)$이다.

$e = 1$일 때는 등식이다. 정의역은 기약이고 $\mu_1$은 상 $\mathcal{R}_{d,1}$로 전사이다. $[F] = [GH]$인 $([G], [H])$에서 $G$는 $F$의 $1$차 인수이고, $S$가 유일 인수분해 정역이므로 $F$의 $1$차 인수는 상수배를 빼고 유한 개이다. $[G]$가 정해지면 $[H]$도 정해지므로 올은 유한집합이다. 따라서 $\dim \mathcal{R}_{d,1} = N_1 + N_{d-1} = N_d - (d - 1)$이다([[dimension-of-fibres|올의 차원]]의 (3)). $\dim \mathcal{R}_d$는 $\dim \mathcal{R}_{d,e}$ 가운데 가장 큰 수이므로 $N_d - (d - 1)$이다.

**3.** $d \ge 2$이므로 $\dim \mathcal{R}_d < N_d$이고 $\mathcal{R}_d \ne \mathbb{P}(S_d)$이다. $\mathbb{P}(S_d)$는 기약이므로 공집합이 아닌 열린집합인 여집합은 조밀하다.

$\mathcal{R}_d$가 $0$이 아닌 식 하나로 정해지면 모든 성분의 차원이 $N_d - 1$이므로([[hypersurface-sections|방정식의 개수와 차원]]의 (3)의 (ii)) $d - 1 = 1$, 곧 $d = 2$이다. $d = 2$이면 $\mathcal{R}_2 = \mathcal{R}_{2,1}$은 기약이고 $4$차원인 $\mathbb{P}^5(k)$의 닫힌집합이므로, 같은 항목에 의해 실제로 동차다항식 하나의 영점이다. $d = 3$이면 $\mathcal{R}_3$은 $\mathbb{P}^9(k)$에서 $7$차원이다.
:::

:::exercise[차원이 낮은 사영공간으로 가는 정칙사상]
$k$가 [[algebraically-closed-field|대수적으로 닫힌 체]]이고 $n \ge 1$이라 하자.

1. $0 \le m < n$이면 정칙사상 $\mathbb{P}^n(k) \to \mathbb{P}^m(k)$는 모두 상수함수임을 보여라.
2. 상수함수가 아닌 정칙사상 $\mathbb{P}^n(k) \to \mathbb{P}^n(k)$는 모두 전사임을 보여라.
:::

:::solution
**1.** $S = k[X_1, \dots, X_{n+1}]$이라 하고 $\varphi : \mathbb{P}^n(k) \to \mathbb{P}^m(k)$가 정칙사상이라 하자. $\varphi$는 유리사상이므로 $[f_1 : \cdots : f_{m+1}]$ 꼴이고, 유리함수 $f_j$는 차수가 같은 동차다항식의 비이다([[rational-maps-of-quasi-projective-varieties|준사영 다양체의 유리함수체와 유리사상]]의 (4)의 (iii), (3)). 분모를 없애고 공통인 기약 인수로 나누면, 차수가 모두 같은 $e$이고 모두를 나누는 기약원이 없는 동차다항식 $F_1, \dots, F_{m+1} \in S$로 $\varphi = [F_1 : \cdots : F_{m+1}]$이라 쓸 수 있다. 동차다항식의 인수가 동차라는 것([[homogenization|동차화]]의 (4))을 썼다.

$F_1, \dots, F_{m+1}$은 $\mathbb{P}^n(k)$에 공통 영점이 없다. 공통 영점 $p$가 있다고 가정하자. $\varphi$는 $p$에서도 정칙사상이므로, $p$를 품는 열린집합 $U$와 차수가 같은 동차다항식 $G_1, \dots, G_{m+1}$이 있어 $U$에 공통 영점이 없고 $U$에서 $\varphi$가 $[G_1 : \cdots : G_{m+1}]$로 주어진다([[regular-map|정칙사상]]의 (3)). 조밀한 열린집합에서 $F_iG_j = F_jG_i$이므로 이것은 $S$의 등식이다. $F_i \ne 0$인 $i$를 하나 고정하자. 기약원 $H$가 $F_i$를 정확히 $a$번 나누고 $a \ge 1$이라 하자. $H$로 나누어떨어지지 않는 $F_j$를 잡으면 $H^a$이 $F_jG_i$를 나누므로 $H^a \mid G_i$이다. $S$가 유일 인수분해 정역이고 이것이 모든 $H$에서 성립하므로 $G_i = RF_i$인 $R \in S$가 있다. $F_iG_j = F_jRF_i$에서 모든 $j$에 대하여 $G_j = RF_j$이다. 그러면 $p$는 $G_1, \dots, G_{m+1}$의 공통 영점이 되어 모순이다.

$e \ge 1$이면 $m + 1 \le n$이므로, 차수가 $1$ 이상인 동차다항식 $m + 1$개는 $\mathbb{P}^n(k)$에 공통 영점을 갖는다([[intersections-in-projective-space|사영공간에서의 교집합]]의 (2)). 따라서 $e = 0$이고 $\varphi$는 상수함수이다.

**2.** $\varphi : \mathbb{P}^n(k) \to \mathbb{P}^n(k)$가 정칙사상이고 $q$가 상에 속하지 않는 점이라 하자. $\varphi$가 상수함수임을 보이면 된다. 사영변환을 합성하여 $q = [0 : \cdots : 0 : 1]$이라 해도 된다. 앞의 $n$개 좌표만 남기는 $\pi : \mathbb{P}^n(k) - \{q\} \to \mathbb{P}^{n-1}(k)$는 정칙사상이고([[regular-map-examples|정칙사상의 예]]의 (2)), $\pi \circ \varphi$는 1에 의해 상수함수이다. 그 값을 $[w]$라 하면 $\varphi$의 값은 모두
$$
\begin{aligned}
&\pi^{-1}([w]) \\
&\quad = \{[w_1 : \cdots : w_n : c] : c \in k\}
\end{aligned}
$$
에 속한다. 이것은 $q$와 $[w : 0]$을 지나는 직선에서 $q$를 뺀 것이고 $k^1$과 동형이므로 아핀이다. $\mathbb{P}^n(k)$는 기약인 사영 다양체이므로 $\varphi$는 상수함수이다([[images-of-projective-varieties-are-closed|사영 다양체의 상은 닫혀 있다]]의 (4)).
:::
