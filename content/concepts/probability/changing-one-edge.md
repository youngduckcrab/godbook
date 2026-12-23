---
title: 변 하나의 전도도 바꾸기
title_en: Changing the Conductance of One Edge
aliases: [변 하나를 더하거나 지울 때의 유효저항, 변을 지운 회로망의 유효저항, changing one conductance, effective resistance after adding or removing an edge]
kind: proposition
field: probability
msc: ["94C05", "31C20", "05C50"]
level: undergrad
summary: 유한한 연결 회로망에서 두 점 사이의 전도도 하나만 바꿀 때 모든 유효저항이 어떻게 달라지는지를 식으로 적는다. 달라지는 양은 바꾼 두 점 사이의 전위차의 제곱에 비례한다. 여기서 전도도를 늘리면 유효저항이 커지지 않는다는 것과, 변을 지워도 연결이 끊기지 않을 조건이 전도도와 유효저항의 곱이 1 보다 작은 것임을 얻는다.
requires: [weighted-network, harmonic-function-on-a-network, effective-conductance, series-and-parallel-laws, unit-current-potential, effective-resistance-metric, rayleigh-monotonicity, function, set-operations, real-number-arithmetic, order-properties-of-reals]
proof: full
sources:
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric, 단조성에 관한 문장 (p.5), Theorem 3 과 증명, Corollary 1, Corollary 2 (p.6), Theorem 4 뒤의 예 (p.7)"
    checked: original
    note: "Theorem 3 은 변의 전도도가 모두 1 인 그래프에서 지워도 연결이 끊기지 않는 변 ab 를 지우면 a 와 b 사이의 유효저항이 R_ab/(1 − R_ab) 가 된다는 것이고, 지운 변과 나머지를 병렬로 보아 증명한다. (2)에서 ε = −1 로 둔 경우이다. Corollary 1 은 늘어난 양이 R_ab²/(1 − R_ab) 라는 것이고, Corollary 2 는 점이 n 개인 그래프에서 이 양이 순환 그래프일 때 가장 크고 완전그래프일 때 가장 작다는 것이다. p.5 는 변을 지우면 어느 두 점 사이의 유효저항도 줄지 않는다고 적는데, (4)에서 ε < 0 인 경우이다. 출처의 이 정리는 지운 변의 두 끝 사이의 유효저항만 다루고, (1)은 다른 두 점 사이도 담는다. (1)과 (3), (4)의 증명은 이 사이트가 적었다. p.7 은 순환 그래프와 완전그래프, 정육면체에서 변 하나를 지웠을 때의 도달 시간을 셈하며, '정육면체에서 변 하나를 지울 때' 의 도달 시간 15.4 는 거기에 있는 값이다."
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.4.1 Rayleigh's Monotonicity Law (p.52–53), Exercise 1.4.1 (p.53); 1.4.2 (p.56–60), Exercise 1.4.6, Exercise 1.4.7 (p.60), Exercise 1.4.8 (p.61); 1.4.3 A Markov chain proof of the Monotonicity Law (p.61–63), Exercise 1.4.10, Exercise 1.4.11 (p.64)"
    checked: original
    note: "p.53 의 단조성 법칙은 저항을 늘리면 두 점 사이의 유효저항이 줄지 않는다는 것이고, 출처는 에너지의 최솟값으로 증명한다. (4)는 전도도 하나를 늘리는 경우를 (1)의 식에서 바로 읽은 것이다. Exercise 1.4.6(p.60)은 두 점의 전압이 같으면 그 사이의 전도도를 바꾸어도 벗어날 확률이 그대로라는 것을 묻고, (4)의 등호 조건이 유효저항에서 이에 해당한다. Exercise 1.4.7(p.60)은 유효저항을 저항 R_rs 로 미분하면 i_rs² 이라는 것이고, (1)에서 전위차의 제곱이 나오는 것과 같은 사실을 아주 작은 변화에서 적은 것이다. Exercise 1.4.8(p.61)은 두 점 사이에 전도도 ε 를 더할 때 벗어날 확률이 얼마나 달라지는지를 더하기 전의 걷기의 방문 횟수로 적게 한다. 1.4.2(p.56–60)는 r 과 s 사이에 다리를 더했을 때 벗어날 확률이 (v_r − v_s)d^(ε) 만큼 커진다는 것을 보이는데, d^(ε) 는 다리를 더한 뒤 r 에서 s 로 다리를 건너는 횟수의 차의 기댓값이다. 1.4.3(p.61–63)은 이 증가를 흡수 연쇄의 근본 행렬로 셈해 p_esc 가 (εc/C_a)(B_sb − B_rb)² 만큼 커진다는 정확한 식을 얻는다. B_xb 는 x 에서 출발해 a 보다 b 에 먼저 닿을 확률이고, C_a 를 곱하면 유효 전도도의 변화이다. 전위차의 제곱에 ε 와 양수인 인수를 곱한다는 점에서 (1)과 같은 꼴이고, (1)은 이것을 유효저항으로, 더하기 전의 유효저항 하나만 분모에 나오게 적은 것이다. 출처의 계산은 행렬에 열벡터와 행벡터의 곱을 더했을 때의 역행렬의 식(Exercise 1.4.10)을 쓰고, 그 식의 조건 kNh ≠ 1 이 (1)의 분모에 해당한다. Exercise 1.4.1(p.53)은 유효저항이 저항 하나의 오목함수라는 것을 묻는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이고, $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. $\varphi_{a,b}$와 $\operatorname{Reff}(a, a) = 0$이라는 약속은 [[unit-current-potential|단위 전류의 전위]]의 것이다. $(V, c)$는 연결 회로망이고 $V$는 유한집합이며, $s$와 $t$는 $V$의 서로 다른 두 점이라 하자. $c(s, t) = 0$이어도 된다.

