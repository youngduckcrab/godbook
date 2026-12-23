---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "11.5절 Mean First Passage Time for Ergodic Chains, 연습문제 19 (p.468–469)"
added: 2026-12-23
---

:::exercise[전도도가 다른 네 점이 둘러선 회로망]
$V = \{1, 2, 3, 4\}$이고
$$
\begin{gathered}
c(1, 2) = 6, \quad c(2, 3) = 3, \\
c(3, 4) = 2, \quad c(1, 4) = 1
\end{gathered}
$$
이며 $c$는 대칭이고 나머지 쌍에서 $0$이다.

1. 여섯 쌍의 유효저항을 모두 구하고, 이웃한 쌍의 값이 포스터 정리와 맞는지 확인하라.
2. $1$과 $2$ 사이의 통근 시간을 구하라.
3. $\mu_{1,2}$와 $\mu_{2,1}$을 구하라.
:::

:::solution
**(1)** 네 변의 저항은 $1, 2, 3, 4, 1$을 차례로 돌 때 $\frac{1}{6}$, $\frac{1}{3}$, $\frac{1}{2}$, $1$이고 합은 $2$이다. 서로 다른 두 점은 한 바퀴를 두 줄로 나눈다. 한 줄의 저항의 합이 $s$이면 다른 줄은 $2 - s$이고, [[effective-resistance-examples|유효저항의 계산 예]]의 (1)과 [[series-and-parallel-laws|직렬과 병렬]]의 (1)에 의해 유효 전도도가 $\frac{1}{s} + \frac{1}{2 - s} = \frac{2}{s(2 - s)}$이므로 유효저항은 $\frac{s(2 - s)}{2}$이다. 따라서
$$
\begin{aligned}
\operatorname{Reff}(1, 2) &= \tfrac{1}{2} \cdot \tfrac{1}{6} \cdot \tfrac{11}{6} = \tfrac{11}{72}, \\
\operatorname{Reff}(2, 3) &= \tfrac{1}{2} \cdot \tfrac{1}{3} \cdot \tfrac{5}{3} = \tfrac{5}{18}, \\
\operatorname{Reff}(3, 4) &= \tfrac{1}{2} \cdot \tfrac{1}{2} \cdot \tfrac{3}{2} = \tfrac{3}{8}, \\
\operatorname{Reff}(1, 4) &= \tfrac{1}{2} \cdot 1 \cdot 1 = \tfrac{1}{2}, \\
\operatorname{Reff}(1, 3) &= \tfrac{1}{2} \cdot \tfrac{1}{2} \cdot \tfrac{3}{2} = \tfrac{3}{8}, \\
\operatorname{Reff}(2, 4) &= \tfrac{1}{2} \cdot \tfrac{5}{6} \cdot \tfrac{7}{6} = \tfrac{35}{72}
\end{aligned}
$$
이다. 이웃한 쌍에서 전도도와 유효저항의 곱을 더하면
$$
\begin{aligned}
&6 \cdot \tfrac{11}{72} + 3 \cdot \tfrac{5}{18} + 2 \cdot \tfrac{3}{8} + \tfrac{1}{2} \\
&\ = \tfrac{11 + 10 + 9 + 6}{12} = 3
\end{aligned}
$$
이고, [[foster-theorem|포스터 정리]]의 (1)의 $|V| - 1 = 3$과 맞다.

**(2)** $c_1 = 7$, $c_2 = 9$, $c_3 = 5$, $c_4 = 3$이고 $c_V = 24$이다. [[commute-time-identity|통근 시간 등식]]의 (2)에 의해 통근 시간은 $24 \cdot \frac{11}{72} = \frac{11}{3}$이다.

