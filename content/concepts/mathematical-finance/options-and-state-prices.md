---
title: 콜옵션과 상태가격
title_en: Call Options and State Prices
aliases: [콜 가격에서 상태가격 구하기, 나비꼴 포트폴리오, 나비 스프레드, butterfly, state prices from call prices, Breeden-Litzenberger formula]
kind: theorem
field: mathematical-finance
msc: ["91G20", "15A03"]
level: undergrad
summary: 상태마다 주식의 보수가 서로 다른 한 시기의 유한 시장에서, 채권과 주식에 콜옵션 m − 2 개를 더하면 완비 시장이 된다. 보수를 꺾은선으로 보고 기울기가 바뀌는 만큼 콜을 가지면 어떤 청구권이든 복제된다. 상태가격은 콜 가격의 기울기의 차이이고, 차익거래가 없는 것은 그 기울기의 크기가 1/R 보다 작은 양수이고 행사가격이 커질수록 작아진다는 것과 같다.
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, prime-number, well-ordering-principle, finite-sum-of-reals, splitting-and-shifting-finite-sums, telescoping-sum, matrix, matrix-vector-product, rank-of-a-matrix, transpose, standard-inner-product, componentwise-order-on-rn, matrix-game, one-period-market, fundamental-theorem-one-period, replication-and-completeness, put-call-parity-and-bounds]
proof: full
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "BlackScholes.pdf, What the Volatility Surface Tells Us, 식 (18), pp.5–6"
    checked: original
    note: "출처는 콜 가격의 이차 차분으로 위험중립 분포의 밀도를 근사하고 행사가격에 관한 두 번째 도함수로 극한을 적는다. 이 항목의 (2)는 주식의 보수가 유한 개의 값만 갖는 경우의 대응물이며 근사가 아니라 등식이다. 식 (18)은 행사가격이 K 의 양옆인 콜을 하나씩 사고 K 인 콜을 둘 파는 나비꼴의 값에서 얻는다(p.5). 상태 하나에서만 양수를 주는 청구권을 콜로 만드는 이 항목의 직관과 같은 발상이다."
  - ref: lorig-introduction-to-financial-derivatives
    loc: "2.13 Constructing Other Payoffs, Theorem 2.13.3, pp.35–36 (증명은 p.37); 식 (2.14), p.38"
    checked: original
    note: "출처의 Theorem 2.13.3 은 두 볼록함수의 차인 보수를 상수, 행사가격 λ 인 콜과 풋의 차의 배수, 여러 행사가격의 풋과 콜의 적분의 합으로 적는다. 이 항목의 (1)은 값이 유한 개일 때 콜만으로 적은 대응물이다. 식 (2.14)는 그 보수의 가격을 채권과 콜과 풋의 가격으로 적은 것으로, (4)가 그 대응물이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$m \ge 2$가 정수이고 $y_1 < y_2 < \cdots < y_m$이 실수라 하자. $Y \in \mathbb{R}^m$은 $j$번째 성분이 $y_j$인 벡터이다. 곧 상태 $j$에서 주식의 보수가 $y_j$이고, 상태마다 이 값이 다르다. $\mathbf{1}_m$은 모든 성분이 $1$인 벡터이고, $x^+ = \max\{x, 0\}$이며 벡터 $(Y - K)^+$는 [[put-call-parity-and-bounds|풋–콜 패리티와 가격의 범위]]의 것이다. 여기서는 $Y \ge 0$이나 $K \ge 0$을 가정하지 않고 보수가 $(Y - K)^+$인 자산을 행사가격 $K$인 콜이라 한다.

**시장.** $R > 0$이 실수라 하자. 다음 $m$개의 자산만 있는 [[one-period-market|한 시기의 유한 시장]]을 생각한다. 가격이 $1$이고 보수가 $R\mathbf{1}_m$인 채권, 가격이 $s$이고 보수가 $Y$인 주식, 그리고 $2 \le j \le m - 1$인 정수 $j$마다 행사가격이 $y_j$이고 가격이 $c_j$인 콜. 가격 $s$와 $c_j$는 실수이다. $m = 2$이면 콜이 없다. 또
$$
c_1 = s - y_1/R, \quad c_m = 0
$$
으로 두고, $1 \le j \le m - 1$에서
$$
\lambda_j = \frac{c_j - c_{j+1}}{y_{j+1} - y_j}
$$
로 둔다.

