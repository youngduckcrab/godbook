---
written_by: Claude
status: reviewed
sources:
  - ref: bonanno-game-theory
    loc: "Exercise 5.10, p.209 — 문제 '성분 하나에 따라 달라지는 혼합 내시 균형의 개수'와 같은 종류(성분을 매개변수로 둔 2 × 2 게임의 혼합 내시 균형). 출처는 두 성분을 매개변수로 두고, 주어진 프로필이 균형이 되는 값을 묻는다"
added: 2026-12-23
---

:::exercise[성분 하나에 따라 달라지는 혼합 내시 균형의 개수]
$t$가 실수이고
$$
A = \begin{pmatrix} t & 0 \\ 0 & 1 \end{pmatrix}, \quad B = \begin{pmatrix} 1 & 0 \\ 0 & t \end{pmatrix}
$$
라 하자. 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형을 $t > 0$, $t < 0$, $t = 0$일 때로 나누어 모두 구하라.
:::

:::solution
[[support-enumeration|지지집합으로 균형 구하기]]의 (3)의 네 수는 $\alpha = t$, $\beta = 1$, $\gamma = 1$, $\varepsilon = t$이다.

*$t > 0$일 때.* $\alpha\beta = \gamma\varepsilon = \alpha\gamma = t > 0$이고 $\alpha > 0$이므로 (3)의 (iii)에 의해 혼합 내시 균형은 정확히 셋이다. $(e_1, e_1)$, $(e_2, e_2)$와
$$
\begin{aligned}
y^* &= \Bigl(\frac{t}{1 + t},\ \frac{1}{1 + t}\Bigr), \\
x^* &= \Bigl(\frac{1}{1 + t},\ \frac{t}{1 + t}\Bigr)
\end{aligned}
$$
일 때의 $(y^*, x^*)$이다.

*$t < 0$일 때.* $\alpha\beta = t < 0$이고 $\alpha < 0$, $\varepsilon < 0$이므로 (3)의 (i)에 의해 혼합 내시 균형은 $(e_2, e_1)$ 하나이다. 이때 두 사람의 이득은 모두 $0$이다.

*$t = 0$일 때.* $\alpha = \varepsilon = 0$이므로 (3)을 쓸 수 없고 [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]]의 (1)로 직접 구한다. $Ax = (0, x_2)$이므로 $x_2 > 0$이면 $\operatorname{br}_A(x) = \{2\}$, $x_2 = 0$이면 $\{1, 2\}$이다. $B^T y = (y_1, 0)$이므로 $y_1 > 0$이면 $\operatorname{br}_{B^T}(y) = \{1\}$, $y_1 = 0$이면 $\{1, 2\}$이다. $x_2 > 0$인 혼합 내시 균형에서는 $y = e_2$이고, 이때 $y_1 = 0$이므로 $x$에는 조건이 없다. $x_2 = 0$이면 $x = e_1$이고, $\operatorname{supp} x = \{1\}$은 언제나 $\operatorname{br}_{B^T}(y)$에 들며 $y$에도 조건이 없다. 따라서 혼합 내시 균형은 정확히, $y \in \operatorname{Mix}_2$일 때의 $(y, e_1)$과 $x \in \operatorname{Mix}_2$일 때의 $(e_2, x)$ 전체이고 무한히 많다.
:::

:::exercise[두 이득의 합이 행의 수와 열의 수의 합인 게임]
$A$, $B$가 $m \times n$ 행렬이고, 실수 $r_1, \dots, r_m$과 $c_1, \dots, c_n$이 있어 모든 $i$, $k$에서 $a_{i,k} + b_{i,k} = r_i + c_k$라 하자.

1. $A'$이 $(i, k)$ 성분이 $a_{i,k} - c_k$인 행렬이면, 행렬 $A$, $B$로 적은 게임과 행렬 $A'$, $-A'$으로 적은 게임의 혼합 내시 균형이 같음을 보여라.
2. $(y, x)$와 $(y', x')$이 행렬 $A$, $B$로 적은 게임의 혼합 내시 균형이면 $(y, x')$과 $(y', x)$도 그러함을 보여라.
3. $r_1 = \cdots = r_m$이고 $c_1 = \cdots = c_n$이면 모든 혼합 내시 균형에서 사람 $1$의 이득이 같다. 이 가정을 빼면 그렇지 않을 수 있음을 $1 \times 2$ 행렬로 보여라.
:::

