---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 12 (p.468)"
added: 2026-11-26
---

:::exercise[지붕을 얹은 사각형 그래프 위의 무작위 걷기]
$V = \{1, 2, 3, 4, 5\}$이고
$$
\begin{aligned}
E = \bigl\{&\{1, 2\}, \{2, 3\}, \{3, 4\}, \\
&\{4, 1\}, \{1, 5\}, \{2, 5\}\bigr\}
\end{aligned}
$$
인 그래프 $G = (V, E)$를 생각하자(사각형 $1, 2, 3, 4$ 위에 꼭짓점 $5$를 지붕으로 얹은 그림이다). $P_G$는 $G$ 위의 무작위 걷기의 전이행렬이다.

1. $G$가 연결 그래프임을 보이고, $P_G$의 고정 확률벡터 $w$와 평균 귀환 시간 $\rho_1, \dots, \rho_5$를 구하라.
2. $P_G$가 정칙 연쇄임을 보여라.
3. 평균 첫 도달 시간 $\mu_{1,5}$, $\mu_{2,5}$, $\mu_{3,5}$, $\mu_{4,5}$를 첫걸음 방정식으로 구하고, $\mu_{1,5} + \mu_{2,5}$와 $\rho_5$를 차수로 쓴 공식과 맞는지 확인하라.
:::

