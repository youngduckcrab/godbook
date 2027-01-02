---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[계수를 바꾸며 계산하기]
$C$를 $C_2 = C_1 = \mathbb{Z}^2$, $C_0 = \mathbb{Z}$이고 나머지 $C_q$는 영가군이며 $\partial_1 = 0$,
$$
\partial_2(x, y) = (2x + 4y,\ 4x + 2y)
$$
인 $\mathbb{Z}$-가군의 사슬 복합체라 하자.

1. $H_0(C)$, $H_1(C)$, $H_2(C)$를 구하여라.
2. $H_p(C \otimes_{\mathbb{Z}} \mathbb{Z}_4)$를 보편 계수 정리로 구하고, $p = 2$일 때를 직접 계산하여 확인하여라.
3. $F = \mathbb{Z}_2, \mathbb{Z}_3, \mathbb{Q}$에서 $H_p(C \otimes_{\mathbb{Z}} F)$의 차원을 구하고, $(-1)^p$을 곱하여 더한 값이 $F$와 관계없는지 확인하여라.
:::

:::solution
1. $\partial_1 = 0$이므로 $H_0(C) = \mathbb{Z}$이다. $2x + 4y = 0$이고 $4x + 2y = 0$이면 둘째 식의 두 배에서 첫째 식을 뺀 $6x = 0$에서 $x = 0$, 이어서 $y = 0$이다. 그러므로 $\partial_2$는 단사이고 $H_2(C)$는 영가군이다.

   $H_1(C) = \mathbb{Z}^2/\operatorname{Ran} \partial_2$이다. 준동형
   $$
   \begin{aligned}
   &\varphi : \mathbb{Z}^2 \to \mathbb{Z}_2 \oplus \mathbb{Z}_6, \\
   &\varphi(a, b) = ([a],\ [2a - b])
   \end{aligned}
   $$
   를 보자. $([a], [c])$는 $\varphi(a, 2a - c)$이므로 $\varphi$는 전사이다. $(a, b) = (2x + 4y, 4x + 2y)$이면 $a$는 짝수이고 $2a - b = 6y$이므로 $\operatorname{Ran} \partial_2 \subseteq \operatorname{Ker} \varphi$이다. 거꾸로 $a = 2s$, $2a - b = 6y$이면 $x = s - 2y$로 둘 때 $2x + 4y = 2s = a$이고 $4x + 2y = 4s - 6y = b$이므로 $(a, b) \in \operatorname{Ran} \partial_2$이다. 따라서 $H_1(C) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_6$이다.

2. $C_q$는 모두 유한생성이고 꼬임 없는 가군이므로 [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (4)의 (ii)에 의해
   $$
   \begin{aligned}
   &H_p(C \otimes_{\mathbb{Z}} \mathbb{Z}_4) \\
   &\ \cong (H_p(C) \otimes_{\mathbb{Z}} \mathbb{Z}_4) \\
   &\quad \oplus \operatorname{Tor}_1^{\mathbb{Z}}(H_{p-1}(C), \mathbb{Z}_4)
   \end{aligned}
   $$
   이다. 텐서곱은 직합에서 성분마다 계산되고([[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)), $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z}_4 \cong \mathbb{Z}_4$이며 $\mathbb{Z}_m \otimes_{\mathbb{Z}} \mathbb{Z}_4 \cong \mathbb{Z}_{\gcd(m, 4)}$이다([[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (1), (5)). $\operatorname{Tor}_1$은 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4)의 (ii)로 계산한다. $\gcd(2, 4) = \gcd(6, 4) = 2$이므로 다음과 같다.
   - $p = 0$: $\mathbb{Z}_4$이다.
   - $p = 1$: $\mathbb{Z}_2 \oplus \mathbb{Z}_2$이다. $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}, \mathbb{Z}_4)$는 영가군이다.
   - $p = 2$: $H_2(C)$가 영가군이므로 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2 \oplus \mathbb{Z}_6, \mathbb{Z}_4) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2$이다.

   나머지 $p$에서는 영가군이다.

   직접 계산하면, $C_2 \otimes_{\mathbb{Z}} \mathbb{Z}_4$와 $C_1 \otimes_{\mathbb{Z}} \mathbb{Z}_4$는 $\mathbb{Z}_4^2$이고 $4 = 0$이므로 $\partial_2 \otimes i_{\mathbb{Z}_4}$는 $(x, y)$를 $(2x, 2y)$로 보낸다. 그 핵은 $x$와 $y$가 모두 $[0]$이나 $[2]$인 원소 네 개이고 $\mathbb{Z}_2 \oplus \mathbb{Z}_2$와 동형이다. 위의 결과와 같다.

