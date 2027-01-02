---
written_by: Claude
status: reviewed
sources:
  - ref: miller-devalapurkar-algebraic-topology
    loc: "5 Homotopy, star-shaped regions, p. 16 (Definition 5.13)"
    note: "한 점에 대하여 별 모양인 집합의 호몰로지를 구하는 곳이다. 문제 '별 모양 집합 둘의 합집합'은 그 결론을 쓰고, 가운데가 다를 때를 견준다."
added: 2027-01-02
---

:::exercise[꼭짓점을 한 칸 돌린 특이 삼각형]
$W \subseteq \mathbb{R}^2$가 볼록집합이고 $a$, $b$, $c$가 $W$의 서로 다른 세 점이라 하자. 계수는 $\mathbb{Z}$이다.
1. $C_2(W)$의 사슬 $[a, b, c] - [b, c, a]$의 경계를 구하고, 이 사슬이 순환이 아님을 보여라.
2. 다음 사슬이 순환임을 보여라.
   $$
   \begin{aligned}
   z = {}&[a, b, c] - [b, c, a] \\
   &- [a, b, a] + [a, c, a]
   \end{aligned}
   $$
3. $\partial w = z$인 $w \in C_3(W)$를 아핀 단체 하나의 정수배로 적어라.
:::

:::solution
세 문제 모두 [[singular-simplex-and-chain-complex|특이 단체와 특이 사슬 복합체]]의 (4)의 경계 공식으로 계산한다.

**1.** $\partial[a, b, c] = [b, c] - [a, c] + [a, b]$이고 $\partial[b, c, a] = [c, a] - [b, a] + [b, c]$이므로
$$
\begin{aligned}
&\partial\bigl([a, b, c] - [b, c, a]\bigr) \\
&= [a, b] + [b, a] - [a, c] - [c, a]
\end{aligned}
$$
이다. $a$, $b$, $c$가 서로 다르므로 오른쪽의 네 아핀 단체는 꼭짓점의 순서쌍이 서로 달라 서로 다른 특이 $1$-단체이다. $C_1(W)$는 특이 $1$-단체를 기저로 하는 자유 가군이므로 오른쪽은 $0$이 아니다.

**2.** 같은 공식으로
$$
\begin{aligned}
\partial[a, b, a] &= [b, a] - [a, a] + [a, b], \\
\partial[a, c, a] &= [c, a] - [a, a] + [a, c]
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&\partial\bigl(-[a, b, a] + [a, c, a]\bigr) \\
&= -[b, a] - [a, b] + [c, a] + [a, c]
\end{aligned}
$$
이고, 이것과 1의 결과를 더하면 $\partial z = 0$이다.

**3.** 꼭짓점이 넷인 아핀 단체의 경계는
$$
\begin{aligned}
\partial[a, b, c, a] = {}&[b, c, a] - [a, c, a] \\
&+ [a, b, a] - [a, b, c]
\end{aligned}
$$
이고 이것은 $-z$이다. 그러므로 $w = -[a, b, c, a]$이면 $\partial w = z$이다. $W$는 볼록하므로 $[a, b, c, a]$의 상은 $W$에 든다.
:::

:::exercise[정수를 뺀 직선을 한 칸 밀기]
$X = \mathbb{R} - \mathbb{Z}$이고 $f : X \to X$가 $f(x) = x + 1$인 연속함수라 하자. $R$는 단위원을 갖는 가환환이다.
1. 모든 $p$에서 $H_p(X; R)$를 구하라.
2. $H_0(X; R)$ 위에서 $f_* - i$가 단사이고 그 상이 $\tilde{H}_0(X; R)$임을 보여라. $i$는 항등함수이다.
3. $f$는 $X$의 항등함수와 호모토픽하지 않음을 보여라.
:::