1. (청구권을 콜로 나타내기) $H \in \mathbb{R}^m$이라 하고 $1 \le j \le m - 1$에서 $k_j = (H_{j+1} - H_j)/(y_{j+1} - y_j)$로 두면
   $$
   \begin{aligned}
   H = {} & H_1\mathbf{1}_m + k_1(Y - y_1\mathbf{1}_m) \\
   & + \sum_{j=2}^{m-1}(k_j - k_{j-1})(Y - y_j)^+
   \end{aligned}
   $$
   이다. 마지막 합은 성분마다의 합이고 $m = 2$이면 $0$이다. 따라서 이 시장은 완비 시장이고, $H$의 복제 포트폴리오는 하나뿐이다.
2. (콜 가격에서 상태가격으로) $D$가 이 시장의 보수행렬이고 $S$가 가격벡터이면, $D^T\psi = S$인 $\psi \in \mathbb{R}^m$은 정확히 하나이고
   $$
   \begin{aligned}
   \psi_1 &= \frac{1}{R} - \lambda_1, \\
   \psi_j &= \lambda_{j-1} - \lambda_j \quad (2 \le j \le m - 1), \\
   \psi_m &= \lambda_{m-1}
   \end{aligned}
   $$
   이다.
3. (차익거래가 없을 조건) 이 시장에 차익거래가 없는 것은 정확히
   $$
   \frac{1}{R} > \lambda_1 > \lambda_2 > \cdots > \lambda_{m-1} > 0
   $$
   일 때이다. $m = 2$이면 이 조건은 $y_1/R < s < y_2/R$이다.
4. (청구권의 가격) 시장에 차익거래가 없으면 $H$의 무차익 가격은
   $$
   \frac{H_1}{R} + k_1 c_1 + \sum_{j=2}^{m-1}(k_j - k_{j-1})\,c_j
   $$
   이다.
:::

:::english
Let $m \ge 2$ be an integer and let $y_1 < y_2 < \cdots < y_m$ be real numbers. $Y \in \mathbb{R}^m$ is the vector whose $j$-th component is $y_j$; that is, the stock pays $y_j$ in state $j$, and these values differ from state to state. $\mathbf{1}_m$ is the vector all of whose components are $1$, and $x^+ = \max\{x, 0\}$. Here an asset with payoff $(Y - K)^+$ is called a call with strike $K$ without assuming $Y \ge 0$ or $K \ge 0$.

**The market.** Let $R > 0$ be a real number. Consider the one-period finite market with exactly the following $m$ assets: a bond with price $1$ and payoff $R\mathbf{1}_m$, a stock with price $s$ and payoff $Y$, and for each integer $j$ with $2 \le j \le m - 1$ a call with strike $y_j$ and price $c_j$. The prices $s$ and $c_j$ are real numbers. If $m = 2$ there is no call. Put
$$
c_1 = s - y_1/R, \quad c_m = 0
$$
and, for $1 \le j \le m - 1$,
$$
\lambda_j = \frac{c_j - c_{j+1}}{y_{j+1} - y_j}.
$$

1. (Writing a claim with calls) Let $H \in \mathbb{R}^m$ and put $k_j = (H_{j+1} - H_j)/(y_{j+1} - y_j)$ for $1 \le j \le m - 1$. Then
   $$
   \begin{aligned}
   H = {} & H_1\mathbf{1}_m + k_1(Y - y_1\mathbf{1}_m) \\
   & + \sum_{j=2}^{m-1}(k_j - k_{j-1})(Y - y_j)^+.
   \end{aligned}
   $$
   The last sum is taken componentwise and is $0$ if $m = 2$. Hence this market is complete, and $H$ has only one replicating portfolio.
