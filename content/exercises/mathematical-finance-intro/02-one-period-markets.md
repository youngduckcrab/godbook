---
written_by: Claude
status: reviewed
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Exercise 2.3, p. 39–40 — 문제 '두 콜의 차이로 계단 보수를 가두기'와 재료가 같다(행사가격이 다른 두 콜의 차이. 출처는 콜의 가격의 상한과 하한으로 이 차이의 가격의 범위를 묻는다)"
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Exercise 3.3, p. 61 — 문제 '단위를 바꾸어 한 가격을 세 번 계산하기'의 2번과 발상이 같다(두 상태의 시장에서 주식을 단위로 한 확률로 가격을 계산해 견준다)"
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Exercise 4.6의 (c), p. 85 — 문제 '콜 세 개의 가격에서 읽는 상태가격'의 2번과 보수의 꼴이 같다(주식의 보수와 정해진 수의 차의 절댓값)"
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, Exercise 4, p. 28 — 문제 '단위를 바꾸어 한 가격을 세 번 계산하기'와 주제가 같다(현금이 아닌 자산을 기준자산으로 하는 위험중립 확률을 구한다)"
added: 2027-01-02
---

:::exercise[셋째 상태의 보수에 따라 생기는 차익거래]
$a$가 실수이고 상태가 셋, 자산이 둘인 시장
$$
S = (1, 3), \quad D = \begin{pmatrix} 1 & 1 \\ 1 & 2 \\ 1 & a \end{pmatrix}
$$
을 생각하자.

1. 차익거래가 없는 $a$를 모두 구하여라. 차익거래가 있으면 하나를 들고, 없으면 상태가격 벡터를 하나 들어라.
2. $a = 5$일 때 상태가격 벡터를 모두 구하고, 셋째 상태에서만 $1$을 주는 청구권의 초과복제 비용과 아래쪽 값을 구하여라.
:::

:::solution
**1.** $a \le 3$이면 $\theta = (3, -1)$의 비용은 $3 - 3 = 0$이고 보수는 $(2, 1, 3 - a)$이다. 모든 성분이 $0$ 이상이고 첫 성분이 양수이므로 $\theta$는 차익거래이다.

