---
written_by: Claude
status: reviewed
sources:
  - ref: infotheo-rocq-formalization
    loc: "information_theory/binary_symmetric_channel.v:117 (IPW) — 문제 '잡음을 더한 값에서 얻는 정보'의 1과 같은 발상(출처의 이진 대칭 채널은 k = 2인 경우이고, 상호정보량이 출력의 엔트로피에서 이진 엔트로피를 뺀 것임을 보인다)"
  - ref: landsman-okinawa-lectures-on-entropy
    loc: "7절의 Proposition 7.7과 그 증명 (p.66), Exercise 7.8 (p.67) — 문제 '평균이 정해진 분포 가운데 엔트로피가 가장 큰 것'의 1과 같은 발상"
  - ref: korbel-foundations-of-entropy-in-complex-systems
    loc: "II장 C절의 식 (37)–(41) (pp.7–8) — 문제 '평균이 정해진 분포 가운데 엔트로피가 가장 큰 것'의 1과 같은 발상(출처는 제약이 있을 때 엔트로피를 가장 크게 하는 분포를 라그랑주 승수로 구한다)"
added: 2026-12-23
---

이 파일에서 확률변수와 함수는 이산 확률공간 위에 있고 값 전체의 집합이 유한집합이다.

:::exercise[3 × 3 표로 주어진 결합분포]
$X$와 $Y$의 값이 $\{1, 2, 3\}$에 있고 $P(X = x, Y = y)$가 다음 표와 같다고 하자.

| $x \backslash y$ | $1$ | $2$ | $3$ |
|---|---|---|---|
| $1$ | $\frac{1}{4}$ | $\frac{1}{8}$ | $\frac{1}{8}$ |
| $2$ | $\frac{1}{4}$ | $0$ | $0$ |
| $3$ | $0$ | $\frac{1}{8}$ | $\frac{1}{8}$ |

1. $\operatorname{H}(X)$, $\operatorname{H}(Y)$, $\operatorname{H}(X, Y)$를 구하라.
2. $\operatorname{H}(X \mid Y)$를 정의로 직접 구하고, 연쇄 법칙으로 확인하라. $\operatorname{H}(Y \mid X)$도 구하라.
3. $\operatorname{I}(X; Y)$를 구하고, $X$와 $Y$가 독립인지 판정하라.
:::

:::solution
**1.** 행의 합과 열의 합은 모두 차례로 $\frac{1}{2}, \frac{1}{4}, \frac{1}{4}$이다. 따라서
$$
\begin{aligned}
\operatorname{H}(X) = \operatorname{H}(Y) &= \tfrac{1}{2}\ln 2 + 2 \cdot \tfrac{1}{4}\ln 4 \\
&= \tfrac{3}{2}\ln 2
\end{aligned}
$$
이다. $0$이 아닌 결합확률은 $\frac{1}{4}$이 둘, $\frac{1}{8}$이 넷이므로
$$
\begin{aligned}
\operatorname{H}(X, Y) &= 2 \cdot \tfrac{1}{4}\ln 4 + 4 \cdot \tfrac{1}{8}\ln 8 \\
&= \tfrac{5}{2}\ln 2
\end{aligned}
$$
이다.

