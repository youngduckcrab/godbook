---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-08
---

:::exercise[앞으로 가다가 되돌아오는 원 위의 닫힌 연속 경로]
함수 $e : \mathbb{R} \to \mathbb{T}$와 $e_0 : [0, 1] \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, $e$를 통한 들어올림 대응 $\phi_0 : \pi_1(\mathbb{T}, 1) \to e^{-1}(\{1\})$은 [[lifting-correspondence|들어올림 대응]]의 것이다. $s \in [0, 1]$에서의 값이 각각
$$
\begin{gathered}
\lambda(s) = 2s - 3s^2, \\
\delta(s) = e(2s - 3s^2)
\end{gathered}
$$
인 함수 $\lambda : [0, 1] \to \mathbb{R}$와 $\delta : [0, 1] \to \mathbb{T}$를 둔다.

1. $\delta$가 $1$에서의 $\mathbb{T}$의 닫힌 연속 경로이고 $\phi_0([\delta]) = -1$임을 보여라.
2. $e_0^-$를 $e_0$의 거꾸로 가는 연속 경로라 하자. $\phi_0([e_0^-]) = -1$임을 보이고, $[\delta] = [e_0]^{-1}$임을 보여라.
3. 들어올림 대응의 곱의 성질로 $\phi_0([\delta][e_0])$를 구하고, $[\delta][e_0]$이 $\pi_1(\mathbb{T}, 1)$의 항등원임을 다시 확인하여라.
:::

:::solution
연속 경로, 거꾸로 가는 연속 경로, 상수 연속 경로는 [[continuous-path|연속 경로]]의, 경로 호모토피와 경로류는 [[path-homotopy|경로 호모토피와 경로류]]의, 기본군과 닫힌 연속 경로는 [[fundamental-group|기본군]]의, 피복 사상과 들어올림은 [[covering-map|피복 사상]]의, $y_0$에서 시작하는 들어올림은 [[path-lifting|경로 들어올림]]의 (1)의 것이다. [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e$는 피복 사상이고, $e(0) = 1$이므로 $\phi_0$은 뜻이 있다. 아래에서 "원 항목"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 가리키고, 점 $x$의 상수 연속 경로를 $c_x$로 쓴다. $\phi_0$은 [[lifting-correspondence|들어올림 대응]]의 것이다.

먼저 $\phi_0$이 단사라는 것을 본다. 경로 호모토피와 경로류 항목의 (2)의 (ii)에 의해 $0$에서의 $\mathbb{R}$의 닫힌 연속 경로는 모두 $c_0$과 경로 호모토픽이므로, 기본군 항목의 (4)에 의해 $\pi_1(\mathbb{R}, 0)$의 원소는 하나뿐이다. 따라서 들어올림 대응 항목의 (3)에 의해 $\phi_0$은 단사이다. 또 경로 들어올림 항목의 (4)에 의해 $0$에서 시작하는 $c_1$의 들어올림은 $c_0$이므로 $\phi_0([c_1]) = 0$이다.

**1.** $[0, 1]$에서 $\mathbb{R}$로 가는 포함함수는 [[subspace-and-continuity|부분공간 위상과 연속]]의 (1)의 (i)에 의해 연속이고, 상수함수는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이다. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)에 의해 실숫값 연속함수의 합과 곱은 연속이므로, $\lambda(s) = 2 \cdot s + (-3) \cdot s \cdot s$인 $\lambda$는 연속이다. 원 항목의 (1)의 (i)에 의해 $e$는 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $\delta = e \circ \lambda$는 연속이다. $\lambda(0) = 0$, $\lambda(1) = 2 - 3 = -1$이므로 원 항목의 (1)의 (ii)에 의해
$$
\begin{gathered}
\delta(0) = e(0) = 1, \\
\delta(1) = e(-1) = e(0) = 1
\end{gathered}
$$
이다. 따라서 $\delta$는 $1$에서의 닫힌 연속 경로이다.

