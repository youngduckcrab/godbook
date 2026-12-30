---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[네모 퀴버의 사영표현과 단사표현]
꼭짓점이 $1, 2, 3, 4$이고 화살표가 $a : 1 \to 2$, $b : 2 \to 4$, $c : 1 \to 3$, $d : 3 \to 4$인 퀴버를 $Q$라 하자. 모든 꼭짓점에서 $F$이고 모든 화살표에서 항등함수인 표현을 $V$라 하자.

1. $\mathsf{P}_1, \dots, \mathsf{P}_4$와 $\mathsf{I}_1, \dots, \mathsf{I}_4$의 차원벡터를 구하라.
2. $0 \to \mathsf{P}_4 \to \mathsf{P}_1 \to V \to 0$ 꼴의 짧은 완전열이 있음을 보여라.
3. $\dim_F \operatorname{Hom}_Q(V, \mathsf{S}_4)$와 $\dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_4)$를 구하고, $V$가 사영표현이 아님을 보여라.
:::

:::solution
**1.** [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (1)의 (ii)에 의해 $(\underline{\dim}\,\mathsf{P}_i)_j = |\operatorname{Path}_Q(i, j)|$이고, [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 (2)에 의해 $(\underline{\dim}\,\mathsf{I}_i)_j = |\operatorname{Path}_Q(j, i)|$이다. $1$에서 $4$로 가는 경로는 $ba$, $dc$ 둘이고, 그 밖의 두 꼭짓점 사이의 경로는 많아야 하나이다. 따라서 다음과 같다.

| $i$ | $\underline{\dim}\,\mathsf{P}_i$ | $\underline{\dim}\,\mathsf{I}_i$ |
|---|---|---|
| $1$ | $(1, 1, 1, 2)$ | $(1, 0, 0, 0)$ |
| $2$ | $(0, 1, 0, 1)$ | $(1, 1, 0, 0)$ |
| $3$ | $(0, 0, 1, 1)$ | $(1, 0, 1, 0)$ |
| $4$ | $(0, 0, 0, 1)$ | $(2, 1, 1, 1)$ |

**2.** 퀴버의 사영표현의 (2)의 (i)에 의해 $\varepsilon_1$을 $1 \in V_1$로 보내는 사상 $f : \mathsf{P}_1 \to V$가 있고, $f_j(p) = V_p1 = 1$이다. 모든 $j$로 가는 경로가 $1$에서 있으므로 $f$는 전사이다. $\operatorname{Ker} f$의 차원벡터는 $(1, 1, 1, 2) - (1, 1, 1, 1) = e_4$이고 고리가 없으므로 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (ii)에 의해 $\operatorname{Ker} f \cong \mathsf{S}_4$이다. $4$에서 나가는 화살표가 없으므로 $\mathsf{S}_4 \cong \mathsf{P}_4$이다(퀴버의 사영표현의 (1)의 (iii)). 이 동형사상을 $\operatorname{Ker} f$의 포함 사상과 합성하면 된다.

**3.** 퀴버의 표현과 사상의 (6)의 (iv)에 의해 $\operatorname{Hom}_Q(V, \mathsf{S}_4)$는 $\varphi \circ V_b$와 $\varphi \circ V_d$가 영사상인 $\varphi \in V_4^\vee$ 전체의 공간과 동형이다. $V_b$가 전사이므로 $\varphi = 0$이고 차원은 $0$이다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (1)에서 $V$와 $\mathsf{S}_4$의 차원벡터는 $(1, 1, 1, 1)$과 $e_4$이고, $4$로 들어오는 화살표가 $b$, $d$ 둘이므로
$$
\begin{aligned}
&\dim_F \operatorname{Hom}_Q(V, \mathsf{S}_4) \\
&\quad - \dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_4) \\
&= 1 - 2 = -1
\end{aligned}
$$
이다. 따라서 $\dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_4) = 1$이다. $V$가 사영표현이면 [[subrepresentations-of-projectives-are-projective|사영표현의 부분표현은 사영표현이다]]의 (1)에 의해 이 공간이 $\{0\}$이어야 하므로 $V$는 사영표현이 아니다.
:::

