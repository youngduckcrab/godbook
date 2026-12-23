---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[출구가 둘인 다섯 점 회로망]
$V = \{1, 2, 3, 4, 5\}$이고
$$
\begin{gathered}
c(1, 2) = 2, \quad c(1, 3) = 1, \\
c(2, 3) = 1, \quad c(2, 4) = 1, \\
c(3, 5) = 2
\end{gathered}
$$
이며 $c$는 대칭이고 나머지 쌍에서 $0$이다. $B = \{4, 5\}$, $D = \{1, 2, 3\}$이라 하자.

1. $\{1\}$과 $B$ 사이의 전압 $u$와 유효 전도도, 유효저항을 구하라.
2. $1$에서 출발한 걷기가 $1$로 돌아오기 전에 $B$에 닿을 확률을 구하라.
3. $1$에서 출발한 걷기가 $D$를 벗어나기 전에 $1$, $2$, $3$을 방문하는 횟수의 기댓값을 구하라.
:::

:::solution
**(1)** $c_1 = 3$, $c_2 = 4$, $c_3 = 4$이다. $u(1) = 1$, $u(4) = u(5) = 0$이고 $u$는 $2$와 $3$에서 조화이므로 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (1)에 의해
$$
\begin{aligned}
4 u(2) &= 2 + u(3), \\
4 u(3) &= 1 + u(2)
\end{aligned}
$$
이다. 풀면 $u(2) = \frac{3}{5}$, $u(3) = \frac{2}{5}$이다. [[effective-conductance|유효 전도도와 유효저항]]의 정의에 의해
$$
\begin{aligned}
&\operatorname{Ceff}(\{1\}, B) \\
&\ = 2 \left(1 - \frac{3}{5}\right) + 1 \left(1 - \frac{2}{5}\right) \\
&\ = \frac{7}{5}
\end{aligned}
$$
이고 $\operatorname{Reff}(\{1\}, B) = \frac{5}{7}$이다.

**(2)** [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)에 의해 $\operatorname{esc}(1, B) = \frac{1}{3} \cdot \frac{7}{5} = \frac{7}{15}$이다.

