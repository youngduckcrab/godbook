---
written_by: Claude
status: reviewed
added: 2026-12-31
---

:::exercise[사이클 위의 무작위 덩어리 모형]
$n \ge 3$이고 $G$는 꼭짓점이 $n$개인 사이클 그래프이다. 모든 변에서 확률이 $p$이고($0 \le p < 1$) $q > 0$이다. $A = p + q(1 - p)$, $r = \dfrac{p}{A}$로 두자.

1. $Z_{G;p,q} = A^n + (q - 1)p^n$임을 보여라.
2. $x$와 $y$ 사이의 두 호의 변이 $k$개와 $n - k$개이면($1 \le k \le n - 1$)
   $$
   \begin{aligned}
   &\varphi_{G;p,q}(x \leftrightarrow y) \\
   &\quad = \frac{r^k + r^{n-k} + (q - 2)r^n}{1 + (q - 1)r^n}
   \end{aligned}
   $$
   임을 보여라.
3. 모든 상호작용이 $\beta \ge 0$이고 외부장이 $0$인 사이클 위의 이징 모형에서 $\langle \sigma_x\sigma_y \rangle$를 $t = \tanh\beta$로 나타내라.
:::

:::solution
**(1)** 열린 변이 $j$개이고 $j < n$이면 사이클에서 닫힌 변 $n - j$개를 지운 것이므로 덩어리는 $n - j$개이다. 모든 변이 열려 있으면 덩어리는 $1$개이다. 따라서
$$
\begin{aligned}
&Z_{G;p,q} \\
&= \sum_{j=0}^{n-1} C(n, j)\,p^j\bigl(q(1 - p)\bigr)^{n-j} \\
&\qquad + q\,p^n
\end{aligned}
$$
이다. 이항 정리에 의해 앞의 합은 $A^n - p^n$이므로 구하는 식이다.

**(2)** $x \leftrightarrow y$인 것은 두 호 가운데 적어도 하나의 변이 모두 열려 있을 때이다. 변이 $k$개인 호가 모두 열려 있고 다른 호는 그렇지 않은 배열에서는 열린 변의 개수가 $n$보다 작으므로 닫힌 변마다 $q(1 - p)$를 곱하면 되고, 가중치의 합은 $p^k(A^{n-k} - p^{n-k})$이다. 두 호를 바꾼 경우의 합은 $p^{n-k}(A^k - p^k)$이고, 모든 변이 열린 배열의 가중치는 $q\,p^n$이다. 셋을 더하면
$$
p^kA^{n-k} + p^{n-k}A^k + (q - 2)p^n
$$
이다. 이것을 (1)로 나누고 분자와 분모를 $A^n$으로 나누면 된다.

**(3)** [[edwards-sokal-coupling|에드워즈–소칼 결합]]의 (4)에 의해 $p = 1 - \exp(-2\beta)$, $q = 2$로 두면 $\langle \sigma_x\sigma_y \rangle = \varphi_{G;p,2}(x \leftrightarrow y)$이다. 이때 $A = p + 2(1 - p) = 1 + \exp(-2\beta)$이므로
$$
r = \frac{1 - \exp(-2\beta)}{1 + \exp(-2\beta)} = \tanh\beta = t
$$
이다. (2)에 $q = 2$를 넣으면
$$
\langle \sigma_x\sigma_y \rangle = \frac{t^k + t^{n-k}}{1 + t^n}
$$
이다.
:::

:::exercise[독립집합을 뽑는 메트로폴리스 연쇄]
꼭짓점이 $1, 2, 3$이고 변이 $\{1, 2\}$, $\{2, 3\}$인 그래프에서, 어느 변의 양 끝도 함께 갖지 않는 꼭짓점의 집합 전체를 $X$라 하자. $\lambda \ge 1$이고 $\mu(I)$는 $\lambda^{|I|}$에 비례한다. 제안 $Q$는 이렇게 한 걸음을 옮긴다. 꼭짓점 $v$를 균등하게 골라, $v$가 $I$에 있으면 빼고 없으면 넣는다. 그 결과가 $X$에 들지 않으면 $I$에 머문다.