:::solution
[[graph|그래프]]의 이웃 집합은 $\Gamma_G(1) = \{2, 4, 5\}$, $\Gamma_G(2) = \{1, 3, 5\}$, $\Gamma_G(3) = \{2, 4\}$, $\Gamma_G(4) = \{1, 3\}$, $\Gamma_G(5) = \{1, 2\}$이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 차수는 차례로 $3, 3, 2, 2, 2$이고, 모두 $1$ 이상이다. $|E| = 6$이고 (2)에 따라 차수의 합 $12$는 $2|E|$와 같다. [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 정의에 의해
$$
P_G = \frac{1}{6} \begin{pmatrix} 0 & 2 & 0 & 2 & 2 \\ 2 & 0 & 2 & 0 & 2 \\ 0 & 3 & 0 & 3 & 0 \\ 3 & 0 & 3 & 0 & 0 \\ 3 & 3 & 0 & 0 & 0 \end{pmatrix}
$$
이다.

**(1)** $1, 2, 3$과 $1, 4$와 $1, 5$는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 걸음이므로 $1$은 모든 꼭짓점과 이어져 있다. 곧 $[1]_G = V$이고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $G$는 연결 그래프이다. 그래프 위의 무작위 걷기의 (4)의 (ii)에 의해 $P_G$는 가역 연쇄이고
$$
\begin{aligned}
w &= \left(\tfrac{3}{12}, \tfrac{3}{12}, \tfrac{2}{12}, \tfrac{2}{12}, \tfrac{2}{12}\right) \\
&= \left(\tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{6}, \tfrac{1}{6}, \tfrac{1}{6}\right)
\end{aligned}
$$
이다. [[mean-recurrence-times-of-random-walks-on-graphs|그래프 위의 무작위 걷기의 평균 귀환 시간]]의 (1)에 의해 $\rho_v = \frac{12}{\deg_G(v)}$이므로
$$
(\rho_1, \rho_2, \rho_3, \rho_4, \rho_5) = (4, 4, 6, 6, 6)
$$
이다.

**(2)** $1, 2, 5, 1$은 $G$의 길이 $3$인 닫힌 걸음이다. $G$에 이분할 $(A, B)$가 있다고 하자. $1 \in B$이면 [[bipartite-graph|이분 그래프]]의 (1)에 의해 $(B, A)$도 이분할이므로, 바꿔 써서 $1 \in A$라 해도 된다. 그러면 이분 그래프의 (3)에 의해 $A$의 꼭짓점 $1$에서 $A$의 꼭짓점 $1$로 가는 걸음의 길이는 짝수여야 하는데 $3$은 홀수이다. 따라서 $G$는 이분 그래프가 아니다. $G$가 연결 그래프이므로 그래프 위의 무작위 걷기의 (5)에 의해 $P_G$는 정칙 연쇄이고, $r = 5$, $L = 3$이면 $q = 2 \cdot 4 + 3 - 1 = 10$에서 $P_G^{10} > O$이다.

**(3)** [[mean-passage-time-equations|평균 시간의 첫걸음 방정식]]의 (4)를 $j = 5$에 쓴다. $x_5 = 0$이고
$$
\begin{aligned}
x_1 &= 1 + \tfrac{1}{3} x_2 + \tfrac{1}{3} x_4, \\
x_2 &= 1 + \tfrac{1}{3} x_1 + \tfrac{1}{3} x_3, \\
x_3 &= 1 + \tfrac{1}{2} x_2 + \tfrac{1}{2} x_4, \\
x_4 &= 1 + \tfrac{1}{2} x_1 + \tfrac{1}{2} x_3
\end{aligned}
$$
이다. $a = x_1 - x_2$, $b = x_4 - x_3$으로 두면 첫째 식에서 둘째 식을 빼서 $a = -\frac{1}{3} a + \frac{1}{3} b$, 곧 $b = 4a$이고, 넷째 식에서 셋째 식을 빼서 $b = \frac{1}{2} a - \frac{1}{2} b$, 곧 $a = 3b$이다. 따라서 $a = 12a$이므로 $a = 0$, $b = 0$이다. $x_1 = x_2$, $x_3 = x_4$를 넣으면 셋째 식은 $x_3 = 1 + \frac{1}{2} x_1 + \frac{1}{2} x_3$, 곧 $x_3 = 2 + x_1$이고, 첫째 식은 $x_1 = 1 + \frac{1}{3} x_1 + \frac{1}{3}(2 + x_1)$, 곧 $\frac{1}{3} x_1 = \frac{5}{3}$이다. 따라서 $x_1 = x_2 = 5$, $x_3 = x_4 = 7$이고, 같은 (4)에 의해
$$
\mu_{1,5} = \mu_{2,5} = 5, \qquad \mu_{3,5} = \mu_{4,5} = 7
$$
이다.

$\Gamma_G(5) = \{1, 2\}$이므로 그래프 위의 무작위 걷기의 평균 귀환 시간의 (2)는 $\mu_{1,5} + \mu_{2,5} = 2|E| - \deg_G(5) = 12 - 2 = 10$을 주고, 위의 $5 + 5$와 같다. 또 첫걸음 방정식의 (2)에 의해
$$
\begin{aligned}
\rho_5 &= 1 + \tfrac{1}{2} \mu_{1,5} + \tfrac{1}{2} \mu_{2,5} \\
&= 1 + \tfrac{5}{2} + \tfrac{5}{2} = 6
\end{aligned}
$$
이고, (1)의 $\rho_5 = 6$과 같다.
:::

:::exercise[가역 연쇄가 아닌 세 상태 연쇄를 거꾸로 읽기]
$$
P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/4 & 1/2 & 1/4 \\ 1 & 0 & 0 \end{pmatrix}
$$
이라 하자.

1. $P$가 에르고딕 연쇄임을 보이고 고정 확률벡터 $w$를 구하라.
2. 시간을 뒤집은 전이행렬 $\widetilde{P}$를 구하고, $P$가 가역 연쇄가 아님을 보여라.
3. $N \ge 2$이고 $X_0, \dots, X_N$이 처음 분포 $w$, 전이행렬 $P$의 마르코프 연쇄라 하자. 상태 $j = 1, 2, 3$마다 $P_m(X_{N-1} = j \mid X_N = 1)$을 구하고, $P_m(X_{N-2} = 3 \mid X_N = 1)$을 구하라.
:::

:::solution
**(1)** $p_{1,2}$, $p_{2,3}$, $p_{3,1}$이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (2)에 의해 $1 \to 2 \to 3 \to 1$을 따라 모든 상태에서 모든 상태로 갈 수 있고, $P$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 에르고딕 연쇄이다. $v = (1, a, b)$로 두고 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (5)의 (ii)를 쓰면, $(vP)_1 = v_1$, $(vP)_2 = v_2$는
$$
\tfrac{1}{4} a + b = 1, \qquad \tfrac{1}{2} + \tfrac{1}{2} a = a
$$
이므로 $a = 1$, $b = \frac{3}{4}$이다. $s = \frac{11}{4}$이므로 $w = \left(\frac{4}{11}, \frac{4}{11}, \frac{3}{11}\right)$이다.

**(2)** [[reversed-chain|시간을 뒤집은 연쇄]]의 정의 $\tilde{p}_{i,j} = w_j p_{j,i} / w_i$에 넣는다. 예를 들어 $\tilde{p}_{1,3} = \frac{3/11 \cdot 1}{4/11} = \frac{3}{4}$, $\tilde{p}_{3,1} = \frac{4/11 \cdot 1/2}{3/11} = \frac{2}{3}$이다. 모두 계산하면
$$
\widetilde{P} = \begin{pmatrix} 0 & 1/4 & 3/4 \\ 1/2 & 1/2 & 0 \\ 2/3 & 1/3 & 0 \end{pmatrix}
$$
이다. $\tilde{p}_{2,3} = 0 \ne \frac{1}{4} = p_{2,3}$이므로 $\widetilde{P} \ne P$이고, [[reversible-chain|가역 연쇄]]의 정의에 의해 $P$는 가역 연쇄가 아니다. (같은 것을 가역 연쇄의 (1)로 보면 $w_2 p_{2,3} = \frac{1}{11}$인데 $w_3 p_{3,2} = 0$이다.)

**(3)** 시간을 뒤집은 연쇄의 (5)의 (ii)를 $k = N$에 쓴다. $a = 1$이면
$$
P_m(X_{N-1} = j \mid X_N = 1) = \tilde{p}_{1,j}
$$
이므로 $j = 1, 2, 3$에서 차례로 $0$, $\frac{1}{4}$, $\frac{3}{4}$이다. $a = 2$이면 같은 (ii)에 의해
$$
\begin{aligned}
&P_m(X_{N-2} = 3 \mid X_N = 1) \\
&\quad = \frac{w_3 \, (P^2)_{3,1}}{w_1}
\end{aligned}
$$
이다. [[matrix-product|행렬의 곱]]의 (2)에 의해
$$
\begin{aligned}
(P^2)_{3,1} &= p_{3,1} p_{1,1} + p_{3,2} p_{2,1} + p_{3,3} p_{3,1} \\
&= 1 \cdot 0 + 0 + 0 = 0
\end{aligned}
$$
이므로 구하는 확률은 $0$이다. 곧 시각 $N$에 $1$에 있으면, 그 한 시각 앞에는 $3$에 있었을 확률이 $\frac{3}{4}$이지만 두 시각 앞에 $3$에 있었을 수는 없다($3$에서는 반드시 $1$로 가고, $1$에서는 $1$에 머물 수 없다).
:::

:::exercise[세 전이확률의 곱으로 본 가역 연쇄의 판정]
$r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬이다.

1. $P$가 가역 연쇄이면 모든 상태 $i$, $j$, $k$에서
   $$
   p_{i,j}\, p_{j,k}\, p_{k,i} = p_{i,k}\, p_{k,j}\, p_{j,i}
   $$
   임을 보여라.
2. $r = 3$이고 $i \ne j$인 모든 상태 $i$, $j$에서 $p_{i,j} > 0$이라 하자. $p_{1,2}\, p_{2,3}\, p_{3,1} = p_{1,3}\, p_{3,2}\, p_{2,1}$이면 $P$가 가역 연쇄임을 보이고, 이때 $w$를 $p_{1,2}$, $p_{2,1}$, $p_{1,3}$, $p_{3,1}$로 써라.
3. 다음 두 전이행렬이 가역 연쇄인지 판정하고, 가역 연쇄이면 고정 확률벡터를 구하라.
   $$
   \begin{aligned}
   A &= \frac{1}{8} \begin{pmatrix} 2 & 4 & 2 \\ 2 & 5 & 1 \\ 4 & 4 & 0 \end{pmatrix}, \\
   B &= \frac{1}{12} \begin{pmatrix} 6 & 3 & 3 \\ 4 & 4 & 4 \\ 2 & 6 & 4 \end{pmatrix}
   \end{aligned}
   $$
:::

:::solution
**(1)** [[reversible-chain|가역 연쇄]]의 (1)에 의해 $w_i p_{i,j} = w_j p_{j,i}$, $w_j p_{j,k} = w_k p_{k,j}$, $w_k p_{k,i} = w_i p_{i,k}$이다. 세 식을 변끼리 곱하면
$$
\begin{aligned}
&w_i w_j w_k \, p_{i,j} p_{j,k} p_{k,i} \\
&\quad = w_j w_k w_i \, p_{j,i} p_{k,j} p_{i,k}
\end{aligned}
$$
이다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $w_i w_j w_k > 0$이므로 양변을 나누면 된다.

**(2)** $i \ne j$이면 $p_{i,j} > 0$이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)에 의해 $i$에서 $j$로 갈 수 있고, 갈 수 있는 상태의 (1)에 의해 $i$에서 $i$로도 갈 수 있다. 따라서 $P$는 에르고딕 연쇄이다. 양수
$$
d_1 = 1, \quad d_2 = \frac{p_{1,2}}{p_{2,1}}, \quad d_3 = \frac{p_{1,3}}{p_{3,1}}
$$
이 상세 균형 조건을 만족함을 보인다. $i = j$이면 $d_i p_{i,i} = d_i p_{i,i}$이고, 순서쌍 $(i, j)$와 $(j, i)$의 조건은 같은 식이므로 세 쌍만 보면 된다. $d_1 p_{1,2} = p_{1,2} = d_2 p_{2,1}$이고 $d_1 p_{1,3} = p_{1,3} = d_3 p_{3,1}$이다. 남은 쌍은
$$
\begin{aligned}
d_2 p_{2,3} &= \frac{p_{1,2} p_{2,3}}{p_{2,1}}, \\
d_3 p_{3,2} &= \frac{p_{1,3} p_{3,2}}{p_{3,1}}
\end{aligned}
$$
이고, 둘에 양수 $p_{2,1} p_{3,1}$을 곱하면 각각 $p_{1,2} p_{2,3} p_{3,1}$과 $p_{1,3} p_{3,2} p_{2,1}$이 되므로 가정에 의해 같다. 따라서 가역 연쇄의 (2)에 의해 $P$는 가역 연쇄이고 $s = d_1 + d_2 + d_3$에서 $w = \frac{1}{s}(d_1, d_2, d_3)$, 곧
$$
w = \frac{1}{\,1 + \frac{p_{1,2}}{p_{2,1}} + \frac{p_{1,3}}{p_{3,1}}\,} \left(1, \frac{p_{1,2}}{p_{2,1}}, \frac{p_{1,3}}{p_{3,1}}\right)
$$
이다.

