---
written_by: Claude
status: reviewed
added: 2027-01-02
---

:::exercise[원환면 위 닫힌 형식의 류와 원시함수]
$T = \mathbb{S}^1 \times \mathbb{S}^1$의 점을 $(u, v)$, $u = (u_1, u_2)$, $v = (v_1, v_2)$로 쓰고, $\lambda_1$, $\lambda_2$는 [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 것이라 하자.
$$
\begin{aligned}
\omega &= (3 + u_1v_1)\,\lambda_1 \\
&\quad - (1 + u_2v_2)\,\lambda_2, \\
\mu &= (1 + u_1^2)\,\lambda_1 \wedge \lambda_2
\end{aligned}
$$
로 둔다.

1. $du_1 = -u_2\lambda_1$, $du_2 = u_1\lambda_1$이고 $dv_1 = -v_2\lambda_2$, $dv_2 = v_1\lambda_2$임을 보여라.
2. $\omega$가 닫힌 형식임을 보이고, $\omega - (a\lambda_1 + b\lambda_2) = df$인 실수 $a$, $b$와 $f \in C^\infty(T)$를 구하라.
3. $[\mu] = c\,[\lambda_1 \wedge \lambda_2]$인 실수 $c$와, $d\eta = \mu - c\,\lambda_1 \wedge \lambda_2$인 $\eta \in \Omega^1(T)$를 구하라.
4. $[\omega] \wedge [\lambda_1 + 2\lambda_2]$를 구하라.
:::

:::solution
**1.** $\lambda$는 $x_1\,dx_2 - x_2\,dx_1$을 $\mathbb{S}^1$로 제한한 것이다. $\mathbb{S}^1$에서 $x_1^2 + x_2^2 = 1$이므로 $x_1\,dx_1 + x_2\,dx_2 = 0$이고
$$
\begin{aligned}
-x_2\lambda &= -x_1x_2\,dx_2 + x_2^2\,dx_1 \\
&= x_1^2\,dx_1 + x_2^2\,dx_1 = dx_1, \\
x_1\lambda &= x_1^2\,dx_2 - x_1x_2\,dx_1 \\
&= x_1^2\,dx_2 + x_2^2\,dx_2 = dx_2
\end{aligned}
$$
이다. 두 사영으로 당기면 네 식을 얻는다.

**2.** $f = u_2v_1$로 두면 1에 의해
$$
\begin{aligned}
df &= v_1\,du_2 + u_2\,dv_1 \\
&= u_1v_1\,\lambda_1 - u_2v_2\,\lambda_2
\end{aligned}
$$
이다. 따라서 $\omega = 3\lambda_1 - \lambda_2 + df$이고 $a = 3$, $b = -1$이다. $d\lambda_i = 0$이므로 $d\omega = 0$이다.

**3.** $\eta = \frac12 u_1u_2\,\lambda_2$로 두면
$$
\begin{aligned}
d\eta &= \tfrac12(u_2\,du_1 + u_1\,du_2) \wedge \lambda_2 \\
&= \tfrac12(u_1^2 - u_2^2)\,\lambda_1 \wedge \lambda_2 \\
&= \bigl(u_1^2 - \tfrac12\bigr)\lambda_1 \wedge \lambda_2
\end{aligned}
$$
이다. 따라서 $\mu = \frac32\,\lambda_1 \wedge \lambda_2 + d\eta$이고 $c = \frac32$이다. 구면과 원환면의 드람 코호몰로지의 (4)에 의해 $[\lambda_1 \wedge \lambda_2] \ne 0$이므로 $c$는 이것뿐이다.

**4.** [[de-rham-cohomology|드람 코호몰로지]]의 (3)에 의해
$$
\begin{aligned}
&(3[\lambda_1] - [\lambda_2]) \wedge ([\lambda_1] + 2[\lambda_2]) \\
&\ = 6[\lambda_1 \wedge \lambda_2] - [\lambda_2 \wedge \lambda_1] \\
&\ = 7[\lambda_1 \wedge \lambda_2]
\end{aligned}
$$
이다.
:::

:::exercise[원점을 지나는 직선을 뺀 공간]
$L_1, \dots, L_r$가 원점을 지나는 $\mathbb{R}^3$의 서로 다른 직선이고 $r \ge 1$이며 $O = \mathbb{R}^3 - (L_1 \cup \dots \cup L_r)$라 하자.

1. $A = O \cap \mathbb{S}^2$라 하자. 포함사상 $A \to O$가 모든 차수의 드람 코호몰로지에서 동형사상을 유도함을 보여라.
2. $H^0(O)$, $H^1(O)$, $H^2(O)$, $H^3(O)$의 차원을 구하라.
3. $\mathbb{R}^3 - \{0\}$의 닫힌 $2$-형식
   $$
   \begin{aligned}
   \omega = \lVert x \rVert^{-3}(&x_1\,dx_2 \wedge dx_3 \\
   &+ x_2\,dx_3 \wedge dx_1 \\
   &+ x_3\,dx_1 \wedge dx_2)
   \end{aligned}
   $$
   은 완전 형식이 아니지만 $O$로 제한하면 완전 형식임을 보여라. $r = 1$이고 $L_1$이 셋째 축일 때에는
   $$
   \eta = -\frac{x_3}{\lVert x \rVert} \cdot \frac{x_1\,dx_2 - x_2\,dx_1}{x_1^2 + x_2^2}
   $$
   가 $O$에서 $d\eta = \omega$를 만족함을 확인하라.
:::

:::solution
**1.** $0 \notin O$이고, $x \in O$이면 $s > 0$에서 $sx \in O$이다. 그래서
$$
F(t, x) = \lVert x \rVert^{-t}x
$$
는 매끄러운 사상 $\mathbb{R} \times O \to O$이다. $F(0, x) = x$이고 $F(1, x) = \lVert x \rVert^{-1}x \in A$이며, $x \in A$이면 $F(1, x) = x$이다. $A$는 $O$의 부분다양체이므로 [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]]의 (4)의 (iii)에서 결론을 얻는다.

