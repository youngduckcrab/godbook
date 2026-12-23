---
title: 꼭짓점 하나 지우기
title_en: Eliminating a Vertex of a Network
aliases: [회로망의 점 지우기, 회로망 줄이기, 별-다각형 변환, vertex elimination in a network, network reduction, star-mesh transformation]
kind: theorem
field: probability
msc: ["31C20", "60J10", "05C50"]
level: undergrad
summary: 연결 회로망에서 점 하나를 지우고 그 점을 거쳐 가는 몫만큼 나머지 점들 사이의 전도도를 늘리면, 다시 연결 회로망이 되고 점의 전도도의 합과 나머지 점들 사이의 유효 전도도가 그대로라는 것을 증명한다. 새 회로망의 걷기는 원래 걷기에서 지운 점에 머무는 시간을 건너뛴 것이다.
requires: [weighted-network, path-space-of-a-network, harmonic-function-on-a-network, effective-conductance, function, set-operations, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, tail-of-a-sequence, limit-of-sum-and-product, series-indexed-from-zero, hitting-probability-in-a-network]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.4.1 Rayleigh's Monotonicity Law, Exercise 1.4.3 (p.54)"
    checked: original
    note: "출처 Exercise 1.4.3(p.54)은 네 점 a, b, r, s 만 남기고, i 에서 출발한 연쇄가 나머지 세 점 가운데 처음 들르는 점의 확률을 새 전이확률로 삼으면 가역 연쇄가 되어 휘트스톤 다리 꼴의 회로망에 대응한다는 것을 묻는다. 이 항목은 점을 하나씩 지우는 꼴이고, 자기 자신으로 돌아오는 확률을 버리지 않고 고리로 남겨 c′_x = c_x 가 되게 한 점이 다르다. 그 연습문제에서는 대각 성분이 0 이다. 진술과 증명은 이 사이트가 썼다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, $\operatorname{nb}(x)$, $c_x$, 고리, 연결 회로망은 [[weighted-network|회로망과 전도도]], $p(x, y)$와 경로 공간의 확률 $\mathrm{P}^x_N$은 [[path-space-of-a-network|회로망 위의 걷기와 경로 공간]]의 것이다. $\mathrm{L}_c$와 "$z$에서 조화"는 [[harmonic-function-on-a-network|회로망 위의 조화함수]], 가정 (F), 전압, 유효 전도도는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. 0부터 번호가 붙은 실수열의 극한은 [[hitting-probability-in-a-network|처음 벗어나는 점의 확률과 디리클레 문제]]의 것이다.

$(V, c)$가 연결 회로망이고 $V$는 두 점 이상이며 $z \in V$라 하자. $V$는 무한집합이어도 되고 $z$에 고리가 있어도 된다. $V' = V - \{z\}$, $\kappa = c_z - c(z, z)$로 둔다. 회로망과 전도도의 (4)에 의해 $\kappa > 0$이다. $x, y \in V'$에 대하여
$$
c'(x, y) = c(x, y) + \frac{c(x, z)\, c(z, y)}{\kappa}
$$
로 정하고, $(V', c')$을 $(V, c)$에서 $z$를 **지운 회로망**이라 한다. 다음이 성립한다.

1. (회로망) $(V', c')$은 연결 회로망이고 모든 $x \in V'$에서 $c'_x = c_x$이다. $x \in V'$이 $z$의 이웃이면 $c'(x, x) > 0$이다.
2. (조화함수)
   - (i) $v : V \to \mathbb{R}$가 $z$에서 조화인 것은 정확히
     $$
     \begin{aligned}
     &\kappa\, v(z) \\
     &\ = \sum_{y \in \operatorname{nb}(z) - \{z\}} c(z, y)\, v(y)
     \end{aligned}
     $$
     일 때이다. 따라서 함수 $V' \to \mathbb{R}$마다, 그것을 $V'$로의 제한으로 갖고 $z$에서 조화인 함수 $V \to \mathbb{R}$가 꼭 하나 있다.
   - (ii) $v : V \to \mathbb{R}$가 $z$에서 조화이고 $v' = v|_{V'}$이면 모든 $x \in V'$에서 $\mathrm{L}_{c'} v'(x) = \mathrm{L}_c v(x)$이다.