$\lambda$는 연속이고 $e \circ \lambda = \delta$이므로 $\delta$의 들어올림이고, $\lambda(0) = 0$이다. 경로 들어올림 항목의 (1)에 의해 $0$에서 시작하는 $\delta$의 들어올림은 $\lambda$ 하나뿐이므로 $\phi_0([\delta]) = \lambda(1) = -1$이다.

**2.** 원 항목의 (1)의 (i), (ii)에 의해 $e_0$은 $1$에서의 닫힌 연속 경로이므로 $e_0^-$도 그렇고, $s \in [0, 1]$이면 원 항목의 (1)의 (ii)에 의해
$$
e_0^-(s) = e(1 - s) = e(-s)
$$
이다. $s$에서의 값이 $-s$인 함수 $\mu : [0, 1] \to \mathbb{R}$는 1에서와 같은 까닭으로 연속이고, $e \circ \mu = e_0^-$이며 $\mu(0) = 0$이다. 그래서 $\mu$는 $0$에서 시작하는 $e_0^-$의 들어올림이고 $\phi_0([e_0^-]) = \mu(1) = -1$이다.

$\phi_0([\delta]) = -1 = \phi_0([e_0^-])$이고 $\phi_0$이 단사이므로 $[\delta] = [e_0^-]$이다. 기본군 항목의 (3)에 의해 $[e_0^-] = [e_0]^{-1}$이므로 $[\delta] = [e_0]^{-1}$이다.

**3.** 들어올림 대응 항목의 (7)에 의해 $\phi_0([\delta][e_0])$는 $\phi_0([\delta]) = -1$에서 시작하는 $e_0$의 들어올림의 끝점이다. $s$에서의 값이 $s - 1$인 함수 $\sigma : [0, 1] \to \mathbb{R}$는 1에서와 같은 까닭으로 연속이고, 원 항목의 (1)의 (ii)에 의해 $e(\sigma(s)) = e(s) = e_0(s)$이며 $\sigma(0) = -1$이다. 그래서 $\sigma$가 $-1$에서 시작하는 $e_0$의 들어올림이고
$$
\phi_0([\delta][e_0]) = \sigma(1) = 0 = \phi_0([c_1])
$$
이다. $\phi_0$이 단사이므로 $[\delta][e_0] = [c_1]$이고, 기본군 항목의 (3)에 의해 이것은 $\pi_1(\mathbb{T}, 1)$의 항등원이다. 2의 $[\delta] = [e_0]^{-1}$과 맞는다.
:::

:::exercise[고르게 덮인 열린집합 안의 더 작은 열린집합]
$p : Y \to X$가 함수이고, $U$가 $X$의 열린집합이며, $\mathcal{V}$가 $U$ 위의 판의 족이라 하자([[covering-map|피복 사상]]의 정의). $W$가 $X$의 열린집합이고 $W \subseteq U$이면
$$
\mathcal{V}' = \{V \cap p^{-1}(W) : V \in \mathcal{V}\}
$$
로 둔다.

1. $\mathcal{V}'$이 $W$ 위의 판의 족임을 보여라. 따라서 $W$는 $p$에 대하여 고르게 덮여 있다.
2. $p$가 피복 사상이고 $x \in O$인 $X$의 열린집합 $O$가 주어지면, $x \in W$이고 $W \subseteq O$이며 $p$에 대하여 고르게 덮인 $X$의 열린집합 $W$가 있음을 보여라.
:::

:::solution
판의 족의 조건 (a)–(d)와 판의 성질 (1)은 [[covering-map|피복 사상]]의 것이다. 부분공간 위상은 [[subspace-topology|부분공간 위상]]의 것이고, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다. $V \in \mathcal{V}$마다 $A_V = V \cap p^{-1}(W)$로 쓰고, $p$를 $V$로 제한하고 공역을 $U$로 둔 위상동형사상을 $p|_V : V \to U$로 쓴다.

