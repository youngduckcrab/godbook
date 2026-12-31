---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[두 칸짜리 상자의 고온 전개]
상자 격자 그래프 $G_{2,1}$ 위에서 모든 변의 상호작용이 $\beta \ge 0$이고 외부장이 $0$인 이징 모형을 생각한다. $t = \tanh\beta$로 쓰고, $p = (1, 0)$, $q = (1, 1)$이라 하자.

1. $G_{2,1}$의 짝수 변 집합을 모두 찾고 다음을 보여라.
   $$
   Z = 2^6(\cosh\beta)^7(1 + 2t^4 + t^6)
   $$
2. $\langle \sigma_p\sigma_q \rangle$를 $t$로 나타내라.
3. $t = \frac{1}{2}$일 때의 값을 구하고, 변 $\{p, q\}$ 하나만 있는 그래프에서의 값과 견주어라.
:::

:::solution
**1.** [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (1)의 (i)에 의해 꼭짓점은 $6$개, 변은 $7$개, 면은 $2$개이다. 같은 항목의 (2)에 의해 짝수 변 집합은 면의 집합 $A$의 둘레 $D(A)$이므로 모두 $4$개이다. $A = \emptyset$이면 $\emptyset$이고, $A$가 면 하나이면 그 면의 변 $4$개이다. $A$가 두 면 모두이면 두 면이 함께 갖는 변 $e = \{p, q\}$를 뺀 $6$개이다.

[[high-temperature-expansion|고온 전개]]의 (1)에서 $A = \emptyset$인 경우를 쓴다. $\operatorname{odd}(D) = \emptyset$인 $D$가 짝수 변 집합이므로
$$
Z = 2^6(\cosh\beta)^7(1 + 2t^4 + t^6)
$$
이다.

**2.** $D \subseteq E$이면 $D \mathbin{\triangle} \{e\}$의 차수는 $p$와 $q$에서만 $D$의 차수와 $1$만큼 다르다. 따라서 $\operatorname{odd}(D) = \{p, q\}$인 것은 정확히 $D \mathbin{\triangle} \{e\}$가 짝수 변 집합일 때이다. 그러므로 그런 $D$는 1의 네 집합과 $\{e\}$의 대칭차이다.

- $\emptyset$에서는 $\{e\}$이고 변이 $1$개이다.
- 면 하나의 변 $4$개는 $e$를 포함하므로 $e$를 뺀 $3$개가 남는다. 두 가지이다.
- $6$개짜리에는 $e$가 들어 있지 않으므로 $e$를 더해 $7$개이다.

고온 전개의 (2)에 의해
$$
\langle \sigma_p\sigma_q \rangle = \frac{t + 2t^3 + t^7}{1 + 2t^4 + t^6}
$$
이다.

**3.** $t = \frac{1}{2}$이면 분자는 $\frac{64 + 32 + 1}{128} = \frac{97}{128}$이고 분모는 $\frac{64 + 8 + 1}{64} = \frac{146}{128}$이다. 값은 $\frac{97}{146}$, 약 $0.664$이다. 변 하나만 있으면 값은 $\tanh\beta = \frac{1}{2}$이다([[gibbs-distribution-examples|작은 이징 모형과 하드코어 모형]]의 (2)). $p$와 $q$를 잇는 다른 길이 있어서 상관이 커졌고, 이것은 [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (4)의 (ii)에 맞는다.
:::

:::exercise[쌍대 역온도의 수치와 저온의 압력]
$d = 2$이고 외부장이 $0$일 때의 압력을 $\psi(\beta)$로 쓴다.

1. $\sinh(2\beta) = 2$인 $\beta$와 그 쌍대 역온도 $\beta^*$를 로그로 나타내라. $\tanh\beta$의 값도 구하라.
2. 1의 $\beta$에서 $\psi(\beta) - \psi(\beta^*)$를 구하라.
3. $\beta$가 $\infty$로 갈 때 $\psi(\beta) - 2\beta$가 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** $(\cosh 2\beta)^2 = 1 + (\sinh 2\beta)^2 = 5$이고 $\cosh$의 값은 양수이므로 $\cosh 2\beta = \sqrt{5}$이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2)). 따라서 $\exp(2\beta) = \cosh 2\beta + \sinh 2\beta = 2 + \sqrt{5}$이고
$$
\beta = \tfrac{1}{2}\ln(2 + \sqrt{5})
$$
이며 약 $0.722$이다. 또
$$
\begin{aligned}
\tanh\beta &= \frac{\exp(2\beta) - 1}{\exp(2\beta) + 1} = \frac{1 + \sqrt{5}}{3 + \sqrt{5}} \\
&= \frac{(1 + \sqrt{5})(3 - \sqrt{5})}{4} \\
&= \frac{\sqrt{5} - 1}{2}
\end{aligned}
$$
이다. 이 수의 역수는 $\frac{\sqrt{5} + 1}{2}$이므로
$$
\begin{aligned}
\beta^* &= -\tfrac{1}{2}\ln\tanh\beta \\
&= \tfrac{1}{2}\ln\frac{1 + \sqrt{5}}{2}
\end{aligned}
$$
이고 약 $0.241$이다.