3. (유효 전도도) $(V, c)$, $A$, $B$가 (F)를 만족하고 $z \notin A \cup B$이면 $(V', c')$, $A$, $B$도 (F)를 만족한다. $(V', c')$에서 $A$와 $B$ 사이의 전압은 $(V, c)$에서의 전압의 $V'$로의 제한이고, 유효 전도도와 유효저항은 두 회로망에서 같다.
4. (걷기) $(V', c')$의 전이확률은 $x, y \in V'$에서
   $$
   \begin{aligned}
   &p'(x, y) = p(x, y) \\
   &\quad + \frac{p(x, z)\, p(z, y)}{1 - p(z, z)}
   \end{aligned}
   $$
   이다. $N \ge 0$에 대하여 $\omega(t) = y$이고 $1 \le j < t$인 모든 $j$에서 $\omega(j) = z$인 $1 \le t \le N$이 있을 확률을 $r_N(x, y)$라 하면($\mathrm{P}^x_N$으로 잰다), $N$이 커질 때 $r_N(x, y)$는 $p'(x, y)$로 수렴한다. 곧 $p'(x, y)$는 $x$를 떠난 걷기가 다음에 $V'$의 점에 있을 때 그 점이 $y$일 확률이다.
:::

:::english
Networks, $\operatorname{nb}(x)$, $c_x$, loops and connected networks are as in the entry on networks and conductances; $p(x, y)$ and the probability $\mathrm{P}^x_N$ on path spaces are as in the entry on random walk on a network and its path spaces. $\mathrm{L}_c$ and "harmonic at $z$" are as in the entry on harmonic functions on a network, and assumption (F), voltages and effective conductances are as in the entry on effective conductance and effective resistance. Limits of real sequences indexed from $0$ are as in the entry on exit probabilities and the Dirichlet problem on a network.

Let $(V, c)$ be a connected network, let $V$ have at least two points, and let $z \in V$. The set $V$ may be infinite, and $z$ may have a loop. Put $V' = V - \{z\}$ and $\kappa = c_z - c(z, z)$. By (4) of the entry on networks and conductances, $\kappa > 0$. For $x, y \in V'$ define
$$
c'(x, y) = c(x, y) + \frac{c(x, z)\, c(z, y)}{\kappa}
$$
and call $(V', c')$ the network obtained from $(V, c)$ by **eliminating** $z$. The following hold.