**2.** 서로 다른 두 직선은 원점에서만 만나므로 $A$는 $\mathbb{S}^2$에서 점 $2r$개를 뺀 것이다. 그 가운데 한 점 $p$를 골라 입체사영을 쓰면 $\mathbb{S}^2 - \{p\}$는 $\mathbb{R}^2$과 미분동형이고, $A$는 $\mathbb{R}^2$에서 점 $2r - 1$개를 뺀 것과 미분동형이다. [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (5)에 의해 차원은 차례로
$$
1, \quad 2r - 1, \quad 0, \quad 0
$$
이다.

**3.** $\omega$를 $\mathbb{S}^2$로 제한하면 [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 $\omega_2$이고, 적분이 $4\pi$이므로 [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (2)에 의해 $\omega$는 완전 형식이 아니다. 그러나 $\omega|_O$는 닫힌 형식이고 $H^2(O) = \{0\}$이므로 완전 형식이다.

$r = 1$일 때, $\rho^2 = x_1^2 + x_2^2$, $R = \lVert x \rVert$, $\vartheta = \rho^{-2}(x_1\,dx_2 - x_2\,dx_1)$으로 쓴다. $d\vartheta = 0$이고
$$
\begin{aligned}
d\Bigl(\frac{x_3}{R}\Bigr) &= \frac{R^2 - x_3^2}{R^3}\,dx_3 \\
&\quad - \frac{x_3}{R^3}(x_1\,dx_1 + x_2\,dx_2)
\end{aligned}
$$
이며 $R^2 - x_3^2 = \rho^2$이다. 또
$$
\begin{aligned}
&(x_1\,dx_1 + x_2\,dx_2) \\
&\quad \wedge (x_1\,dx_2 - x_2\,dx_1) \\
&\ = \rho^2\,dx_1 \wedge dx_2
\end{aligned}
$$
이므로
$$
\begin{aligned}
d\eta &= -d\Bigl(\frac{x_3}{R}\Bigr) \wedge \vartheta \\
&= -\frac{1}{R^3}\,dx_3 \wedge (x_1\,dx_2 - x_2\,dx_1) \\
&\quad + \frac{x_3}{R^3}\,dx_1 \wedge dx_2 \\
&= \omega
\end{aligned}
$$
이다.
:::

:::exercise[한 점을 뺄 때]
$m \ge 2$이고 $M$이 $m$차원 다양체이며 $p \in M$이라 하자. $U = M - \{p\}$로 쓴다.

1. $0 \le k \le m - 2$이면 제한 $H^k(M) \to H^k(U)$는 동형사상이고
   $$
   \begin{aligned}
   0 &\to H^{m-1}(M) \to H^{m-1}(U) \\
   &\to \mathbb{R} \to H^m(M) \\
   &\to H^m(U) \to 0
   \end{aligned}
   $$
   이 완전한 선형사상들이 있음을 보여라.
2. $M$이 콤팩트하고 방향이 있으면(경계는 없다)
   $$
   \begin{aligned}
   &\dim H^{m-1}(U) \\
   &\ = \dim H^{m-1}(M), \\
   &\dim H^m(U) \\
   &\ = \dim H^m(M) - 1
   \end{aligned}
   $$
   임을 보여라.
3. 원환면 $\mathbb{S}^1 \times \mathbb{S}^1$에서 한 점을 뺀 다양체의 드람 코호몰로지의 차원을 구하라.
:::

:::solution
**1.** $p$를 품는 차트 $(V, x)$를 $x(p) = 0$이고 $x(V)$가 열린 공 $B(0, 1)$이 되게 잡는다. $y = (1 - \lVert x \rVert^2)^{-1/2}x$로 바꾸면 $y : V \to \mathbb{R}^m$은 $y(p) = 0$인 미분동형이다. $M = U \cup V$이고 $W = U \cap V = V - \{p\}$는 $\mathbb{R}^m - \{0\}$과 미분동형이다. [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]]의 (4)의 (v)와 [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)에 의해 $H^k(W)$는 $k = 0, m - 1$에서 $1$차원이고 나머지에서 $\{0\}$이다. $H^k(V)$는 $k = 0$에서만 $1$차원이다.

[[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 (3)을 쓴다. $V$와 $W$는 공집합이 아닌 연결공간이므로 제한 $H^0(V) \to H^0(W)$는 동형사상이다. 여기에서 두 가지를 얻는다.

- $s : H^0(U) \oplus H^0(V) \to H^0(W)$는 전사이므로 $\delta : H^0(W) \to H^1(M)$은 $0$이다.
- $\ker s$의 원소는 $H^0(U)$ 성분으로 정해지고 그 성분은 마음대로이다. $r$는 $H^0(M)$에서 $\ker s$로 가는 동형사상이므로 $H^0(M) \to H^0(U)$는 동형사상이다.

$k \ge 1$이면 $H^k(V) = \{0\}$이므로
$$
\begin{aligned}
H^{k-1}(W) &\xrightarrow{\ \delta\ } H^k(M) \to H^k(U) \\
&\to H^k(W) \xrightarrow{\ \delta\ } H^{k+1}(M)
\end{aligned}
$$
이 완전하다. $1 \le k \le m - 1$이면 맨 앞의 $\delta$는 $0$이다. $k = 1$일 때는 방금 보았고, $2 \le k \le m - 1$이면 $H^{k-1}(W) = \{0\}$이다. 그래서 $H^k(M) \to H^k(U)$는 단사이다. $1 \le k \le m - 2$이면 $H^k(W) = \{0\}$이므로 전사이기도 하다. $k = m - 1$과 $k = m$에서 $H^{m-1}(W) \cong \mathbb{R}$, $H^m(W) = \{0\}$을 넣으면 문제의 완전열을 얻는다.

**2.** 제한 $H^{m-1}(U) \to H^{m-1}(W)$가 $0$임을 보이면, 완전열에서 $H^{m-1}(M) \to H^{m-1}(U)$는 동형사상이고 $0 \to \mathbb{R} \to H^m(M) \to H^m(U) \to 0$이 완전하므로 결론을 얻는다.

$\eta \in \Omega^{m-1}(U)$가 닫힌 형식이라 하자. [[smooth-partition-of-unity-on-a-manifold|다양체의 매끄러운 단위분할]]의 (3)에 의해 $0 \le f \le 1$이고 $\{\lVert y \rVert \le 2\}$에서 $f = 1$이며 $\operatorname{supp} f \subseteq V$인 $f \in C^\infty(M)$이 있다.
$$
g = f \cdot (\lVert y \rVert^2 - 1) + (1 - f)
$$
은 $M$ 위의 매끄러운 함수이다($V$ 밖에서는 $1$이다). $\lVert y \rVert \le 2$이면 $g = \lVert y \rVert^2 - 1$이고, 그 밖의 점에서는 $g \ge 1$이다. 그러므로 $g = 0$인 점 전체는 $S = \{\lVert y \rVert = 1\}$이고 거기에서 $dg \ne 0$이다. [[abstract-manifold-with-boundary|차트로 정의한 경계가 있는 다양체]]의 (6)에 의해 $N = \{g \ge 0\}$은 경계가 $S$인 다양체이고, $M$에서 닫혀 있으므로 콤팩트하다. $p \notin N$이므로 $N \subseteq U$이고, [[stokes-theorem-on-a-manifold|다양체 위의 스토크스 정리]]의 (5)에 의해
$$
\int_S \eta = 0
$$
이다.

$y$로 $S$를 $\mathbb{S}^{m-1}$과 같은 것으로 보고, $\eta$를 $S$로 제한한 것에 대응하는 $\mathbb{S}^{m-1}$의 형식을 $\eta'$이라 하자. $H^{m-1}(\mathbb{S}^{m-1})$은 $1$차원이고 [[integration-on-manifolds-examples|다양체 위의 적분의 예]]의 (1)과 (2)에 의해 $\int \omega_{m-1} \ne 0$, $[\omega_{m-1}] \ne 0$이므로 $[\eta'] = c[\omega_{m-1}]$인 실수 $c$가 있다. 완전 형식의 적분은 $0$이므로 $0 = \int \eta' = c\int \omega_{m-1}$이고 $c = 0$이다. 제한 $H^{m-1}(W) \to H^{m-1}(S)$는 호모토피 불변성 항목의 (4)의 (v)에 의해 동형사상이므로 $[\eta]|_W = 0$이다.

**3.** 원환면의 차원은 $1, 2, 1$이다. $m = 2$이므로 1과 2에 의해 한 점을 뺀 것의 차원은 $1, 2, 0$이다.
:::

:::exercise[세 원의 곱을 둘로 나누기]
$T = (\mathbb{S}^1)^3$이고 $z = (z_1, z_2) \in \mathbb{S}^1$에 대하여 $\bar z = (z_1, -z_2)$로 쓰자. $T$의 미분동형
$$
\begin{aligned}
\gamma_1(u, v, w) &= (-u, \bar v, \bar w), \\
\gamma_2(u, v, w) &= (-u, \bar v, w)
\end{aligned}
$$
에 대하여 군 $\{1, \gamma_i\}$로 $T$를 나눈 다양체를 $N_i$라 하자.

1. $N_1$, $N_2$가 정의됨을 확인하고 드람 코호몰로지의 차원을 모두 구하라.
2. $N_1$과 $\mathbb{S}^2 \times \mathbb{S}^1$의 드람 코호몰로지의 차원이 모든 차수에서 같음을 보여라. 또 $N_1$에서는 $1$차 류와 $2$차 류의 곱 가운데 $0$이 아닌 것이 있음을 보여라.
:::

:::solution
**1.** $\gamma_i \circ \gamma_i$는 항등사상이고 첫째 성분이 $-u \ne u$이므로 고정점이 없다. [[quotient-by-a-free-action|작용으로 나눈 몫다양체]]의 (4)와 (1)에 의해 $N_i$가 정의된다.

$z$를 $-z$로 보내는 사상은 $x_1\,dx_2 - x_2\,dx_1$을 그대로 두므로 $\lambda$를 $\lambda$로, $z$를 $\bar z$로 보내는 사상은 $-\lambda$로 당긴다. 그래서
$$
\begin{aligned}
&\gamma_1^* : \lambda_1, \lambda_2, \lambda_3 \\
&\qquad \to \lambda_1, -\lambda_2, -\lambda_3, \\
&\gamma_2^* : \lambda_1, \lambda_2, \lambda_3 \\
&\qquad \to \lambda_1, -\lambda_2, \lambda_3
\end{aligned}
$$
이다. [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (4)의 기저 $[\lambda_I]$는 저마다 $1$배나 $-1$배가 되므로, [[cohomology-of-a-finite-quotient|유한군으로 나눈 몫의 드람 코호몰로지]]의 (2)에 의해 $\dim H^k(N_i)$는 부호가 $1$인 $[\lambda_I]$, $|I| = k$의 개수이다.

- $\gamma_1$: $1$; $\lambda_1$; $\lambda_2 \wedge \lambda_3$; $\lambda_1 \wedge \lambda_2 \wedge \lambda_3$. 차원은 $1, 1, 1, 1$이다.
- $\gamma_2$: $1$; $\lambda_1$, $\lambda_3$; $\lambda_1 \wedge \lambda_3$; 없음. 차원은 $1, 2, 1, 0$이다.

**2.** 구면과 원환면의 드람 코호몰로지의 (3)에 의해
$$
\begin{aligned}
&\dim H^k(\mathbb{S}^2 \times \mathbb{S}^1) \\
&\ = \dim H^k(\mathbb{S}^2) \\
&\quad + \dim H^{k-1}(\mathbb{S}^2)
\end{aligned}
$$
이므로 차원은 $1, 1, 1, 1$이고 $N_1$과 같다.

$q : T \to N_1$이 몫사상이라 하자. $q^*$가 불변인 류 위로 가는 동형사상이므로 $q^*a = [\lambda_1]$, $q^*b = [\lambda_2 \wedge \lambda_3]$인 $a \in H^1(N_1)$, $b \in H^2(N_1)$이 있다. $q^*$는 곱을 보존하므로
$$
q^*(a \wedge b) = [\lambda_1 \wedge \lambda_2 \wedge \lambda_3] \ne 0
$$
이고 $a \wedge b \ne 0$이다.
:::

:::exercise[원환면의 연속사상이 주는 정수행렬]
$T = \mathbb{S}^1 \times \mathbb{S}^1$이고 $f : T \to T$가 연속이라 하자. [[de-rham-cohomology-of-continuous-maps|연속사상과 드람 코호몰로지의 위상 불변성]]의 (2)의 $f^*$에 대하여
$$
f^*[\lambda_i] = a_{i1}[\lambda_1] + a_{i2}[\lambda_2]
$$
인 실수 행렬 $A(f) = [a_{ij}]$를 생각한다.

1. $a_{ij}$는 모두 정수임을 보여라.
2. $g : T \to T$도 연속이면 $A(g \circ f) = A(g)A(f)$이고, $f^*[\lambda_1 \wedge \lambda_2] = \det A(f)\,[\lambda_1 \wedge \lambda_2]$임을 보여라.
3. $f$가 호모토피 동치사상이면 $\det A(f)$는 $1$이거나 $-1$임을 보여라. $\mathbb{S}^1$의 점을 절댓값이 $1$인 복소수로 보고 $f(u, v) = (u^2v, u\bar v)$라 하면, $f$가 위상동형사상과 호모토픽하지 않음을 보여라.
:::

:::solution
원 $\mathbb{S}^1$을 절댓값이 $1$인 복소수의 집합 $\mathbb{T}$와 같은 것으로 보고, $n \in \mathbb{Z}$에 대하여 $q_n(z) = z^n$이라 하자. $(\cos t, \sin t)$로 $\lambda$를 당기면 $dt$이고 $q_n \circ (\cos t, \sin t) = (\cos nt, \sin nt)$로 당기면 $n\,dt$이다. $t$를 $(\cos t, \sin t)$로 보내는 것은 전사인 국소 미분동형이므로 $q_n^*\lambda = n\lambda$이다.

**1.** $c_1(z) = (z, 1)$, $c_2(z) = (1, z)$로 정한 $c_j : \mathbb{S}^1 \to T$에 대하여, $\operatorname{pr}_k \circ c_j$는 $k = j$이면 항등사상, 아니면 상수이므로 $c_j^*[\lambda_k]$는 $k = j$이면 $[\lambda]$, 아니면 $0$이다. 따라서
$$
c_j^*(f^*[\lambda_i]) = a_{ij}[\lambda]
$$
이다. 연속사상 항목의 (2)의 (iii)에 의해 왼쪽은 연속사상 $\varphi = \operatorname{pr}_i \circ f \circ c_j : \mathbb{S}^1 \to \mathbb{S}^1$에 대한 $\varphi^*[\lambda]$이다. [[degree-of-circle-map|원 위 사상의 감는 수와 호모토피 분류]]의 (3)의 (ii)에 의해 $\varphi$는 어떤 정수 $n$의 $q_n$과 호모토픽이므로, 연속사상 항목의 (2)의 (ii)에 의해 $\varphi^*[\lambda] = q_n^*[\lambda] = n[\lambda]$이다. $[\lambda] \ne 0$이므로 $a_{ij} = n$은 정수이다.

**2.** $B = A(g)$의 성분을 $b_{ik}$라 하면
$$
\begin{aligned}
(g \circ f)^*[\lambda_i] &= f^*(g^*[\lambda_i]) \\
&= \sum_k b_{ik}\,f^*[\lambda_k] \\
&= \sum_j \Bigl(\sum_k b_{ik}a_{kj}\Bigr)[\lambda_j]
\end{aligned}
$$
이므로 $A(g \circ f) = A(g)A(f)$이다. 또 $f^*$는 곱을 보존하므로
$$
\begin{aligned}
&f^*[\lambda_1 \wedge \lambda_2] \\
&\ = (a_{11}[\lambda_1] + a_{12}[\lambda_2]) \\
&\qquad \wedge (a_{21}[\lambda_1] + a_{22}[\lambda_2]) \\
&\ = (a_{11}a_{22} - a_{12}a_{21})[\lambda_1 \wedge \lambda_2]
\end{aligned}
$$
이다.

**3.** $g \circ f$와 $f \circ g$가 항등사상과 호모토픽인 연속사상 $g$가 있다. 2와 연속사상 항목의 (2)의 (ii)에 의해 $A(g)A(f) = I$이므로 $\det A(g) \cdot \det A(f) = 1$이다. 1에 의해 두 행렬식은 정수이므로 $\det A(f)$는 $1$이거나 $-1$이다.

$f(u, v) = (u^2v, u\bar v)$이면 $\operatorname{pr}_1 \circ f \circ c_1$, $\operatorname{pr}_1 \circ f \circ c_2$는 $q_2$, $q_1$이고 $\operatorname{pr}_2 \circ f \circ c_1$, $\operatorname{pr}_2 \circ f \circ c_2$는 $q_1$, $q_{-1}$이므로
$$
A(f) = \begin{bmatrix} 2 & 1 \\ 1 & -1 \end{bmatrix}
$$
이고 $\det A(f) = -3$이다. 호모토픽인 사상은 같은 행렬을 주고 위상동형사상은 호모토피 동치사상이므로, $f$는 위상동형사상과 호모토픽하지 않다.
:::

:::exercise[차원은 같고 곱이 다른 두 다양체]
$M = \mathbb{S}^1 \times \mathbb{S}^1 \times \mathbb{R}$이라 하고, $O$는 $\mathbb{R}^3$에서 평행한 두 직선 $L_1$, $L_2$와 그 위에 있지 않은 한 점 $p$를 뺀 열린집합이라 하자.

1. 모든 $k$에서 $\dim H^k(M) = \dim H^k(O)$임을 보여라.
2. $M$과 $O$ 사이에 매끄러운 호모토피 동치가 없음을 보여라.
:::

:::solution
**1.** [[homotopy-invariance-of-de-rham-cohomology|드람 코호몰로지의 호모토피 불변성]]의 (4)의 (ii)와 [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (4)에 의해 $M$의 차원은 $1, 2, 1, 0$이다.

$O' = \mathbb{R}^3 - (L_1 \cup L_2)$라 하자. 직선의 방향을 셋째 축으로 돌리면 $O'$은 평면에서 두 점을 뺀 것과 $\mathbb{R}$의 곱이므로, 같은 두 항목(뒤의 것은 (5))에 의해 그 차원은 $1, 2, 0, 0$이다. $O = O' - \{p\}$이므로 문제 '한 점을 뺄 때'의 1을 $m = 3$으로 쓴다. 제한
$$
H^k(O') \to H^k(O), \qquad k = 0, 1
$$
은 동형사상이고
$$
\begin{aligned}
0 &\to H^2(O') \to H^2(O) \to \mathbb{R} \\
&\to H^3(O') \to H^3(O) \to 0
\end{aligned}
$$
이 완전하다. $H^2(O') = H^3(O') = \{0\}$이므로 $H^2(O)$는 $1$차원이고 $H^3(O) = \{0\}$이다. 곧 $O$의 차원도 $1, 2, 1, 0$이다.

**2.** $a, b \in H^1(O)$라 하자. 1에 의해 $a = a'|_O$, $b = b'|_O$인 $a', b' \in H^1(O')$이 있고, 제한은 곱을 보존하므로
$$
a \wedge b = (a' \wedge b')|_O = 0
$$
이다. $a' \wedge b'$이 $H^2(O') = \{0\}$의 원소이기 때문이다. 곧 $O$에서는 $1$차 류의 곱이 모두 $0$이다.

한편 $M$에서 $\pi : M \to \mathbb{S}^1 \times \mathbb{S}^1$이 사영이면 $\pi^*$는 동형사상이므로
$$
\begin{aligned}
&\pi^*[\lambda_1] \wedge \pi^*[\lambda_2] \\
&\ = \pi^*[\lambda_1 \wedge \lambda_2] \ne 0
\end{aligned}
$$
이다. $F : O \to M$이 매끄러운 호모토피 동치이면 $F^*$는 곱을 보존하는 동형사상이므로
$$
F^*\bigl(\pi^*[\lambda_1] \wedge \pi^*[\lambda_2]\bigr) \ne 0
$$
이 $O$의 $1$차 류 둘의 곱이 되어 모순이다. $F : M \to O$가 매끄러운 호모토피 동치이면 정의의 $b : O \to M$도 그러하므로 역시 모순이다.
:::

:::exercise[덮개의 개수로 누르기]
$M$이 공집합이 아닌 다양체이고 원소가 $N$개인 [[convex-good-cover|볼록한 좋은 덮개]] $\{O_1, \dots, O_N\}$을 갖는다고 하자. $C(n, k)$는 [[binomial-coefficient|이항계수]]이다.

1. $\dim H^0(M) \le N$이고, $k \ge 1$이면
   $$
   \dim H^k(M) \le C(N - 1, k + 1)
   $$
   임을 보여라.
2. $n \ge 1$일 때 $\mathbb{S}^n$의 볼록한 좋은 덮개의 원소는 $n + 2$개 이상임을 보여라.
3. $n \ge 1$일 때 $n$차원 원환면 $(\mathbb{S}^1)^n$의 볼록한 좋은 덮개의 원소도 $n + 2$개 이상임을 보여라.
:::

:::solution
**1.** 덮개에서 공집합을 빼면 $N$이 줄 뿐이고, 이항계수의 파스칼 규칙에서 $C(n, k)$는 $n$에 대해 줄지 않으므로, 모든 $O_i$가 공집합이 아니라고 해도 된다. 각 $O_i$는 볼록 열린집합과 미분동형이어서 연결이므로 $M$의 연결 성분은 $N$개 이하이고, [[de-rham-cohomology|드람 코호몰로지]]의 (4)에 의해 $\dim H^0(M) \le N$이다.

$k \ge 1$에 대한 부등식은 $N$에 대한 귀납법으로 보인다. $N = 1$이면 푸앵카레 보조정리에 의해 $H^k(M) = \{0\}$이고 $C(0, k + 1) = 0$이다.

$N \ge 2$라 하고 $U = O_1 \cup \dots \cup O_{N-1}$, $V = O_N$, $W = U \cap V$로 둔다. $\{O_1, \dots, O_{N-1}\}$은 $U$의 볼록한 좋은 덮개이다. $W$가 공집합이 아니면, $O_i \cap O_N$ 가운데 공집합이 아닌 것들은 $W$의 볼록한 좋은 덮개이고 그 개수는 $1$ 이상 $N - 1$ 이하이다. 유한 개의 교집합이 원래 덮개의 교집합이기 때문이다. [[mayer-vietoris-for-de-rham-cohomology|드람 코호몰로지의 마이어–비토리스 완전열]]의 (3)과 $H^k(V) = \{0\}$에서
$$
\begin{aligned}
&\dim H^k(M) \\
&\ \le \dim H^k(U) \\
&\quad + \dim \delta\bigl(H^{k-1}(W)\bigr)
\end{aligned}
$$
이다.

*$W = \emptyset$일 때.* 둘째 항은 $0$이므로 $\dim H^k(M) \le C(N - 2, k + 1) \le C(N - 1, k + 1)$이다.

*$W \ne \emptyset$이고 $k \ge 2$일 때.* 귀납 가정을 $U$와 $W$에 쓰면
$$
\begin{aligned}
&\dim H^k(M) \\
&\ \le C(N - 2, k + 1) + C(N - 2, k) \\
&\ = C(N - 1, k + 1)
\end{aligned}
$$
이다.

*$W \ne \emptyset$이고 $k = 1$일 때.* $\dim H^0(W) \le N - 1$이다. $\delta : H^0(W) \to H^1(M)$의 핵은 $s$의 상이고, 그 상은 $V$ 위의 상수함수 $1$을 제한한 $0$이 아닌 류를 품는다. 그래서 $\delta$의 상의 차원은 $N - 2 = C(N - 2, 1)$ 이하이고
$$
\begin{aligned}
&\dim H^1(M) \\
&\ \le C(N - 2, 2) + C(N - 2, 1) \\
&\ = C(N - 1, 2)
\end{aligned}
$$
이다.

**2.** [[de-rham-cohomology-of-spheres|구면과 원환면의 드람 코호몰로지]]의 (1)에 의해 $\dim H^n(\mathbb{S}^n) = 1$이다. 콤팩트하므로 유한한 덮개가 있고, 무한한 덮개의 원소는 물론 $n + 2$개 이상이다. 원소가 $N$개이면 1에 의해 $C(N - 1, n + 1) \ge 1$이다. $n + 1 > N - 1$이면 이 값이 $0$이므로 $N - 1 \ge n + 1$, 곧 $N \ge n + 2$이다.

**3.** 같은 항목의 (4)에 의해 $\dim H^n((\mathbb{S}^1)^n) = C(n, n) = 1$이므로 2와 같은 논증이 그대로 쓰인다.
:::