$a > 3$이면
$$
\psi = \Bigl(\frac{a - 3}{2a - 3},\ \frac{a - 3}{2a - 3},\ \frac{3}{2a - 3}\Bigr)
$$
으로 둔다. 세 성분은 양수이고
$$
\begin{aligned}
\psi_1 + \psi_2 + \psi_3 &= \frac{2a - 6 + 3}{2a - 3} = 1, \\
\psi_1 + 2\psi_2 + a\psi_3 &= \frac{3a - 9 + 3a}{2a - 3} = 3
\end{aligned}
$$
이므로 $\psi$는 상태가격 벡터이다. [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 차익거래가 없다. 따라서 답은 $a > 3$이다.

**2.** $\psi_1 + \psi_2 + \psi_3 = 1$과 $\psi_1 + 2\psi_2 + 5\psi_3 = 3$에서 $\psi_3 = x$로 두면 $\psi_2 = 2 - 4x$, $\psi_1 = 3x - 1$이다. 세 수가 모두 양수인 것은 정확히 $\tfrac13 < x < \tfrac12$일 때이므로
$$
\begin{aligned}
\Psi = \bigl\{&(3x - 1,\ 2 - 4x,\ x) : \\
&\tfrac13 < x < \tfrac12\bigr\}
\end{aligned}
$$
이다. $\overline{\Psi}$는 같은 꼴에서 $\tfrac13 \le x \le \tfrac12$로 둔 것이다. 청구권 $H = (0, 0, 1)$의 값은 $\langle \psi, H \rangle = x$이고, 포트폴리오 $(1, 0)$의 보수는 모든 상태에서 양수이므로 [[superhedging-duality|초과복제의 쌍대성]]의 (1)과 (2)를 쓸 수 있다. 초과복제 비용은 $u(H) = \tfrac12$, 아래쪽 값은 $l(H) = \tfrac13$이다.
:::

:::exercise[두 콜의 차이로 계단 보수를 가두기]
차익거래가 없는 한 시기의 시장에 보수가 $Y \in \mathbb{R}^m$인 주식이 있고, 쓰려는 모든 행사가격 $K \ge 0$마다 보수가 $(Y - K)^+$이고 가격이 $c(K)$인 콜이 있다고 하자. 실수 $K \ge 0$에 대하여 $Y_j \ge K$인 상태 $j$에서 $1$, 다른 상태에서 $0$을 주는 자산도 있고, 그 가격을 $g(K)$라 하자.

1. $0 \le K < K'$이면 $g(K') \le \dfrac{c(K) - c(K')}{K' - K}$임을 보여라. 등호가 성립하는 것은 정확히 $K < Y_j < K'$인 상태 $j$가 없을 때임을 보여라.
2. $0 \le K < K'$이면 $\dfrac{c(K) - c(K')}{K' - K} \le g(K)$임을 보여라.
3. $c(8) = 5$, $c(10) = \tfrac72$, $c(12) = \tfrac52$일 때 $g(10)$의 범위를 구하여라.
:::

:::solution
행사가격 $K$인 콜을 $\tfrac{1}{K' - K}$만큼 갖고 행사가격 $K'$인 콜을 같은 양만큼 판 포트폴리오를 $\eta$라 하자. 비용은 $\tfrac{c(K) - c(K')}{K' - K}$이고, 상태 $j$에서의 보수 $h_j$는
$$
h_j = \begin{cases} 0 & (Y_j \le K), \\ \dfrac{Y_j - K}{K' - K} & (K < Y_j < K'), \\ 1 & (Y_j \ge K') \end{cases}
$$
이다.

**1.** 가격이 $g(K')$인 자산의 보수는 $Y_j \ge K'$이면 $1$, 아니면 $0$이므로 모든 상태에서 $h_j$ 이하이다. 차익거래가 없으므로 [[one-period-market|한 시기의 유한 시장과 차익거래]]의 (2)의 (i)에 의해 부등식이 성립한다. 두 보수가 다른 상태는 정확히 $K < Y_j < K'$인 상태 $j$이다. 그런 상태가 없으면 두 보수가 같으므로 같은 (2)의 (iii)에 의해 두 값이 같고, 있으면 (ii)에 의해 진짜 부등식이다.

**2.** $h_j > 0$이면 $Y_j > K$이고 $h_j \le 1$이므로, $h_j$는 모든 상태에서 가격이 $g(K)$인 자산의 보수 이하이다. 다시 (2)의 (i)에 의해 부등식이 성립한다.

**3.** 2번에서 $K = 10$, $K' = 12$로 두고 1번에서 $K = 8$, $K' = 10$으로 두면
$$
\begin{gathered}
g(10) \ge \frac{7/2 - 5/2}{2} = \frac12, \\
g(10) \le \frac{5 - 7/2}{2} = \frac34
\end{gathered}
$$
이다. 곧 $\tfrac12 \le g(10) \le \tfrac34$이다.
:::

:::exercise[단위를 바꾸어 한 가격을 세 번 계산하기]
시장
$$
S = (1, 5), \quad D = \begin{pmatrix} \tfrac65 & 9 \\ \tfrac65 & 3 \end{pmatrix}
$$
에서 자산 $1$을 채권, 자산 $2$를 주식이라 하자. 청구권은 $H = (6, 0)$이다.

1. 상태가격 벡터를 구하고, $H$의 무차익 가격을 상태가격으로, 또 복제 포트폴리오의 비용으로 구하여라.
2. 주식을 기준자산으로 하는 위험중립 확률을 구하고, 그것으로 $H$의 가격을 다시 구하여라.
3. 차익거래가 없는 아무 시장에서나, $Db > 0$, $Db' > 0$인 포트폴리오 $b$, $b'$과 상태가격 벡터 $\psi$ 하나를 정하자. $\psi$에 대응하는 $b$, $b'$, $b + b'$을 기준자산으로 하는 위험중립 확률을 $q^b$, $q^{b'}$, $q^{b+b'}$이라 하면 $q^{b+b'}$은 $q^b$와 $q^{b'}$의 가중평균임을 보이고 무게를 구하여라. 위의 시장에서 $b + b' = (1, 1)$일 때를 계산하여라.
:::

:::solution
**1.** $\tfrac65(\psi_1 + \psi_2) = 1$과 $9\psi_1 + 3\psi_2 = 5$의 해는 $\psi = \bigl(\tfrac{5}{12}, \tfrac{5}{12}\bigr)$ 하나이고 성분이 양수이다. [[replication-and-completeness|복제와 완비 시장]]의 (5)에 의해 완비 시장이고 $H$의 무차익 가격은 $\langle \psi, H \rangle = \tfrac{5}{12} \cdot 6 = \tfrac52$이다.

복제 포트폴리오 $\theta$는 $\tfrac65\theta_1 + 9\theta_2 = 6$, $\tfrac65\theta_1 + 3\theta_2 = 0$을 만족한다. 두 식을 빼면 $\theta_2 = 1$이고 $\theta_1 = -\tfrac52$이다. 비용은 $-\tfrac52 + 5 = \tfrac52$로 같다.

**2.** [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (3)에서 $b = (0, 1)$로 두면 $Db = (9, 3)$이고 비용은 $5$이므로
$$
q^b = \Bigl(\frac{5}{12} \cdot \frac95,\ \frac{5}{12} \cdot \frac35\Bigr) = \Bigl(\frac34, \frac14\Bigr)
$$
이다. $H$의 복제 포트폴리오에 (3)의 등식을 쓰면 가격은 $5\bigl(\tfrac34 \cdot \tfrac69 + \tfrac14 \cdot 0\bigr) = \tfrac52$이다.

**3.** 비용을 $\beta = \langle S, b \rangle$, $\beta' = \langle S, b' \rangle$이라 하자. 기본정리의 (3)에 의해 둘 다 양수이고, $D(b + b') = Db + Db' > 0$이므로 $b + b'$도 기준자산으로 쓸 수 있다. 모든 상태 $j$에서
$$
\begin{aligned}
q^{b+b'}_j &= \frac{\psi_j\bigl((Db)_j + (Db')_j\bigr)}{\beta + \beta'} \\
&= \frac{\beta}{\beta + \beta'}\,q^b_j + \frac{\beta'}{\beta + \beta'}\,q^{b'}_j
\end{aligned}
$$
이다. 무게는 전체 비용에서 $b$와 $b'$의 비용이 차지하는 몫이다.

위의 시장에서 $b = (1, 0)$, $b' = (0, 1)$로 두면 비용은 $1$과 $5$이다. 채권을 기준자산으로 하면 확률은 $\bigl(\tfrac5{12} \cdot \tfrac65, \tfrac5{12} \cdot \tfrac65\bigr) = \bigl(\tfrac12, \tfrac12\bigr)$이므로
$$
\begin{aligned}
q^{b+b'} &= \frac16\Bigl(\frac12, \frac12\Bigr) + \frac56\Bigl(\frac34, \frac14\Bigr) \\
&= \Bigl(\frac{17}{24}, \frac{7}{24}\Bigr)
\end{aligned}
$$
이다. 직접 계산해도 첫 성분은 $\tfrac{5}{12} \cdot \tfrac{51}{5} \cdot \tfrac16 = \tfrac{17}{24}$이다.
:::

:::exercise[콜 세 개의 가격에서 읽는 상태가격]
상태가 넷이고 주식의 보수가 차례로 $2, 4, 6, 10$이라 하자. 모든 상태에서 $1$을 주는 채권의 가격은 $1$, 주식의 가격은 $\tfrac{27}{5}$이고, 행사가격 $4$인 콜의 가격은 $x$, 행사가격 $6$인 콜의 가격은 $\tfrac45$이다. 자산은 이 넷뿐이고 $x$는 실수이다.

1. 이 시장에 차익거래가 없는 $x$의 범위를 구하여라.
2. 주식의 보수와 $5$의 차의 절댓값을 주는 청구권 $H = (3, 1, 1, 5)$를 채권, 주식, 콜로 나타내고, 차익거래가 없을 때의 가격을 $x$로 적어라.
3. $x = \tfrac95$일 때 상태가격 벡터를 구하고 2번의 답을 확인하여라.
:::

:::solution
[[options-and-state-prices|콜옵션과 상태가격]]의 기호로 $R = 1$, $y_1, \dots, y_4$는 $2, 4, 6, 10$이고 $c_1 = \tfrac{27}{5} - 2 = \tfrac{17}{5}$, $c_2 = x$, $c_3 = \tfrac45$, $c_4 = 0$이다.

**1.** 기울기는
$$
\begin{gathered}
\lambda_1 = \frac{17/5 - x}{2}, \quad \lambda_2 = \frac{x - 4/5}{2}, \\
\lambda_3 = \frac15
\end{gathered}
$$
이다. 콜옵션과 상태가격의 (3)에 의해 차익거래가 없는 것은 정확히 $1 > \lambda_1 > \lambda_2 > \lambda_3 > 0$일 때이다. $1 > \lambda_1$은 $x > \tfrac75$, $\lambda_1 > \lambda_2$는 $x < \tfrac{21}{10}$, $\lambda_2 > \lambda_3$은 $x > \tfrac65$와 같은 말이다. 따라서 범위는 $\tfrac75 < x < \tfrac{21}{10}$이다.

**2.** 같은 항목의 (1)에서 $k_1 = \tfrac{1 - 3}{2} = -1$, $k_2 = 0$, $k_3 = \tfrac{5 - 1}{4} = 1$이므로
$$
\begin{aligned}
H = {} & 3 \cdot \mathbf{1}_4 - (Y - 2 \cdot \mathbf{1}_4) \\
& + (Y - 4)^+ + (Y - 6)^+
\end{aligned}
$$
이다. 곧 채권 $5$, 주식 $-1$, 두 콜을 하나씩 가진 것이다. 가격은
$$
5 - \frac{27}{5} + x + \frac45 = x + \frac25
$$
이다.

**3.** $\lambda_1 = \tfrac45$, $\lambda_2 = \tfrac12$, $\lambda_3 = \tfrac15$이므로 같은 항목의 (2)에 의해
$$
\psi = \Bigl(\frac15,\ \frac{3}{10},\ \frac{3}{10},\ \frac15\Bigr)
$$
이다. $\langle \psi, H \rangle = \tfrac35 + \tfrac{3}{10} + \tfrac{3}{10} + 1 = \tfrac{11}{5}$이고, 2번의 식도 $\tfrac95 + \tfrac25 = \tfrac{11}{5}$이다.
:::

:::exercise[따로 덮는 비용과 함께 덮는 비용]
시장
$$
S = (1, 3), \quad D = \begin{pmatrix} 1 & 1 \\ 1 & 3 \\ 1 & 6 \end{pmatrix}
$$
에서 $H = (0, 0, 5)$, $H' = (0, 5, 0)$이라 하자. $u$는 초과복제 비용이다.

1. $u(H)$, $u(H')$, $u(H + H')$을 구하고, 저마다 비용이 가장 작은 초과복제 포트폴리오를 하나씩 들어라.
2. 본래의 두 자산에 보수가 $H$이고 가격이 $u(H)$인 자산을 더한 시장의 차익거래를 하나 들어라.
3. 차익거래가 없고 $Db > 0$인 포트폴리오 $b$가 있는 아무 시장에서나, 청구권 $G$는 복제할 수 없고 $G + G'$은 복제할 수 있으면 $u(G) + u(G') > u(G + G')$임을 보여라.
:::

:::solution
**1.** $\psi_1 + \psi_2 + \psi_3 = 1$과 $\psi_1 + 3\psi_2 + 6\psi_3 = 3$에서 $2\psi_1 = 3\psi_3$이므로
$$
\overline{\Psi} = \bigl\{(3x,\ 1 - 5x,\ 2x) : 0 \le x \le \tfrac15\bigr\}
$$
이다. $0 < x < \tfrac15$이면 세 성분이 모두 양수이므로 차익거래가 없고, 포트폴리오 $(1, 0)$의 보수는 모든 상태에서 양수이다. 세 청구권의 값은 차례로 $10x$, $5 - 25x$, $5 - 15x$이다. [[superhedging-duality|초과복제의 쌍대성]]의 (1)에 의해 초과복제 비용은 이 값의 최댓값이므로
$$
\begin{gathered}
u(H) = 2, \quad u(H') = 5, \\
u(H + H') = 5
\end{gathered}
$$
이다. 포트폴리오 $(-1, 1)$은 비용이 $-1 + 3 = 2$이고 보수가 $(0, 2, 5) \ge H$이다. 포트폴리오 $(5, 0)$은 비용이 $5$이고 보수가 $(5, 5, 5)$이므로 $H'$과 $H + H'$을 모두 초과복제한다. 따로 덮으면 $7$이 들지만 함께 덮으면 $5$면 된다.

**2.** 새 자산을 하나 팔고 1번의 포트폴리오 $(-1, 1)$을 가지면, 곧 $(-1, 1, -1)$을 가지면 비용은 $2 - 2 = 0$이고 보수는 $(0, 2, 5) - (0, 0, 5) = (0, 2, 0)$이다. 차익거래이다.

**3.** $G + G' = D\eta$인 포트폴리오 $\eta$가 있다. $G' = -G + D\eta$이므로 초과복제의 쌍대성의 (4)의 (iv)에 의해
$$
u(G') = u(-G) + \langle S, \eta \rangle
$$
이다. $G + G'$은 복제할 수 있으므로 (2)에 의해 $u(G + G')$은 그 무차익 가격 $\langle S, \eta \rangle$이다. 따라서
$$
\begin{aligned}
&u(G) + u(G') - u(G + G') \\
&\quad = u(G) + u(-G) = u(G) - l(G)
\end{aligned}
$$
이다. $G$를 복제할 수 없으므로 (2)에 의해 $l(G) < u(G)$이고, 이 차는 양수이다.
:::

:::exercise[완비 시장으로 만드는 데 필요한 자산의 수]
상태가 $m$개이고 보수행렬이 $D$인 시장 $(S, D)$에 차익거래가 없다고 하고 $r = \operatorname{rank} D < m$이라 하자.

1. 자산을 $k$개 더해 완비 시장이 되었으면, 더한 자산의 가격과 보수가 무엇이든 $k \ge m - r$임을 보여라.
2. 자산을 꼭 $m - r$개 더해, 차익거래가 없는 완비 시장을 만들 수 있음을 보여라.
3. $S = (1, 3)$이고 $D$의 행이 $(1, 1)$, $(1, 3)$, $(1, 6)$인 시장에, 셋째 상태에서만 $1$을 주는 자산을 가격 $\tfrac15$에 더하자. 차익거래가 없는 완비 시장임을 보이고, 둘째 상태에서만 $1$을 주는 청구권의 무차익 가격을 구하여라.
:::

:::solution
**1.** [[rank-of-a-matrix|행렬의 계수]]에서 $D$의 열공간에는 길이 $r$인 기저 $v_1, \dots, v_r$이 있다. 더한 자산의 보수를 $x_1, \dots, x_k \in \mathbb{R}^m$이라 하자. 완비 시장이 되었으면 넓힌 보수행렬의 열들이 $\mathbb{R}^m$을 생성한다. $D$의 열은 모두 $v_1, \dots, v_r$의 일차결합이므로 길이 $r + k$인 열 $v_1, \dots, v_r, x_1, \dots, x_k$가 $\mathbb{R}^m$을 생성한다. [[spanning-list-contains-basis|생성하는 열은 기저를 품는다]]에 의해 이 열에서 항을 지워 기저를 얻을 수 있고, $\mathbb{R}^m$의 기저의 길이는 $m$이므로 $m \le r + k$이다.

**2.** $v_1, \dots, v_r$은 일차독립이므로 [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $v_1, \dots, v_r, x_1, \dots, x_{m-r}$이 $\mathbb{R}^m$의 기저가 되는 벡터 $x_1, \dots, x_{m-r}$이 있다. 차익거래가 없으므로 [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 상태가격 벡터 $\psi$가 있다. 보수가 $x_j$이고 가격이 $\langle \psi, x_j \rangle$인 자산을 $1 \le j \le m - r$마다 더한다.

$\psi > 0$이고 $\psi$는 본래의 자산과 더한 자산의 가격을 모두 주므로, 넓힌 시장의 상태가격 벡터이다. 기본정리의 (1)에 의해 넓힌 시장에도 차익거래가 없다. 넓힌 보수행렬의 열공간은 $v_1, \dots, v_r$과 $x_1, \dots, x_{m-r}$을 모두 품으므로 $\mathbb{R}^m$이고, 계수가 $m$이다. [[replication-and-completeness|복제와 완비 시장]]의 (1)에 의해 완비 시장이다.

**3.** 넓힌 시장의 상태가격 벡터는
$$
\begin{aligned}
\psi_1 + \psi_2 + \psi_3 &= 1, \\
\psi_1 + 3\psi_2 + 6\psi_3 &= 3, \\
\psi_3 &= \tfrac15
\end{aligned}
$$
의 해 가운데 성분이 모두 양수인 것이다. 둘째 식에서 첫 식을 빼면 $2\psi_2 + 5\psi_3 = 2$이므로 $\psi_2 = \tfrac12$이고 $\psi_1 = \tfrac{3}{10}$이다. 해는 $\bigl(\tfrac{3}{10}, \tfrac12, \tfrac15\bigr)$ 하나이고 성분이 양수이므로 기본정리의 (1)에 의해 차익거래가 없고, 복제와 완비 시장의 (5)에 의해 완비 시장이다. 같은 (5)에 의해 둘째 상태에서만 $1$을 주는 청구권의 무차익 가격은 $\psi_2 = \tfrac12$이다.
:::

:::exercise[채권 두 개가 말해 주는 것과 말해 주지 않는 것]
채권 가는 시각 $1$과 $2$에 $1$씩 주고 가격이 $\tfrac95$이다. 채권 나는 시각 $1$과 $3$에 $1$씩 주고 가격이 $\tfrac{17}{10}$이다. 지급은 모두 정해져 있고, 시각 $1, 2, 3$만 생각한다.

1. 두 채권의 가격을 모두 주는 할인 인자 $(1, d_1, d_2, d_3)$을 모두 구하여라. 차익거래가 있는가?
2. 시각 $2$에 $1$을 받고 시각 $3$에 $1$을 내는 지급과, 시각 $3$에 $1$만 받는 지급은 저마다 두 채권으로 만들 수 있는가? 만들 수 있으면 비용을 구하여라.
3. 1번의 할인 인자 가운데 선도이율이 모두 $0$ 이상인 것을 구하고, 이때 $d_3$의 범위를 구하여라.
4. 시각 $3$에만 $1$을 주는 채권이 가격 $\tfrac34$으로 더해졌다고 하자. 선도이율 $f_1, f_2, f_3$을 구하여라.
:::

:::solution
**1.** $d_1 + d_2 = \tfrac95$, $d_1 + d_3 = \tfrac{17}{10}$이므로 $d_1 = x$로 두면 $d_2 = \tfrac95 - x$, $d_3 = \tfrac{17}{10} - x$이다. 셋이 모두 양수인 것은 정확히 $0 < x < \tfrac{17}{10}$일 때이므로 할인 인자는
$$
\bigl(1,\ x,\ \tfrac95 - x,\ \tfrac{17}{10} - x\bigr), \quad 0 < x < \tfrac{17}{10}
$$
들이다. 이런 할인 인자가 있으므로 [[arbitrage-free-discount-factors|채권 시장의 할인 인자]]의 (1)에 의해 차익거래가 없다.

**2.** 시각을 상태로 보면 상태가격 벡터는 1번의 $(d_1, d_2, d_3)$들이다. 첫째 지급은 채권 가를 하나 갖고 채권 나를 하나 팔면 된다. 시각 $1$의 지급이 지워지고 $(0, 1, -1)$이 남는다. 비용은 $\tfrac95 - \tfrac{17}{10} = \tfrac{1}{10}$이다.

둘째 지급의 값은 $d_3 = \tfrac{17}{10} - x$이고 이것은 $x$마다 다르다. [[replication-and-completeness|복제와 완비 시장]]의 (3)에 의해 두 채권으로 만들 수 없다.

**3.** [[discount-factors-and-forward-rates|할인 인자와 선도이율]]의 (2)에 의해 선도이율이 모두 $0$ 이상인 것은 정확히 $1 \ge d_1 \ge d_2 \ge d_3$일 때이다. 마지막 부등식은 언제나 성립하고, 앞의 둘은 $x \le 1$과 $x \ge \tfrac{9}{10}$이다. 따라서 $\tfrac{9}{10} \le x \le 1$이고 $\tfrac{7}{10} \le d_3 \le \tfrac45$이다.

**4.** $d_3 = \tfrac34$이므로 $x = \tfrac{19}{20}$이고 할인 인자는 $\bigl(1, \tfrac{19}{20}, \tfrac{17}{20}, \tfrac34\bigr)$이다. 따라서
$$
\begin{aligned}
f_1 &= \frac{20}{19} - 1 = \frac{1}{19}, \\
f_2 &= \frac{19}{17} - 1 = \frac{2}{17}, \\
f_3 &= \frac{17}{15} - 1 = \frac{2}{15}
\end{aligned}
$$
이다.
:::