**1.** (a) $V \in \mathcal{V}$라 하자. $W \subseteq U$이고 $W$가 $X$에서 열려 있으므로 부분공간 위상 항목의 (3)의 (i)에 의해 $W$는 $U$에서 열려 있다. $p|_V$는 연속이므로 그 역상 $(p|_V)^{-1}(W) = A_V$는 $V$에서 열려 있다. (a)에 의해 $V$는 $Y$에서 열려 있으므로, 부분공간 위상 항목의 (3)의 (ii)에 의해 $A_V$는 $Y$에서 열려 있다. 여기서 $p$가 연속이라는 것은 쓰지 않았다.

(b) $A_V$, $A_{V'}$이 $\mathcal{V}'$의 서로 다른 두 원소이면 $V \ne V'$이다. (b)에 의해 $V \cap V' = \emptyset$이므로 $A_V \cap A_{V'} \subseteq V \cap V' = \emptyset$이다.

(c) (c)와 $W \subseteq U$에 의해
$$
\begin{aligned}
\bigcup \mathcal{V}' &= \Bigl(\bigcup \mathcal{V}\Bigr) \cap p^{-1}(W) \\
&= p^{-1}(U) \cap p^{-1}(W) \\
&= p^{-1}(W)
\end{aligned}
$$
이다.

(d) $V \in \mathcal{V}$라 하자. 먼저 $p|_V(A_V) = W$이다. $A_V$의 점의 $p$에 의한 값은 $W$에 들고, 거꾸로 $w \in W$이면 $w \in U$이므로 판의 성질 (1)의 (ii)에 의해 $p(y) = w$인 $y \in V$가 있으며 이 $y$는 $A_V$에 든다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (5)를 위상동형사상 $p|_V : V \to U$와 $A_V \subseteq V$에 쓰면, $p$를 $A_V$로 제한하고 공역을 $W$로 둔 함수는 위상동형사상이다. 여기서 $A_V$와 $W$에는 각각 $V$와 $U$의 부분공간 위상을 주었는데, 부분공간 위상 항목의 (4)에 의해 이것은 $Y$와 $X$의 부분공간 위상과 같다.

따라서 $\mathcal{V}'$은 $W$ 위의 판의 족이다. $W = \emptyset$이면 $\mathcal{V}'$은 $\{\emptyset\}$이거나($\mathcal{V} \ne \emptyset$일 때) $\emptyset$이고, 위의 논의는 그대로 성립한다.

**2.** 피복 사상의 정의의 (iii)에 의해 $x \in U$이고 고르게 덮인 열린집합 $U$가 있다. $W = U \cap O$로 두면 $W$는 두 열린집합의 교집합이므로 [[topological-space|위상공간]]의 (2)에 의해 열려 있고, $x \in W$, $W \subseteq O$, $W \subseteq U$이다. 1에 의해 $W$는 고르게 덮여 있다.
:::

:::exercise[피복 사상이 열린집합을 보내는 곳]
$p : Y \to X$가 피복 사상이라 하자([[covering-map|피복 사상]]). 열린 사상과 닫힌 사상은 [[homeomorphism|위상동형사상]]의 것이다.

1. $p$가 열린 사상임을 보여라. 곧 $Y$의 열린집합 $O$마다 $p(O)$가 $X$에서 열려 있다.
2. $\mathbb{N}$에 이산위상을 주고 $\mathbb{R} \times \mathbb{N}$에 곱위상을 주며, $(x, n)$을 $x$로 보내는 사영을 $q : \mathbb{R} \times \mathbb{N} \to \mathbb{R}$라 하자. $q$는 피복 사상이다. $F = \{(1/n, n) : n \in \mathbb{N}\}$이 $\mathbb{R} \times \mathbb{N}$의 닫힌집합이지만 $q(F)$는 $\mathbb{R}$의 닫힌집합이 아님을 보여라. 따라서 피복 사상은 닫힌 사상이 아닐 수 있다.
:::

:::solution
피복 사상, 판의 족과 판의 성질 (1)은 [[covering-map|피복 사상]]의 것이고, 부분공간 위상은 [[subspace-topology|부분공간 위상]]의 것이며, 위상동형사상은 [[homeomorphism|위상동형사상]]의 것이다.

**1.** $O$가 $Y$의 열린집합이고 $x \in p(O)$라 하자. $p(y) = x$인 $y \in O$가 있다. 피복 사상의 정의의 (iii)에 의해 $x \in U$이고 고르게 덮인 열린집합 $U$와 그 위의 판의 족 $\mathcal{V}$가 있다. $y \in p^{-1}(U)$이므로 판의 성질 (1)의 (i)에 의해 $y \in V$인 $V \in \mathcal{V}$가 있다.

$O \cap V$는 $Y$의 두 열린집합의 교집합이므로([[topological-space|위상공간]]의 (2)) $Y$에서 열려 있고, 부분공간 위상 항목의 (3)의 (i)에 의해 $V$에서 열려 있다. $p|_V : V \to U$는 위상동형사상이므로 위상동형사상 항목의 (2)의 (i)에 의해 $p(O \cap V)$는 $U$에서 열려 있고, $U$가 $X$에서 열려 있으므로 부분공간 위상 항목의 (3)의 (ii)에 의해 $X$에서 열려 있다. 또 $x = p(y) \in p(O \cap V) \subseteq p(O)$이다.

그래서 $p(O)$의 모든 점 $x$에 대하여 $x$를 품고 $p(O)$에 포함되는 열린집합이 있고, 위상공간 항목의 (3)의 (b)에서 (a)로 가는 방향에 의해 $p(O)$는 열린집합이다.

**2.** $\mathbb{N} \ne \emptyset$이므로 피복 사상 항목의 (4)에 의해 $q$는 피복 사상이다.

$F$가 닫힌집합이라는 것. $(x, m) \notin F$라 하자. 그러면 $x \ne 1/m$이다. [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (2)에 의해 $\{1/m\}$은 보통 거리에서 닫힌집합이고, [[closed-set|위상공간의 닫힌집합]]의 (6)에 의해 보통 위상에서도 닫혀 있으므로 $\mathbb{R} - \{1/m\}$은 열려 있다. 또 $\{m\}$은 이산위상에서 열려 있다. 그래서 $G = (\mathbb{R} - \{1/m\}) \times \{m\}$은 [[product-topology|두 공간의 곱위상]]의 (4)에 의해 열려 있고 $(x, m) \in G$이다. $G$의 점 $(x', m)$이 $F$에 들려면 $x' = 1/m$이어야 하므로 $G \cap F = \emptyset$이다. 위상공간 항목의 (3)에 의해 $(\mathbb{R} \times \mathbb{N}) - F$는 열린집합이고, 닫힌집합 항목의 정의에 의해 $F$는 닫힌집합이다.

$q(F)$가 닫힌집합이 아니라는 것. $q(F) = \{1/n : n \in \mathbb{N}\}$이고 모든 $n$에서 $1/n > 0$이므로 $0 \notin q(F)$이다. $\mathbb{R} - q(F)$가 열려 있다고 하면, [[standard-topology-on-reals|거리위상의 기저와 실수의 보통 위상]]의 (5)에 의해 $\mathbb{R}$의 보통 위상은 보통 거리의 거리위상이므로, [[open-set-in-metric-space|거리공간의 열린집합과 닫힌집합]]의 정의에 의해 $B(0, r) \subseteq \mathbb{R} - q(F)$인 $r > 0$이 있다. [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $1/n < r$인 자연수 $n$이 있고, $|1/n - 0| < r$이므로 $1/n \in B(0, r)$이지만 $1/n \in q(F)$이다. 이것은 모순이므로 $\mathbb{R} - q(F)$는 열려 있지 않고, 닫힌집합 항목의 정의에 의해 $q(F)$는 닫힌집합이 아니다.
:::

:::exercise[원 위로 가는 함수가 들어올림을 가질 때]
함수 $e : \mathbb{R} \to \mathbb{T}$와 $e_0$은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이고, [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)에 의해 $e$는 피복 사상이다. 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. $Z$는 위상공간이다.

1. 연속함수 $u : Z \to \mathbb{T}$가 $e$를 통한 들어올림 $\tilde u$를 가지면 $u$가 영호모토픽임을 보여라.
2. 항등함수 $i_{\mathbb{T}} : \mathbb{T} \to \mathbb{T}$는 $e$를 통한 들어올림을 갖지 않음을 보여라. 곧 연속함수 $g : \mathbb{T} \to \mathbb{R}$로서 모든 $z \in \mathbb{T}$에서 $e(g(z)) = z$인 것은 없다.
:::

:::solution
들어올림은 [[covering-map|피복 사상]]의 것이고, 호모토피와 영호모토픽은 [[homotopy-of-maps|연속사상의 호모토피]]의 것이다. 아래에서 "원 항목"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 가리키고, 점 $x$의 상수 연속 경로를 $c_x$로 쓴다.

**1.** $Z \times [0, 1]$에는 곱위상을 주고([[product-topology|두 공간의 곱위상]]), 사영을 $p_Z : Z \times [0, 1] \to Z$, $p_I : Z \times [0, 1] \to [0, 1]$로 쓴다. [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i)에 의해 두 사영은 연속이다. $(z, t)$에서의 값이
$$
F(z, t) = e\bigl((1 - t)\,\tilde u(z)\bigr)
$$
인 함수 $F : Z \times [0, 1] \to \mathbb{T}$를 둔다.

$\tilde u \circ p_Z$는 [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 연속이다. $[0, 1]$에서 $\mathbb{R}$로 가는 포함함수는 [[subspace-and-continuity|부분공간 위상과 연속]]의 (1)의 (i)에 의해 연속이므로 $p_I$를 실숫값 함수로 보아도 연속이고, 상수함수는 [[continuous-map|위상공간 사이의 연속함수]]의 (2)에 의해 연속이다. [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (3)에 의해 $(z, t)$를 $\bigl(1 + (-1) \cdot t\bigr) \cdot \tilde u(z)$로 보내는 함수는 연속이고, 원 항목의 (1)의 (i)에 의해 $e$가 연속이므로 $F$는 연속이다. $z \in Z$이면
$$
\begin{gathered}
F(z, 0) = e(\tilde u(z)) = u(z), \\
F(z, 1) = e(0) = 1
\end{gathered}
$$
이다. 그래서 $F$는 $u$에서 모든 값이 $1$인 상수함수 $Z \to \mathbb{T}$로의 호모토피이고, $u$는 영호모토픽이다. $Z = \emptyset$이어도 같다.

**2.** 그런 $g$가 있다고 하자. $g$는 $i_{\mathbb{T}}$의 들어올림이므로 1에 의해 $i_{\mathbb{T}}$는 영호모토픽이다. $1 \in \mathbb{T}$이므로 $\mathbb{T} \ne \emptyset$이고, [[contractible-space|축약가능한 공간]]의 정의에 의해 $\mathbb{T}$는 축약가능하다. 그 항목의 (2)에 의해 $\mathbb{T}$는 단일연결 공간이고, [[simply-connected-space|단일연결 공간]]의 정의의 (ii)에 의해 $\pi_1(\mathbb{T}, 1)$의 원소는 하나뿐이다.

한편 원 항목의 (1)의 (i), (ii)에 의해 $e_0$은 $1$에서의 닫힌 연속 경로이다. [[path-connected-subsets-of-reals|실수의 경로연결 부분집합]]의 (3)을 $x = 0$, $y = 1$에 쓰면 $s$에서의 값이 $s$인 함수 $\sigma : [0, 1] \to \mathbb{R}$는 연속 경로이고, $e \circ \sigma = e_0$, $\sigma(0) = 0$이다. [[path-lifting|경로 들어올림]]의 (1)에 의해 $\sigma$가 $0$에서 시작하는 $e_0$의 들어올림이므로, [[lifting-correspondence|들어올림 대응]]의 $\phi_0$에 대하여 $\phi_0([e_0]) = \sigma(1) = 1$이다. 경로 들어올림 항목의 (4)에 의해 $\phi_0([c_1]) = 0$이다. $\phi_0$은 함수이고 $1 \ne 0$이므로 $[e_0] \ne [c_1]$이고, $\pi_1(\mathbb{T}, 1)$에는 서로 다른 두 원소가 있다. 이것은 모순이므로 그런 $g$는 없다.
:::

:::exercise[원 위의 두 열린 호와 그 합집합]
함수 $e : \mathbb{R} \to \mathbb{T}$, 열린집합 $U_z = \mathbb{T} - \{-z\}$와 열린구간 $V_t$는 [[exponential-covering-of-circle|e 는 피복 사상이다]]의 것이다.

1. $U_1 = \mathbb{T} - \{-1\}$과 $U_{-1} = \mathbb{T} - \{1\}$이 $e$에 대하여 고르게 덮여 있고 $U_1 \cup U_{-1} = \mathbb{T}$임을 보여라.
2. $\mathbb{T}$ 자신은 $e$에 대하여 고르게 덮여 있지 않음을 보여라. 따라서 고르게 덮인 두 열린집합의 합집합은 고르게 덮여 있지 않을 수 있다.
:::

:::solution
고르게 덮여 있다는 것과 판의 족, 판의 성질 (1)은 [[covering-map|피복 사상]]의 것이다. 아래에서 "원 항목"은 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]을 가리킨다.

**1.** [[exponential-covering-of-circle|e 는 피복 사상이다]]의 (1)의 (iii)을 $z = 1$과 $z = -1$에 쓰면, $\{V_s : e(s) = 1\}$은 $U_1$ 위의, $\{V_s : e(s) = -1\}$은 $U_{-1}$ 위의 판의 족이다. 그래서 $U_1$과 $U_{-1}$은 고르게 덮여 있다. $z \in \mathbb{T}$이면 $z \ne -1$이거나 $z = -1$이고, 뒤의 경우 $z \ne 1$이므로 $z \in U_1$이거나 $z \in U_{-1}$이다. 따라서 $U_1 \cup U_{-1} = \mathbb{T}$이다.

**2.** $\mathbb{T}$ 위의 판의 족 $\mathcal{V}$가 있다고 하자. $e^{-1}(\mathbb{T}) = \mathbb{R}$이므로 판의 성질 (1)의 (i)에 의해 $0 \in V$인 $V \in \mathcal{V}$가 있다. (a)에 의해 $V$는 $\mathbb{R}$의 열린집합이고, (d)에 의해 $e$를 $V$로 제한하고 공역을 $\mathbb{T}$로 둔 함수 $e|_V$는 위상동형사상이다.

$V$는 콤팩트이다. $e|_V$의 역함수 $h : \mathbb{T} \to V$는 연속인 전사이고([[homeomorphism|위상동형사상]]의 (3)의 (ii)), 원 항목의 (4)에 의해 $\mathbb{T}$는 콤팩트이므로 [[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1)에 의해 $h(\mathbb{T}) = V$는 $V$의 콤팩트 부분집합, 곧 부분공간 위상을 준 $V$는 콤팩트 공간이다. [[compact-space|열린 덮개와 콤팩트 공간]]의 (4)에 의해 $V$는 $\mathbb{R}$의 콤팩트 부분집합이다.

$\mathbb{R}$은 보통 거리의 거리위상을 준 공간이므로 [[metric-space-is-hausdorff|거리공간은 하우스도르프 공간이다]]의 (1)에 의해 하우스도르프 공간이고, [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합은 닫혀 있다]]의 (2)에 의해 $V$는 $\mathbb{R}$의 닫힌집합이다. $V$는 열린집합이면서 닫힌집합이고 $0 \in V$이므로 $V \ne \emptyset$이며, [[connected-subsets-of-reals|실수의 연결 부분집합]]의 (3)에 의해 $V = \mathbb{R}$이다.

그러면 $e|_V = e$는 단사여야 하는데, 원 항목의 (1)의 (ii)에 의해 $e(0) = e(1)$이고 $0 \ne 1$이다. 이것은 모순이므로 $\mathbb{T}$ 위의 판의 족은 없고, $\mathbb{T}$는 고르게 덮여 있지 않다.
:::
