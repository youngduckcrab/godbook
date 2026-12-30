---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[ℤ₈에 작용하는 원소가 둘인 군]
$G = \{e, \sigma\}$가 원소가 둘인 군이고 $r$이 $1$, $3$, $5$, $7$ 가운데 하나라 하자. 네 수 모두 $r^2 \equiv 1 \pmod 8$이므로 $\sigma a = ra$로 $\mathbb{Z}_8$은 $G$-가군이다. 이것을 $A_r$로 쓰자.

1. $r$마다 $A_r^G$, $\operatorname{Nm}_G(A_r)$, $\operatorname{Ker} \operatorname{Nm}_G$, $I_GA_r$을 구하라.
2. $q \ge 1$인 모든 정수 $q$에서 $|H^q(G, A_r)|$를 구하라.
3. $G$-동형이 아닌데 $1$차부터 모든 차수에서 코호몰로지 군이 동형인 두 가군을 $A_1$, $A_3$, $A_5$, $A_7$ 가운데에서 찾아라.
:::

:::solution
1. [[invariants-and-norm-map|불변원과 노름 사상]]의 (4)에 의해 $A_r^G = \{a : (r - 1)a = [0]\}$, $I_GA_r = \{(r - 1)a : a \in \mathbb{Z}_8\}$이고 $\operatorname{Nm}_G(a) = (1 + r)a$이다. $E = \{[0], [2], [4], [6]\}$, $F = \{[0], [4]\}$, $O = \{[0]\}$으로 두면 다음 표를 얻는다.

   | $r$ | $1$ | $3$ | $5$ | $7$ |
   |---|---|---|---|---|
   | $A_r^G$ | $\mathbb{Z}_8$ | $F$ | $E$ | $F$ |
   | $\operatorname{Nm}_G(A_r)$ | $E$ | $F$ | $E$ | $O$ |
   | $\operatorname{Ker} \operatorname{Nm}_G$ | $F$ | $E$ | $F$ | $\mathbb{Z}_8$ |
   | $I_GA_r$ | $O$ | $E$ | $F$ | $E$ |