:::solution
**1.** $X$의 경로 성분은 정수 $k$마다 하나씩 있는 열린구간 $(k, k + 1)$이다. [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 $H_0(X; R)$는 정수의 집합 위의 자유 가군 $R^{(\mathbb{Z})}$와 동형이고, $(k, k + 1)$의 점의 류는 $e_k$에 대응한다.

$p \ge 1$이고 $c \in C_p(X; R)$가 순환이라 하자. 같은 항목의 (4)의 (i)에 의해 성분 $P$마다 $c_P$는 $P$의 순환이다. $P$는 공집합이 아닌 볼록집합이므로 [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 $c_P \in B_p(P; R)$이고, 다시 (4)의 (i)에 의해 $c$는 경계이다. 따라서 $H_p(X; R)$는 영가군이다. $p < 0$이면 사슬이 $0$뿐이므로 역시 영가군이다.

**2.** $f$는 $(k, k + 1)$을 $(k + 1, k + 2)$로 보내므로 경로 성분과 0차 특이 호몰로지의 (2)에 의해 $f_*$는 $e_k$를 $e_{k+1}$로 보낸다.

*단사.* $u = \sum_k r_k e_k \ne 0$이고 $r_k \ne 0$인 가장 큰 $k$를 $m$이라 하자. $(f_* - i)u = \sum_k r_k(e_{k+1} - e_k)$에서 $e_{m+1}$의 계수는 $r_m - r_{m+1} = r_m \ne 0$이다. 따라서 $(f_* - i)u \ne 0$이다.

*상.* 점의 류에서 $\varepsilon$의 값은 $1$이므로 $\tilde{H}_0(X; R)$는 $\sum_k r_k = 0$인 $\sum_k r_k e_k$ 전체이다. $e_{k+1} - e_k$의 계수의 합은 $0$이므로 상은 $\tilde{H}_0(X; R)$에 든다. 거꾸로 $u = \sum_k r_k e_k$의 계수의 합이 $0$이라 하고, $r_k \ne 0$인 모든 $k$보다 작은 정수 $N$을 잡자. 그러면
$$
\begin{aligned}
u &= \sum_{k} r_k(e_k - e_N), \\
e_k - e_N &= (f_* - i)(e_N + \cdots + e_{k-1})
\end{aligned}
$$
이므로 $u$는 $f_* - i$의 상에 든다. 첫 합은 $r_k \ne 0$인 유한 개의 $k$에 걸친다.

**3.** $f$가 $X$의 항등함수와 호모토픽하면 [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (2)에 의해 $f_* - i = 0$이다. 그러나 $(f_* - i)e_0 = e_1 - e_0 \ne 0$이다.
:::

:::exercise[별 모양 집합 둘의 합집합]
$N$은 자연수이고 $R$는 단위원을 갖는 가환환이다.
1. $W_1, W_2 \subseteq \mathbb{R}^N$이 같은 점 $b$에 대하여 별 모양이면 모든 $p$에서 $\tilde{H}_p(W_1 \cup W_2; R)$가 영가군임을 보여라.
2. $\mathbb{R}^2$에서
   $$
   \begin{aligned}
   L_1 = {}&\{-1\} \times [-1, 1] \\
   &\cup [-1, 1] \times \{-1\}, \\
   L_2 = {}&\{1\} \times [-1, 1] \\
   &\cup [-1, 1] \times \{1\}
   \end{aligned}
   $$
   이라 하자. $L_1$과 $L_2$는 저마다 어떤 점에 대하여 별 모양이지만 $H_1(L_1 \cup L_2; \mathbb{Z})$는 영가군이 아님을 보여라.
:::

:::solution
**1.** $x \in W_1 \cup W_2$이고 $r \in [0, 1]$이라 하자. $x \in W_j$인 $j$를 잡으면 $(1 - r)x + rb \in W_j \subseteq W_1 \cup W_2$이다. $b \in W_1 \cup W_2$이기도 하므로 $W_1 \cup W_2$는 $b$에 대하여 별 모양이고, [[cone-operator-on-convex-sets|볼록집합의 뿔 작용소]]의 (3)에 의해 모든 축약 호몰로지가 영가군이다.

**2.** $b_1 = (-1, -1)$로 두자. $L_1$의 점은 $(-1, s)$이거나 $(s, -1)$이고($-1 \le s \le 1$), 그 점과 $b_1$을 잇는 선분은 같은 변 위에 있다. 따라서 $L_1$은 $b_1$에 대하여 별 모양이다. $L_2$는 $x$를 $-x$로 보내는 함수로 $L_1$을 옮긴 것이므로 $(1, 1)$에 대하여 별 모양이다.

$Q = L_1 \cup L_2$는 $\max\{|x_1|, |x_2|\} = 1$인 점 $x$ 전체이다. $m(x) = \max\{|x_1|, |x_2|\}$로 쓰면 $x$를 $\lVert x \rVert^{-1}x$로 보내는 함수 $Q \to \mathbb{S}^1$과 $u$를 $m(u)^{-1}u$로 보내는 함수 $\mathbb{S}^1 \to Q$는 연속이다. 두 함수는 원점에서 나가는 반직선 위에서 점을 옮기고, 반직선마다 $Q$의 점과 $\mathbb{S}^1$의 점은 하나씩이므로 서로 역이다. 그러므로 $Q$는 $\mathbb{S}^1$과 위상동형이고, [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 (5)에 의해 $\mathbb{T}$와도 위상동형이다.

[[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (5)에 의해 $H_1(\mathbb{T}; \mathbb{Z}) \cong \mathbb{Z}$이므로 [[singular-homology|특이 호몰로지와 함자성]]의 (2)에 의해 $H_1(Q; \mathbb{Z}) \cong \mathbb{Z}$이다. 1에서 두 집합의 가운데 점이 같다는 가정은 뺄 수 없다.
:::

:::exercise[처음과 끝이 같은 호모토피가 차수를 올린다]
$X$, $Y$가 위상공간이고 $F : X \times [0, 1] \to Y$가 연속이며, 모든 $x \in X$에서 $F(x, 0) = F(x, 1)$이라 하자. 계수는 $\mathbb{Z}$이고 $P$는 각기둥 작용소이다.
1. $c$가 $C_p(X)$의 순환이면 $F_\sharp P(c)$는 $C_{p+1}(Y)$의 순환이고, $[c]$를 $[F_\sharp P(c)]$로 보내는 준동형 $\Phi_p : H_p(X) \to H_{p+1}(Y)$가 정해짐을 보여라.
2. $x \in X$에서 $\gamma_x(t) = F(x, t)$는 닫힌 연속 경로이다. $\Phi_0[x] = [\hat\gamma_x]$임을 보이고, $X$가 경로연결이면 $H_1(Y)$에서 류 $[\hat\gamma_x]$는 $x$에 따르지 않음을 보여라.
3. $F : \mathbb{T} \times [0, 1] \to \mathbb{T}$가 $F(z, t) = z \cdot e(t)$, $e(t) = \exp(2\pi i t)$이면 $\Phi_0$은 영 준동형이 아님을 보여라.
:::

:::solution
$f(x) = F(x, 0) = F(x, 1)$로 두자.

**1.** [[homotopy-invariance-of-singular-homology|특이 호몰로지의 호모토피 불변성]]의 (1)에 $F_\sharp$을 적용하면, $F \circ j_0 = F \circ j_1 = f$이므로 모든 $c \in C_p(X)$에서
$$
\begin{aligned}
&\partial F_\sharp P(c) + F_\sharp P(\partial c) \\
&= f_\sharp(c) - f_\sharp(c) = 0
\end{aligned}
$$
이다. $\partial c = 0$이면 $\partial F_\sharp P(c) = 0$이다. $c = \partial b$이면 같은 식을 $b$에 써서 $F_\sharp P(c) = -\partial F_\sharp P(b)$이므로 $F_\sharp P(c)$는 경계이다. $F_\sharp \circ P$는 준동형이고 순환을 순환으로, 경계를 경계로 보내므로 $\Phi_p$가 정해진다.

**2.** $P(\iota_0) = [(v_0, 0), (v_0, 1)]$은 $t \in \Delta^1$을 $(v_0, t_1)$로 보내는 단체이다. 점 $x$를 특이 $0$-단체로 보면 $F_\sharp P(x)$는 $t \in \Delta^1$을 $F(x, t_1) = \gamma_x(t_1)$로 보내는 $1$-단체이고, 이것이 $\hat\gamma_x$이다. 따라서 $\Phi_0[x] = [\hat\gamma_x]$이다.

$X$가 경로연결이면 [[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (1)에 의해 모든 $x, x' \in X$에서 $[x] = [x']$이므로 $[\hat\gamma_x] = \Phi_0[x] = \Phi_0[x'] = [\hat\gamma_{x'}]$이다.

**3.** $e(0) = e(1) = 1$이므로 $F(z, 0) = F(z, 1) = z$이고 조건을 만족한다. $\gamma_1(t) = e(t)$는 $\mathbb{T}$를 한 바퀴 도는 경로 $\eta_1$이다. [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (5)에 의해 $[\hat\eta_1]$은 $H_1(\mathbb{T}) \cong \mathbb{Z}$의 생성원이므로 $\Phi_0[1] = [\hat\eta_1] \ne 0$이다.
:::

:::exercise[1차 호몰로지로는 보이지 않는 원의 사상]
계수는 $\mathbb{Z}$이다.
1. $X$가 경로연결 공간이고 $x_0 \in X$이며 $f : X \to Y$가 연속이라 하자. $f_* : H_1(X) \to H_1(Y)$가 영 준동형인 것은 정확히, 기본군에서의 $f_*$의 상이 $\pi_1(Y, f(x_0))$의 교환자 부분군에 들 때임을 보여라.
2. 원 둘의 쐐기공간 $\mathbf{W}_2$로 가는 연속함수 $f : \mathbb{T} \to \mathbf{W}_2$로서, $f_* : H_1(\mathbb{T}) \to H_1(\mathbf{W}_2)$는 영 준동형이지만 $f$는 영호모토픽이 아닌 것을 하나 찾아라.
:::

:::solution
**1.** $y_0 = f(x_0)$이라 하고 $\chi_{x_0}$, $\chi_{y_0}$을 후레비치 사상이라 하자. [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (3)에 의해 $f_* \circ \chi_{x_0} = \chi_{y_0} \circ f_*$이다. $X$가 경로연결이므로 그 항목의 (2)에 의해 $\chi_{x_0}$은 전사이다. 그러므로 $H_1$에서의 $f_*$가 영 준동형인 것은 $f_* \circ \chi_{x_0}$이 자명한 것과 같고, 이것은 기본군에서의 $f_*$의 상이 $\operatorname{Ker} \chi_{y_0}$에 드는 것과 같다. 그 항목의 (4)에 의해 $\operatorname{Ker} \chi_{y_0}$은 $\pi_1(Y, y_0)$의 교환자 부분군이다. $Y$는 경로연결이 아니어도 된다.

**2.** [[fundamental-group-of-a-wedge-of-circles|원 n개의 쐐기공간의 기본군]]의 (4)의 $a_k = [u_k \circ \eta_1]$을 쓰고, $\gamma$를 경로류가 $a_1a_2a_1^{-1}a_2^{-1}$인 $b_2$에서의 닫힌 연속 경로라 하자. [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 (3)에 의해 $e_0 : [0, 1] \to \mathbb{T}$는 몫사상이고, $e_0$의 값이 같은 서로 다른 두 점은 $0$과 $1$뿐이며 $\gamma(0) = \gamma(1)$이다. 그러므로 [[universal-property-of-quotient-maps|몫사상의 보편 성질]]의 (2)에 의해 $f \circ e_0 = \gamma$인 연속함수 $f : \mathbb{T} \to \mathbf{W}_2$가 있다.

*호몰로지.* $e_0 = \eta_1$이고 $[\eta_1]$은 $\pi_1(\mathbb{T}, 1)$을 생성하므로([[fundamental-group-of-circle|원의 기본군]]의 (4)), 기본군에서 $f_*$의 상은 $[\gamma] = a_1a_2a_1^{-1}a_2^{-1}$이 생성하는 부분군이다. 이것은 교환자 부분군에 들므로 1에 의해 $H_1$에서의 $f_*$는 영 준동형이다.

*영호모토픽이 아니다.* 쐐기공간 항목의 (6)의 (i)에 의해 $a_1a_2 \ne a_2a_1$이므로 $f_*[\eta_1] = [\gamma] \ne 1$이다. $f$가 영호모토픽이면 [[homotopic-maps-and-induced-homomorphisms|호모토픽한 사상이 유도하는 준동형]]의 (4)에 의해 기본군에서의 $f_*$가 자명해야 하므로, $f$는 영호모토픽이 아니다.
:::

:::exercise[모든 공간에서 자연스러운 사슬 사상]
$R$는 단위원을 갖는 가환환이다. 위상공간 $X$마다 사슬 사상 $\Theta_X : C(X; R) \to C(X; R)$가 정해져 있고, 모든 연속함수 $f : X \to Y$에서 $f_\sharp \circ \Theta_X = \Theta_Y \circ f_\sharp$이라 하자. $m_p = \Theta_{\Delta^p}(\iota_p) \in C_p(\Delta^p; R)$, $r = \varepsilon(m_0)$으로 둔다.
1. $\sigma \in \operatorname{Sing}_p(X)$이면 $\Theta_X(\sigma) = \sigma_\sharp(m_p)$임을 보여라.
2. 모든 $X$와 모든 $p$에서 $\Theta_X$가 $H_p(X; R)$에 유도하는 준동형은 $r$배임을 보여라.
3. $R = \mathbb{Z}$라 하자. 한 점 공간 $P$의 $H_0(P; \mathbb{Z})$에는 항등함수를, $H_1(\mathbb{T}; \mathbb{Z})$에는 영 준동형을 유도하는 그런 $\Theta$는 없음을 보여라.
:::

:::solution
**1.** $\sigma = \sigma_\sharp(\iota_p)$이므로 가정에 의해 $\Theta_X(\sigma) = \Theta_X(\sigma_\sharp\iota_p) = \sigma_\sharp(\Theta_{\Delta^p}\iota_p) = \sigma_\sharp(m_p)$이다.

**2.** $W = \{w\}$를 한 점 공간이라 하고 [[natural-chain-operators|모형 사슬로 정하는 자연스러운 작용소]]의 (가)를 쓴다. $W$를 $w$로 줄이는 호모토피는 상수이다. $k_X : X \to X \times W$, $k_X(x) = (x, w)$는 위상동형사상이다. 차수 $0$인 모형 사슬의 열 둘을
$$
\begin{aligned}
a_p &= (k_{\Delta^p})_\sharp(m_p), \\
b_p &= r\,(k_{\Delta^p})_\sharp(\iota_p)
\end{aligned}
$$
로 두자. $\sigma \in \operatorname{Sing}_p(X)$이면 $(\sigma \times i_W) \circ k_{\Delta^p} = k_X \circ \sigma$이므로 1에 의해
$$
\begin{aligned}
\Theta^a(\sigma) &= (k_X)_\sharp\sigma_\sharp(m_p) \\
&= (k_X)_\sharp\Theta_X(\sigma), \\
\Theta^b(\sigma) &= r\,(k_X)_\sharp(\sigma)
\end{aligned}
$$
이다. 곧 $\Theta^a = (k_X)_\sharp \circ \Theta_X$이고 $\Theta^b = r(k_X)_\sharp$이며, 둘 다 모든 공간에서 사슬 사상이다.

$(k_{\Delta^0})_\sharp$은 $\varepsilon$의 값을 바꾸지 않으므로 $\varepsilon(a_0) = r = \varepsilon(b_0)$이다. 따라서 그 항목의 (3)에 의해 $\Theta^a$와 $\Theta^b$는 호몰로지에 같은 준동형을 유도한다. 곧 $H_p(X; R)$에서 $(k_X)_* \circ (\Theta_X)_* = (k_X)_* \circ (r\text{배})$이고, $(k_X)_*$는 동형사상이므로 $(\Theta_X)_*$는 $r$배이다.

**3.** 그런 $\Theta$가 있다고 하자. $R = \mathbb{Z}$이다. [[singular-homology|특이 호몰로지와 함자성]]의 (3)에 의해 $H_0(P; \mathbb{Z}) \cong \mathbb{Z}$이고, 2에 의해 그 위에서 $r$배가 항등함수이므로 $r = 1$이다. 다시 2에 의해 $\Theta$는 $H_1(\mathbb{T}; \mathbb{Z})$에도 항등함수를 유도한다. [[first-singular-homology-and-fundamental-group|1차 특이 호몰로지와 기본군]]의 (5)에 의해 $H_1(\mathbb{T}; \mathbb{Z}) \cong \mathbb{Z}$는 영가군이 아니므로 항등함수는 영 준동형이 아니다. 이것은 가정에 어긋난다.
:::