**2.** $Y = 1$이 주어지면 $X$는 $1$, $2$를 확률 $\frac{1}{2}$씩 갖는다. $Y = 2$이거나 $Y = 3$이면 $X$는 $1$, $3$을 확률 $\frac{1}{2}$씩 갖는다. 어느 $y$에서나 $\operatorname{H}(X \mid Y = y) = \ln 2$이므로 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 정의에 의해 $\operatorname{H}(X \mid Y) = \ln 2$이다. [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (1)로는
$$
\begin{aligned}
\operatorname{H}(X \mid Y) &= \operatorname{H}(X, Y) - \operatorname{H}(Y) \\
&= \tfrac{5}{2}\ln 2 - \tfrac{3}{2}\ln 2 = \ln 2
\end{aligned}
$$
이고 같은 값이다. 같은 번호에 의해 $\operatorname{H}(Y \mid X) = \operatorname{H}(X, Y) - \operatorname{H}(X) = \ln 2$이다.

**3.** [[mutual-information|상호정보량]]의 정의에 의해
$$
\begin{aligned}
\operatorname{I}(X; Y) &= \tfrac{3}{2}\ln 2 + \tfrac{3}{2}\ln 2 - \tfrac{5}{2}\ln 2 \\
&= \tfrac{1}{2}\ln 2
\end{aligned}
$$
이다. 이것이 $0$이 아니므로 상호정보량의 (2)에 의해 $X$와 $Y$는 독립이 아니다. 실제로 $P(X = 2, Y = 2) = 0$이지만 $P(X = 2)P(Y = 2) = \frac{1}{16}$이다.
:::

:::exercise[되돌려 놓지 않고 뽑은 카드]
$1 \le m < n$인 정수 $m$, $n$에 대하여, 번호 $1, \dots, n$이 하나씩 적힌 카드 $n$장에서 $m + 1$장을 되돌려 놓지 않고 차례로 뽑는다. 곧 $\Omega$는 단사 $\{1, \dots, m + 1\} \to \{1, \dots, n\}$ 전체의 집합이고, 확률은 균등 확률공간 $\Omega$의 것이며, $X_i(\omega) = \omega(i)$이다.

1. $\operatorname{H}(X_{m+1} \mid X_1, \dots, X_m) = \ln(n - m)$임을 보여라.
2. $X_{m+1}$이 $\{1, \dots, n\}$ 위의 균등 분포를 따름을 보이고 $\operatorname{I}(X_{m+1}; X_{\{1, \dots, m\}})$을 구하라.
3. $m = n - 1$이면 2의 값은 무엇인가? 그 까닭을 조건부 엔트로피로 설명하라.
:::

:::solution
$X_{\{1, \dots, m\}}$을 $U$로 쓴다. $U(\omega)$는 $\omega$를 $\{1, \dots, m\}$으로 제한한 단사이다.

**1.** $u$가 단사 $\{1, \dots, m\} \to \{1, \dots, n\}$이라 하자. $U(\omega) = u$인 $\omega \in \Omega$는 $\omega(m+1)$의 값으로 정해지고, [[number-of-injections|단사의 개수와 순열의 수]]의 (6)에 의해 그 값으로 될 수 있는 것은 $u$의 값이 아닌 $n - m$개이다. $\Omega$의 분포는 균등하므로, $U = u$가 주어졌을 때 $X_{m+1}$은 이 $n - m$개의 값을 확률 $\frac{1}{n - m}$씩 갖는다. [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (1)의 (i)에 의해 모든 $u$에서 $\operatorname{H}(X_{m+1} \mid U = u) = \ln(n - m)$이므로, 그 평균 $\operatorname{H}(X_{m+1} \mid U)$도 $\ln(n - m)$이다.

**2.** $b \in \{1, \dots, n\}$이라 하자. $\omega(m + 1) = b$인 $\omega$는 $\{1, \dots, m\}$에서 원소가 $n - 1$개인 집합 $\{1, \dots, n\} - \{b\}$로의 단사로 정해지므로, 단사의 개수와 순열의 수의 (7)에 의해 그 개수는 $P(n - 1, m)$이다. 여기서 $P(n - 1, m)$은 순열의 수이다. 이것은 $b$와 상관없으므로 $X_{m+1}$의 분포는 균등 분포이고 $\operatorname{H}(X_{m+1}) = \ln n$이다. [[mutual-information|상호정보량]]의 (3)과 1에 의해
$$
\begin{aligned}
&\operatorname{I}(X_{m+1}; U) \\
&= \operatorname{H}(X_{m+1}) - \operatorname{H}(X_{m+1} \mid U) \\
&= \ln n - \ln(n - m)
\end{aligned}
$$
이다.

**3.** $m = n - 1$이면 $\ln n - \ln 1 = \ln n$이다. 이때 $\operatorname{H}(X_n \mid U) = \ln 1 = 0$이다. 앞의 $n - 1$장을 알면 마지막 카드는 남은 한 장으로 정해지므로, 앞의 카드들이 마지막 카드의 엔트로피 $\ln n$을 모두 없앤다.
:::

:::exercise[잡음을 더한 값에서 얻는 정보]
$k$가 자연수이고, $X$와 $N$은 값이 $\{0, 1, \dots, k - 1\}$에 있는 독립인 함수라 하자. $X + N$을 $k$로 나눈 나머지를 $Y$라 한다.

1. $\operatorname{H}(Y \mid X) = \operatorname{H}(N)$이고 $\operatorname{I}(X; Y) = \operatorname{H}(Y) - \operatorname{H}(N)$임을 보여라.
2. $X$가 균등 분포를 따르면 $\operatorname{I}(X; Y) = \ln k - \operatorname{H}(N)$임을 보여라.
3. $N$이 균등 분포를 따르면, $X$의 분포가 무엇이든 $X$와 $Y$가 독립임을 보여라.
:::

:::solution
**1.** $K = \{0, 1, \dots, k - 1\}$로 쓰고, $(x, j) \in K \times K$를 $(x, r)$로 보내는 함수를 $\theta$라 하자. 여기서 $r$는 $x + j$를 $k$로 나눈 나머지이다. $\theta(x, j) = \theta(x', j')$이면 $x = x'$이고 $x + j \equiv x + j' \pmod k$이므로 $j \equiv j' \pmod k$이고, $j$와 $j'$은 모두 $0$ 이상 $k$ 미만이므로 $j = j'$이다. 따라서 $\theta$는 단사이고 $(X, Y) = \theta(X, N)$이다. [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (4)의 (ii)에 의해 $\operatorname{H}(X, Y) = \operatorname{H}(X, N)$이다. 같은 항목의 (1)을 두 변에 쓰고 $\operatorname{H}(X)$를 빼면
$$
\operatorname{H}(Y \mid X) = \operatorname{H}(N \mid X)
$$
이고, $X$와 $N$이 독립이므로 [[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (6)에 의해 오른쪽은 $\operatorname{H}(N)$이다. 둘째 등식은 [[mutual-information|상호정보량]]의 (3)이다.

**2.** $y \in K$라 하자. $j \in K$마다 $x + j$를 $k$로 나눈 나머지가 $y$인 $x \in K$는 $y - j$를 $k$로 나눈 나머지 $x_j$ 하나뿐이다. 독립에 의해
$$
\begin{aligned}
P(Y = y) &= \sum_{j=0}^{k-1} P(X = x_j,\ N = j) \\
&= \sum_{j=0}^{k-1} \tfrac{1}{k}\,P(N = j) = \tfrac{1}{k}
\end{aligned}
$$
이므로 $Y$는 $K$ 위의 균등 분포를 따르고 $\operatorname{H}(Y) = \ln k$이다. 1에 넣으면 된다.

**3.** 2의 계산은 $X$와 $N$을 바꾸어도 그대로 성립하므로 $Y$는 균등 분포를 따르고 $\operatorname{H}(Y) = \ln k = \operatorname{H}(N)$이다. 1에 의해 $\operatorname{I}(X; Y) = 0$이고, 상호정보량의 (2)에 의해 $X$와 $Y$는 독립이다.
:::

:::exercise[여러 분포와 한 분포 사이의 상대 엔트로피의 평균]
$A$가 공집합이 아닌 유한집합이고 $k$가 자연수이며, $p_1, \dots, p_k, q \in \operatorname{PM}(A)$이고 모든 $p_i$가 $q$로 지배된다고 하자. $t_1, \dots, t_k$는 합이 $1$인 양수이고 $r = \sum_{i=1}^{k} t_i p_i$이다.

1. $r \in \operatorname{PM}(A)$이고, 모든 $p_i$가 $r$로 지배되며 $r$가 $q$로 지배됨을 보여라.
2. 다음 등식을 보여라.
   $$
   \begin{aligned}
   &\sum_{i=1}^{k} t_i\operatorname{D}(p_i \,\|\, q) \\
   &\quad = \sum_{i=1}^{k} t_i\operatorname{D}(p_i \,\|\, r) \\
   &\qquad + \operatorname{D}(r \,\|\, q)
   \end{aligned}
   $$
3. 모든 $p_i$를 지배하는 $q$가 움직일 때, 2의 왼쪽이 가장 작아지는 $q$를 모두 구하라.
:::

:::solution
**1.** $r$의 값은 $0$ 이상이고 합은 $\sum_{i=1}^{k} t_i = 1$이다. $r(a) = 0$이면, 각 항 $t_i p_i(a)$가 $0$ 이상이고 $t_i > 0$이므로 모든 $p_i(a)$가 $0$이다. $q(a) = 0$이면 모든 $p_i(a) = 0$이므로 $r(a) = 0$이다.

**2.** $a \in \operatorname{supp} p_i$이면 $r(a) > 0$, $q(a) > 0$이고
$$
\ln\frac{p_i(a)}{q(a)} = \ln\frac{p_i(a)}{r(a)} + \ln\frac{r(a)}{q(a)}
$$
이다. $p_i(a)$를 곱하여 $a \in \operatorname{supp} p_i$에 걸쳐 더하면
$$
\begin{aligned}
\operatorname{D}(p_i \,\|\, q) &= \operatorname{D}(p_i \,\|\, r) \\
&\quad + \sum_{a \in \operatorname{supp} r} p_i(a)\ln\frac{r(a)}{q(a)}
\end{aligned}
$$
이다. 1에 의해 $\operatorname{supp} p_i \subseteq \operatorname{supp} r$이고, 더 들어간 항은 $p_i(a) = 0$이라 $0$이다. $t_i$를 곱하여 $i$에 걸쳐 더하면 마지막 합들은 $\sum_{a \in \operatorname{supp} r} r(a)\ln\frac{r(a)}{q(a)} = \operatorname{D}(r \,\|\, q)$가 된다.

**3.** $r$는 $q$와 상관없이 정해지고, 1에 의해 모든 $p_i$를 지배한다. 2의 오른쪽 첫 합은 $q$와 상관없고, [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 $\operatorname{D}(r \,\|\, q) \ge 0$이며 등호는 정확히 $q = r$일 때 성립한다. 따라서 왼쪽이 가장 작아지는 것은 $q = r$일 때뿐이다.
:::

:::exercise[상대 엔트로피에서 깨지는 삼각부등식]
$A$가 공집합이 아닌 유한집합이고 $p, q, r \in \operatorname{PM}(A)$의 값이 모두 양수라 하자.

1. 다음 등식을 보여라.
   $$
   \begin{aligned}
   &\operatorname{D}(p \,\|\, r) \\
   &= \operatorname{D}(p \,\|\, q) + \operatorname{D}(q \,\|\, r) \\
   &\quad + \sum_{a \in A} \bigl(p(a) - q(a)\bigr) \\
   &\qquad\quad \cdot \ln\frac{q(a)}{r(a)}
   \end{aligned}
   $$
2. $A = \{1, 2\}$이고 $p = (\frac{3}{4}, \frac{1}{4})$, $q = (\frac{1}{2}, \frac{1}{2})$, $r = (\frac{1}{4}, \frac{3}{4})$일 때 세 상대 엔트로피를 구하고, $\operatorname{D}(p \,\|\, r) \le \operatorname{D}(p \,\|\, q) + \operatorname{D}(q \,\|\, r)$가 성립하지 않음을 확인하라.
3. 2의 $p$, $q$, $r$에서 $\operatorname{D}(p \,\|\, r)$를 1의 등식으로 다시 구하라.
:::

:::solution
**1.** 모든 $a \in A$에서 $\ln\frac{p(a)}{r(a)} = \ln\frac{p(a)}{q(a)} + \ln\frac{q(a)}{r(a)}$이다. $p(a)$를 곱하고 둘째 항의 $p(a)$를 $q(a) + (p(a) - q(a))$로 나누어 쓴 뒤 $a$에 걸쳐 더하면 된다.

**2.** 정의로 계산하면
$$
\begin{aligned}
\operatorname{D}(p \,\|\, q) &= \tfrac{3}{4}\ln\tfrac{3}{2} + \tfrac{1}{4}\ln\tfrac{1}{2} \\
&= \tfrac{3}{4}\ln 3 - \ln 2, \\
\operatorname{D}(q \,\|\, r) &= \tfrac{1}{2}\ln 2 + \tfrac{1}{2}\ln\tfrac{2}{3} \\
&= \ln 2 - \tfrac{1}{2}\ln 3, \\
\operatorname{D}(p \,\|\, r) &= \tfrac{3}{4}\ln 3 + \tfrac{1}{4}\ln\tfrac{1}{3} \\
&= \tfrac{1}{2}\ln 3
\end{aligned}
$$
이다. 앞의 둘을 더하면 $\frac{1}{4}\ln 3$이고, 이것은 $\frac{1}{2}\ln 3$보다 작다.

**3.** $p - q$의 값은 차례로 $\frac{1}{4}$, $-\frac{1}{4}$이고 $\ln\frac{q}{r}$의 값은 차례로 $\ln 2$, $\ln\frac{2}{3}$이므로 1의 마지막 합은
$$
\tfrac{1}{4}\ln 2 - \tfrac{1}{4}\ln\tfrac{2}{3} = \tfrac{1}{4}\ln 3
$$
이다. 따라서 $\operatorname{D}(p \,\|\, r) = \frac{1}{4}\ln 3 + \frac{1}{4}\ln 3 = \frac{1}{2}\ln 3$이고 2와 같다.
:::

:::exercise[서로를 알 때 남는 엔트로피의 합]
같은 이산 확률공간 위의 함수 $X$, $Y$에 대하여
$$
\delta(X, Y) = \operatorname{H}(X \mid Y) + \operatorname{H}(Y \mid X)
$$
로 쓰자.

1. $\delta(X, Y) = 2\operatorname{H}(X, Y) - \operatorname{H}(X) - \operatorname{H}(Y)$이고 $\delta(X, Y) = \delta(Y, X)$임을 보여라.
2. 같은 확률공간 위의 $Z$에 대하여 $\delta(X, Z) \le \delta(X, Y) + \delta(Y, Z)$임을 보여라.
3. 원소가 둘인 균등 확률공간 위에서, 모든 $\omega$에서 $X(\omega) \ne Y(\omega)$이지만 $\delta(X, Y) = 0$인 $X$와 $Y$를 하나 들어라. $\delta(X, Y) = 0$인 것은 어떤 뜻인가?
:::

:::solution
**1.** [[chain-rule-for-entropy|엔트로피의 연쇄 법칙]]의 (1)에 의해 $\operatorname{H}(X \mid Y) = \operatorname{H}(X, Y) - \operatorname{H}(Y)$, $\operatorname{H}(Y \mid X) = \operatorname{H}(X, Y) - \operatorname{H}(X)$이고, 둘을 더하면 첫 등식이다. $\delta$의 정의는 $X$와 $Y$를 바꾸어도 두 항의 차례만 바뀐다.

**2.** 엔트로피의 연쇄 법칙의 (4)의 (iii)을 $(X, Y)$와 그 첫째 성분에 쓰고, 이어서 같은 항목의 (2)를 쓰면
$$
\begin{aligned}
&\operatorname{H}(X \mid Z) \\
&\le \operatorname{H}(X, Y \mid Z) \\
&= \operatorname{H}(Y \mid Z) + \operatorname{H}(X \mid Y, Z)
\end{aligned}
$$
이다. [[conditional-mutual-information|조건부 상호정보량과 강한 준가법성]]의 (4)의 (i)에 의해 $\operatorname{H}(X \mid Y, Z) \le \operatorname{H}(X \mid Y)$이므로([[joint-and-conditional-entropy|결합 엔트로피와 조건부 엔트로피]]의 (8)의 (i)에 의해 $Y$와 $Z$의 차례는 바꾸어도 된다)
$$
\operatorname{H}(X \mid Z) \le \operatorname{H}(X \mid Y) + \operatorname{H}(Y \mid Z)
$$
이다. $X$와 $Z$를 바꾸면 $\operatorname{H}(Z \mid X) \le \operatorname{H}(Z \mid Y) + \operatorname{H}(Y \mid X)$이고, 두 부등식을 더하면 된다.

**3.** $\Omega = \{0, 1\}$이고 $X(\omega) = \omega$, $Y(\omega) = 1 - \omega$라 하면 늘 $X \ne Y$이다. $X = 1 - Y$이고 $Y = 1 - X$이므로 결합 엔트로피와 조건부 엔트로피의 (4)에 의해 두 조건부 엔트로피는 모두 $0$이고 $\delta(X, Y) = 0$이다.

일반적으로 두 조건부 엔트로피는 $0$ 이상이므로 $\delta(X, Y) = 0$인 것은 정확히 둘 다 $0$일 때이다. 같은 번호에 의해 이것은 정확히, 확률이 $1$인 사건 위에서 $X = \varphi(Y)$인 함수 $\varphi$와 확률이 $1$인 사건 위에서 $Y = \psi(X)$인 함수 $\psi$가 있을 때이다. 곧 한쪽의 값을 알면 다른 쪽의 값이 확률 $1$로 정해진다는 뜻이다.
:::

:::exercise[평균이 정해진 분포 가운데 엔트로피가 가장 큰 것]
$A$가 공집합이 아닌 유한집합이고 $f : A \to \mathbb{R}$가 함수이며 $\beta$가 실수라 하자. $Z = \sum_{a \in A} \exp(-\beta f(a))$로 두고, $a \in A$에서
$$
q(a) = \frac{\exp(-\beta f(a))}{Z}
$$
로 정한다.

1. $p \in \operatorname{PM}(A)$가 $\sum_{a \in A} p(a)f(a) = \sum_{a \in A} q(a)f(a)$를 만족하면 $\operatorname{H}(p) \le \operatorname{H}(q)$이고, 등호는 정확히 $p = q$일 때 성립함을 보여라.
2. $\{0, 1, 2\}$ 위의 분포 가운데 평균 $p(1) + 2p(2)$가 $\frac{4}{7}$인 것의 엔트로피의 최댓값과 그 최댓값을 갖는 분포를 구하라.
:::

:::solution
**1.** $q$의 값은 모두 양수이고 합은 $1$이므로 $q \in \operatorname{PM}(A)$이고 $p$는 $q$로 지배된다. $-\ln q(a) = \beta f(a) + \ln Z$이므로 [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (1)에 의해
$$
\begin{aligned}
\operatorname{H}(p) &\le -\sum_{a \in \operatorname{supp} p} p(a)\ln q(a) \\
&= \beta\sum_{a \in A} p(a)f(a) + \ln Z \\
&= \beta\sum_{a \in A} q(a)f(a) + \ln Z \\
&= -\sum_{a \in A} q(a)\ln q(a) \\
&= \operatorname{H}(q)
\end{aligned}
$$
이다. 등호는 정확히 첫 부등식이 등식일 때, 곧 같은 번호에 의해 정확히 $p = q$일 때 성립한다.

**2.** $f(a) = a$이고 $\beta = \ln 2$이면 $\exp(-\beta a)$는 차례로 $1, \frac{1}{2}, \frac{1}{4}$이고 $Z = \frac{7}{4}$이므로 $q = (\frac{4}{7}, \frac{2}{7}, \frac{1}{7})$이다. 그 평균은 $\frac{2}{7} + \frac{2}{7} = \frac{4}{7}$이다. 1에 의해 평균이 $\frac{4}{7}$인 분포 가운데 엔트로피가 가장 큰 것은 $q$ 하나뿐이고, 최댓값은
$$
\begin{aligned}
\operatorname{H}(q) &= \tfrac{4}{7}\ln\tfrac{7}{4} + \tfrac{2}{7}\ln\tfrac{7}{2} + \tfrac{1}{7}\ln 7 \\
&= \ln 7 - \tfrac{8}{7}\ln 2 - \tfrac{2}{7}\ln 2 \\
&= \ln 7 - \tfrac{10}{7}\ln 2
\end{aligned}
$$
이다.
:::
