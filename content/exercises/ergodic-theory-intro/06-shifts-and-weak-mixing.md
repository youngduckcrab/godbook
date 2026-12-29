---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[두 상태 마르코프 시프트의 상관]
$S = \{1, 2\}$이고
$$
w = \begin{pmatrix} \tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix}, \qquad
P = \begin{pmatrix} \tfrac{3}{4} & \tfrac{1}{4} \\[2pt] \tfrac{1}{2} & \tfrac{1}{2} \end{pmatrix}
$$
이라 하자. $\mu = \mu_{w,P}$이다.

1. $wP = w$임을 확인하고, $0$ 이상인 모든 정수 $k$에서
   $$
   \begin{aligned}
   P^k = {}&\begin{pmatrix} \tfrac{2}{3} & \tfrac{1}{3} \\[2pt] \tfrac{2}{3} & \tfrac{1}{3} \end{pmatrix} \\
   &+ \frac{1}{4^k} \begin{pmatrix} \tfrac{1}{3} & -\tfrac{1}{3} \\[2pt] -\tfrac{2}{3} & \tfrac{2}{3} \end{pmatrix}
   \end{aligned}
   $$
   임을 보여라.
2. 자연수 $k$에서 $\mu([1] \cap \operatorname{shift}^{-k}([1]))$을 구하고, 이 수와 $\mu([1])^2$의 차가 $\tfrac{1}{1000}$보다 작은 가장 작은 $k$를 구하여라.
3. $[2]$ 위의 귀환 시각의 평균을 구하여라. 또 $\mu$-거의 모든 $x$에서 낱말 $12$가 나오는 자리의 비율의 극한과 낱말 $21$이 나오는 자리의 비율의 극한을 구하여라.
:::

:::solution
**1.** $\tfrac{2}{3} \cdot \tfrac{3}{4} + \tfrac{1}{3} \cdot \tfrac{1}{2} = \tfrac{2}{3}$, $\tfrac{2}{3} \cdot \tfrac{1}{4} + \tfrac{1}{3} \cdot \tfrac{1}{2} = \tfrac{1}{3}$이므로 $wP = w$이다.

식의 두 행렬을 차례로 $W$, $V$라 하자. $k = 0$이면 $W + V = I_2$이다. $W$의 두 행은 $w$이므로 $WP = W$이고,
$$
\begin{aligned}
\bigl(\tfrac{1}{3},\ -\tfrac{1}{3}\bigr) P &= \bigl(\tfrac{1}{4} - \tfrac{1}{6},\ \tfrac{1}{12} - \tfrac{1}{6}\bigr) \\
&= \tfrac{1}{4}\bigl(\tfrac{1}{3},\ -\tfrac{1}{3}\bigr)
\end{aligned}
$$
이다. $V$의 둘째 행은 첫째 행의 $-2$배이므로 $VP = \tfrac{1}{4} V$이다. 따라서 $P^k = W + 4^{-k} V$이면 $P^{k+1} = W + 4^{-(k+1)} V$이고, 귀납법으로 식이 성립한다.

**2.** $P > O$이므로 $P$는 정칙 연쇄이다. [[markov-shift-ergodicity|마르코프 시프트가 에르고딕일 때와 섞임일 때]]의 (1)을 두 낱말이 모두 $1$이고 $n = 1$인 경우에 쓰면
$$
\begin{aligned}
&\mu([1] \cap \operatorname{shift}^{-k}([1])) \\
&\quad = \tfrac{2}{3} (P^k)_{1,1} = \frac{4}{9} + \frac{2}{9 \cdot 4^k}
\end{aligned}
$$
이다. $\mu([1])^2 = \tfrac{4}{9}$이므로 차는 $\dfrac{2}{9 \cdot 4^k}$이고, 이것이 $\tfrac{1}{1000}$보다 작은 것은 $4^k > \tfrac{2000}{9}$, 곧 $4^k \ge 223$일 때이다. $4^3 = 64$, $4^4 = 256$이므로 가장 작은 $k$는 $4$이다.