:::solution
**1.** $B$의 $(i, k)$ 성분에서 $r_i$를 빼면
$$
\begin{aligned}
b_{i,k} - r_i &= c_k - a_{i,k} \\
&= -(a_{i,k} - c_k)
\end{aligned}
$$
로 $-A'$의 $(i, k)$ 성분이다. 곧 $A'$은 $A$의 열마다 수를 하나씩 더한 것이고, $-A'$은 $B$의 행마다 수를 하나씩 더한 것이다. [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]]의 (3)을 $\lambda = \mu = 1$로 쓰면 두 게임의 혼합 내시 균형은 같다.

**2.** 1에 의해 $(y, x)$와 $(y', x')$은 행렬 $A'$, $-A'$으로 적은 게임의 혼합 내시 균형이다. [[zero-sum-game-equilibria|영합 게임의 내시 균형]]의 (3)에 의해 $(y, x')$과 $(y', x)$도 그러하고, 다시 1에 의해 처음 게임의 혼합 내시 균형이다.

**3.** $r_1 = \cdots = r_m = r$, $c_1 = \cdots = c_n = c$이면 $b_{i,k} = (r + c) - a_{i,k}$이므로 영합 게임의 내시 균형의 (5)에 의해 모든 혼합 내시 균형에서 사람 $1$의 이득은 $A$가 정하는 행렬 게임의 값이다.

가정을 뺀 예로 $A = \begin{pmatrix} 0 & 1 \end{pmatrix}$, $B = \begin{pmatrix} 0 & 0 \end{pmatrix}$을 보자. $r_1 = 0$, $c_1 = 0$, $c_2 = 1$로 두면 $a_{1,k} + b_{1,k} = r_1 + c_k$이다. 사람 $1$의 전략은 하나뿐이고 사람 $2$의 이득은 늘 $0$이므로 $(e_1, e_1)$과 $(e_1, e_2)$는 모두 혼합 내시 균형인데, 사람 $1$의 이득은 $0$과 $1$로 다르다.
:::

:::exercise[대각행렬로 적은 두 게임]
$n$이 자연수이고 $d_1, \dots, d_n$이 양수이며, $D$가 $(k, k)$ 성분이 $d_k$이고 다른 성분이 모두 $0$인 $n \times n$ 행렬이라 하자.

1. 공집합이 아닌 $J \subseteq \{1, \dots, n\}$마다, 행렬 $D$, $D$로 적은 게임의 혼합 내시 균형 $(y, x)$ 가운데 $\operatorname{supp} x = J$인 것이 정확히 하나임을 보이고, 그것과 그때의 이득을 구하라.
2. 이 게임의 혼합 내시 균형은 모두 몇 개인가? $n = 3$이고 $(d_1, d_2, d_3) = (2, 3, 6)$일 때 각 혼합 내시 균형에서 사람 $1$의 이득을 구하라.
3. 행렬 $D$, $-D$로 적은 게임의 혼합 내시 균형을 모두 구하고 1에서 구한 것과 견주어라.
:::

:::solution
**1.** $x, y \in \operatorname{Mix}_n$이면 $Dx = (d_1x_1, \dots, d_nx_n)$이고 $D^T y = (d_1y_1, \dots, d_ny_n)$이다. $x$에는 양수인 성분이 있으므로 $Dx$의 가장 큰 성분은 양수이고, $\operatorname{br}_D(x) \subseteq \operatorname{supp} x$이다. 같은 까닭으로 $\operatorname{br}_{D^T}(y) \subseteq \operatorname{supp} y$이다.

