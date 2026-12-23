---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

이 파일에서 $\mathbb{Z}_2^2$의 원소 $(a_1, a_2)$를 $a_1a_2$로도 쓴다.

:::exercise[행이 둘이고 열이 셋인 채널의 용량]
$A = \{a, b\}$, $B = \{1, 2, 3\}$이고 채널 $W$의 $a$의 행이 $(\frac{1}{2}, \frac{1}{4}, \frac{1}{4})$, $b$의 행이 $(\frac{1}{4}, \frac{1}{2}, \frac{1}{4})$이라 하자.

1. $p(a) = \frac{1}{3}$, $p(b) = \frac{2}{3}$일 때 출력 분포와 $\operatorname{I}(p; W)$를 구하라.
2. $W$는 대칭인 채널이 아님을 보여라.
3. 균등한 입력 분포가 용량에 닿음을 보이고 용량을 구하라.
:::

:::solution
**1.** 출력 분포의 값은 차례로
$$
\begin{gathered}
\tfrac{1}{3} \cdot \tfrac{1}{2} + \tfrac{2}{3} \cdot \tfrac{1}{4} = \tfrac{1}{3}, \\
\tfrac{1}{3} \cdot \tfrac{1}{4} + \tfrac{2}{3} \cdot \tfrac{1}{2} = \tfrac{5}{12}, \quad \tfrac{1}{4}
\end{gathered}
$$
이다. 두 행의 엔트로피는 모두 $\frac{1}{2}\ln 2 + 2 \cdot \frac{1}{4}\ln 4 = \frac{3}{2}\ln 2$이므로 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{I}(p; W) \\
&= \tfrac{1}{3}\ln 3 + \tfrac{5}{12}\ln\tfrac{12}{5} \\
&\quad + \tfrac{1}{4}\ln 4 - \tfrac{3}{2}\ln 2 \\
&= \tfrac{1}{3}\ln 3 + \tfrac{5}{12}\ln\tfrac{12}{5} - \ln 2 \\
&\approx 0.0378
\end{aligned}
$$
이다.

**2.** 열의 합은 차례로 $\frac{3}{4}$, $\frac{3}{4}$, $\frac{1}{2}$이어서 같지 않다. [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 조건 (나)가 깨진다.

**3.** 균등한 입력 분포 $p$의 출력 분포는 $(\frac{3}{8}, \frac{3}{8}, \frac{1}{4})$이고 값이 모두 양수이므로 두 행은 $pW$로 지배된다. $a$의 행의 상대 엔트로피는
$$
\begin{aligned}
&\tfrac{1}{2}\ln\tfrac{4}{3} + \tfrac{1}{4}\ln\tfrac{2}{3} + \tfrac{1}{4}\ln 1 \\
&\quad = \tfrac{5}{4}\ln 2 - \tfrac{3}{4}\ln 3
\end{aligned}
$$
이고, $b$의 행은 첫째와 둘째 값을 맞바꾼 것이며 $(pW)(1) = (pW)(2)$이므로 같은 값이 나온다. [[capacity-criterion|용량의 판정]]의 (3)의 (iii)이 이 값을 $c$로 하여 성립하므로 $p$는 용량에 닿고
$$
\operatorname{Cap}(W) = \tfrac{5}{4}\ln 2 - \tfrac{3}{4}\ln 3 \approx 0.0425
$$
이다. 비트로는 약 $0.0613$이다. 1의 값은 이보다 작다.
:::

:::exercise[용량이 출력 알파벳이 허락하는 가장 큰 값인 채널]
$W$가 $A$에서 $B$로의 채널이라 하자. $b \in B$마다 $A_b = \{a \in A : W(a, b) = 1\}$로 두자.

1. $\operatorname{Cap}(W) = \ln |B|$인 것은 정확히 모든 $b \in B$에서 $A_b \ne \emptyset$일 때임을 보여라.
2. $|A| = |B|$이고 $\operatorname{Cap}(W) = \ln |B|$이면, 모든 $a$, $b$에서 $W(a, b)$가 $b = \sigma(a)$이면 $1$이고 아니면 $0$인 전단사 $\sigma : A \to B$가 있음을 보여라.
:::

:::solution
$W(a, b) = 1$이면 $a$의 행의 다른 값은 모두 $0$이므로, $b \ne b'$이면 $A_b \cap A_{b'} = \emptyset$이다.