1. (Network) $(V', c')$ is a connected network, and $c'_x = c_x$ for every $x \in V'$. If $x \in V'$ is a neighbour of $z$, then $c'(x, x) > 0$.
2. (Harmonic functions)
   - (i) A function $v : V \to \mathbb{R}$ is harmonic at $z$ if and only if
     $$
     \begin{aligned}
     &\kappa\, v(z) \\
     &\ = \sum_{y \in \operatorname{nb}(z) - \{z\}} c(z, y)\, v(y).
     \end{aligned}
     $$
     Hence for every function $V' \to \mathbb{R}$ there is exactly one function $V \to \mathbb{R}$ that restricts to it on $V'$ and is harmonic at $z$.
   - (ii) If $v : V \to \mathbb{R}$ is harmonic at $z$ and $v' = v|_{V'}$, then $\mathrm{L}_{c'} v'(x) = \mathrm{L}_c v(x)$ for every $x \in V'$.
3. (Effective conductance) If $(V, c)$, $A$, $B$ satisfy (F) and $z \notin A \cup B$, then $(V', c')$, $A$, $B$ also satisfy (F). The voltage between $A$ and $B$ in $(V', c')$ is the restriction to $V'$ of the voltage in $(V, c)$, and the effective conductance and the effective resistance are the same in the two networks.
4. (Walk) The transition probabilities of $(V', c')$ are, for $x, y \in V'$,
   $$
   \begin{aligned}
   &p'(x, y) = p(x, y) \\
   &\quad + \frac{p(x, z)\, p(z, y)}{1 - p(z, z)}.
   \end{aligned}
   $$
   For $N \ge 0$ let $r_N(x, y)$ be the probability (measured by $\mathrm{P}^x_N$) that there is $1 \le t \le N$ with $\omega(t) = y$ and $\omega(j) = z$ for every $1 \le j < t$. Then $r_N(x, y)$ converges to $p'(x, y)$ as $N$ grows. That is, $p'(x, y)$ is the probability that, after leaving $x$, the walk is at $y$ the next time it is at a point of $V'$.
:::

## 직관

$z$를 보지 못하는 사람이 걷기를 지켜본다고 합시다. 걷는 이가 $z$에 들어가면 눈앞에서 사라졌다가, 얼마 뒤 $z$의 어떤 이웃에서 다시 나타납니다. 이 사람에게는 $x$에서 $y$로 곧장 간 것과 $x$에서 $z$를 거쳐 $y$로 간 것이 구별되지 않습니다. 두 확률을 더한 것이 $p'(x, y)$입니다. $x$에서 $z$에 들어갔다가 $x$로 다시 나오면 제자리에 머문 것처럼 보이므로, 이웃이던 점마다 고리가 생깁니다.

전류로 보면 $z$에서는 들어온 전류가 모두 나갑니다. 그래서 $z$의 전위는 이웃들의 전위의 가중평균으로 정해지고, $z$를 거쳐 $x$에서 $y$로 가는 전류를 $x$와 $y$ 사이의 도선 하나가 대신 나를 수 있습니다. 그 도선의 전도도가 $\frac{c(x, z)\, c(z, y)}{\kappa}$입니다.

점을 하나씩 지워 나가면 유한한 회로망은 마지막에 두 점만 남고, 두 점 사이의 전도도가 곧 유효 전도도입니다. 연립방정식에서 미지수를 하나씩 없애는 것과 같은 일을 그림 위에서 합니다.

## 증명

:::idea
$z$에서 조화라는 식을 $v(z)$에 대해 풀어 $\mathrm{L}_c v(x)$의 $y = z$ 항에 넣는다. 나머지는 계산이다.
:::

:::hint
$\sum_{y \in \operatorname{nb}(z) - \{z\}} c(z, y) = \kappa$입니다. $x$에서 $y$로 가는 단순 경로는 $z$를 많아야 한 번 지납니다.
:::

:::proof
$z$의 이웃 가운데 $z$가 아닌 것의 집합을 $M = \operatorname{nb}(z) - \{z\}$라 한다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)에 의해 $\sum_{y \in M} c(z, y) = \kappa$이다.

**(1)의 증명.** $c'$은 $0$ 이상이고 $c$가 대칭이므로 대칭이다. $x \in V'$이라 하자. $c'(x, y) > 0$이면 $y \in \operatorname{nb}(x)$이거나 $y \in M$이므로, 그런 $y$의 집합은 유한집합 $S = (\operatorname{nb}(x) - \{z\}) \cup M$의 부분집합이다. $S$ 위에서 더하면 회로망과 전도도의 (1)의 (ii)와 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
&\sum_{y \in S} c'(x, y) \\
&\ = \sum_{y \in S} c(x, y) + \frac{c(x, z)}{\kappa} \sum_{y \in S} c(z, y) \\
&\ = \bigl(c_x - c(x, z)\bigr) + \frac{c(x, z)}{\kappa} \cdot \kappa \\
&\ = c_x > 0
\end{aligned}
$$
이다. 합이 양수이므로 $c'(x, y) > 0$인 $y$가 있다. 따라서 $(V', c')$은 회로망이고 $c'_x = c_x$이다. $c(x, z) > 0$이면 $c'(x, x) \ge \frac{c(x, z)^2}{\kappa} > 0$이다.