**3.** 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)에 의해 에르고딕 연쇄이다. 마르코프 시프트가 에르고딕일 때와 섞임일 때의 (4)의 (i)에 의해 귀환 시각의 평균은 $\dfrac{1}{w_2} = 3$이다. 그 (ii)에 의해 두 비율의 극한은 $w_1 P_{1,2} = \tfrac{2}{3} \cdot \tfrac{1}{4} = \tfrac{1}{6}$과 $w_2 P_{2,1} = \tfrac{1}{3} \cdot \tfrac{1}{2} = \tfrac{1}{6}$이다. 두 값이 같은 것은 $1$에서 $2$로 넘어가는 자리와 $2$에서 $1$로 넘어가는 자리가 번갈아 나온다는 것과 맞는다.
:::

:::exercise[기댓값은 커지지만 재산은 사라지는 내기]
$S = \{1, 2\}$, $\rho(1) = \rho(2) = \tfrac{1}{2}$이다. 재산 $1$로 시작해 $i$번째 판에서 $x_i = 1$이면 건 돈이 $\tfrac{3}{2}$배, $x_i = 2$이면 $\tfrac{3}{5}$배가 된다.

1. 판마다 재산을 모두 건다. $n$번째 판을 마친 뒤의 재산을 $W_n(x)$라 하자. $\displaystyle\int W_n\,d\mu_\rho$를 구하고, $n$이 커질 때 한없이 커짐을 보여라.
2. 그런데도 $\mu_\rho$-거의 모든 $x$에서 $W_n(x)$가 $0$으로 수렴함을 보여라.
3. 판마다 그때의 재산의 $\tfrac{1}{3}$만 걸고 나머지는 그대로 둔다. $\mu_\rho$-거의 모든 $x$에서 재산이 한없이 커짐을 보여라.
:::

