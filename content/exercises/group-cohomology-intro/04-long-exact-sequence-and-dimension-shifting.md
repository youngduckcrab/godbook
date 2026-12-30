---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-30
---

:::exercise[준동형을 들어 올리는 데 걸리는 것]
$G$가 유한군이고 $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$이 자명한 $G$-가군의 짧은 완전열이라 하자. $f : G \to C$가 군 준동형이다.

1. $\delta^1[f] = 0$인 것은 정확히 $v \circ \tilde{f} = f$인 군 준동형 $\tilde{f} : G \to B$가 있을 때임을 보여라.
2. $u([a]) = [2a]$, $v([b]) = [b]$인 짧은 완전열 $0 \to \mathbb{Z}_2 \to \mathbb{Z}_4 \to \mathbb{Z}_2 \to 0$에서 $\delta^1 : H^1(G, \mathbb{Z}_2) \to H^2(G, \mathbb{Z}_2)$를 생각하자. $G$의 모든 원소의 제곱이 $e$이면 $\delta^1$이 단사임을 보이고, $G$가 원소가 $4$개인 순환군이면 $\delta^1 = 0$임을 보여라.
3. 2의 짧은 완전열에서 $k(g, h) \in \mathbb{Z}_2$를 $f(g) = f(h) = [1]$일 때 $[1]$, 아닐 때 $[0]$으로 정하면 $\delta^1[f] = [k]$임을 보여라.
:::

:::solution
$G$가 유한군이므로 들어올림 조건이 성립한다. [[low-degree-cocycles|낮은 차수의 코사이클]]의 (4)에 의해 자명한 $G$-가군에서 $1$-코사이클은 군 준동형이고 $B^1$은 $\{0\}$이다.