실수 $\varepsilon$에 대하여
$$
\begin{aligned}
&\tilde{c}(s, t) = \tilde{c}(t, s) \\
&\quad = c(s, t) + \varepsilon
\end{aligned}
$$
로 두고 다른 $(x, y)$에서는 $\tilde{c}(x, y) = c(x, y)$로 둔다. (1), (2), (4)에서 $\varepsilon$은 $(V, \tilde{c})$가 연결 회로망이 되는 실수이고, $(V, \tilde{c})$에서의 유효저항을 $\widetilde{\operatorname{Reff}}$로 쓴다. $\varepsilon \ge 0$이면 이 조건은 언제나 성립한다. $a, b \in V$에 대하여 $\delta = \varphi_{a,b}(s) - \varphi_{a,b}(t)$로 쓴다. 다음이 성립한다.

1. (모든 유효저항의 변화) $1 + \varepsilon \operatorname{Reff}(s, t) > 0$이고, 모든 $a, b \in V$에서
   $$
   \begin{aligned}
   &\widetilde{\operatorname{Reff}}(a, b) \\
   &\ = \operatorname{Reff}(a, b) - \frac{\varepsilon\, \delta^2}{1 + \varepsilon \operatorname{Reff}(s, t)}
   \end{aligned}
   $$
   이다.
2. (바꾼 두 점 사이)
   $$
   \widetilde{\operatorname{Reff}}(s, t) = \frac{\operatorname{Reff}(s, t)}{1 + \varepsilon \operatorname{Reff}(s, t)}
   $$
   이다.