2. (From call prices to state prices) If $D$ is the payoff matrix and $S$ the price vector of this market, then there is exactly one $\psi \in \mathbb{R}^m$ with $D^T\psi = S$, and
   $$
   \begin{aligned}
   \psi_1 &= \frac{1}{R} - \lambda_1, \\
   \psi_j &= \lambda_{j-1} - \lambda_j \quad (2 \le j \le m - 1), \\
   \psi_m &= \lambda_{m-1}.
   \end{aligned}
   $$
3. (Condition for no arbitrage) This market has no arbitrage exactly when
   $$
   \frac{1}{R} > \lambda_1 > \lambda_2 > \cdots > \lambda_{m-1} > 0.
   $$
   If $m = 2$, this condition is $y_1/R < s < y_2/R$.
4. (Price of a claim) If the market has no arbitrage, the no-arbitrage price of $H$ is
   $$
   \frac{H_1}{R} + k_1 c_1 + \sum_{j=2}^{m-1}(k_j - k_{j-1})\,c_j.
   $$
:::

## 직관

가로축에 주식의 보수를, 세로축에 청구권의 보수를 놓고 $m$개의 점 $(y_j, H_j)$를 선분으로 이으면 꺾은선이 됩니다. 채권은 높이를, 주식은 처음의 기울기를 정합니다. 행사가격 $y_j$인 콜은 $y_j$까지는 $0$이고 그 뒤로 기울기가 $1$이므로, $y_j$에서 기울기를 바꾸는 부품입니다. 바꿀 기울기 $k_j - k_{j-1}$만큼 콜을 가지면 꺾은선이 그려집니다.

상태 $j$에서만 양수를 주는 청구권은 봉우리 하나짜리 꺾은선입니다. $2 \le j \le m - 1$이면 양옆의 행사가격 $y_{j-1}$, $y_{j+1}$의 콜을 사고 가운데 $y_j$의 콜을 팔아 만듭니다. 그 모양 때문에 나비꼴(butterfly)이라 합니다. 봉우리의 값이 콜 가격의 기울기의 차이 $\lambda_{j-1} - \lambda_j$로 나오는 까닭이 이것입니다.

(3)은 $(y_j, c_j)$를 잇는 꺾은선이 내려가되 점점 완만해진다는 뜻입니다. $-\lambda_j$가 그 꺾은선의 기울기이고, 첫 기울기가 $-1/R$보다 커야 한다는 조건이 더 붙습니다. 한 군데라도 어긋나면 어떤 상태 $j$의 $\psi_j$가 $0$ 이하가 되고, 그 상태에서만 $1$을 주는 청구권을 $0$ 이하의 비용으로 복제할 수 있습니다.

## 증명

:::idea
(1)은 상태 $1$에서 값을 맞추고, 상태 $i$에서 $i + 1$로 갈 때 양변이 같은 만큼 늘어나는 것을 확인한다. (2)는 $D^T\psi = S$에서 $\lambda_j = \psi_{j+1} + \cdots + \psi_m$을 얻는 것이다.
:::

:::hint
$i \ge j + 1$이면 $(y_i - y_j)^+ - (y_i - y_{j+1})^+ = y_{j+1} - y_j$이고, $i \le j$이면 이 차이는 $0$입니다.
:::

:::proof
정수의 순서는 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 (Z5)로 다룬다.

**(1)의 증명.** 오른쪽 벡터를 $G$라 하자. $1 \le i \le m$인 모든 $i$에서 $G_i = H_i$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $i = 1$이면 $y_1 - y_1 = 0$이고, $2 \le j \le m - 1$에서 $y_1 - y_j < 0$이므로 $(y_1 - y_j)^+ = 0$이다. 따라서 $G_1 = H_1$이다.

