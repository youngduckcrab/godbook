---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[길이 6인 기호열의 유형]
$A = \{a, b, c\}$, $x = (a, b, b, c, b, b)$라 하고, $q \in \operatorname{PM}(A)$를 $q(a) = q(c) = \frac{1}{4}$, $q(b) = \frac{1}{2}$로 정하자.

1. $x$의 유형 $t$와 $|\operatorname{Tc}_6(t)|$를 구하라. $6$-유형은 모두 몇 개인가?
2. $P_q^6(\operatorname{Tc}_6(t))$를 구하라.
3. $\operatorname{H}(t)$와 $\operatorname{D}(t \,\|\, q)$를 구하고, 2의 확률을 유형류의 확률에 관한 두 어림과 견주어라.
4. $q'(a) = q'(b) = \frac{1}{2}$, $q'(c) = 0$이면 $P_{q'}^6(\operatorname{Tc}_6(t))$는 얼마인가?
:::

:::solution
**1.** $a$, $b$, $c$가 차례로 $1$번, $4$번, $1$번 나오므로 $t = (\frac{1}{6}, \frac{2}{3}, \frac{1}{6})$이다. [[type-of-a-string|기호열의 유형과 유형류]]의 (3)의 (ii)에 의해 $|\operatorname{Tc}_6(t)| = \frac{6!}{1!\,4!\,1!} = 30$이다. [[number-of-types|유형의 개수]]의 (1)에 의해 $6$-유형은 $C(8, 2) = 28$개이다.

**2.** 기호열의 유형과 유형류의 (6)의 (iii)에 의해 유형류의 열마다 확률이 $\frac{1}{4} \cdot (\frac{1}{2})^4 \cdot \frac{1}{4} = \frac{1}{256}$이므로 구하는 확률은 $\frac{30}{256} = \frac{15}{128} \approx 0.117$이다.

**3.**
$$
\begin{aligned}
\operatorname{H}(t) &= \tfrac{1}{3}\ln 6 + \tfrac{2}{3}\ln\tfrac{3}{2} \\
&= \ln 3 - \tfrac{1}{3}\ln 2, \\
\operatorname{D}(t \,\|\, q) &= \tfrac{1}{3}\ln\tfrac{2}{3} + \tfrac{2}{3}\ln\tfrac{4}{3} \\
&= \tfrac{5}{3}\ln 2 - \ln 3
\end{aligned}
$$
이다. 두 수의 합은 $\frac{4}{3}\ln 2$이고 $\exp(-6 \cdot \frac{4}{3}\ln 2) = 2^{-8} = \frac{1}{256}$이어서 [[probability-of-a-type-class|유형류의 확률]]의 (2)와 맞는다.

그 항목의 (3)의 위의 어림은
$$
\begin{aligned}
\exp(-6\operatorname{D}(t \,\|\, q)) &= \frac{3^6}{2^{10}} \\
&= \frac{729}{1024} \approx 0.712
\end{aligned}
$$
이고, 아래의 어림은 이것을 $7^3 = 343$으로 나눈 약 $0.0021$이다. 실제 확률은 그 사이에 있다.

**4.** $t(c) > 0$인데 $q'(c) = 0$이므로 $t$는 $q'$으로 지배되지 않고, 유형류의 확률의 (1)에 의해 $0$이다.
:::

:::exercise[받은 기호열의 확률을 가장 크게 하는 분포]
$n$이 자연수이고 $x \in A^n$이라 하자.