3. (변을 지워도 연결인 조건) $c(s, t) > 0$이라 하자. $c(s, t) \operatorname{Reff}(s, t) \le 1$이다. $\varepsilon = -c(s, t)$일 때의 $\tilde{c}$, 곧 $s$와 $t$ 사이의 전도도만 $0$으로 바꾼 $\tilde{c}$에 대하여, $(V, \tilde{c})$가 연결 회로망인 것은 정확히 $c(s, t) \operatorname{Reff}(s, t) < 1$일 때이다.
4. (늘릴 때와 줄일 때) $\varepsilon > 0$이면 모든 $a, b \in V$에서 $\widetilde{\operatorname{Reff}}(a, b) \le \operatorname{Reff}(a, b)$이고, $\varepsilon < 0$이면 $\widetilde{\operatorname{Reff}}(a, b) \ge \operatorname{Reff}(a, b)$이다. $\varepsilon \ne 0$일 때 등호가 성립하는 것은 정확히 $\varphi_{a,b}(s) = \varphi_{a,b}(t)$일 때이다.
:::

:::english
Networks $(V, c)$ and connected networks are as in the entry on networks and conductances, and $\operatorname{Reff}(a, b)$ is as in the entry on effective conductance and effective resistance. The potential $\varphi_{a,b}$ and the convention $\operatorname{Reff}(a, a) = 0$ are as in the entry on the potential of a unit current. Let $(V, c)$ be a connected network with $V$ finite, and let $s$ and $t$ be two distinct points of $V$. The case $c(s, t) = 0$ is allowed.

For a real number $\varepsilon$ put
$$
\begin{aligned}
&\tilde{c}(s, t) = \tilde{c}(t, s) \\
&\quad = c(s, t) + \varepsilon
\end{aligned}
$$
and $\tilde{c}(x, y) = c(x, y)$ for all other $(x, y)$. In (1), (2) and (4) let $\varepsilon$ be a real number for which $(V, \tilde{c})$ is a connected network, and write $\widetilde{\operatorname{Reff}}$ for the effective resistance in $(V, \tilde{c})$. For $\varepsilon \ge 0$ this condition always holds. For $a, b \in V$ write $\delta = \varphi_{a,b}(s) - \varphi_{a,b}(t)$. The following hold.

1. (The change of all effective resistances) We have $1 + \varepsilon \operatorname{Reff}(s, t) > 0$, and for all $a, b \in V$
   $$
   \begin{aligned}
   &\widetilde{\operatorname{Reff}}(a, b) \\
   &\ = \operatorname{Reff}(a, b) - \frac{\varepsilon\, \delta^2}{1 + \varepsilon \operatorname{Reff}(s, t)}.
   \end{aligned}
   $$
2. (Between the two changed points)
   $$
   \widetilde{\operatorname{Reff}}(s, t) = \frac{\operatorname{Reff}(s, t)}{1 + \varepsilon \operatorname{Reff}(s, t)}.
   $$
3. (When the network stays connected after removing an edge) Let $c(s, t) > 0$. Then $c(s, t) \operatorname{Reff}(s, t) \le 1$. For the function $\tilde{c}$ with $\varepsilon = -c(s, t)$, in which only the conductance between $s$ and $t$ is replaced by $0$, $(V, \tilde{c})$ is a connected network exactly when $c(s, t) \operatorname{Reff}(s, t) < 1$.
4. (Increasing and decreasing) If $\varepsilon > 0$, then $\widetilde{\operatorname{Reff}}(a, b) \le \operatorname{Reff}(a, b)$ for all $a, b \in V$, and if $\varepsilon < 0$, then $\widetilde{\operatorname{Reff}}(a, b) \ge \operatorname{Reff}(a, b)$. For $\varepsilon \ne 0$ equality holds exactly when $\varphi_{a,b}(s) = \varphi_{a,b}(t)$.
:::

## 직관

$a$에서 $b$로 단위 전류가 흐르고 있을 때 $s$와 $t$ 사이에 새 도선을 걸었다고 합시다. 두 점의 전위가 같으면 새 도선에는 전류가 흐르지 않고 아무것도 달라지지 않습니다. 전위가 다르면 새 도선으로 전류가 새어 나가고, 그만큼 $s$와 $t$ 사이에 거꾸로 흐르는 전류를 겹친 셈이 됩니다. 겹친 뒤의 전위도 전에 있던 전위 둘로 적을 수 있어서 식이 나옵니다.

