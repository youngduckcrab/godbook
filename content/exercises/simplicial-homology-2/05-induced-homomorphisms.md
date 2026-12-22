---
written_by: Claude
status: reviewed
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Example 4.1.4, p.57 (postol.txt:2847–2853)"
    note: "정사각형의 둘레에서 1-사슬이 순환이려면 네 변의 계수가 모두 같아야 한다는 것을 꼭짓점마다 경계의 값을 읽어 보인다. 문제 '일곱 변의 둘레에서 세 변의 둘레로'의 첫 단계가 일곱 변에서 하는 같은 계산이다."
added: 2026-12-22
---

:::exercise[일곱 변의 둘레에서 세 변의 둘레로]
$G$를 꼭짓점이 $1, 2, \dots, 7$이고 변이 $\{1, 2\}, \{2, 3\}, \dots, \{6, 7\}, \{1, 7\}$인 그래프, $K = K(G)$를 그 복합체, $L$을 $\{0, 1, 2\}$ 위의 단체의 둘레라 하자. 계수는 $\mathbb{Z}$이다. $V(K)$에서 $V(L)$로의 두 함수 $g$, $h$를 다음 표로 정한다.

| $i$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|---|---|
| $g(i)$ | $0$ | $1$ | $2$ | $0$ | $1$ | $0$ | $2$ |
| $h(i)$ | $0$ | $1$ | $2$ | $0$ | $1$ | $2$ | $2$ |

1. $g$와 $h$가 $K$에서 $L$로의 단체 사상임을 보이고, $H_1(K; \mathbb{Z})$와 $H_1(L; \mathbb{Z})$를 생성하는 순환을 하나씩 정해 $H_1^{K,L}(X_g)$와 $H_1^{K,L}(X_h)$를 구하라.
2. $X_g$와 $X_h$가 호모토픽하지 않음을 보여라.
3. 모든 정수 $p$에서 $H_p^{K,L}(X_g)$가 동형사상임을 보여라. $X_g$는 위상동형사상인가?
:::

:::solution
**1.** $L$의 단체는 $\{0, 1, 2\}$의 공집합이 아니고 $\{0, 1, 2\}$와 다른 부분집합 전부이다. $K$의 단체는 원소가 $2$개 이하이므로 그 상도 원소가 $2$개 이하이고, 따라서 $L$의 단체이다. 그러므로 $g$와 $h$는 단체 사상이다.

$z = [1, 2] + [2, 3] + \cdots + [6, 7] + [7, 1]$로 두자. 각 꼭짓점은 이 일곱 항 가운데 한 항의 끝점이고 다른 한 항의 시작점이므로 $\partial_1(z) = 0$이다. 거꾸로 $c = a_1[1, 2] + \cdots + a_6[6, 7] + a_7[7, 1]$이 순환이면, $\partial_1(c)$의 $\{i\}$에서의 값이 $2 \le i \le 7$이면 $a_{i-1} - a_i$이므로 $a_1 = a_2 = \cdots = a_7$이고 $c = a_1 z$이다. [[homology-of-a-graph|그래프의 호몰로지]]의 (1)에 의해 $B_1(K; \mathbb{Z}) = \{0\}$이므로, $H_1(K; \mathbb{Z})$의 원소는 정확히 $az + B_1(K; \mathbb{Z})$($a \in \mathbb{Z}$)이고 $a$는 하나로 정해진다.

$L$에서는 $y = [0, 1] + [1, 2] + [2, 0]$이 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 $z_V$이다($V = \{0, 1, 2\}$이면 $z_V = e_{\{1, 2\}} - e_{\{0, 2\}} + e_{\{0, 1\}}$). 그 항목의 (2)의 (i)에 의해 $H_1(L; \mathbb{Z})$의 원소는 정확히 $ay + B_1(L; \mathbb{Z})$이고 $a$는 하나로 정해진다.