**2.** [[kramers-wannier-duality|크라머르스–바니어 쌍대성]]의 (3)에 의해 $\psi(\beta) - \psi(\beta^*) = \ln\sinh(2\beta) = \ln 2$이다.

**3.** $\beta > 0$이라 하자. $2\sinh(2\beta) = \exp(2\beta)\bigl(1 - \exp(-4\beta)\bigr)$이므로 크라머르스–바니어 쌍대성의 (3)에 의해
$$
\begin{aligned}
\psi(\beta) - 2\beta &= \bigl(\psi(\beta^*) - \ln 2\bigr) \\
&\quad + \ln\bigl(1 - \exp(-4\beta)\bigr)
\end{aligned}
$$
이다. $\beta$가 $\infty$로 가면 $\exp(-4\beta)$가 $0$으로 가므로 둘째 항은 $0$으로 수렴한다.

$\psi(0) = \ln 2$이므로([[ising-pressure|압력의 존재]]의 (3)) 같은 항목의 (4)에 의해 $|\psi(\beta^*) - \ln 2| \le 2\beta^*$이다. $\beta$가 $\infty$로 가면 $\tanh\beta$는 $1$로 가고 $\beta^* = -\frac{1}{2}\ln\tanh\beta$는 $0$으로 간다. 따라서 첫 항도 $0$으로 수렴한다.
:::

:::exercise[홀수 점이 정해진 변 집합의 개수]
$a$, $b$가 자연수이고 $G_{a,b} = (V, E)$가 상자 격자 그래프라 하자. $A \subseteq V$이고 $|A|$가 짝수라 하자.