3. 그 정리의 (7)의 기호로 $b_0 = 1$, $b_1 = b_2 = 0$이다. $H_0(C)$와 $H_2(C)$에는 꼬임이 없으므로 $u_0 = u_2 = 0$이고, $u_1$은 $2$와 $6$ 가운데 $F$에서 $0$이 되는 것의 개수이다. 곧 $F = \mathbb{Z}_2$이면 $2$, $F = \mathbb{Z}_3$이면 $1$, $F = \mathbb{Q}$이면 $0$이다. (7)의 (i)에 의해 차원은 $b_p + u_p + u_{p-1}$이므로 다음과 같다.

   | $F$ | $p = 0$ | $p = 1$ | $p = 2$ |
   |---|---|---|---|
   | $\mathbb{Z}_2$ | $1$ | $2$ | $2$ |
   | $\mathbb{Z}_3$ | $1$ | $1$ | $1$ |
   | $\mathbb{Q}$ | $1$ | $0$ | $0$ |

   부호를 붙여 더하면 $1 - 2 + 2$, $1 - 1 + 1$, $1 - 0 + 0$으로 모두 $1$이고, (7)의 (ii)와 맞는다.
:::

:::exercise[두 선분의 곱에서 AW와 EZ를 차례로 쓰기]
정수 계수에서 $X = Y = \Delta^1$이라 하고 $\iota = \iota_1$로 쓴다. $\Delta^1$의 아핀 단체 $[v_i, v_j]$, $[v_i, v_j, v_k]$를 $[ij]$, $[ijk]$로, 점 $v_i$를 $v_i$로 줄여 쓴다. 따라서 $\iota = [01]$이다.

1. $\operatorname{AW}(\operatorname{EZ}(\iota \otimes \iota))$를 단체의 텐서곱의 합으로 모두 적어라.
2. 1의 결과의 경계를 정의대로 계산하고, $\operatorname{AW}(\operatorname{EZ}(\partial(\iota \otimes \iota)))$와 같은지 직접 확인하여라.
3. $f, g : C_1(\Delta^1; \mathbb{Z}) \to \mathbb{Z}$가 $[00]$과 $[11]$에서 값이 $0$인 준동형이라 하자. $C_1 \otimes C_1$의 성분에서 $x \otimes y$를 $f(x)g(y)$로 보내고 다른 두 성분에서 $0$인 준동형은 $\iota \otimes \iota$와 $\operatorname{AW}(\operatorname{EZ}(\iota \otimes \iota))$에서 같은 값을 갖는다는 것을 보여라.
:::

:::solution
1. $(1, 1)$-계단은 둘이다. 가로로 간 뒤 세로로 가는 계단은 가로 걸음의 높이가 $0$이므로 부호가 $1$이고, 세로로 간 뒤 가로로 가는 계단은 높이가 $1$이므로 부호가 $-1$이다([[shuffle-and-alexander-whitney-maps|섞기 사상과 알렉산더–휘트니 사상]]의 정의). 앞의 단체 $\sigma$의 두 성분은 $\sigma' = [011]$, $\sigma'' = [001]$이고, 뒤의 단체 $\rho$의 두 성분은 $\rho' = [001]$, $\rho'' = [011]$이다. $\operatorname{EZ}(\iota \otimes \iota) = \sigma - \rho$이고
   $$
   \begin{aligned}
   \operatorname{AW}(\sigma) &= v_0 \otimes [001] \\
   &\quad + [01] \otimes [01] \\
   &\quad + [011] \otimes v_1, \\
   \operatorname{AW}(\rho) &= v_0 \otimes [011] \\
   &\quad + [00] \otimes [11] \\
   &\quad + [001] \otimes v_1
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   &\operatorname{AW}(\operatorname{EZ}(\iota \otimes \iota)) \\
   &= \iota \otimes \iota + v_0 \otimes [001] \\
   &\quad - v_0 \otimes [011] - [00] \otimes [11] \\
   &\quad + [011] \otimes v_1 - [001] \otimes v_1
   \end{aligned}
   $$
   이다.