1. [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 (3)에 의해 $\delta^1[f] = 0$인 것은 정확히 $[f] = v_*[\tilde{f}] = [v \circ \tilde{f}]$인 준동형 $\tilde{f} : G \to B$가 있을 때이다. $B^1(G, C) = \{0\}$이므로 $[f] = [v \circ \tilde{f}]$는 $f = v \circ \tilde{f}$와 같다.

2. 모든 원소의 제곱이 $e$이면, 준동형 $\tilde{f} : G \to \mathbb{Z}_4$의 값은 $2 \cdot \tilde{f}(g) = [0]$을 만족하므로 $[0]$이나 $[2]$이고 $v \circ \tilde{f} = 0$이다. 1에 의해 $\delta^1[f] = 0$이면 $f = 0$이다.

   $G$가 $\sigma$가 생성하는 원소가 $4$개인 순환군이면, $f(\sigma) = [c]$일 때 $\tilde{f}(\sigma^i) = [ci]$로 정한 $\tilde{f} : G \to \mathbb{Z}_4$는 준동형이고 $v \circ \tilde{f} = f$이다. 1에 의해 $\delta^1[f] = 0$이다.

3. $f(g) = [0]$이면 $\tilde{f}(g) = [0]$, $f(g) = [1]$이면 $\tilde{f}(g) = [1]$로 함수 $\tilde{f} : G \to \mathbb{Z}_4$를 정하면 $v \circ \tilde{f} = f$이다. $f(g)$와 $f(h)$ 가운데 하나라도 $[0]$이면 $\tilde{f}(h) - \tilde{f}(gh) + \tilde{f}(g) = [0]$이고, 둘 다 $[1]$이면 $f(gh) = [0]$이므로 이 값은 $[2] = u([1])$이다. 곧 언제나
   $$
   \begin{aligned}
   u(k(g, h)) &= \tilde{f}(h) - \tilde{f}(gh) \\
   &\quad + \tilde{f}(g)
   \end{aligned}
   $$
   이고, 군 코호몰로지의 긴 완전열의 (4)의 (ii)에 의해 $\delta^1[f] = [k]$이다.
:::

:::exercise[위수 3인 순환군의 함수 가군]
$G = \{e, \sigma, \sigma^2\}$가 원소가 $3$개인 순환군이고 $\mathbb{Z}$가 자명한 $G$-가군이라 하자. $m \in M_G(\mathbb{Z})$를 세 값 $(m(e), m(\sigma), m(\sigma^2))$으로 적는다.

1. $F : G \to M_G(\mathbb{Z})$가 교차 준동형이고 $F(\sigma) = (p, q, r)$이면 $p + q + r = 0$임을 보이고, $F = d^0m$인 $m \in M_G(\mathbb{Z})$를 하나 적어라.
2. $\mathbb{Z}^{\uparrow} = M_G(\mathbb{Z})/\iota_{\mathbb{Z}}(\mathbb{Z})$에서 $(m_0, m_1, m_2)$의 잉여류를 $(m_1 - m_0,\ m_2 - m_0)$으로 보내면 $\mathbb{Z}^{\uparrow}$에서 $\mathbb{Z} \oplus \mathbb{Z}$로의 군의 동형사상이 된다. 이 동형사상으로 옮긴 $\sigma$의 작용을 적고, $H^1(G, \mathbb{Z}^{\uparrow})$의 원소의 개수를 구하여라.
3. 2의 개수를 $H^2(G, \mathbb{Z})$의 원소의 개수와 견주어라.
:::

:::solution
$(\sigma m)(x) = m(x\sigma)$이므로 $\sigma(m_0, m_1, m_2) = (m_1, m_2, m_0)$이다.

1. [[first-cohomology-of-a-cyclic-group|순환군의 1차 코호몰로지]]의 (1)에 의해 $\operatorname{Nm}_G(F(\sigma)) = 0$이다. $(p, q, r)$를 세 번 돌린 것의 합은 세 성분이 모두 $p + q + r$이므로 $p + q + r = 0$이다.

   [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (3)에 의해 $m = h^1F$, 곧 $m(x) = F(x)(e)$로 두면 $F = d^0m$이다. $F(e) = 0$이고 $F(\sigma)(e) = p$이며, $F(\sigma^2) = F(\sigma) + \sigma F(\sigma)$이므로 $F(\sigma^2)(e) = p + q$이다. 따라서
   $$
   m = (0,\ p,\ p + q)
   $$
   이다. 실제로 $\sigma m - m = (p,\ q,\ -p - q) = (p, q, r)$이다.

2. $\iota_{\mathbb{Z}}(\mathbb{Z})$는 상수함수 전체이므로 $(m_0, m_1, m_2)$를 $(m_1 - m_0, m_2 - m_0)$으로 보내는 전사 준동형의 핵이다. $(b, c)$에 대응하는 잉여류의 대표 $(0, b, c)$를 $\sigma$로 옮기면 $(b, c, 0)$이므로
   $$
   \sigma(b, c) = (c - b,\ -b)
   $$
   이다. 한 번 더 옮기면 $\sigma^2(b, c) = (-c,\ b - c)$이고 세 원소의 합은 $(0, 0)$이므로 노름 사상의 핵은 전체이다. 또 $\sigma(b, c) - (b, c) = (c - 2b,\ -b - c)$이고 두 성분의 합은 $-3b$이다. 거꾸로 $x + y = 3m$이면 $b = -m$, $c = x - 2m$으로 둘 때 $c - 2b = x$이고 $-b - c = 3m - x = y$이다. 따라서 $(\sigma - 1)$의 상은 $\{(x, y) : 3 \mid x + y\}$이고, 이것으로 나눈 몫은 $x + y$를 $3$으로 나눈 나머지로 정해지므로 $|H^1(G, \mathbb{Z}^{\uparrow})| = 3$이다.

3. [[extensions-of-a-finite-cyclic-group|유한 순환군의 확대]]의 (6)에 의해 $H^2(G, \mathbb{Z}) \cong \mathbb{Z}/3\mathbb{Z}$이고 원소가 $3$개이다. [[dimension-shifting|차원 이동]]의 (2)가 말하는 동형사상 $\delta^1 : H^1(G, \mathbb{Z}^{\uparrow}) \to H^2(G, \mathbb{Z})$와 맞는다.
:::

:::exercise[모든 차수에서 사라지는 가군과 부분군]
$G$가 $\sigma$가 생성하는 무한 순환군이고 $A = \mathbb{Z} \oplus \mathbb{Z}$에
$$
\sigma(a, b) = (2a + b,\ a + b)
$$
로 작용한다고 하자.

1. 모든 정수 $n \ge 0$에서 $H^n(G, A) = \{0\}$임을 보여라.
2. $H = \langle \sigma^2 \rangle$이라 하자. $H^0(H, A) = \{0\}$이고 $H^1(H, A) \cong \mathbb{Z}/5\mathbb{Z}$임을 보여라.
3. $A'$이 유한집합인 $G$-가군이면 $H^0(G, A')$과 $H^1(G, A')$의 원소의 개수가 같음을 보여라.
:::

:::solution
$(x, y)$를 $(x - y,\ 2y - x)$로 보내는 함수가 $\sigma$가 하는 일의 역함수이므로 위의 식은 $A$의 자기동형이고, $G$가 무한 순환군이므로 작용이 정해진다. $H$는 $\sigma^2$이 생성하는 무한 순환군이다([[order-of-a-power|거듭제곱의 위수]]의 (7)).

1. $\sigma(a, b) - (a, b) = (a + b,\ a)$이다. $(x, y) = (a + b, a)$인 $(a, b)$는 $(y, x - y)$ 하나이므로 $\sigma - 1 : A \to A$는 전단사이다. [[cohomology-of-infinite-cyclic-groups|무한 순환군의 코호몰로지]]의 (1)에 의해 $H^0(G, A) \cong \operatorname{Ker}(\sigma - 1) = \{0\}$이고 $H^1(G, A) \cong A/(\sigma - 1)(A) = \{0\}$이다. $n \ge 2$이면 그 항목의 (3)에 의해 $H^n(G, A) = \{0\}$이다.

2. $\sigma$를 두 번 적용하면
   $$
   \begin{aligned}
   \sigma^2(a, b) &= (5a + 3b,\ 3a + 2b), \\
   \sigma^2(a, b) &- (a, b) \\
   &= (4a + 3b,\ 3a + b)
   \end{aligned}
   $$
   이다. $(x, y) = (4a + 3b, 3a + b)$이면 $x - 3y = -5a$이다. 특히 $x = y = 0$이면 $a = 0$, $b = 0$이므로 $\operatorname{Ker}(\sigma^2 - 1) = \{(0, 0)\}$이고 $H^0(H, A) = \{0\}$이다.

   거꾸로 $x - 3y = -5a$인 정수 $a$가 있으면 $b = y - 3a$로 둘 때 $3a + b = y$이고 $4a + 3b = 3y - 5a = x$이다. 따라서 $(\sigma^2 - 1)(A) = \{(x, y) : 5 \mid x - 3y\}$이다. $(x, y)$를 $x - 3y + 5\mathbb{Z}$로 보내는 전사 준동형 $A \to \mathbb{Z}/5\mathbb{Z}$의 핵이 이것이므로, [[first-isomorphism-theorem|제1 동형 정리]]의 (3)과 무한 순환군의 코호몰로지의 (1)에 의해 $H^1(H, A) \cong \mathbb{Z}/5\mathbb{Z}$이다. 곧 모든 차수에서 코호몰로지가 사라지는 가군도 부분군의 가군으로 보면 그렇지 않을 수 있다.

3. $w = \sigma - 1 : A' \to A'$은 유한군의 준동형이다. 제1 동형 정리에 의해 $|A'| = |\operatorname{Ker} w| \cdot |w(A')|$이고, 한편 $|A'| = |A'/w(A')| \cdot |w(A')|$이다. 따라서 $|\operatorname{Ker} w| = |A'/w(A')|$이고, 무한 순환군의 코호몰로지의 (1)에 의해 이것은 $|H^0(G, A')| = |H^1(G, A')|$이라는 뜻이다.
:::