**(3)** $A$의 각 행의 합은 $\frac{8}{8} = 1$이고 성분은 $0$ 이상이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 전이행렬이다. $a_{3,3} = 0$이지만 대각선 밖의 성분은 모두 양수이므로 (2)를 쓸 수 있다.
$$
\begin{aligned}
a_{1,2} a_{2,3} a_{3,1} &= \tfrac{4}{8} \cdot \tfrac{1}{8} \cdot \tfrac{4}{8} = \tfrac{1}{32}, \\
a_{1,3} a_{3,2} a_{2,1} &= \tfrac{2}{8} \cdot \tfrac{4}{8} \cdot \tfrac{2}{8} = \tfrac{1}{32}
\end{aligned}
$$
이 같으므로 $A$는 가역 연쇄이다. $d = \left(1, \frac{4/8}{2/8}, \frac{2/8}{4/8}\right) = \left(1, 2, \frac{1}{2}\right)$, $s = \frac{7}{2}$이므로 $w = \left(\frac{2}{7}, \frac{4}{7}, \frac{1}{7}\right)$이다.

$B$도 각 행의 합이 $1$이고 성분이 모두 양수이므로 에르고딕 연쇄인 전이행렬이다(위 (2)의 첫 부분). 그런데
$$
\begin{aligned}
b_{1,2} b_{2,3} b_{3,1} &= \tfrac{3}{12} \cdot \tfrac{4}{12} \cdot \tfrac{2}{12} = \tfrac{1}{72}, \\
b_{1,3} b_{3,2} b_{2,1} &= \tfrac{3}{12} \cdot \tfrac{6}{12} \cdot \tfrac{4}{12} = \tfrac{1}{24}
\end{aligned}
$$
이 다르므로 (1)에 의해 $B$는 가역 연쇄가 아니다. 이 판정에는 $w$가 필요 없다.
:::