2. 먼저 경계를 적어 둔다.
   $$
   \begin{aligned}
   \partial[01] &= v_1 - v_0, \\
   \partial[00] &= \partial[11] = 0, \\
   \partial[001] &= [01] - [01] + [00] \\
   &= [00], \\
   \partial[011] &= [11] - [01] + [01] \\
   &= [11]
   \end{aligned}
   $$
   텐서곱의 경계는 $\partial(x \otimes y) = \partial x \otimes y + (-1)^p x \otimes \partial y$($x$의 차수가 $p$)이므로, 1의 여섯 항의 경계를 더하면
   $$
   \begin{aligned}
   &v_1 \otimes \iota - v_0 \otimes \iota \\
   &\quad - \iota \otimes v_1 + \iota \otimes v_0 \\
   &\quad + v_0 \otimes [00] - v_0 \otimes [11] \\
   &\quad + [11] \otimes v_1 - [00] \otimes v_1
   \end{aligned}
   $$
   이다.

   한편 그 항목의 (4)에 의해 $\operatorname{EZ}(v_i \otimes \iota)$의 두 성분은 $[ii]$와 $[01]$이고, $\operatorname{EZ}(\iota \otimes v_i)$의 두 성분은 $[01]$과 $[ii]$이다. 그러므로
   $$
   \begin{aligned}
   &\operatorname{AW}(\operatorname{EZ}(v_i \otimes \iota)) \\
   &\quad = v_i \otimes \iota + [ii] \otimes v_1, \\
   &\operatorname{AW}(\operatorname{EZ}(\iota \otimes v_i)) \\
   &\quad = v_0 \otimes [ii] + \iota \otimes v_i
   \end{aligned}
   $$
   이다. $\partial(\iota \otimes \iota) = (v_1 - v_0) \otimes \iota - \iota \otimes (v_1 - v_0)$에 넣으면
   $$
   \begin{aligned}
   &v_1 \otimes \iota + [11] \otimes v_1 \\
   &\quad - v_0 \otimes \iota - [00] \otimes v_1 \\
   &\quad - v_0 \otimes [11] - \iota \otimes v_1 \\
   &\quad + v_0 \otimes [00] + \iota \otimes v_0
   \end{aligned}
   $$
   이고 위의 여덟 항과 같다.

3. 그 준동형을 $f \boxtimes g$로 쓰자. 1의 여섯 항 가운데 $C_1 \otimes C_1$의 성분에 드는 것은 $\iota \otimes \iota$와 $-[00] \otimes [11]$뿐이다. $f([00])g([11]) = 0$이므로 $\operatorname{AW}(\operatorname{EZ}(\iota \otimes \iota))$에서의 값은 $f(\iota)g(\iota)$이고, 이것은 $\iota \otimes \iota$에서의 값이다.
:::

:::exercise[한 점의 호몰로지를 갖는 곱공간]
위상공간 $X$의 모든 $H_n(X; \mathbb{Z})$가 한 점 공간의 것과 동형일 때, 이 문제에서 $X$가 **점 같다**고 하자. 위상공간 $X$, $Y$에 대하여 $X \times Y$가 점 같은 것은 정확히 $X$와 $Y$가 모두 점 같을 때임을 보여라. $X$와 $Y$의 호몰로지가 유한생성이라고 가정하지 않는다.
:::

:::solution
한 점 공간의 호몰로지는 $0$차에서 $\mathbb{Z}$이고 다른 차수에서 영가군이다([[singular-homology|특이 호몰로지]]의 (3)).