1. $X$의 원소를 모두 적고 $\mu$를 구하라. $Q$가 메트로폴리스 연쇄의 제안이 될 조건을 만족함을 확인하라.
2. 이 제안과 목표 $\mu$의 메트로폴리스 연쇄 $P$의 $0$이 아닌 성분을 모두 구하고, $\lambda = 2$일 때의 값을 적어라.
3. $P^t(I, I')$이 $\mu(I')$으로 수렴함을 보여라.
4. $\lambda$가 커질 때 $\{2\}$에서 출발한 연쇄에 어떤 일이 생기는지 $P$와 $\mu$를 견주어 설명하라.
:::

:::solution
**(1)** $X = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 3\}\}$이고 가중치의 합은 $Z = 1 + 3\lambda + \lambda^2$이다. $\mu$의 값은 $\emptyset$에서 $\frac{1}{Z}$, 원소가 하나인 집합에서 $\frac{\lambda}{Z}$, $\{1, 3\}$에서 $\frac{\lambda^2}{Z}$이고 모두 양수이다.

$I \ne I'$일 때 $Q(I, I')$은 두 집합이 한 꼭짓점에서만 다르면 $\frac{1}{3}$이고 아니면 $0$이므로 $Q(I, I') = Q(I', I)$이다. 원소를 하나씩 빼면 어느 집합에서든 $\emptyset$으로 갈 수 있고, 거꾸로 $\emptyset$에서 하나씩 넣어 어느 집합으로든 갈 수 있다. 따라서 $Q$는 [[ergodic-and-regular-chains|에르고딕 연쇄]]이다.

