---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[완전 비밀이 되는 열쇠의 분포]
$\mathcal{M} = \{a, b\}$, $\mathcal{K} = \{1, 2, 3, 4\}$, $\mathcal{C} = \{x, y, z\}$이고 결정적인 체계의 암호화가 다음 표와 같다고 하자. 열쇠 $i$의 확률을 $\kappa_i$로 쓴다.

| 열쇠 | $a$의 암호문 | $b$의 암호문 |
|---|---|---|
| $1$ | $x$ | $y$ |
| $2$ | $y$ | $x$ |
| $3$ | $y$ | $z$ |
| $4$ | $z$ | $y$ |

1. 이 체계가 완전 비밀인 것은 정확히 $\kappa_1 = \kappa_2$이고 $\kappa_3 = \kappa_4$일 때임을 보여라. 이때 열쇠가 균등해야 하는가? 암호문은 $\mathcal{C}$에서 균등한가?
2. $\kappa_1 = \frac{1}{2}$, $\kappa_2 = \kappa_3 = \kappa_4 = \frac{1}{6}$일 때 두 암호문의 통계적 거리를 구하여라. 두 원문 가운데 하나를 동전으로 골라 암호화했을 때, 암호문을 보고 어느 원문인지 맞힐 확률은 많아야 얼마인가?
:::

:::solution
각 행의 두 암호문이 서로 다르므로 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (3)에 의해 복호의 정확성을 만족하는 $\operatorname{Dec}$이 있다.

**1.** 암호문의 확률은 다음과 같다.

| 암호문 | $\operatorname{Enc}(K, a)$ | $\operatorname{Enc}(K, b)$ |
|---|---|---|
| $x$ | $\kappa_1$ | $\kappa_2$ |
| $y$ | $\kappa_2 + \kappa_3$ | $\kappa_1 + \kappa_4$ |
| $z$ | $\kappa_4$ | $\kappa_3$ |

[[perfect-secrecy|완전 비밀성]]의 정의에 의해 완전 비밀인 것은 정확히 세 행에서 두 값이 같을 때이다. 첫째 행과 셋째 행에서 $\kappa_1 = \kappa_2$, $\kappa_3 = \kappa_4$이고, 이 두 식이 성립하면 둘째 행의 두 값도 같다.

열쇠는 균등하지 않아도 된다. $0 \le \theta \le \frac{1}{2}$인 $\theta$마다 $\kappa_1 = \kappa_2 = \theta$, $\kappa_3 = \kappa_4 = \frac{1}{2} - \theta$이면 완전 비밀이다. 이때 암호문 $x$, $y$, $z$의 확률은 $\theta$, $\frac{1}{2}$, $\frac{1}{2} - \theta$이고, $y$의 확률이 $\frac{1}{3}$이 아니므로 암호문은 결코 균등하지 않다. [[shannon-theorem-on-perfect-secrecy|섀넌의 정리]]의 (2)는 원문, 열쇠, 암호문의 개수가 모두 같을 때의 진술이므로 이것과 어긋나지 않는다.

**2.** $\operatorname{Enc}(K, a)$가 $x, y, z$일 확률은 $\frac{1}{2}, \frac{1}{3}, \frac{1}{6}$이고 $\operatorname{Enc}(K, b)$가 $x, y, z$일 확률은 $\frac{1}{6}, \frac{2}{3}, \frac{1}{6}$이다. [[statistical-distance|통계적 거리]]의 정의에 의해 거리는
$$
\tfrac{1}{2}\bigl(\tfrac{1}{3} + \tfrac{1}{3} + 0\bigr) = \tfrac{1}{3}
$$
이다. 통계적 거리의 (7)에 의해 맞힐 확률은 많아야 $\frac{1}{2} + \frac{1}{2} \cdot \frac{1}{3} = \frac{2}{3}$이고, 이 확률에 이르는 방법이 있다. 암호문이 $x$나 $z$이면 $a$, $y$이면 $b$라고 답하면 된다. 맞힐 확률은 $\frac{1}{2}\bigl(\frac{1}{2} + \frac{1}{6}\bigr) + \frac{1}{2} \cdot \frac{2}{3} = \frac{2}{3}$이다.
:::