**1.** $\operatorname{Cap}(W) = \ln |B|$라 하고 $p$를 용량에 닿는 입력 분포라 하자([[channel-capacity|채널 용량]]의 (1)). [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 (4)의 (iii)에 의해
$$
\ln |B| = \operatorname{I}(p; W) \le \operatorname{H}(pW) \le \ln |B|
$$
이므로 모두 등호이다. 같은 번호의 등호 조건에 의해 $p(a) > 0$인 모든 $a$의 행에는 값이 $1$인 자리가 있다. 또 [[bounds-of-entropy|엔트로피의 범위]]의 (2)에 의해 $pW$는 균등 분포이므로 모든 $b$에서 $(pW)(b) > 0$이다. 따라서 $p(a)W(a, b) > 0$인 $a$가 있고, 그 행의 값은 $0$과 $1$뿐이므로 $W(a, b) = 1$이다. 곧 $a \in A_b$이다.

거꾸로 모든 $A_b$가 공집합이 아니라 하자. $a \in A_b$이면 $p(a) = \dfrac{1}{|B|\,|A_b|}$, 어느 $A_b$에도 들지 않는 $a$에서는 $p(a) = 0$으로 정하자. $A_b$들은 서로소이므로 $p$는 잘 정해지고, $A_b$에 걸친 합이 $1/|B|$이므로 $p \in \operatorname{PM}(A)$이다. $p(a) > 0$인 $a$의 행은 한 점에서만 $1$이므로 $(pW)(b)$는 $A_b$에 걸친 $p$의 합 $1/|B|$이고, 그 행들의 엔트로피는 $0$이다. 따라서 $\operatorname{I}(p; W) = \operatorname{H}(pW) = \ln |B|$이다. 채널 용량의 (2)에 의해 용량은 $\ln |B|$ 이하이므로 $\operatorname{Cap}(W) = \ln |B|$이다.

**2.** 1에 의해 $|B|$개의 집합 $A_b$는 서로소이고 공집합이 아니다. 그 원소의 개수의 합은 $|A| = |B|$ 이하이므로 $A_b$마다 원소가 정확히 하나이고, $A$의 원소는 모두 어느 $A_b$ 하나에 든다. $a \in A_b$일 때 $\sigma(a) = b$로 정하면 $\sigma$는 전단사이고 $W(a, \sigma(a)) = 1$이며, 그 행의 나머지 값은 $0$이다.

$|B| = 1$이면 1의 두 조건은 늘 성립하고 용량은 $0$이다.
:::

:::exercise[두 채널을 잇달아 거치기]
$V$가 $A$에서 $B$로의 채널, $W$가 $B$에서 $C$로의 채널이라 하자. $V$로 받은 글자를 그대로 $W$에 넣는 것은
$$
U(a, c) = \sum_{b \in B} V(a, b)\,W(b, c)
$$
인 $A$에서 $C$로의 채널 $U$를 쓰는 것이다.

1. $\operatorname{Cap}(U) \le \operatorname{Cap}(V)$이고 $\operatorname{Cap}(U) \le \operatorname{Cap}(W)$임을 보여라.
2. $V = \operatorname{BSC}_e$, $W = \operatorname{BSC}_{e'}$이면 $U = \operatorname{BSC}_{e''}$이고 $1 - 2e'' = (1 - 2e)(1 - 2e')$임을 보여라.
3. $0 < e < 1$이고 채널 $\operatorname{BSC}_e$를 $k$개 잇달아 거치면 용량은 $k$가 커질 때 $0$으로 수렴함을 보여라.
:::

:::solution
**1.** $U(a, c) \ge 0$이고 $c$에 걸친 합은 $\sum_{b} V(a, b) = 1$이므로 $U$는 채널이다. $p \in \operatorname{PM}(A)$라 하자. $\Omega = A \times B \times C$에서 $(a, b, c)$의 값을 $p(a)\,V(a, b)\,W(b, c)$로 정하면 이산 확률공간이 된다. $X$, $Y$, $Z$를 세 좌표 함수라 하면 [[data-processing-inequality|자료 처리 부등식]]의 (3)의 (i)에 의해 $\operatorname{I}(X; Z \mid Y) = 0$이고, (1)에 의해
$$
\begin{aligned}
\operatorname{I}(X; Z) &\le \operatorname{I}(X; Y), \\
\operatorname{I}(X; Z) &\le \operatorname{I}(Y; Z)
\end{aligned}
$$
이다. 한편 합을 정리하면
$$
\begin{aligned}
&P(X = a, Y = b) \\
&\quad = p(a)\,V(a, b), \\
&P(Y = b, Z = c) \\
&\quad = (pV)(b)\,W(b, c), \\
&P(X = a, Z = c) \\
&\quad = p(a)\,U(a, c)
\end{aligned}
$$
이다. [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 (1)을 세 번 쓰면
$$
\begin{aligned}
\operatorname{I}(p; U) &\le \operatorname{I}(p; V) \\
&\le \operatorname{Cap}(V), \\
\operatorname{I}(p; U) &\le \operatorname{I}(pV; W) \\
&\le \operatorname{Cap}(W)
\end{aligned}
$$
이다. $p$는 아무 입력 분포이므로 [[channel-capacity|채널 용량]]의 정의에 의해 결론이 따른다.

**2.** 보낸 글자와 마지막에 받은 글자가 다른 것은 두 번 가운데 꼭 한 번 바뀔 때이므로, 보낸 글자가 $0$이든 $1$이든 그 확률은
$$
e'' = e(1 - e') + (1 - e)e'
$$
이다. 따라서 $U = \operatorname{BSC}_{e''}$이고 $1 - 2e'' = 1 - 2e - 2e' + 4ee' = (1 - 2e)(1 - 2e')$이다.

**3.** 2를 거듭 쓰면 $k$개를 잇달아 거친 채널은 $\operatorname{BSC}_{e_k}$이고 $1 - 2e_k = (1 - 2e)^k$, 곧 $e_k = \frac{1}{2}(1 - (1 - 2e)^k)$이다. $|1 - 2e| < 1$이므로 [[geometric-sequence-limit|등비수열의 극한]]에 의해 $e_k$는 $\frac{1}{2}$로 수렴한다. [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 용량은 $\ln 2 - \operatorname{h}(e_k)$이고, [[binary-entropy-function|이진 엔트로피 함수]]의 (3)에 의해 $\operatorname{h}$는 연속이며 $\operatorname{h}(\frac{1}{2}) = \ln 2$이므로 용량은 $0$으로 수렴한다.

$e = 0$이거나 $e = 1$이면 $|1 - 2e_k| = 1$이고 용량은 늘 $\ln 2$이다.
:::

:::exercise[뒤집힘과 지움이 함께 있는 채널]
$e \ge 0$, $s \ge 0$, $e + s \le 1$인 실수 $e$, $s$에 대하여 $\mathbb{Z}_2$에서 $\{0, 1, *\}$로의 채널 $W$를
$$
\begin{aligned}
W(a, a) &= 1 - e - s, \\
W(a, 1 + a) &= e, \quad W(a, *) = s
\end{aligned}
$$
로 정하자. 글자는 확률 $e$로 뒤집히고 확률 $s$로 지워진다.

1. $s < 1$이면
   $$
   \begin{aligned}
   &\operatorname{Cap}(W) \\
   &= (1 - s)\Bigl(\ln 2 - \operatorname{h}\Bigl(\frac{e}{1 - s}\Bigr)\Bigr)
   \end{aligned}
   $$
   임을 보여라. $s = 1$이면 용량은 얼마인가?
2. $*$를 받을 때마다 공정한 동전을 던져 $0$이나 $1$로 바꾸어 적으면 채널 $\operatorname{BSC}_{e + s/2}$가 됨을 보이고, $e = s = \frac{1}{5}$일 때 두 채널의 용량을 견주어라.
:::

:::solution
**1.** $s < 1$이라 하자. 두 행은 $0$과 $1$의 자리를 맞바꾼 것이므로 [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 조건 (가)가 성립하고, 그 (2)에 의해 $\operatorname{I}(p; W) = \operatorname{H}(pW) - \eta$이다. $\eta$는 두 행의 공통된 엔트로피이다.

$\{0, 1, *\}$ 위의 분포 $\nu$가 $\nu(*) = s$를 만족하면, $\{0, 1\}$과 $\{*\}$ 두 조각으로 나누어 [[binary-entropy-function|이진 엔트로피 함수]]의 (2)와 [[grouping-property-of-entropy|엔트로피의 묶음 성질]]의 (2)를 쓰면
$$
\operatorname{H}(\nu) = \operatorname{h}(s) + (1 - s)\operatorname{h}\Bigl(\frac{\nu(1)}{1 - s}\Bigr)
$$
이다($\{*\}$의 분포의 엔트로피는 $0$이고, $s = 0$이면 $\{0, 1\}$의 조각만 남아 같은 식이 된다). $0$의 행에 쓰면
$$
\eta = \operatorname{h}(s) + (1 - s)\operatorname{h}\Bigl(\frac{e}{1 - s}\Bigr)
$$
이다. 모든 $p$에서 $(pW)(*) = s$이므로 $pW$에도 쓸 수 있고, $u = (pW)(1)/(1 - s)$로 두면
$$
\begin{aligned}
&\operatorname{I}(p; W) \\
&= (1 - s)\Bigl(\operatorname{h}(u) - \operatorname{h}\Bigl(\frac{e}{1 - s}\Bigr)\Bigr)
\end{aligned}
$$
이다. 이진 엔트로피 함수의 (6)에 의해 $\operatorname{h}(u) \le \ln 2$이고, $p$가 균등 분포이면 $(pW)(1) = \frac{1}{2}(1 - s)$여서 $u = \frac{1}{2}$이고 등호가 성립한다. 따라서 용량은 적힌 식이다.

$s = 1$이면 두 행이 같으므로 [[channel-capacity|채널 용량]]의 (3)에 의해 용량은 $0$이다.

$s = 0$이면 $\operatorname{BSC}_e$의 용량, $e = 0$이면 지움 확률이 $s$인 지움 채널의 용량 $(1 - s)\ln 2$가 나온다.

**2.** 바꾸어 적은 뒤에 보낸 글자와 다른 글자가 적힐 확률은 어느 글자를 보내든 $e + \frac{s}{2}$이므로 $\operatorname{BSC}_{e + s/2}$이다. 이것은 $W$ 다음에 $\{0, 1, *\}$에서 $\mathbb{Z}_2$로의 채널 하나를 잇달아 거친 것이므로 앞 문제의 1에 의해 그 용량은 $\operatorname{Cap}(W)$ 이하이다.

$e = s = \frac{1}{5}$이면 $\frac{e}{1 - s} = \frac{1}{4}$이므로
$$
\begin{aligned}
\operatorname{Cap}(W) &= \tfrac{4}{5}\bigl(\ln 2 - \operatorname{h}(\tfrac{1}{4})\bigr) \\
&= \tfrac{3}{5}\ln 3 - \tfrac{4}{5}\ln 2 \approx 0.1046
\end{aligned}
$$
이고
$$
\begin{aligned}
&\operatorname{Cap}(\operatorname{BSC}_{3/10}) = \ln 2 - \operatorname{h}(\tfrac{3}{10}) \\
&\quad \approx 0.0823
\end{aligned}
$$
이다. 지워진 자리를 찍어서 채우면 어디가 지워졌는지를 잃는다.
:::

:::exercise[입력 글자 하나를 더 쓸 수 있을 때]
$0 \le u \le 1$인 실수 $u$에 대하여, $\{a, b, c\}$에서 $\{1, 2\}$로의 채널 $W_u$의 행이 차례로 $(\frac{3}{4}, \frac{1}{4})$, $(\frac{1}{4}, \frac{3}{4})$, $(u, 1 - u)$라 하자.

1. $\operatorname{Cap}(W_u) \ge \ln 2 - \operatorname{h}(\frac{1}{4})$이고, 등호가 성립하는 것은 정확히 $\frac{1}{4} \le u \le \frac{3}{4}$일 때임을 보여라.
2. $\operatorname{Cap}(W_0)$은 $a$와 $c$만 쓰는 채널의 용량과 같음을 보이고, 그 값을 구하라.
:::

:::solution
**1.** $a$와 $b$의 행만 있는 채널은 글자의 이름을 바꾸면 $\operatorname{BSC}_{1/4}$이다. [[channel-capacity|채널 용량]]의 (5), (6)과 [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 (4)에 의해 $\operatorname{Cap}(W_u) \ge \ln 2 - \operatorname{h}(\frac{1}{4})$이다. 이 수를 $c_0$이라 하자.

$p = (\frac{1}{2}, \frac{1}{2}, 0)$이면 $pW_u = (\frac{1}{2}, \frac{1}{2})$이고, [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (3)에 의해 세 행의 $pW_u$에 대한 상대 엔트로피는 차례로 $c_0$, $c_0$, $\ln 2 - \operatorname{h}(u)$이다. 또 [[mutual-information-of-a-channel|입력 분포와 채널의 상호정보량]]의 (2)에 의해 $\operatorname{I}(p; W_u) = c_0$이다.

따라서 $\operatorname{Cap}(W_u) = c_0$인 것은 $p$가 용량에 닿는 것과 같고, [[capacity-criterion|용량의 판정]]의 (3)의 (ii)에 의해 이것은 $\ln 2 - \operatorname{h}(u) \le c_0$, 곧 $\operatorname{h}(u) \ge \operatorname{h}(\frac{1}{4})$인 것과 같다. [[binary-entropy-function|이진 엔트로피 함수]]의 (1)과 (5)에 의해 이것은 정확히 $\frac{1}{4} \le u \le \frac{3}{4}$일 때이다.

**2.** $a$와 $c$의 행만 있는 채널을 $V$라 하자. 채널 용량의 (5)에 의해 $\operatorname{Cap}(V) \le \operatorname{Cap}(W_0)$이다. $q$를 $V$의 용량에 닿는 입력 분포의 출력 분포라 하면, 용량의 판정의 (3)의 (ii)에 의해 $a$와 $c$의 행은 $q$로 지배되고 그 상대 엔트로피는 $\operatorname{Cap}(V)$ 이하이다. $b$의 행은
$$
(\tfrac{1}{4}, \tfrac{3}{4}) = \tfrac{1}{3}(\tfrac{3}{4}, \tfrac{1}{4}) + \tfrac{2}{3}(0, 1)
$$
이므로 [[monotonicity-of-relative-entropy|상대 엔트로피의 볼록성과 단조성]]의 (4)를 $q_1 = q_2 = q$에 쓰면 $b$의 행도 $q$로 지배되고 상대 엔트로피가 $\operatorname{Cap}(V)$ 이하이다. 용량의 판정의 (2)에 의해 $\operatorname{Cap}(W_0) \le \operatorname{Cap}(V)$이고, 두 용량은 같다.

$V$는 $c$를 보내면 늘 $2$를 받고, $a$를 보내면 확률 $\frac{1}{4}$로 $2$, 확률 $\frac{3}{4}$으로 $1$을 받는다. 이름을 바꾸면 $W(1, 0) = \frac{1}{4}$인 Z 채널이다. $\operatorname{h}(\frac{1}{4}) = 2\ln 2 - \frac{3}{4}\ln 3$이므로 [[capacity-of-erasure-channel|지움 채널과 Z 채널의 용량]]의 (3)의 수는
$$
\begin{aligned}
\kappa &= \exp\bigl(-\tfrac{4}{3}\operatorname{h}(\tfrac{1}{4})\bigr) \\
&= 3\exp\bigl(-\tfrac{8}{3}\ln 2\bigr) \approx 0.4725
\end{aligned}
$$
이고
$$
\operatorname{Cap}(W_0) = \ln(1 + \kappa) \approx 0.3869
$$
이다. $c_0 = \frac{3}{4}\ln 3 - \ln 2 \approx 0.1308$보다 크다.
:::

:::exercise[알파벳이 서로소인 두 채널 가운데 하나를 골라 쓰기]
$W_1$이 $A_1$에서 $B_1$로의, $W_2$가 $A_2$에서 $B_2$로의 채널이고 $A_1 \cap A_2 = \emptyset$, $B_1 \cap B_2 = \emptyset$이라 하자. $A = A_1 \cup A_2$에서 $B = B_1 \cup B_2$로의 채널 $W$를, $a \in A_i$, $b \in B_i$이면 $W(a, b) = W_i(a, b)$이고 나머지에서는 $0$으로 정하자. $c_i = \operatorname{Cap}(W_i)$라 하자.

1. $\operatorname{Cap}(W) = \ln\bigl(\exp(c_1) + \exp(c_2)\bigr)$임을 보여라.
2. $\operatorname{BSC}_{1/2}$와, 입력 글자와 출력 글자가 하나씩인 채널을 이렇게 합친 채널의 용량을 구하고 그 까닭을 말하라.
:::

:::solution
**1.** $p_i$를 채널 $W_i$의 용량에 닿는 입력 분포라 하고 $q_i = p_iW_i$라 하자. $D = \exp(c_1) + \exp(c_2)$, $\theta_i = \exp(c_i)/D$로 두면 $0 < \theta_i < 1$이고 $\theta_1 + \theta_2 = 1$이다. $A_i$에서 $\theta_ip_i$와 같은 함수를 $p$라 하면 $p \in \operatorname{PM}(A)$이고, 출력 분포 $q = pW$는 $B_i$에서 $\theta_iq_i$와 같다.

$a \in A_i$라 하자. [[capacity-criterion|용량의 판정]]의 (3)의 (ii)에 의해 $W_i(a, \cdot)$는 $q_i$로 지배되므로 $W(a, \cdot)$는 $q$로 지배되고
$$
\begin{aligned}
&\operatorname{D}(W(a, \cdot) \,\|\, q) \\
&= \sum_{b} W_i(a, b)\ln\frac{W_i(a, b)}{\theta_iq_i(b)} \\
&= \operatorname{D}(W_i(a, \cdot) \,\|\, q_i) - \ln\theta_i
\end{aligned}
$$
이다. 합은 $W_i(a, b) > 0$인 $b \in B_i$에 걸친다. 용량의 판정의 (3)에 의해 $\operatorname{D}(W_i(a, \cdot) \,\|\, q_i) \le c_i$이고, $p_i(a) > 0$이면 등호이다. 그런데 $c_i - \ln\theta_i = \ln D$는 $i$에 달리지 않는다. 따라서 모든 $a \in A$에서 $\operatorname{D}(W(a, \cdot) \,\|\, q) \le \ln D$이고, $p(a) > 0$이면 등호이다. 용량의 판정의 (3)의 (iii)에 의해 $\operatorname{Cap}(W) = \ln D$이다.

**2.** 두 채널의 용량은 모두 $0$이므로 $\ln(1 + 1) = \ln 2$이다. 받은 글자가 $B_1$에 드는지 $B_2$에 드는지로 어느 채널을 골랐는지는 늘 알 수 있다. 저마다는 아무것도 전하지 못하는 두 채널이지만, 어느 쪽을 골랐는지로 한 비트를 전한다.
:::

:::exercise[두 번의 잡음이 늘 같은 채널]
$0 < e < 1$이라 하자. 글자를 두 개 보내는 동안 확률 $e$로 둘 다 뒤집히고 확률 $1 - e$로 둘 다 그대로 도착한다. 곧 $\mathbb{Z}_2^2$에서 $\mathbb{Z}_2^2$로의 채널 $V$를, $y = x$이면 $V(x, y) = 1 - e$, $y = x + 11$이면 $V(x, y) = e$, 나머지에서는 $0$으로 정한다.

1. 한 자리만 보면 $V$는 $\operatorname{BSC}_e$와 같다. 곧 $i = 1, 2$이고 $b \in \mathbb{Z}_2$일 때 $y_i = b$인 $y$에 걸친 $V(x, y)$의 합은 $\operatorname{BSC}_e(x_i, b)$임을 보여라.
2. $\operatorname{Cap}(V) = 2\ln 2 - \operatorname{h}(e)$임을 보여라.
3. $\operatorname{Cap}(V)$와 $\operatorname{Cap}((\operatorname{BSC}_e)^2)$을 견주어라. $e = \frac{1}{2}$이면 두 값은 얼마이고, 채널 $V$로 무엇을 틀림없이 전할 수 있는가?
:::

:::solution
**1.** $y$는 확률 $1 - e$로 $x$, 확률 $e$로 $x + 11$이고, $x + 11$의 $i$번째 글자는 $x_i + 1$이다. 따라서 $y_i = b$인 $y$에 걸친 합은 $b = x_i$이면 $1 - e$, $b \ne x_i$이면 $e$이다.

**2.** $x, x' \in \mathbb{Z}_2^2$이면 $V(x', y) = V(x, y + x + x')$이고, $y$를 $y + x + x'$으로 보내는 함수는 전단사이다. 그러므로 [[capacity-of-symmetric-channels|대칭 채널의 용량]]의 조건 (가)가 성립한다. $y$를 정하면 $V(x, y) \ne 0$인 $x$는 $y$와 $y + 11$이고 그 값의 합은 $1$이므로 (나)도 성립한다. $V$는 대칭이고, 각 행은 서로 다른 두 점에서 $1 - e$와 $e$이므로 [[entropy-of-a-finite-distribution|유한 확률분포의 엔트로피]]의 (1)과 [[binary-entropy-function|이진 엔트로피 함수]]의 (2)에 의해 엔트로피가 $\operatorname{h}(e)$이다. 대칭 채널의 용량의 (3)에 의해
$$
\begin{aligned}
\operatorname{Cap}(V) &= \ln 4 - \operatorname{h}(e) \\
&= 2\ln 2 - \operatorname{h}(e)
\end{aligned}
$$
이다.

**3.** [[capacity-of-product-channel|n번 쓰는 채널의 용량]]의 (5)와 대칭 채널의 용량의 (4)에 의해 $\operatorname{Cap}((\operatorname{BSC}_e)^2) = 2\ln 2 - 2\operatorname{h}(e)$이다. $0 < e < 1$이면 $\operatorname{h}(e) > 0$이므로 $\operatorname{Cap}(V)$가 $\operatorname{h}(e)$만큼 크다. 자리마다 보면 같은 채널이지만, 용량이 $n$배가 된다는 (5)는 자리마다 잡음이 따로 생기는 $W^n$에 관한 말이다.

$e = \frac{1}{2}$이면 $\operatorname{Cap}((\operatorname{BSC}_{1/2})^2) = 0$이고 $\operatorname{Cap}(V) = \ln 2$이다. 둘 다 뒤집혀도 $y_1 + y_2 = x_1 + x_2$이므로, 두 글자의 합 한 비트는 틀림없이 전해진다. 예를 들어 $00$과 $01$만 보내면 받은 두 글자의 합으로 보낸 것을 알 수 있다.
:::