**(3)** 점 $a$에 대하여 $T(a) = \sum_{x \in V} c_x \operatorname{Reff}(a, x)$로 쓰면 [[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (1)은
$$
\begin{aligned}
\mu_{a,b} &= \tfrac{1}{2} \bigl( c_V \operatorname{Reff}(a, b) \\
&\qquad + T(b) - T(a) \bigr)
\end{aligned}
$$
이다. (1)의 값으로
$$
\begin{aligned}
T(1) &= 9 \cdot \tfrac{11}{72} + 5 \cdot \tfrac{3}{8} + 3 \cdot \tfrac{1}{2} = \tfrac{19}{4}, \\
T(2) &= 7 \cdot \tfrac{11}{72} + 5 \cdot \tfrac{5}{18} + 3 \cdot \tfrac{35}{72} = \tfrac{47}{12}
\end{aligned}
$$
이고 $T(2) - T(1) = -\frac{5}{6}$이다. 따라서
$$
\begin{aligned}
\mu_{1,2} &= \tfrac{1}{2} \left( \tfrac{11}{3} - \tfrac{5}{6} \right) = \tfrac{17}{12}, \\
\mu_{2,1} &= \tfrac{1}{2} \left( \tfrac{11}{3} + \tfrac{5}{6} \right) = \tfrac{9}{4}
\end{aligned}
$$
이다. 합은 $\frac{17 + 27}{12} = \frac{11}{3}$이다.
:::

:::exercise[유효저항만 알 때 먼저 닿을 확률]
$(V, c)$는 유한한 연결 회로망이고 $a$, $b$는 서로 다른 두 점, $x \in V$이다.

1. $x$에서 출발한 걷기가 $b$보다 $a$에 먼저 닿을 확률이
   $$
   \frac{1}{2} + \frac{\operatorname{Reff}(b, x) - \operatorname{Reff}(a, x)}{2 \operatorname{Reff}(a, b)}
   $$
   임을 보여라. $x = a$이면 확률을 $1$, $x = b$이면 $0$으로 본다.
2. 이 확률이 $\frac{1}{2}$인 것은 정확히 $\operatorname{Reff}(a, x) = \operatorname{Reff}(b, x)$일 때임을 보여라.
3. 문제 1의 회로망에서 $3$에서 출발한 걷기가 $2$보다 $1$에 먼저 닿을 확률을 구하라.
:::

:::solution
**(1)** [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (4)에 의해 이 확률은 전압 $u_{a,b}(x)$이다. [[unit-current-potential|단위 전류의 전위]]의 (1)의 (ii)에 의해 $\varphi_{a,b} = \operatorname{Reff}(a, b)\, u_{a,b}$이고, [[effective-resistance-metric|유효저항은 거리이다]]의 (2)에 의해
$$
\begin{aligned}
\varphi_{a,b}(x) &= \tfrac{1}{2} \bigl( \operatorname{Reff}(a, b) \\
&\qquad + \operatorname{Reff}(b, x) \\
&\qquad - \operatorname{Reff}(a, x) \bigr)
\end{aligned}
$$
이다. $\operatorname{Reff}(a, b) > 0$으로 나누면 구하는 식이다. $x = a$이면 $1$, $x = b$이면 $0$이 나온다.

**(2)** (1)의 식에서 둘째 항이 $0$인 것은 정확히 분자가 $0$일 때이다.

**(3)** 문제 1의 (1)에서 $\operatorname{Reff}(1, 2) = \frac{11}{72}$, $\operatorname{Reff}(2, 3) = \frac{20}{72}$, $\operatorname{Reff}(1, 3) = \frac{27}{72}$이다. $a = 1$, $b = 2$, $x = 3$으로 두면 확률은
$$
\frac{1}{2} + \frac{20 - 27}{2 \cdot 11} = \frac{4}{22} = \frac{2}{11}
$$
이다. 직접 보면 $3$에서 $4$를 거쳐 $1$까지의 저항은 $\frac{3}{2}$, $2$까지의 저항은 $\frac{1}{3}$이므로 [[walk-on-an-interval|구간 위의 걷기]]의 (1)에 의해 $\frac{1}{3} \div \left(\frac{3}{2} + \frac{1}{3}\right) = \frac{2}{11}$이고, 같은 값이다.
:::

:::exercise[마주 보는 쌍만 떨어진 여섯 점 그래프]
$V = \{1, 2, 3, 4, 5, 6\}$이고 $G$는 $\{1, 4\}$, $\{2, 5\}$, $\{3, 6\}$을 뺀 모든 두 점이 이웃인 그래프이다(정팔면체의 꼭짓점과 모서리의 그림이다). $G$의 단위 전도도 회로망을 생각하자.

1. 이웃한 두 점 사이의 유효저항을 포스터 정리로 구하라.
2. 마주 보는 두 점 $1$, $4$ 사이의 유효저항을 구하라.
3. $\mu_{1,2}$, $\mu_{1,4}$와 평균 귀환 시간 $\rho_1$을 구하고, 첫걸음으로 나눈 식 $\rho_1 = 1 + \mu_{2,1}$이 맞는지 확인하라.
:::

:::solution
**(1)** 꼭짓점마다 차수가 $4$이므로 변은 $\frac{6 \cdot 4}{2} = 12$개이다. $x$와 마주 보는 점을 $\bar{x}$로 쓴다. $\{x, y\}$와 $\{x', y'\}$이 변이면 $x, \bar{x}, y, \bar{y}$는 서로 다른 네 점이고 남은 두 점은 마주 보는 쌍이다. $x', y'$에서도 같다. $x, \bar{x}, y, \bar{y}$를 차례로 $x', \bar{x}', y', \bar{y}'$으로 보내고 남은 쌍을 남은 쌍으로 보내는 전단사는 마주 보는 쌍을 마주 보는 쌍으로 보내므로 전도도를 바꾸지 않는다. [[foster-theorem|포스터 정리]]의 (3)의 (iii)에 의해 모든 변의 유효저항은 $\frac{6 - 1}{12} = \frac{5}{12}$이다.

**(2)** $u(1) = 1$, $u(4) = 0$이고 나머지 네 점에서 $u = \frac{1}{2}$이라 하자. 그 네 점은 저마다 $1$과 $4$, 그리고 값이 $\frac{1}{2}$인 두 점과 이웃이므로 이웃의 값의 평균이 $\frac{1}{4}\left(1 + 0 + \frac{1}{2} + \frac{1}{2}\right) = \frac{1}{2}$이다. 따라서 $u = u_{1,4}$이고 [[effective-conductance|유효 전도도와 유효저항]]의 정의에 의해 $\operatorname{Ceff}(1, 4) = 4 \cdot \frac{1}{2} = 2$, $\operatorname{Reff}(1, 4) = \frac{1}{2}$이다.

**(3)** $1$과 $2$를, 또 $4$와 $5$를 맞바꾸는 전단사와, $1$과 $4$만 맞바꾸는 전단사는 전도도를 바꾸지 않는다. $c_V = 24$이므로 [[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (5)에 의해
$$
\begin{aligned}
\mu_{1,2} &= \mu_{2,1} = \tfrac{1}{2} \cdot 24 \cdot \tfrac{5}{12} = 5, \\
\mu_{1,4} &= \mu_{4,1} = \tfrac{1}{2} \cdot 24 \cdot \tfrac{1}{2} = 6
\end{aligned}
$$
이다. 같은 항목의 (4)에 의해 $\rho_1 = \frac{24}{4} = 6$이다. $1$의 이웃 네 점은 (5)에 의해 $1$까지의 평균 시간이 모두 $5$이므로 첫걸음으로 나눈 값은 $1 + 5 = 6$이고, 맞다. $4$의 이웃 네 점도 모두 $1$의 이웃이므로 $\mu_{4,1} = 1 + 5 = 6$인 것도 맞다.
:::

:::exercise[들렀다 갈 때 늘어나는 시간]
$V = \{1, \dots, r\}$이고 $(V, c)$는 연결 회로망이며 $a, b, x \in V$이다.

1. 다음을 증명하라.
   $$
   \begin{aligned}
   &\mu_{a,x} + \mu_{x,b} - \mu_{a,b} \\
   &\ = \frac{c_V}{2} \bigl( \operatorname{Reff}(a, x) \\
   &\qquad\quad + \operatorname{Reff}(x, b) \\
   &\qquad\quad - \operatorname{Reff}(a, b) \bigr)
   \end{aligned}
   $$
   특히 $\mu_{a,b} \le \mu_{a,x} + \mu_{x,b}$이다.
2. $a$, $b$, $x$가 서로 다르면, (1)의 부등식에서 등호가 성립하는 것이 정확히 $a$에서 $b$로 가는 모든 단순 경로가 $x$를 지날 때임을 보여라.
3. (1)의 왼쪽이 $a$와 $b$를 맞바꾸어도 같은 수임을 보여라.
:::

:::solution
**(1)** 점 $z$에 대하여 $T(z) = \sum_{y \in V} c_y \operatorname{Reff}(z, y)$로 쓴다. [[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (1)에 의해 모든 $z, w \in V$에서
$$
\begin{aligned}
2\mu_{z,w} &= c_V \operatorname{Reff}(z, w) \\
&\qquad + T(w) - T(z)
\end{aligned}
$$
이다. $(z, w)$에 $(a, x)$와 $(x, b)$를 넣어 더하고 $(a, b)$를 넣은 것을 빼면 $T$의 항은
$$
\begin{aligned}
&\bigl(T(x) - T(a)\bigr) + \bigl(T(b) - T(x)\bigr) \\
&\quad - \bigl(T(b) - T(a)\bigr) = 0
\end{aligned}
$$
으로 없어지고 구하는 식이 남는다. [[effective-resistance-metric|유효저항은 거리이다]]의 (1)의 삼각부등식에 의해 오른쪽은 $0$ 이상이다.

**(2)** $c_V > 0$이므로 등호는 정확히 $\operatorname{Reff}(a, b) = \operatorname{Reff}(a, x) + \operatorname{Reff}(x, b)$일 때 성립한다. 유효저항은 거리이다의 (3)에 의해 이것은 정확히 $a$에서 $b$로 가는 모든 단순 경로가 $x$를 지날 때이다.

**(3)** 유효저항은 두 점을 맞바꾸어도 같으므로 (1)의 오른쪽은 $a$와 $b$를 맞바꾸어도 그대로이다. 따라서 $\mu_{a,x} + \mu_{x,b} - \mu_{a,b} = \mu_{b,x} + \mu_{x,a} - \mu_{b,a}$이다. 첫 도달 시간 하나하나는 대칭이 아니어도 $x$에 들르느라 평균에서 늘어나는 시간은 두 방향에서 같다. 이 등식은 유효저항으로 적는 첫 도달 시간의 (2)를 옮겨 쓴 것이기도 하다.
:::

:::exercise[가기 쉬운 점부터 늘어놓기]
$V = \{1, \dots, r\}$이고 $(V, c)$는 연결 회로망이다. $a \in V$에 대하여 $T(a) = \sum_{x \in V} c_x \operatorname{Reff}(a, x)$로 쓴다.

1. 모든 $a, b \in V$에서 $\mu_{a,b} - \mu_{b,a} = T(b) - T(a)$임을 보여라.
2. $\mu_{a,b} \le \mu_{b,a}$이고 $\mu_{b,d} \le \mu_{d,b}$이면 $\mu_{a,d} \le \mu_{d,a}$임을 보여라.
3. 문제 1의 회로망에서 $T(3)$과 $T(4)$를 구하고, $b$가 $a$보다 뒤에 있으면 $\mu_{b,a} \le \mu_{a,b}$가 되도록 네 점을 늘어놓아라.
4. 세 상태를 $1, 2, 3, 1$의 차례로만 도는 연쇄에서는 (2)가 깨짐을 보여라.
:::

:::solution
**(1)** [[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (1)에 의해 $2\mu_{a,b} = c_V \operatorname{Reff}(a, b) + T(b) - T(a)$이고 $2\mu_{b,a} = c_V \operatorname{Reff}(a, b) + T(a) - T(b)$이다. 빼고 $2$로 나누면 된다.

**(2)** (1)에 의해 $\mu_{a,b} \le \mu_{b,a}$인 것은 정확히 $T(b) \le T(a)$일 때이다. 따라서 가정은 $T(b) \le T(a)$와 $T(d) \le T(b)$이고, $T(d) \le T(a)$이므로 $\mu_{a,d} \le \mu_{d,a}$이다.

**(3)** 문제 1의 유효저항으로
$$
\begin{aligned}
T(3) &= 7 \cdot \tfrac{3}{8} + 9 \cdot \tfrac{5}{18} + 3 \cdot \tfrac{3}{8} = \tfrac{25}{4}, \\
T(4) &= 7 \cdot \tfrac{1}{2} + 9 \cdot \tfrac{35}{72} + 5 \cdot \tfrac{3}{8} = \tfrac{39}{4}
\end{aligned}
$$
이다. 문제 1에서 $T(1) = \frac{19}{4}$, $T(2) = \frac{47}{12}$이므로 $T(2) < T(1) < T(3) < T(4)$이다. (1)에 의해 $\mu_{b,a} \le \mu_{a,b}$인 것은 정확히 $T(a) \le T(b)$일 때이므로 $2, 1, 3, 4$의 차례로 늘어놓으면 된다. 앞에 있는 점일수록 가기 쉽고 떠나 다른 점에 닿기는 어렵다.

**(4)** 이 연쇄의 걸음은 정해져 있으므로 $\mu_{1,2} = \mu_{2,3} = \mu_{3,1} = 1$이고 $\mu_{2,1} = \mu_{3,2} = \mu_{1,3} = 2$이다. $\mu_{1,2} \le \mu_{2,1}$이고 $\mu_{2,3} \le \mu_{3,2}$이지만 $\mu_{1,3} = 2 > 1 = \mu_{3,1}$이다. 이 연쇄는 $1$에서 $2$로 갈 확률이 $1$이고 $2$에서 $1$로 갈 확률이 $0$이다. 회로망에서는 $c$가 대칭이라 두 확률이 함께 양수이거나 함께 $0$이므로 이 연쇄는 회로망의 걷기가 아니고, (2)와 어긋나지 않는다.
:::

:::exercise[목적지를 전도도에 비례해 고를 때의 평균 시간]
$V = \{1, \dots, r\}$이고 $(V, c)$는 연결 회로망이다.

1. 모든 $a \in V$에서
   $$
   \begin{aligned}
   &\sum_{b \in V} \frac{c_b}{c_V}\, \mu_{a,b} \\
   &\ = \frac{1}{2 c_V} \sum_{x \in V} \sum_{y \in V} c_x c_y \\
   &\qquad\qquad \cdot \operatorname{Reff}(x, y)
   \end{aligned}
   $$
   임을 증명하라. 오른쪽은 $a$와 무관하다.
2. 이 수를 이 회로망의 전이행렬의 케메니 상수로 읽을 수 있음을 설명하라.
3. $r \ge 2$이고 서로 다른 두 점 사이의 전도도가 모두 $1$이며 고리가 없을 때 이 수를 구하라.
:::

:::solution
**(1)** $T(a) = \sum_{x \in V} c_x \operatorname{Reff}(a, x)$로 쓰면 [[hitting-times-from-effective-resistances|유효저항으로 적는 첫 도달 시간]]의 (1)에 의해 $2\mu_{a,b} = c_V \operatorname{Reff}(a, b) + T(b) - T(a)$이다. $c_b$를 곱해 $b \in V$에서 더하면
$$
\begin{aligned}
&2 \sum_{b \in V} c_b\, \mu_{a,b} \\
&\ = c_V T(a) + \sum_{b \in V} c_b T(b) - c_V T(a) \\
&\ = \sum_{b \in V} c_b T(b)
\end{aligned}
$$
이고, 마지막 합은 $\sum_{x \in V} \sum_{y \in V} c_x c_y \operatorname{Reff}(x, y)$이다. $2 c_V$로 나누면 구하는 식이다.

**(2)** [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (2)와 (3)의 (ii)에 의해 전이행렬은 에르고딕 연쇄이고 고정 확률벡터의 성분은 $w_b = \frac{c_b}{c_V}$이다. 따라서 (1)의 왼쪽은 $\sum_{b \in V} w_b\, \mu_{a,b}$이고, [[kemeny-constant|케메니 상수]]의 (1)에 의해 이것이 케메니 상수이다. (1)은 회로망의 걷기에서 이 수가 출발점과 무관하다는 것을 다시 증명하고, 유효저항으로 적은 식을 준다.

**(3)** 모든 점에서 $c_x = r - 1$이고 $c_V = r(r - 1)$이다. [[effective-resistance-examples|유효저항의 계산 예]]의 (3)에 의해 서로 다른 두 점 사이의 유효저항은 $\frac{2}{r}$이고, 서로 다른 두 점의 순서쌍은 $r(r - 1)$개이다. 따라서 값은
$$
\frac{r(r - 1)(r - 1)^2 \cdot \frac{2}{r}}{2 r(r - 1)} = \frac{(r - 1)^2}{r}
$$
이다. $r = 2$이면 $\frac{1}{2}$이다. 이때 다음 걸음에 반드시 다른 점으로 가므로, 확률 $\frac{1}{2}$로 $0$걸음, 확률 $\frac{1}{2}$로 한 걸음이라는 평균과 맞다.
:::

:::exercise[두 점을 잇는 변을 더할 때의 통근 시간]
$G = (V, E)$는 연결 그래프이고 $V = \{1, \dots, r\}$이며 모든 꼭짓점의 차수가 $1$ 이상이다. $a$, $b$는 서로 다르고 이웃이 아닌 두 꼭짓점이다. $G$에 변 $\{a, b\}$를 더한 그래프를 $G'$이라 하자.

1. $G$에서 $\mu_{a,b} \ge 2$임을 보이고, $|E| \operatorname{Reff}(a, b) \ge 2$임을 보여라.
2. $a$와 $b$ 사이의 통근 시간은 $G$에서보다 $G'$에서 작음을 증명하라.
3. $n \ge 3$이고 $G$가 $1, 2, \dots, n$이 한 줄로 이어진 그래프, $a = 1$, $b = n$이라 하자. 이때 어느 두 점 사이의 통근 시간도 늘지 않고, $G$에서 이웃한 두 점 사이의 통근 시간은 바뀌지 않음을 보여라.
:::

:::solution
**(1)** $h(x) = \mu_{x,b}$로 쓰면 [[commute-time-identity|통근 시간 등식]]의 (1)에 의해 $a \ne b$에서 $\mathrm{L}_c h(a) = c_a$이다. $c_a$로 나누고 [[harmonic-function-on-a-network|회로망 위의 조화함수]]의 (1)을 쓰면
$$
\mu_{a,b} = 1 + \sum_{y \in \operatorname{nb}(a)} p(a, y)\, \mu_{y,b}
$$
이다. $b$는 $a$의 이웃이 아니므로 오른쪽의 $y$는 모두 $b$와 다르고, [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]의 (2)에 의해 $\mu_{y,b} \ge 1$이다. $p(a, y)$의 합은 $1$이므로 $\mu_{a,b} \ge 2$이다. $a$와 $b$를 맞바꾸어도 같으므로 통근 시간은 $4$ 이상이고, 통근 시간 등식의 (3)에 의해 $2|E| \operatorname{Reff}(a, b) \ge 4$이다.

**(2)** $R = \operatorname{Reff}(a, b)$를 $G$에서의 유효저항이라 하자. [[changing-one-edge|변 하나의 전도도 바꾸기]]의 (2)에서 $\varepsilon = 1$로 두면 $G'$에서의 유효저항은 $\frac{R}{1 + R}$이다. $G'$의 변은 $|E| + 1$개이므로 통근 시간 등식의 (3)에 의해 통근 시간은 $G$에서 $2|E|R$, $G'$에서 $\frac{2(|E| + 1)R}{1 + R}$이다. (1)에 의해 $|E|R \ge 2 > 1$이므로
$$
|E| + 1 < |E| + |E|R = |E|(1 + R)
$$
이고, 양수 $\frac{2R}{1 + R}$를 곱하면 $\frac{2(|E| + 1)R}{1 + R} < 2|E|R$이다.

**(3)** $G$의 변은 $n - 1$개이고 $G'$은 $n$개의 점이 둘러선 그래프이며 변은 $n$개이다. $1 \le i < j \le n$이고 $m = j - i$라 하자. [[effective-resistance-examples|유효저항의 계산 예]]의 (1)과 (2)에 의해 $i$와 $j$ 사이의 유효저항은 $G$에서 $m$, $G'$에서 $\frac{m(n - m)}{n}$이다. 통근 시간은
$$
\begin{gathered}
G\text{에서 } 2(n - 1)m, \\
G'\text{에서 } 2m(n - m)
\end{gathered}
$$
이다. $m \ge 1$이므로 $2m(n - m) \le 2m(n - 1)$이다. $G$에서 이웃한 두 점이면 $m = 1$이고 두 값은 모두 $2(n - 1)$이다.
:::