:::exercise[셋 가운데 둘]
$G$가 군이고 $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$이 들어올림 조건을 만족하는 $G$-가군의 짧은 완전열이라 하자. $n \ge 1$인 모든 정수 $n$에서 $H^n(G, D) = \{0\}$인 $G$-가군 $D$를 이 문제에서 비순환 가군이라 부르자(순환군과는 관계없는 이름이다).

1. $A$와 $B$가 비순환이면 $C$도 비순환이고, $A$와 $C$가 비순환이면 $B$도 비순환임을 보여라.
2. $B$와 $C$가 비순환이면 $n \ge 2$에서 $H^n(G, A) = \{0\}$임을 보여라. 이때 $A$가 비순환인 것은 정확히 모든 $c \in C^G$에 대하여 $v(b) = c$인 $b \in B^G$가 있을 때임을 보여라.
3. $B$와 $C$가 비순환이지만 $A$는 비순환이 아닌 예를 무한 순환군에서 찾아라.
:::

:::solution
[[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 (3)을 쓴다. 완전열에서 양옆의 두 군이 원소가 하나이면 가운데 군도 원소가 하나이다.

1. $n \ge 1$이라 하자. $A$와 $B$가 비순환이면 $H^n(G, B) \to H^n(G, C) \to H^{n+1}(G, A)$의 양 끝이 $\{0\}$이므로 $H^n(G, C) = \{0\}$이다. $A$와 $C$가 비순환이면 $H^n(G, A) \to H^n(G, B) \to H^n(G, C)$의 양 끝이 $\{0\}$이므로 $H^n(G, B) = \{0\}$이다.

2. $n \ge 2$이면 $n - 1 \ge 1$이므로 $H^{n-1}(G, C) \to H^n(G, A) \to H^n(G, B)$의 양 끝이 $\{0\}$이고 $H^n(G, A) = \{0\}$이다. 따라서 $A$가 비순환인 것은 정확히 $H^1(G, A) = \{0\}$일 때이다. $H^1(G, B) = \{0\}$이므로 $u_* : H^1(G, A) \to H^1(G, B)$의 핵은 $H^1(G, A)$이고, [[low-degree-exact-sequence|불변원과 1차 코호몰로지의 완전열]]의 (3)에 의해
   $$
   H^1(G, A) \cong C^G/v(B^G)
   $$
   이다. 이것이 $\{0\}$인 것은 정확히 $v(B^G) = C^G$일 때이다.

3. $G$가 무한 순환군이고 $A = \mathbb{Z}$가 자명한 $G$-가군이라 하자. [[dimension-shifting|차원 이동]]의 (1)의 짧은 완전열
   $$
   0 \to \mathbb{Z} \to M_G(\mathbb{Z}) \to \mathbb{Z}^{\uparrow} \to 0
   $$
   은 들어올림 조건을 만족한다. [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (3)에 의해 $M_G(\mathbb{Z})$는 비순환이다. $n \ge 1$이면 차원 이동의 (2)와 [[cohomology-of-infinite-cyclic-groups|무한 순환군의 코호몰로지]]의 (3)에 의해 $H^n(G, \mathbb{Z}^{\uparrow}) \cong H^{n+1}(G, \mathbb{Z}) = \{0\}$이므로 $\mathbb{Z}^{\uparrow}$도 비순환이다. 그런데 무한 순환군의 코호몰로지의 (4)에 의해 $H^1(G, \mathbb{Z}) \cong \mathbb{Z}$이므로 $\mathbb{Z}$는 비순환이 아니다.
:::

:::exercise[점을 옮기는 군의 함수 가군]
$G$가 유한군이고 유한집합 $X$에 작용하며, $x_0 \in X$이고 모든 $x \in X$에 대하여 $x = g \cdot x_0$인 $g \in G$가 있다고 하자. $H$를 $x_0$의 안정자라 하고, $X$에서 $\mathbb{Z}$로의 함수 전체 $W$를 $(gm)(x) = m(g^{-1} \cdot x)$인 작용으로 $G$-가군으로 보자. $\mathbb{Z}$는 자명한 $H$-가군으로 본다.

1. $m \in W$를 $g \in G$에서의 값이 $m(g^{-1} \cdot x_0)$인 함수로 보내면 $G$-동형사상 $W \to \operatorname{Coind}_H^G(\mathbb{Z})$가 됨을 보여라.
2. $H^1(G, W) = \{0\}$이고 $|H^2(G, W)| = |H/\langle \operatorname{Comm}(H) \rangle|$임을 보여라.
3. $X = \{1, 2, 3, 4\}$일 때 $G = S_4$, $G = A_4$, 그리고 $i$, $(1\ 2)(3\ 4)$, $(1\ 3)(2\ 4)$, $(1\ 4)(2\ 3)$의 네 치환으로 된 군 $G$에 대하여 $|H^2(G, W)|$를 각각 구하여라.
:::

:::solution
1. $m \in W$에 대응하는 함수를 $\Phi(m) : G \to \mathbb{Z}$라 하자. $h \in H$이면 $h^{-1} \cdot x_0 = x_0$이므로
   $$
   \begin{aligned}
   &\Phi(m)(hg) \\
   &\quad = m(g^{-1}h^{-1} \cdot x_0) \\
   &\quad = m(g^{-1} \cdot x_0) \\
   &\quad = \Phi(m)(g)
   \end{aligned}
   $$
   이고, $\mathbb{Z}$가 자명한 $H$-가군이므로 $\Phi(m) \in \operatorname{Coind}_H^G(\mathbb{Z})$이다. $\Phi$는 덧셈을 지킨다. $k \in G$이면
   $$
   \begin{aligned}
   \Phi(km)(g) &= (km)(g^{-1} \cdot x_0) \\
   &= m\bigl((gk)^{-1} \cdot x_0\bigr) \\
   &= \Phi(m)(gk) \\
   &= \bigl(k\,\Phi(m)\bigr)(g)
   \end{aligned}
   $$
   이므로 $\Phi$는 $G$-준동형이다.

   $X$의 모든 점이 $g^{-1} \cdot x_0$ 꼴이므로 $\Phi(m) = 0$이면 $m = 0$이다. 곧 $\Phi$는 단사이다. $F \in \operatorname{Coind}_H^G(\mathbb{Z})$라 하자. $g^{-1} \cdot x_0 = g'^{-1} \cdot x_0$이면 $g'g^{-1} \in H$이므로 $F(g') = F((g'g^{-1})g) = F(g)$이다. 따라서 $m(g^{-1} \cdot x_0) = F(g)$인 함수 $m : X \to \mathbb{Z}$가 있고 $\Phi(m) = F$이다. 곧 $\Phi$는 전사이다.

2. 1과 [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (4), 그리고 $H$의 지표가 유한하므로 쓸 수 있는 [[shapiro-lemma|샤피로 보조정리]]의 (5)의 (i)에 의해 모든 정수 $n$에서
   $$
   \begin{aligned}
   &H^n(G, W) \\
   &\quad \cong H^n(G, \operatorname{Coind}_H^G(\mathbb{Z})) \\
   &\quad \cong H^n(H, \mathbb{Z})
   \end{aligned}
   $$
   이다. 유한군 $H$에 [[cohomology-with-integer-coefficients|유한군의 정수 계수 코호몰로지]]의 (2)와 (5)를 쓰면 구하는 결과이다.

3. 세 군은 모두 $X$의 모든 점을 $x_0 = 4$에서 옮겨 얻는다. 셋째 군의 네 치환이 $4$를 $4$, $3$, $2$, $1$로 보내고, 셋째 군은 앞의 두 군에 포함되기 때문이다.

   $G = S_4$이면 $H$는 $4$를 고정하는 치환 전체이고, $\{1, 2, 3\}$으로 제한하면 $S_3$과 동형이다. [[commutator-subgroups-of-permutation-groups|대칭군과 교대군의 교환자 부분군]]의 (1)에 의해 $S_3$의 교환자 부분군은 원소가 $3$개인 $A_3$이므로 $|H^2(S_4, W)| = 6/3 = 2$이다.

   $G = A_4$이면 $H$는 $4$를 고정하는 짝치환 전체 $\{i, (1\ 2\ 3), (1\ 3\ 2)\}$이다. 아벨군이므로 교환자 부분군은 $\{i\}$이고 $|H^2(A_4, W)| = 3$이다.

   셋째 군에서는 $4$를 고정하는 원소가 $i$뿐이므로 $H = \{i\}$이고 $|H^2(G, W)| = 1$이다. 같은 가군도 작용하는 군을 줄이면 안정자에 따라 $H^2$가 달라진다.
:::

:::exercise[준동형이 주는 확대에서 위수가 유한한 원소]
$G$가 유한군이고 $\chi : G \to \mathbb{Q}/\mathbb{Z}$가 군 준동형이라 하자. $E_\chi = \{(q, g) \in \mathbb{Q} \times G : q + \mathbb{Z} = \chi(g)\}$는 [[cohomology-with-integer-coefficients|유한군의 정수 계수 코호몰로지]]의 (6)의 군이고, $m = |\chi(G)|$로 둔다.

1. $E_\chi$에서 위수가 유한한 원소 전체의 집합을 $T$라 하면 $T = \{(0, g) : g \in \operatorname{Ker} \chi\}$이고 $T$가 $E_\chi$의 정규부분군임을 보여라.
2. $E_\chi/T$가 무한 순환군임을 보이고, $E_\chi$ 안에 $T$의 여부분군이 있음을 보여라.
3. $E_\chi$가 무한 순환군인 것은 정확히 $\chi$가 단사일 때임을 보여라. 이때 $G$는 어떤 군인가?
:::

:::solution
$\rho : E_\chi \to \mathbb{Q}$를 $\rho(q, g) = q$로 정하자. $\rho$는 준동형이다.

1. $N$이 자연수이고 $(q, g)^N = (Nq, g^N)$이 항등원 $(0, e)$이면 $q = 0$이다. 거꾸로 $q = 0$이면 $(0, g)^{|G|} = (0, e)$이다. 따라서 $T = \{(q, g) \in E_\chi : q = 0\} = \operatorname{Ker} \rho$이고, $T$는 정규부분군이다. $(0, g) \in E_\chi$인 것은 정확히 $\chi(g) = 0$일 때이므로 구하는 꼴이다.

2. $\rho$의 상을 $R$라 하면 $R = \{q \in \mathbb{Q} : q + \mathbb{Z} \in \chi(G)\}$이다. $\chi(G)$는 원소가 $m$개인 군이므로 [[order-divides-group-order|원소의 위수와 군의 위수]]의 (2)에 의해 $q \in R$이면 $mq \in \mathbb{Z}$이다. 곧 $\chi(G)$는 $\frac{k}{m} + \mathbb{Z}$($0 \le k \le m - 1$)로 이루어진 원소가 $m$개인 집합에 포함되고, 원소의 개수가 같으므로 이 집합과 같다. 따라서
   $$
   R = \Bigl\{\frac{k}{m} : k \in \mathbb{Z}\Bigr\}
   $$
   이고 이것은 $\frac{1}{m}$이 생성하는 무한 순환군이다. [[first-isomorphism-theorem|제1 동형 정리]]의 (1)에 의해 $E_\chi/T \cong R$이다.

   $\rho(y) = \frac{1}{m}$인 $y \in E_\chi$를 잡자. $\rho(y^k) = \frac{k}{m}$이므로 $y^k \in T$인 것은 $k = 0$일 때뿐이고 $T \cap \langle y \rangle = \{(0, e)\}$이다. $x \in E_\chi$이고 $\rho(x) = \frac{k}{m}$이면 $xy^{-k} \in T$이므로 $x \in T\langle y \rangle$이다. 따라서 $\langle y \rangle$는 $T$의 여부분군이다.

3. $\chi$가 단사이면 1에 의해 $T = \{(0, e)\}$이고, 2의 $y$에 대하여 $E_\chi = \langle y \rangle$이며 $y$의 위수는 무한하다. 곧 $E_\chi$는 무한 순환군이다. 거꾸로 $E_\chi$가 무한 순환군이면 [[order-of-a-power|거듭제곱의 위수]]의 (7)에 의해 위수가 유한한 원소는 항등원뿐이므로 $T = \{(0, e)\}$이고 $\operatorname{Ker} \chi = \{e\}$이다.

   이때 $G$는 $E_\chi$의 준동형 $\pi(q, g) = g$에 의한 상이므로 순환군이다([[homomorphism-kernel-and-image|준동형의 핵과 상]]의 (7)).
:::

:::exercise[중심의 원소와 모든 차수]
$G$가 군이고 $z \in Z(G)$라 하자. $G$-가군 $D$마다 $\zeta_D(d) = zd$로 함수 $\zeta_D : D \to D$를 정한다.

1. $\zeta_D$가 $G$-준동형이고, $w : D \to D'$이 $G$-준동형이면 $w \circ \zeta_D = \zeta_{D'} \circ w$임을 보여라.
2. 모든 정수 $n \ge 0$과 모든 $G$-가군 $D$에서 $(\zeta_D)_* : H^n(G, D) \to H^n(G, D)$가 항등함수임을 [[dimension-shifting|차원 이동]]과 $n$에 대한 귀납법으로 보여라.
3. $A$가 $G$-가군이고 $a$를 $za - a$로 보내는 함수 $A \to A$가 전단사이면 모든 $n \ge 0$에서 $H^n(G, A) = \{0\}$임을 보여라.
4. 모든 $a \in A$에서 $za = -a$이면 모든 $n \ge 0$과 $\xi \in H^n(G, A)$에서 $2 \cdot \xi = 0$임을 보여라. $G$는 무한군이어도 된다.
:::

:::solution
1. $\zeta_D$는 덧셈을 지키고, $zg = gz$이므로 $\zeta_D(gd) = zgd = gzd = g\,\zeta_D(d)$이다. $w$가 $G$-준동형이므로 $w(zd) = z\,w(d)$이다.

2. $n = 0$이면 [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (2)에 의해 $H^0(G, D)$의 원소는 $d \in D^G$에 대한 $[d]$이고 $(\zeta_D)_*[d] = [zd] = [d]$이다.

   $n \ge 0$에서 모든 $G$-가군에 대하여 성립한다고 하고 $D$가 $G$-가군이라 하자. 차원 이동의 (1)의 짧은 완전열
   $$
   0 \to D \to M_G(D) \to D^{\uparrow} \to 0
   $$
   은 들어올림 조건을 만족한다. 1에 의해 $\zeta_D$, $\zeta_{M_G(D)}$, $\zeta_{D^{\uparrow}}$는 이 열의 두 화살표와 교환되는 $G$-준동형이므로, [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 (5)를 $\varphi = i_G$로 쓰면
   $$
   (\zeta_D)_* \circ \delta^n = \delta^n \circ (\zeta_{D^{\uparrow}})_*
   $$
   이다. 귀납 가정에 의해 $(\zeta_{D^{\uparrow}})_*$는 $H^n(G, D^{\uparrow})$의 항등함수이므로 $(\zeta_D)_* \circ \delta^n = \delta^n$이다. 차원 이동의 (2)에 의해 $\delta^n : H^n(G, D^{\uparrow}) \to H^{n+1}(G, D)$는 전사이다. 따라서 $(\zeta_D)_*$는 $H^{n+1}(G, D)$의 항등함수이다.

3. $w = \zeta_A - i_A$, 곧 $w(a) = za - a$로 두면 $w$는 $G$-준동형이고, [[induced-maps-in-group-cohomology|군 코호몰로지의 유도 사상]]의 (3)과 2에 의해 $w_* = (\zeta_A)_* - (i_A)_* = 0$이다. 한편 $w$가 전단사이므로 같은 항목의 (4)에 의해 $w_*$는 동형사상이다. $0$인 동형사상이 있는 군은 원소가 하나이므로 $H^n(G, A) = \{0\}$이다.

4. $\zeta_A$는 $a$를 $(-1) \cdot a$로 보내므로 군 코호몰로지의 유도 사상의 (3)에 의해 $(\zeta_A)_*(\xi) = -\xi$이다. 2에 의해 $-\xi = \xi$이고 $2 \cdot \xi = 0$이다.
:::