[[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 (2)에 의해
$$
\begin{aligned}
(g_\#)_1(z) &= [0, 1] + [1, 2] + [2, 0] \\
&\quad + [0, 1] + [1, 0] \\
&\quad + [0, 2] + [2, 0]
\end{aligned}
$$
이고, $[1, 0] = -[0, 1]$, $[0, 2] = -[2, 0]$이므로 이것은 $y$이다. $h$는 변 $\{6, 7\}$에서 퇴화하므로
$$
\begin{aligned}
(h_\#)_1(z) &= [0, 1] + [1, 2] + [2, 0] \\
&\quad + [0, 1] + [1, 2] \\
&\quad + 0 + [2, 0] = 2y
\end{aligned}
$$
이다. [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (3)의 (i)에 의해 $H_1^{K,L}(X_g)$는 $az$의 류를 $ay$의 류로, $H_1^{K,L}(X_h)$는 $az$의 류를 $2ay$의 류로 보낸다.

**2.** 두 준동형은 $z$의 류를 $y$의 류와 $2y$의 류로 보내고, 이 둘은 다르다. 호모토픽하면 [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 같은 준동형을 유도하므로 $X_g$와 $X_h$는 호모토픽하지 않다.

**3.** $p \notin \{0, 1\}$이면 $K^{(p)} = L^{(p)} = \emptyset$이어서 두 호몰로지가 모두 영가군이고, 영가군 사이의 준동형은 동형사상이다. $p = 1$이면 1에 의해 $az$의 류를 $ay$의 류로 보내는 함수이므로 전단사이다. $p = 0$이면, $K$와 $L$은 연결된 복합체이므로 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (5)에 의해 $H_0(K; \mathbb{Z})$의 원소는 정확히 $ae_{\{1\}}$의 류이고 $H_0(L; \mathbb{Z})$의 원소는 정확히 $ae_{\{0\}}$의 류이며, 두 경우 모두 $a$는 하나로 정해진다. $H_0^{K,L}(X_g)$는 앞의 것을 $ae_{\{g(1)\}} = ae_{\{0\}}$의 류로 보내므로 전단사이다.

그러나 $X_g$는 위상동형사상이 아니다. $g(1) = g(4)$이므로 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (2)의 (ii)에 의해 $X_g(e_{K,1}) = e_{L,0} = X_g(e_{K,4})$이고, $e_{K,1} \ne e_{K,4}$이어서 $X_g$는 단사가 아니다.
:::

:::exercise[두 번 해도 한 번 한 것과 같은 연속함수]
$K$가 단체 복합체이고 $\varphi : X_K \to X_K$가 연속함수이며, $R$는 단위원을 갖는 가환환이다.
1. $\varphi \circ \varphi$가 $\varphi$와 호모토픽하면, 모든 정수 $p$에서 $T = H_p^{K,K}(\varphi)$가 $T \circ T = T$를 만족함을 보여라.
2. $K$가 $\{0, 1, 2\}$ 위의 단체의 둘레이고 $R = \mathbb{Z}$일 때, 1의 가정을 만족하는 $\varphi$에서 $H_1^{K,K}(\varphi)$는 항등함수이거나 영 준동형임을 보이고, 두 경우가 모두 나옴을 보여라.
3. $\varphi \circ \varphi$가 항등함수와 호모토픽하면 2의 $K$에서 $H_1^{K,K}(\varphi)$는 무엇일 수 있는가?
:::

:::solution
**1.** [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (1)에 의해 $H_p^{K,K}(\varphi \circ \varphi) = T \circ T$이고, [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 이것은 $H_p^{K,K}(\varphi) = T$와 같다.

**2.** [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)의 (i)에 의해 $H_1(K; \mathbb{Z})$의 원소는 정확히 $a\xi$($a \in \mathbb{Z}$)이고 $a$는 하나로 정해진다. 여기서 $\xi$는 그 항목의 순환 $z_V$의 류이다. $T(\xi) = d\xi$인 정수 $d$를 잡으면 $T(a\xi) = ad\xi$이고 $T(T(\xi)) = d^2\xi$이다. 1에 의해 $d^2 = d$, 곧 $d(d - 1) = 0$이므로 $d = 0$이거나 $d = 1$이다. $d = 0$이면 $T$는 영 준동형이고 $d = 1$이면 $T$는 항등함수이다.

항등함수 $\varphi$는 $\varphi \circ \varphi = \varphi$이고 $T$는 항등함수이다(연속함수의 합성과 유도하는 준동형의 (2)). 상수함수 $\varphi$도 $\varphi \circ \varphi = \varphi$이고, [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (5)의 (i)에 의해 $T$는 영 준동형이다. $\xi \ne 0$이므로 두 준동형은 서로 다르다.

**3.** 1과 같이 하면 $T \circ T$가 항등함수이므로 $d^2 = 1$이고, $d = 1$이거나 $d = -1$이다. 곧 $T$는 항등함수이거나 모든 원소를 그 $-1$배로 보내는 함수이다. 둘 다 나온다. 항등함수는 앞의 경우이다. $0$과 $1$을 맞바꾸고 $2$를 그대로 두는 단체 사상 $f$는 $f \circ f$가 항등함수이므로 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (4)에 의해 $X_f \circ X_f$도 항등함수이고,
$$
\begin{aligned}
&(f_\#)_1([0, 1] + [1, 2] + [2, 0]) \\
&\quad = [1, 0] + [0, 2] + [2, 1] \\
&\quad = -([0, 1] + [1, 2] + [2, 0])
\end{aligned}
$$
이므로 $T(\xi) = -\xi$이다.
:::

:::exercise[비순환인 복합체를 거치는 함수]
$R$는 단위원을 갖는 가환환이고, $K$, $L$, $M$은 단체 복합체이며 $K \ne \emptyset$이다.
1. $M$이 $R$ 계수로 비순환이고 $\chi : X_K \to X_M$, $\psi : X_M \to X_L$이 연속이면, 모든 정수 $p$에서 $\tilde{H}_p^{K,L}(\psi \circ \chi)$가 영 준동형임을 보여라.
2. $T$를 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 $T$, $P$를 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 $P$라 하자. $\alpha : X_T \to X_P$와 $\beta : X_P \to X_T$가 연속이면 $\beta \circ \alpha$는 항등함수와 호모토픽하지 않음을 보여라.
3. $K$가 $R$ 계수로 비순환이 아니고 $\varphi : X_K \to X_K$가 항등함수와 호모토픽하다고 하자. $L'$이 $K$의 부분 복합체이고 $\varphi$의 모든 값이 $X_K(L')$에 들면, $L'$은 $R$ 계수로 비순환이 아님을 보여라.
:::

:::solution
**1.** $K \ne \emptyset$이므로 $X_K \ne \emptyset$이고, 함수 $\chi$, $\psi$가 있으므로 $M$과 $L$도 빈 복합체가 아니다. [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (1)과 (6)에 의해
$$
\tilde{H}_p^{K,L}(\psi \circ \chi) = \tilde{H}_p^{M,L}(\psi) \circ \tilde{H}_p^{K,M}(\chi)
$$
이다. $M$이 $R$ 계수로 비순환이므로 $\tilde{H}_p(M; R)$는 영가군이고, 영가군을 거치는 합성은 영 준동형이다.

**2.** $R = \mathbb{Z}_3$으로 두자. $\mathbb{Z}_3$에서 $2 \ne 0$이므로 [[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]의 (4)에 의해 $P$는 $\mathbb{Z}_3$ 계수로 비순환이다. 1에 의해 $\tilde{H}_1^{T,T}(\beta \circ \alpha)$는 영 준동형이다. $\beta \circ \alpha$가 항등함수와 호모토픽하면 [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)와 연속함수의 합성과 유도하는 준동형의 (2)에 의해 이것은 $H_1(T; \mathbb{Z}_3)$의 항등함수이기도 하다. 영 준동형이 항등함수이면 $H_1(T; \mathbb{Z}_3)$는 영가군이어야 하는데, [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 (3)의 (ii)에 의해 $H_1(T; \mathbb{Z}_3) \cong \mathbb{Z}_3 \oplus \mathbb{Z}_3$이므로 모순이다.

**3.** $K \ne \emptyset$이므로 $\varphi$의 값이 있고, 따라서 $L' \ne \emptyset$이다. $\iota : V(L') \to V(K)$가 포함 함수이면 [[realization-of-a-simplicial-map|단체 사상의 실현]]의 (6)의 (iii)에 의해 $X_\iota$는 $X_{L'}$에서 $X_K(L')$로의 위상동형사상이다. 그러므로 $\varphi = X_\iota \circ \chi$인 연속함수 $\chi : X_K \to X_{L'}$이 있다. $L'$이 $R$ 계수로 비순환이라 하면 1에 의해 모든 $p$에서 $\tilde{H}_p^{K,K}(\varphi)$는 영 준동형이다. 한편 $\varphi$가 항등함수와 호모토픽하므로 2에서와 같은 까닭으로 이것은 $\tilde{H}_p(K; R)$의 항등함수이다. 따라서 모든 $p$에서 $\tilde{H}_p(K; R)$가 영가군이고 $K$는 $R$ 계수로 비순환이다. 이것은 가정에 어긋난다.
:::

:::exercise[네 그래프의 실현]
꼭짓점이 정수인 네 그래프 $G_1, \dots, G_4$를 다음 변 집합으로 정한다. 꼭짓점은 변에 나타나는 정수 전부이다.
$$
\begin{aligned}
E_1 &= \{\{0,1\}, \{1,2\}, \{0,2\}, \\
&\qquad \{0,3\}, \{3,4\}, \{0,4\}\}, \\
E_2 &= \{\{0,1\}, \{1,2\}, \{2,3\}, \\
&\qquad \{0,3\}, \{0,2\}\}, \\
E_3 &= \{\{0,1\}, \{1,2\}, \{0,2\}, \\
&\qquad \{3,4\}, \{4,5\}, \{3,5\}\}, \\
E_4 &= \{\{0,1\}, \{0,2\}, \{0,3\}, \\
&\qquad \{1,2\}, \{1,3\}, \{2,3\}\}
\end{aligned}
$$
1. 네 그래프에서 꼭짓점의 개수, 변의 개수, 연결 성분의 개수를 세고 $H_1(K(G_i); \mathbb{Z})$의 자유 계수를 구하라.
2. 실현 $X_{K(G_1)}, \dots, X_{K(G_4)}$ 가운데 어느 두 개가 호모토피 동치가 아니라고 말할 수 있는가? 호몰로지만으로는 정해지지 않는 짝은 무엇인가?
3. $H_1$만 보아서는 호모토피 동치가 아님을 알 수 없지만 $H_0$까지 보면 알 수 있는 짝을 모두 찾아라.
:::

:::solution
**1.** 자유 계수는 [[homology-of-a-graph|그래프의 호몰로지]]의 (6)에 의해 변의 개수에서 꼭짓점의 개수를 빼고 연결 성분의 개수를 더한 수이다.

| | 꼭짓점 | 변 | 연결 성분 | $H_1$의 자유 계수 |
|---|---|---|---|---|
| $G_1$ | $5$ | $6$ | $1$ | $2$ |
| $G_2$ | $4$ | $5$ | $1$ | $2$ |
| $G_3$ | $6$ | $6$ | $2$ | $2$ |
| $G_4$ | $4$ | $6$ | $1$ | $3$ |

$G_1$에서는 모든 꼭짓점이 $0$과 인접하고 $G_2$와 $G_4$에서도 그러하므로 셋은 연결 그래프이다. $G_3$에서는 $\{0, 1, 2\}$와 $\{3, 4, 5\}$ 사이에 변이 없고 각각의 안에서는 어느 두 꼭짓점이나 인접하므로 연결 성분이 둘이다.

**2.** [[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]의 (3)의 (i)에 의해 호모토피 동치이면 연결 성분의 개수가 같고 변의 개수에서 꼭짓점의 개수를 뺀 수가 같다. 이 수는 차례로 $1$, $1$, $0$, $2$이다. 그러므로 $G_1$과 $G_2$의 짝을 뺀 다섯 짝은 모두 호모토피 동치가 아니다.

$G_1$과 $G_2$에서는 두 수가 모두 같다. 나아가 그래프의 호몰로지의 (1)과 (4), 그리고 [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (8)에 의해 모든 $R$와 모든 $p$에서 $H_p(K(G_1); R) \cong H_p(K(G_2); R)$이다($p = 0$이면 $R$, $p = 1$이면 $R^2$과 동형이고 나머지는 영가군이다). 그러므로 [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]의 (6)으로는 이 짝이 호모토피 동치인지 아닌지 정해지지 않는다.

**3.** $H_1$의 자유 계수가 같으면서 연결 성분의 개수가 다른 짝이다. $H_1$의 자유 계수가 같은 것은 $G_1$, $G_2$, $G_3$이고 연결 성분의 개수가 다른 것은 $G_3$이 든 짝이므로, 답은 $G_1$과 $G_3$, $G_2$와 $G_3$이다. 이 짝에서 $H_0$은 $R$와 $R^2$이고, $R = \mathbb{Z}$이면 자유 계수가 $1$과 $2$이어서 동형이 아니다.
:::

:::exercise[사영평면 모양에서 그래프로 가는 함수]
$P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것이고, $G$는 꼭짓점이 정수인 그래프이며 $L = K(G)$이다. 계수는 $\mathbb{Z}$이다.
1. $\varphi : X_P \to X_L$이 연속이면, 모든 정수 $p$에서 $\tilde{H}_p^{P,L}(\varphi)$가 영 준동형임을 보여라.
2. 연속함수 $i : X_L \to X_P$와 $\rho : X_P \to X_L$이 있어 $\rho \circ i$가 $X_L$의 항등함수와 호모토픽하면 $G$는 나무임을 보여라.
3. 1에서 $X_P$와 $X_L$의 자리를 바꾼 진술은 거짓이다. 연속함수 $\varphi : X_L \to X_P$ 가운데 $H_1^{L,P}(\varphi)$가 영 준동형이 아닌 예를 들어라.
:::

:::solution
**1.** $p \notin \{0, 1\}$이면 $\tilde{H}_p(L; \mathbb{Z}) = H_p(L; \mathbb{Z})$가 [[homology-of-a-graph|그래프의 호몰로지]]의 (1)에 의해 영가군이다. $p = 0$이면 $P$가 연결된 복합체이므로 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (3)에 의해 $\tilde{H}_0(P; \mathbb{Z})$가 영가군이다. 이 두 경우에 $\tilde{H}_p^{P,L}(\varphi)$는 영 준동형이다.

$p = 1$이라 하고 $T = H_1^{P,L}(\varphi)$로 쓰자. [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 (4)의 (i)에 의해 $H_1(P; \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이므로 모든 $x \in H_1(P; \mathbb{Z})$에서 $2x = 0$이고, $2T(x) = T(2x) = 0$이다. 그래프의 호몰로지의 (4)에 의해 $H_1(L; \mathbb{Z})$는 어떤 정수 $m \ge 0$에 대한 $\mathbb{Z}^m$과 동형이다. $\mathbb{Z}^m$의 원소 $y$가 $2y = 0$이면 모든 성분이 $0$이므로 $y = 0$이다. 따라서 $T(x) = 0$이다.

**2.** $L \ne \emptyset$이므로 [[functoriality-for-continuous-maps|연속함수의 합성과 유도하는 준동형]]의 (1), (2), (6)과 [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해, 모든 정수 $p$에서 $\tilde{H}_p(L; \mathbb{Z})$의 항등함수는
$$
\tilde{H}_p^{L,L}(\rho \circ i) = \tilde{H}_p^{P,L}(\rho) \circ \tilde{H}_p^{L,P}(i)
$$
와 같다. 1을 $\rho$에 쓰면 오른쪽은 영 준동형이므로 $\tilde{H}_p(L; \mathbb{Z})$는 영가군이다. 곧 $L = K(G)$는 $\mathbb{Z}$ 계수로 비순환이고, 그래프의 호몰로지의 (5)에 의해 $G$는 나무이다.

**3.** $G$를 꼭짓점이 $3$, $4$, $5$이고 이 가운데 어느 두 개나 인접한 그래프라 하면 $L$은 $\{3, 4, 5\}$ 위의 단체의 둘레이고 $P$의 부분 복합체이다. $f : L \to P$를 포함 함수가 주는 단체 사상, $\varphi = X_f$라 하자. $u = [3, 5] + [5, 4] + [4, 3]$은 $L$의 $1$-순환이고, [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (3)의 (i)에 의해 $H_1^{L,P}(\varphi)$는 $u$의 류를 $P$에서의 $u$의 류로 보낸다. 이 $u$는 꼭짓점 여섯인 사영평면 모양 복합체의 $u_P$이고, 그 항목의 (3)의 (ii)에서 $r + 2\mathbb{Z}$를 $ru_P$의 류로 보내는 함수가 $\mathbb{Z}/2\mathbb{Z}$에서의 동형사상이므로 $u_P$의 류는 $0$이 아니다.
:::

:::exercise[클라인 병 모양과 쐐기 하나]
$P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것, $N$은 [[klein-bottle-complex|클라인 병 모양 복합체]]의 것, $T$는 [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 것이다. $L$을 $\{0, 6, 7\}$ 위의 단체의 둘레라 하고 $W = P \cup L$로 두자.
1. $W$가 꼭짓점 $0$에서 $P$와 $L$의 쐐기임을 보이고, 모든 정수 $p$와 단위원을 갖는 모든 가환환 $R$에서 $H_p(W; R)$를 구하라.
2. 모든 $p$와 $R$에서 $H_p(W; R) \cong H_p(N; R)$임을 보여라. 여기서 $X_W$와 $X_N$이 호모토피 동치라고 결론을 내릴 수 있는가?
3. $X_W$와 $X_T$는 호모토피 동치가 아님을 $\mathbb{Z}$ 계수로 보이고, $R = \mathbb{Z}_2$로 계산하면 두 복합체의 호몰로지가 모든 차원에서 동형임을 보여라.
:::

:::solution
**1.** $V(P) = \{0, 1, \dots, 5\}$이고 $V(L) = \{0, 6, 7\}$이므로 두 복합체에 함께 드는 단체는 $\{0\}$의 부분집합이고, $\{0\}$은 둘 다에 든다. 곧 $P \cap L = \{\{0\}\}$이므로 $W$는 [[wedge-of-complexes|쐐기]]의 뜻에서 꼭짓점 $0$에서 $P$와 $L$의 쐐기이다.

$P$와 $L$이 연결된 복합체이므로 쐐기의 (3)에 의해 $W$도 그렇고, [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (5)에 의해 $H_0(W; R) \cong R$이다. $p \ge 1$이면 쐐기의 (2)에 의해 $H_p(W; R) \cong H_p(P; R) \oplus H_p(L; R)$이다. [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 (3)과 [[homology-of-simplex-and-its-boundary|단체의 둘레의 호몰로지]]의 (2)에 의해
$$
\begin{aligned}
H_1(W; R) &\cong (R/2R) \oplus R, \\
H_2(W; R) &\cong \{a \in R : 2a = 0\}
\end{aligned}
$$
이고 $p \notin \{0, 1, 2\}$이면 $H_p(W; R)$는 영가군이다.

**2.** [[klein-bottle-complex|클라인 병 모양 복합체]]의 (3)에 의해 $H_0(N; R) \cong R$, $H_1(N; R) \cong R \oplus (R/2R)$, $H_2(N; R) \cong \{a \in R : 2a = 0\}$이고 나머지는 영가군이다. 직합에서 두 자리를 맞바꾸는 함수는 동형사상이므로 모든 $p$에서 1의 것과 동형이다.

이것으로 호모토피 동치라고 결론을 내릴 수는 없다. [[topological-invariance-of-homology|단체 호몰로지의 위상 불변성]]의 (2)는 "호모토피 동치이면 호몰로지가 동형이다"라는 한 방향이고, 그 항목은 거꾸로의 진술을 말하지 않는다. 여기서 말할 수 있는 것은 (6)으로 두 실현을 가를 수 없다는 것뿐이다.

**3.** [[seven-vertex-torus-complex|꼭짓점 일곱인 원환면 모양 복합체]]의 (3)의 (iii)에 의해 $H_2(T; \mathbb{Z}) \cong \mathbb{Z}$이다. 정수 $a$가 $2a = 0$이면 $a = 0$이므로 1에 의해 $H_2(W; \mathbb{Z})$는 영가군이다. 둘은 동형이 아니므로 단체 호몰로지의 위상 불변성의 (6)에 의해 $X_W$와 $X_T$는 호모토피 동치가 아니다.

$R = \mathbb{Z}_2$에서는 모든 $a$에서 $2a = 0$이므로 $2R = \{0\}$이고 $R/2R \cong R$, $\{a \in R : 2a = 0\} = R$이다. 따라서 $W$의 호몰로지는 $p = 0, 1, 2$에서 차례로 $R$, $R \oplus R$, $R$와 동형이고, 꼭짓점 일곱인 원환면 모양 복합체의 (3)에 의해 $T$의 것도 그렇다. 나머지 $p$에서는 둘 다 영가군이다.
:::

:::exercise[계수 하나로는 가를 수 없는 두 함수]
$P$는 [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 것이고, $\varphi : X_P \to X_P$는 모든 값이 $e_{P,0}$인 상수함수, $\psi$는 $X_P$의 항등함수이다.
1. $R = \mathbb{Z}_3$ 계수에서 모든 정수 $p$에 대하여 $H_p^{P,P}(\varphi) = H_p^{P,P}(\psi)$임을 보여라.
2. $\varphi$와 $\psi$가 호모토픽하지 않음을 보여라.
3. "모든 정수 $p$에서 $H_p^{K,L}(\varphi) = H_p^{K,L}(\psi)$이면 $\varphi$는 $\psi$와 호모토픽하다"를 계수 $R$ 하나만 정해 두고 말하면 거짓임을 1과 2에서 읽어라. $P$와 점 복합체 $\{\{0\}\}$은 오일러 지표와 모든 베티 수가 같은가?
:::

:::solution
**1.** $\mathbb{Z}_3$에서 $2 \ne 0$이므로 [[homology-distinguishes-realizations|호몰로지로 실현 구별하기]]의 (4)에 의해 $P$는 $\mathbb{Z}_3$ 계수로 비순환이다. $p \ne 0$이면 $H_p(P; \mathbb{Z}_3)$가 영가군이므로 두 준동형은 모두 영 준동형이다. $p = 0$이면 [[augmentation-and-reduced-homology|첨가 사상과 축약 호몰로지]]의 (4)에 의해 $H_0(P; \mathbb{Z}_3)$의 원소는 모두 $re_{\{0\}}$의 류이다. $H_0^{P,P}(\psi)$는 항등함수이고, $\operatorname{car}_P(e_{P,0}) = \{0\}$이므로 [[induced-homomorphism-of-a-continuous-map|연속함수가 유도하는 준동형]]의 (5)의 (ii)에 의해 $H_0^{P,P}(\varphi)$는 $re_{\{0\}}$의 류를 $\varepsilon^P(re_{\{0\}})\,e_{\{0\}} = re_{\{0\}}$의 류로 보낸다. 둘은 같다.

**2.** 계수를 $\mathbb{Z}$로 바꾸자. 연속함수가 유도하는 준동형의 (5)의 (i)에 의해 $H_1^{P,P}(\varphi)$는 영 준동형이고 $H_1^{P,P}(\psi)$는 $H_1(P; \mathbb{Z})$의 항등함수이다. [[six-vertex-projective-plane-complex|꼭짓점 여섯인 사영평면 모양 복합체]]의 (4)의 (i)에 의해 $H_1(P; \mathbb{Z})$는 영가군이 아니므로 둘은 다르다. [[homotopy-invariance-of-homology|유도하는 준동형의 호모토피 불변성]]의 (2)에 의해 $\varphi$와 $\psi$는 호모토픽하지 않다.

**3.** $K = L = P$, $R = \mathbb{Z}_3$에서 가정은 1에 의해 성립하고 결론은 2에 의해 성립하지 않는다. 그러므로 계수 $\mathbb{Z}_3$ 하나로 말한 그 진술은 거짓이다.

오일러 지표와 베티 수는 모두 같다. 꼭짓점 여섯인 사영평면 모양 복합체의 (1)의 (i)에 의해 $P$의 오일러 지표는 $6 - 15 + 10 = 1$이고 점 복합체의 것도 $1$이다. 그 항목의 (3)과 (4)에서 $H_0(P; \mathbb{Z}) \cong \mathbb{Z}$, $H_1(P; \mathbb{Z}) \cong \mathbb{Z}/2\mathbb{Z}$이고 다른 차원은 영가군이다. $\mathbb{Z}/2\mathbb{Z}$는 모든 원소가 꼬임 원소인 가군이므로 $P$의 베티 수는 차원 $0$에서 $1$이고 나머지 차원에서 $0$이며, 점 복합체의 것과 같다. 그래도 $X_P$는 축약가능하지 않다(호몰로지로 실현 구별하기의 (1)).
:::