연결을 보인다. $x, y \in V'$이고 $\omega$를 $(V, c)$에서 $x$에서 $y$로 가는 $n$걸음 단순 경로라 하자(회로망과 전도도의 (2)의 (ii)). $\omega$가 $z$를 지나지 않으면 $c' \ge c$이므로 $(V', c')$의 경로이다. $\omega(h) = z$이면 $0 < h < n$이고 그런 $h$는 하나뿐이다. $c'(\omega(h - 1), \omega(h + 1)) \ge \frac{c(\omega(h - 1), z)\, c(z, \omega(h + 1))}{\kappa} > 0$이므로, $\omega$에서 시각 $h$를 뺀 것은 $(V', c')$에서 $x$에서 $y$로 가는 $(n - 1)$걸음 경로이다.

**(2)의 증명.** (i) $y = z$인 항은 $0$이므로
$$
\begin{aligned}
\mathrm{L}_c v(z) &= \sum_{y \in M} c(z, y)\bigl(v(z) - v(y)\bigr) \\
&= \kappa\, v(z) - \sum_{y \in M} c(z, y)\, v(y)
\end{aligned}
$$
이다. $\kappa > 0$이므로 첫 문장이 따른다. 오른쪽에는 $V'$에서의 값만 나오므로 둘째 문장이 따른다.

