---
written_by: Claude
status: reviewed
sources:
  - ref: prasad-introduction-to-schur-polynomials
    loc: "18. The Robinson-Schensted-Knuth Correspondences, Theorem 18.3 (p.28) — 문제 '행의 합과 열의 합이 정해진 행렬'과 같은 등식을 준다(그 책은 단어의 쌍을 타블로의 쌍으로 보내는 전단사로 증명한다)"
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "4.3. Bialgebra and double cosets, Proposition 4.3.7 (p.119) — 문제 '행의 합과 열의 합이 정해진 행렬'의 1과 같은 대상(행의 합과 열의 합이 정해진 행렬이 영 부분군의 이중잉여류를 가른다)"
added: 2026-12-23
---

:::exercise[M^(2, 2, 1) 의 분해]
1. $M^{(2, 2, 1)}$에 들어 있는 $S_5$의 기약 표현과 그 기약 성분의 개수를 모두 구하고, 차원을 견주어 확인하라.
2. 서로 다른 다섯 사람을 두 사람씩인 조 $A$, $B$와 한 사람인 조 $C$로 나누는 방법 전체에 $S_5$가 사람을 옮겨 작용한다. $S_{(3, 2)}$가 고정하는, 이 순열 표현의 벡터의 공간은 몇 차원인가?
:::