:::solution
**1.** $c(1) = \tfrac{3}{2}$, $c(2) = \tfrac{3}{5}$로 두면 $W_n(x) = c(x_1) \cdots c(x_n)$이고, 이것은 앞 $n$자리의 함수이다. [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (4)의 (iii)에 의해
$$
\begin{aligned}
\int W_n\,d\mu_\rho &= \sum_{u \in S^n} \frac{c(u_1) \cdots c(u_n)}{2^n} \\
&= \Bigl(\frac{c(1) + c(2)}{2}\Bigr)^n \\
&= \Bigl(\frac{21}{20}\Bigr)^n
\end{aligned}
$$
이다. 이 수열은 순증가하고, [[geometric-sequence-limit|등비수열의 극한]]의 (3)에 의해 유계가 아니므로 한없이 커진다.

**2.** $F(a) = \ln c(a)$로 두면 $\dfrac{1}{n} \ln W_n(x) = \overline{F}_n(x)$이다. $S$는 유한집합이므로 $F$의 기댓값이 있고
$$
\begin{aligned}
e = \mathbb{E}(F) &= \tfrac{1}{2} \ln\bigl(\tfrac{3}{2} \cdot \tfrac{3}{5}\bigr) \\
&= \tfrac{1}{2} \ln \tfrac{9}{10} < 0
\end{aligned}
$$
이다. [[strong-law-of-large-numbers|큰 수의 강법칙]]의 (2)에 의해 $\mu_\rho$-거의 모든 $x$에서 $\dfrac{1}{n} \ln W_n(x)$는 $e$로 수렴한다. 그런 $x$에서는 충분히 큰 모든 $n$에서 $\dfrac{1}{n} \ln W_n(x) < \dfrac{e}{2}$이므로
$$
0 < W_n(x) < \exp\Bigl(\frac{e}{2}\Bigr)^n
$$
이고, $0 < \exp(e/2) < 1$이므로 오른쪽은 $0$으로 수렴한다.

**3.** 한 판을 마치면 재산은 $\tfrac{2}{3} + \tfrac{1}{3} c(x_i)$배가 된다. $x_i = 1$이면 $\tfrac{7}{6}$배, $x_i = 2$이면 $\tfrac{13}{15}$배이다. 이 배수의 로그를 $F$로 두면
$$
\begin{aligned}
e = \mathbb{E}(F) &= \tfrac{1}{2} \ln\bigl(\tfrac{7}{6} \cdot \tfrac{13}{15}\bigr) \\
&= \tfrac{1}{2} \ln \tfrac{91}{90} > 0
\end{aligned}
$$
이다. 큰 수의 강법칙의 (2)에 의해 $\mu_\rho$-거의 모든 $x$에서, 충분히 큰 모든 $n$에서 재산은 $\exp(e/2)^n$보다 크다. $\exp(e/2) > 1$이므로 재산은 한없이 커진다.
:::

:::exercise[밀도 0 인 집합 밖에서 수렴하는 두 수열의 곱]
$(x_n)$과 $(y_n)$은 유계인 실수열이고 $L$, $M$은 실수이다.

1. 밀도가 $0$인 $J, J' \subseteq \mathbb{N}$이 있어 $(x_n)$은 $J$ 밖에서 $L$로, $(y_n)$은 $J'$ 밖에서 $M$으로 수렴한다고 하자. $\dfrac{1}{n} \sum_{k=1}^{n} x_k y_k$가 $LM$으로 수렴함을 보여라.
2. 1의 가정을 "$\dfrac{1}{n} \sum_{k=1}^{n} x_k$는 $L$로, $\dfrac{1}{n} \sum_{k=1}^{n} y_k$는 $M$으로 수렴한다"로 바꾸면 결론이 거짓일 수 있음을 보여라.
3. $T$가 집합대수 확률공간 $(X, \mathcal{A}, \mu)$의 약한 섞임인 보측변환이고 $A, B \in \mathcal{A}$이면
   $$
   \frac{1}{n} \sum_{k=0}^{n-1} \mu(A \cap T^{-k}(B))^3
   $$
   이 $\mu(A)^3 \mu(B)^3$으로 수렴함을 보여라.
:::

:::solution
**1.** 모든 $n$에서 $|x_n| \le R$이고 $|y_n| \le R$인 양의 실수 $R$를 잡는다. 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이고 $n \notin J \cup J'$인 모든 $n$에서 $|x_n - L| \le \varepsilon$이고 $|y_n - M| \le \varepsilon$이다. 그런 $n$에서
$$
\begin{aligned}
&|x_n y_n - LM| \\
&\quad \le |x_n|\,|y_n - M| + |M|\,|x_n - L| \\
&\quad \le (R + |M|)\,\varepsilon
\end{aligned}
$$
이다. $\varepsilon$은 아무 양수이므로 $(x_n y_n)$은 $J \cup J'$ 밖에서 $LM$으로 수렴한다. [[zero-density-lemma|밀도 0 보조정리]]의 (1)의 (ii)에 의해 $J \cup J'$의 밀도는 $0$이다. $(x_n y_n)$은 유계이므로 그 항목의 (3)에서 (d)이면 (c)이고, 평균은 $LM$으로 수렴한다.

**2.** $x_n = y_n = (-1)^n$으로 두면 처음 $n$개의 합은 $0$이거나 $-1$이므로 두 평균은 $0$으로 수렴한다. 그러나 $x_n y_n = 1$이므로 곱의 평균은 $1$이고 $0 \cdot 0$이 아니다.

**3.** $x_k = \mu(A \cap T^{-k}(B))$, $L = \mu(A)\,\mu(B)$로 둔다. [[weakly-mixing-map|약한 섞임 보측변환]]의 (1)에서 (a)이면 (d)이므로, 밀도가 $0$인 $J$가 있어 $(x_k)_{k \ge 1}$은 $J$ 밖에서 $L$로 수렴한다. 1의 풀이에 의해 $(x_k^2)_{k \ge 1}$은 $J$ 밖에서 $L^2$으로 수렴하고, 다시 1을 $(x_k^2)$과 $(x_k)$에 쓰면 $\dfrac{1}{n} \sum_{k=1}^{n} x_k^3$은 $L^3$으로 수렴한다. 밀도 0 보조정리의 (5)에 의해 번호를 $0$부터 $n - 1$까지로 바꾸어도 극한은 같다.
:::

:::exercise[유한집합 위의 약한 섞임]
$X$가 공집합이 아닌 유한집합이고, 함수 $m : X \to \mathbb{R}$의 값이 모두 $0$ 이상이고 합이 $1$이며 $P(A) = \sum_{x \in A} m(x)$라 하자. $T$는 $(X, \mathscr{P}(X), P)$의 보측변환이다.

1. $T$가 약한 섞임인 것은 정확히 $m(z) = 1$인 $z \in X$가 있을 때임을 보여라.
2. 이 확률공간에서는 섞임과 약한 섞임이 같은 말이지만 에르고딕과 약한 섞임은 같은 말이 아님을 보여라.
:::

:::solution
**1.** $m(z) = 1$인 $z$가 있으면 나머지 점에서 $m$의 값은 $0$이므로 모든 부분집합의 확률이 $0$이거나 $1$이다. [[weakly-mixing-map|약한 섞임 보측변환]]의 (6)에 의해 $T$는 약한 섞임이다.

거꾸로 $T$가 약한 섞임이라 하고 $Y = \{x \in X : m(x) > 0\}$으로 둔다. 약한 섞임 보측변환의 (2)의 (ii)에 의해 $T$는 에르고딕이므로, [[ergodic-map-examples|에르고딕인 보측변환과 아닌 보측변환]]의 (1)의 (ii)에 의해 $Y$는 어떤 점 $y$의 궤도이다. $y \in Y$이므로 그 항목의 (1)의 (i)에 의해 $T^d(y) = y$인 자연수 $d$가 있다. $Y$의 점은 모두 $T^k(y)$($k \ge 0$)의 꼴이고 $T^d(T^k(y)) = T^k(T^d(y)) = T^k(y)$이므로, $T^d$은 $Y$의 모든 점을 제자리에 둔다.

약한 섞임 보측변환의 (3)의 (i)에 의해 $T^d$은 에르고딕이다. 에르고딕인 보측변환과 아닌 보측변환의 (1)의 (ii)를 $T^d$에 쓰면 $Y$는 $T^d$에 의한 어떤 점 $z$의 궤도이다. $z \in Y$이고 $T^d(z) = z$이므로 $Y = \{z\}$이다. $Y$ 밖에서 $m$의 값은 $0$이고 합은 $1$이므로 $m(z) = 1$이다.

**2.** 섞임이면 약한 섞임 보측변환의 (2)의 (i)에 의해 약한 섞임이다. 거꾸로 약한 섞임이면 1에 의해 모든 부분집합의 확률이 $0$이거나 $1$이고, [[mixing-map|섞임 보측변환]]의 (6)에 의해 섞임이다.

$X = \{1, 2\}$, $m(1) = m(2) = \tfrac{1}{2}$, $T(1) = 2$, $T(2) = 1$이면 $X$는 한 점의 궤도이므로 $T$는 에르고딕이다. 그러나 $m$의 값이 $1$인 점이 없으므로 1에 의해 약한 섞임이 아니다.
:::

:::exercise[2배 사상과 무리수 회전의 곱]
$\alpha$는 무리수이고 $T = T_2 \times R_\alpha$는 $([0, 1) \times [0, 1), \mathcal{I} \otimes \mathcal{I}, \lambda \times \lambda)$의 보측변환이다. $A = [0, \tfrac{1}{2})$, $D = A \times A$라 하자.

1. $T$가 에르고딕이지만 약한 섞임이 아님을 보여라.
2. $n$이 커질 때 다음 수의 극한을 구하여라.
   $$
   \begin{aligned}
   \frac{1}{n} \sum_{k=0}^{n-1} \Bigl| &(\lambda \times \lambda)(D \cap T^{-k}(D)) \\
   &- \frac{1}{16} \Bigr|
   \end{aligned}
   $$
3. $\lambda \times \lambda$-거의 모든 $(x, y)$에서, $0 \le k < n$이고 $T_2^k(x)$와 $R_\alpha^k(y)$가 모두 $A$에 드는 정수 $k$의 비율의 극한을 구하여라.
:::

:::solution
**1.** [[multiplication-by-b-is-mixing|b배 사상은 섞임]]의 (3)에 의해 $T_2$는 섞임이고, [[weakly-mixing-map|약한 섞임 보측변환]]의 (2)의 (i)에 의해 약한 섞임이다. $R_\alpha$는 [[ergodicity-of-circle-rotation|회전의 에르고딕성]]의 (3)에 의해 에르고딕이다. [[weak-mixing-by-products|곱으로 판정하는 약한 섞임]]의 (1)에서 (a)이면 (c)이므로 $T$는 에르고딕이다.

[[rotation-is-not-weakly-mixing|회전은 약한 섞임이 아니다]]의 (3)에 의해 $R_\alpha$는 약한 섞임이 아니다. 따라서 곱으로 판정하는 약한 섞임의 (2)의 (i)에 의해 $T$도 약한 섞임이 아니다.

**2.** $s_k = \lambda(A \cap R_\alpha^{-k}(A))$로 쓴다. $k \ge 1$이면 b배 사상은 섞임의 (1)에서 $m = 1$로 두어 $\lambda(A \cap T_2^{-k}(A)) = \tfrac{1}{4}$이다. [[product-of-set-algebra-probabilities|두 집합대수 확률공간의 곱]]의 (4)의 (ii)에 의해 $k \ge 1$에서
$$
(\lambda \times \lambda)(D \cap T^{-k}(D)) = \frac{s_k}{4}
$$
이고, $\bigl|\tfrac{s_k}{4} - \tfrac{1}{16}\bigr| = \tfrac{1}{4}\bigl|s_k - \tfrac{1}{4}\bigr|$이다. $k = 0$인 항은 극한에 영향을 주지 않으므로, 회전은 약한 섞임이 아니다의 (1)에 의해 극한은 $\tfrac{1}{4} \cdot \tfrac{1}{8} = \tfrac{1}{32}$이다.

**3.** 묻는 비율은 $T$에 대한 $D$의 방문 비율이다. $T$는 에르고딕이므로 [[time-average-equals-space-average|에르고딕이면 시간 평균은 공간 평균]]의 (1)의 (b)에 의해 $\lambda \times \lambda$-거의 모든 $(x, y)$에서 극한은 $(\lambda \times \lambda)(D) = \tfrac{1}{4}$이다.
:::

:::exercise[가운데를 하나 걸러 지나는 시프트의 반복]
$S = \{1, 2, 3\}$이고
$$
\begin{gathered}
w = \begin{pmatrix} \tfrac{1}{4} & \tfrac{1}{2} & \tfrac{1}{4} \end{pmatrix}, \\
P = \begin{pmatrix} 0 & 1 & 0 \\[2pt] \tfrac{1}{2} & 0 & \tfrac{1}{2} \\[2pt] 0 & 1 & 0 \end{pmatrix}
\end{gathered}
$$
이라 하자. $\mu = \mu_{w,P}$이고 $m$은 자연수이다.

1. $wP = w$이고 $P^3 = P$이며 $\tfrac{1}{2}(P + P^2)$의 모든 행이 $w$임을 확인하여라.
2. $\operatorname{shift}$는 에르고딕이지만 섞임이 아님을 보여라.
3. $\operatorname{shift}^m$이 $(S^{\mathbb{N}}, \mathcal{C}_S, \mu)$에서 에르고딕인 것은 정확히 $m$이 홀수일 때임을 보여라.
:::

:::solution
**1.** $wP = \bigl(\tfrac{1}{4},\ \tfrac{1}{4} + \tfrac{1}{4},\ \tfrac{1}{4}\bigr) = w$이다. 또
$$
P^2 = \begin{pmatrix} \tfrac{1}{2} & 0 & \tfrac{1}{2} \\[2pt] 0 & 1 & 0 \\[2pt] \tfrac{1}{2} & 0 & \tfrac{1}{2} \end{pmatrix}
$$
이고 $P^3 = P^2 P$의 행은 차례로 $(0, 1, 0)$, $(\tfrac{1}{2}, 0, \tfrac{1}{2})$, $(0, 1, 0)$이므로 $P^3 = P$이다. $P + P^2$의 행은 모두 $(\tfrac{1}{2}, 1, \tfrac{1}{2})$이고, 그 절반은 $w$이다. $P^3 = P$이므로 자연수 $k$가 홀수이면 $P^k = P$, 짝수이면 $P^k = P^2$이다.

**2.** 모든 $i$, $j$에서 $P$와 $P^2$ 가운데 하나의 $(i, j)$ 성분이 양수이므로 $P$는 에르고딕 연쇄이다. 자연수 $k$마다 $P^k$은 $P$이거나 $P^2$이고 둘 다 $0$인 성분이 있으므로 $P$는 정칙 연쇄가 아니다. $w > O$이므로 [[markov-shift-ergodicity|마르코프 시프트가 에르고딕일 때와 섞임일 때]]의 (2)와 (3)에 의해 $\operatorname{shift}$는 에르고딕이지만 섞임이 아니다.

**3.** *$m$이 짝수일 때.* 그 항목의 (1)에 의해 모든 자연수 $k$에서
$$
\begin{aligned}
&\mu([2] \cap \operatorname{shift}^{-mk}([2])) \\
&\quad = w_2 (P^{mk})_{2,2} = \tfrac{1}{2}
\end{aligned}
$$
이다. $\operatorname{shift}^m$에 대한 이 상관들의 평균은 $\tfrac{1}{2}$로 수렴하고 $\mu([2])^2 = \tfrac{1}{4}$과 다르므로 $\operatorname{shift}^m$은 에르고딕이 아니다.

*$m$이 홀수일 때.* 길이가 $1$ 이상인 낱말의 기둥집합 전체의 집합을 $\mathcal{G}$라 하자. [[probability-on-infinite-sequences|무한 열의 공간 위의 확률]]의 (1)에 의해 $\mathcal{C}_S$의 모든 원소는 $\mathcal{G}$의 서로소인 유한 개의 원소의 합집합이다. $[u], [v] \in \mathcal{G}$이고 $u$의 길이가 $n$이라 하자. $mk \ge n$이면
$$
\begin{aligned}
&\mu([u] \cap \operatorname{shift}^{-mk}([v])) \\
&\quad = \mu([u])\,(P^{mk - n + 1})_{u_n, v_1}\,\frac{\mu([v])}{w_{v_1}}
\end{aligned}
$$
이다. $m$이 홀수이므로 $k$가 $1$ 커질 때마다 지수 $mk - n + 1$의 홀짝이 바뀐다. 지수는 $1$ 이상이므로 $P^{mk - n + 1}$은 $P$와 $P^2$이 번갈아 나오고, $(P^{mk-n+1})_{u_n, v_1}$의 평균은 1에 의해 $w_{v_1}$로 수렴한다. $mk < n$인 유한 개의 $k$는 평균의 극한을 바꾸지 않는다. 따라서 상관의 평균은 $\mu([u])\,\mu([v])$로 수렴하고, [[ergodic-map|에르고딕 보측변환]]의 (3)에 의해 $\operatorname{shift}^m$은 에르고딕이다.
:::

:::exercise[대칭이어도 평균이 수렴하지 않는 분포]
$S = \mathbb{N}$이고, 자연수 $j$마다
$$
\begin{gathered}
F(2j - 1) = 2^j, \quad F(2j) = -2^j, \\
\rho(2j - 1) = \rho(2j) = 2^{-j-1}
\end{gathered}
$$
이라 하자. $\overline{F}_n(x) = \tfrac{1}{n}\bigl(F(x_1) + \cdots + F(x_n)\bigr)$이다.

1. $(S, \rho)$가 이산 확률공간이고 $F$의 기댓값이 없음을 보여라. 또 모든 자연수 $i$에서 $\rho(\{a \in S : |F(a)| \ge i\}) \ge \dfrac{1}{i}$임을 보여라.
2. $\mu_\rho$-거의 모든 $x$에서 $|F(x_n)| \ge n$인 자연수 $n$이 무한히 많음을 보여라.
3. $\mu_\rho$-거의 모든 $x$에서 $\overline{F}_n(x)$가 어떤 실수로도 수렴하지 않음을 보여라.
:::

:::solution
**1.** $\rho$의 값의 합은 $\sum_{j=1}^{\infty} 2 \cdot 2^{-j-1} = \sum_{j=1}^{\infty} 2^{-j} = 1$이다. $|F(a)|\,\rho(a)$의 합은 $\sum_{j=1}^{\infty} 2 \cdot 2^j \cdot 2^{-j-1} = \sum_{j=1}^{\infty} 1 = \infty$이므로 [[expectation|기댓값]]의 정의에 의해 $F$의 기댓값은 없다.

$l$이 자연수이면 $\rho(\{|F| \ge 2^l\}) = \sum_{j=l}^{\infty} 2^{-j} = 2^{1-l}$이다. 자연수 $i$에 대하여 $2^l \ge i$인 가장 작은 자연수 $l$을 잡는다. $l = 1$이면 확률은 $1$이다. $l \ge 2$이면 $2^{l-1} < i$이므로 $\rho(\{|F| \ge i\}) \ge 2^{1-l} > \dfrac{1}{i}$이다.

**2.** $M \le N$인 자연수 $M$, $N$에 대하여
$$
\begin{aligned}
C_{M,N} = \{x : {}&M \le i \le N\text{인 모든} \\
&i\text{에서 } |F(x_i)| < i\}
\end{aligned}
$$
로 둔다. 이것은 앞 $N$자리로 정해진다. [[stationary-measure-on-sequences|무한 열 위의 정상인 확률과 시프트]]의 (3)에서 낱말의 확률은 글자의 확률의 곱이므로, 끝 글자부터 차례로 더하면 1에 의해
$$
\begin{aligned}
\mu_\rho(C_{M,N}) &= \prod_{i=M}^{N} \bigl(1 - \rho(\{|F| \ge i\})\bigr) \\
&\le \prod_{i=M}^{N} \frac{i - 1}{i} = \frac{M - 1}{N}
\end{aligned}
$$
이다.

$|F(x_n)| \ge n$인 $n$이 유한 개뿐인 $x$ 전체의 집합을 $E$라 하자. 자연수 $k$, $n$에 대하여 $A_{k,n} = C_{n+1,\ n 2^{k+n}}$으로 둔다. $n 2^{k+n} \ge n + 1$이므로 이 집합이 정해지고
$$
\mu_\rho(A_{k,n}) \le \frac{n}{n 2^{k+n}} = 2^{-k-n}
$$
이다. 따라서 모든 $k$에서 $\sum_{n=1}^{\infty} \mu_\rho(A_{k,n}) \le 2^{-k}$이다. $x \in E$이면 $i > n$인 모든 $i$에서 $|F(x_i)| < i$인 자연수 $n$이 있고, 이때 $x \in A_{k,n}$이다. 곧 모든 $k$에서 $E \subseteq \bigcup_{n=1}^{\infty} A_{k,n}$이다. [[null-sets-for-a-set-algebra|집합대수 확률공간의 영집합과 거의 어디서나]]의 (1)의 (ii)에 의해 $E$는 $\mu_\rho$-영집합이다.

**3.** $\overline{F}_n(x)$가 실수 $L$로 수렴하면 $n \ge 2$에서
$$
\frac{F(x_n)}{n} = \overline{F}_n(x) - \frac{n - 1}{n}\,\overline{F}_{n-1}(x)
$$
이고, 오른쪽은 $L - L = 0$으로 수렴한다. 그러면 충분히 큰 모든 $n$에서 $|F(x_n)| < n$이므로 $x$는 2의 영집합 $E$에 든다. 따라서 $\mu_\rho$-거의 모든 $x$에서 $\overline{F}_n(x)$는 수렴하지 않는다. $F$와 $-F$의 분포가 같아도 평균이 $0$으로 가지 않는다. [[strong-law-of-large-numbers|큰 수의 강법칙]]의 (2)에서 기댓값이 있다는 가정을 뺄 수 없다.
:::