:::exercise[나머지로 만든 숫자]
$N$과 $m$이 자연수이고 $N$을 $m$으로 나눈 나머지를 $r$라 하자. $Z$가 $\{0, 1, \dots, N - 1\}$에서 균등하고 $X$가 $Z$를 $m$으로 나눈 나머지이며, $U$가 $\{0, 1, \dots, m - 1\}$에서 균등하다고 하자.

1. $\operatorname{sd}(X, U) = \dfrac{r(m - r)}{Nm}$임을 보여라.
2. $0$과 $1$의 여덟 글자로 된 단어를 $\{0, \dots, 255\}$의 수로 읽고 $10$으로 나눈 나머지를 십진 숫자로 쓴다. 균등한 숫자와의 거리를 구하여라.
3. 여덟 글자 대신 $t$글자를 쓴다고 하자. $t = 42$이면 거리가 $2^{-40}$ 이하임을 보여라. 서로 독립인 $t$글자 단어 $100$개로 숫자 $100$개를 만들면, 숫자 $100$개의 열과 균등한 열의 거리는 얼마 이하인가?
:::

:::solution
**1.** $N = um + r$이고 $u$는 $0$ 이상인 정수, $0 \le r < m$이다. $\{0, \dots, N - 1\}$에서 나머지가 $j$인 수는 $j < r$이면 $u + 1$개, $j \ge r$이면 $u$개이다. $j < r$에서
$$
\begin{aligned}
\frac{u + 1}{N} - \frac{1}{m} &= \frac{um + m - N}{Nm} \\
&= \frac{m - r}{Nm} > 0
\end{aligned}
$$
이고, $j \ge r$에서
$$
\frac{u}{N} - \frac{1}{m} = \frac{um - N}{Nm} = -\frac{r}{Nm} \le 0
$$
이다. [[statistical-distance|통계적 거리]]의 (1)의 첫째 식에 의해 거리는 앞의 $r$개의 합 $r \cdot \frac{m - r}{Nm}$이다.

**2.** $N = 256$, $m = 10$, $r = 6$이므로 $\frac{6 \cdot 4}{2560} = \frac{3}{320}$이다. $1\%$에 조금 못 미친다.

**3.** $(m - 2r)^2 \ge 0$이므로 $r(m - r) \le \frac{m^2}{4}$이고, 1에 의해 거리는 $\frac{m}{4N}$ 이하이다. $m = 10$, $N = 2^{42}$이면
$$
\frac{10}{4 \cdot 2^{42}} < \frac{4}{2^{42}} = 2^{-40}
$$
이다. 숫자 $100$개는 서로 독립이고 균등한 열의 글자들도 그러하므로, 통계적 거리의 (4)에 의해 두 열의 거리는 $100 \cdot 2^{-40}$ 이하이다.
:::

:::exercise[암호문을 한 번 더 암호화하기]
첫째 체계 $(\operatorname{Enc}_1, \operatorname{Dec}_1)$의 원문의 집합은 $\mathcal{M}$이고 암호문의 집합은 $\mathcal{C}_1$이며, 둘째 체계 $(\operatorname{Enc}_2, \operatorname{Dec}_2)$의 원문의 집합은 $\mathcal{C}_1$이다. 두 체계의 열쇠와 난수 $K_1, W_1, K_2, W_2$를 서로 독립으로 뽑아, 열쇠가 $(k_1, k_2)$, 난수가 $(\omega_1, \omega_2)$일 때 원문 $m$을
$$
\operatorname{Enc}_2\bigl(k_2, \omega_2, \operatorname{Enc}_1(k_1, \omega_1, m)\bigr)
$$
으로 암호화한다.