(ii) $x \in V'$이고 $S$가 (1)의 증명의 것이라 하자. $S$ 밖의 $y \in V'$에서 $c'(x, y) = 0$이므로 $\mathrm{L}_{c'} v'(x)$는 $S$ 위의 합이고
$$
\begin{aligned}
&\mathrm{L}_{c'} v'(x) \\
&\ = \sum_{y \in S} c(x, y)\bigl(v(x) - v(y)\bigr) \\
&\quad + \frac{c(x, z)}{\kappa} \sum_{y \in M} c(z, y) \\
&\qquad\quad \cdot \bigl(v(x) - v(y)\bigr)
\end{aligned}
$$
이다. (i)에 의해 $\sum_{y \in M} c(z, y)(v(x) - v(y)) = \kappa v(x) - \kappa v(z)$이므로 둘째 합의 항은 $c(x, z)(v(x) - v(z))$이다. 이것은 $\mathrm{L}_c v(x)$에서 $y = z$인 항이고, 첫째 합은 나머지 항의 합이다.

**(3)의 증명.** $A$, $B$는 $V'$의 부분집합이고 $V' - (A \cup B)$는 유한집합 $V - (A \cup B)$의 부분집합이므로 (F)가 성립한다. $u$를 $(V, c)$에서의 전압이라 하면 $z \notin A \cup B$이므로 $u$는 $z$에서 조화이다. (2)의 (ii)에 의해 $u|_{V'}$은 $V' - (A \cup B)$에서 조화이고 $A$에서 $1$, $B$에서 $0$이므로 $(V', c')$에서의 전압이다. 다시 (2)의 (ii)에 의해 $A$에서의 $\mathrm{L}$의 값이 같으므로 유효 전도도가 같다.

**(4)의 증명.** $1 - p(z, z) = \frac{\kappa}{c_z} > 0$이다. $c'_x = c_x$이므로
$$
\begin{aligned}
p'(x, y) &= \frac{c(x, y)}{c_x} \\
&\quad + \frac{c(x, z)}{c_x} \cdot \frac{c(z, y)}{c_z} \cdot \frac{c_z}{\kappa}
\end{aligned}
$$
이고 이것은 진술의 식이다. $r_N(x, y)$의 사건에서 조건의 $t$는 $\omega(t) \ne z$인 $1$ 이상의 가장 작은 시각이므로 하나로 정해진다. 걷기의 (2)에 의해 $t$가 정해진 사건의 확률은 $\operatorname{Pa}_t(x)$의 경로 하나의 확률이고, $t = 1$이면 $p(x, y)$, $t \ge 2$이면 $p(x, z)\, p(z, z)^{t-2}\, p(z, y)$이다($x$에서 $z$를 거쳐 가는 경로가 없으면 $0$이고 식도 $0$이다). 따라서 $N \ge 2$이면
$$
\begin{aligned}
&r_N(x, y) = p(x, y) \\
&\ + p(x, z)\, p(z, y) \sum_{k=0}^{N-2} p(z, z)^k
\end{aligned}
$$
이다. $0 \le p(z, z) < 1$이므로 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 (13)의 (ii)에 의해 합은 $\frac{1}{1 - p(z, z)}$로 수렴한다. [[limit-of-sum-and-product]]의 (1), (5)와 [[tail-of-a-sequence]]의 (2)를 쓰면 $r_N(x, y)$의 극한은 $p'(x, y)$이다.
:::

## 예시와 반례

:::example[네 점 회로망에서 4 를 지우기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$, $c(3, 3) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $z = 4$이면 $\kappa = 4$입니다. $c'(1, 3) = 0 + \frac{1 \cdot 3}{4} = \frac{3}{4}$, $c'(1, 1) = \frac{1}{4}$, $c'(3, 3) = 1 + \frac{9}{4} = \frac{13}{4}$이고 $c'(1, 2) = 2$, $c'(2, 3) = 1$은 그대로입니다. $c'_1 = 2 + \frac{3}{4} + \frac{1}{4} = 3 = c_1$이고 $c'_3 = 1 + \frac{3}{4} + \frac{13}{4} = 5 = c_3$입니다.
:::

:::example[하나 더 지워 유효 전도도 구하기]
앞의 결과에서 $2$를 지웁니다. $\kappa = 2 + 1 = 3$이므로 $1$과 $3$ 사이의 전도도는 $\frac{3}{4} + \frac{2 \cdot 1}{3} = \frac{17}{12}$가 됩니다. 남은 점이 둘이므로 이 수가 $\operatorname{Ceff}(1, 3)$입니다. 처음부터 $u(2)$와 $u(4)$를 풀어 얻은 값과 같습니다.
:::

:::counterexample[지울 점이 $A$ 에 들어 있을 때]
$V = \{1, 2, 3\}$이고 $c(1, 2) = c(2, 3) = 1$(대칭이고 나머지는 $0$)이라 합시다. $A = \{1, 2\}$, $B = \{3\}$이면 $\operatorname{Ceff}(A, B) = 1$입니다. $2$를 지우면 $c'(1, 3) = \frac{1}{2}$이고, 남은 $\{1\}$과 $\{3\}$ 사이의 유효 전도도는 $\frac{1}{2}$입니다. 전위를 붙들어 둔 점은 들어온 전류가 모두 나가는 점이 아니므로 지울 수 없습니다.
:::

## 확인 질문

:::check[$V$ 가 두 점 $x$, $z$ 뿐일 때 $z$ 를 지우면 무엇이 남는가?]
점 $x$ 하나와 고리입니다. $\kappa = c(z, x)$이므로 $c'(x, x) = c(x, x) + \frac{c(x, z)^2}{c(x, z)} = c(x, x) + c(x, z) = c_x$입니다. $z$를 보지 못하는 사람에게 걷는 이는 늘 $x$에 있는 것으로 보입니다.
:::

:::check[점이 셋 이상일 때 두 점 $z$, $w$ 를 지우는 순서를 바꾸면 결과가 달라지는가?]
달라지지 않습니다. $z$를 먼저 지우면 $w$의 $\kappa$는 $c'_w - c'(w, w) = c_w - c(w, w) - \frac{c(w, z)^2}{\kappa_z}$입니다($\kappa_z = c_z - c(z, z)$, $\kappa_w = c_w - c(w, w)$). 두 번 지운 뒤의 전도도에서 $c(x, y)$를 뺀 것을 통분하면 분모는 $\kappa_z \kappa_w - c(z, w)^2$이고 분자는 $c(x, z)\, c(z, y)\, \kappa_w + c(x, w)\, c(w, y)\, \kappa_z + c(z, w)\bigl(c(x, z)\, c(w, y) + c(x, w)\, c(z, y)\bigr)$입니다. $z$와 $w$를 맞바꾸어도 같은 식입니다.
:::
