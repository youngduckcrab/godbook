---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-31
---

:::exercise[네 상태의 깁스 분포]
$\Omega = \{0, 1\} \times \{0, 1\}$이고 에너지가 $U(a, b) = a + b$라 하자. $U$의 값은 $0$, $1$, $1$, $2$이다. $x = \exp(-\beta)$로 쓴다.

1. $Z(\beta) = (1 + x)^2$임을 보이고, $\beta = \ln 3$일 때 네 상태의 확률을 구하라.
2. $\beta = \ln 3$일 때 $U$의 기댓값과 분산을 구하라.
3. $\mathbb{E}_\beta(U) = \frac{3}{2}$인 $\beta$를 모두 구하라.
:::

:::solution
**1.** $\{0, 1\}$ 위의 에너지 $U_1(a) = a$의 분배함수는 $1 + x$이다. $U(a, b) = U_1(a) + U_1(b)$이므로 [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 (6)에 의해 $Z(\beta) = (1 + x)^2$이고 $\mu_\beta(a, b)$는 두 확률의 곱이다.

$\beta = \ln 3$이면 $x = \frac{1}{3}$이고 $Z = \frac{16}{9}$이다. $\{0, 1\}$ 위에서는 $0$의 확률이 $\frac{3}{4}$, $1$의 확률이 $\frac{1}{4}$이다. 따라서 $(0, 0)$, $(0, 1)$, $(1, 0)$, $(1, 1)$의 확률은 차례로
$$
\frac{9}{16}, \quad \frac{3}{16}, \quad \frac{3}{16}, \quad \frac{1}{16}
$$
이다.

**2.** 유한 깁스 분포와 분배함수의 (1)에 의해
$$
\begin{aligned}
\mathbb{E}_\beta(U) &= \frac{3}{16} + \frac{3}{16} + \frac{2}{16} = \frac{1}{2}, \\
\mathbb{E}_\beta(U^2) &= \frac{3}{16} + \frac{3}{16} + \frac{4}{16} = \frac{5}{8}
\end{aligned}
$$
이다. [[variance|분산]]의 (2)에 의해 분산은 $\frac{5}{8} - \frac{1}{4} = \frac{3}{8}$이다.

**3.** 일반적인 $\beta$에서
$$
\begin{aligned}
\mathbb{E}_\beta(U) &= \frac{2x + 2x^2}{(1 + x)^2} \\
&= \frac{2x}{1 + x}
\end{aligned}
$$
이다. 이 값이 $\frac{3}{2}$이라는 것은 $4x = 3 + 3x$, 곧 $x = 3$이라는 말이다. 따라서 $\beta = -\ln 3$ 하나뿐이다.

$U$가 상수함수가 아니므로 $\mathbb{E}_\beta(U)$가 $\beta$의 순감소함수라는 [[log-partition-function|분배함수의 로그]]의 (5)에서도 그런 $\beta$가 많아야 하나임을 알 수 있다. $\beta = 0$일 때의 값이 $1$이고 $\frac{3}{2} > 1$이므로 $\beta$는 음수이다.
:::

:::exercise[별 모양 그래프의 이징 모형]
$n \ge 2$이고 $G$는 꼭짓점이 $0, 1, \dots, n$, 변이 $\{0, i\}$($1 \le i \le n$)인 그래프이다. 변 $\{0, i\}$의 상호작용을 $J_i$, 꼭짓점 $0$의 외부장을 $h$, 나머지 꼭짓점의 외부장을 $0$으로 둔다. $J_i$와 $h$는 실수이다.

1. $Z$를 구하라.
2. $B \subseteq \{1, \dots, n\}$일 때 $\langle \sigma_B \rangle$를 구하라. $|B|$가 홀수인 경우와 짝수인 경우로 나누어 답하라.
3. $\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle$를 구하라. $1$과 $2$는 이웃이 아닌데 이 값이 언제 $0$이 되는가?
:::

:::solution
**1.** $\sigma_0 = s$를 고정하고 나머지 스핀에 대하여 더한다. [[product-of-finite-sums|유한 합들의 곱의 전개]]의 (2)에 의해 그 합은
$$
\begin{aligned}
&\exp(hs)\prod_{i=1}^{n}\bigl(\exp(J_is) + \exp(-J_is)\bigr) \\
&\quad = \exp(hs)\prod_{i=1}^{n} 2\cosh(J_is)
\end{aligned}
$$
이다. $s$는 $1$이나 $-1$이고 $\cosh$는 짝함수이므로([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (1)) $\cosh(J_is) = \cosh J_i$이다. $s = \pm 1$에 대하여 더하면
$$
Z = 2\cosh h\prod_{i=1}^{n} 2\cosh J_i
$$
이다.

**2.** 같은 합에 $\sigma_B$를 곱해 둔다. $i \in B$인 인수는
$$
\begin{aligned}
&\exp(J_is) - \exp(-J_is) \\
&\quad = 2\sinh(J_is) = 2s\sinh J_i
\end{aligned}
$$
로 바뀐다. $\sinh$가 홀함수라는 것을 썼다. 따라서 $\sigma_0 = s$인 배열에 대한 합은
$$
\begin{aligned}
&\exp(hs)\,s^{|B|}\prod_{i \in B}\tanh J_i \\
&\quad \cdot \prod_{i=1}^{n} 2\cosh J_i
\end{aligned}
$$
이다. $s$에 대하여 더하고 $Z$로 나눈다. $|B|$가 홀수이면 $\exp(h) - \exp(-h) = 2\sinh h$가 나오고, 짝수이면 $2\cosh h$가 나온다. 그러므로
$$
\begin{aligned}
&|B| \text{가 홀수:} \\
&\quad \langle \sigma_B \rangle = \tanh h\prod_{i \in B}\tanh J_i, \\
&|B| \text{가 짝수:} \\
&\quad \langle \sigma_B \rangle = \prod_{i \in B}\tanh J_i
\end{aligned}
$$
이다. $B = \emptyset$이면 빈 곱 $1$이다.

**3.** 2에 의해
$$
\begin{aligned}
&\langle \sigma_1\sigma_2 \rangle - \langle \sigma_1 \rangle\langle \sigma_2 \rangle \\
&\quad = \tanh J_1\tanh J_2\,\bigl(1 - (\tanh h)^2\bigr)
\end{aligned}
$$
이다. $|\tanh h| < 1$이므로([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)) 이 값이 $0$인 것은 정확히 $J_1 = 0$이거나 $J_2 = 0$일 때이다.

$1$과 $2$는 이웃이 아니어도 둘 다 $0$의 스핀에 끌리므로 서로 얽힌다. $|h|$를 키우면 $0$의 스핀이 거의 정해지고, 두 스핀의 얽힘은 $0$에 가까워진다.
:::

:::exercise[역온도에 따른 엔트로피의 변화]
$\Omega$가 공집합이 아닌 유한집합, $U : \Omega \to \mathbb{R}$가 상수함수가 아닌 함수이고, $S(\beta) = H(\mu_\beta)$를 유한 깁스 분포의 [[entropy-of-a-finite-distribution|엔트로피]]라 하자.

1. $S'(\beta) = -\beta\operatorname{Var}_\beta(U)$임을 보여라.
2. $S$가 $(-\infty, 0]$에서 순증가하고 $[0, \infty)$에서 순감소함을 보이고, $S$의 최댓값을 구하라.
3. $U$의 값이 가장 작은 점이 $k$개이면, $\beta$가 $\infty$로 갈 때 $S(\beta)$가 $\ln k$로 수렴함을 보여라.
:::

:::solution
$\Phi(\beta) = \ln Z(\beta)$, $u(\beta) = \mathbb{E}_\beta(U)$로 쓴다.

**1.** [[gibbs-variational-principle|깁스 변분 원리]]의 (2)에 의해 $S(\beta) = \Phi(\beta) + \beta u(\beta)$이다. [[log-partition-function|분배함수의 로그]]의 (5)에 의해 $\Phi' = -u$이고 $\Phi''(\beta) = \operatorname{Var}_\beta(U)$이므로 $u'(\beta) = -\operatorname{Var}_\beta(U)$이다. 곱의 법칙([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4))으로
$$
\begin{aligned}
S'(\beta) &= -u(\beta) + u(\beta) + \beta u'(\beta) \\
&= -\beta\operatorname{Var}_\beta(U)
\end{aligned}
$$
이다.

**2.** $U$가 상수함수가 아니고 $\mu_\beta$의 값이 모두 양수이므로 [[variance|분산]]의 (4)에 의해 모든 $\beta$에서 $\operatorname{Var}_\beta(U) > 0$이다. 따라서 $\beta > 0$이면 $S'(\beta) < 0$이고 $\beta < 0$이면 $S'(\beta) > 0$이다.

$0 \le \beta < \beta'$이면 [[mean-value-theorem|평균값 정리]]에 의해 $S(\beta') - S(\beta) = S'(c)(\beta' - \beta)$인 $c \in (\beta, \beta')$이 있다. $c > 0$이므로 이 수는 음수이다. $\beta < \beta' \le 0$이면 $c < 0$이므로 같은 식의 값이 양수이다.

그러므로 $S$는 $\beta = 0$에서만 최댓값을 갖는다. [[finite-gibbs-distribution|유한 깁스 분포와 분배함수]]의 (3)에 의해 $\mu_0$은 균등 분포이고, 그 엔트로피는 $\sum_{\omega}\frac{1}{|\Omega|}\ln|\Omega| = \ln|\Omega|$이다.

**3.** $M$을 $U$의 값이 가장 작은 점의 집합이라 하면 $|M| = k$이다. 유한 깁스 분포와 분배함수의 (4)에 의해 $\mu_\beta(\omega)$는 $\omega \in M$이면 $\frac{1}{k}$로, 아니면 $0$으로 수렴한다. 엔트로피는 $\operatorname{nlog}(\mu_\beta(\omega))$의 합이고 $\operatorname{nlog}$는 $[0, \infty)$에서 연속이며 $\operatorname{nlog}(0) = 0$이다([[x-log-x-function|함수 −x ln x]]의 (1)). 따라서 $S(\beta)$는
$$
k\operatorname{nlog}\Bigl(\frac{1}{k}\Bigr) = \ln k
$$
로 수렴한다.
:::

:::exercise[두 무리로 나뉘는 그래프에서 상호작용의 부호]
$G = (V, E)$가 그래프이고 $V$가 서로소인 $V_1$, $V_2$의 합집합이며, 모든 변의 한 끝은 $V_1$에, 다른 끝은 $V_2$에 있다고 하자. $J : E \to \mathbb{R}$이고 외부장은 $0$이다.

1. $Z_{-J,0} = Z_{J,0}$이고, 모든 $A \subseteq V$에서
   $$
   \langle \sigma_A \rangle_{-J,0} = (-1)^{|A \cap V_1|}\langle \sigma_A \rangle_{J,0}
   $$
   임을 보여라.
2. 서로 이웃한 세 점의 그래프에서 모든 변의 상호작용이 $\ln 2$일 때와 $-\ln 2$일 때의 분배함수를 비교하라. 1의 가정 가운데 무엇이 깨졌는가?
:::

:::solution
**1.** $\sigma \in \{-1, 1\}^V$에서 $V_1$의 스핀만 부호를 바꾼 배열을 $\sigma'$이라 하자. $\sigma$를 $\sigma'$으로 보내는 함수는 두 번 하면 처음으로 돌아오므로 $\{-1, 1\}^V$에서 자신으로의 전단사이다. 변 $e$의 두 끝 가운데 정확히 하나가 $V_1$에 있으므로 $\sigma'_e = -\sigma_e$이고, 따라서
$$
\begin{aligned}
w_{-J,0}(\sigma') &= \exp\Bigl(\sum_{e \in E} J_e\sigma_e\Bigr) \\
&= w_{J,0}(\sigma)
\end{aligned}
$$
이다. 모든 $\sigma$에 대하여 더하면 $Z_{-J,0} = Z_{J,0}$이다.

또 $\sigma'_A = (-1)^{|A \cap V_1|}\sigma_A$이다. 그러므로
$$
\begin{aligned}
&\sum_{\sigma}\sigma'_A\,w_{-J,0}(\sigma') \\
&\quad = (-1)^{|A \cap V_1|}\sum_{\sigma}\sigma_A\,w_{J,0}(\sigma)
\end{aligned}
$$
이다. 왼쪽은 $\sum_{\sigma}\sigma_A\,w_{-J,0}(\sigma)$와 같으므로, 양쪽을 같은 분배함수로 나누면 구하는 등식이다.

**2.** [[gibbs-distribution-examples|작은 이징 모형과 하드코어 모형]]의 (3)에 의해 분배함수는 $2\exp(3J) + 6\exp(-J)$이다. $J = \ln 2$이면 $16 + 3 = 19$이고, $J = -\ln 2$이면 $\frac{1}{4} + 12 = \frac{49}{4}$이다. 두 수는 다르다.

세 점이 서로 이웃하면 $V_1$과 $V_2$ 가운데 하나에 두 점이 들고, 그 두 점을 잇는 변의 두 끝이 같은 쪽에 있게 된다. 곧 모든 변이 $V_1$과 $V_2$를 잇도록 나눌 수 없다.
:::

:::exercise[한 줄 위의 하드코어 모형]
$n \ge 1$이고 $\Xi_n(\lambda)$를 꼭짓점 $n$개인 경로 그래프 위의 하드코어 모형의 $\Xi(\lambda)$라 하자. $\lambda > 0$이고 $\Xi_0(\lambda) = 1$로 둔다.

1. $n \ge 2$이면 $\Xi_n = \Xi_{n-1} + \lambda\,\Xi_{n-2}$임을 보여라.
2. $\lambda = 2$일 때, $0$ 이상인 모든 정수 $n$에서
   $$
   \Xi_n(2) = \frac{2^{n+2} - (-1)^n}{3}
   $$
   임을 보여라.
3. $\lambda = 2$일 때 끝점 $n$이 안정집합에 들 확률을 $p_n$이라 하자. $p_n$의 극한과 $n^{-1}\ln\Xi_n(2)$의 극한을 구하라.
:::

:::solution
경로 그래프의 꼭짓점은 $1, \dots, n$이고 $j$와 $j + 1$이 이웃이다.

**1.** 안정집합 $S$를 $n \notin S$인 것과 $n \in S$인 것으로 나눈다. $n \notin S$인 안정집합은 꼭짓점 $n - 1$개인 경로 그래프의 안정집합이고, 이들의 $\lambda^{|S|}$의 합은 $\Xi_{n-1}$이다.

$n \in S$이면 $n - 1 \notin S$이고 $S - \{n\}$은 $\{1, \dots, n - 2\}$의 안정집합이다. 거꾸로 $\{1, \dots, n - 2\}$의 안정집합에 $n$을 더하면 안정집합이다. $n = 2$이면 $S - \{2\} = \emptyset$ 하나이고, 이때의 합은 $\Xi_0 = 1$에 맞는다. 따라서 이들의 $\lambda^{|S|}$의 합은 $\lambda\,\Xi_{n-2}$이다.

**2.** $n$에 대한 귀납법으로 보인다. $n = 0$이면 $\frac{4 - 1}{3} = 1$이고, $n = 1$이면 $\frac{8 + 1}{3} = 3 = 1 + \lambda$이다. $n \ge 2$이고 $n - 1$과 $n - 2$에서 성립하면 1에 의해
$$
\begin{aligned}
3\,\Xi_n &= 2^{n+1} - (-1)^{n-1} \\
&\quad + 2\cdot 2^{n} - 2(-1)^{n-2} \\
&= 2^{n+2} + (-1)^n - 2(-1)^n \\
&= 2^{n+2} - (-1)^n
\end{aligned}
$$
이다.

**3.** 1의 풀이에서 $n \in S$인 안정집합의 가중치의 합이 $\lambda\,\Xi_{n-2}$이므로, $n \ge 2$이면
$$
\begin{aligned}
p_n &= \frac{2\,\Xi_{n-2}}{\Xi_n} = \frac{2\bigl(2^n - (-1)^n\bigr)}{2^{n+2} - (-1)^n} \\
&= \frac{2 - 2(-2)^{-n}}{4 - (-2)^{-n}}
\end{aligned}
$$
이다. $(-2)^{-n}$은 $0$으로 수렴하므로 $p_n$은 $\frac{1}{2}$로 수렴한다. 예를 들어 $p_2 = \frac{2}{5}$이다.

$n \ge 0$이면 $3\cdot 2^n \le 2^{n+2} - (-1)^n \le 6\cdot 2^n$이므로 $2^n \le \Xi_n(2) \le 2^{n+1}$이다. 따라서 $n \ge 1$에서
$$
\begin{aligned}
\ln 2 &\le \frac{1}{n}\ln\Xi_n(2) \\
&\le \Bigl(1 + \frac{1}{n}\Bigr)\ln 2
\end{aligned}
$$
이고, [[squeeze-lemma|조임 정리]]에 의해 극한은 $\ln 2$이다.
:::

:::exercise[어긋난 이웃의 개수와 줄의 길이]
$\beta > 0$이고 $N \ge 2$라 하자. 꼭짓점 $N$개인 경로 그래프 위에서 모든 변의 상호작용이 $\beta$이고 외부장이 $0$인 이징 모형을 생각한다. $\sigma_j \ne \sigma_{j+1}$인 $j$($1 \le j \le N - 1$)의 개수를 $R(\sigma)$로 쓴다.

1. $R$의 기댓값을 구하라.
2. 모든 스핀이 같을 확률 $p_N$을 구하고, $\beta$를 고정하고 $N$을 키우면 $p_N$이 $0$으로 수렴함을 보여라.
3. $N - 1 \le \exp(2\beta)$이면 $p_N \ge \exp(-1)$임을 보여라. 2와 견주어, "역온도가 충분히 크면 줄 전체의 스핀이 가지런하다"는 말에 무엇을 덧붙여야 하는가?
:::

:::solution
$\tau_j = \sigma_j\sigma_{j+1}$로 쓴다. $\sigma_j \ne \sigma_{j+1}$인 것은 정확히 $\tau_j = -1$일 때이다.

**1.** [[ising-chain-correlations|1차원 이징 모형의 상관]]의 (1)에 의해
$$
\begin{aligned}
\mu(\tau_j = -1) &= \frac{\exp(-\beta)}{2\cosh\beta} \\
&= \frac{1}{1 + \exp(2\beta)}
\end{aligned}
$$
이다. $R$은 사건 $\tau_j = -1$의 지시확률변수 $N - 1$개의 합이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (2)에 의해
$$
\langle R \rangle = \frac{N - 1}{1 + \exp(2\beta)}
$$
이다.

**2.** 모든 스핀이 같은 것은 정확히 모든 $j$에서 $\tau_j = 1$일 때이다. 1차원 이징 모형의 상관의 (1)에 의해 $\tau_1, \dots, \tau_{N-1}$은 서로 독립이므로
$$
\begin{aligned}
p_N &= \Bigl(\frac{\exp(\beta)}{2\cosh\beta}\Bigr)^{N-1} \\
&= \Bigl(\frac{1}{1 + \exp(-2\beta)}\Bigr)^{N-1}
\end{aligned}
$$
이다. 괄호 안은 $0$보다 크고 $1$보다 작은 고정된 수이므로 [[geometric-sequence-limit|등비수열의 극한]]의 (1)에 의해 $p_N$은 $0$으로 수렴한다.

**3.** 모든 실수 $y$에서 $1 + y \le \exp(y)$이다([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)). $y = \exp(-2\beta)$로 두고 $N - 1$제곱하면
$$
\begin{aligned}
&\bigl(1 + \exp(-2\beta)\bigr)^{N-1} \\
&\quad \le \exp\bigl((N - 1)\exp(-2\beta)\bigr) \\
&\quad \le \exp(1)
\end{aligned}
$$
이고, 역수를 취하면 $p_N \ge \exp(-1)$이다.

2에 의해 역온도를 아무리 크게 잡아도 줄을 길게 하면 모든 스핀이 같을 확률은 $0$에 가까워진다. 따라서 그 말에는 "줄의 길이를 먼저 정했을 때"라는 조건을 덧붙여야 한다. 3은 길이가 $\exp(2\beta)$쯤까지는 이 확률이 작아지지 않는다는 것을 말한다.
:::

:::exercise[사이클 위의 한 스핀의 기댓값]
$\beta$, $h$가 실수이고 $N \ge 3$이라 하자. 꼭짓점 $N$개인 사이클 그래프 위에서 모든 변의 상호작용이 $\beta$, 모든 꼭짓점의 외부장이 $h$인 이징 모형의 기댓값을 $\langle \cdot \rangle_N$으로 쓴다. $\lambda_{\pm}(h)$와 $\psi(h) = \ln\lambda_+(h)$는 [[ising-chain-transfer-matrix|1차원 이징 모형과 전달행렬]]의 것이다.

1. $\lambda_+'(h) = \psi'(h)\,\lambda_+(h)$이고 $\lambda_-'(h) = -\psi'(h)\,\lambda_-(h)$임을 보여라.
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\langle \sigma_1 \rangle_N \\
   &= \psi'(h)\,\frac{\lambda_+(h)^N - \lambda_-(h)^N}{\lambda_+(h)^N + \lambda_-(h)^N}
   \end{aligned}
   $$
3. $N$이 $\infty$로 갈 때 $\langle \sigma_1 \rangle_N$의 극한을 구하고, $\beta \ge 0$이고 $h \ge 0$이면 $\langle \sigma_1 \rangle_N$이 그 극한 이하임을 보여라.
:::

:::solution
$g(h) = \exp(\beta)\cosh h$로 쓰면 $\lambda_{\pm} = g \pm r$이고, $r(h)$는 양수이며 $r(h)^2 = \exp(2\beta)(\sinh h)^2 + \exp(-2\beta)$이다.

**1.** $\psi = \ln\lambda_+$이므로 [[chain-rule|연쇄법칙]]에 의해 $\psi' = \lambda_+'/\lambda_+$이고, 이것이 첫 등식이다. $r^2$을 미분하면 $2rr' = 2\exp(2\beta)\sinh h\cosh h$이다. 1차원 이징 모형과 전달행렬의 (4)에 의해 $\psi'(h) = \exp(\beta)\sinh h/r(h)$이므로 $r' = \psi' g$이고, $g' = \exp(\beta)\sinh h = \psi' r$이다. 따라서
$$
\begin{aligned}
\lambda_-' &= g' - r' = \psi'\,(r - g) \\
&= -\psi'\lambda_-
\end{aligned}
$$
이다.

**2.** $\beta$를 고정하고 $Z^{\circ}_N$을 $h$의 함수로 본다. [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (8)에서 $k = 0$, $g = 1$로 두면 $\ln Z^{\circ}_N$의 $h$에 대한 미분계수는 $\sum_{i=1}^{N}\langle \sigma_i \rangle_N$이다.

꼭짓점의 번호를 하나씩 미는 것은 사이클 그래프의 변을 변으로 보내고, 상호작용과 외부장이 어디에서나 같으므로 가중치를 바꾸지 않는다. 따라서 모든 $i$에서 $\langle \sigma_i \rangle_N = \langle \sigma_1 \rangle_N$이고 위의 합은 $N\langle \sigma_1 \rangle_N$이다.

한편 1차원 이징 모형과 전달행렬의 (1)에 의해 $Z^{\circ}_N = \lambda_+^N + \lambda_-^N$이고, 1에 의해 그 미분계수는
$$
\begin{aligned}
&N\lambda_+^{N-1}\lambda_+' + N\lambda_-^{N-1}\lambda_-' \\
&\quad = N\psi'(h)\,(\lambda_+^N - \lambda_-^N)
\end{aligned}
$$
이다. $Z^{\circ}_N$으로 나누고 $N$으로 나누면 구하는 식이다.

**3.** $\rho = \lambda_-(h)/\lambda_+(h)$로 두면 1차원 이징 모형과 전달행렬의 (1)에 의해 $|\rho| < 1$이고
$$
\langle \sigma_1 \rangle_N = \psi'(h)\,\frac{1 - \rho^N}{1 + \rho^N}
$$
이다. $\rho^N$은 $0$으로 수렴하므로 극한은 $\psi'(h)$이다.

$\beta \ge 0$이면 $\lambda_+(h)\lambda_-(h) = 2\sinh(2\beta) \ge 0$이고 $\lambda_+(h) > 0$이므로 $\rho \ge 0$이다. 따라서 위의 분수는 $1$ 이하이다. $h \ge 0$이면 $\psi'(h) \ge 0$이므로 $\langle \sigma_1 \rangle_N \le \psi'(h)$이다. $\beta = 0$이면 $\rho = 0$이고 모든 $N$에서 등호가 성립한다.
:::