**두 인자가 점 같을 때.** $H_q(Y; \mathbb{Z})$는 모두 $\mathbb{Z}$와 동형이거나 영가군이므로 꼬임 없는 가군이다. [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (4)의 (i)에 의해 $n \ge 0$이면
$$
\begin{aligned}
&H_n(X \times Y; \mathbb{Z}) \\
&\ \cong \bigoplus_{p=0}^{n} H_p(X; \mathbb{Z}) \otimes_{\mathbb{Z}} H_{n-p}(Y; \mathbb{Z})
\end{aligned}
$$
이다. $n = 0$이면 $\mathbb{Z} \otimes_{\mathbb{Z}} \mathbb{Z} \cong \mathbb{Z}$이다. $n \ge 1$이면 $p$와 $n - p$ 가운데 하나가 양수이므로 모든 성분이 영가군이다.

**곱이 점 같을 때.** $H_0(X \times Y; \mathbb{Z})$가 영가군이 아니므로 $X \times Y \ne \emptyset$이다. 점 $y \in Y$를 하나 잡아 $k_y(x) = (x, y)$라 하고 $\operatorname{pr} : X \times Y \to X$를 사영이라 하자. $\operatorname{pr} \circ k_y$가 $X$의 항등함수이므로 특이 호몰로지의 (2)에 의해
$$
(k_y)_* : H_n(X; \mathbb{Z}) \to H_n(X \times Y; \mathbb{Z})
$$
는 모든 $n$에서 단사이다. $n \ne 0$이면 오른쪽이 영가군이므로 $H_n(X; \mathbb{Z})$도 영가군이다.

$n = 0$이라 하자. $X$에 서로 다른 두 경로 성분이 있다고 하자. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 두 성분의 점의 류 $a$, $b \in H_0(X; \mathbb{Z})$는 일차독립이다. $H_0(X \times Y; \mathbb{Z}) \cong \mathbb{Z}$에서 $a$, $b$의 상에 대응하는 정수를 $s$, $t$라 하면, 단사이므로 $s \ne 0$이고 $t \ne 0$이며 $ta - sb$의 상은 $ts - st = 0$이다. 그러면 $ta - sb = 0$이 되어 일차독립에 어긋난다. 따라서 $X$는 경로연결이고, 공집합이 아니므로 그 항목의 (3)에 의해 $H_0(X; \mathbb{Z}) \cong \mathbb{Z}$이다.

$X$의 점을 하나 잡아 같은 논법을 쓰면 $Y$도 점 같다.
:::

:::exercise[ℝP³ 과 𝐌₄ 의 곱]
$X = \mathbb{R}\mathrm{P}^3$이고 $Y = \mathbf{M}_4$는 [[circle-with-a-disk-attached|원에 원판을 4바퀴로 붙인 공간]]이라 하자.

1. 모든 $n$에서 $H_n(X \times Y; \mathbb{Z})$를 구하여라.
2. $F = \mathbb{Z}_2$와 $F = \mathbb{Z}_3$에서 차원의 다항식 $P(X \times Y; F)$를 두 가지 방법으로 구하여라. 하나는 두 인자의 다항식을 곱하는 것이고, 다른 하나는 1의 답에 보편 계수 정리를 쓰는 것이다.
3. 모든 체 $F$에서 $P(X \times Y; F) = P(X \times \mathbb{R}\mathrm{P}^2; F)$이지만 두 곱공간의 정수 계수 호몰로지는 같지 않음을 보여라.
:::

:::solution
1. [[homology-of-projective-spaces|사영공간의 호몰로지]]의 (3)에 의해 $H_n(X; \mathbb{Z})$는 $n = 0, 1, 2, 3$에서 $\mathbb{Z}, \mathbb{Z}_2, 0, \mathbb{Z}$이다. [[kunneth-examples|곱공간의 호몰로지의 예]]의 (4)에 적힌 대로 $H_n(Y; \mathbb{Z})$는 $n = 0, 1$에서 $\mathbb{Z}, \mathbb{Z}_4$이다. 적지 않은 차수는 모두 영가군이다. 모두 유한생성이므로 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (5)에 의해 $H_n(X \times Y; \mathbb{Z})$는 차수의 합이 $n$인 텐서곱들과 차수의 합이 $n - 1$인 $\operatorname{Tor}_1$들의 직합이다.

   $\mathbb{Z}_2 \otimes_{\mathbb{Z}} \mathbb{Z}_4 \cong \mathbb{Z}_2$([[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (5))이고, 영가군이 아닌 $\operatorname{Tor}_1$은 차수 $(1, 1)$에서 나오는 $\operatorname{Tor}_1^{\mathbb{Z}}(\mathbb{Z}_2, \mathbb{Z}_4) \cong \mathbb{Z}_2$([[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (4))뿐이며 이것은 $n = 3$에 들어간다. 따라서
   $$
   \begin{aligned}
   H_0 &\cong \mathbb{Z}, \\
   H_1 &\cong \mathbb{Z}_2 \oplus \mathbb{Z}_4, \\
   H_2 &\cong \mathbb{Z}_2, \\
   H_3 &\cong \mathbb{Z} \oplus \mathbb{Z}_2, \\
   H_4 &\cong \mathbb{Z}_4
   \end{aligned}
   $$
   이고 나머지는 영가군이다. $H_3$의 $\mathbb{Z}$는 차수 $(3, 0)$에서, $H_4$는 차수 $(3, 1)$에서 온다.

2. $C(X; \mathbb{Z})$는 꼬임 없는 가군들의 사슬 복합체이고 $F$와의 텐서곱은 $F$ 계수의 특이 사슬 복합체이므로 [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (7)을 쓸 수 있다.

   **곱으로.** $b_p + u_p + u_{p-1}$을 두 인자에서 계산하면
   $$
   \begin{aligned}
   P(X; \mathbb{Z}_2) &= 1 + T + T^2 + T^3, \\
   P(Y; \mathbb{Z}_2) &= 1 + T + T^2, \\
   P(X; \mathbb{Z}_3) &= 1 + T^3, \\
   P(Y; \mathbb{Z}_3) &= 1
   \end{aligned}
   $$
   이다. 퀴네트 정리의 (4)의 (iii)에 의해
   $$
   \begin{aligned}
   &P(X \times Y; \mathbb{Z}_2) \\
   &\quad = 1 + 2T + 3T^2 + 3T^3 \\
   &\qquad + 2T^4 + T^5, \\
   &P(X \times Y; \mathbb{Z}_3) = 1 + T^3
   \end{aligned}
   $$
   이다.

   **1의 답에서.** $n = 0, \dots, 5$에서 $b_n$은 $1, 0, 0, 1, 0, 0$이다. $F = \mathbb{Z}_2$이면 꼬임 성분의 위수가 모두 짝수이므로 $u_n$은 $0, 2, 1, 1, 1, 0$이고, $b_n + u_n + u_{n-1}$은 $1, 2, 3, 3, 2, 1$이다. $F = \mathbb{Z}_3$이면 $u_n$은 모두 $0$이므로 $1, 0, 0, 1, 0, 0$이다. 위의 결과와 같다.

3. $H_n(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$는 $n = 0, 1$에서 $\mathbb{Z}, \mathbb{Z}_2$이고 나머지는 영가군이다. 체 $F$에서 $2 = 0$인 것과 $4 = 2 \cdot 2 = 0$인 것은 같은 말이므로, (7)의 (i)에 의해 $P(\mathbb{R}\mathrm{P}^2; F) = P(\mathbf{M}_4; F)$이다. 여기에 $P(X; F)$를 곱하면 첫 주장이 나온다.

   한편 1과 같은 계산으로 $H_1(X \times \mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}_2 \oplus \mathbb{Z}_2$이다. 이 군의 원소는 네 개이고 $\mathbb{Z}_2 \oplus \mathbb{Z}_4$의 원소는 여덟 개이므로 둘은 동형이 아니다.
:::

:::exercise[세 인자를 돌리는 사상의 부호]
$X$, $Y$, $Z$가 위상공간이고
$$
\begin{aligned}
&\varrho : (X \times Y) \times Z \to (Y \times Z) \times X, \\
&\varrho((x, y), z) = ((y, z), x)
\end{aligned}
$$
라 하자. 계수환은 $R$이고 $\alpha \in H_p(X; R)$, $\beta \in H_q(Y; R)$, $\gamma \in H_r(Z; R)$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\varrho_*\bigl((\alpha \times \beta) \times \gamma\bigr) \\
   &\quad = (-1)^{p(q+r)} (\beta \times \gamma) \times \alpha
   \end{aligned}
   $$
2. $m \ge 1$이고 $X = Y = Z = \mathbb{S}^m$이라 하자. $\varrho$는 $H_{3m}((\mathbb{S}^m \times \mathbb{S}^m) \times \mathbb{S}^m; \mathbb{Z})$에 항등함수를 유도하지만 항등함수와 호모토픽하지 않음을 보여라.
3. 2의 공간에서 앞의 두 좌표만 맞바꾸는 $\varsigma((x, y), z) = ((y, x), z)$는 $3m$차 호몰로지에 무엇을 유도하는가?
:::

:::solution
1. $\ell((x, y), z) = (x, (y, z))$라 하고 $\operatorname{sw} : X \times (Y \times Z) \to (Y \times Z) \times X$를 자리를 바꾸는 사상이라 하면 $\varrho = \operatorname{sw} \circ \ell$이다. $\beta \times \gamma$의 차수는 $q + r$이므로, [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (2)의 (iv)와 (v)에 의해
   $$
   \begin{aligned}
   &\varrho_*\bigl((\alpha \times \beta) \times \gamma\bigr) \\
   &\quad = \operatorname{sw}_*\bigl(\alpha \times (\beta \times \gamma)\bigr) \\
   &\quad = (-1)^{p(q+r)} (\beta \times \gamma) \times \alpha
   \end{aligned}
   $$
   이다.

2. $a$가 $H_m(\mathbb{S}^m; \mathbb{Z})$의 기저를 이루는 원소이고 $x_0 \in \mathbb{S}^m$이라 하자. $H_0(\mathbb{S}^m; \mathbb{Z})$의 기저는 $[x_0]$이고 다른 차수의 호몰로지는 영가군이다. [[kunneth-examples|곱공간의 호몰로지의 예]]의 (1)을 두 번 쓰면, $u_i \in \{[x_0], a\}$인 $(u_1 \times u_2) \times u_3$ 여덟 개를 차수마다 모은 것이 그 차수의 기저이다.

   $3m$차의 기저는 $(a \times a) \times a$ 하나이다. 1에서 $p(q + r) = m \cdot 2m$은 짝수이므로 $\varrho_*$는 이 원소를 그대로 둔다.

   $m$차의 기저는 $a$가 하나만 나오는 세 원소이다. 1에서 $p = m$, $q = r = 0$으로 두면
   $$
   \begin{aligned}
   &\varrho_*\bigl((a \times [x_0]) \times [x_0]\bigr) \\
   &\quad = ([x_0] \times [x_0]) \times a
   \end{aligned}
   $$
   이고, 오른쪽은 $(a \times [x_0]) \times [x_0]$과 다른 기저의 원소이다. 그러므로 $\varrho_*$는 $m$차에서 항등함수가 아니다. 호모토픽한 두 사상은 호몰로지에 같은 준동형을 유도하므로([[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]) $\varrho$는 항등함수와 호모토픽하지 않다.

3. $\varsigma = \operatorname{sw} \times i_{\mathbb{S}^m}$이므로 퀴네트 정리의 (2)의 (i)과 (v)에 의해
   $$
   \begin{aligned}
   &\varsigma_*\bigl((a \times a) \times a\bigr) \\
   &\quad = \operatorname{sw}_*(a \times a) \times a \\
   &\quad = (-1)^{m^2} (a \times a) \times a
   \end{aligned}
   $$
   이다. $m^2$과 $m$은 홀짝이 같으므로 $\varsigma_*$는 $3m$차에서 $(-1)^m$을 곱하는 준동형이다.
:::

:::exercise[곱에서 한 인자를 지우기]
$F$가 체라 하자. 위상공간 $X$의 모든 $H_p(X; F)$가 유한차원이고 그 가운데 영가군이 아닌 것이 유한 개이면, 이 문제에서 $X$가 **$F$ 위에서 유한하다**고 하자.

1. $X$, $X'$, $Y$가 $F$ 위에서 유한하고 $Y \ne \emptyset$이라 하자. 모든 $n$에서 $\dim_F H_n(X \times Y; F) = \dim_F H_n(X' \times Y; F)$이면, 모든 $p$에서 $\dim_F H_p(X; F) = \dim_F H_p(X'; F)$임을 보여라.
2. $Y$가 $F$ 위에서 유한하다는 가정을 빼면 1이 거짓임을 보여라. 더 강하게, $X \times Y$와 $X' \times Y$가 위상동형이지만 $\dim_F H_0(X; F) \ne \dim_F H_0(X'; F)$인 예를 들어라.
3. $Y \ne \emptyset$이라는 가정이 필요한 까닭을 말하여라.
:::

:::solution
1. [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (4)의 (iii)의 다항식으로 쓰면 가정은
   $$
   \begin{aligned}
   &P(X; F)\,P(Y; F) \\
   &\quad = P(X'; F)\,P(Y; F)
   \end{aligned}
   $$
   이다. 곧 $(P(X; F) - P(X'; F))\,P(Y; F) = 0$이다. $Y \ne \emptyset$이므로 [[singular-homology|특이 호몰로지]]의 (4)에 의해 $F$가 $H_0(Y; F)$에 단사로 들어가고, $P(Y; F)$의 상수항은 $1$ 이상이다. 따라서 $P(Y; F)$는 영다항식이 아니다. $\mathbb{Z}$가 정역이므로 정수 계수 다항식환도 정역이고([[degree-of-a-polynomial|다항식의 차수]]의 (6)), $P(X; F) = P(X'; F)$이다.

2. $X$를 한 점 공간, $X' = \{0, 1\}$을 이산공간, $Y = \mathbb{N}$을 이산공간이라 하자. $X \times Y$와 $X' \times Y$는 모두 이산공간이다. $(i, k) \in X' \times \mathbb{N}$을 $2k - i$로 보내는 함수 $X' \times \mathbb{N} \to \mathbb{N}$은 전단사이다. $i = 0$이면 짝수 전체를, $i = 1$이면 홀수 전체를 한 번씩 지나기 때문이다. 이산공간 사이의 전단사는 위상동형사상이므로 $X' \times Y$는 $Y$와, 따라서 $X \times Y$와 위상동형이다. 그러나 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 $H_0(X; F)$는 $1$차원이고 $H_0(X'; F)$는 $2$차원이다.

   이 $Y$에서는 $H_0(Y; F)$가 유한차원이 아니어서 $P(Y; F)$가 정해지지 않는다.

3. $Y = \emptyset$이면 모든 $X$에서 $X \times Y = \emptyset$이므로, 가정은 아무 $X$와 $X'$에서나 성립한다. 예컨대 $X$가 한 점이고 $X' = \emptyset$이면 결론이 거짓이다. 1의 풀이에서는 $P(Y; F) = 0$이 되어 마지막 단계가 막힌다.
:::

:::exercise[모든 소수를 법으로 보고 유리수로도 보기]
$C$가 $\mathbb{Z}$-가군의 사슬 복합체이고 모든 $C_q$가 꼬임 없는 가군이며 $p$가 정수라 하자. $C_q$와 $H_q(C)$가 유한생성이라고 가정하지 않는다.

1. 모든 소수 $\ell$에서 $H_{p+1}(C \otimes_{\mathbb{Z}} \mathbb{Z}_\ell)$이 영가군이면 $H_p(C)$는 꼬임 없는 가군임을 보여라.
2. 1의 가정에 더하여 $H_p(C \otimes_{\mathbb{Z}} \mathbb{Q})$도 영가군이면 $H_p(C)$는 영가군임을 보여라.
3. 2의 두 가정 가운데 하나만으로는 $H_p(C)$가 영가군이라고 할 수 없음을 보여라. 특히 모든 소수 $\ell$과 모든 정수 $q$에서 $H_q(C \otimes_{\mathbb{Z}} \mathbb{Z}_\ell)$이 영가군이지만 $H_0(C)$가 영가군이 아닌 예를 들어라.
:::

:::solution
1. [[universal-coefficients-for-torsion-free-complexes|꼬임 없는 사슬 복합체의 보편 계수 정리]]의 (2)의 (iv)를 차수 $p + 1$과 $N = \mathbb{Z}_\ell$에서 쓰면, $\operatorname{Tor}_1^{\mathbb{Z}}(H_p(C), \mathbb{Z}_\ell)$은 영가군 $H_{p+1}(C \otimes_{\mathbb{Z}} \mathbb{Z}_\ell)$의 전사 준동형에 의한 상이므로 영가군이다. [[first-tor-module|첫째 꼬임곱 Tor₁]]의 (2)로 두 자리를 바꾸고 [[tor-of-cyclic-modules|순환 가군과 유한생성 아벨군의 Tor₁]]의 (2)를 쓰면
   $$
   \begin{aligned}
   &\operatorname{Tor}_1^{\mathbb{Z}}(H_p(C), \mathbb{Z}_\ell) \\
   &\quad \cong \{y \in H_p(C) : \ell y = 0\}
   \end{aligned}
   $$
   이다. 그러므로 어느 소수 $\ell$에서도 $\ell y = 0$인 $y \in H_p(C)$는 $0$뿐이다.

   $H_p(C)$에 $0$이 아닌 꼬임 원소 $y$가 있다고 하자. $dy = 0$인 자연수 $d$ 가운데 가장 작은 것을 잡으면 $y \ne 0$이므로 $d \ge 2$이다. $d$를 나누는 소수 $\ell$이 있다([[prime-factorization-exists|소인수분해의 존재]]). $y' = (d/\ell)y$는 $d$가 가장 작으므로 $0$이 아니고 $\ell y' = dy = 0$이다. 이것은 방금 얻은 결론에 어긋난다. 따라서 $H_p(C)$는 꼬임 없는 가군이다.

2. $\mathbb{Z}$는 주 아이디얼 정역이므로 1과 [[flat-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 평탄 가군]]의 (4)에 의해 $H_p(C)$는 평탄하다. 포함함수 $\mathbb{Z} \to \mathbb{Q}$가 단사이므로
   $$
   H_p(C) \otimes_{\mathbb{Z}} \mathbb{Z} \to H_p(C) \otimes_{\mathbb{Z}} \mathbb{Q}
   $$
   도 단사이다. 왼쪽은 $H_p(C)$와 동형이다([[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (1)). 보편 계수 정리의 (2)의 (iv)에서 $N = \mathbb{Q}$로 둔 $\lambda$는 오른쪽을 $H_p(C \otimes_{\mathbb{Z}} \mathbb{Q})$에 단사로 보내는데, 이것은 영가군이다. 그러므로 $H_p(C)$는 영가군이다.

3. **유리수 계수의 가정만 있을 때.** $C_1 = C_0 = \mathbb{Z}$, $\partial_1(x) = 2x$이고 나머지가 영가군인 $C$와 $p = 0$을 보자. $\mathbb{Q}$에서 $2$를 곱하는 것은 전단사이므로 $H_0(C \otimes_{\mathbb{Z}} \mathbb{Q})$는 영가군이지만 $H_0(C) \cong \mathbb{Z}_2$이다.

   **소수를 법으로 하는 가정만 있을 때.** $C_0 = \mathbb{Q}$이고 나머지 $C_q$가 영가군인 $C$를 보자. $\mathbb{Q}$는 꼬임 없는 $\mathbb{Z}$-가군이다. $q \ne 0$이면 $C_q \otimes_{\mathbb{Z}} \mathbb{Z}_\ell$은 영가군이다. $q = 0$이면 R/I와의 텐서곱의 (2)에 의해
   $$
   \mathbb{Q} \otimes_{\mathbb{Z}} \mathbb{Z}_\ell \cong \mathbb{Q}/\ell\mathbb{Q}
   $$
   이고, 모든 유리수 $x$는 $\ell \cdot (x/\ell)$이므로 이것도 영가군이다. 따라서 모든 $\ell$과 $q$에서 $H_q(C \otimes_{\mathbb{Z}} \mathbb{Z}_\ell)$은 영가군이다. 그러나 $H_0(C) = \mathbb{Q}$는 영가군이 아니다.
:::
