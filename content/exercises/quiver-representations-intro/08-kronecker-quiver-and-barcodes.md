---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[계수의 표에서 바코드 읽기]
길이 $3$인 지속성 가군 $V_1 \to V_2 \to V_3$의 계수를 $r_{i,j}$로 쓴다.

1. $r_{1,1} = r_{2,2} = r_{3,3} = 2$이고 $r_{1,2} = r_{2,3} = r_{1,3} = 1$이면 바코드는 무엇인가?
2. $r_{1,1} = r_{3,3} = 2$, $r_{2,2} = 3$, $r_{1,2} = r_{2,3} = 2$일 때 $r_{1,3}$으로 가능한 값을 모두 구하고, 값마다 바코드를 적어라.
3. 2에서 $r_{1,3}$이 가장 작은 경우의 두 선형사상을 행렬로 적어라.
:::

:::solution
[[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 (2)를 쓴다. 첨자가 $1$보다 작거나 $3$보다 큰 $r_{i,j}$는 $0$이다.

**1.**
$$
\begin{aligned}
m_{1,3} &= r_{1,3} = 1, \\
m_{1,2} &= r_{1,2} - r_{1,3} = 0, \\
m_{2,3} &= r_{2,3} - r_{1,3} = 0, \\
m_{1,1} &= r_{1,1} - r_{1,2} = 1, \\
m_{3,3} &= r_{3,3} - r_{2,3} = 1, \\
m_{2,2} &= r_{2,2} - r_{1,2} - r_{2,3} + r_{1,3} = 1
\end{aligned}
$$
이다. 막대는 $[1, 3]$, $[1, 1]$, $[2, 2]$, $[3, 3]$이 하나씩이다.

**2.** $r = r_{1,3}$으로 두면 같은 식으로
$$
\begin{gathered}
m_{1,3} = r, \quad m_{1,2} = m_{2,3} = 2 - r, \\
m_{1,1} = m_{3,3} = 0, \quad m_{2,2} = r - 1
\end{gathered}
$$
이다. 모두 $0$ 이상이어야 하므로 $r$은 $1$이거나 $2$이고, 같은 항목의 (3)에 의해 그때 그런 지속성 가군이 있다. $r = 1$이면 막대는 $[1, 3]$, $[1, 2]$, $[2, 3]$이 하나씩이고, $r = 2$이면 $[1, 3]$이 둘, $[2, 2]$가 하나이다.

**3.** $V_1$의 기저를 막대 $[1, 3]$, $[1, 2]$의 차례로, $V_2$의 기저를 $[1, 3]$, $[1, 2]$, $[2, 3]$의 차례로, $V_3$의 기저를 $[1, 3]$, $[2, 3]$의 차례로 놓으면 두 행렬은
$$
\begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
$$
이다. 계수는 둘 다 $2$이고 곱 $\begin{pmatrix} 1 & 0 \\ 0 & 0 \end{pmatrix}$의 계수는 $1$이다.
:::

:::exercise[막대의 개수가 주는 계수의 부등식]
$V_1, \dots, V_4$는 $F$ 위의 유한차원 벡터공간이다.

1. 선형사상 $A : V_1 \to V_2$, $B : V_2 \to V_3$에 대하여
   $$
   \begin{aligned}
   &\operatorname{rank} A + \operatorname{rank} B \\
   &\quad \le \dim_F V_2 + \operatorname{rank}(B \circ A)
   \end{aligned}
   $$
   임을 바코드로 보여라.
2. $C : V_3 \to V_4$도 선형사상일 때
   $$
   \begin{aligned}
   &\operatorname{rank}(B \circ A) + \operatorname{rank}(C \circ B) \\
   &\le \operatorname{rank} B \\
   &\quad + \operatorname{rank}(C \circ B \circ A)
   \end{aligned}
   $$
   임을 보이고, 등호가 성립하는 조건을 바코드의 말로 적어라.
3. $T$가 유한차원 벡터공간에서 자기 자신으로의 선형사상이면 모든 $k \ge 1$에서 $\operatorname{rank} T^{k-1} - \operatorname{rank} T^k \ge \operatorname{rank} T^k - \operatorname{rank} T^{k+1}$임을 보여라.
:::

:::solution
[[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 (2)를 쓰고, 막대의 개수가 $0$ 이상이라는 것을 읽는다.

**1.** $V_1 \to V_2 \to V_3$을 길이 $3$인 지속성 가군으로 보면
$$
\begin{aligned}
0 &\le m_{2,2} \\
&= r_{2,2} - r_{1,2} - r_{2,3} + r_{1,3} \\
&= \dim_F V_2 - \operatorname{rank} A \\
&\quad - \operatorname{rank} B + \operatorname{rank}(B \circ A)
\end{aligned}
$$
이다.

**2.** $V_1 \to V_2 \to V_3 \to V_4$를 길이 $4$인 지속성 가군으로 보면
$$
\begin{aligned}
0 &\le m_{2,3} \\
&= r_{2,3} - r_{1,3} - r_{2,4} + r_{1,4} \\
&= \operatorname{rank} B - \operatorname{rank}(B \circ A) \\
&\quad - \operatorname{rank}(C \circ B) \\
&\quad + \operatorname{rank}(C \circ B \circ A)
\end{aligned}
$$
이다. 등호는 정확히 막대 $[2, 3]$이 없을 때 성립한다. $V_2$에서 태어나 $V_3$까지만 사는 막대가 모자라는 만큼을 센다.

**3.** 2에서 네 공간을 모두 $T$가 움직이는 공간으로, $A = C = T$, $B = T^{k-1}$로 놓으면 $2\operatorname{rank} T^k \le \operatorname{rank} T^{k-1} + \operatorname{rank} T^{k+1}$이다. $k = 1$이면 $T^0$은 항등함수이다.
:::

:::exercise[변장한 행렬 쌍의 표준형]
$F$는 체이고
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & 0 & 0 \\ 1 & 0 & 1 \\ 1 & 0 & 0 \end{pmatrix}, \\
B &= \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 1 & 1 & 1 \end{pmatrix}
\end{aligned}
$$
라 하자.

1. 모든 $\alpha, \beta \in F$에서 $\alpha A + \beta B$가 가역이 아님을 보여라.
2. $(A, B)$의 크로네커 표준형([[equivalence-of-matrix-pencils|행렬 쌍의 크로네커 표준형]]의 (3))에 영행과 영열이 나오지 않음을 보여라.
3. 행과 열을 바꾸어 $(A, B)$의 표준형을 구하라.
:::

:::solution
**1.** $\alpha = \beta = 0$이면 영행렬이다. 아니면 $z = (\beta, -\alpha, -\beta) \ne 0$이고
$$
\begin{aligned}
&(\alpha A + \beta B)z \\
&= \begin{pmatrix} \alpha\beta - \beta\alpha \\ \alpha\beta - \alpha\beta \\ \alpha\beta + \beta(\beta - \alpha - \beta) \end{pmatrix} \\
&= 0
\end{aligned}
$$
이다.

**2.** 행렬 쌍의 크로네커 표준형의 (4)를 쓴다. $T_A$의 상은 $(1, 1, 1)$과 $(0, 1, 0)$이, $T_B$의 상은 $(0, 0, 1)$과 $(1, 0, 1)$이 생성한다. $(0, 1, 0)$, $(0, 0, 1)$, $(1, 0, 1)$은 $F^3$의 기저이므로 두 상의 합은 $3$차원이고 $r = 0$이다. $Ax = 0$이면 $x_1 = x_3 = 0$이고, 여기에 $Bx = 0$이면 $x_2 = 0$이므로 두 핵의 교집합은 $\{0\}$이고 $s = 0$이다.

**3.** 두 행렬에서 함께, 첫째 열에서 셋째 열을 빼고 이어서 셋째 행에서 첫째 행을 빼면
$$
\begin{gathered}
\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}, \quad
\begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 0 \\ 0 & 0 & 1 \end{pmatrix}
\end{gathered}
$$
이다. 곧
$$
\begin{aligned}
P &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}, \\
R &= \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ -1 & 0 & 1 \end{pmatrix}
\end{aligned}
$$
로 $PAR$, $PBR$을 만든 것이다. 첫째 행과 처음 두 열은 $k = 1$인 (나), 곧 $\left(\begin{pmatrix} 1 & 0 \end{pmatrix}, \begin{pmatrix} 0 & 1 \end{pmatrix}\right)$이고, 나머지 두 행과 셋째 열은 $k = 1$인 (가), 곧 $\left(\begin{pmatrix} 1 \\ 0 \end{pmatrix}, \begin{pmatrix} 0 \\ 1 \end{pmatrix}\right)$이다. 표준형은 이 두 블록이고, 2와 맞게 영행과 영열은 없다. 정사각행렬의 쌍이지만 정사각인 블록은 하나도 없다.
:::

:::exercise[가역인 결합이 있을 조건]
$F$가 무한 체이고 $V = (U, W; A, B)$가 크로네커 퀴버의 유한차원 표현이며 $\dim_F U = \dim_F W$라 하자.

1. $\alpha A + \beta B$가 동형사상인 $\alpha, \beta \in F$가 있는 것은 정확히, 모든 $k \ge 0$에서 $\mathsf{L}_k$와 $\mathsf{L}_k^{*}$의 직합 중복도가 $0$일 때임을 보여라.
2. $T$가 조르당 블록 $J_2(0)$, $J_2(0)$을, $T'$이 $J_3(0)$, $J_1(0)$을 늘어놓은 $4 \times 4$ 행렬이라 하자. 모든 $\alpha, \beta \in F$에서 $\alpha I_4 + \beta T$와 $\alpha I_4 + \beta T'$의 계수가 같지만, $(I_4, T)$와 $(I_4, T')$은 동치가 아님을 보여라.
:::

:::solution
$f : V \to V'$이 동형사상이고 $V' = (U', W'; A', B')$이면 $\alpha A' + \beta B' = f_2 \circ (\alpha A + \beta B) \circ f_1^{-1}$이다. 그러므로 $\alpha A + \beta B$가 동형사상인지는 $V$를 동형인 표현으로 바꾸어 보아도 된다.

**1.** *그런 $\alpha$, $\beta$가 있을 때.* $V$를 [[classification-of-kronecker-representations|크로네커 퀴버의 표현의 분류]]의 (4)의 직합으로 놓으면, $\alpha A + \beta B$는 직합인자마다 따로 움직이므로 그것이 동형사상이면 직합인자에서도 동형사상이다. $\mathsf{L}_k$와 $\mathsf{L}_k^{*}$에서는 두 공간의 차원이 다르므로 이럴 수 없다. 따라서 이들은 직합에 나오지 않는다.

*중복도가 모두 $0$일 때.* 두 차원이 같고 $\mathsf{L}_k^{*}$가 없으므로 같은 항목의 (5)에 의해 $V \cong \mathsf{R}^{\infty}(N) \oplus \mathsf{R}(M)$이고 $N$은 멱영이다. $\beta = 1$로 두면 $\alpha A + B$는 이 직합에서 $\alpha N + i$와 $\alpha i + M$이다($i$는 각 공간의 항등함수).

- $\alpha N$은 멱영이므로 $\alpha N + i$는 언제나 동형사상이다. $(\alpha N)^h = 0$이면 $\sum_{k=0}^{h-1} (-\alpha N)^k$가 역사상이다.
- $\alpha i + M$이 동형사상이 아닌 것은 정확히 $-\alpha$가 $M$의 고윳값일 때이다([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (ii)). 고윳값은 많아야 $M$이 움직이는 공간의 차원만큼 있으므로(그 (3)의 (iii)), $F$가 무한 체이면 $-\alpha$가 고윳값이 아닌 $\alpha$가 있다.

이 $\alpha$와 $\beta = 1$에서 $\alpha A + \beta B$는 동형사상이다.

**2.** $\alpha \ne 0$이면 $\beta T$와 $\beta T'$이 멱영이므로 1에서와 같이 두 행렬은 가역이고 계수는 $4$이다. $\alpha = 0$, $\beta \ne 0$이면 계수는 $T$와 $T'$의 계수이고, 둘 다 $2$이다($1 + 1$과 $2 + 0$). $\alpha = \beta = 0$이면 $0$이다.

$I_4$가 가역이므로 [[equivalence-of-matrix-pencils|행렬 쌍의 크로네커 표준형]]의 (2)에 의해 두 쌍이 동치인 것은 정확히 $T$와 $T'$이 닮았을 때이다. $T^2 = 0$이고 $T'^2 \ne 0$이므로 닮지 않았다. 두 쌍의 표준형을 가리는 데에는 결합 $\alpha A + \beta B$의 계수만으로 모자란다.
:::

:::exercise[가운데로 모이는 두 사상]
$1 \to 2 \leftarrow 3$의 표현 $V$의 두 선형사상을 $A : V_1 \to V_2$, $B : V_3 \to V_2$라 하고, 구간 $[i, j]$의 구간 표현의 직합 중복도를 $m_{i,j}$라 하자. $t = \dim_F(\operatorname{Ran} A \cap \operatorname{Ran} B)$로 둔다.

1. 여섯 개의 $m_{i,j}$를 $t$, $\operatorname{rank} A$, $\operatorname{rank} B$와 세 공간의 차원으로 나타내라.
2. $V \cong V'$인 것은 정확히 세 공간의 차원과 $\operatorname{rank} A$, $\operatorname{rank} B$, $\dim_F(\operatorname{Ran} A + \operatorname{Ran} B)$가 $V'$의 것과 각각 같을 때임을 보여라.
3. $A$, $B$가 행렬
   $$
   \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 0 & 0 \end{pmatrix}, \quad
   \begin{pmatrix} 0 & 0 \\ 1 & 1 \\ 0 & 0 \end{pmatrix}
   $$
   이 정하는 선형사상일 때 $V$를 구간 표현의 직합으로 나누어라.
:::

:::solution
**1.** [[interval-representations|구간 표현과 한 줄 퀴버의 표현의 분류]]의 (4)에 의해 $V$는 구간 표현의 직합과 동형이다. 세 공간의 차원, $\operatorname{rank} A$, $\operatorname{rank} B$, $t$는 동형인 표현에서 같고, 직합에서는 더해진다. $A$와 $B$의 상이 저마다 직합인자의 상의 직합이므로 교집합도 직합인자의 교집합의 직합이기 때문이다. 구간 표현에서의 값을 읽으면
$$
\begin{aligned}
t &= m_{1,3}, \\
\operatorname{rank} A &= m_{1,2} + m_{1,3}, \\
\operatorname{rank} B &= m_{2,3} + m_{1,3}, \\
\dim_F V_1 &= m_{1,1} + m_{1,2} + m_{1,3}, \\
\dim_F V_3 &= m_{3,3} + m_{2,3} + m_{1,3}, \\
\dim_F V_2 &= m_{2,2} + m_{1,2} \\
&\quad + m_{2,3} + m_{1,3}
\end{aligned}
$$
이다. 풀면
$$
\begin{aligned}
m_{1,3} &= t, \\
m_{1,2} &= \operatorname{rank} A - t, \\
m_{2,3} &= \operatorname{rank} B - t, \\
m_{1,1} &= \dim_F V_1 - \operatorname{rank} A, \\
m_{3,3} &= \dim_F V_3 - \operatorname{rank} B, \\
m_{2,2} &= \dim_F V_2 - \operatorname{rank} A \\
&\quad - \operatorname{rank} B + t
\end{aligned}
$$
이다. $m_{1,1}$과 $m_{3,3}$은 두 핵의 차원이고, $m_{2,2}$는 두 상의 합이 채우지 못하는 차원이다.

**2.** $\dim_F(\operatorname{Ran} A + \operatorname{Ran} B)$는 직합에서 더해지고 구간 표현에서 읽으면 $m_{1,2} + m_{2,3} + m_{1,3}$이다. 곧 $\operatorname{rank} A + \operatorname{rank} B - t$이다. 그러므로 여섯 수가 같은 것과, 세 공간의 차원, 두 계수, $t$가 같은 것은 같은 말이다. 1에 의해 이것은 모든 $m_{i,j}$가 같다는 것과 같고, 같은 항목의 (4)에 의해 $V \cong V'$과 같다.

**3.** 세 공간의 차원은 $2$, $3$, $2$이고 $\operatorname{rank} A = 2$, $\operatorname{rank} B = 1$이다. $\operatorname{Ran} B = F(0, 1, 0)$은 $\operatorname{Ran} A$에 포함되므로 $t = 1$이다. 따라서 $m_{1,3} = 1$, $m_{1,2} = 1$, $m_{2,3} = 0$, $m_{1,1} = 0$, $m_{3,3} = 1$, $m_{2,2} = 1$이고
$$
V \cong \mathsf{M}_{[1,3]} \oplus \mathsf{M}_{[1,2]} \oplus \mathsf{M}_{[2,2]} \oplus \mathsf{M}_{[3,3]}
$$
이다.
:::

:::exercise[같은 멱영 사상을 되풀이하기]
$J$가 $J_{p_1}(0), \dots, J_{p_s}(0)$을 늘어놓은 $d \times d$ 조르당 행렬이고 $T = T_J$라 하자($s \ge 1$, $d = p_1 + \cdots + p_s$). 공간이 모두 $F^d$이고 사상이 모두 $T$인 길이 $n$인 지속성 가군
$$
F^d \xrightarrow{T} F^d \xrightarrow{T} \cdots \xrightarrow{T} F^d
$$
을 $V$라 하자. $k \ge 1$일 때 크기가 $k$ 이상인 블록의 개수를 $g_k$, 크기가 정확히 $k$인 블록의 개수를 $b_k$라 하자.

1. $k \ge 1$이면 $\operatorname{rank} T^{k-1} - \operatorname{rank} T^k = g_k$임을 보여라.
2. $1 < i \le j < n$이면 $m_{i,j}(V) = b_{j-i+1}$임을 보이고, $i = 1$이거나 $j = n$인 막대의 개수도 구하라.
3. 블록의 크기가 $3$, $1$이고 $n = 4$일 때 바코드를 적어라.
4. $n \ge d$이면 바코드가 블록의 크기를 (순서를 빼고) 정함을 보여라. $n = 2$이면 어떤가?
:::

:::solution
**1.** [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (2)의 (iii)에 의해 $J_p(0)e_1 = 0$이고 $2 \le j \le p$이면 $J_p(0)e_j = e_{j-1}$이다. 그러므로 $J_p(0)^k e_j$는 $j > k$이면 $e_{j-k}$, $j \le k$이면 $0$이고, $J_p(0)^k$의 계수는 $k \le p$이면 $p - k$, $k > p$이면 $0$이다. $T^k$는 블록마다 따로 움직이므로 계수는 블록의 계수의 합이다. $k - 1$에서 $k$로 갈 때 블록의 계수는 $p \ge k$이면 $1$ 줄고 $p < k$이면 $0$ 그대로이다. 따라서 차는 $g_k$이다.

**2.** $\rho_k = \operatorname{rank} T^k$로 쓰면 $1 \le i \le j \le n$에서 $r_{i,j}(V) = \rho_{j-i}$이다. $k = j - i + 1$이라 하고 [[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 (2)를 쓴다.

- $1 < i \le j < n$이면
  $$
  \begin{aligned}
  m_{i,j} &= \rho_{k-1} - \rho_k - \rho_k + \rho_{k+1} \\
  &= g_k - g_{k+1} = b_k
  \end{aligned}
  $$
  이다.
- $i = 1$, $j < n$이면 첨자가 $0$인 항이 없으므로 $m_{1,j} = \rho_{j-1} - \rho_j = g_j$이다.
- $i > 1$, $j = n$이면 $m_{i,n} = \rho_{n-i} - \rho_{n-i+1} = g_{n-i+1}$이다.
- $m_{1,n} = \rho_{n-1}$이다.

양 끝에 닿지 않는 막대는 블록 하나의 길이를 그대로 보여 주고, 끝에 닿는 막대는 잘린 것이라 "그 길이 이상"만 말한다.

**3.** $b_1 = b_3 = 1$, $b_2 = 0$이고 $g_1 = 2$, $g_2 = g_3 = 1$이며 $\rho_3 = 0$이다. 막대는 다음과 같다.

- $[1, 1]$이 둘, $[1, 2]$, $[1, 3]$이 하나씩
- $[4, 4]$가 둘, $[3, 4]$, $[2, 4]$가 하나씩
- $[2, 2]$, $[3, 3]$이 하나씩

$[2, 3]$과 $[1, 4]$는 없다. 꼭짓점마다 막대가 $4$개씩 지나간다.

**4.** $n \ge d$라 하자. $j < n$에서 $m_{1,j} = g_j$이므로 $g_1, \dots, g_{n-1}$을 안다. $n > d$이면 $g_1, \dots, g_d$를 모두 안다. $n = d$이면 $m_{1,n} = \rho_{d-1}$이고, $\rho_d = 0$이므로 이것은 $g_d$이다. $k > d$이면 $g_k = 0$이고 $b_k = g_k - g_{k+1}$이므로 크기마다 블록의 개수가 정해진다.

$n = 2$이면 바코드는 $\rho_0 = d$와 $\rho_1$만으로 정해진다. 크기가 $2, 2$인 것과 $3, 1$인 것은 둘 다 $d = 4$, $\rho_1 = 2$이므로 바코드가 같다. $n = 2$에서는 블록의 크기가 정해지지 않는다.
:::

:::exercise[사각형을 채우는 여과의 바코드]
꼭짓점이 $1, 2, 3, 4$인 단체 복합체의 여과를 다음과 같이 정한다. $K_1$은 네 꼭짓점이고, 그 뒤로는 적힌 단체를 더한다.

| 단계 | 더하는 단체 |
|---|---|
| $K_2$ | $\{1, 2\}$, $\{3, 4\}$ |
| $K_3$ | $\{2, 3\}$, $\{1, 4\}$ |
| $K_4$ | $\{1, 3\}$ |
| $K_5$ | $\{1, 2, 3\}$ |
| $K_6$ | $\{1, 3, 4\}$ |

체 $F$ 계수로 $0$번째, $1$번째, $2$번째 바코드를 구하라.
:::

:::solution
$i \le j$일 때 $H_p(K_i; F) \to H_p(K_j; F)$의 계수를 $r_{i,j}$로 쓴다. [[persistent-homology-of-a-filtration|단체 복합체의 여과의 지속 호몰로지]]의 (2)와 [[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 (2)를 쓴다.

**$0$번째.** [[zeroth-homology-and-components|0차 호몰로지와 연결 성분]]의 (4)에 의해 $H_0(K_j; F)$의 차원은 연결 성분의 개수이고, 성분마다 꼭짓점 하나의 류가 기저를 이룬다. 꼭짓점은 처음부터 모두 있으므로 사상은 모두 전사이고, $r_{i,j}$는 $i$와 상관없이 $K_j$의 성분의 개수이다. $j = 1, \dots, 6$에서 $4, 2, 1, 1, 1, 1$이다. $i \ge 2$이면 $r_{i,j} = r_{i-1,j}$이므로 $m_{i,j} = 0$이고,
$$
\begin{gathered}
m_{1,1} = 4 - 2 = 2, \\
m_{1,2} = 2 - 1 = 1, \quad m_{1,6} = 1
\end{gathered}
$$
이다. 막대는 $[1, 1]$이 둘, $[1, 2]$가 하나, $[1, 6]$이 하나이다.

**$1$번째.** $K_1$과 $K_2$에서는 $1$-순환이 $0$뿐이다. $K_2$의 두 변은 꼭짓점을 함께 갖지 않기 때문이다. $K_3$의 네 변은 사각형을 이루고, $Z_1(K_3; F)$는
$$
z = [1, 2] + [2, 3] + [3, 4] + [4, 1]
$$
이 생성한다. 꼭짓점마다 변이 둘뿐이라 한 변의 계수가 나머지를 정한다. 또
$$
\begin{aligned}
b &= \partial_2([1, 2, 3]) \\
&= [2, 3] - [1, 3] + [1, 2], \\
b' &= \partial_2([1, 3, 4]) \\
&= [3, 4] - [1, 4] + [1, 3]
\end{aligned}
$$
로 두면 $b + b' = z$이다. $K_4$의 $1$-순환에서 $\{1, 3\}$의 계수가 $a$이면 $ab$를 더해 그 계수를 없앨 수 있고, 남는 것은 $z$의 상수배이다. 따라서 $Z_1(K_4; F)$의 기저는 $z$, $b$이고, $K_5$와 $K_6$에서는 변이 늘지 않으므로 순환의 공간도 같다. 경계의 공간은 $K_3$, $K_4$에서 $\{0\}$, $K_5$에서 $Fb$, $K_6$에서 $b$, $b'$이 생성하는 전체이다. $z \notin Fb$이므로
$$
\begin{gathered}
r_{3,3} = 1, \quad r_{4,4} = 2, \quad r_{5,5} = 1, \\
r_{3,4} = r_{3,5} = r_{4,5} = 1
\end{gathered}
$$
이고 $j = 6$이거나 $i \le 2$이면 $r_{i,j} = 0$이다. 그러므로
$$
\begin{aligned}
m_{3,5} &= r_{3,5} = 1, \\
m_{4,4} &= r_{4,4} - r_{3,4} - r_{4,5} + r_{3,5} \\
&= 2 - 1 - 1 + 1 = 1
\end{aligned}
$$
이다. 이 두 막대가 $3, 4, 5$를 지나는 횟수가 $1, 2, 1$로 차원과 같으므로 다른 막대는 없다. 막대는 $[3, 5]$와 $[4, 4]$이다.

**$2$번째.** $b$와 $b'$은 일차독립이므로 $K_6$에서도 $\partial_2$는 단사이고 $2$-순환은 $0$뿐이다. 막대가 없다.

$K_5$에서 채워진 삼각형은 $K_4$에서 방금 생긴 구멍을 메우고, 먼저 생긴 사각형의 구멍은 $K_6$에서야 메워진다.
:::

:::exercise[단체를 하나씩 더할 때]
$K_1 \subseteq \cdots \subseteq K_n$이 단체 복합체의 여과이고, $1 \le i < n$이며 $K_{i+1}$은 $K_i$에 $p$-단체 $\sigma$ 하나를 더한 것이라 하자. 호몰로지는 체 $F$ 계수이고, $K_i$의 사슬을 $\sigma$에서 값이 $0$인 $K_{i+1}$의 사슬로 본다. $b = \partial_p(e_\sigma)$로 둔다.

1. $b \in B_{p-1}(K_i; F)$이면, 모든 차수의 바코드를 통틀어 $i + 1$에서 태어나는 막대는 $p$번째 바코드의 것 하나이고 $i$까지만 사는 막대는 없음을 보여라.
2. $b \notin B_{p-1}(K_i; F)$이면, $i + 1$에서 태어나는 막대는 없고 $i$까지만 사는 막대는 $(p - 1)$번째 바코드의 것 하나임을 보여라.
3. $K_1 = \emptyset$이고 단계마다 단체를 하나씩 더해 $K_n = K$에 이른다고 하자. $K$의 $p$-단체 가운데 더할 때 1의 경우인 것이 $u_p$개, 2의 경우인 것이 $v_p$개이면
   $$
   \dim_F H_p(K; F) = u_p - v_{p+1}
   $$
   임을 보여라. 이것으로 [[euler-poincare-formula|오일러–푸앵카레 공식]]의 (2)를 다시 얻어라.
:::

:::solution
$V$가 $q$번째 지속 호몰로지이고 $h : V_i \to V_{i+1}$이 그 사상이라 하자. [[barcode-of-a-persistence-module|지속성 가군의 바코드]]의 (1)에 의해 $i$를 포함하는 막대는 $\dim_F V_i$개, $i$와 $i + 1$을 모두 포함하는 막대는 $\operatorname{rank} h$개이다. 따라서 $i$까지만 사는 막대는 $\dim_F \operatorname{Ker} h$개, $i + 1$에서 태어나는 막대는 $\dim_F V_{i+1} - \operatorname{rank} h$개이다.

$K = K_i$, $K' = K_{i+1}$로 쓰고 $F$를 줄여 적는다. $C_q(K')$은 $q \ne p$이면 $C_q(K)$와 같고, $C_p(K')$의 원소는 $c + ae_\sigma$($c \in C_p(K)$, $a \in F$)로 꼭 한 가지로 쓰인다. 경계 사상은 $K$의 사슬에서 같다([[boundary-map|경계 사상]]의 (6)). 그러므로 다음이 성립한다.

- $q \ne p$이면 $Z_q(K') = Z_q(K)$이고, $q \ne p - 1$이면 $B_q(K') = B_q(K)$이다.
- $B_{p-1}(K') = B_{p-1}(K) + Fb$이다.
- $\partial_p(c + ae_\sigma) = \partial_p(c) + ab$이다. $a \ne 0$이면서 이것이 $0$인 $c$와 $a$가 있는 것은 정확히 $b \in B'$일 때이다. 여기서 $B'$은 $\partial_p$가 $C_p(K)$에서 갖는 상, 곧 $B_{p-1}(K)$이다.

**1.** $b \in B_{p-1}(K)$이면 $B_{p-1}(K') = B_{p-1}(K)$이므로 경계의 공간은 어느 차수에서도 변하지 않는다. 순환의 공간은 $p$차에서만 변한다. $\partial_p(c_0) = -b$인 $c_0 \in C_p(K)$를 잡으면 $c_0 + e_\sigma$는 $p$-순환이고, $K'$의 $p$-순환에서 이것의 상수배를 빼면 $K$의 $p$-순환이 되므로 $Z_p(K')$의 차원은 $1$ 크다. 따라서 $q \ne p$이면 $h$는 항등함수이고, $q = p$이면 $h$는 단사이며 $V_{i+1}$의 차원이 $1$ 크다. 끝나는 막대는 없고 태어나는 막대는 $p$번째 바코드의 하나이다.

**2.** $b \notin B_{p-1}(K)$이면 $Z_p(K') = Z_p(K)$이므로 순환의 공간은 어느 차수에서도 변하지 않는다. 경계의 공간은 $(p - 1)$차에서만 변하고 차원이 $1$ 커진다. 따라서 $q \ne p - 1$이면 $h$는 항등함수이고, $q = p - 1$이면 $h$는 전사이며 핵 $B_{p-1}(K')/B_{p-1}(K)$는 $1$차원이다. 태어나는 막대는 없고 $i$까지만 사는 막대는 $(p - 1)$번째 바코드의 하나이다.

$p = 0$이면 $\partial_0$이 영 준동형이라 $b = 0$이고 언제나 1의 경우이다.

**3.** $|K^{(p)}| = u_p + v_p$이고 $v_0 = 0$이다. 1과 2에 의해 $H_p$의 차원은 $p$-단체가 1의 경우일 때 $1$ 늘고, $(p + 1)$-단체가 2의 경우일 때 $1$ 줄며, 다른 때에는 변하지 않는다. $K_1 = \emptyset$에서는 $0$이므로
$$
\dim_F H_p(K; F) = u_p - v_{p+1}
$$
이다. 번갈아 더하면
$$
\begin{aligned}
&\sum_{p \ge 0} (-1)^p (u_p - v_{p+1}) \\
&= \sum_{p \ge 0} (-1)^p u_p + \sum_{p \ge 1} (-1)^p v_p \\
&= \sum_{p \ge 0} (-1)^p (u_p + v_p)
\end{aligned}
$$
이다. 왼쪽은 $H_p(K; F)$의 차원의 교대합이고 오른쪽은 $p$-단체의 개수의 교대합, 곧 오일러 지표이다. $p$가 크면 모든 항이 $0$이므로 유한 합이다. 더하는 단체마다 구멍 하나를 만들거나 하나를 메우고, 둘을 함께 하는 일은 없다.
:::