$(y, x)$가 혼합 내시 균형이고 $\operatorname{supp} x = J$라 하자. [[bimatrix-game|두 행렬로 적은 게임의 균형 판정]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{supp} y &\subseteq \operatorname{br}_D(x) \subseteq \operatorname{supp} x \\
&\subseteq \operatorname{br}_{D^T}(y) \subseteq \operatorname{supp} y
\end{aligned}
$$
이므로 네 집합이 모두 $J$이다. 그래서 $k \in J$에서 $d_kx_k$가 모두 같은 수 $v$이고, $k \notin J$이면 $x_k = 0$이다. $x_k = \frac{v}{d_k}$의 합이 $1$이므로
$$
v = \frac{1}{\sum_{k \in J} \frac{1}{d_k}}
$$
이고 $x$는 하나로 정해진다. 같은 계산으로 $y = x$이다. 거꾸로 이렇게 정한 $x$에 대하여 $\operatorname{supp} x = \operatorname{br}_D(x) = J$이고 $D^T = D$이므로 $(x, x)$는 혼합 내시 균형이다. 두 행렬로 적은 게임의 균형 판정의 (2)에 의해 두 사람의 이득은 모두 $v$이다.

**2.** 1에 의해 공집합이 아닌 $J$의 개수와 같으므로 $2^n - 1$개이다. $n = 3$이고 $(d_1, d_2, d_3) = (2, 3, 6)$이면 $\frac{1}{d_k}$은 $\frac{1}{2}$, $\frac{1}{3}$, $\frac{1}{6}$이고 이득은 다음과 같다.

| $J$ | 이득 |
|---|---|
| $\{1\}$, $\{2\}$, $\{3\}$ | $2$, $3$, $6$ |
| $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$ | $\frac{6}{5}$, $\frac{3}{2}$, $2$ |
| $\{1, 2, 3\}$ | $1$ |

$J$를 키우면 분모의 합이 커지므로 이득은 작아진다.

**3.** [[zero-sum-game-equilibria|영합 게임의 내시 균형]]의 (1)에 의해 $(y, x)$가 혼합 내시 균형인 것은 정확히 $y$와 $x$가 행 쪽과 열 쪽의 최적 전략일 때이다. [[matrix-game-examples|행렬 게임의 예]]의 (2)에 의해 최적 전략은 두 쪽 모두 $k$번째 성분이 $\frac{v}{d_k}$이고 $v = \frac{1}{\frac{1}{d_1} + \cdots + \frac{1}{d_n}}$인 벡터 하나뿐이다. 이것은 1에서 $J = \{1, \dots, n\}$일 때와 같은 프로필이다. 두 사람의 이득이 같은 게임에는 혼합 내시 균형이 $2^n - 1$개 있지만, 이득의 부호가 반대인 게임에는 모든 자리에 확률을 두는 그 하나만 남는다.
:::

:::exercise[혼자 다른 것을 고르는 게임의 상관 균형]
세 사람이 저마다 $0$과 $1$ 가운데 하나를 고르고, 다른 두 사람이 서로 같은 것을 고르고 자기만 다른 것을 골랐으면 $1$, 아니면 $0$을 얻는 게임을 생각하자. $S$를 여덟 프로필의 집합, $p \in \operatorname{PM}(S)$라 하고, 사람 $i$만 $1$을 고른 프로필을 $o_i$, 사람 $i$만 $0$을 고른 프로필을 $z_i$로 쓴다.

1. $p$가 상관 균형인 것은 정확히 모든 $i \in \{1, 2, 3\}$에서
   $$
   \begin{aligned}
   p(1, 1, 1) &\le p(o_i), \\
   p(0, 0, 0) &\le p(z_i)
   \end{aligned}
   $$
   일 때임을 보여라.
2. $p$가 상관 균형이면 세 사람의 이득의 평균의 합 $\sum_{s \in S} p(s)\bigl(u_1(s) + u_2(s) + u_3(s)\bigr)$은 $\frac{3}{4}$ 이상 $1$ 이하임을 보이고, 두 끝값이 되는 상관 균형을 하나씩 구하라.
3. 세 사람의 이득의 평균이 모두 $\frac{1}{3}$이고, 어떤 혼합 전략 프로필 $x$의 $m_x$와도 다른 상관 균형을 하나 구하라.
:::

:::solution
**1.** [[correlated-equilibrium|상관 균형]]의 $\operatorname{inc}_i$를 계산한다. 나머지 두 사람이 고른 것이 모두 $0$이면 $u_i(1, t) - u_i(0, t) = 1$, 모두 $1$이면 $-1$, 서로 다르면 $0$이다. 사람 $i$가 $1$이고 나머지가 모두 $0$인 프로필은 $o_i$, 나머지가 모두 $1$인 프로필은 $(1, 1, 1)$이므로
$$
\operatorname{inc}_i(p; 1, 0) = p(o_i) - p(1, 1, 1)
$$
이다. 사람 $i$가 $0$이고 나머지가 모두 $1$인 프로필은 $z_i$, 모두 $0$인 프로필은 $(0, 0, 0)$이므로
$$
\operatorname{inc}_i(p; 0, 1) = p(z_i) - p(0, 0, 0)
$$
이다. $\operatorname{inc}_i(p; a, a) = 0$이므로 상관 균형의 정의는 적힌 부등식 여섯 개이다.

**2.** 세 사람이 모두 같은 것을 고른 두 프로필에서는 이득의 합이 $0$이고, 나머지 여섯 프로필에서는 꼭 한 사람이 혼자 다르므로 합이 $1$이다. 따라서 구하는 합은 $1 - \bigl(p(1, 1, 1) + p(0, 0, 0)\bigr)$이고 $1$ 이하이다. $p$가 상관 균형이면 1에 의해
$$
\begin{aligned}
1 &= p(1, 1, 1) + \sum_{i=1}^{3} p(o_i) \\
&\quad + p(0, 0, 0) + \sum_{i=1}^{3} p(z_i) \\
&\ge 4\bigl(p(1, 1, 1) + p(0, 0, 0)\bigr)
\end{aligned}
$$
이므로 $p(1, 1, 1) + p(0, 0, 0) \le \frac{1}{4}$이고 합은 $\frac{3}{4}$ 이상이다. 모든 프로필의 확률이 $\frac{1}{8}$이면 1의 부등식이 등호로 성립하고 합은 $\frac{3}{4}$이다. 여섯 프로필 $o_1, o_2, o_3, z_1, z_2, z_3$의 확률이 $\frac{1}{6}$씩이고 나머지가 $0$이면 1의 부등식이 성립하고 합은 $1$이다.

**3.** 2의 뒤의 분포 $p$를 보자. 사람 $i$가 $1$을 얻는 프로필은 $o_i$와 $z_i$이므로 이득의 평균은 $\frac{1}{6} + \frac{1}{6} = \frac{1}{3}$이다. $p = m_x$라 하자. $p(o_i) > 0$이고 $p(z_i) > 0$이므로 세 사람 모두 $0$과 $1$에 양의 확률을 두고, 그러면 $m_x(1, 1, 1) > 0$이다([[mixed-extension-of-a-game|게임의 혼합 확장]]의 (1)의 (iii)). 이것은 $p(1, 1, 1) = 0$과 어긋난다.
:::

:::exercise[되풀이 제거와 상관 균형]
유한 게임에서 전략 목록의 열 $\mathbf{R}^{(0)}, \dots, \mathbf{R}^{(m)}$이 강하게 지배되는 전략의 제거 과정이라 하자.

1. $p$가 상관 균형이면, $s(i) \notin R_i^{(m)}$인 $i$가 있는 모든 프로필 $s$에서 $p(s) = 0$임을 보여라.
2. 끝 목록에서 모든 사람의 전략이 하나씩이면 상관 균형은 정확히 하나임을 보여라. [[strategic-form-examples|전략형 게임의 예]]의 (5)의 가게 자리 게임에서 $n = 2m + 1$이 홀수일 때의 상관 균형을 구하라.
3. 약한 제거의 과정에서는 1의 결론이 성립하지 않을 수 있음을 $A = \begin{pmatrix} 0 & 0 \\ 0 & 1 \end{pmatrix}$일 때 행렬 $A$, $A$로 적은 게임으로 보여라.
:::

:::solution
**1.** $m$에 대한 귀납으로 보인다. $m = 0$이면 그런 $s$가 없다. $m$에서 성립한다고 하고, $\mathbf{R} = \mathbf{R}^{(m)}$에서 제거 한 번으로 $\mathbf{R}^{(m+1)}$을 얻었다고 하자. 귀납 가정에 의해 $p$는 $R = \operatorname{Seq}(R_1, \dots, R_N)$ 밖에서 $0$이므로, $p$를 $R$로 제한한 $p'$은 $R$ 위의 확률 질량 함수이다. $a, b \in R_i$이면 $t \in S_{-i}$이고 $t \notin R_{-i}$일 때 $p(a, t) = 0$이므로, $\mathbf{R}$로 제한한 게임에서 $p'$으로 계산한 $\operatorname{inc}_i(p'; a, b)$는 $\operatorname{inc}_i(p; a, b)$와 같고 $0$ 이상이다. 곧 $p'$은 제한한 게임의 상관 균형이다. $a \in R_i - R_i^{(m+1)}$이면 $a$는 제한한 게임에서 강하게 지배되므로 [[correlated-equilibrium|상관 균형]]의 (5)에 의해 모든 $t \in R_{-i}$에서 $p'(a, t) = 0$이다. 따라서 $s(i) \notin R_i^{(m+1)}$인 $i$가 있는 모든 $s$에서 $p(s) = 0$이다.

**2.** 끝 목록에 남은 프로필을 $s_0$이라 하자. $p$가 상관 균형이면 1에 의해 $s \ne s_0$인 모든 $s$에서 $p(s) = 0$이므로 $p(s_0) = 1$이다. [[iterated-strict-dominance|강하게 지배되는 전략의 되풀이 제거]]의 (6)의 (i)에 의해 $s_0$은 순수 내시 균형이고, 상관 균형의 (2)의 (iii)에 의해 $p(s_0) = 1$인 $p$는 상관 균형이다. 따라서 상관 균형은 정확히 하나이다.

가게 자리 게임에서 $n = 2m + 1$이면 전략형 게임의 예의 (5)의 (iii)에 의해 끝 목록은 $(\{m + 1\}, \{m + 1\})$이다. 그래서 하나뿐인 상관 균형은 $p(m + 1, m + 1) = 1$인 것이다.

**3.** 두 사람 모두 전략 $2$가 $1$을 약하게 지배하므로 약한 제거 한 번으로 $(\{2\}, \{2\})$를 얻는다. 그런데 $(1, 1)$에서는 누가 혼자 바꾸어도 이득이 $0$이어서 $(1, 1)$은 순수 내시 균형이고, 상관 균형의 (2)의 (iii)에 의해 $p(1, 1) = 1$인 $p$는 상관 균형이다. 이 $p$는 지워진 전략에 확률 $1$을 둔다.
:::

:::exercise[지지집합이 서로 겹치지 않는 두 진화적으로 안정한 전략]
$$
A = \begin{pmatrix} 0 & 2 & 0 \\ 2 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
이 정하는 두 사람 대칭 게임을 생각하자.

1. $x = \bigl(\frac{1}{2}, \frac{1}{2}, 0\bigr)$과 $e_3$이 진화적으로 안정함을 보여라.
2. 진화적으로 안정한 전략은 이 둘뿐임을 보여라.
3. 대칭인 혼합 내시 균형을 모두 구하고, 그 가운데 1의 두 전략에서 나오지 않는 것을 들어라.
:::

:::solution
**1.** $Ax = (1, 1, 0)$이므로 $\langle x, Ax \rangle = 1$이고, $y \in \operatorname{Mix}_3$이면 $\langle y, Ax \rangle = y_1 + y_2 = 1 - y_3$이다. $y_3 > 0$이면 이것은 $1$보다 작으므로 [[evolutionarily-stable-strategy|진화적으로 안정한 전략]]의 조건 (가)가 성립한다. $y_3 = 0$이고 $y \ne x$이면 $\langle y, Ax \rangle = \langle x, Ax \rangle$이고, $Ay = (2y_2, 2y_1, 0)$이므로
$$
\begin{aligned}
&\langle x, Ay \rangle - \langle y, Ay \rangle \\
&\quad = (y_1 + y_2) - 4y_1y_2 \\
&\quad = (y_1 + y_2)^2 - 4y_1y_2 \\
&\quad = (y_1 - y_2)^2 > 0
\end{aligned}
$$
이다. 곧 조건 (나)가 성립한다. 따라서 $x$는 진화적으로 안정하다. $A$의 셋째 열에서 $a_{1,3} = a_{2,3} = 0 < 1 = a_{3,3}$이므로 진화적으로 안정한 전략의 (2)의 (ii)에 의해 $e_3$도 진화적으로 안정하다.

**2.** $z$가 진화적으로 안정하다고 하자. $z_3 > 0$이면 $\operatorname{supp} e_3 = \{3\} \subseteq \operatorname{supp} z$이고, $z_3 = 0$이면 $\operatorname{supp} z \subseteq \{1, 2\} = \operatorname{supp} x$이다. 진화적으로 안정한 전략의 (3)의 (ii)에 의해 서로 다른 두 진화적으로 안정한 전략의 지지집합은 어느 쪽도 다른 쪽을 품지 않으므로, 앞의 경우 $z = e_3$, 뒤의 경우 $z = x$이다.

**3.** [[symmetric-game-equilibrium|두 사람 대칭 게임의 균형]]의 (2)의 (d)에 의해, $(w, w)$가 혼합 내시 균형인 것은 정확히 $w_k > 0$인 모든 $k$에서 $Aw = (2w_2, 2w_1, w_3)$의 $k$번째 성분이 가장 클 때이다.

$w_1 > 0$이면 $2w_2$가 가장 크므로 $2w_2 \ge 2w_1 > 0$이고 $w_2 > 0$이다. 같은 까닭으로 $w_2 > 0$이면 $w_1 > 0$이다. 그래서 $w_1$과 $w_2$는 함께 양수이거나 함께 $0$이다. 함께 $0$이면 $w = e_3$이다. 함께 양수이면 $2w_2 = 2w_1$이고, $w_3 = 0$이면 $w = x$, $w_3 > 0$이면 $w_3 = 2w_1$이므로 $w = \bigl(\frac{1}{4}, \frac{1}{4}, \frac{1}{2}\bigr)$이다. 이때 $Aw = \bigl(\frac{1}{2}, \frac{1}{2}, \frac{1}{2}\bigr)$이므로 이것도 혼합 내시 균형이다.

따라서 대칭인 혼합 내시 균형은 $(e_3, e_3)$, $(x, x)$와 $w = \bigl(\frac{1}{4}, \frac{1}{4}, \frac{1}{2}\bigr)$일 때의 $(w, w)$의 셋이고, 마지막 것의 $w$는 2에 의해 진화적으로 안정하지 않다.
:::

:::exercise[대칭행렬과 이차식의 최댓점]
$n$이 자연수이고 $A$가 $A^T = A$인 $n \times n$ 행렬이라 하자. $x \in \operatorname{Mix}_n$에 대하여 $\varphi(x) = \langle x, Ax \rangle$로 쓴다.

1. $x \in \operatorname{Mix}_n$이고 $y \ne x$인 모든 $y \in \operatorname{Mix}_n$에서 $\varphi(y) < \varphi(x)$이면, $x$는 $A$가 정하는 두 사람 대칭 게임의 진화적으로 안정한 전략임을 보여라.
2. $c_1, \dots, c_n$이 양수이고 $A$가 $(k, k)$ 성분이 $-c_k$, 다른 성분이 모두 $0$인 행렬일 때 진화적으로 안정한 전략을 모두 구하라. $n = 3$이고 $(c_1, c_2, c_3) = (1, 2, 3)$이면 무엇인가?
3. 1의 부등식을 $\varphi(y) \le \varphi(x)$로 바꾸면 결론이 성립하지 않을 수 있음을, 또 1의 역도 성립하지 않을 수 있음을 $n = 2$인 예로 보여라.
:::

:::solution
**1.** $y \in \operatorname{Mix}_n$, $y \ne x$라 하고 $d = y - x$로 두자. $0 < \eta \le 1$이면 $x + \eta d = (1 - \eta)x + \eta y$는 $x$와 다른 $\operatorname{Mix}_n$의 원소이다. $A^T = A$이므로 $\langle x, Ad \rangle = \langle d, Ax \rangle$이고
$$
\begin{aligned}
&\varphi(x + \eta d) - \varphi(x) \\
&\quad = 2\eta\langle d, Ax \rangle + \eta^2\langle d, Ad \rangle
\end{aligned}
$$
이다. 가정에 의해 이것은 음수이므로, $0 < \eta \le 1$인 모든 $\eta$에서 $2\langle d, Ax \rangle + \eta\langle d, Ad \rangle < 0$이다. 이것을 (∗)라 하자.

$a = \langle d, Ax \rangle$, $b = |\langle d, Ad \rangle|$로 쓰자. $a > 0$이라면 $\eta = \frac{a}{a + b}$에서 $0 < \eta \le 1$이고 $\eta b \le a$이므로 (∗)의 왼쪽은 $2a - a = a > 0$ 이상이 되어 모순이다. 따라서 $a \le 0$이다. $a < 0$이면 $\langle y, Ax \rangle < \langle x, Ax \rangle$이고 [[evolutionarily-stable-strategy|진화적으로 안정한 전략]]의 조건 (가)가 성립한다. $a = 0$이면 (∗)에서 $\langle d, Ad \rangle < 0$이고
$$
\begin{aligned}
&\langle y, Ay \rangle - \langle x, Ay \rangle \\
&\quad = \langle d, Ax \rangle + \langle d, Ad \rangle < 0
\end{aligned}
$$
이므로 조건 (나)가 성립한다.

**2.** $v = \dfrac{1}{\frac{1}{c_1} + \cdots + \frac{1}{c_n}}$, $x_k = \dfrac{v}{c_k}$로 두면 $x \in \operatorname{Mix}_n$이고 성분은 모두 양수이다. $y \in \operatorname{Mix}_n$이면 $c_kx_k = v$이고 $y$와 $x$의 성분의 합이 모두 $1$이므로
$$
\begin{aligned}
&\sum_{k=1}^{n} c_k(y_k - x_k)^2 \\
&\quad = \sum_{k=1}^{n} c_ky_k^2 - 2v\sum_{k=1}^{n} y_k \\
&\qquad + v\sum_{k=1}^{n} x_k \\
&\quad = -\varphi(y) - v
\end{aligned}
$$
이다. 곧 $\varphi(y) = -v - \sum_{k=1}^{n} c_k(y_k - x_k)^2$이고, $y \ne x$이면 $\varphi(y) < -v = \varphi(x)$이다. 1에 의해 $x$는 진화적으로 안정하고, 성분이 모두 양수이므로 진화적으로 안정한 전략의 (3)의 (iii)에 의해 다른 것은 없다. $(c_1, c_2, c_3) = (1, 2, 3)$이면 $1 + \frac{1}{2} + \frac{1}{3} = \frac{11}{6}$이므로 $v = \frac{6}{11}$이고 $x = \bigl(\frac{6}{11}, \frac{3}{11}, \frac{2}{11}\bigr)$이다.

**3.** $A$의 네 성분이 모두 $1$이면 모든 $y \in \operatorname{Mix}_2$에서 $\varphi(y) = 1$이므로 모든 $x$에서 $\varphi(y) \le \varphi(x)$이다. 그러나 두 행이 같으므로 진화적으로 안정한 전략의 (6)의 (ii)에 의해 진화적으로 안정한 전략은 없다.

$A = \begin{pmatrix} 1 & 0 \\ 0 & 2 \end{pmatrix}$이면 $a_{2,1} = 0 < 1 = a_{1,1}$이므로 진화적으로 안정한 전략의 (2)의 (ii)에 의해 $e_1$은 진화적으로 안정하다. 그런데 $\varphi(e_1) = 1 < 2 = \varphi(e_2)$이다. 1의 조건은 충분하지만 필요하지는 않다.
:::