**(2)** [[glauber-and-metropolis-chains|글라우버 연쇄와 메트로폴리스 연쇄]]의 정의에서, 원소를 넣을 때의 비 $\frac{\mu(I')}{\mu(I)}$은 $\lambda \ge 1$이므로 제안을 늘 받아들이고, 뺄 때의 비는 $\frac{1}{\lambda}$이다. $i$가 $1, 2, 3$ 가운데 하나이고 $j$가 $1$이나 $3$이면
$$
\begin{gathered}
P(\emptyset, \{i\}) = \tfrac{1}{3}, \qquad P(\{i\}, \emptyset) = \tfrac{1}{3\lambda}, \\
P(\{j\}, \{1, 3\}) = \tfrac{1}{3}, \\
P(\{1, 3\}, \{j\}) = \tfrac{1}{3\lambda}
\end{gathered}
$$
이고, 머무를 확률은
$$
\begin{gathered}
P(\emptyset, \emptyset) = 0, \\
P(\{j\}, \{j\}) = \tfrac{2}{3} - \tfrac{1}{3\lambda}, \\
P(\{2\}, \{2\}) = 1 - \tfrac{1}{3\lambda}, \\
P(\{1, 3\}, \{1, 3\}) = 1 - \tfrac{2}{3\lambda}
\end{gathered}
$$
이다. $\lambda = 2$이면 $Z = 11$이고 $\mu$의 값은 $\frac{1}{11}$, $\frac{2}{11}$(세 번), $\frac{4}{11}$이다. 빼는 확률은 모두 $\frac{1}{6}$이고 머무를 확률은 차례로 $0$, $\frac{1}{2}$, $\frac{5}{6}$, $\frac{2}{3}$이다.

**(3)** $P(\{2\}, \{2\}) = 1 - \frac{1}{3\lambda} > 0$이므로 글라우버 연쇄와 메트로폴리스 연쇄의 (3)에 의해 $P$는 정칙 연쇄이고 $P^t(I, I')$은 $\mu(I')$으로 수렴한다.

**(4)** $\{2\}$에서 나가는 길은 $\emptyset$으로 가는 것뿐이고 그 확률은 $\frac{1}{3\lambda}$이다. 처음 $t$걸음을 내내 $\{2\}$에 머무를 확률은 $\bigl(1 - \frac{1}{3\lambda}\bigr)^t$이고 [[bernoulli-inequality|베르누이 부등식]]에 의해 $1 - \frac{t}{3\lambda}$ 이상이다. 그런데 $\mu(\{2\}) = \frac{\lambda}{1 + 3\lambda + \lambda^2} < \frac{1}{\lambda}$이다. $\lambda$가 크면 $t \le \lambda$인 동안 $P^t(\{2\}, \{2\}) \ge \frac{2}{3}$이지만 극한값은 $\frac{1}{\lambda}$보다 작다. 분포로 수렴한다는 (3)은 모든 $\lambda$에서 옳지만, 가까워지는 데 필요한 걸음의 수는 $\lambda$와 함께 커진다.
:::

:::exercise[열린 변에 사이클이 없을 확률]
$G = G_{a,b}$는 상자 격자 그래프이고 $F$, $W$, $G^*$, $\omega^*$는 무작위 덩어리 모형의 쌍대성의 것이다. 배열 $\omega$의 열린 변의 개수를 $|\omega|$로 쓴다.

1. $k_W(\omega^*) = k(\omega) + |\omega| - |V| + 1$임을 보여라.
2. $\omega$의 열린 변 전체가 이루는 그래프가 숲인 것은 정확히 $\omega^*$에서 $F$의 모든 점이 $W$와 이어질 때임을 보여라.
3. $a = 2$, $b = 1$이고 $q = 1$일 때, 열린 변에 사이클이 없을 확률을 $\omega$의 쪽과 $\omega^*$의 쪽에서 따로 구하고 같음을 확인하라.
:::

:::solution
**(1)** $|\omega^*| = |E| - |\omega|$이므로 [[random-cluster-duality|무작위 덩어리 모형의 쌍대성]]의 (1)에 의해
$$
\begin{aligned}
&k_W(\omega^*) \\
&\quad = k(\omega) + |\omega| - |E| + |F|
\end{aligned}
$$
이다. [[even-edge-sets-in-a-box|상자의 짝수 변 집합과 면]]의 (1)의 (i)에 의해 $|F| - |E| = 1 - |V|$이다.

**(2)** 열린 변만 남긴 그래프의 꼭짓점은 $|V|$개, 변은 $|\omega|$개, 연결 성분은 $k(\omega)$개이다. [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해 이것이 숲인 것은 정확히 $|V| - |\omega| = k(\omega)$일 때이고, (1)에 의해 정확히 $k_W(\omega^*) = 1$일 때이다. $W \ne \emptyset$이므로 $k_W(\omega^*) - 1$은 $W$와 만나지 않는 덩어리의 개수이다. 이것이 $0$인 것은 정확히 $F$의 모든 점이 $W$의 점과 이어질 때이다.

**(3)** 변은 $7$개이다. $G$는 정사각형 두 개가 변 하나를 함께 쓰는 그래프이고, 그 변을 $m$이라 하자.

$\omega$의 쪽. $G$의 사이클은 두 정사각형의 둘레(변이 $4$개씩)와 바깥 둘레(변이 $6$개)이다. 두 정사각형 가운데 적어도 하나의 변이 모두 열려 있을 확률은 $2p^4 - p^7$이다. 둘 다 그렇지 않은데 바깥 둘레가 모두 열려 있는 것은 $m$만 닫혀 있을 때이고, 확률은 $p^6(1 - p)$이다. 따라서 사이클이 없을 확률은
$$
\begin{aligned}
&1 - (2p^4 - p^7) - (p^6 - p^7) \\
&\quad = 1 - 2p^4 - p^6 + 2p^7
\end{aligned}
$$
이다.

$\omega^*$의 쪽. $q = 1$이면 $\omega^*$의 변은 저마다 확률 $1 - p$로 독립으로 열린다. $F$의 두 점은 $m^*$로 이웃하고, 저마다 $W$로 가는 변이 셋씩 있다. $W$로 바로 가는 열린 변이 있을 확률은 점마다 $1 - p^3$이다. 두 점이 모두 $W$와 이어지는 것은 둘 다 그런 변이 있거나, 하나만 있고 $m^*$가 열려 있을 때이다. 확률은
$$
(1 - p^3)^2 + 2p^3(1 - p^3)(1 - p)
$$
이다. 펼치면
$$
\begin{aligned}
&1 - 2p^3 + p^6 \\
&\quad + 2p^3 - 2p^4 - 2p^6 + 2p^7 \\
&= 1 - 2p^4 - p^6 + 2p^7
\end{aligned}
$$
이므로 두 값이 같다.
:::

:::exercise[무엇을 고정하고 q를 키우는가]
$0 < r < 1$을 고정하고, $q \ge 1$마다 $p(q) = \dfrac{qr}{1 - r + qr}$로 둔다. $G$는 그래프, $W \subseteq V$이고 모든 변에서 확률은 같은 수이다.

1. $0 < p(q) < 1$이고 $\dfrac{p(q)}{p(q) + q(1 - p(q))} = r$임을 보여라.
2. $1 \le q' \le q$이면 모든 증가함수 $f$에서
   $$
   \varphi^W_{G;p(q'),q'}(f) \le \varphi^W_{G;p(q),q}(f)
   $$
   임을 증명하라.
3. 삼각형(꼭짓점이 셋인 완전그래프)에서 세 점이 모두 이어질 확률을, $r = \frac{1}{3}$을 고정한 경우와 $p = \frac{2}{3}$를 고정한 경우에 $q = 1, 2, 4$에 대하여 구하라. 두 경우의 변화가 반대인데도 무작위 덩어리 모형의 비교의 (2)와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**(1)** $D = 1 - r + qr > 0$이라 하면 $p(q) = \frac{qr}{D}$이고 $1 - p(q) = \frac{1 - r}{D}$이며 둘 다 양수이다. $p(q) + q(1 - p(q)) = \frac{qr + q(1 - r)}{D} = \frac{q}{D}$이므로 비는 $r$이다.

**(2)** $\mu_1 = \varphi^W_{G;p(q'),q'}$, $\mu_2 = \varphi^W_{G;p(q),q}$라 하자. (1)에 의해 두 함수의 값은 모두 양수이다. [[holley-inequality|홀리 부등식]]의 (2)의 한 자리 조건을 확인한다. $\omega \le \omega'$이고 $e = \{x, y\}$라 하자. [[random-cluster-model|무작위 덩어리 모형]]의 (2)와 (1)에 의해 $\mu_1$에서 $e$가 열릴 조건부 확률은 $\omega^{e-}$에서 $x$와 $y$가 $W$를 묶어 이어지면 $p(q')$이고 아니면 $r$이다. $\mu_2$에서는 $\omega'^{e-}$에서 이어지면 $p(q)$, 아니면 $r$이다.

$1 - p(q) = \frac{1 - r}{1 - r + qr}$는 $q$가 커지면 작아지므로 $p(q') \le p(q)$이다. 또 $p(1) = r$이므로 $r \le p(q)$이다. $\omega^{e-}$에서 이어지면 $\omega^{e-} \le \omega'^{e-}$이므로 $\omega'^{e-}$에서도 이어지고, 비교할 두 수는 $p(q')$과 $p(q)$이다. $\omega^{e-}$에서 이어지지 않으면 비교할 두 수는 $r$과, $r$ 또는 $p(q)$이다. 어느 경우에나 $\mu_1$의 수가 $\mu_2$의 수 이하이다. 따라서 홀리의 조건이 성립하고, 홀리 부등식의 (1)이 결론을 준다.

**(3)** 삼각형에서 세 점이 모두 이어지는 것은 열린 변이 $2$개 이상일 때이고, 이때 덩어리는 $1$개이다. $A = p + q(1 - p)$로 두면 $\frac{p}{A} = r$, $\frac{q(1 - p)}{A} = 1 - r$이다. 열린 변이 $0, 1, 2, 3$개인 배열의 가중치를 모두 더해 $A^3$으로 나눈 것은 차례로 $(1 - r)^3$, $3r(1 - r)^2$, $3r^2(1 - r)$, $q\,r^3$이다. 따라서 확률은
$$
\frac{3r^2(1 - r) + q\,r^3}{1 + (q - 1)r^3}
$$
이다. $r = \frac{1}{3}$이면 $\frac{6 + q}{26 + q}$이므로 $q = 1, 2, 4$에서
$$
\frac{7}{27}, \quad \frac{2}{7}, \quad \frac{1}{3}
$$
이고 커진다. $p = \frac{2}{3}$를 고정하면 $r = \frac{2}{2 + q}$이고, $q = 1, 2, 4$에서 $r$은 $\frac{2}{3}$, $\frac{1}{2}$, $\frac{1}{3}$이므로 확률은
$$
\frac{20}{27}, \quad \frac{5}{9}, \quad \frac{1}{3}
$$
이고 작아진다. $q = 4$, $r = \frac{1}{3}$이면 $p = \frac{2}{3}$이므로 마지막 값은 두 경우에 같다.

[[random-cluster-comparison|무작위 덩어리 모형의 비교]]의 (2)는 $p$를 그대로 두거나 줄이면서 $q$를 키울 때의 것이다. $r$을 고정하면 $q$와 함께 $p$도 커지므로 그 진술이 다루는 경우가 아니다. $q$를 키우면 덩어리를 잇는 변은 덜 열리고, $p$를 키우면 모든 변이 더 열린다. $r$을 고정하면 둘째 효과가 이긴다.
:::

:::exercise[색이 q개인 평면 격자의 경계 조건]
$q \ge 2$이고 $K > 0$이다. $n \ge 0$마다 평면 격자의 $\Lambda_{n+1}$을 꼭짓점 집합, 그 안의 변 전체를 변 집합으로 하는 그래프를 $G_n$이라 하고 $W_n = S_{n+1}$로 둔다. $G_n$ 위에서 모든 변의 상호작용이 $K$이고 $W_n$의 색을 $c$로 정한 포츠 모형에서 $s_0 = c$일 확률을 $\pi_n$이라 하자.

1. $p = 1 - \exp(-K)$이고 $r = \dfrac{p}{p + q(1 - p)}$이면
   $$
   \begin{aligned}
   \theta_{2,n+1}(r) &\le \frac{q\,\pi_n - 1}{q - 1} \\
   &\le \theta_{2,n+1}(p)
   \end{aligned}
   $$
   임을 증명하라.
2. $K \le \ln 2$이면 $\pi_n$이 $\frac{1}{q}$로 수렴함을 보여라.
3. $K > \ln(1 + q)$이면 모든 $n$에서
   $$
   \begin{aligned}
   \pi_n &\ge \frac{1}{q} + \Bigl(1 - \frac{1}{q}\Bigr) \\
   &\qquad \cdot \Bigl(1 - \frac{q}{\exp(K) - 1}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**(1)** [[edwards-sokal-coupling|에드워즈–소칼 결합]]의 (3)에 의해
$$
\begin{aligned}
\pi_n &= \frac{1}{q} \\
&\quad + \Bigl(1 - \frac{1}{q}\Bigr)\varphi^{W_n}_{G_n;p,q}(0 \leftrightarrow W_n)
\end{aligned}
$$
이다. 이것을 풀면 $\frac{q\pi_n - 1}{q - 1} = \varphi^{W_n}_{G_n;p,q}(0 \leftrightarrow W_n)$이다. $0 \leftrightarrow W_n$은 증가사건이므로 [[random-cluster-comparison|무작위 덩어리 모형의 비교]]의 (3)에 의해 이 확률은 $P_r(0 \leftrightarrow W_n)$ 이상이고 $P_p(0 \leftrightarrow W_n)$ 이하이다. $G_n$의 변은 $\Lambda_{n+1}$ 안의 변 전체이므로, [[bernoulli-percolation|베르누이 스며들기]]의 (3)에 의해 이 두 확률은 평면 격자에서 $0$이 $\Lambda_{n+1}$ 안에서 $S_{n+1}$과 이어질 확률 $\theta_{2,n+1}(r)$과 $\theta_{2,n+1}(p)$이다.

**(2)** $K \le \ln 2$이면 $p = 1 - \exp(-K) \le \frac{1}{2}$이다. [[harris-kesten-theorem|해리스–케스텐 정리]]의 (1)과 [[percolation-probability-and-critical-point|스며들 확률과 임계점]]의 (2)에 의해 $\theta_2(p) \le \theta_2\bigl(\frac{1}{2}\bigr) = 0$이고 $\theta_{2,n+1}(p)$는 $\theta_2(p) = 0$으로 수렴한다. $r \ge 0$이므로 (1)의 왼쪽은 $0$ 이상이다. 따라서 $\frac{q\pi_n - 1}{q - 1}$은 $0$으로, $\pi_n$은 $\frac{1}{q}$로 수렴한다.

**(3)** $p > 0$이고
$$
\begin{aligned}
\frac{1}{r} &= 1 + \frac{q(1 - p)}{p} \\
&= 1 + \frac{q}{\exp(K) - 1}
\end{aligned}
$$
이다. $K > \ln(1 + q)$이면 $\exp(K) - 1 > q$이므로 $\frac{1}{r} < 2$이고 $r > \frac{1}{2}$이다. 해리스–케스텐 정리의 (3)에 의해
$$
\begin{aligned}
\theta_{2,n+1}(r) &\ge \theta_2(r) \ge 2 - \frac{1}{r} \\
&= 1 - \frac{q}{\exp(K) - 1} > 0
\end{aligned}
$$
이다. (1)의 왼쪽 부등식에 넣어 $\pi_n$에 대하여 풀면 된다. 경계가 아무리 멀리 있어도 가운데의 색은 경계의 색 쪽으로 치우친다.
:::

:::exercise[퀴리–바이스 모형의 가장 큰 덩어리]
$G = (V, E)$는 그래프이고 $J_e \ge 0$이며 $p_e = 1 - \exp(-2J_e)$이다. 배열 $\omega$의 가장 큰 덩어리의 꼭짓점 개수를 $L(\omega)$로 쓰자.

1. $S = \sum_{x \in V} \sigma_x$이면 $\langle S^2 \rangle_{G;J,0}$은 덩어리마다 꼭짓점 개수의 제곱을 더한 수의 $\varphi_{G;p,2}$에 대한 기댓값과 같음을 증명하라.
2. $G$가 꼭짓점이 $n$개인 완전그래프이고 모든 변에서 $p = 1 - \exp\bigl(-\frac{2\beta}{n}\bigr)$이며 $q = 2$라 하자. $0 \le \beta \le 1$이고 $\delta > 0$이면 $L \ge \delta n$일 확률이 $n$이 $\infty$로 갈 때 $0$으로 수렴함을 증명하라.
3. 같은 모형에서 $\beta > 1$이고 $m = m_0(\beta)^2$이면, 충분히 큰 모든 $n$에서 $L \ge \frac{m}{2}n$일 확률이 $\frac{m}{4}$ 이상임을 증명하라.
:::

:::solution
**(1)** $S^2 = \sum_{x \in V}\sum_{y \in V} \sigma_x\sigma_y$이므로 [[edwards-sokal-coupling|에드워즈–소칼 결합]]의 (4)에 의해
$$
\langle S^2 \rangle_{G;J,0} = \sum_{x \in V}\sum_{y \in V} \varphi_{G;p,2}(x \leftrightarrow y)
$$
이다. 오른쪽은 $x \leftrightarrow y$인 순서쌍 $(x, y)$의 개수의 기댓값이다. 배열마다 그런 순서쌍은 두 점을 한 덩어리에서 고르는 것이므로, 그 개수는 덩어리마다 꼭짓점 개수의 제곱을 더한 수이다.

이 수를 $T(\omega)$라 하자. 가장 큰 덩어리의 몫만 남기거나, 제곱의 한 인수를 $L$로 올려 잡고 덩어리의 꼭짓점 개수를 모두 더하면 $|V|$임을 쓰면
$$
L^2 \le T \le L \cdot |V|
$$
이다. 이것을 $L$과 $T$의 부등식이라 부르자.

**(2)** [[curie-weiss-model|퀴리–바이스 모형]]의 (1)에 의해 상호작용이 모두 $\frac{\beta}{n}$이고 외부장이 $0$인 완전그래프 위의 이징 모형은 역온도 $\beta$, 외부장 $0$인 퀴리–바이스 모형이다. $S = M$이므로 (1)에 의해 $\frac{T}{n^2}$의 기댓값은 $a_n = \langle (M/n)^2 \rangle^{\mathrm{cw}}_{n;\beta,0}$이다. $\beta \le 1$이고 $h = 0$이면 $\mathcal{M}(\beta, 0) = \{0\}$이므로 [[curie-weiss-concentration|평균 스핀의 집중]]의 (2)를 $f(s) = s^2$에 써서 $a_n$이 $0$으로 수렴함을 안다. $L \ge \delta n$이면 $L$과 $T$의 부등식에 의해 $\frac{T}{n^2} \ge \delta^2$이다. $\frac{T}{n^2} \ge 0$이므로 기댓값 $a_n$은 $\delta^2$에 $L \ge \delta n$일 확률을 곱한 수 이상이다. 곧 그 확률은 $\frac{a_n}{\delta^2}$ 이하이고 $0$으로 수렴한다.

**(3)** $\beta > 1$이면 평균 스핀의 집중의 (3)에 의해 $a_n$은 $m$으로 수렴하고 $0 < m < 1$이다. $L$과 $T$의 부등식에 의해 $\frac{L}{n} \ge \frac{T}{n^2}$이므로 $\frac{L}{n}$의 기댓값은 $a_n$ 이상이고, 충분히 큰 모든 $n$에서 $\frac{3m}{4}$ 이상이다. $L \ge \frac{m}{2}n$일 확률을 $u$라 하자. $\frac{L}{n} \le 1$이므로 $\frac{L}{n}$의 기댓값은 $u + \frac{m}{2}$ 이하이다. 따라서 $u \ge \frac{3m}{4} - \frac{m}{2} = \frac{m}{4}$이다.

스핀의 분포가 두 봉우리로 갈라지는 역온도에서, 꼭짓점의 일정한 비율을 갖는 덩어리가 나타난다.
:::

:::exercise[사이클 위에서 평균 스핀이 줄어드는 빠르기]
$n \ge 3$이고 $G$는 꼭짓점이 $n$개인 사이클 그래프이다. 모든 상호작용이 $\beta > 0$이고 외부장이 $0$인 이징 모형의 분포를 $\mu$, 글라우버 연쇄를 $P$라 하자. $M(\sigma) = \sum_x \sigma_x$이고
$$
\gamma = 1 - \frac{1 - \tanh 2\beta}{n}
$$
로 둔다.

1. 모든 배열 $\sigma$에서 $\sum_\tau P(\sigma, \tau)M(\tau) = \gamma\,M(\sigma)$임을 증명하라.
2. 스핀이 모두 $1$인 배열을 $\mathbf{1}$이라 하자. $0$ 이상인 모든 정수 $t$에 대하여
   $$
   |P^t(\mathbf{1}, B) - \mu(B)| \ge \frac{\gamma^t}{2}
   $$
   인 $B \subseteq \{-1, 1\}^V$가 있음을 증명하라.
3. 고온에서 빠르게 섞이는 글라우버 연쇄의 정리를 이 모형에 쓸 수 있는 $\beta$를 구하고, 그 정리의 $\rho$와 $\gamma$를 견주어라. 그 정리를 쓸 수 없는 $\beta$에서 (1)은 무엇을 말해 주는가?
:::

:::solution
**(1)** 꼭짓점 $x$의 두 이웃의 스핀을 $s$, $s'$이라 하면 $b_x(\sigma) = \beta(s + s')$은 $2\beta$, $0$, $-2\beta$ 가운데 하나이고, $\tanh$가 홀함수이므로 어느 경우에나
$$
\tanh b_x(\sigma) = \frac{s + s'}{2}\tanh 2\beta
$$
이다. [[glauber-and-metropolis-chains|글라우버 연쇄와 메트로폴리스 연쇄]]의 정의에서 $x$를 골랐을 때 새 스핀의 기댓값은 $a_x(\sigma) - (1 - a_x(\sigma)) = \tanh b_x(\sigma)$이고 다른 스핀은 그대로이다. 따라서
$$
\begin{aligned}
&\sum_\tau P(\sigma, \tau)M(\tau) \\
&= M(\sigma) + \frac{1}{n}\sum_{x \in V}\bigl(\tanh b_x(\sigma) - \sigma_x\bigr)
\end{aligned}
$$
이다. 꼭짓점마다 두 이웃의 스핀의 합을 모두 더하면 스핀 하나가 두 번씩 나오므로 $\sum_x \tanh b_x(\sigma) = M(\sigma)\tanh 2\beta$이다. 그러므로 오른쪽은
$$
M(\sigma)\Bigl(1 - \frac{1 - \tanh 2\beta}{n}\Bigr) = \gamma\,M(\sigma)
$$
이다.

**(2)** (1)을 $t$번 쓰면 $\sum_\tau P^t(\mathbf{1}, \tau)M(\tau) = \gamma^t M(\mathbf{1}) = n\gamma^t$이다. [[ising-model-on-a-finite-graph|유한 그래프 위의 이징 모형]]의 (1)에 의해 외부장이 $0$이면 $\sum_\tau \mu(\tau)M(\tau) = 0$이다. $\nu(\tau) = P^t(\mathbf{1}, \tau) - \mu(\tau)$로 두면
$$
\sum_\tau \nu(\tau)M(\tau) = n\gamma^t
$$
이다. $\nu(\tau) \ge 0$인 $\tau$ 전체의 집합을 $B$라 하고 $\nu$의 $B$ 위의 합을 $D$라 하자. $\nu$의 값을 모두 더하면 $1 - 1 = 0$이므로 $B$ 밖의 합은 $-D$이고 $\sum_\tau |\nu(\tau)| = 2D$이다. $|M| \le n$이므로 $n\gamma^t \le 2nD$이고, $D = P^t(\mathbf{1}, B) - \mu(B) \ge \frac{\gamma^t}{2}$이다.

**(3)** 꼭짓점마다 이웃이 둘이므로 [[glauber-rapid-mixing|고온에서 빠르게 섞이는 글라우버 연쇄]]의 $\alpha$는 $2\tanh\beta$이다. 정리를 쓸 수 있는 것은 $\alpha < 1$일 때, 곧 $\tanh\beta < \frac{1}{2}$일 때이고, 이것은 $\beta < \operatorname{artanh}\frac{1}{2} = \frac{1}{2}\ln 3$이라는 말이다. $u = \tanh\beta$이면
$$
\begin{aligned}
\tanh 2\beta &= \frac{2u}{1 + u^2} \\
&< 2u = \alpha
\end{aligned}
$$
이므로 $\gamma < \rho = 1 - \frac{1 - \alpha}{n}$이다. 정리는 모든 사건의 오차가 $n\rho^t$ 이하라고 하고, (2)는 어떤 사건의 오차가 $\frac{1}{2}\gamma^t$ 이상이라고 하므로 두 결과는 맞는다.

$\beta \ge \frac{1}{2}\ln 3$이면 정리의 가정이 성립하지 않는다. 그래도 $\tanh 2\beta < 1$이므로 $0 < \gamma < 1$이고, (1)에 의해 어느 배열 $\sigma$에서 출발하든 시각 $t$의 $M$의 기댓값 $\gamma^tM(\sigma)$는
$$
\begin{aligned}
&|\gamma^tM(\sigma)| \le n\gamma^t \\
&\ \le n\exp\Bigl(-\frac{(1 - \tanh 2\beta)\,t}{n}\Bigr)
\end{aligned}
$$
를 만족하며 줄어든다. $\alpha \ge 1$이라는 것은 정리의 증명이 멈춘다는 뜻이지, 평균 스핀이 천천히 줄어든다는 뜻이 아니다. 다만 (1)은 $M$의 기댓값만 말하므로 모든 사건의 확률이 빠르게 수렴한다는 증명은 되지 않는다.
:::