1. 모든 $q \in \operatorname{PM}(A)$에서 $q^n(x) \le \exp(-n\operatorname{H}(t_x))$이고, 등호가 성립하는 것은 정확히 $q = t_x$일 때임을 보여라.
2. $q, q' \in \operatorname{PM}(A)$이고 $t_x$가 둘 모두로 지배된다고 하자. $q^n(x) > (q')^n(x)$인 것은 정확히 $\operatorname{D}(t_x \,\|\, q) < \operatorname{D}(t_x \,\|\, q')$일 때임을 보여라.
3. $0$과 $1$이 다섯 번씩 나온 길이 $10$인 열이 있다. $1$이 나올 확률이 $\frac{1}{3}$인 분포와 $\frac{3}{4}$인 분포 가운데 이 열의 확률을 더 크게 하는 것은 어느 쪽이고 몇 배인가?
:::

:::solution
**1.** $t_x$가 $q$로 지배되지 않으면 [[type-of-a-string|기호열의 유형과 유형류]]의 (6)의 (i)에 의해 $q^n(x) = 0 < \exp(-n\operatorname{H}(t_x))$이고, $q \ne t_x$이다. 지배되면 [[probability-of-a-type-class|유형류의 확률]]의 (2)에 의해
$$
\begin{aligned}
q^n(x) &= \exp(-n\operatorname{H}(t_x)) \\
&\quad \cdot \exp(-n\operatorname{D}(t_x \,\|\, q))
\end{aligned}
$$
이다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 $\operatorname{D}(t_x \,\|\, q) \ge 0$이고 $0$인 것은 정확히 $q = t_x$일 때이므로 결론이 따른다.

**2.** 1의 식에서 $\exp(-n\operatorname{H}(t_x)) > 0$은 두 분포에서 같고, 지수함수는 순증가이며 $-n < 0$이므로 상대 엔트로피가 작은 쪽의 확률이 크다.

**3.** 유형은 $t = (\frac{1}{2}, \frac{1}{2})$이다. 두 분포에 대한 상대 엔트로피는
$$
\begin{aligned}
\tfrac{1}{2}\ln\tfrac{3}{4} + \tfrac{1}{2}\ln\tfrac{3}{2} &= \tfrac{1}{2}\ln\tfrac{9}{8}, \\
\tfrac{1}{2}\ln 2 + \tfrac{1}{2}\ln\tfrac{2}{3} &= \tfrac{1}{2}\ln\tfrac{4}{3}
\end{aligned}
$$
이고 앞의 것이 작으므로 $\frac{1}{3}$인 분포 쪽의 확률이 크다. 비는
$$
\begin{aligned}
&\exp\Bigl(10 \cdot \tfrac{1}{2}\bigl(\ln\tfrac{4}{3} - \ln\tfrac{9}{8}\bigr)\Bigr) \\
&\quad = \Bigl(\frac{32}{27}\Bigr)^5 \approx 2.34
\end{aligned}
$$
배이다. 직접 계산하면 $(\frac{1}{3} \cdot \frac{2}{3})^5 = (\frac{2}{9})^5$과 $(\frac{3}{4} \cdot \frac{1}{4})^5 = (\frac{3}{16})^5$의 비이다.
:::

:::exercise[유형이 주어졌을 때 글자의 자리]
$q \in \operatorname{PM}(A)$이고 $t$가 $q$로 지배되는 $n$-유형이라 하자. $T = \operatorname{Tc}_n(t)$, $a \in A$, $k = n\,t(a)$로 두자. 확률은 이산 확률공간 $(A^n, q^n)$의 것이고, 사건 $T$가 주어졌을 때의 조건부 확률을 생각한다.

1. $x \in T$이면 $P_q^n(\{x\} \mid T) = 1/|T|$임을 보여라. 이 값은 $q$에 달리지 않는다.
2. $T$가 주어졌을 때 $x_1 = a$일 조건부 확률은 $t(a)$임을 보여라.
3. $n \ge 2$일 때, $T$가 주어졌을 때 $x_1 = a$이고 $x_2 = a$일 조건부 확률은 $\dfrac{k(k - 1)}{n(n - 1)}$임을 보여라. $t(a)^2$과 같은가?
:::

:::solution
**1.** [[probability-of-a-type-class|유형류의 확률]]의 (1)에 의해 $P_q^n(T) > 0$이므로 [[conditional-probability|조건부 확률]]이 정해진다. [[type-of-a-string|기호열의 유형과 유형류]]의 (6)의 (iii)에 의해 $T$의 모든 열에서 $q^n$의 값은 한 수 $u > 0$이고 $P_q^n(T) = |T|\,u$이다. 따라서 $P_q^n(\{x\} \mid T) = u/(|T|\,u) = 1/|T|$이다.

**2.** 1에 의해 구하는 확률은 $x_1 = a$인 $x \in T$의 개수를 $|T|$로 나눈 것이다. $x_i = a$인 $x \in T$의 개수를 $N_i$라 하자. 첫째 글자와 $i$번째 글자를 맞바꾸는 것은 유형을 바꾸지 않으므로 $T$에서 $T$로의 전단사이고, 따라서 $N_i = N_1$이다. 쌍 $(x, i)$($x \in T$, $x_i = a$)의 개수를 두 가지로 세면
$$
nN_1 = \sum_{i=1}^{n} N_i = |T|\,k
$$
이다. 그러므로 $N_1/|T| = k/n = t(a)$이다.

**3.** 서로 다른 두 자리 $i$, $j$에 대하여, $1$을 $i$로, $2$를 $j$로 보내는 $\{1, \dots, n\}$의 치환이 있고 그것으로 자리를 옮기는 것도 $T$에서 $T$로의 전단사이다. 그러므로 $x_i = x_j = a$인 $x \in T$의 개수는 $i \ne j$인 모든 순서쌍 $(i, j)$에서 같다. 그 수를 $N'$이라 하고 $(x, i, j)$의 개수를 두 가지로 세면
$$
n(n - 1)N' = |T|\,k(k - 1)
$$
이므로 구하는 확률은 $\dfrac{k(k - 1)}{n(n - 1)}$이다.

$0 < k < n$이면 $\frac{k - 1}{n - 1} < \frac{k}{n}$이므로 이 값은 $t(a)^2 = \frac{k^2}{n^2}$보다 작다. 유형이 주어지면 글자들은 더는 서로 독립이 아니다. $k = 0$이나 $k = n$이면 두 값은 $0$이나 $1$로 같다.
:::

:::exercise[상대 엔트로피 대신 차의 제곱으로 쓴 꼬리의 어림]
$n$이 자연수이고 $\delta$가 양의 실수라 하자.

1. $0 < p < 1$, $0 \le c \le 1$이면 [[bernoulli-large-deviations|베르누이 시행의 큰 편차]]의 $\beta_c$, $\beta_p$에서 $\operatorname{D}(\beta_c \,\|\, \beta_p) \ge 2(c - p)^2$임을 보여라.
2. 성공 확률이 $p$인 $n$번의 베르누이 시행에서 $P_n(k \ge n(p + \delta))$와 $P_n(k \le n(p - \delta))$는 모두 $\exp(-2n\delta^2)$ 이하임을 보여라.
3. $A$가 공집합이 아닌 유한집합이고 $q \in \operatorname{PM}(A)$이면, 어떤 $a \in A$에서 $|t_x(a) - q(a)| \ge \delta$일 확률은 $2|A|\exp(-2n\delta^2)$ 이하임을 보여라. 확률은 $P_q^n$의 것이다.
4. 공정한 주사위를 $2000$번 던질 때 어느 눈의 비율이 $\frac{1}{6}$에서 $\frac{1}{20}$ 이상 벗어날 확률을 어림하라.
:::

:::solution
**1.** [[pinsker-inequality|핀스커 부등식]]의 (2)를 $\beta_c$, $\beta_p$에 쓰면 두 점에서의 차가 모두 $|c - p|$이므로
$$
\bigl(2|c - p|\bigr)^2 \le 2\operatorname{D}(\beta_c \,\|\, \beta_p)
$$
이고, 양쪽을 $2$로 나누면 된다.

**2.** $c = p + \delta$라 하자. $c > 1$이면 $k \ge nc$일 수 없으므로 확률은 $0$이다. $c \le 1$이면 베르누이 시행의 큰 편차의 (2)와 1에 의해
$$
\begin{aligned}
P_n(k \ge nc) &\le \exp(-n\operatorname{D}(\beta_c \,\|\, \beta_p)) \\
&\le \exp(-2n\delta^2)
\end{aligned}
$$
이다. $c = p - \delta$일 때도 $c < 0$이면 확률이 $0$이고, $c \ge 0$이면 (3)과 1에 의해 같은 어림이 나온다.

**3.** $a \in A$라 하자. $x$에 $a$가 나오는 횟수 $k_x(a)$는 "$x_i = a$이면 $1$, 아니면 $0$"인 확률변수 $n$개의 합이다. 이들은 [[self-information-and-aep|정보량의 평균과 점근 등분배]]의 (1)의 (iii)과 [[independent-random-variables|독립인 확률변수]]의 (4)의 (ii)에 의해 서로 독립이고, 저마다 $1$일 확률이 $q(a)$이다. [[binomial-distribution|베르누이 분포와 이항분포]]의 (4)와 (2)의 (iii)에 의해 $k_x(a)$는 성공 확률이 $q(a)$인 $n$번의 베르누이 시행의 성공 횟수와 같은 분포를 갖는다.

$0 < q(a) < 1$이면 2의 두 어림을 더해, $|t_x(a) - q(a)| \ge \delta$일 확률은 $2\exp(-2n\delta^2)$ 이하이다. $q(a)$가 $0$이나 $1$이면 확률 $1$로 $t_x(a) = q(a)$이므로 이 확률은 $0$이다. [[properties-of-probability|확률의 기본 성질]]의 (7)의 (i)에 의해 $a \in A$에 걸쳐 더하면 결론이 나온다.

**4.** $|A| = 6$, $n = 2000$, $\delta = \frac{1}{20}$이면 $2n\delta^2 = 10$이므로 확률은
$$
12\exp(-10) \approx 5.4 \times 10^{-4}
$$
이하이다. 눈마다 [[chebyshev-inequality|체비쇼프 부등식]]을 쓰면 $\frac{5}{36} \cdot \frac{400}{2000} = \frac{1}{36}$이고, 여섯을 더해 $\frac{1}{6}$ 이하라는 것만 나온다.
:::

:::exercise[반복 부호의 오류 확률이 줄어드는 빠르기]
$0 < e < \frac{1}{2}$이고 $n$이 홀수인 자연수라 하자. $e$는 채널의 오류 확률이다. $E_n$을 채널 $\operatorname{BSC}_e$에서 길이 $n$인 반복 부호를 보내고 다수결로 되찾을 때의 평균 오류 확률이라 하자. $u = 4e(1 - e)$로 두자.

1. $0 < u < 1$이고 $E_n^2 \le u^n$임을 보여라.
2. $n$이 홀수인 자연수를 따라 커질 때 $\frac{1}{n}\ln E_n$은 $\frac{1}{2}\ln u$로 수렴함을 보여라.
3. $e = \frac{1}{10}$이면 $E_n \le (\frac{3}{5})^n$임을 확인하고, $n = 101$에서 [[channel-coding-examples|반복 부호와 해밍 부호로 보는 전송률]]의 (1)의 (ii)의 어림과 견주어라.
:::

:::solution
**1.** $1 - u = (1 - 2e)^2$이고 $0 < 1 - 2e < 1$이므로 $0 < u < 1$이다.

다수결이 틀리는 것은 글자가 $\frac{n + 1}{2}$개 이상 뒤집힐 때이다. $n$이 홀수이므로 뒤집힌 글자의 개수가 $\frac{n}{2}$ 이상인 것과 같다. 반복 부호와 해밍 부호로 보는 전송률의 (1)의 (i)의 식과 [[binomial-distribution|베르누이 분포와 이항분포]]의 (2)에 의해 $E_n$은 성공 확률이 $e$인 $n$번의 베르누이 시행에서 $P_n(k \ge \frac{n}{2})$이다. $e < \frac{1}{2}$이므로 [[bernoulli-large-deviations|베르누이 시행의 큰 편차]]의 (2)를 $p = e$, $c = \frac{1}{2}$에 쓸 수 있고, (1)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{D}(\beta_{1/2} \,\|\, \beta_e) \\
&= \tfrac{1}{2}\ln\frac{1}{2e} + \tfrac{1}{2}\ln\frac{1}{2(1 - e)} \\
&= -\tfrac{1}{2}\ln u
\end{aligned}
$$
이다. 따라서 $E_n \le \exp(\frac{n}{2}\ln u)$이고, 양쪽을 제곱하면 $E_n^2 \le \exp(n\ln u) = u^n$이다.

**2.** 베르누이 시행의 큰 편차의 (4)에 의해, $n$이 모든 자연수에 걸칠 때 $\frac{1}{n}\ln P_n(k \ge \frac{n}{2})$는 $-\operatorname{D}(\beta_{1/2} \,\|\, \beta_e) = \frac{1}{2}\ln u$로 수렴한다. 홀수인 $n$만 남긴 부분수열도 같은 극한을 갖고, 홀수인 $n$에서 그 항은 $\frac{1}{n}\ln E_n$이다.

**3.** $u = \frac{36}{100} = (\frac{3}{5})^2$이므로 1에 의해 $E_n^2 \le (\frac{3}{5})^{2n}$이고, $E_n \ge 0$이므로 $E_n \le (\frac{3}{5})^n$이다. $n = 101$이면 이 어림은 약 $3.9 \times 10^{-23}$이다. 체비쇼프 부등식에서 나온 (1)의 (ii)의 어림은
$$
\frac{0.09}{101 \cdot 0.16} \approx 0.0056
$$
이다.

오류 확률은 $n$에 대해 지수로 빠르게 줄지만, 반복 부호의 전송률 $\frac{1}{n}\ln 2$도 $0$으로 간다.
:::

:::exercise[드문 글자가 잦은 글자만큼 나올 확률]
$A = \{a, b, c\}$이고 $q(a) = q(c) = \frac{4}{9}$, $q(b) = \frac{1}{9}$이라 하자. $q$를 따라 독립으로 뽑은 $n$개의 글자에 $b$가 $a$보다 적지 않게 나올 확률을 $w_n$이라 하고, $E = \{p \in \operatorname{PM}(A) : p(b) \ge p(a)\}$, $s = (\frac{1}{4}, \frac{1}{4}, \frac{1}{2})$이라 하자.

1. 모든 $p \in \operatorname{PM}(A)$에서
   $$
   \begin{aligned}
   &\operatorname{D}(p \,\|\, q) = \operatorname{D}(p \,\|\, s) \\
   &\quad + \ln\tfrac{9}{8} + (p(b) - p(a))\ln 2
   \end{aligned}
   $$
   임을 보여라.
2. $p \in E$에서 $\operatorname{D}(p \,\|\, q)$의 가장 작은 값과 그 값을 갖는 $p$를 구하라.
3. 모든 $n$에서 $w_n \le (n + 1)^3(\frac{8}{9})^n$이고, $\frac{1}{n}\ln w_n$은 $-\ln\frac{9}{8}$로 수렴함을 보여라.
:::

:::solution
**1.** $q$와 $s$의 값은 모두 양수이므로 $p$는 둘 모두로 지배된다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{D}(p \,\|\, q) - \operatorname{D}(p \,\|\, s) \\
&\quad = \sum_{y \in A} p(y)\ln\frac{s(y)}{q(y)}
\end{aligned}
$$
이다($p(y) = 0$인 항은 $0$이다). $s/q$의 값은 $a$, $b$, $c$에서 차례로 $\frac{9}{16}$, $\frac{9}{4}$, $\frac{9}{8}$이고, 그 로그는 $\ln\frac{9}{8} - \ln 2$, $\ln\frac{9}{8} + \ln 2$, $\ln\frac{9}{8}$이다. $p$의 값의 합이 $1$이므로 적힌 식이 나온다.

**2.** $p \in E$이면 1의 마지막 항은 $0$ 이상이고, 상대 엔트로피와 깁스 부등식의 (2)에 의해 $\operatorname{D}(p \,\|\, s) \ge 0$이므로 $\operatorname{D}(p \,\|\, q) \ge \ln\frac{9}{8}$이다. 등호가 성립하려면 $\operatorname{D}(p \,\|\, s) = 0$, 곧 $p = s$이어야 한다. $s \in E$이고 $s(b) = s(a)$이므로 $p = s$에서 등호가 성립한다. 가장 작은 값은 $\ln\frac{9}{8} \approx 0.1178$이고 $s$에서만 이 값을 갖는다.

**3.** $b$가 $a$보다 적지 않게 나오는 것은 $t_x \in E$인 것과 같으므로 $w_n = P_q^n(t_x \in E)$이다. 2와 [[sanov-theorem|사노프 정리]]의 (1)을 $m = \ln\frac{9}{8}$에 쓰면
$$
\begin{aligned}
w_n &\le (n + 1)^3\exp\bigl(-n\ln\tfrac{9}{8}\bigr) \\
&= (n + 1)^3\Bigl(\frac{8}{9}\Bigr)^n
\end{aligned}
$$
이다.

극한에는 사노프 정리의 (4)를 쓴다. 그 가정을 확인하자. 그 항목의 거리 $d$에서 $p(b) - p(a) = r > 0$이고 $d(p, p') < \frac{r}{2}$이면 $p'(b) - p'(a) > 0$이므로, $G = \{p : p(b) > p(a)\}$의 점은 모두 $\operatorname{Int} E$에 든다. $b$에서 $1$인 분포가 $G$에 드므로 $\operatorname{Int} E \ne \emptyset$이다. 이 분포를 $p_1$이라 하자. $p \in E$이고 $0 < \tau \le 1$이면 $p_\tau = (1 - \tau)p + \tau p_1$에서
$$
\begin{aligned}
&p_\tau(b) - p_\tau(a) \\
&\quad = (1 - \tau)(p(b) - p(a)) + \tau > 0
\end{aligned}
$$
이므로 $p_\tau \in G$이고 $d(p, p_\tau) \le \tau$이다. $\tau$를 얼마든지 작게 잡을 수 있으므로 $p \in \overline{\operatorname{Int} E}$이다. 2에 의해 (4)의 $J$는 $\ln\frac{9}{8}$이므로 $\frac{1}{n}\ln w_n$은 $-\ln\frac{9}{8}$로 수렴한다.

$n = 1$이면 $b$나 $c$가 나올 확률 $w_1 = \frac{5}{9}$이고, 3의 어림은 $\frac{64}{9}$여서 쓸모가 없다. $n = 100$이면 $w_{100} \approx 8.4 \times 10^{-7}$이다.
:::

:::exercise[사노프 정리의 위의 한계에서 앞의 인수를 빼면]
[[sanov-theorem|사노프 정리]]의 (1)의 기호를 쓴다. $m$이 실수이고, $E$에 들고 $q$로 지배되는 모든 $n$-유형 $t$에서 $\operatorname{D}(t \,\|\, q) \ge m$이라 하자.

1. $r = |A| \ge 2$이고 $q$가 균등 분포이며 $E$가 한 글자에서 $1$인 분포 $r$개의 집합이라 하자. $P_q^n(t_x \in E)$와, $m$을 가장 크게 잡을 때의 $\exp(-nm)$을 구하라. (1)의 어림에서 인수 $(n + 1)^{|A|}$을 빼도 되는가?
2. $E$에 들고 $q$로 지배되는 $n$-유형이 $N$개이면 $P_q^n(t_x \in E) \le N\exp(-nm)$임을 보여라.
3. $A = \{0, 1\}$, $0 < q(1) < c \le 1$이고 $E = \{p : p(1) \ge c\}$이면, $m = \operatorname{D}(\beta_c \,\|\, q)$일 때 인수를 빼도 됨을 보여라.
:::

:::solution
**1.** $t_x \in E$인 것은 $x$의 글자가 모두 같은 것이므로 그런 열은 $r$개이고, 확률은 $r \cdot r^{-n}$이다. $E$의 원소는 모두 $n$-유형이고 $q$로 지배된다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (3)에 의해 그 상대 엔트로피는 $\ln r - 0 = \ln r$이므로 가장 큰 $m$은 $\ln r$이고 $\exp(-nm) = r^{-n}$이다.
$$
P_q^n(t_x \in E) = r \cdot r^{-n} > r^{-n}
$$
이므로 인수를 그냥 빼면 거짓이다. $n = 1$이면 왼쪽은 $1$이고 오른쪽은 $\frac{1}{r}$이다.

**2.** [[type-of-a-string|기호열의 유형과 유형류]]의 (4)의 (ii)에 의해 $P_q^n(t_x \in E)$는 $E$에 드는 $n$-유형 $t$에 걸친 $P_q^n(\operatorname{Tc}_n(t))$의 합이다. [[probability-of-a-type-class|유형류의 확률]]의 (1)에 의해 $q$로 지배되지 않는 $t$의 항은 $0$이고, (3)에 의해 지배되는 $t$의 항은 $\exp(-n\operatorname{D}(t \,\|\, q)) \le \exp(-nm)$ 이하이다. 항이 $N$개이므로 결론이 따른다. $N = 0$이면 확률은 $0$이다.

1의 예에서는 $N = r$이고 등호가 성립한다. [[number-of-types|유형의 개수]]의 (2)에 의해 $N \le (n + 1)^{|A| - 1}$이므로 사노프 정리의 (1)보다 조금 나은 어림이다.

**3.** $q = \beta_{q(1)}$이고 $t_x(1) \ge c$인 것은 $x$에 $1$이 $nc$번 이상 나오는 것이다. $(A^n, q^n)$은 성공 확률이 $q(1)$인 $n$번의 베르누이 시행의 확률공간과 같으므로, $0 < q(1) < 1$과 $q(1) < c$에 의해 [[bernoulli-large-deviations|베르누이 시행의 큰 편차]]의 (2)가
$$
P_q^n(t_x \in E) \le \exp(-nm)
$$
을 준다. $c \le y$인 모든 $y \in [0, 1]$에서 $\operatorname{D}(\beta_y \,\|\, q) \ge m$인 것은 그 항목의 (1)의 (iii)에서 나오므로($c = 1$이면 $y = 1$뿐이다) 처음의 가정도 성립한다.

1의 $E$에서는 상대 엔트로피가 가장 작은 유형이 여러 개여서 그 확률이 모두 더해진다.
:::