1. $D$, $D' \subseteq E$이면 $\operatorname{odd}(D \mathbin{\triangle} D') = \operatorname{odd}(D) \mathbin{\triangle} \operatorname{odd}(D')$임을 보여라.
2. $\operatorname{odd}(D) = A$인 $D \subseteq E$가 정확히 $2^{ab}$개임을 보여라.
3. $G_{a,b}$ 위에서 모든 변의 상호작용이 $\beta$이고 외부장이 $0$인 이징 모형에서, $\beta$가 $\infty$로 가면 $\langle \sigma_A \rangle$가 $1$로 수렴함을 2를 써서 보여라. $|A|$가 홀수이면 어떤가?
:::

:::solution
**1.** $v \in V$라 하자. $v$에 붙은 $D \mathbin{\triangle} D'$의 변의 개수는 $v$에 붙은 $D$의 변의 개수와 $D'$의 변의 개수의 합에서 둘 다에 드는 변의 개수의 두 배를 뺀 것이다. 따라서 그것이 홀수인 것은 정확히 두 개수 가운데 하나만 홀수일 때이다.

**2.** 먼저 그런 $D$가 하나 있음을 보인다. $A$의 점을 둘씩 짝지어 $\{x_1, y_1\}, \dots, \{x_k, y_k\}$로 적는다($A = \emptyset$이면 $k = 0$이다). $G_{a,b}$에서는 좌표를 하나씩 바꾸어 어느 점에서나 다른 점으로 갈 수 있으므로 $x_i$와 $y_i$를 잇는 경로가 있다. 그 변의 집합을 $P_i$라 하자. 경로의 두 끝에서는 차수가 $1$이고 안쪽 점에서는 $2$이므로 $\operatorname{odd}(P_i) = \{x_i, y_i\}$이다. $D_0 = P_1 \mathbin{\triangle} \cdots \mathbin{\triangle} P_k$로 두면 1에 의해 $\operatorname{odd}(D_0) = A$이다.

1에 의해 $\operatorname{odd}(D) = A$인 것은 정확히 $\operatorname{odd}(D \mathbin{\triangle} D_0) = \emptyset$, 곧 $D \mathbin{\triangle} D_0$이 짝수 변 집합일 때이다. $D$를 $D \mathbin{\triangle} D_0$으로 보내는 함수는 두 번 하면 처음으로 돌아오므로, 구하는 개수는 짝수 변 집합의 개수와 같다. [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (2)에 의해 이것은 면의 집합 $F$의 부분집합의 개수이고, $|F| = ab$이므로 $2^{ab}$이다.

**3.** $t = \tanh\beta$라 하자. [[high-temperature-expansion|고온 전개]]의 (2)에 의해
$$
\langle \sigma_A \rangle = \frac{\sum_{\operatorname{odd}(D) = A} t^{|D|}}{\sum_{\operatorname{odd}(D) = \emptyset} t^{|D|}}
$$
이다. $\beta$가 $\infty$로 가면 $t$는 $1$로 가고, 유한합의 항이 저마다 $1$로 간다. 2에 의해 분자와 분모의 항의 개수는 모두 $2^{ab}$이므로 분자와 분모는 $2^{ab}$으로 수렴하고 $\langle \sigma_A \rangle$는 $1$로 수렴한다.

$|A|$가 홀수이면 고온 전개의 (2)에 의해 $\langle \sigma_A \rangle$는 모든 $\beta$에서 $0$이므로 극한도 $0$이다. 곧 상자가 유한하면 아무리 온도가 낮아도 자유 경계 조건은 어느 방향도 고르지 않는다.
:::

:::exercise[면의 개수와 둘레의 길이]
상자 격자 그래프 $G_{a,b}$의 면의 집합 $F$와 둘레 $D(A)$를 생각한다.

1. $A \subseteq F$이고, $A$가 첫 좌표가 $i$인 면을 포함하는 $i$가 $p$개, 둘째 좌표가 $j$인 면을 포함하는 $j$가 $q$개라 하자. $|D(A)| \ge 2p + 2q$임을 보여라.
2. 모든 $A \subseteq F$에서 $16|A| \le |D(A)|^2$임을 보이고, 등호가 성립하는 $A \ne \emptyset$의 예를 들어라.
3. 길이가 $4$인 닫힌 윤곽은 면을 정확히 하나 둘러싸고, 길이가 $6$인 닫힌 윤곽은 면을 둘 이하로 둘러쌈을 보여라. 따라서 $f \in F$이면 $|\mathcal{K}_4(f)| \le 1$임을 설명하라.
:::

:::solution
**1.** 첫 좌표가 $i$인 $A$의 면 가운데 둘째 좌표가 가장 큰 것을 $(i, j)$, 가장 작은 것을 $(i, j')$이라 하자. 가로 변 $\mathrm{h}_{i,j}$의 양쪽 면은 $(i, j) \in A$와, $A$에 들지 않는 $(i, j + 1)$ 또는 $\infty$이다. 따라서 $\mathrm{h}_{i,j} \in D(A)$이고, 같은 까닭으로 $\mathrm{h}_{i,j'-1} \in D(A)$이다. $j' - 1 < j$이므로 두 변은 다르다. 그런 $i$가 $p$개이므로 $D(A)$에는 가로 변이 $2p$개 이상 있다. 좌표의 역할을 바꾸면 세로 변이 $2q$개 이상 있다.

**2.** $A$의 면은 첫 좌표가 $p$가지, 둘째 좌표가 $q$가지이므로 $|A| \le pq$이다. $(p + q)^2 - 4pq = (p - q)^2 \ge 0$이므로 1에 의해
$$
\begin{aligned}
|D(A)|^2 &\ge 4(p + q)^2 \\
&\ge 16pq \ge 16|A|
\end{aligned}
$$
이다. $A = \emptyset$이면 양쪽이 $0$이다.

$1 \le k \le \min\{a, b\}$이고 $A = \{1, \dots, k\} \times \{1, \dots, k\}$이면 $|A| = k^2$이다. $D(A)$는 $1 \le i \le k$인 $\mathrm{h}_{i,0}$, $\mathrm{h}_{i,k}$와 $1 \le j \le k$인 $\mathrm{v}_{0,j}$, $\mathrm{v}_{k,j}$로 되어 있어 $|D(A)| = 4k$이고 등호가 성립한다.

**3.** 닫힌 윤곽 $\gamma$가 둘러싸는 면의 집합 $A_\gamma$는 $D(A_\gamma) = \gamma$이고 공집합이 아니다([[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (5)). 2에 의해 $|\gamma| = 4$이면 $|A_\gamma| \le 1$이고, $|\gamma| = 6$이면 $|A_\gamma| \le \frac{36}{16} < 3$이다. 따라서 앞의 경우에는 정확히 하나, 뒤의 경우에는 둘 이하이다.

$\gamma \in \mathcal{K}_4(f)$이면 $f \in A_\gamma$이고 $|A_\gamma| = 1$이므로 $A_\gamma = \{f\}$, $\gamma = D(\{f\})$이다. 그러므로 $\mathcal{K}_4(f)$의 원소는 많아야 하나이다.
:::

:::exercise[고온에서 스핀 합의 크기]
$d$가 자연수이고 외부장은 $0$이며, $\beta \ge 0$이 $q = (2d - 1)\tanh\beta < 1$을 만족한다고 하자. $\Sigma_n = \sum_{x \in \Lambda_n}\sigma_x$로 쓴다.

1. 모든 $x$, $y \in \Lambda_n$에서 다음을 보여라.
   $$
   \begin{aligned}
   0 &\le \langle \sigma_x\sigma_y \rangle^{\mathrm{f}}_{\Lambda_n} \\
   &\le \frac{2d}{2d - 1}\cdot\frac{q^{\|y - x\|_1}}{1 - q}
   \end{aligned}
   $$
2. $n$과 상관없는 실수 $C$가 있어 모든 $n$에서
   $$
   \langle \Sigma_n^2 \rangle^{\mathrm{f}}_{\Lambda_n} \le C\,|\Lambda_n|
   $$
   임을 보여라. $C$를 $d$와 $q$로 나타내라.
3. $|\Lambda_n|^{-1}\Sigma_n$의 제곱의 기댓값이 $0$으로 수렴함을 보여라. $\langle \Sigma_n^2 \rangle^{\mathrm{f}}_{\Lambda_n} \ge |\Lambda_n|$도 보여라.
:::

:::solution
$c_0 = \frac{2d}{(2d - 1)(1 - q)}$로 쓴다.

**1.** [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (6)에 의해 $n \le k$이면 $0 \le \langle \sigma_x\sigma_y \rangle^{\mathrm{f}}_{\Lambda_n} \le \langle \sigma_x\sigma_y \rangle^{\mathrm{f}}_{\Lambda_k}$이다. $x = y$이면 $\sigma_x\sigma_y = 1$이어서 모두 $1$이다. $k$를 $\infty$로 보내고 평행이동([[infinite-volume-spin-correlations|무한 격자의 스핀 상관]]의 (2)의 (iii))을 쓰면
$$
\begin{aligned}
\langle \sigma_x\sigma_y \rangle^{\mathrm{f}}_{\Lambda_n} &\le \langle \sigma_x\sigma_y \rangle^{\mathrm{f}} \\
&= \langle \sigma_0\sigma_{y-x} \rangle^{\mathrm{f}}
\end{aligned}
$$
이다. [[high-temperature-decay|고온에서 자화의 소멸]]의 (2)에 의해 오른쪽은 $c_0\,q^{\|y - x\|_1}$ 이하이다.

**2.** $\Sigma_n^2 = \sum_{x, y \in \Lambda_n}\sigma_x\sigma_y$이다. $x$를 고정하면 $y - x$는 $\Lambda_{2n}$의 서로 다른 점들을 지나므로 1에 의해
$$
\langle \Sigma_n^2 \rangle^{\mathrm{f}}_{\Lambda_n} \le |\Lambda_n|\,c_0\sum_{z \in \Lambda_{2n}} q^{\|z\|_1}
$$
이다. $q^{\|z\|_1}$은 좌표마다의 $q^{|z(i)|}$의 곱이므로 [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해
$$
\begin{aligned}
\sum_{z \in \Lambda_{2n}} q^{\|z\|_1} &= \Bigl(\sum_{k=-2n}^{2n} q^{|k|}\Bigr)^d \\
&\le \Bigl(\frac{1 + q}{1 - q}\Bigr)^d
\end{aligned}
$$
이다. 마지막에는 $1 + 2\sum_{k=1}^{2n}q^k \le 1 + \frac{2q}{1 - q}$를 썼다. 따라서
$$
C = \frac{2d}{(2d - 1)(1 - q)}\Bigl(\frac{1 + q}{1 - q}\Bigr)^d
$$
로 두면 된다.

**3.** 2에 의해 $|\Lambda_n|^{-1}\Sigma_n$의 제곱의 기댓값은 $C\,|\Lambda_n|^{-1} = C(2n + 1)^{-d}$ 이하이고 $0$ 이상이므로 $0$으로 수렴한다. 아래쪽 어림은 $\langle \sigma_x\sigma_y \rangle^{\mathrm{f}}_{\Lambda_n} \ge 0$이고 $x = y$인 항이 $1$이라는 데서 나온다.

$\beta = 0$이면 $q = 0$이고 스핀이 서로 독립이어서 $\langle \Sigma_n^2 \rangle = |\Lambda_n|$이다. $q < 1$이면 스핀이 얽혀 있어도 $\Sigma_n$의 크기는 독립인 경우의 상수배를 넘지 않는다.
:::

:::exercise[폭이 정해진 띠의 가운데 스핀]
$\beta \ge 0$, $L$이 자연수, $n$이 $0$ 이상인 정수이고 $\Lambda = \{-n, \dots, n\} \times \{1, \dots, L\} \subseteq \mathbb{Z}^2$이라 하자. $1 \le j \le L$인 점 $(-n - 1, j)$와 $(n + 1, j)$에서 $1$이고 나머지에서 $0$인 $\Lambda$의 경계 조건을 $\eta$라 하고, 외부장은 $0$으로 둔다.

1. $u \ge 0$이라 하고 $\Lambda$ 안의 세로 변(둘째 좌표만 다른 두 점을 잇는 변)의 상호작용만 $\beta + u$로 바꾼 모형의 기댓값을 $\langle \cdot \rangle_u$로 쓰자. $\langle \sigma_{(0,j)} \rangle_u$가 $u$에 대하여 줄지 않음을 보여라.
2. $s = \tanh(L\beta)$라 하자. $u$를 $\infty$로 보내어 다음을 보여라.
   $$
   0 \le \langle \sigma_{(0,j)} \rangle^{\eta}_{\Lambda} \le \frac{2s^{n+1}}{1 + s^{2n+2}}
   $$
3. $L$과 $\beta$를 고정하고 $n$을 $\infty$로 보내면 어떻게 되는가? [[peierls-argument|페이얼스 논증]]과 견주어 무엇이 다른지 말하라.
:::

:::solution
**1.** $\eta$의 값이 $0$ 이상이므로 외부장 $h^{\eta}$는 $0$ 이상이다. $u$를 키우면 세로 변의 상호작용만 커지고 모든 상호작용이 $0$ 이상이므로 [[griffiths-second-inequality|그리피스의 둘째 부등식]]의 (4)의 (i)에 의해 $\langle \sigma_{(0,j)} \rangle_u$는 줄지 않는다.

**2.** 왼쪽 부등식은 [[griffiths-first-inequality|그리피스의 첫째 부등식]]의 (4)이다. 오른쪽을 보이자.

$u = 0$인 모형의 가중치를 $w(\sigma)$라 하고 세로 변의 집합을 $F$라 하자. $\langle \cdot \rangle_u$의 가중치를 상수 $\exp(u|F|)$로 나누면
$$
w(\sigma)\exp\Bigl(-u\sum_{e \in F}(1 - \sigma_e)\Bigr)
$$
이다. 첫 좌표가 같은 점의 스핀이 모두 같은 배열에서는 지수가 $0$이다. 그렇지 않은 배열에서는 $\sigma_e = -1$인 $e \in F$가 있어 지수가 $-2u$ 이하이고, $u$가 $\infty$로 가면 이 가중치는 $0$으로 간다. 따라서 $\langle \sigma_{(0,j)} \rangle_u$는 첫 좌표가 같은 점의 스핀이 모두 같은 배열만 남기고 가중치 $w$로 구한 평균으로 수렴한다.

그런 배열은 첫 좌표가 $i$인 점의 스핀을 모두 $s_i$로 둔 것이고 $(s_i)$는 $\{-1, 1\}^{\{-n, \dots, n\}}$을 움직인다. 이때 세로 변의 몫은 상수이고 가로 변은 $i$마다 $L$개이므로, $w$는 상수배를 빼면
$$
\begin{aligned}
&\exp\Bigl(L\beta\sum_{i=-n}^{n-1}s_is_{i+1} \\
&\qquad\quad + L\beta(s_{-n} + s_n)\Bigr)
\end{aligned}
$$
이다. 이것은 [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (4)에서 $\beta$를 $L\beta$로 바꾼 가중치이다. $n = 0$이면 한 점의 외부장이 $2L\beta$여서 역시 맞는다. 따라서 극한은 $\frac{2s^{n+1}}{1 + s^{2n+2}}$이다. 1에 의해 $u = 0$에서의 값 $\langle \sigma_{(0,j)} \rangle^{\eta}_{\Lambda}$는 이 극한 이하이다.

**3.** $0 \le s < 1$이므로 2의 오른쪽은 $0$으로 수렴하고, 가운데 스핀의 기댓값도 $0$으로 수렴한다. $\beta$가 아무리 커도 그렇다.

페이얼스 논증의 (2)에 의해 $\beta$가 크면 정사각형 상자의 가운데 스핀의 기댓값은 상자가 커져도 양수로 남는다. 거기에서는 상자의 네 변이 모두 멀어지고 경계 조건을 네 변에 모두 준다. 띠에서는 가운데를 두 끝에서 떼어 놓으려면 폭 $L$을 가로지르는 어긋난 변 $L$개면 충분하고, 그 자리는 띠의 길이만큼 많다. 폭을 고정하면 한 방향으로만 길어지므로 1차원과 같은 일이 일어난다.
:::

:::exercise[낮은 온도에서 자발 자화의 어림]
$d = 2$이고 외부장은 $0$이라 하자. $\beta > \frac{1}{2}\ln 3$이고 $x = 9\exp(-4\beta)$로 쓴다. 문제 "면의 개수와 둘레의 길이"의 3을 써도 된다.

1. 모든 $n$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\exp(8\beta)\,\mu^{+}_{\Lambda_n}(\sigma_0 = -1) \\
   &\quad \le 1 + 9\Bigl(\frac{1}{(1 - x)^2} - 1\Bigr)
   \end{aligned}
   $$
2. $n \ge 1$이면 다음을 보여라.
   $$
   \begin{aligned}
   &\mu^{+}_{\Lambda_n}(\sigma_0 = -1) \\
   &\quad \ge \frac{1 - \frac{4}{9}\bigl(\frac{x}{1 - x}\bigr)^2}{1 + \exp(8\beta)}
   \end{aligned}
   $$
3. $\beta$가 $\infty$로 갈 때 $\exp(8\beta)\bigl(1 - m^*(\beta)\bigr)$의 극한을 구하라.
:::

:::solution
**1.** $\Lambda_n$을 평행이동하면 $a = b = 2n + 1$인 상자 격자 그래프의 면의 집합 $F$가 되고, 원점은 어떤 면 $f$로 간다. [[lattice-ising-model|격자 위의 이징 모형과 경계 조건]]의 (1)에 의해 구하는 확률은 $\mu^{+}_F(\sigma_f = -1)$이다.

$\sigma_f = -1$이면 $f \in N(\sigma)$이고 $M(\sigma) = D(N(\sigma))$이다. [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (5)에 의해 $f$를 둘러싸는 닫힌 윤곽 $\gamma \subseteq M(\sigma)$가 있다. 그런 $\gamma$에 대하여 [[low-temperature-expansion|저온 전개]]의 (3)의 어림을 더한다. 길이가 $4$인 것은 많아야 하나이고, 길이가 $2k$($k \ge 3$)인 것은 [[counting-closed-contours|닫힌 윤곽의 개수]]의 (2)에 의해 $(k - 1)3^{2k-2}$개 이하이므로
$$
\begin{aligned}
&\mu^{+}_F(\sigma_f = -1) \\
&\quad \le \exp(-8\beta) + \frac{1}{9}\sum_{k=3}^{\infty}(k - 1)x^k
\end{aligned}
$$
이다. $3^{2k-2}\exp(-4\beta k) = \frac{1}{9}x^k$을 썼다.

[[peierls-argument|페이얼스 논증]]의 (1)의 등식에 의해 $\sum_{k=2}^{\infty}(k - 1)x^k = \frac{x^2}{(1 - x)^2}$이므로, $k = 2$인 항을 빼면
$$
\begin{aligned}
&\frac{1}{9}\sum_{k=3}^{\infty}(k - 1)x^k \\
&\quad = \frac{x^2}{9}\Bigl(\frac{1}{(1 - x)^2} - 1\Bigr)
\end{aligned}
$$
이다. $\frac{x^2}{9} = 9\exp(-8\beta)$이므로 구하는 부등식이다.

**2.** $n \ge 1$이면 원점의 네 이웃이 모두 $\Lambda_n$에 있다. 네 이웃의 스핀이 모두 $1$이라는 사건을 $\mathcal{B}$라 하자. 페이얼스 논증의 (1)에 의해 이웃마다 스핀이 $-1$일 확률이 $\frac{1}{9}\bigl(\frac{x}{1 - x}\bigr)^2$ 이하이므로 $\mu^{+}_{\Lambda_n}(\mathcal{B}) \ge 1 - \frac{4}{9}\bigl(\frac{x}{1 - x}\bigr)^2$이다.

$\mathcal{B}$에 드는 배열의 원점 밖의 스핀을 고정하면 [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (2)에서 $b = 4\beta$이고, $\sigma_0 = -1$일 조건부 확률은
$$
\begin{aligned}
\tfrac{1}{2}\bigl(1 - \tanh(4\beta)\bigr) &= \frac{\exp(-4\beta)}{2\cosh(4\beta)} \\
&= \frac{1}{1 + \exp(8\beta)}
\end{aligned}
$$
이다. 이 값은 원점 밖의 나머지 스핀에 따라 달라지지 않는다. 따라서
$$
\begin{aligned}
&\mu^{+}_{\Lambda_n}(\sigma_0 = -1) \\
&\quad \ge \frac{\mu^{+}_{\Lambda_n}(\mathcal{B})}{1 + \exp(8\beta)}
\end{aligned}
$$
이고, 앞의 어림을 넣으면 구하는 부등식이다.

**3.** $\langle \sigma_0 \rangle^{+}_{\Lambda_n} = 1 - 2\mu^{+}_{\Lambda_n}(\sigma_0 = -1)$이고 [[spontaneous-magnetization|자발 자화]]의 (1)에 의해 $n$을 $\infty$로 보낸 극한이 $m^*(\beta)$이다. 1과 2의 양쪽은 $n$에 따라 달라지지 않으므로 $R = \exp(8\beta)\bigl(1 - m^*(\beta)\bigr)$는
$$
\begin{aligned}
R &\ge 2\cdot\frac{1 - \frac{4}{9}\bigl(\frac{x}{1 - x}\bigr)^2}{1 + \exp(-8\beta)}, \\
R &\le 2\Bigl(1 + 9\Bigl(\frac{1}{(1 - x)^2} - 1\Bigr)\Bigr)
\end{aligned}
$$
을 만족한다. $\beta$가 $\infty$로 가면 $x$와 $\exp(-8\beta)$는 $0$으로 가므로 두 어림은 모두 $2$로 수렴한다. 따라서 극한은 $2$이다.

곧 온도가 아주 낮으면 $1 - m^*(\beta)$는 거의 $2\exp(-8\beta)$이다. 혼자 뒤집힌 스핀 하나가 네 변을 어긋나게 해 생기는 몫이 나머지 모두를 압도한다.
:::