2. $\hat{H}^0(G, A_r) = A_r^G/\operatorname{Nm}_G(A_r)$와 $\hat{H}^{-1}(G, A_r) = \operatorname{Ker} \operatorname{Nm}_G/I_GA_r$의 원소는 표에 의해 $r = 1$과 $r = 7$에서 둘씩, $r = 3$과 $r = 5$에서 하나씩이다. [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 (3)의 (ii)와 (iii)에 의해 $q \ge 1$인 모든 $q$에서 $|H^q(G, A_r)|$는 $r = 1, 7$이면 $2$이고 $r = 3, 5$이면 $1$이다.

3. $A_3$과 $A_5$를 잡는다. $1$차부터 두 가군의 코호몰로지 군은 모두 원소가 하나이다. $G$-동형사상은 불변원 전체를 불변원 전체로 옮기는 전단사를 주는데 $|A_3^G| = 2$이고 $|A_5^G| = 4$이므로 두 가군은 $G$-동형이 아니다. ($A_1$과 $A_7$도 된다. 원소가 둘인 군은 모두 동형이고, $|A_1^G| = 8$과 $|A_7^G| = 2$가 다르다.)
:::

:::exercise[위수가 6인 회전과 두 부분군]
$G$가 원소가 $6$개인 순환군이고 $\sigma$가 그 생성원이라 하자. $\sigma$는 $A = \mathbb{Z}^2$에
$$
\sigma(x, y) = (-y,\ x + y)
$$
로 작용한다. $H = \{e, \sigma^3\}$, $K = \{e, \sigma^2, \sigma^4\}$으로 둔다.

1. $\sigma^2$, $\sigma^3$의 작용을 식으로 적고, $\sigma^6$이 항등함수로 작용함을 확인하라.
2. $q \ge 1$인 모든 $q$에서 $H^q(G, A) = \{0\}$임을 보여라.
3. $A$를 $H$-가군으로 본 것과 $K$-가군으로 본 것의 에르브랑 몫을 각각 구하라. $q \ge 1$인 모든 $q$에서 $H^q(G, A) = \{0\}$이면 부분군에서도 그러한가?
:::

:::solution
1. $\sigma^2(x, y) = \sigma(-y, x + y) = (-x - y,\ x)$이고 $\sigma^3(x, y) = \sigma(-x - y, x) = (-x, -y)$이다. 따라서 $\sigma^6$은 부호를 두 번 바꾸므로 항등함수이다.

2. $\sigma(x, y) - (x, y) = (-x - y,\ x)$이다. 이것이 $(0, 0)$이면 $x = 0$, $y = 0$이므로 [[invariants-and-norm-map|불변원과 노름 사상]]의 (4)에 의해 $A^G = \{(0, 0)\}$이다. 또 정수 $s$, $t$가 무엇이든 $x = t$, $y = -s - t$로 두면 $(-x - y, x) = (s, t)$이므로 $I_GA = A$이다. 따라서 $\hat{H}^0(G, A)$와 $\hat{H}^{-1}(G, A)$는 원소가 하나이고, [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 (3)에 의해 $1$차부터 모두 $\{0\}$이다.

3. *$H$.* $\sigma^3$은 부호를 바꾸므로 $A^H = \{(0, 0)\}$이고 $\hat{H}^0(H, A) = \{0\}$이다. $\operatorname{Nm}_H = 0$이고 $I_HA = 2A$이므로 $\hat{H}^{-1}(H, A) = A/2A$의 원소는 $4$개이다. [[herbrand-quotient|에르브랑 몫]]의 (1)에 의해 $h(A) = \frac{1}{4}$이다.

   *$K$.* 1의 식으로 $\sigma^2$의 불변원은 $-x - y = x$, $x = y$인 $(x, y)$이고, 이때 $3x = 0$이므로 $(0, 0)$뿐이다. $\sigma^4(x, y) = \sigma^3(\sigma(x, y)) = (y,\ -x - y)$이므로
   $$
   \begin{aligned}
   &\operatorname{Nm}_K(x, y) \\
   &\quad = (x, y) + (-x - y, x) \\
   &\qquad + (y, -x - y) = (0, 0)
   \end{aligned}
   $$
   이고 $\operatorname{Ker} \operatorname{Nm}_K = A$이다. $I_KA$는 $\sigma^2(x, y) - (x, y) = (-2x - y,\ x - y)$ 전체이다. 두 성분의 차 $(-2x - y) - (x - y) = -3x$는 $3$의 배수이다. 거꾸로 $s - t = 3w$인 정수 $s$, $t$, $w$가 있으면 $x = -w$, $y = -w - t$일 때 $(-2x - y, x - y) = (3w + t, t) = (s, t)$이다. 따라서 $I_KA = \{(s, t) : 3 \mid s - t\}$이고, $(s, t)$를 $[s - t]$로 보내는 전사인 준동형 $A \to \mathbb{Z}_3$의 핵이 $I_KA$이므로 $\hat{H}^{-1}(K, A)$의 원소는 $3$개이다. $h(A) = \frac{1}{3}$이다.

   그렇지 않다. $H^1(H, A)$의 원소는 $4$개, $H^1(K, A)$의 원소는 $3$개이다. $A$를 $G$-가군으로 보면 $h(A) = 1$이므로, 에르브랑 몫은 같은 아벨군에서도 어느 군의 작용으로 보느냐에 따라 달라진다.
:::

:::exercise[값이 정해진 D_σ f = k 풀기]
$G = \{e, \sigma, \sigma^2\}$이 원소가 셋인 순환군이고 $A = \mathbb{Z}_7$에 $\sigma a = 2a$로 작용한다고 하자. $2^3 = 8 \equiv 1 \pmod 7$이므로 이것은 $G$-가군이다. $D_\sigma$와 $p_A$는 [[four-term-sequence-of-a-finite-cyclic-group|유한 순환군의 네 항 완전열]]의 것이다. $c \in \mathbb{Z}_7$에 대하여 $k_c \in M_G(A)$를
$$
\begin{gathered}
k_c(e) = c, \quad k_c(\sigma) = [1], \\
k_c(\sigma^2) = [3]
\end{gathered}
$$
으로 정한다.

1. $D_\sigma f = k_c$인 $f \in M_G(A)$가 있는 $c$를 모두 구하라.
2. 1의 $c$에서 $D_\sigma f = k_c$인 $f$를 모두 구하라.
:::

:::solution
1. 네 항 완전열의 (2)에 의해 $f$가 있는 것은 정확히 $p_A(k_c) = [0]$일 때이다. $p_A(f) = \sum_{x \in G} x^{-1}f(x)$이고([[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (7)), $\sigma^{-1} = \sigma^2$은 $4$를, $(\sigma^2)^{-1} = \sigma$는 $2$를 곱한다. 따라서
   $$
   \begin{aligned}
   p_A(k_c) &= c + 4 \cdot [1] + 2 \cdot [3] \\
   &= c + [3]
   \end{aligned}
   $$
   이고 $c = [4]$일 때만 해가 있다.

2. 네 항 완전열의 (2)의 식으로 $f_0(e) = [0]$인 해는
   $$
   \begin{aligned}
   f_0(\sigma) &= k(\sigma) = [1], \\
   f_0(\sigma^2) &= \sigma k(\sigma) + k(\sigma^2) \\
   &= [2] + [3] = [5]
   \end{aligned}
   $$
   이다($k = k_{[4]}$). 실제로 $e$에서 $f_0(e) - \sigma f_0(\sigma^2) = -[10] = [4]$이다. $D_\sigma f = k$인 것은 정확히 $f - f_0 \in \operatorname{Ker} D_\sigma = \iota_A(A)$일 때이고, $\iota_A(a)$의 $x$에서의 값은 $xa$이다. 따라서 해는 $a \in \mathbb{Z}_7$마다 하나씩
   $$
   \begin{gathered}
   f(e) = a, \quad f(\sigma) = [1] + 2a, \\
   f(\sigma^2) = [5] + 4a
   \end{gathered}
   $$
   이고 모두 $7$개이다.
:::

:::exercise[생성원마다 달라지는 주기성 동형사상]
$G$가 원소가 $5$개인 순환군이고 $\sigma$가 그 생성원이며 $A$가 $G$-가군이라 하자. $\Theta_\sigma$와 $P_\sigma$는 [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 것이다.

1. $k = 1, 2, 3, 4$마다 $\Theta_{\sigma^k} = l_k \cdot \Theta_\sigma$이고 $1 \le l_k \le 4$인 정수 $l_k$를 하나 구하라.
2. $G$가 $A = \mathbb{Z}_5$에 자명하게 작용한다고 하자. $\tau = \sigma^2$일 때 $2$-코사이클 $P_\tau[1]$에 $\Theta_\sigma^{-1}$의 식을 써서 1의 $l_2$를 다시 확인하라.
:::

:::solution
1. 순환군 코호몰로지의 주기성의 (4)에 의해 $\Theta_\sigma(\zeta) = k \cdot \Theta_{\sigma^k}(\zeta)$이다. $l_k$를 $k\,l_k \equiv 1 \pmod 5$가 되게 잡으면 $l_k \cdot \Theta_\sigma(\zeta) = k\,l_k \cdot \Theta_{\sigma^k}(\zeta)$이고, [[group-order-annihilates-cohomology|유한군의 위수는 코호몰로지를 없앤다]]의 (2)에 의해 $5 \cdot \Theta_{\sigma^k}(\zeta) = 0$이므로 오른쪽은 $\Theta_{\sigma^k}(\zeta)$이다. 따라서
   $$
   \begin{gathered}
   l_1 = 1, \quad l_2 = 3, \\
   l_3 = 2, \quad l_4 = 4
   \end{gathered}
   $$
   이다.

2. $\tau^3 = \sigma^6 = \sigma$이다. $0 \le i \le 4$에서 $(P_\tau[1])(\tau^i, \tau^3)$은 $i + 3 \ge 5$, 곧 $i = 2, 3, 4$일 때 $[1]$이고 나머지에서 $[0]$이다. 따라서
   $$
   \begin{aligned}
   &\sum_{x \in G} (P_\tau[1])(x, \sigma) \\
   &\quad = [1] + [1] + [1] = [3]
   \end{aligned}
   $$
   이다. 자명한 작용에서 $\operatorname{Nm}_G(\mathbb{Z}_5) = 5\mathbb{Z}_5 = \{[0]\}$이므로 $\Theta_\sigma^{-1}(\Theta_\tau([1])) = [3]$이고, $\Theta_\tau([1]) = 3 \cdot \Theta_\sigma([1])$이다. $l_2 = 3$과 맞는다.
:::

:::exercise[자명한 가군에서 n으로 나눈 몫과 n이 없애는 원소]
$G$가 원소가 $n$개인 순환군이고 $A$가 자명한 $G$-가군이라 하자. $r \ge 0$이 정수이고, 단사인 군 준동형 $\varphi : \mathbb{Z}^r \to A$가 있어 $A/\varphi(\mathbb{Z}^r)$이 유한집합이라 하자. $\mathbb{Z}^0 = \{0\}$으로 읽는다.

1. $h(A)$가 정해지고 $h(A) = n^r$임을 보여라.
2. $T_n(A) = \{a \in A : n \cdot a = 0\}$이라 하면 $|A/nA| = n^r\,|T_n(A)|$임을 보여라.
3. $A = \mathbb{Z}^2 \oplus \mathbb{Z}_{12}$이고 $n = 8$일 때 양변을 직접 계산하여 2를 확인하라.
:::

:::solution
1. $\mathbb{Z}^r$을 자명한 $G$-가군으로 보면 $h(\mathbb{Z}^r) = n^r$임을 $r$에 관한 귀납법으로 보인다. $r = 0$이면 $\{0\}$은 유한집합이므로 [[herbrand-quotient-of-finite-modules|유한 가군의 에르브랑 몫]]의 (1)에 의해 $h(\{0\}) = 1$이다. $r \ge 1$이면 마지막 좌표를 읽는 함수가 주는 자명한 $G$-가군의 짧은 완전열
   $$
   0 \to \mathbb{Z}^{r-1} \to \mathbb{Z}^r \to \mathbb{Z} \to 0
   $$
   이 있다. 유한 가군의 에르브랑 몫의 (4)의 (i)에 의해 $h(\mathbb{Z}) = n$이므로 [[herbrand-quotient|에르브랑 몫]]의 (4)와 귀납 가정에 의해 $h(\mathbb{Z}^r) = n^{r-1} \cdot n = n^r$이다.

   두 가군의 작용이 자명하므로 $\varphi$는 $G$-준동형이다. $\operatorname{Ker} \varphi = \{0\}$과 $A/\varphi(\mathbb{Z}^r)$이 유한집합이므로 유한 가군의 에르브랑 몫의 (2)에 의해 $h(A)$가 정해지고 $h(A) = h(\mathbb{Z}^r) = n^r$이다.

2. [[tate-groups-in-degrees-zero-and-minus-one|0차와 −1차의 테이트 코호몰로지 군]]의 (3)의 (ii)에 의해 $\hat{H}^0(G, A) = A/nA$이고 $\hat{H}^{-1}(G, A) \cong T_n(A)$이다. 1에 의해 두 군은 유한집합이고, 에르브랑 몫의 (1)에 의해 $h(A) = |A/nA|/|T_n(A)|$이다. 1의 값을 넣으면 된다.

3. $\varphi(x, y) = ((x, y), [0])$으로 $r = 2$이고 여핵의 원소는 $12$개이다. $\gcd(8, 12) = 4$이므로 $8\mathbb{Z}_{12} = 4\mathbb{Z}_{12} = \{[0], [4], [8]\}$이고 $\mathbb{Z}_{12}/8\mathbb{Z}_{12}$의 원소는 $4$개이다. 따라서 $|A/8A| = 8^2 \cdot 4 = 256$이다. $8 \cdot (x, y, [z]) = 0$인 것은 $x = y = 0$이고 $12 \mid 8z$, 곧 $3 \mid z$일 때이므로 $T_8(A)$의 원소는 $[z] = [0], [3], [6], [9]$의 $4$개이다. $8^2 \cdot 4 = 256$으로 두 변이 같다.
:::

:::exercise[두 연결 준동형을 잇는 주기성]
$G$가 원소가 $m$개인 순환군이고 $\sigma$가 그 생성원이며, $0 \to A \xrightarrow{u} B \xrightarrow{v} C \to 0$이 $G$-가군의 짧은 완전열이라 하자. $\eta_\sigma : H^1(G, C) \to \hat{H}^0(G, A)$는 [[herbrand-quotient|에르브랑 몫]]의 (3)의 것, $\Theta_\sigma : \hat{H}^0(G, A) \to H^2(G, A)$와 $P_\sigma$는 [[periodicity-of-cyclic-group-cohomology|순환군 코호몰로지의 주기성]]의 것, $\delta^1 : H^1(G, C) \to H^2(G, A)$는 [[long-exact-sequence-in-group-cohomology|군 코호몰로지의 긴 완전열]]의 연결 준동형이다.

1. $f \in Z^1(G, C)$이고 $b \in B$가 $v(b) = f(\sigma)$를 만족한다고 하자. $\tilde{f} : G \to B$를 $0 \le i \le m - 1$에서
   $$
   \tilde{f}(\sigma^i) = \sum_{j=0}^{i-1} \sigma^j b
   $$
   로 정하면 $v \circ \tilde{f} = f$임을 보여라.
2. $\Theta_\sigma \circ \eta_\sigma = \delta^1$임을 보여라.
3. $k \ge 0$이고 $\sigma^k$도 $G$의 생성원이면 2에 의해 $\Theta_{\sigma^k} \circ \eta_{\sigma^k} = \Theta_\sigma \circ \eta_\sigma$이다. 이것을 두 항목의 생성원을 바꾸는 식만으로 다시 보여라.
:::

:::solution
1. $v$는 $G$-준동형이므로 $v(\tilde{f}(\sigma^i)) = \sum_{j=0}^{i-1} \sigma^j f(\sigma)$이다. [[crossed-homomorphism|교차 준동형]]의 (1)에 의해 이것은 $f(\sigma^i)$이다.

2. $0 \le i, l \le m - 1$이라 하자. $\sigma^i \tilde{f}(\sigma^l) = \sum_{j=i}^{i+l-1} \sigma^j b$이므로
   $$
   \tilde{f}(\sigma^i) + \sigma^i\tilde{f}(\sigma^l) = \sum_{j=0}^{i+l-1} \sigma^j b
   $$
   이다. $i + l < m$이면 이것은 $\tilde{f}(\sigma^{i+l})$이므로 $(d^1\tilde{f})(\sigma^i, \sigma^l) = 0$이다. $i + l \ge m$이면 $\sigma^{i+l} = \sigma^{i+l-m}$이고 $0 \le i + l - m \le m - 1$이므로
   $$
   \begin{aligned}
   &(d^1\tilde{f})(\sigma^i, \sigma^l) \\
   &\quad = \sum_{j=i+l-m}^{i+l-1} \sigma^j b = \operatorname{Nm}_G(b)
   \end{aligned}
   $$
   이다. 지수가 잇따른 $m$개이므로 $\sigma^j$가 $G$의 원소를 한 번씩 지나기 때문이다.

   에르브랑 몫의 (3)의 (i)에 의해 $u(a) = \operatorname{Nm}_G(b)$인 $a \in A$가 있고 $\eta_\sigma([f]) = a + \operatorname{Nm}_G(A)$이다. $u$가 단사인 $G$-준동형이고 $\operatorname{Nm}_G(b) \in B^G$이므로 $a \in A^G$이다. 그러면 $P_\sigma a$는 $i + l \ge m$에서 $a$, $i + l < m$에서 $0$이므로 $u \circ P_\sigma a = d^1\tilde{f}$이다. 긴 완전열의 (2)에 의해 $\delta^1[f] = [P_\sigma a]$이고, 주기성의 (3)의 (i)에 의해 이것은 $\Theta_\sigma(a + \operatorname{Nm}_G(A)) = \Theta_\sigma(\eta_\sigma([f]))$이다.

3. 에르브랑 몫의 (3)의 (iii)에 의해 $\eta_{\sigma^k} = k \cdot \eta_\sigma$이고, 주기성의 (4)에 의해 $\Theta_\sigma = k \cdot \Theta_{\sigma^k}$이다. $\Theta_{\sigma^k}$가 준동형이므로 모든 $\xi \in H^1(G, C)$에서
   $$
   \begin{aligned}
   \Theta_{\sigma^k}(\eta_{\sigma^k}(\xi)) &= \Theta_{\sigma^k}(k \cdot \eta_\sigma(\xi)) \\
   &= k \cdot \Theta_{\sigma^k}(\eta_\sigma(\xi)) \\
   &= \Theta_\sigma(\eta_\sigma(\xi))
   \end{aligned}
   $$
   이다. 한쪽에서 곱해진 $k$를 다른 쪽이 받아 준다.
:::

:::exercise[에르브랑 몫이 1인 두 가군]
$G$가 원소가 $m$개인 순환군이고 $m \ge 2$라 하자. $\mathbb{Z}$를 자명한 $G$-가군으로 보고 $M = M_G(\mathbb{Z})$, $B = \mathbb{Z} \oplus \mathbb{Z}^{\uparrow}$로 둔다. $\mathbb{Z}^{\uparrow} = M/\iota_{\mathbb{Z}}(\mathbb{Z})$와 $\pi_{\mathbb{Z}} : M \to \mathbb{Z}^{\uparrow}$는 [[dimension-shifting|차원 이동]]의 것이다.

1. $\varphi(f) = (p_{\mathbb{Z}}(f), \pi_{\mathbb{Z}}(f))$로 정한 $\varphi : M \to B$는 단사인 $G$-준동형이고 $B/\varphi(M)$의 원소는 $m$개임을 보여라. $h(B)$는 얼마인가?
2. $q \ge 1$인 모든 $q$에서 $|H^q(G, B)|$와 $|H^q(G, M)|$을 구하라.
3. $h(A) = 1$인 $G$-가군 $A$에서는 언제나 $H^1(G, A) = \{0\}$인가? 핵과 여핵이 유한한 $G$-준동형 $A \to A'$이 있으면 $H^1(G, A)$와 $H^1(G, A')$의 원소의 개수는 같은가?
:::

:::solution
1. [[coinduced-module-of-functions|함수로 만든 쌍대유도 가군]]의 (7)에 의해 $p_{\mathbb{Z}}$는 전사인 $G$-준동형이고 $p_{\mathbb{Z}}(\iota_{\mathbb{Z}}(a)) = ma$이다. $\pi_{\mathbb{Z}}$도 $G$-준동형이므로 $\varphi$는 $G$-준동형이다. $\varphi(f) = 0$이면 $\pi_{\mathbb{Z}}(f) = 0$에서 $f = \iota_{\mathbb{Z}}(a)$인 정수 $a$가 있고 $ma = 0$이므로 $a = 0$, $f = 0$이다. 곧 $\varphi$는 단사이다.

   $c$를 $(c, 0) + \varphi(M)$으로 보내는 준동형 $\mathbb{Z} \to B/\varphi(M)$을 보자. $(c, \pi_{\mathbb{Z}}(g)) \in B$에서 $\varphi(g)$를 빼면 둘째 성분이 $0$이 되므로 이 준동형은 전사이다. $(c, 0) = \varphi(f)$이면 $f = \iota_{\mathbb{Z}}(a)$이고 $c = ma$이다. 거꾸로 $(ma, 0) = \varphi(\iota_{\mathbb{Z}}(a))$이다. 따라서 핵은 $m\mathbb{Z}$이고 $B/\varphi(M) \cong \mathbb{Z}/m\mathbb{Z}$의 원소는 $m$개이다.

   [[herbrand-quotient-of-finite-modules|유한 가군의 에르브랑 몫]]의 (3)에 의해 $h(M) = 1$이고, 같은 항목의 (2)에 의해 $h(B) = h(M) = 1$이다.

2. 함수로 만든 쌍대유도 가군의 (3)에 의해 $H^q(G, M) = \{0\}$이고 원소는 하나이다.

   [[cohomology-groups-of-a-group|군의 코호몰로지 군]]의 (6)에 의해 $H^q(G, B) \cong H^q(G, \mathbb{Z}) \oplus H^q(G, \mathbb{Z}^{\uparrow})$이고, 차원 이동의 (2)에 의해 $H^q(G, \mathbb{Z}^{\uparrow}) \cong H^{q+1}(G, \mathbb{Z})$이다. [[cyclic-group-cohomology-examples|유한 순환군의 코호몰로지의 계산]]의 (2)에 의해 $H^q(G, \mathbb{Z})$의 원소는 $q \ge 2$가 짝수이면 $m$개, $q \ge 1$이 홀수이면 하나이다. $q$와 $q + 1$ 가운데 정확히 하나가 짝수이므로 $q \ge 1$인 모든 $q$에서 $|H^q(G, B)| = m$이다.

3. 둘 다 아니다. $h(B) = 1$이지만 $|H^1(G, B)| = m \ge 2$이다. $h(B)$가 $1$이라는 것은 짝수 차수의 군과 홀수 차수의 군의 원소의 개수가 같다는 말일 뿐이다. $\varphi$는 핵의 원소가 하나이고 여핵의 원소가 $m$개인데 $|H^q(G, M)| = 1$과 $|H^q(G, B)| = m$은 $q \ge 1$인 모든 $q$에서 다르다. 유한 가군의 에르브랑 몫의 (2)가 지키는 것은 두 개수의 비뿐이다.
:::