:::exercise[시간을 뒤집은 연쇄와의 평균]
$r$은 자연수이고 $P$는 에르고딕 연쇄인 $r \times r$ 전이행렬, $w$는 그 고정 확률벡터, $\widetilde{P}$는 그 시간을 뒤집은 전이행렬이다. $Q = \frac{1}{2} P + \frac{1}{2} \widetilde{P}$로 둔다.

1. $Q$가 전이행렬이고 $wQ = w$임을 보여라.
2. $Q$가 에르고딕 연쇄임을 보여라.
3. $Q$가 가역 연쇄이고 그 고정 확률벡터가 $w$임을 보여라.
4. $Q = P$인 것은 정확히 $P$가 가역 연쇄일 때임을 보여라.
5. $P = \begin{pmatrix} 0 & 1/2 & 1/2 \\ 1/4 & 1/2 & 1/4 \\ 1 & 0 & 0 \end{pmatrix}$이면 $w = \left(\frac{4}{11}, \frac{4}{11}, \frac{3}{11}\right)$이고 $\widetilde{P} = \begin{pmatrix} 0 & 1/4 & 3/4 \\ 1/2 & 1/2 & 0 \\ 2/3 & 1/3 & 0 \end{pmatrix}$이다(둘 다 시간을 뒤집은 연쇄의 정의로 확인할 수 있고, 여기서는 그대로 쓴다). $Q$를 구하고 (3)의 상세 균형 조건을 성분으로 확인하라.
:::