**(3)** $V - D = B$이므로 [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 (3)에 의해 $G_D(1, x) = c_x \operatorname{Reff}(\{1\}, B)\, u(x)$이다. 따라서
$$
\begin{aligned}
G_D(1, 1) &= 3 \cdot \tfrac{5}{7} \cdot 1 = \tfrac{15}{7}, \\
G_D(1, 2) &= 4 \cdot \tfrac{5}{7} \cdot \tfrac{3}{5} = \tfrac{12}{7}, \\
G_D(1, 3) &= 4 \cdot \tfrac{5}{7} \cdot \tfrac{2}{5} = \tfrac{8}{7}
\end{aligned}
$$
이다. 첫째 값은 (2)의 확률의 역수이다.
:::

:::exercise[두 끝을 맞바꾸는 대칭]
$(V, c)$는 유한한 연결 회로망이고 $a$, $b$는 서로 다른 두 점이다. $\sigma : V \to V$는 전단사이고 모든 $x, y \in V$에서 $c(\sigma(x), \sigma(y)) = c(x, y)$이며 $\sigma(a) = b$, $\sigma(b) = a$이다.

1. 모든 $x \in V$에서 $u_{a,b}(\sigma(x)) = 1 - u_{a,b}(x)$임을 증명하라. 특히 $\sigma(x) = x$이면 $u_{a,b}(x) = \frac{1}{2}$임을 보여라.
2. 여섯 점 $1, \dots, 6$에 변
   $$
   \begin{gathered}
   \{1, 2\},\ \{2, 3\},\ \{4, 5\},\ \{5, 6\}, \\
   \{1, 4\},\ \{2, 5\},\ \{3, 6\}
   \end{gathered}
   $$
   이 있는 그래프의 단위 전도도 회로망에서 (1)을 써서 $u_{1,6}$과 $\operatorname{Reff}(1, 6)$을 구하라.
:::

:::solution
**(1)** [[effective-conductance|유효 전도도와 유효저항]]의 (7)을 $V' = V$, $c' = c$, $\varphi = \sigma$, $A = \{a\}$, $B = \{b\}$에 쓴다. $\sigma(A) = \{b\}$와 $\sigma(B) = \{a\}$ 사이의 전압은 $u_{b,a}$이므로 모든 $x$에서 $u_{b,a}(\sigma(x)) = u_{a,b}(x)$이다. 같은 항목의 (3)에 의해 $u_{b,a} = 1 - u_{a,b}$이므로 $1 - u_{a,b}(\sigma(x)) = u_{a,b}(x)$이고, 옮겨 쓰면 구하는 식이다. $\sigma(x) = x$이면 $u_{a,b}(x) = 1 - u_{a,b}(x)$이므로 $u_{a,b}(x) = \frac{1}{2}$이다.

**(2)** $1, 2, 3$을 윗줄, $4, 5, 6$을 아랫줄에 놓은 그림이다. $\sigma(k) = 7 - k$는 변을
$$
\begin{gathered}
\{1, 2\} \to \{5, 6\}, \quad \{2, 3\} \to \{4, 5\}, \\
\{1, 4\} \to \{3, 6\}, \quad \{2, 5\} \to \{2, 5\}
\end{gathered}
$$
처럼 변으로 옮기고, 두 번 하면 제자리이므로 전도도를 바꾸지 않는 전단사이다. 또 $1$과 $6$을 맞바꾼다. $u = u_{1,6}$, $s = u(2)$, $t = u(3)$으로 쓰면 (1)에 의해 $u(5) = 1 - s$, $u(4) = 1 - t$이다. $u(1) = 1$, $u(6) = 0$이고 $2$와 $3$에서 조화이므로
$$
3s = 1 + t + (1 - s), \qquad 2t = s + 0
$$
이다. $s = 2t$를 넣으면 $8t = 2 + t$이므로 $t = \frac{2}{7}$, $s = \frac{4}{7}$이다. 따라서
$$
\begin{gathered}
u(2) = \tfrac{4}{7}, \quad u(3) = \tfrac{2}{7}, \\
u(4) = \tfrac{5}{7}, \quad u(5) = \tfrac{3}{7}
\end{gathered}
$$
이다. $1$의 이웃은 $2$와 $4$이므로 $\operatorname{Ceff}(1, 6) = \frac{3}{7} + \frac{2}{7} = \frac{5}{7}$이고 $\operatorname{Reff}(1, 6) = \frac{7}{5}$이다. $4$에서 확인하면 이웃 $1$, $5$의 값의 평균이 $\frac{1}{2}\left(1 + \frac{3}{7}\right) = \frac{5}{7}$이다.
:::

:::exercise[두 점을 지워 삼각형만 남기기]
$V = \{1, 2, 3, 4, 5\}$이고
$$
\begin{gathered}
c(1, 4) = 2, \quad c(2, 4) = 1, \\
c(4, 5) = 3, \quad c(3, 5) = 2, \\
c(2, 5) = 1
\end{gathered}
$$
이며 $c$는 대칭이고 나머지 쌍에서 $0$이다.

1. $5$를 지운 회로망을 구하고, 거기서 다시 $4$를 지운 회로망을 구하라. 고리의 전도도도 적어라.
2. $(V, c)$에서 $\operatorname{Reff}(1, 2)$, $\operatorname{Reff}(1, 3)$, $\operatorname{Reff}(2, 3)$을 구하라.
3. $(V, c)$에서 $1$에서 출발한 걷기가 $3$보다 $2$에 먼저 닿을 확률을 구하라.
:::

:::solution
**(1)** $c_5 = 6$이고 $5$에 고리가 없으므로 [[eliminating-a-vertex-of-a-network|꼭짓점 하나 지우기]]의 $\kappa$는 $6$이다. $5$의 이웃은 $4$, $3$, $2$이고 전도도는 차례로 $3$, $2$, $1$이다. $5$를 지운 회로망 $(V', c')$은 $V' = \{1, 2, 3, 4\}$이고
$$
\begin{gathered}
c'(1, 4) = 2, \\
c'(2, 4) = 1 + \tfrac{1 \cdot 3}{6} = \tfrac{3}{2}, \\
c'(3, 4) = \tfrac{2 \cdot 3}{6} = 1, \\
c'(2, 3) = \tfrac{1 \cdot 2}{6} = \tfrac{1}{3}, \\
c'(2, 2) = \tfrac{1}{6}, \quad c'(3, 3) = \tfrac{4}{6} = \tfrac{2}{3}, \\
c'(4, 4) = \tfrac{9}{6} = \tfrac{3}{2}
\end{gathered}
$$
이며 나머지는 $0$이다. 이번에는 $4$에 고리가 있으므로 $\kappa' = c'_4 - c'(4, 4) = 2 + \frac{3}{2} + 1 = \frac{9}{2}$이다. $4$를 지운 회로망 $(V'', c'')$은 $V'' = \{1, 2, 3\}$이고
$$
\begin{aligned}
c''(1, 2) &= \frac{2 \cdot \frac{3}{2}}{\frac{9}{2}} = \frac{2}{3}, \\
c''(1, 3) &= \frac{2 \cdot 1}{\frac{9}{2}} = \frac{4}{9}, \\
c''(2, 3) &= \frac{1}{3} + \frac{\frac{3}{2} \cdot 1}{\frac{9}{2}} = \frac{2}{3}, \\
c''(1, 1) &= \frac{2 \cdot 2}{\frac{9}{2}} = \frac{8}{9}, \\
c''(2, 2) &= \frac{1}{6} + \frac{\frac{9}{4}}{\frac{9}{2}} = \frac{2}{3}, \\
c''(3, 3) &= \frac{2}{3} + \frac{1}{\frac{9}{2}} = \frac{8}{9}
\end{aligned}
$$
이다. 같은 항목의 (1)에 따라 $c''_1 = 2$, $c''_2 = 2$, $c''_3 = 2$가 $c_1, c_2, c_3$과 같은지 보면, $\frac{8}{9} + \frac{2}{3} + \frac{4}{9} = 2$, $\frac{2}{3} + \frac{2}{3} + \frac{2}{3} = 2$, $\frac{8}{9} + \frac{4}{9} + \frac{2}{3} = 2$로 맞다.

**(2)** 꼭짓점 하나 지우기의 (3)에 의해 $1$, $2$, $3$ 사이의 유효저항은 $(V'', c'')$에서 구해도 같고, [[effective-conductance|유효 전도도와 유효저항]]의 (5)의 (i)에 의해 고리는 영향을 주지 않는다. [[series-and-parallel-laws|직렬과 병렬]]의 (4)로 나머지 한 점을 지우면
$$
\begin{aligned}
\operatorname{Ceff}(1, 2) &= \frac{2}{3} + \frac{1}{\frac{9}{4} + \frac{3}{2}} \\
&= \frac{2}{3} + \frac{4}{15} = \frac{14}{15}, \\
\operatorname{Ceff}(1, 3) &= \frac{4}{9} + \frac{1}{\frac{3}{2} + \frac{3}{2}} \\
&= \frac{4}{9} + \frac{1}{3} = \frac{7}{9}, \\
\operatorname{Ceff}(2, 3) &= \frac{2}{3} + \frac{1}{\frac{3}{2} + \frac{9}{4}} \\
&= \frac{14}{15}
\end{aligned}
$$
이다. 두 점만 남은 회로망에서 유효 전도도는 그 사이의 전도도이다. 따라서 $\operatorname{Reff}(1, 2) = \operatorname{Reff}(2, 3) = \frac{15}{14}$, $\operatorname{Reff}(1, 3) = \frac{9}{7}$이다.

**(3)** [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (4)에 의해 구하는 확률은 $(V, c)$에서 $\{2\}$와 $\{3\}$ 사이의 전압의 $1$에서의 값이다. 꼭짓점 하나 지우기의 (3)에 의해 이 값은 $(V'', c'')$에서의 전압의 $1$에서의 값과 같다. 그 전압은 $1$에서 조화이고 $2$에서 $1$, $3$에서 $0$이므로, 고리의 항이 $0$임을 쓰면 값은
$$
\frac{c''(1, 2)}{c''(1, 2) + c''(1, 3)} = \frac{\frac{2}{3}}{\frac{2}{3} + \frac{4}{9}} = \frac{3}{5}
$$
이다.
:::

:::exercise[두 무리의 모든 쌍을 이은 회로망]
$m$, $n$은 자연수이고 $V = X \cup Y$, $X \cap Y = \emptyset$, $|X| = m$, $|Y| = n$이다. $x \in X$, $y \in Y$이면 $c(x, y) = c(y, x) = 1$이고 나머지 쌍에서 $c = 0$이다.

1. $m \ge 2$이고 $a$, $b$가 $X$의 서로 다른 두 점이면 $\operatorname{Reff}(a, b) = \frac{2}{n}$임을 보여라.
2. $a \in X$, $b \in Y$이면
   $$
   \operatorname{Reff}(a, b) = \frac{m + n - 1}{mn}
   $$
   임을 보여라.
3. (2)의 $a$에서 출발한 걷기가 $a$로 돌아오기 전에 $b$에 닿을 확률을 구하라. $m$을 고정하고 $n$을 키우면 이 확률은 어떤 수에 가까워지는가?
:::

:::solution
$X$의 점과 $Y$의 점은 모두 이웃이므로 회로망은 연결이다. $X$의 점의 이웃은 $Y$의 점 전체, $Y$의 점의 이웃은 $X$의 점 전체이다. 전압은 두 끝에서 $1$, $0$이고 다른 점에서 조화인 하나뿐인 함수이므로, 그런 함수를 찾으면 된다([[effective-conductance|유효 전도도와 유효저항]]의 정의).

**(1)** $u(a) = 1$, $u(b) = 0$이고 다른 모든 점에서 $u = \frac{1}{2}$이라 하자. $y \in Y$의 이웃은 $a$, $b$와 값이 $\frac{1}{2}$인 $m - 2$개의 점이므로 평균은 $\frac{1}{m}\left(1 + 0 + \frac{m - 2}{2}\right) = \frac{1}{2}$이다. $X$의 다른 점의 이웃은 모두 $Y$에 있고 값이 $\frac{1}{2}$이다. 따라서 $u = u_{a,b}$이고
$$
\operatorname{Ceff}(a, b) = n \left(1 - \tfrac{1}{2}\right) = \frac{n}{2}
$$
이다.

**(2)** $s = m + n - 1$로 쓰고, $u(a) = 1$, $u(b) = 0$, $X - \{a\}$에서 $u = \frac{n - 1}{s}$, $Y - \{b\}$에서 $u = \frac{n}{s}$라 하자. $X - \{a\}$의 점의 이웃은 $b$와 $Y - \{b\}$의 $n - 1$개의 점이므로 평균은
$$
\frac{1}{n} \left(0 + (n - 1) \frac{n}{s}\right) = \frac{n - 1}{s}
$$
이다. $Y - \{b\}$의 점의 이웃은 $a$와 $X - \{a\}$의 $m - 1$개의 점이므로 평균은
$$
\begin{aligned}
&\frac{1}{m} \left(1 + (m - 1) \frac{n - 1}{s}\right) \\
&\ = \frac{m + n - 1 + (m - 1)(n - 1)}{m s} \\
&\ = \frac{mn}{ms} = \frac{n}{s}
\end{aligned}
$$
이다. 따라서 $u = u_{a,b}$이다. $m = 1$이나 $n = 1$이면 해당하는 점이 없는 조건은 볼 필요가 없다. $a$의 이웃은 $b$와 $Y - \{b\}$의 점들이므로
$$
\begin{aligned}
\operatorname{Ceff}(a, b) &= 1 + (n - 1) \left(1 - \frac{n}{s}\right) \\
&= 1 + \frac{(n - 1)(m - 1)}{s} \\
&= \frac{mn}{m + n - 1}
\end{aligned}
$$
이고, 역수를 잡으면 구하는 식이다.

**(3)** $c_a = n$이므로 [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)에 의해 확률은
$$
\frac{1}{n} \cdot \frac{mn}{m + n - 1} = \frac{m}{m + n - 1}
$$
이다. $m$을 고정하고 $n$을 키우면 $0$으로 수렴한다. $m = 1$이면 $\frac{1}{n}$이다. 이때 $Y$의 점의 이웃은 $a$뿐이므로 첫걸음에 $b$를 고르지 않으면 다음 걸음에 $a$로 돌아온다.
:::

:::exercise[처음 벗어나는 점의 분포와 바깥으로 나가는 전류]
$(V, c)$는 연결 회로망, $D$는 $V$의 유한 부분집합으로 $D \ne \emptyset$, $D \ne V$이고 $a \in D$, $b \in V - D$이다. $v(x) = \frac{G_D(a, x)}{c_x}$라 하자.

1. 다음을 증명하라.
   $$
   \begin{aligned}
   h^D_{\{b\}}(a) &= -\mathrm{L}_c v(b) \\
   &= \sum_{x \in \operatorname{nb}(b) \cap D} c(x, b)\, v(x)
   \end{aligned}
   $$
2. 문제 1의 회로망에서 $1$에서 출발한 걷기가 $D = \{1, 2, 3\}$을 처음 벗어난 점이 $4$일 확률과 $5$일 확률을 구하라.
:::

:::solution
**(1)** $f = h^D_{\{b\}}$로 쓴다. [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 (2)에 의해 $f$는 $D$에서 조화이고 $f(b) = 1$이며 $V - (D \cup \{b\})$에서 $0$이다. [[voltage-and-expected-visits|방문 횟수와 전압, 건넌 횟수와 전류]]의 (3)에 의해 $v$는 $V - D$에서 $0$이고 $x \in D$에서 $\mathrm{L}_c v(x) = [x = a]$이다.

$K = D \cup \{b\}$는 유한집합이고 $f$와 $v$는 모두 $V - K$에서 $0$이다. [[greens-identity-on-a-network|회로망의 부분합 공식]]의 (3)에 의해
$$
\sum_{x \in K} f(x)\, \mathrm{L}_c v(x) = \sum_{x \in K} v(x)\, \mathrm{L}_c f(x)
$$
이다. 오른쪽에서 $x \in D$이면 $\mathrm{L}_c f(x) = 0$이고 $x = b$이면 $v(b) = 0$이므로 오른쪽은 $0$이다. 왼쪽은 $f(a) \cdot 1 + f(b)\, \mathrm{L}_c v(b) = f(a) + \mathrm{L}_c v(b)$이다. 따라서 $f(a) = -\mathrm{L}_c v(b)$이다. $v(b) = 0$이고 $v$가 $V - D$에서 $0$이므로
$$
\begin{aligned}
-\mathrm{L}_c v(b) &= \sum_{x \in \operatorname{nb}(b)} c(b, x)\, v(x) \\
&= \sum_{x \in \operatorname{nb}(b) \cap D} c(x, b)\, v(x)
\end{aligned}
$$
이다. $b \notin \partial D$이면 더할 항이 없고 확률도 $0$이다.

**(2)** 문제 1의 (3)에서 $v(2) = \frac{1}{4} \cdot \frac{12}{7} = \frac{3}{7}$, $v(3) = \frac{1}{4} \cdot \frac{8}{7} = \frac{2}{7}$이다. $D$에 드는 $4$의 이웃은 $2$이고 $c(2, 4) = 1$이며, $5$의 이웃은 $3$이고 $c(3, 5) = 2$이다. (1)에 의해 처음 벗어난 점이 $4$일 확률은 $\frac{3}{7}$, $5$일 확률은 $2 \cdot \frac{2}{7} = \frac{4}{7}$이다. 합은 $1$이다.
:::

:::exercise[두 목적지를 합칠 때의 유효 전도도]
$(V, c)$는 유한한 연결 회로망이고 $a \in V$이며, $B_1$, $B_2$는 $a$를 원소로 갖지 않는 공집합이 아닌 부분집합이다. $B_1$과 $B_2$는 서로소가 아니어도 된다.

1. 다음을 증명하라.
   $$
   \begin{aligned}
   &\operatorname{Ceff}(\{a\}, B_1 \cup B_2) \\
   &\ \le \operatorname{Ceff}(\{a\}, B_1) \\
   &\qquad + \operatorname{Ceff}(\{a\}, B_2)
   \end{aligned}
   $$
2. (1)을 $a$에서 출발한 걷기의 벗어날 확률로 옮겨 말하라.
3. 등호가 성립하는 예와 성립하지 않는 예를 하나씩 들어라.
:::

:::solution
**(1)** $u_1 = u_{\{a\},B_1}$, $u_2 = u_{\{a\},B_2}$, $u = u_{\{a\},B_1 \cup B_2}$로 쓰고 $w = u_1 + u_2 - 1$로 둔다. 먼저 모든 점에서 $w \le u$임을 보인다. $a$에서 $w(a) = 1 = u(a)$이다. $x \in B_1$이면 $u_1(x) = 0$이고 [[effective-conductance|유효 전도도와 유효저항]]의 (1)에 의해 $u_2(x) \le 1$이므로 $w(x) \le 0 = u(x)$이다. $x \in B_2$일 때도 같다.

$D = V - (\{a\} \cup B_1 \cup B_2)$라 하자. $D = \emptyset$이면 더 볼 것이 없다. $D \ne \emptyset$이면 $u_1$은 $V - (\{a\} \cup B_1)$에서, $u_2$는 $V - (\{a\} \cup B_2)$에서 조화이므로 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (2)에 의해 $w$는 $D$에서 조화이다. $u$도 $D$에서 조화이고 $\partial D \subseteq \{a\} \cup B_1 \cup B_2$에서 $w \le u$이므로 [[maximum-principle-on-a-network|회로망의 최대 원리와 유일성]]의 (3)에 의해 $D$에서도 $w \le u$이다.

따라서 모든 $y$에서 $1 - u(y) \le \bigl(1 - u_1(y)\bigr) + \bigl(1 - u_2(y)\bigr)$이다. $c(a, y)$를 곱해 $y \in \operatorname{nb}(a)$에서 더하면, 세 전압의 $a$에서의 값이 모두 $1$이므로 세 합은 차례로 $\mathrm{L}_c u(a)$, $\mathrm{L}_c u_1(a)$, $\mathrm{L}_c u_2(a)$이다. 이것이 세 유효 전도도이고, 구하는 부등식을 얻는다.

**(2)** [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)에 따라 양변을 $c_a$로 나누면
$$
\begin{aligned}
&\operatorname{esc}(a, B_1 \cup B_2) \\
&\ \le \operatorname{esc}(a, B_1) + \operatorname{esc}(a, B_2)
\end{aligned}
$$
이다. 곧 $a$로 돌아오기 전에 두 집합 가운데 적어도 하나에 닿을 확률은, $a$로 돌아오기 전에 $B_1$에 닿을 확률과 $B_2$에 닿을 확률의 합 이하이다.

**(3)** 점 $a, b_1, b_2$에서 $c(a, b_1) = c(a, b_2) = 1$이고 대칭이며 나머지가 $0$이라 하자. $B_1 = \{b_1\}$, $B_2 = \{b_2\}$이면 $b_2$는 이웃이 $a$뿐이므로 $u_1(b_2) = 1$이고 $\operatorname{Ceff}(\{a\}, B_1) = 1$이다. 마찬가지로 $\operatorname{Ceff}(\{a\}, B_2) = 1$이고, $\operatorname{Ceff}(\{a\}, B_1 \cup B_2) = 2$이므로 등호가 성립한다.

이번에는 점 $a, m, b_1, b_2$에서 $c(a, m) = c(m, b_1) = c(m, b_2) = 1$이고 대칭이며 나머지가 $0$이라 하자. $u_1(b_2) = u_1(m)$이고 $3 u_1(m) = 1 + 0 + u_1(b_2)$이므로 $u_1(m) = \frac{1}{2}$이고 $\operatorname{Ceff}(\{a\}, \{b_1\}) = \frac{1}{2}$이다. $b_2$에 대해서도 같다. 한편 $u(m) = \frac{1}{3}$이므로 $\operatorname{Ceff}(\{a\}, \{b_1, b_2\}) = \frac{2}{3}$이다. $\frac{2}{3} < \frac{1}{2} + \frac{1}{2}$이므로 등호가 성립하지 않는다.
:::

:::exercise[a 에 더 가까운데 전압이 더 낮은 점]
$k$는 자연수이고 그래프 $G$의 꼭짓점은 $a$, $b$, $x$, $y$와 $w_1, \dots, w_k$, $z_1, \dots, z_k$로 모두 서로 다르다. 변은 $\{a, x\}$, $\{y, b\}$와, $1 \le i \le k$인 $i$마다
$$
\begin{gathered}
\{a, w_i\}, \quad \{w_i, y\}, \\
\{x, z_i\}, \quad \{z_i, b\}
\end{gathered}
$$
이다. $G$의 단위 전도도 회로망을 생각하자.

1. $x$는 $a$에서 한 걸음, $b$에서 두 걸음에 닿는 점이고, $y$는 $a$에서 두 걸음, $b$에서 한 걸음에 닿는 점임을 보여라. 더 적은 걸음으로는 닿지 못한다.
2. $u = u_{a,b}$의 $x$와 $y$에서의 값을 구하고, $k \ge 3$이면 $u(x) < u(y)$임을 보여라.
3. $\operatorname{Reff}(a, b)$를 구하라.
:::

:::solution
**(1)** $x$는 $a$의 이웃이다. $x$의 이웃은 $a$와 $z_1, \dots, z_k$이므로 $b$는 $x$의 이웃이 아니고, $z_1$을 거치면 두 걸음에 닿는다. $y$의 이웃은 $b$와 $w_1, \dots, w_k$이므로 $b$에서는 한 걸음이고, $a$는 $y$의 이웃이 아니며 $w_1$을 거치면 두 걸음에 닿는다.

**(2)** $u(a) = 1$, $u(b) = 0$이다. $w_i$의 이웃은 $a$와 $y$이므로 $u(w_i) = \frac{1 + u(y)}{2}$이고, $z_i$의 이웃은 $x$와 $b$이므로 $u(z_i) = \frac{u(x)}{2}$이다. $x$와 $y$에서 조화라는 식은
$$
\begin{aligned}
(k + 1)\, u(x) &= 1 + \frac{k\, u(x)}{2}, \\
(k + 1)\, u(y) &= \frac{k \bigl(1 + u(y)\bigr)}{2}
\end{aligned}
$$
이고, 풀면
$$
u(x) = \frac{2}{k + 2}, \qquad u(y) = \frac{k}{k + 2}
$$
이다. $k \ge 3$이면 $2 < k$이므로 $u(x) < u(y)$이다. [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (4)로 읽으면, $a$ 바로 옆의 $x$에서 출발한 걷기가 $b$ 바로 옆의 $y$에서 출발한 걷기보다 $a$에 먼저 닿을 확률이 더 작다. $k = 1$이면 $u(x) > u(y)$이고 $k = 2$이면 두 값이 같다.

**(3)** $a$의 이웃은 $x$와 $w_1, \dots, w_k$이다. $1 - u(w_i) = \frac{1 - u(y)}{2} = \frac{1}{k + 2}$이므로
$$
\begin{aligned}
&\operatorname{Ceff}(a, b) \\
&\ = \left(1 - \frac{2}{k + 2}\right) + k \cdot \frac{1}{k + 2} \\
&\ = \frac{2k}{k + 2}
\end{aligned}
$$
이고 $\operatorname{Reff}(a, b) = \frac{k + 2}{2k}$이다.
:::