:::solution
**1.** [[youngs-rule|영의 규칙]]의 (2)에 의해 $S^\lambda$의 기약 성분의 개수는 $K_{\lambda, (2, 2, 1)}$이다. [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (5)로 칸 하나를 떼고 (9)의 표에서 $K_{\nu, (2, 2)}$를 읽으면
$$
\begin{aligned}
K_{(5), (2, 2, 1)} &= K_{(4), (2, 2)} = 1, \\
K_{(4, 1), (2, 2, 1)} &= K_{(3, 1), (2, 2)} \\
&\quad + K_{(4), (2, 2)} = 2, \\
K_{(3, 2), (2, 2, 1)} &= K_{(2, 2), (2, 2)} \\
&\quad + K_{(3, 1), (2, 2)} = 2, \\
K_{(3, 1, 1), (2, 2, 1)} &= K_{(2, 1, 1), (2, 2)} \\
&\quad + K_{(3, 1), (2, 2)} = 1, \\
K_{(2, 2, 1), (2, 2, 1)} &= 1
\end{aligned}
$$
이다. $(2, 1^3)$과 $(1^5)$은 길이가 $3$보다 크므로 $0$이다. 차원은 [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (3)에 의해
$$
\begin{aligned}
&1 \cdot 1 + 2 \cdot 4 + 2 \cdot 5 + 1 \cdot 6 + 1 \cdot 5 \\
&\quad = 30
\end{aligned}
$$
이고, 단어의 개수 $5!/(2!\,2!\,1!) = 30$과 같다.

**2.** 나누는 방법에, $A$, $B$, $C$에 든 사람의 자리에 $1$, $2$, $3$을 적은 단어를 대응시키면 이 순열 표현은 $M^{(2, 2, 1)}$과 동형이다. [[representations-determined-by-young-subgroups|영 부분군의 불변 벡터가 표현을 정한다]]의 (1)에 의해 구하는 차원은 $\sum_\lambda K_{\lambda, (2, 2, 1)} K_{\lambda, (3, 2)}$이다. [[two-row-specht-representations|부분집합 위의 순열 표현]]의 (1)에 의해 $K_{\lambda, (3, 2)}$는 $(5)$, $(4, 1)$, $(3, 2)$에서 $1$이고 나머지에서 $0$이므로 $1 + 2 + 2 = 5$이다.
:::

:::exercise[가넷 관계를 두 번 써서 펴기]
모양 $(3, 2)$의 타블로
$$
t = \begin{array}{ccc} 1 & 3 & 2 \\ 4 & 5 \end{array}
$$
에 대하여 $\mathbf{e}_t$를 표준 폴리타블로이드의 일차결합으로 적어라. 또 첫째 행이 $1, 2, 3$이고 둘째 행이 $4, 5$인 타블로를 $s$라 할 때, $S^{(3, 2)}$의 준동형 $\rho$에 대하여 $\rho((2\ 3))\mathbf{e}_s$를 구하라.
:::

:::solution
[[garnir-relations|가넷 관계]]의 (3)과 (2)의 (ii)를 쓴다.

**첫째 걸음.** 첫째 행의 $3 > 2$가 표준에 어긋난다. $i = 1$, $j = 2$로 두면 $X = \{3, 5\}$, $Y = \{2\}$이고 $Z = \{2, 3, 5\}$이다. $X$가 아닌 $U$는 둘이다.

- $U = \{2, 5\}$: $\theta_U = (2\ 3)$이고 부호는 $-1$이다. $\theta_U \circ t = s$이다.
- $U = \{2, 3\}$: $\theta_U$는 $3$을 $2$로, $5$를 $3$으로, $2$를 $5$로 보낸다. 길이가 $3$인 순환치환이므로 부호는 $1$이다. $\theta_U \circ t$는 첫째 행이 $1, 2, 5$, 둘째 행이 $4, 3$인 타블로이고 이것을 $u$라 하자.

따라서 $\mathbf{e}_t = \mathbf{e}_s - \mathbf{e}_u$이다.

**둘째 걸음.** $u$는 둘째 행의 $4 > 3$이 표준에 어긋난다. $i = 2$, $j = 1$로 두면 $X = \{4\}$, $Y = \{2, 3\}$이고 $Z = \{2, 3, 4\}$이다.

- $U = \{2\}$: $\theta_U$는 $4$를 $2$로, $2$를 $3$으로, $3$을 $4$로 보내고 부호는 $1$이다.
- $U = \{3\}$: $\theta_U = (3\ 4)$이고 부호는 $-1$이다.

두 타블로를 차례로
$$
a = \begin{array}{ccc} 1 & 3 & 5 \\ 2 & 4 \end{array}, \quad
b = \begin{array}{ccc} 1 & 2 & 5 \\ 3 & 4 \end{array}
$$
라 하면 $\mathbf{e}_u = -\mathbf{e}_a + \mathbf{e}_b$이다. 합치면
$$
\mathbf{e}_t = \mathbf{e}_s + \mathbf{e}_a - \mathbf{e}_b
$$
이고, $s$, $a$, $b$는 모두 표준이다.

**마지막 물음.** $(2\ 3) \circ s = t$이므로 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 (2)에 의해 $\rho((2\ 3))\mathbf{e}_s = \mathbf{e}_t = \mathbf{e}_s + \mathbf{e}_a - \mathbf{e}_b$이다.
:::

:::exercise[S₆ 의 지표 χ^(3, 3)]
1. $S_6$의 열한 켤레류에서 $\chi^{(3, 3)}$의 값을 모두 구하라.
2. $\langle \chi^{(3, 3)}, \chi^{(3, 3)} \rangle_{S_6} = 1$을 1번의 값으로 확인하라.
:::

:::solution
**1.** [[two-row-specht-representations|부분집합 위의 순열 표현]]의 (4)에 의해 $\chi^{(3, 3)}(\sigma) = F_3(\sigma) - F_2(\sigma)$이고, $F_k(\sigma)$는 $\sigma(U) = U$인, 원소가 $k$개인 부분집합 $U$의 개수이다. 이런 $U$는 $\sigma$의 궤도 몇 개의 합집합이므로 궤도의 크기에서 셀 수 있다. 예를 들어 순환형의 분할이 $(2, 2, 1, 1)$이면 $F_3$은 크기 $2$와 크기 $1$을 하나씩 고르는 $4$이고, $F_2$는 크기 $2$ 하나나 크기 $1$ 둘을 고르는 $2 + 1 = 3$이다.
$$
\begin{array}{l|rr|r}
\lambda(\sigma) & F_3 & F_2 & \chi^{(3, 3)} \\ \hline
(1^6) & 20 & 15 & 5 \\
(2, 1^4) & 8 & 7 & 1 \\
(2^2, 1^2) & 4 & 3 & 1 \\
(2^3) & 0 & 3 & -3 \\
(3, 1^3) & 2 & 3 & -1 \\
(3, 2, 1) & 2 & 1 & 1 \\
(3^2) & 2 & 0 & 2 \\
(4, 1^2) & 0 & 1 & -1 \\
(4, 2) & 0 & 1 & -1 \\
(5, 1) & 0 & 0 & 0 \\
(6) & 0 & 0 & 0
\end{array}
$$

**2.** 켤레류의 크기는 [[conjugacy-class-size-in-symmetric-group|대칭군의 켤레류의 크기와 중심화 부분군]]의 (5)의 표에 있다. 표의 차례로 (크기) $\cdot$ (값의 제곱)을 더하면
$$
\begin{aligned}
&1 \cdot 25 + 15 \cdot 1 + 45 \cdot 1 \\
&\quad + 15 \cdot 9 + 40 \cdot 1 + 120 \cdot 1 \\
&\quad + 40 \cdot 4 + 90 \cdot 1 + 90 \cdot 1 \\
&= 720 = 6!
\end{aligned}
$$
이다. 값이 모두 실수이므로 $6!$로 나눈 $1$이 구하는 내적이고, $\chi^{(3, 3)}$이 기약 지표라는 것과 맞는다.
:::

:::exercise[행의 합과 열의 합이 정해진 행렬]
$\alpha = (\alpha_1, \dots, \alpha_r)$와 $\beta = (\beta_1, \dots, \beta_s)$가 자연수 $n$의 합성열이라 하자. 성분이 $0$ 이상인 정수이고, $i$행의 합이 $\alpha_i$, $k$열의 합이 $\beta_k$인 $r \times s$ 행렬의 개수를 $N(\alpha, \beta)$라 하자.

1. $S_n$이 $X_\beta$에 작용하는 것을 $S_\alpha$로 제한하면 궤도의 개수가 $N(\alpha, \beta)$임을 보여라.
2. $N(\alpha, \beta) = \sum_{\lambda \vdash n} K_{\lambda, \alpha} K_{\lambda, \beta}$임을 보여라.
3. $\alpha = \beta = (2, 1, 1)$일 때 2번의 양쪽을 따로 계산하라.
:::

:::solution
**1.** [[young-permutation-representation|영 부분군과 순열 표현 M^α]]에서와 같이 $\{1, \dots, n\}$을 $\alpha_1, \dots, \alpha_r$개씩 차례로 끊은 토막을 $B_1, \dots, B_r$라 하자. 단어 $f \in X_\beta$에 $a_{i,k} = |\{x \in B_i : f(x) = k\}|$인 행렬을 대응시키면 $i$행의 합은 $|B_i| = \alpha_i$, $k$열의 합은 $\beta_k$이다. 거꾸로 그런 행렬이 있으면 각 $B_i$에 글자 $k$를 $a_{i,k}$번씩 적어 그 행렬을 주는 단어를 얻는다.

두 단어가 같은 $S_\alpha$-궤도에 있는 것은 정확히 행렬이 같을 때임을 보이면 된다. 영 부분군과 순열 표현 M^α의 (2)에 의해 $S_\alpha$는 모든 $i$에서 $\sigma(B_i) = B_i$인 $\sigma$ 전체이다. $g = f \circ \sigma^{-1}$이고 $\sigma \in S_\alpha$이면 $\sigma$는 $B_i$에서 $f$의 값이 $k$인 자리를 $B_i$에서 $g$의 값이 $k$인 자리로 옮기므로 두 행렬은 같다. 거꾸로 $f$와 $g$의 행렬이 같으면, 모든 $i$, $k$에서 이 두 자리의 집합은 원소의 개수가 같으므로 그 사이의 전단사를 잡을 수 있다. 이것들을 이어 붙인 $\sigma$는 $S_\alpha$의 원소이고 $g \circ \sigma = f$, 곧 $g = f \circ \sigma^{-1}$이다.

**2.** [[orbit-counting-by-characters|순열 표현과 궤도의 개수]]의 (1)에 의해 1번의 궤도의 개수는 $\dim_{\mathbb{C}} (M^\beta)^{S_\alpha}$이다. [[youngs-rule|영의 규칙]]의 (2)에 의해 $M^\beta$에서 $S^\lambda$의 기약 성분의 개수는 $K_{\lambda, \beta}$이므로, [[representations-determined-by-young-subgroups|영 부분군의 불변 벡터가 표현을 정한다]]의 (1)에 의해 이 차원은 $\sum_{\lambda \vdash n} K_{\lambda, \beta} K_{\lambda, \alpha}$이다.

**3.** [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (9)의 표에서 $K_{\lambda, (2, 1, 1)}$은 $(4)$, $(3, 1)$, $(2^2)$, $(2, 1^2)$, $(1^4)$의 차례로 $1, 2, 1, 1, 0$이므로 오른쪽은 $1 + 4 + 1 + 1 = 7$이다.

왼쪽은 $a_{1,1}$로 나누어 센다.

- $a_{1,1} = 2$이면 $1$행과 $1$열의 나머지는 $0$이고, 남은 $2 \times 2$ 부분은 행의 합과 열의 합이 모두 $1$이다. $2$개이다.
- $a_{1,1} = 1$이면 $1$행의 남은 $1$이 놓일 열이 둘, $1$열의 남은 $1$이 놓일 행이 둘이다. 그 밖의 $2 \times 2$ 부분에는 $1$이 하나 남고 자리는 정해진다. $4$개이다.
- $a_{1,1} = 0$이면 $1$행은 $0, 1, 1$이고 $1$열도 그러하며 나머지는 $0$이다. $1$개이다.

합은 $7$이다.
:::

:::exercise[위수가 소수의 거듭제곱인 치환에서의 지표]
$p$가 소수, $n$이 자연수, $\sigma \in S_n$의 위수가 $p$의 거듭제곱이라 하자. $\sigma = e$여도 된다.

1. $n$의 모든 분할 $\mu$에서 $M^\mu$의 지표의 $\sigma$에서의 값은 법 $p$로 $|X_\mu|$와 합동임을 보여라.
2. $n$의 모든 분할 $\lambda$에서 $\chi^\lambda(\sigma) \equiv f^\lambda \pmod p$임을 보여라. 특히 $\chi^\lambda(\sigma) = 0$이면 $p \mid f^\lambda$이다.
3. 위수가 소수의 거듭제곱이라는 가정을 뺄 수 없음을 $S_6$의 $\chi^{(3, 3)}$으로 보여라.
:::

:::solution
지표의 값이 정수라는 것은 [[integrality-of-specht-matrices|정수 행렬과 정수 지표]]의 (4), (5)이다.

**1.** $\sigma$가 생성하는 순환 부분군 $H$는 원소의 개수가 $p$의 거듭제곱이고, $X_\mu$의 단어가 $H$의 모든 원소에 의해 고정되는 것은 $\sigma$에 의해 고정되는 것과 같다. [[fixed-points-of-p-group-action|p-군의 작용의 고정점]]의 (4)에 의해 $\sigma$가 고정하는 단어의 개수는 법 $p$로 $|X_\mu|$와 합동이다. [[young-permutation-representation|영 부분군과 순열 표현 M^α]]의 (8)에 의해 앞의 수가 지표의 값이다.

**2.** 합동이 성립하지 않는 $\lambda$가 있다고 하자. [[dominance-order|지배 순서]]의 (6)의 (i)로 그런 $\lambda$ 가운데 극대인 것을 $\mu$라 한다. [[youngs-rule|영의 규칙]]의 (2)와 $K_{\mu, \mu} = 1$, 그리고 $K_{\lambda, \mu} \ne 0$이면 $\lambda \trianglerighteq \mu$라는 것([[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (3), (4))에서
$$
\chi^\mu(\sigma) = \chi_{M^\mu}(\sigma) - \sum_{\substack{\lambda \trianglerighteq \mu \\ \lambda \ne \mu}} K_{\lambda, \mu}\, \chi^\lambda(\sigma)
$$
이다. $\sigma$ 대신 $e$를 넣으면 [[standard-basis-theorem|표준 폴리타블로이드 기저]]의 (2)에 의해
$$
f^\mu = |X_\mu| - \sum_{\substack{\lambda \trianglerighteq \mu \\ \lambda \ne \mu}} K_{\lambda, \mu}\, f^\lambda
$$
이다. $\mu$는 극대이므로 합에 나오는 $\lambda$에서는 합동이 성립한다. 1번과 함께 두 식을 견주면 $\chi^\mu(\sigma) \equiv f^\mu \pmod p$가 되어 어긋난다.

**3.** 문제 'S₆ 의 지표 χ^(3, 3)'의 표에서 $f^{(3, 3)} = 5$이다. 순환형의 분할이 $(6)$인 $\sigma$는 위수가 $6$이고 $\chi^{(3, 3)}(\sigma) = 0$인데, $5$는 $2$로도 $3$으로도 나누어떨어지지 않는다. 가정을 만족하는 켤레류에서는 맞는다. 위수가 $2$나 $4$인 치환에서 값 $1, 1, -3, -1, -1$은 모두 홀수이고, 위수가 $3$인 치환에서 값 $-1$, $2$는 법 $3$으로 $5$와 합동이며, 위수가 $5$인 치환에서 값 $0$은 법 $5$로 $5$와 합동이다.
:::

:::exercise[분할 하나를 빼고 재면 구별되지 않는 두 표현]
영 부분군의 불변 벡터가 표현을 정한다는 정리는 $n$의 모든 분할에서 불변 벡터의 차원을 견준다.

1. $S_4$의 두 표현
   $$
   \begin{aligned}
   V &= S^{(2, 2)} \oplus S^{(1^4)}, \\
   W &= S^{(2, 1, 1)}
   \end{aligned}
   $$
   에서 $4$의 분할 $\nu$마다 $\dim_{\mathbb{C}} V^{S_\nu}$와 $\dim_{\mathbb{C}} W^{S_\nu}$를 구하라.
2. $n$이 자연수이고 $\mu$가 $n$의 분할이라 하자. $\nu \ne \mu$인 $n$의 모든 분할 $\nu$에서 $\dim_{\mathbb{C}} V^{S_\nu} = \dim_{\mathbb{C}} W^{S_\nu}$이지만 동형이 아닌 $S_n$의 표현 $V$, $W$가 있음을 보여라. 영표현을 써도 된다.
:::

:::solution
**1.** [[representations-determined-by-young-subgroups|영 부분군의 불변 벡터가 표현을 정한다]]의 (1)에 의해 두 차원은 $K_{(2, 2), \nu} + K_{(1^4), \nu}$와 $K_{(2, 1, 1), \nu}$이다. [[semistandard-young-tableau|준표준 영 타블로와 코스트카 수]]의 (9)의 표에서
$$
\begin{array}{l|cc}
\nu & V & W \\ \hline
(4) & 0 + 0 = 0 & 0 \\
(3, 1) & 0 + 0 = 0 & 0 \\
(2, 2) & 1 + 0 = 1 & 0 \\
(2, 1, 1) & 1 + 0 = 1 & 1 \\
(1^4) & 2 + 1 = 3 & 3
\end{array}
$$
이다. $\nu = (2, 2)$에서만 다르다. 이 한 분할을 빼고 재면 두 표현은 구별되지 않는다.

**2.** 먼저 $n$의 분할 $\nu$마다 정수 $d_\nu$를 정하여, 모든 $\nu$에서
$$
\sum_{\lambda \vdash n} d_\lambda K_{\lambda, \nu} = \delta_\nu
$$
가 되게 한다. 여기서 $\delta_\mu = 1$이고 $\nu \ne \mu$이면 $\delta_\nu = 0$이다. 분할 $\lambda$에서 $\sum_{i=1}^{n} (\lambda_1 + \cdots + \lambda_i)$가 큰 것부터 $n$의 분할을 모두 늘어놓은 열을 $\nu_1, \dots, \nu_q$라 하자. [[dominance-order|지배 순서]]의 (6)에 의해 $\nu_a \trianglerighteq \nu_b$이고 $a \ne b$이면 $a < b$이다. $b = 1, \dots, q$의 차례로
$$
d_{\nu_b} = \delta_{\nu_b} - \sum_{a < b} d_{\nu_a} K_{\nu_a, \nu_b}
$$
로 정한다. 준표준 영 타블로와 코스트카 수의 (3)에 의해 $a > b$이면 $K_{\nu_a, \nu_b} = 0$이고, (4)에 의해 $K_{\nu_b, \nu_b} = 1$이므로 바라던 식이 성립한다.

$d_\lambda > 0$인 $\lambda$마다 $S^\lambda$를 $d_\lambda$개 모아 직합한 표현을 $V$, $d_\lambda < 0$인 $\lambda$마다 $S^\lambda$를 $-d_\lambda$개 모아 직합한 표현을 $W$라 하자. 모을 것이 없으면 영표현이다. 영 부분군의 불변 벡터가 표현을 정한다의 (1)에 의해 모든 $\nu$에서
$$
\begin{aligned}
&\dim_{\mathbb{C}} V^{S_\nu} - \dim_{\mathbb{C}} W^{S_\nu} \\
&\quad = \sum_{\lambda \vdash n} d_\lambda K_{\lambda, \nu} = \delta_\nu
\end{aligned}
$$
이다. 따라서 $\nu \ne \mu$이면 두 차원이 같고, $\nu = \mu$이면 하나 다르므로 $V$와 $W$는 동형이 아니다.
:::