$\delta$가 제곱으로 들어가는 것은 전위차가 두 번 쓰이기 때문입니다. 새 도선으로 흐르는 전류의 양이 $\delta$에 비례하고, 그 전류가 $a$와 $b$의 전위차를 바꾸는 정도가 상반성에 의해 다시 $\delta$에 비례합니다. 제곱이라서 $s$와 $t$ 가운데 어느 쪽의 전위가 높든 결과가 같습니다.

분모의 $1 + \varepsilon \operatorname{Reff}(s, t)$는 전도도를 줄일 때 중요합니다. 변을 지우는 것은 $\varepsilon = -c(s, t)$로 두는 것이고, $c(s, t) \operatorname{Reff}(s, t)$가 $1$에 가까우면 분모가 $0$에 가까워 $s$와 $t$ 사이의 유효저항이 매우 커집니다. 곱이 꼭 $1$이면 변을 지울 때 두 점을 잇는 길이 사라집니다.

(4)에서 전도도를 늘리는 쪽은 [[rayleigh-monotonicity|레일리의 단조성]]의 (2)를 유한한 회로망의 두 점 $a$, $b$와 전도도 하나에 쓴 것과 같습니다. (1)은 줄어드는 양이 얼마인지까지 알려 줍니다.

## 증명

:::idea
새 회로망에서 단위 전류의 전위가 되는 함수를 $\varphi_{a,b} - \lambda\varphi_{s,t}$ 꼴로 찾는다. $\varepsilon$이 음수일 때 분모가 양수라는 것은 병렬 법칙으로 보인다.
:::

:::hint
함수 $w$에 대하여 $\mathrm{L}_{\tilde{c}} w$와 $\mathrm{L}_c w$는 $s$와 $t$에서만 다르고, 그 차는 $w(s) - w(t)$로 적힙니다.
:::

:::proof
$R = \operatorname{Reff}$, $\widetilde{R} = \widetilde{\operatorname{Reff}}$로 쓴다. $\varepsilon \ge 0$이면 $\tilde{c} \ge c$이고 $\tilde{c}(x, y) > 0$인 $y$는 $c(x, y) > 0$인 $y$에 많아야 하나가 더해진 것이므로 $(V, \tilde{c})$는 연결 회로망이다.

**(1)의 증명.** $\varepsilon \ge 0$이면 $1 + \varepsilon R(s, t) \ge 1$이다. $\varepsilon < 0$이라 하자. $(V, c)$는 연결 회로망 $(V, \tilde{c})$에서 $s$와 $t$ 사이의 전도도를 $-\varepsilon$만큼 늘린 것이므로, [[series-and-parallel-laws|직렬과 병렬]]의 (1)에 의해
$$
\frac{1}{R(s, t)} = \frac{1}{\widetilde{R}(s, t)} - \varepsilon
$$
이다. 따라서 $\frac{1}{R(s, t)} + \varepsilon > 0$이고, 양변에 $R(s, t) > 0$을 곱하면 $1 + \varepsilon R(s, t) > 0$이다.