:::exercise[어떤 차원벡터에 사영표현이 있는가]
$Q$가 비순환 퀴버이고 $x \in \mathbb{Z}^{Q_0}$이 $x \ge 0$이라 하자. $k \in Q_0$마다
$$
m_k = x_k - \sum_{\mathsf{t}(a) = k} x_{\mathsf{s}(a)}
$$
로 둔다.

1. 차원벡터가 $x$인 사영표현이 있는 것은 정확히 모든 $k$에서 $m_k \ge 0$일 때임을 보여라.
2. $Q$의 꼭짓점이 $1, 2, 3$이고 화살표가 $1 \to 2$로 둘, $2 \to 3$으로 하나라 하자. $(1, 3, 4)$, $(2, 3, 5)$, $(1, 2, 3)$ 가운데 사영표현의 차원벡터인 것을 고르고, 그 사영표현을 $\mathsf{P}_i$의 직합으로 써라.
3. (2)의 $Q$에서 차원벡터가 $(1, 3, 4)$이지만 사영표현이 아닌 표현을 하나 들어라.
:::

:::solution
**1.** 차원벡터가 $x$인 사영표현 $P$가 있으면 [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (5)의 (ii)에 의해 $P \cong \bigoplus_{i} \mathsf{P}_i^{n_i}$인 정수 $n_i \ge 0$이 있고, [[subrepresentations-of-projectives-are-projective|사영표현의 부분표현은 사영표현이다]]의 (6)의 (ii)에 의해 $n_k = m_k$이다. 따라서 $m_k \ge 0$이다.

거꾸로 모든 $m_k \ge 0$이라 하자. $P = \bigoplus_{i} \mathsf{P}_i^{m_i}$로 두고 $y = \underline{\dim}\,P$라 하면 같은 (6)의 (ii)에 의해 모든 $k$에서
$$
y_k = m_k + \sum_{\mathsf{t}(a) = k} y_{\mathsf{s}(a)}
$$
이고, $x$도 같은 식을 만족한다. [[path-in-a-quiver|퀴버의 경로와 방향 있는 순환]]의 (3)의 (iv)의 나열 $i_1, \dots, i_n$에서는 모든 화살표가 뒤의 꼭짓점에서 앞의 꼭짓점으로 간다. $k = i_n$에서 시작하여 $i_{n-1}, \dots, i_1$의 차례로 보면, $k$로 들어오는 화살표의 시작점은 모두 이미 본 꼭짓점이므로 $y_k = x_k$가 차례로 나온다. 따라서 $y = x$이다.

**2.** $m_1 = x_1$, $m_2 = x_2 - 2x_1$, $m_3 = x_3 - x_2$이다.

- $(1, 3, 4)$: $m = (1, 1, 1)$이므로 $\mathsf{P}_1 \oplus \mathsf{P}_2 \oplus \mathsf{P}_3$이다.
- $(2, 3, 5)$: $m_2 = 3 - 4 = -1$이므로 사영표현의 차원벡터가 아니다.
- $(1, 2, 3)$: $m = (1, 0, 1)$이므로 $\mathsf{P}_1 \oplus \mathsf{P}_3$이다.

$\mathsf{P}_1$, $\mathsf{P}_2$, $\mathsf{P}_3$의 차원벡터가 $(1, 2, 2)$, $(0, 1, 1)$, $(0, 0, 1)$이므로 합이 맞는다.

**3.** $1$, $2$, $3$에서 $F$, $F^3$, $F^4$이고 모든 화살표에서 영사상인 표현을 $V$라 하자. 사영표현이면 (6)의 (ii)에 의해 차원벡터가 같은 $\mathsf{P}_1 \oplus \mathsf{P}_2 \oplus \mathsf{P}_3$과 동형이어야 한다. 그러나 $\mathsf{P}_1$에서 화살표 $a : 1 \to 2$의 사상은 $\varepsilon_1$을 $a \ne 0$으로 보내므로 영사상이 아니고, 동형인 표현에서 영사상인 화살표는 같다. 따라서 $V$는 사영표현이 아니다. (1)은 차원벡터에 대한 조건일 뿐이다.
:::

:::exercise[받침이 겹치지 않는 두 표현의 확대]
$V$, $W$가 퀴버 $Q$의 유한차원 표현이고, $V_i \ne \{0\}$이면서 $W_i \ne \{0\}$인 꼭짓점 $i$가 없다고 하자. $\underline{\dim}\,V = x$, $\underline{\dim}\,W = y$로 쓴다.

1. $\operatorname{Hom}_Q(V, W) = \{0\}$이고
   $$
   \begin{aligned}
   &\dim_F \operatorname{Ext}^1_Q(V, W) \\
   &\quad = \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,y_{\mathsf{t}(a)}
   \end{aligned}
   $$
   임을 보여라.
2. $V$의 $W$에 의한 모든 확대가 갈라지는 것은 정확히 $V_{\mathsf{s}(a)} \ne \{0\}$이고 $W_{\mathsf{t}(a)} \ne \{0\}$인 화살표 $a$가 없을 때임을 보여라.
3. $Q$가 $1 \to 2 \to 3$이고 $V = \mathsf{S}_1 \oplus \mathsf{S}_3$, $W = \mathsf{S}_2^2$일 때 $\operatorname{Ext}^1_Q(V, W)$와 $\operatorname{Ext}^1_Q(W, V)$의 차원을 구하라.
:::

:::solution
**1.** 모든 $i$에서 $V_i$나 $W_i$가 $\{0\}$이므로 $L(V_i, W_i) = \{0\}$이고 $\operatorname{Hom}_Q(V, W) = \{0\}$이다. 또 모든 $i$에서 $x_iy_i = 0$이다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (1)에 의해
$$
\begin{aligned}
&0 - \dim_F \operatorname{Ext}^1_Q(V, W) \\
&\quad = 0 - \sum_{a \in Q_1} x_{\mathsf{s}(a)}\,y_{\mathsf{t}(a)}
\end{aligned}
$$
이다.

**2.** [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 (5)에 의해 모든 확대가 갈라지는 것은 정확히 $\operatorname{Ext}^1_Q(V, W) = \{0\}$일 때이다. (1)의 합은 $0$ 이상인 정수의 합이므로 $0$인 것은 정확히 모든 $a$에서 $x_{\mathsf{s}(a)}y_{\mathsf{t}(a)} = 0$일 때이다.

**3.** $\underline{\dim}\,V = (1, 0, 1)$, $\underline{\dim}\,W = (0, 2, 0)$이다. $V$에서 $W$로는 화살표 $1 \to 2$만 값을 주어 $\dim_F \operatorname{Ext}^1_Q(V, W) = 1 \cdot 2 = 2$이고, $W$에서 $V$로는 화살표 $2 \to 3$만 값을 주어 $\dim_F \operatorname{Ext}^1_Q(W, V) = 2 \cdot 1 = 2$이다.
:::

:::exercise[갈라지지 않으면 자기준동형이 줄어든다]
$\xi : 0 \to W \to E \to V \to 0$이 퀴버 $Q$의 유한차원 표현의 짧은 완전열이고 갈라지지 않는다고 하자.

1. 다음 부등식을 보여라.
   $$
   \begin{aligned}
   &\dim_F \operatorname{Hom}_Q(E, W) \\
   &\quad < \dim_F \operatorname{Hom}_Q(V, W) \\
   &\qquad + \dim_F \operatorname{End}_Q(W)
   \end{aligned}
   $$
2. $\dim_F \operatorname{End}_Q(E) < \dim_F \operatorname{End}_Q(W \oplus V)$임을 보여라.
3. $\dim_F \operatorname{Ext}^1_Q(E, E) < \dim_F \operatorname{Ext}^1_Q(W \oplus V, W \oplus V)$임을 보여라.
:::

:::solution
$h(A, B) = \dim_F \operatorname{Hom}_Q(A, B)$로 쓰자.

**1.** [[six-term-exact-sequence-of-ext|Hom 과 Ext¹ 의 여섯 항 완전열]]의 (2)의 (i)을 $\xi$와 표현 $W$에 쓰면 다음은 완전하다.
$$
\begin{aligned}
0 &\to \operatorname{Hom}_Q(V, W) \\
&\to \operatorname{Hom}_Q(E, W) \\
&\to \operatorname{Hom}_Q(W, W) \\
&\xrightarrow{\delta'} \operatorname{Ext}^1_Q(V, W)
\end{aligned}
$$
따라서 $h(E, W) = h(V, W) + \dim_F \operatorname{Ker} \delta'$이다. (3)의 (iii)에 의해 $\delta'(1_W) = -[\xi]$이고, $\xi$가 갈라지지 않으므로 [[first-extension-space-of-representations|퀴버의 표현의 확대와 Ext¹]]의 (5)에 의해 이것은 $0$이 아니다. 그러므로 $\operatorname{Ker} \delta' \ne \operatorname{End}_Q(W)$이고 $\dim_F \operatorname{Ker} \delta' < h(W, W)$이다.

**2.** 여섯 항 완전열의 (1)의 (i)을 표현 $E$와 $\xi$에 쓰면 $0 \to \operatorname{Hom}_Q(E, W) \to \operatorname{Hom}_Q(E, E) \to \operatorname{Hom}_Q(E, V)$가 완전하므로 $h(E, E) \le h(E, W) + h(E, V)$이다. (2)의 (i)을 표현 $V$에 쓰면 같은 방법으로 $h(E, V) \le h(V, V) + h(W, V)$이다. (1)과 합치면
$$
\begin{aligned}
h(E, E) &< h(V, W) + h(W, W) \\
&\qquad + h(V, V) + h(W, V)
\end{aligned}
$$
이고, 오른쪽은 [[direct-sum-of-quiver-representations|퀴버의 표현의 직합]]의 (4)에 의해 $\dim_F \operatorname{End}_Q(W \oplus V)$이다.

**3.** $E$와 $W \oplus V$는 차원벡터가 같다. [[euler-form-as-hom-minus-ext|Hom 과 Ext¹ 의 차원의 차]]의 (2)에 의해 $\dim_F \operatorname{End}_Q(\cdot) - \dim_F \operatorname{Ext}^1_Q(\cdot, \cdot)$의 값은 차원벡터만으로 정해지므로 두 표현에서 같다. (2)에서 앞의 항이 $E$에서 더 작으므로 뒤의 항도 $E$에서 더 작다.
:::

:::exercise[사영표현 둘로 적은 표현]
$Q$가 비순환 퀴버이고 $0 \to P' \to P'' \to V \to 0$이 유한차원 표현의 짧은 완전열이며, $P'$과 $P''$이 사영표현이라 하자. $P' \cong \bigoplus_{i} \mathsf{P}_i^{m'_i}$, $P'' \cong \bigoplus_{i} \mathsf{P}_i^{m''_i}$라 하고 $k \in Q_0$이라 하자.

1. 다음을 보여라. 따라서 $m''_k - m'_k$는 완전열을 어떻게 잡아도 같다.
   $$
   \begin{aligned}
   &m''_k - m'_k \\
   &\quad = \dim_F \operatorname{Hom}_Q(V, \mathsf{S}_k) \\
   &\qquad - \dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_k)
   \end{aligned}
   $$
2. $m''_k \ge \dim_F \operatorname{Hom}_Q(V, \mathsf{S}_k)$이고 $m'_k \ge \dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_k)$임을 보여라.
3. $Q$가 $1 \to 2 \leftarrow 3$이고 $V$가 모든 꼭짓점에서 $F$, 모든 화살표에서 항등함수인 표현일 때, (2)의 두 부등식이 모든 $k$에서 등호가 되는 완전열을 찾아라.
:::

:::solution
**1.** [[six-term-exact-sequence-of-ext|Hom 과 Ext¹ 의 여섯 항 완전열]]의 (2)의 (i)을 표현 $\mathsf{S}_k$에 쓴다. $P''$이 사영표현이므로 [[subrepresentations-of-projectives-are-projective|사영표현의 부분표현은 사영표현이다]]의 (1)에 의해 $\operatorname{Ext}^1_Q(P'', \mathsf{S}_k) = \{0\}$이고, 다음이 완전하다.
$$
\begin{aligned}
0 &\to \operatorname{Hom}_Q(V, \mathsf{S}_k) \\
&\to \operatorname{Hom}_Q(P'', \mathsf{S}_k) \\
&\xrightarrow{\rho} \operatorname{Hom}_Q(P', \mathsf{S}_k) \\
&\to \operatorname{Ext}^1_Q(V, \mathsf{S}_k) \to 0
\end{aligned}
$$
[[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (5)의 (ii)에 의해 가운데 두 공간의 차원은 $m''_k$, $m'_k$이다. $r = \operatorname{rank} \rho$라 하면 [[rank-nullity-over-a-field|체 위의 차원 정리]]의 (2)의 (i)에 의해
$$
\begin{aligned}
m''_k &= \dim_F \operatorname{Hom}_Q(V, \mathsf{S}_k) + r, \\
m'_k &= r + \dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_k)
\end{aligned}
$$
이다. 두 식을 빼면 된다. 오른쪽은 $V$와 $k$로 정해진다.

**2.** 위의 두 식에서 $r \ge 0$이다. 두 부등식이 등호가 되는 것은 서로 같은 조건 $r = 0$이다.

**3.** $\varphi \in \operatorname{Hom}_Q(V, \mathsf{S}_2)$는 전사인 $V_a$와 합성하여 $0$이 되는 $\varphi_2$로 정해지므로 $0$이고, $1$과 $3$으로 들어오는 화살표는 없다. 따라서 [[representation-of-a-quiver|퀴버의 표현과 사상]]의 (6)의 (iv)에 의해 $\dim_F \operatorname{Hom}_Q(V, \mathsf{S}_k)$는 $k = 1, 2, 3$에서 차례로 $1$, $0$, $1$이다. 그래서 $P'' = \mathsf{P}_1 \oplus \mathsf{P}_3$을 잡는다.

$\varepsilon_1$을 $1 \in V_1$로, $\varepsilon_3$을 $1 \in V_3$으로 보내는 두 사상이 주는 사상 $f : \mathsf{P}_1 \oplus \mathsf{P}_3 \to V$는 $1$과 $3$에서 전사이고, $1$에서 나가는 화살표 $a$에서 $f_2(a) = V_a1 = 1$이므로 $2$에서도 전사이다. $\mathsf{P}_1$, $\mathsf{P}_3$의 차원벡터는 $(1, 1, 0)$, $(0, 1, 1)$이므로 $\operatorname{Ker} f$의 차원벡터는 $(0, 1, 0)$이고, $\operatorname{Ker} f \cong \mathsf{S}_2 \cong \mathsf{P}_2$이다. 따라서 완전열
$$
0 \to \mathsf{P}_2 \to \mathsf{P}_1 \oplus \mathsf{P}_3 \to V \to 0
$$
이 있다. $m'' = (1, 0, 1)$이므로 모든 $k$에서 앞의 부등식이 등호이고, (2)에 의해 뒤의 부등식도 등호이다. 실제로 $m' = (0, 1, 0)$이고, (1)에 의해 $\dim_F \operatorname{Ext}^1_Q(V, \mathsf{S}_2) = 1$이다.
:::

:::exercise[사영표현이면서 단사표현인 직기약 표현]
$Q$가 연결 퀴버이고 비순환 퀴버라 하자. 직기약 표현이면서 사영표현이고 또 단사표현인 유한차원 표현이 있다고 하자.

1. $\mathsf{P}_i \cong \mathsf{I}_j$인 $i, j \in Q_0$이 있고, 모든 $k \in Q_0$에서 $|\operatorname{Path}_Q(i, k)| = |\operatorname{Path}_Q(k, j)|$임을 보여라.
2. $i$에서 $j$로 가는 경로는 하나뿐임을 보여라. 그 경로를 $a_l \cdots a_1$이라 하고($l = 0$이면 $\varepsilon_i$이다) 그 경로가 지나는 꼭짓점을 $v_0 = i, v_1, \dots, v_l = j$라 하자. 어떤 $v_k$에서 나가거나 $v_k$로 들어오는 화살표는 모두 $a_1, \dots, a_l$ 가운데 하나임을 보여라.
3. $Q$는 한 방향인 한 줄 퀴버와 동형임을 보여라. 거꾸로 한 방향인 한 줄 퀴버에는 그런 표현이 있음을 보여라.
:::

:::solution
**1.** [[projective-representations-of-a-quiver|퀴버의 사영표현]]의 (5)의 (iii)과 [[injective-representations-of-a-quiver|퀴버의 단사표현]]의 (5)의 (iii)에 의해 주어진 표현은 어떤 $\mathsf{P}_i$와도, 어떤 $\mathsf{I}_j$와도 동형이다. 동형인 표현은 차원벡터가 같으므로, 퀴버의 사영표현의 (1)의 (ii)와 퀴버의 단사표현의 (2)에서 등식이 나온다.

**2.** $k = i$로 두면 $|\operatorname{Path}_Q(i, j)| = |\operatorname{Path}_Q(i, i)| = 1$이다.

$b$가 $v_k$에서 나가는 화살표이고 $w = \mathsf{t}(b)$라 하자. $i$에서 $v_k$를 지나 $w$로 가는 경로 $b\,a_k \cdots a_1$이 있으므로 (1)에 의해 $w$에서 $j$로 가는 경로 $r$도 있다. 그러면 $r\,b\,a_k \cdots a_1$은 $i$에서 $j$로 가는 경로이므로 $a_l \cdots a_1$과 같다. 그 길이는 $k + 1$ 이상이므로 $k < l$이고, $k + 1$번째 화살표를 견주면 $b = a_{k+1}$이다.

$b$가 $v_k$로 들어오는 화살표이고 $w = \mathsf{s}(b)$라 하자. $w$에서 $v_k$를 지나 $j$로 가는 경로 $a_l \cdots a_{k+1}\,b$가 있으므로 (1)에 의해 $i$에서 $w$로 가는 경로 $r$도 있다. $a_l \cdots a_{k+1}\,b\,r$는 $i$에서 $j$로 가는 경로이므로 $a_l \cdots a_1$과 같고, 끝에서 $l - k + 1$번째 화살표를 견주면 $k \ge 1$이고 $b = a_k$이다.

**3.** $S = \{v_0, \dots, v_l\}$이라 하자. (2)에 의해 한 끝이 $S$에 속하는 화살표는 모두 어떤 $a_k$이고, 그 양 끝은 $v_{k-1}$, $v_k$로 둘 다 $S$에 속한다. 한 끝만 $S$에 속하는 화살표가 없으므로 [[quiver|퀴버]]의 (3)의 (ii)에 의해 $S = Q_0$이고, $Q_1 = \{a_1, \dots, a_l\}$이다. $Q$에는 방향 있는 순환이 없으므로 $v_0, \dots, v_l$은 서로 다르고, 따라서 $a_1, \dots, a_l$도 서로 다르다. $v_k$를 $k + 1$로 보내면 $Q$는 꼭짓점이 $l + 1$개인 한 방향인 한 줄 퀴버와 동형이다.

거꾸로 $Q$가 꼭짓점이 $1, \dots, n$인 한 방향인 한 줄 퀴버라 하자. $\mathsf{P}_1$은 모든 꼭짓점에서 $1$차원이고, $k$에서 나가는 화살표에서 기저인 경로를 기저인 경로로 보내므로 모든 화살표에서 동형사상이다. 퀴버의 단사표현의 (3)에 의해 $\dim_F \operatorname{Hom}_Q(\mathsf{P}_1, \mathsf{I}_n) = \dim_F (\mathsf{P}_1)_n = 1$이므로 $0$이 아닌 사상 $f : \mathsf{P}_1 \to \mathsf{I}_n$이 있고, 그 대응에 의해 $f_n \ne 0$이다. $\operatorname{Ker} f \ne 0$이라면 어떤 $k$에서 $(\operatorname{Ker} f)_k = (\mathsf{P}_1)_k$이고, $k$에서 $n$까지의 화살표를 따라 옮기면 $(\operatorname{Ker} f)_n = (\mathsf{P}_1)_n$이 되어 $f_n \ne 0$에 어긋난다. 따라서 $f$는 단사이다. $\mathsf{I}_n$의 차원벡터도 모든 꼭짓점에서 $1$이므로 [[subrepresentation-and-quotient-representation|퀴버의 부분표현과 몫표현]]의 (5)의 (iii)에 의해 $f$는 동형사상이다. $\mathsf{P}_1 \cong \mathsf{I}_n$은 직기약 표현이고 사영표현이며 단사표현이다.
:::