1. 이것이 대칭 암호 체계임을 보여라.
2. 두 체계 가운데 하나라도 완전 비밀이면 새 체계가 완전 비밀임을 보여라.
3. $n \ge 1$이라 하자. 두 체계가 모두 $\{0, 1\}^n$ 위의 일회용 암호표일 때, $K_1$과 $K_2$를 독립으로 뽑지 않고 $K_1 = K_2$로 두면 어떻게 되는가?
:::

:::solution
**1.** 복호는 $\operatorname{Dec}_1(k_1, \operatorname{Dec}_2(k_2, c))$로 한다. 둘째 체계의 복호의 정확성에 의해 안쪽의 값은 $\operatorname{Enc}_1(k_1, \omega_1, m)$이고, 첫째 체계의 복호의 정확성에 의해 전체의 값은 $m$이다. $(K_1, K_2)$와 $(W_1, W_2)$는 독립이므로 [[symmetric-encryption-scheme|대칭 암호 체계]]의 정의에 맞는다.

**2.** $m \in \mathcal{M}$에 대하여 $X_m = \operatorname{Enc}_1(K_1, W_1, m)$이라 하자. $X_m$은 $(K_2, W_2)$와 독립이다.

둘째 체계가 [[perfect-secrecy|완전 비밀]]이라 하자. 모든 $x \in \mathcal{C}_1$에서 $\operatorname{Enc}_2(K_2, W_2, x)$의 분포가 같으므로 그것을 $\nu$라 한다. 대칭 암호 체계의 (1)의 (ii)를 $X_m$을 고정해 쓰면 $\operatorname{Enc}_2(K_2, W_2, X_m)$의 분포는 $\nu$이고, $m$에 관계없다.

첫째 체계가 완전 비밀이라 하자. $m_0, m_1 \in \mathcal{M}$이면 $X_{m_0}$과 $X_{m_1}$의 분포가 같으므로 [[statistical-distance|통계적 거리]]의 (2)에 의해 거리가 $0$이다. $(K_2, W_2)$는 둘 모두와 독립이므로 통계적 거리의 (3)의 (ii)에 의해 두 새 암호문의 거리도 $0$ 이하이고, 다시 (2)에 의해 분포가 같다.

**3.** 암호문은 $k \oplus (k \oplus m) = m$이다. 원문이 그대로 나가므로 서로 다른 두 원문의 암호문의 거리는 $1$이고, 새 체계는 완전 비밀이 아니다. 2에서 $X_m$과 $(K_2, W_2)$가 독립이라는 것을 두 경우에 모두 썼는데, $K_1 = K_2$이면 이것이 성립하지 않는다.
:::

:::exercise[같은 원문을 두 가지로 암호화하기]
원문의 집합이 $\mathcal{M}$으로 같은 두 대칭 암호 체계가 모두 완전 비밀이라 하자. 원문 $m$ 하나를 두 체계로 암호화한 암호문의 쌍 $(C_1, C_2)$를 보낸다.

1. 두 체계의 열쇠와 난수를 서로 독립으로 뽑으면 $(C_1, C_2)$의 분포가 $m$에 관계없음을 보여라.
2. 두 체계가 유한군 $\Gamma$ 위의 같은 일회용 암호표이고 같은 열쇠를 쓰면 어떤가?
3. $\mathcal{M} = \mathbb{Z}_7$이고 $\operatorname{Enc}_1(k, m) = k + m$, $\operatorname{Enc}_2(k, m) = k + [3]m$이라 하자. $K$가 $\mathbb{Z}_7$에서 균등하면 두 체계가 각각 완전 비밀임을 보이고, 같은 열쇠를 쓰면 $(C_1, C_2)$가 $m$을 정한다는 것을 보여라. $C_1 = [2]$, $C_2 = [5]$이면 $m$은 무엇인가?
:::

:::solution
**1.** $m \in \mathcal{M}$을 정하면 $C_1$과 $C_2$는 독립이므로 $P(C_1 = c, C_2 = c') = P(C_1 = c)\,P(C_2 = c')$이다. 두 체계가 [[perfect-secrecy|완전 비밀]]이므로 오른쪽의 두 인수는 모두 $m$에 관계없다.