$w : V \to \mathbb{R}$이면 $\tilde{c}$와 $c$는 $(s, t)$와 $(t, s)$에서만 다르므로 모든 $x \in V$에서
$$
\begin{aligned}
&\mathrm{L}_{\tilde{c}} w(x) = \mathrm{L}_c w(x) \\
&\quad + \varepsilon\bigl(w(s) - w(t)\bigr) \\
&\qquad \cdot \bigl([x = s] - [x = t]\bigr)
\end{aligned}
$$
이다. $a, b \in V$에 대하여
$$
\begin{gathered}
\lambda = \frac{\varepsilon\delta}{1 + \varepsilon R(s, t)}, \\
w = \varphi_{a,b} - \lambda\, \varphi_{s,t}
\end{gathered}
$$
로 두자. $\varphi_{s,t}(s) - \varphi_{s,t}(t) = R(s, t)$이므로
$$
\begin{aligned}
w(s) - w(t) &= \delta - \lambda R(s, t) \\
&= \frac{\delta}{1 + \varepsilon R(s, t)}
\end{aligned}
$$
이고, 따라서 $\varepsilon(w(s) - w(t)) = \lambda$이다. $\mathrm{L}_c w(x) = [x = a] - [x = b] - \lambda([x = s] - [x = t])$이므로 모든 $x$에서 $\mathrm{L}_{\tilde{c}} w(x) = [x = a] - [x = b]$이다. $(V, \tilde{c})$에서 단위 전류의 전위의 (1)의 (iii)을 쓰면 $\widetilde{R}(a, b) = w(a) - w(b)$이고, 같은 항목의 (5)에 의해 $\varphi_{s,t}(a) - \varphi_{s,t}(b) = \varphi_{a,b}(s) - \varphi_{a,b}(t) = \delta$이므로
$$
\begin{aligned}
\widetilde{R}(a, b) &= R(a, b) - \lambda\delta \\
&= R(a, b) - \frac{\varepsilon\delta^2}{1 + \varepsilon R(s, t)}
\end{aligned}
$$
이다.

**(2)의 증명.** $a = s$, $b = t$이면 $\delta = R(s, t)$이다. (1)에 넣어 통분한다.

**(4)의 증명.** (1)에서 분모는 양수이고 $\delta^2 \ge 0$이다. $\varepsilon \ne 0$이면 빼는 항은 $\delta = 0$일 때에만 $0$이다.

**(3)의 증명.** 첫 부등식은 [[effective-resistance-metric|유효저항은 거리이다]]의 (4)이다. $(V, \tilde{c})$가 연결 회로망이면 $\varepsilon = -c(s, t)$에 (1)을 써서 $1 - c(s, t) R(s, t) > 0$을 얻는다.

거꾸로 $(V, \tilde{c})$가 연결 회로망이 아니라고 하고 $c(s, t) R(s, t) = 1$을 보이자. $x \ne y$이면 $\hat{c}(x, y) = \tilde{c}(x, y)$, $\hat{c}(x, x) = 1$로 두면 $(V, \hat{c})$은 회로망이다. 이것은 연결 회로망이 아니다. 연결 회로망이라면 $V$가 두 점 이상이므로 회로망과 전도도의 (4)에 의해 모든 점에 자기 자신이 아닌 이웃이 있고, 유효 전도도와 유효저항의 (5)의 (i)로 고리의 전도도를 $c(x, x)$로 바꾼 $(V, \tilde{c})$도 연결 회로망이 되어 모순이다.

$(V, \hat{c})$에서 $s$로부터 가는 경로가 있는 점 전체를 $V_1$이라 하자. $t \in V_1$이면, $(V, c)$의 경로에서 $s$와 $t$ 사이를 바로 건너는 걸음을 $(V, \hat{c})$에서 $s$와 $t$를 잇는 경로나 그것을 거꾸로 읽은 것으로 바꾸어, 모든 두 점을 $(V, \hat{c})$의 경로로 이을 수 있다. 이것은 $(V, \hat{c})$이 연결 회로망이 아니라는 것과 어긋난다. 그러므로 $s \in V_1$이고 $t \notin V_1$이다. $z \in V_1$, $y \in V - V_1$이고 $c(z, y) > 0$이면 $\hat{c}(z, y) = 0$이어야 하므로 $(z, y)$는 $(s, t)$이거나 $(t, s)$이고, $t \notin V_1$이므로 $(z, y) = (s, t)$이다.