$1 \le i \le m - 1$이고 $G_i = H_i$라 하자. $2 \le j \le m - 1$에 대하여 $j \le i$이면 $(y_{i+1} - y_j)^+ - (y_i - y_j)^+ = y_{i+1} - y_i$이고, $j \ge i + 1$이면 $y_i - y_j < 0$이고 $y_{i+1} - y_j \le 0$이므로 이 차이는 $0$이다. 따라서
$$
\begin{aligned}
&G_{i+1} - G_i \\
&\quad = \Bigl(k_1 + \sum_{j=2}^{i}(k_j - k_{j-1})\Bigr)(y_{i+1} - y_i) \\
&\quad = k_i(y_{i+1} - y_i) \\
&\quad = H_{i+1} - H_i
\end{aligned}
$$
이다. 둘째 등식은 [[telescoping-sum|망원 합]]이다($i = 1$이면 합이 $0$이다). 따라서 $G_{i+1} = H_{i+1}$이다.

$\mathbf{1}_m$은 채권의 보수의 $R^{-1}$배이므로 오른쪽은 이 시장의 자산들의 보수의 일차결합이다. 따라서 모든 $H$를 복제할 수 있고 시장은 [[replication-and-completeness|완비 시장]]이다. $D$는 $m \times m$ 행렬이고 복제와 완비 시장의 (1)에 의해 $\operatorname{rank} D = m$이므로, [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 $D\theta = H$인 $\theta$는 하나뿐이다.

**(2)의 증명.** $D^T\psi = S$는 다음과 같은 말이다([[standard-inner-product|표준내적]]의 (3)).
$$
\begin{aligned}
R\langle \mathbf{1}_m, \psi \rangle &= 1, \\
\langle Y, \psi \rangle &= s, \\
\langle (Y - y_j)^+, \psi \rangle &= c_j \quad (2 \le j \le m - 1)
\end{aligned}
$$
$(Y - y_1)^+ = Y - y_1\mathbf{1}_m$이고 $(Y - y_m)^+ = 0$이므로, 앞의 두 식이 성립하면 마지막 식은 $j = 1$과 $j = m$에서도 성립한다.

$\psi$가 이 식들을 만족한다고 하자. $1 \le j \le m - 1$에서 벡터 $(Y - y_j)^+ - (Y - y_{j+1})^+$의 $i$번째 성분은 $i \le j$이면 $0$이고 $i \ge j + 1$이면 $(y_i - y_j) - (y_i - y_{j+1}) = y_{j+1} - y_j$이다. 따라서
$$
\begin{aligned}
c_j - c_{j+1} &= (y_{j+1} - y_j)\sum_{i=j+1}^{m}\psi_i, \\
\lambda_j &= \sum_{i=j+1}^{m}\psi_i
\end{aligned}
$$
이다. $j = m - 1$이면 $\psi_m = \lambda_{m-1}$이고, $2 \le j \le m - 1$이면 $\lambda_{j-1} - \lambda_j = \psi_j$이며, $\langle \mathbf{1}_m, \psi \rangle = 1/R$이므로 $\psi_1 = 1/R - \lambda_1$이다. 곧 $\psi$는 진술의 벡터일 수밖에 없다.

거꾸로 $\psi$를 진술의 식으로 정하자. 망원 합에 의해 $1 \le j \le m - 1$에서 $\sum_{i=j+1}^{m}\psi_i = \lambda_j$이고 $\langle \mathbf{1}_m, \psi \rangle = 1/R$이다. $a_j = \langle (Y - y_j)^+, \psi \rangle$로 두면 위와 같은 계산으로 $1 \le j \le m - 1$에서 $a_j - a_{j+1} = (y_{j+1} - y_j)\lambda_j = c_j - c_{j+1}$이고 $a_m = 0 = c_m$이다. 따라서 $a_j - c_j$는 $j$에 관계없이 $0$이고, 모든 $j$에서 $a_j = c_j$이다. $a_1 = \langle Y, \psi \rangle - y_1/R$이고 $c_1 = s - y_1/R$이므로 $\langle Y, \psi \rangle = s$이다. 곧 $D^T\psi = S$이다.

**(3)의 증명.** [[fundamental-theorem-one-period|한 시기의 자산가격 기본정리]]의 (1)에 의해 차익거래가 없는 것은 정확히 $\psi > 0$이고 $D^T\psi = S$인 $\psi$가 있을 때이다. (2)에 의해 그런 $\psi$는 (2)의 벡터뿐이고, 그것의 모든 성분이 양수라는 것이 진술의 부등식이다. $m = 2$이면 $\lambda_1 = (s - y_1/R)/(y_2 - y_1)$이므로 $\lambda_1 > 0$은 $s > y_1/R$이고, $\lambda_1 < 1/R$은 $s - y_1/R < (y_2 - y_1)/R$, 곧 $s < y_2/R$이다.

**(4)의 증명.** (1)에서 얻은 복제 포트폴리오는 채권을 $(H_1 - k_1y_1)/R$만큼, 주식을 $k_1$만큼, 행사가격 $y_j$인 콜을 $k_j - k_{j-1}$만큼 갖는다. 그 비용은
$$
\begin{aligned}
&\frac{H_1 - k_1y_1}{R} + k_1s + \sum_{j=2}^{m-1}(k_j - k_{j-1})c_j
\end{aligned}
$$
이고 $k_1s - k_1y_1/R = k_1c_1$이다. 복제와 완비 시장의 (2)에 의해 이것이 무차익 가격이다.
:::

## 예시와 반례

:::example[상태가 셋인 시장]
$R = 1$이고 $y_1 = 1$, $y_2 = 2$, $y_3 = 4$, $s = 2$이며 행사가격 $2$인 콜의 가격이 $c_2 = \frac{2}{7}$이라 합시다. $c_1 = 2 - 1 = 1$, $c_3 = 0$이므로
$$
\begin{aligned}
\lambda_1 &= \frac{1 - 2/7}{1} = \frac{5}{7}, \\
\lambda_2 &= \frac{2/7}{2} = \frac{1}{7}
\end{aligned}
$$
입니다. $1 > \frac{5}{7} > \frac{1}{7} > 0$이므로 차익거래가 없고 $\psi = (\frac{2}{7}, \frac{4}{7}, \frac{1}{7})$입니다. 실제로 성분의 합은 $1$이고 $\frac{2}{7} + \frac{8}{7} + \frac{4}{7} = 2$입니다.
:::

:::example[가운데 상태에서만 $1$을 주는 청구권]
같은 시장에서 $H = (0, 1, 0)$이면 $k_1 = 1$, $k_2 = -\frac{1}{2}$이고
$$
H = (Y - \mathbf{1}_3) - \tfrac{3}{2}(Y - 2)^+
$$
입니다. 주식을 하나 갖고 채권을 $1$만큼 팔고 콜을 $\frac{3}{2}$만큼 판 것입니다. 비용은 $1 - \frac{3}{2} \cdot \frac{2}{7} = \frac{4}{7} = \psi_2$입니다.
:::

:::counterexample[두 상태에서 주식의 보수가 같은 경우]
상태가 셋이고 주식의 보수가 $(1, 1, 3)$이면 모든 콜의 보수는 첫째 상태와 둘째 상태에서 같습니다. 행사가격이 무엇인 콜을 아무리 많이 더해도 포트폴리오의 보수의 처음 두 성분이 같으므로 $(1, 0, 0)$을 복제할 수 없습니다. 상태마다 주식의 보수가 다르다는 가정이 필요합니다.
:::

## 확인 질문

:::check[콜 대신 같은 행사가격의 풋 $m - 2$개를 더해도 완비 시장입니까?]
그렇습니다. $(Y - y_j)^+ = (y_j - Y)^+ + Y - y_j\mathbf{1}_m$이므로 콜의 보수는 풋, 주식, 채권의 보수의 일차결합입니다. 콜로 복제한 것은 풋으로도 복제할 수 있습니다.
:::

:::check[(3)의 조건에서 $\lambda_1 = \lambda_2$인 시장의 차익거래를 하나 들어 보세요. $m \ge 3$입니다.]
(2)에서 $\psi_2 = 0$입니다. 상태 $2$에서만 $1$을 주는 청구권의 복제 포트폴리오를 $\theta$라 하면, $D^T\psi = S$이므로 비용은 $\langle \psi, D\theta \rangle = \psi_2 = 0$입니다. 비용이 $0$이고 보수가 $0$ 이상이며 $0$이 아니므로 차익거래입니다.
:::