**2.** $(C_1, C_2) = (Km, Km)$이다. $c \ne c'$이면 $P(C_1 = c, C_2 = c') = 0$이고, $c = c'$이면 [[one-time-pad|일회용 암호표]]의 (2)에 의해 $P(C_1 = c, C_2 = c) = P(Km = c) = 1/|\Gamma|$이다. 어느 것도 $m$에 관계없다. 같은 암호문을 한 번 더 보낸 것이므로 새로 알려 주는 것이 없다.

**3.** $\mathbb{Z}_7$은 [[integers-modulo-n|법 7의 정수]]의 덧셈군이다. $k$를 정하면 $m$을 $k + m$으로 보내는 함수와 $k + [3]m$으로 보내는 함수는 단사이다. $[3][5] = [1]$이므로 $[3]m$이 $m$을 정하기 때문이다. $K$가 균등하면 일회용 암호표의 (1)에 의해 $K + m$과 $K + [3]m$은 모두 $\mathbb{Z}_7$에서 균등하므로 두 체계는 완전 비밀이다.

같은 열쇠를 쓰면 $C_2 - C_1 = [2]m$이고 $[4][2] = [1]$이므로 $m = [4](C_2 - C_1)$이다. $C_1 = [2]$, $C_2 = [5]$이면 $m = [4][3] = [12] = [5]$이다. 두 암호문이 하나씩은 원문과 독립이어도 쌍은 원문과 독립이 아닐 수 있다.
:::

:::exercise[열쇠 하나로 서로 다른 글자들을 숨기기]
$p$가 소수이고 열쇠 $(a, b)$가 $a \ne [0]$인 $a, b \in \mathbb{Z}_p$의 쌍 전체에서 균등하다고 하자. 글자 $x \in \mathbb{Z}_p$를 $ax + b$로 바꾸고, 글자가 여럿인 글은 같은 열쇠로 한 글자씩 바꾼다.