$V_1$에서 $g = \frac{1}{c(s, t)}$이고 $V - V_1$에서 $g = 0$인 함수 $g$를 생각하자. 이웃한 두 점에서 $g$의 값이 다른 것은 $s$와 $t$뿐이므로 $\mathrm{L}_c g(s) = 1$, $\mathrm{L}_c g(t) = -1$이고 다른 점에서 $\mathrm{L}_c g = 0$이다. $g(t) = 0$이므로 단위 전류의 전위의 (1)의 (ii)에 의해 $g = \varphi_{s,t}$이고, $R(s, t) = g(s) = \frac{1}{c(s, t)}$이다.
:::

## 예시와 반례

:::example[네 점이 둘러선 그래프에 대각선 하나를 더할 때]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{1, 4\}$인 그래프에서 $\operatorname{Reff}(1, 3) = 1$, $\operatorname{Reff}(1, 2) = \frac{3}{4}$입니다. $s = 1$, $t = 3$, $\varepsilon = 1$로 대각선을 더하면 (2)에 의해 $\widetilde{\operatorname{Reff}}(1, 3) = \frac{1}{2}$입니다. $\varphi_{1,2}$의 값은 $\frac{3}{4}$, $0$, $\frac{1}{4}$, $\frac{1}{2}$이고 $\delta = \frac{1}{2}$이므로 $\widetilde{\operatorname{Reff}}(1, 2) = \frac{3}{4} - \frac{1}{4} \cdot \frac{1}{2} = \frac{5}{8}$입니다. $2$와 $4$ 사이에서는 $1$과 $3$의 전위가 같아서 유효저항이 $1$ 그대로입니다.
:::

:::example[정육면체에서 변 하나를 지울 때]
이웃한 두 점 $s$, $t$ 사이의 유효저항은 $\frac{7}{12}$입니다. 변 $\{s, t\}$를 지우면 (2)에 의해 $\frac{7}{12} \div \frac{5}{12} = \frac{7}{5}$가 됩니다. 남은 변은 $11$개이므로 두 점 사이의 통근 시간은 $22 \cdot \frac{7}{5} = \frac{154}{5}$이고, 지운 뒤에도 두 점을 맞바꾸는 대칭이 있으므로 한쪽으로 가는 시간은 $\frac{77}{5} = 15.4$입니다. 지우기 전에는 $7$이었습니다.
:::

:::counterexample[변을 지우면 연결이 끊기는 경우의 식 (2)]
점 $1$, $2$, $3$이 한 줄로 이어진 그래프에서 $c(1, 2) \operatorname{Reff}(1, 2) = 1$입니다. 변 $\{1, 2\}$를 지우면 (2)의 분모가 $1 - 1 = 0$이 되어 식이 뜻을 잃습니다. 지운 뒤에는 $1$에서 $2$로 가는 경로가 없고 $1$은 이웃이 없어, 회로망의 조건부터 성립하지 않습니다.
:::

## 확인 질문

:::check[$s$ 와 $t$ 를 맞바꾸어 적으면 (1)의 식이 달라지는가?]
달라지지 않습니다. $\delta$의 부호가 바뀌지만 제곱으로 들어가고, $\operatorname{Reff}(t, s) = \operatorname{Reff}(s, t)$입니다. $a$와 $b$를 맞바꾸어도 단위 전류의 전위의 (4)에 의해 $\delta$의 부호만 바뀝니다.
:::

:::check[$\varepsilon$ 을 아주 크게 하면 유효저항은 무엇에 가까워지는가?]
$\frac{\varepsilon}{1 + \varepsilon \operatorname{Reff}(s, t)}$는 $\frac{1}{\operatorname{Reff}(s, t)}$에 가까워지므로 $\widetilde{\operatorname{Reff}}(a, b)$는 $\operatorname{Reff}(a, b) - \frac{\delta^2}{\operatorname{Reff}(s, t)}$에 가까워집니다. $a = s$, $b = t$이면 이 값은 $0$입니다. $s$와 $t$를 저항이 거의 없는 도선으로 이은 것에 해당합니다.
:::