:::solution
**(1)** [[reversed-chain|시간을 뒤집은 연쇄]]의 (1)의 (ii)에 의해 $\widetilde{P}$는 전이행렬이고 $w\widetilde{P} = w$이다. $P \ge O$, $\widetilde{P} \ge O$이므로 $Q \ge O$이고, [[matrix-product-properties|행렬의 곱의 성질]]의 분배법칙으로
$$
\begin{aligned}
Qc_r &= \tfrac{1}{2} Pc_r + \tfrac{1}{2} \widetilde{P}c_r \\
&= \tfrac{1}{2} c_r + \tfrac{1}{2} c_r = c_r
\end{aligned}
$$
이므로 [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $Q$는 전이행렬이다. 같은 계산으로 $wQ = \frac{1}{2} wP + \frac{1}{2} w\widetilde{P} = \frac{1}{2} w + \frac{1}{2} w = w$이다.

**(2)** 모든 $i$, $j$에서 $\tilde{p}_{i,j} \ge 0$이므로 $q_{i,j} \ge \frac{1}{2} p_{i,j}$이고, 따라서 $p_{i,j} > 0$이면 $q_{i,j} > 0$이다. 상태 $i$, $j$를 잡자. $P$가 에르고딕 연쇄이므로 $P$에서 $i$에서 $j$로 갈 수 있고, [[accessible-states|갈 수 있는 상태]]의 (3)의 (i)에 의해 $0$ 이상인 정수 $n$과 $\omega \in \Omega_n(i, j)$가 있어 $1 \le t \le n$인 모든 $t$에서 $p_{\omega(t-1), \omega(t)} > 0$이다. 그러면 같은 $t$에서 $q_{\omega(t-1), \omega(t)} > 0$이므로, 같은 (3)의 (i)를 $Q$에 쓰면 $Q$에서 $i$에서 $j$로 갈 수 있다. 따라서 $Q$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의에 의해 에르고딕 연쇄이다.

**(3)** 시간을 뒤집은 연쇄의 (1)의 (i)에 의해 $w_i \tilde{p}_{i,j} = w_j p_{j,i}$이므로, 모든 상태 $i$, $j$에서
$$
w_i q_{i,j} = \tfrac{1}{2} w_i p_{i,j} + \tfrac{1}{2} w_j p_{j,i}
$$
이다. 오른쪽은 $i$와 $j$를 바꿔도 같으므로 $w_i q_{i,j} = w_j q_{j,i}$이다. [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $w_1, \dots, w_r$는 양수이므로, 이것들은 $Q$의 상세 균형 조건을 만족한다. (2)에서 $Q$가 에르고딕 연쇄이므로 [[reversible-chain|가역 연쇄]]의 (2)에 의해 $Q$는 가역 연쇄이고, $s = w_1 + \cdots + w_r = 1$이므로 $Q$의 고정 확률벡터는 $\frac{1}{1} w = w$이다.

**(4)** $Q = P$인 것은 $\frac{1}{2} \widetilde{P} = \frac{1}{2} P$, 곧 $\widetilde{P} = P$일 때이고, 이것은 가역 연쇄의 정의 그대로이다.

**(5)** 성분마다 평균을 내면
$$
Q = \begin{pmatrix} 0 & 3/8 & 5/8 \\ 3/8 & 1/2 & 1/8 \\ 5/6 & 1/6 & 0 \end{pmatrix}
$$
이다. $i \ne j$인 쌍마다
$$
\begin{aligned}
w_1 q_{1,2} &= \tfrac{4}{11} \cdot \tfrac{3}{8} = \tfrac{3}{22} = w_2 q_{2,1}, \\
w_1 q_{1,3} &= \tfrac{4}{11} \cdot \tfrac{5}{8} = \tfrac{5}{22} \\
&= \tfrac{3}{11} \cdot \tfrac{5}{6} = w_3 q_{3,1}, \\
w_2 q_{2,3} &= \tfrac{4}{11} \cdot \tfrac{1}{8} = \tfrac{1}{22} \\
&= \tfrac{3}{11} \cdot \tfrac{1}{6} = w_3 q_{3,2}
\end{aligned}
$$
이고, $i = j$이면 양변이 같은 식이다. 이 $P$는 $\widetilde{P} \ne P$이므로 (4)에 의해 $Q \ne P$이다.
:::

:::exercise[대칭인 가중치로 옮겨 가는 연쇄]
$r$은 자연수이고 $C$는 모든 $i$, $j$에서 $c_{i,j} = c_{j,i} \ge 0$인 $r \times r$ 행렬이다. 상태 $i$마다 $c_i = c_{i,1} + \cdots + c_{i,r}$로 두고 모든 $i$에서 $c_i > 0$이라 하자. $(i, j)$ 성분이 $p_{i,j} = c_{i,j} / c_i$인 $r \times r$ 행렬을 $P$로 둔다.

1. $P$가 전이행렬임을 보여라.
2. $P$가 에르고딕 연쇄이면 $P$가 가역 연쇄이고, $s = c_1 + \cdots + c_r$일 때 $w_i = c_i / s$, $\rho_i = s / c_i$임을 보여라.
3. 거꾸로, 에르고딕 연쇄인 가역 연쇄 $P$는 어떤 대칭인 $C$로 이렇게 얻어짐을 보여라.
4. $c_{1,2} = 1$, $c_{1,3} = 2$, $c_{2,3} = 3$, 대각성분이 $0$인 $3 \times 3$ 대칭행렬 $C$에서 $P$, $w$와 $\rho_1$, $\rho_2$, $\rho_3$을 구하라.
:::

:::solution
**(1)** $c_{i,j} \ge 0$, $c_i > 0$이므로 $p_{i,j} \ge 0$이고, 각 행의 합은 $(c_{i,1} + \cdots + c_{i,r}) / c_i = 1$이다. [[stochastic-matrix|확률벡터와 전이행렬]]의 (1)의 (i)에 의해 $P$는 전이행렬이다.

**(2)** 모든 $i$, $j$에서 $c_i p_{i,j} = c_{i,j} = c_{j,i} = c_j p_{j,i}$이므로 양수 $c_1, \dots, c_r$는 상세 균형 조건을 만족한다. $P$가 에르고딕 연쇄이므로 [[reversible-chain|가역 연쇄]]의 (2)에 의해 $P$는 가역 연쇄이고 $w_i = c_i / s$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $\rho_i = 1 / w_i = s / c_i$이다.

$G = (V, E)$가 [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 그래프이고 $\{i, j\} \in E$이면 $c_{i,j} = 1$, 아니면 $c_{i,j} = 0$으로 두면 $C$는 대칭이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $c_i = |\Gamma_G(i)| = \deg_G(i)$이며 $P = P_G$이다. 이때 (2)의 $s$는 악수 보조정리에 의해 $2|E|$이므로, (2)는 그래프 위의 무작위 걷기의 (4)의 (ii)와 [[mean-recurrence-times-of-random-walks-on-graphs|그래프 위의 무작위 걷기의 평균 귀환 시간]]의 (1)을 다시 준다.

**(3)** $c_{i,j} = w_i p_{i,j}$로 두자. 가역 연쇄의 (1)에 의해 $c_{i,j} = w_j p_{j,i} = c_{j,i}$이고, $c_{i,j} \ge 0$이다. $c_i = w_i(p_{i,1} + \cdots + p_{i,r}) = w_i$는 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 양수이고, $c_{i,j} / c_i = p_{i,j}$이다.

**(4)** $c_1 = 0 + 1 + 2 = 3$, $c_2 = 1 + 0 + 3 = 4$, $c_3 = 2 + 3 + 0 = 5$이므로
$$
P = \begin{pmatrix} 0 & 1/3 & 2/3 \\ 1/4 & 0 & 3/4 \\ 2/5 & 3/5 & 0 \end{pmatrix}
$$
이다. 대각선 밖의 성분이 모두 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (1)에 의해 $P$는 에르고딕 연쇄이다. $s = 12$이므로 (2)에 의해
$$
\begin{gathered}
w = \left(\tfrac{1}{4}, \tfrac{1}{3}, \tfrac{5}{12}\right), \\
(\rho_1, \rho_2, \rho_3) = \left(4, 3, \tfrac{12}{5}\right)
\end{gathered}
$$
이다.
:::

:::exercise[같은 고정 확률벡터를 갖는 두 가역 연쇄의 곱]
$r$은 자연수이고 $P$, $Q$는 고정 확률벡터가 같은 $w$인 $r \times r$ 가역 연쇄이며, $PQ$도 에르고딕 연쇄라 하자.

1. $PQ$의 고정 확률벡터가 $w$이고, 모든 상태 $i$, $j$에서 $w_i (PQ)_{i,j} = w_j (QP)_{j,i}$임을 보여라.
2. $PQ$의 시간을 뒤집은 전이행렬이 $QP$임을 보이고, $PQ$가 가역 연쇄인 것은 정확히 $PQ = QP$일 때임을 보여라.
3. 다음 $P$, $Q$가 위의 가정을 모두 만족하지만 $PQ$는 가역 연쇄가 아님을 보여라.
   $$
   \begin{aligned}
   P &= \frac{1}{2} \begin{pmatrix} 1 & 1 & 0 \\ 1 & 0 & 1 \\ 0 & 1 & 1 \end{pmatrix}, \\
   Q &= \frac{1}{2} \begin{pmatrix} 0 & 1 & 1 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}
   \end{aligned}
   $$
:::

:::solution
**(1)** [[stochastic-matrix|확률벡터와 전이행렬]]의 (2)에 의해 $PQ$는 전이행렬이고, $wPQ = wQ = w$이므로 $w$는 $PQ$의 고정 확률벡터이다. $PQ$가 에르고딕 연쇄이므로 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 그 고정 확률벡터는 이 $w$ 하나뿐이다.

[[reversible-chain|가역 연쇄]]의 (1)에 의해 모든 $i$, $k$에서 $w_i p_{i,k} = w_k p_{k,i}$이고, 모든 $k$, $j$에서 $w_k q_{k,j} = w_j q_{j,k}$이다. [[matrix-product|행렬의 곱]]의 (2)에 의해 $(PQ)_{i,j}$는 $k$번째 항이 $p_{i,k} q_{k,j}$인 길이 $r$인 합이므로, 항마다
$$
w_i p_{i,k} q_{k,j} = p_{k,i}\, w_k q_{k,j} = w_j\, q_{j,k} p_{k,i}
$$
로 바꾸면
$$
\begin{aligned}
&w_i (PQ)_{i,j} \\
&\quad = w_j (q_{j,1} p_{1,i} + \cdots + q_{j,r} p_{r,i}) \\
&\quad = w_j (QP)_{j,i}
\end{aligned}
$$
이다.

**(2)** (1)의 $w$가 $PQ$의 고정 확률벡터이므로 [[reversed-chain|시간을 뒤집은 연쇄]]의 정의에 의해 $PQ$의 시간을 뒤집은 전이행렬의 $(i, j)$ 성분은 $w_j (PQ)_{j,i} / w_i$이다. (1)을 $i$와 $j$를 바꿔 쓰면 $w_j (PQ)_{j,i} = w_i (QP)_{i,j}$이므로 이 성분은 $(QP)_{i,j}$이다. 따라서 $PQ$의 시간을 뒤집은 전이행렬은 $QP$이고, 가역 연쇄의 정의에 의해 $PQ$가 가역 연쇄인 것은 정확히 $QP = PQ$일 때이다.

**(3)** $P$와 $Q$는 각 행의 합이 $1$이고 성분이 $0$ 이상이므로 전이행렬이고, 둘 다 대칭이다. $P$에서는 $p_{1,2}$, $p_{2,1}$, $p_{2,3}$, $p_{3,2}$가, $Q$에서는 $q_{1,2}$, $q_{2,1}$, $q_{1,3}$, $q_{3,1}$이 양수이므로 [[accessible-states|갈 수 있는 상태]]의 정의($n = 1$)와 (2)에 의해 둘 다 에르고딕 연쇄이다. 가역 연쇄의 (3)에 의해 $P$와 $Q$는 가역 연쇄이고 고정 확률벡터는 둘 다 $\left(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\right)$이다. 행렬의 곱의 (2)로 계산하면
$$
\begin{aligned}
PQ &= \frac{1}{4} \begin{pmatrix} 1 & 2 & 1 \\ 1 & 1 & 2 \\ 2 & 1 & 1 \end{pmatrix}, \\
QP &= \frac{1}{4} \begin{pmatrix} 1 & 1 & 2 \\ 2 & 1 & 1 \\ 1 & 2 & 1 \end{pmatrix}
\end{aligned}
$$
이다. $PQ > O$이므로 $PQ$는 [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 정의($q = 1$)에 의해 정칙 연쇄이고, 같은 항목의 (1)에 의해 에르고딕 연쇄이다. 그런데 $(PQ)_{1,2} = \frac{1}{2} \ne \frac{1}{4} = (QP)_{1,2}$이므로 $PQ \ne QP$이고, (2)에 의해 $PQ$는 가역 연쇄가 아니다. 곧 두 가역 연쇄의 고정 확률벡터가 같아도 그 곱은 가역 연쇄가 아닐 수 있다.
:::

:::exercise[완전 이분 그래프 위의 머뭇거리는 걷기]
1. $r$이 자연수이고 $P$가 $r \times r$ 가역 연쇄이며 $w$가 그 고정 확률벡터일 때, 머뭇거리는 연쇄 $\bar{P}$도 가역 연쇄이고 그 고정 확률벡터가 $w$임을 보여라.
2. $K_{2,4}$ 위의 무작위 걷기의 전이행렬 $P_G$는 정칙 연쇄가 아니지만, 그 머뭇거리는 연쇄 $\bar{P}_G$는 정칙 연쇄이고 가역 연쇄임을 보여라. $\bar{P}_G$의 고정 확률벡터와 평균 귀환 시간을 구하라.
:::

:::solution
**(1)** $P$는 가역 연쇄이므로 에르고딕 연쇄이다. [[lazy-version-of-a-chain|머뭇거리는 연쇄]]의 (4)에 의해 $\bar{P}$는 정칙 연쇄이고, [[ergodic-and-regular-chains|에르고딕 연쇄와 정칙 연쇄]]의 (1)에 의해 에르고딕 연쇄이다. $wP = w$이므로 머뭇거리는 연쇄의 (5)에 의해 $w\bar{P} = w$이고, $w$는 확률벡터이므로 [[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (1)에 의해 $\bar{P}$의 하나뿐인 고정 확률벡터이다. 상세 균형 조건을 본다. $i = j$이면 양변이 같다. $i \ne j$이면 머뭇거리는 연쇄의 (1)과 [[reversible-chain|가역 연쇄]]의 (1)에 의해
$$
w_i \bar{p}_{i,j} = \tfrac{1}{2} w_i p_{i,j} = \tfrac{1}{2} w_j p_{j,i} = w_j \bar{p}_{j,i}
$$
이다. 따라서 가역 연쇄의 (1)에 의해 $\bar{P}$는 가역 연쇄이다.

**(2)** [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $K_{2,4}$는 $V = \{1, \dots, 6\}$, $A = \{1, 2\}$, $B = \{3, 4, 5, 6\}$인 이분 그래프이고, 변은 $8$개이며 $1$, $2$의 차수는 $4$, $3, 4, 5, 6$의 차수는 $2$이다. $1$은 $3$, $4$, $5$, $6$과 이웃이고 $3$은 $2$와 이웃이므로 $1$은 모든 꼭짓점과 이어져 있고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $K_{2,4}$는 연결 그래프이다. [[random-walk-on-a-graph|그래프 위의 무작위 걷기]]의 (5)에 의해 $P_G$는 정칙 연쇄가 아니고, (4)의 (ii)에 의해 $P_G$는 가역 연쇄이며
$$
w = \left(\tfrac{1}{4}, \tfrac{1}{4}, \tfrac{1}{8}, \tfrac{1}{8}, \tfrac{1}{8}, \tfrac{1}{8}\right)
$$
이다($2|E| = 16$). (1)과 머뭇거리는 연쇄의 (4)에 의해 $\bar{P}_G$는 정칙 연쇄이고 가역 연쇄이며, 고정 확률벡터는 같은 $w$이다. [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $\bar{P}_G$의 평균 귀환 시간은
$$
(\rho_1, \dots, \rho_6) = (4, 4, 8, 8, 8, 8)
$$
이다. 이것은 $P_G$의 평균 귀환 시간([[mean-recurrence-times-of-random-walks-on-graphs|그래프 위의 무작위 걷기의 평균 귀환 시간]]의 (1)의 $16 / \deg_G(v)$)과 같다. 두 연쇄의 고정 확률벡터가 같기 때문이다.
:::