1. 원문이 서로 다른 두 글자의 쌍 $(x, x')$ 전체이면 완전 비밀임을 보여라.
2. 원문이 두 글자의 쌍 전체 $\mathbb{Z}_p \times \mathbb{Z}_p$이면 완전 비밀이 아님을 보여라.
3. $p \ge 3$이고 원문이 서로 다른 세 글자의 열 전체이면, 완전 비밀인 것은 정확히 $p = 3$일 때임을 보여라.
:::

:::solution
$p$가 소수이므로 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_p$는 체이다. $a \ne [0]$이면 $x$를 $ax + b$로 보내는 함수는 단사이므로, 서로 다른 글자는 서로 다른 글자로 바뀌고 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (3)에 의해 복호할 수 있다. 열쇠는 $p(p - 1)$개이다.

**1.** 암호문의 집합도 서로 다른 두 글자의 쌍 전체로 두면 원문, 열쇠, 암호문이 모두 $p(p - 1)$개이다. $x \ne x'$, $c \ne c'$일 때 $ax + b = c$, $ax' + b = c'$이면
$$
\begin{aligned}
a &= (c - c')(x - x')^{-1}, \\
b &= c - ax
\end{aligned}
$$
이고, 거꾸로 이 $(a, b)$는 두 식을 만족하며 $c \ne c'$이므로 $a \ne [0]$이다. 곧 열쇠가 정확히 하나 있다. 열쇠가 균등하므로 [[shannon-theorem-on-perfect-secrecy|섀넌의 정리]]의 (2)에 의해 완전 비밀이다.

**2.** 원문 $([0], [0])$의 암호문은 언제나 두 글자가 같고, 원문 $([0], [1])$의 암호문은 언제나 두 글자가 다르다. 두 분포가 다르므로 [[perfect-secrecy|완전 비밀]]이 아니다.

**3.** 원문은 $p(p - 1)(p - 2)$개이다. $p > 3$이면 이 수가 열쇠의 수 $p(p - 1)$보다 크므로 섀넌의 정리의 (1)에 의해 완전 비밀이 아니다.

$p = 3$이면 원문은 $6$개이고, 암호문의 집합을 서로 다른 세 글자의 열 $6$개로 두면 열쇠도 $6$개이다. 원문 $(x, x', x'')$과 암호문 $(c, c', c'')$을 정하자. 1에 의해 $x$를 $c$로, $x'$을 $c'$으로 보내는 열쇠가 정확히 하나 있다. 그 열쇠의 함수는 단사이므로 $x''$을 $c$도 $c'$도 아닌 글자로 보내는데, 글자가 셋뿐이므로 그것은 $c''$이다. 따라서 섀넌의 정리의 (2)에 의해 완전 비밀이다.
:::

:::exercise[고르지 않은 열쇠가 치르는 값]
$\Gamma$가 원소가 $N \ge 2$개인 유한군이고 항등원을 $e$라 하자. $K$는 분포가 $\kappa$인 $\Gamma$의 무작위 원소, $U$는 $\Gamma$에서 균등하고, $\operatorname{Enc}(k, m) = km$이다.

1. 다음을 만족하는 $m \in \Gamma$가 있음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{sd}\bigl(\operatorname{Enc}(K, e), \operatorname{Enc}(K, m)\bigr) \\
   &\quad \ge \frac{N}{N - 1}\operatorname{sd}(K, U)
   \end{aligned}
   $$
2. $N = 2$이면 등호가 성립하는 $m$이 있음을 보여라.
3. $K$가 $\Gamma$에서 한 원소를 뺀 $N - 1$개의 원소에서 균등하다고 하자. $m \ne e$인 모든 $m$에서 1의 등호가 성립함을 보여라.
:::

:::solution
**1.** $P(Km = c) = \kappa(cm^{-1})$이다. $c$를 정하고 $m$이 $\Gamma$ 전체를 지나면 $cm^{-1}$도 $\Gamma$의 원소를 한 번씩 지나므로 $\sum_{m} \kappa(cm^{-1}) = 1$이다. [[statistical-distance|통계적 거리]]를 $m$에 대해 더하고 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (iii)과 (7)을 쓰면
$$
\begin{aligned}
&\sum_{m \in \Gamma} \operatorname{sd}(K, Km) \\
&= \frac{1}{2}\sum_{c}\sum_{m} \bigl|\kappa(c) - \kappa(cm^{-1})\bigr| \\
&\ge \frac{1}{2}\sum_{c} \Bigl|\sum_{m}\bigl(\kappa(c) - \kappa(cm^{-1})\bigr)\Bigr| \\
&= \frac{1}{2}\sum_{c} \bigl|N\kappa(c) - 1\bigr| \\
&= N\operatorname{sd}(K, U)
\end{aligned}
$$
이다. $m = e$인 항은 $0$이므로 나머지 $N - 1$개의 항의 합이 $N\operatorname{sd}(K, U)$ 이상이고, 그 가운데 $\frac{N}{N - 1}\operatorname{sd}(K, U)$ 이상인 것이 있다.

**2.** $\Gamma = \{e, g\}$이고 $\kappa(e) = \frac{1}{2} + \theta$, $\kappa(g) = \frac{1}{2} - \theta$라 하자. $\operatorname{sd}(K, U) = |\theta|$이다. $Kg$는 $g$일 확률이 $\frac{1}{2} + \theta$, $e$일 확률이 $\frac{1}{2} - \theta$이므로 $\operatorname{sd}(K, Kg) = 2|\theta| = \frac{2}{1}\operatorname{sd}(K, U)$이다.

**3.** 빠진 원소를 $g_0$이라 하자. 통계적 거리의 (1)의 둘째 식에 의해
$$
\begin{aligned}
\operatorname{sd}(K, U) &= 1 - (N - 1)\cdot\tfrac{1}{N} \\
&= \tfrac{1}{N}
\end{aligned}
$$
이다. $m \ne e$이면 $Km$은 $g_0m \ne g_0$만 빠진 $N - 1$개의 원소에서 균등하다. $K$와 $Km$의 값이 모두 될 수 있는 원소는 $N - 2$개이므로
$$
\begin{aligned}
\operatorname{sd}(K, Km) &= 1 - \tfrac{N - 2}{N - 1} \\
&= \tfrac{1}{N - 1} = \tfrac{N}{N - 1}\cdot\tfrac{1}{N}
\end{aligned}
$$
이다.
:::

:::exercise[짧은 열쇠의 하한에 꼭 맞는 체계]
$\mathcal{M} = \mathcal{C} = \mathbb{Z}_7$이고, 열쇠가 세 원소 $[1], [2], [4]$에서 균등하며 $\operatorname{Enc}(k, m) = m + k$라 하자.

1. $\mathbb{Z}_7$의 $[0]$이 아닌 원소 여섯 개는 모두, 서로 다른 두 열쇠의 차 $k - k'$으로 정확히 한 번씩 나타남을 확인하여라.
2. 서로 다른 모든 $m_0, m_1$에서 $\operatorname{sd}(\operatorname{Enc}(K, m_0), \operatorname{Enc}(K, m_1))$이 같음을 보이고 그 값을 구하여라.
3. $|\mathcal{K}| = 3$, $|\mathcal{M}| = 7$일 때 [[short-keys-and-distinguishable-messages|짧은 열쇠와 구별되는 원문]]의 (1)의 하한을 더 큰 수로 바꿀 수 없음을 보여라.
4. 열쇠를 $[1], [2], [3]$에서 균등하게 뽑으면 2의 값은 어떻게 되는가?
:::

:::solution
$k$를 정하면 $m$을 $m + k$로 보내는 함수는 단사이므로 [[symmetric-encryption-scheme|대칭 암호 체계]]의 (3)에 의해 대칭 암호 체계이다.

**1.** 차는
$$
\begin{gathered}
[2] - [1] = [1],\quad [4] - [2] = [2], \\
[4] - [1] = [3],\quad [1] - [4] = [4], \\
[2] - [4] = [5],\quad [1] - [2] = [6]
\end{gathered}
$$
의 여섯이고, $[0]$이 아닌 원소가 한 번씩 나온다.

**2.** $m_0 \ne m_1$이라 하자. $\operatorname{Enc}(K, m_0)$과 $\operatorname{Enc}(K, m_1)$은 각각 원소 세 개에서 균등하다. 두 분포에서 모두 나오는 암호문은 $m_0 + k = m_1 + k'$, 곧 $k - k' = m_1 - m_0$인 $(k, k')$마다 하나이다. $m_1 - m_0 \ne [0]$이므로 1에 의해 그런 $(k, k')$은 정확히 하나이고, 겹치는 암호문도 하나이다. [[statistical-distance|통계적 거리]]의 (1)의 둘째 식에 의해 거리는 $1 - \frac{1}{3} = \frac{2}{3}$이다.

**3.** 정리의 하한은 $1 - \frac{3 - 1}{7 - 1} = \frac{2}{3}$이다. 이 체계에서는 어떤 두 원문을 골라도 거리가 $\frac{2}{3}$를 넘지 않으므로, 열쇠가 셋이고 원문이 일곱인 모든 체계에서 성립하는 하한은 $\frac{2}{3}$보다 클 수 없다.

**4.** 이번에는 차가 $[1]$인 $(k, k')$이 $([2], [1])$, $([3], [2])$의 둘, 차가 $[2]$인 것이 $([3], [1])$ 하나이고, 차가 $[3]$인 것은 없다. $(k, k')$을 $(k', k)$로 바꾸면 차의 부호가 바뀌므로 $[6]$은 둘, $[5]$는 하나, $[4]$는 없다. 따라서 거리는 $m_1 - m_0$이 $[1], [6]$이면 $\frac{1}{3}$, $[2], [5]$이면 $\frac{2}{3}$, $[3], [4]$이면 $1$이다. 값이 하나로 같지 않고, 가장 잘 구별되는 두 원문의 거리는 $1$로 커진다.
:::
