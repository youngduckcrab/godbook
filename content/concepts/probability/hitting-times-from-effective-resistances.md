---
title: 유효저항으로 적는 첫 도달 시간
title_en: Hitting Times from Effective Resistances
aliases: [도달 시간의 유효저항 공식, 도달 시간의 순환 등식, 회로망의 평균 귀환 시간, hitting time formula, cyclic identity for hitting times]
kind: theorem
field: probability
msc: ["60J10", "60J45", "94C05"]
level: undergrad
summary: 유한한 연결 회로망에서 한 점에서 다른 점까지의 평균 첫 도달 시간을 유효저항들로 적는 공식을 증명한다. 세 점을 한 바퀴 도는 시간은 도는 방향과 무관하고, 건너갈 길이 하나뿐인 곳을 건너는 시간은 떠나는 쪽의 전도도만으로 정해진다. 회로망의 대칭이 두 점을 맞바꾸면 가는 시간과 오는 시간이 같다.
requires: [weighted-network, examples-of-networks, harmonic-function-on-a-network, effective-conductance, unit-current-potential, effective-resistance-metric, commute-time-identity, finite-networks-and-reversible-chains, mean-first-passage-and-recurrence-times, mean-recurrence-time-theorem, graph, function, injective-surjective-bijective, set-operations, real-number-arithmetic, sum-over-a-finite-set]
proof: full
sources:
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "2 Return times, Theorem 1 (p.2), Theorem 2 와 증명 (p.3–4); 3 Networks which are nearly symmetric, 식 (4) (p.5)"
    checked: original
    note: "Theorem 2 는 z 로 돌아오는 평균 시간이 C/C_z 라는 것이고 (4)가 이것이다. Theorem 1 은 변의 전도도가 모두 1 인 그래프의 경우이다. 출처 p.3 은 고정 분포로 하는 방법을 보통의 방법이라 부르고, 점 하나를 매달아 두 점을 오가는 시간의 등식을 쓰는 다른 증명을 준다. 이 항목은 앞의 방법이 이미 정리로 있어 그것을 쓴다. 출처의 식 (1)(p.4)은 매단 점까지의 시간이 C + 1 이라는 것이고, (3)에서 매단 점의 전도도를 1 로 둔 경우이다. 식 (4)(p.5)는 두 방향의 시간이 같은 그래프에서 E_aT_b = |E|R_ab 라는 것이고, (5)의 뒷말이 회로망에서 이에 해당한다. (1)–(3)과 (5)의 증명은 이 사이트가 적었다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망 $(V, c)$, $c_x$, $c_V$, 연결 회로망은 [[weighted-network|회로망과 전도도]]의 것이다. $\operatorname{Reff}(a, b)$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이고 $\operatorname{Reff}(a, a) = 0$이다([[unit-current-potential|단위 전류의 전위]]). $r$은 자연수이고 $V = \{1, \dots, r\}$이며 $(V, c)$는 연결 회로망이라 하자. $\mu_{a,b}$와 $\rho_a$는 $(V, c)$의 전이행렬의 [[mean-first-passage-and-recurrence-times|평균 첫 도달 시간과 평균 귀환 시간]]이고 $\mu_{a,a} = 0$이다. 다음이 성립한다.

1. (첫 도달 시간) 모든 $a, b \in V$에서
   $$
   \begin{aligned}
   &\mu_{a,b} \\
   &\ = \frac{1}{2} \sum_{x \in V} c_x \bigl(\operatorname{Reff}(a, b) \\
   &\qquad + \operatorname{Reff}(b, x) - \operatorname{Reff}(a, x)\bigr)
   \end{aligned}
   $$
   이다.
2. (순환 등식) 모든 $a, b, d \in V$에서
   $$
   \begin{aligned}
   &\mu_{a,b} + \mu_{b,d} + \mu_{d,a} \\
   &\quad = \mu_{a,d} + \mu_{d,b} + \mu_{b,a}
   \end{aligned}
   $$
   이다.
3. (건너갈 길이 하나뿐일 때) $V_1 \subseteq V$이고 $x \in V_1$, $y \in V - V_1$, $c(x, y) > 0$이며, $z \in V_1$이고 $w \in V - V_1$인 $(z, w) \ne (x, y)$에서는 언제나 $c(z, w) = 0$이라 하자. 그러면
   $$
   \mu_{x,y} = \frac{1}{c(x, y)} \sum_{z \in V_1} c_z
   $$
   이다. 특히 $(V, c)$가 [[examples-of-networks|회로망의 예]]의 (1)에서처럼 그래프 $G$의 단위 전도도 회로망이고, 두 끝이 모두 $V_1$에 드는 $G$의 변이 $k$개이면 $\mu_{x,y} = 2k + 1$이다.
4. (평균 귀환 시간) 모든 $a \in V$에서 $\rho_a = \dfrac{c_V}{c_a}$이다.
5. (대칭) $\sigma : V \to V$가 전단사이고 모든 $x, y \in V$에서 $c(\sigma(x), \sigma(y)) = c(x, y)$라 하자. 그러면 모든 $a, b \in V$에서
   $$
   \begin{gathered}
   \operatorname{Reff}(\sigma(a), \sigma(b)) = \operatorname{Reff}(a, b), \\
   \mu_{\sigma(a),\sigma(b)} = \mu_{a,b}
   \end{gathered}
   $$
   이다. 특히 $\sigma(a) = b$이고 $\sigma(b) = a$이면 $\mu_{a,b} = \mu_{b,a} = \tfrac{1}{2}\, c_V \operatorname{Reff}(a, b)$이다.
:::

:::english
Networks $(V, c)$, $c_x$, $c_V$ and connected networks are as in the entry on networks and conductances. The effective resistance $\operatorname{Reff}(a, b)$ is as in the entry on effective conductance and effective resistance, with $\operatorname{Reff}(a, a) = 0$ as in the entry on the potential of a unit current. Let $r$ be a natural number, let $V = \{1, \dots, r\}$ and let $(V, c)$ be a connected network. Let $\mu_{a,b}$ and $\rho_a$ be the mean first passage times and mean recurrence times of the transition matrix of $(V, c)$, with $\mu_{a,a} = 0$. The following hold.

1. (First passage times) For all $a, b \in V$
   $$
   \begin{aligned}
   &\mu_{a,b} \\
   &\ = \frac{1}{2} \sum_{x \in V} c_x \bigl(\operatorname{Reff}(a, b) \\
   &\qquad + \operatorname{Reff}(b, x) - \operatorname{Reff}(a, x)\bigr).
   \end{aligned}
   $$
2. (Cyclic identity) For all $a, b, d \in V$
   $$
   \begin{aligned}
   &\mu_{a,b} + \mu_{b,d} + \mu_{d,a} \\
   &\quad = \mu_{a,d} + \mu_{d,b} + \mu_{b,a}.
   \end{aligned}
   $$
3. (Only one way across) Let $V_1 \subseteq V$, $x \in V_1$, $y \in V - V_1$ and $c(x, y) > 0$, and suppose that $c(z, w) = 0$ whenever $z \in V_1$, $w \in V - V_1$ and $(z, w) \ne (x, y)$. Then
   $$
   \mu_{x,y} = \frac{1}{c(x, y)} \sum_{z \in V_1} c_z.
   $$
   In particular, if $(V, c)$ is the unit conductance network of a graph $G$, as in (1) of the entry on examples of networks, and exactly $k$ edges of $G$ have both ends in $V_1$, then $\mu_{x,y} = 2k + 1$.
4. (Mean recurrence times) $\rho_a = \dfrac{c_V}{c_a}$ for all $a \in V$.
5. (Symmetry) Let $\sigma : V \to V$ be a bijection with $c(\sigma(x), \sigma(y)) = c(x, y)$ for all $x, y \in V$. Then for all $a, b \in V$
   $$
   \begin{gathered}
   \operatorname{Reff}(\sigma(a), \sigma(b)) = \operatorname{Reff}(a, b), \\
   \mu_{\sigma(a),\sigma(b)} = \mu_{a,b}.
   \end{gathered}
   $$
   In particular, if $\sigma(a) = b$ and $\sigma(b) = a$, then $\mu_{a,b} = \mu_{b,a} = \tfrac{1}{2}\, c_V \operatorname{Reff}(a, b)$.
:::

## 직관

도착점을 $b$로 정해 두면, 점마다 $c_x$만큼 전류를 넣고 $b$에서 모두 빼내는 그림의 전위가 $b$까지의 평균 시간이었습니다. 이 그림은 $x$에서 $b$로 $c_x$만큼 보내는 그림들을 겹친 것이고, 그 하나하나의 전위는 [[effective-resistance-metric|유효저항은 거리이다]]의 (2)에서 유효저항 셋으로 적었습니다. 그것을 더한 것이 (1)입니다.

(1)의 합에서 $\operatorname{Reff}(b, x) - \operatorname{Reff}(a, x)$는 두 방향의 시간을 다르게 만드는 부분입니다. 회로망의 무게가 $a$ 가까이에 몰려 있으면 $a$에서 $b$로 가는 쪽이 오래 걸립니다. 세 점을 한 바퀴 돌면 이 치우친 몫이 차례로 지워져 (2)가 됩니다.

(3)은 $V_1$을 떠나는 길이 하나뿐일 때입니다. $V_1$ 안에서 얼마나 오래 헤매는지는 $V_1$이 어떤 모양인지와 관계없이, 점마다의 전도도의 합을 모두 더한 양과 건너가는 변의 전도도로만 정해집니다. $y$ 너머의 모양은 상관이 없습니다. $y$에 닿는 순간 셈이 끝나기 때문입니다.

## 증명

:::idea
$b$까지의 시간은 나가는 양이 $c_x - c_V[x = b]$인 전위이므로 푸아송 문제의 해의 식에 넣는다. (3)은 이 나가는 양을 $V_1$에서만 더하고, $V_1$ 안에서 오가는 몫이 지워진다는 것을 쓴다.
:::

:::hint
(1)에서는 상반성으로 $\varphi_{x,b}(a)$를 $\varphi_{a,b}(x)$로 바꿉니다. (2)는 (1)에 의해 바로 나옵니다.
:::

:::proof
$R = \operatorname{Reff}$로 쓰고, $h_b(x) = \mu_{x,b}$는 [[commute-time-identity|통근 시간 등식]]의 (1)의 함수이다.

**(1)의 증명.** 통근 시간 등식의 (1)에 의해 $V$의 모든 점에서 $\mathrm{L}_c h_b(x) = c_x - c_V[x = b]$이고 $h_b(b) = 0$이다. 단위 전류의 전위의 (6)을 $f(x) = c_x - c_V [x = b]$에 쓰고 $\varphi_{b,b} = 0$을 쓰면
$$
h_b(a) = \sum_{x \in V} c_x\, \varphi_{x,b}(a)
$$
이다. 같은 항목의 (5)에 의해 $\varphi_{x,b}(a) = \varphi_{a,b}(x)$이고, [[effective-resistance-metric|유효저항은 거리이다]]의 (2)에 의해 이것은 $\frac{1}{2}(R(a, b) + R(b, x) - R(a, x))$이다.

**(2)의 증명.** (1)을 세 번 쓰고 더하면, 괄호 안의 $R(b, x) - R(a, x)$, $R(d, x) - R(b, x)$, $R(a, x) - R(d, x)$의 합이 $0$이므로
$$
\begin{aligned}
&\mu_{a,b} + \mu_{b,d} + \mu_{d,a} \\
&\ = \tfrac{1}{2} c_V \bigl(R(a, b) + R(b, d) \\
&\qquad\qquad + R(d, a)\bigr)
\end{aligned}
$$
이다. $R$이 대칭이므로 $b$와 $d$를 맞바꾸어도 오른쪽은 그대로이다.

**(3)의 증명.** $y \notin V_1$이므로 통근 시간 등식의 (1)에 의해 모든 $z \in V_1$에서 $\mathrm{L}_c h_y(z) = c_z$이다. 이웃이 아닌 점의 항은 $0$이므로
$$
\begin{aligned}
&\sum_{z \in V_1} c_z \\
&\ = \sum_{z \in V_1} \sum_{w \in V} c(z, w)\bigl(h_y(z) - h_y(w)\bigr)
\end{aligned}
$$
이다. $w \in V_1$인 항만의 합은, [[sum-over-a-finite-set|유한집합 위의 합]]의 (7)로 순서를 바꾸고 $z$와 $w$의 이름을 맞바꾸면 부호만 바뀌므로 $0$이다. $w \in V - V_1$인 항 가운데 $0$이 아닐 수 있는 것은 $(z, w) = (x, y)$뿐이고, 그 값은 $c(x, y)(h_y(x) - h_y(y)) = c(x, y)\, \mu_{x,y}$이다.

그래프이면 $c_z = \deg_G(z)$이다. $V_1$에서 차수를 더하면 두 끝이 모두 $V_1$에 드는 변은 두 번, 변 $\{x, y\}$는 한 번 세어지고, 다른 변은 세어지지 않는다. 따라서 합은 $2k + 1$이고 $c(x, y) = 1$이다.

**(4)의 증명.** [[finite-networks-and-reversible-chains|유한한 회로망과 가역 연쇄]]의 (3)의 (ii)에 의해 전이행렬의 고정 확률벡터의 $a$번째 성분은 $\frac{c_a}{c_V}$이고, [[mean-recurrence-time-theorem|평균 귀환 시간 정리]]의 (1)에 의해 $\rho_a$는 그 역수이다.

**(5)의 증명.** $a \ne b$이면 첫 식은 유효 전도도와 유효저항의 (7)이고, $a = b$이면 양쪽이 $0$이다. 회로망과 전도도의 (6)에 의해 $c_{\sigma(x)} = c_x$이다. (1)로 $\mu_{\sigma(a),\sigma(b)}$를 적고 유한집합 위의 합의 (3)으로 합의 첨자 $x$를 $\sigma(x)$로 바꾸면
$$
\begin{aligned}
&\mu_{\sigma(a),\sigma(b)} \\
&\ = \frac{1}{2} \sum_{x \in V} c_{\sigma(x)} \bigl(R(\sigma(a), \sigma(b)) \\
&\qquad\quad + R(\sigma(b), \sigma(x)) \\
&\qquad\quad - R(\sigma(a), \sigma(x))\bigr) \\
&\ = \mu_{a,b}
\end{aligned}
$$
이다. $\sigma$가 $a$와 $b$를 맞바꾸면 $\mu_{b,a} = \mu_{a,b}$이고, 통근 시간 등식의 (2)에 의해 둘의 합은 $c_V R(a, b)$이다.
:::

## 예시와 반례

:::example[삼각형에 점 하나를 매단 그래프에서 매단 점까지]
$V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{3, 4\}$인 그래프입니다. (3)에서 $V_1 = \{1, 2, 3\}$으로 두면 안쪽의 변이 셋이므로 $\mu_{3,4} = 7$이고, $V_1 = \{4\}$로 두면 안쪽의 변이 없으므로 $\mu_{4,3} = 1$입니다. (1)로 $\mu_{1,4}$를 셈하면
$$
\begin{aligned}
&\tfrac{1}{2}\bigl(2 \cdot \tfrac{10}{3} + 2 \cdot \tfrac{8}{3} + 3 \cdot 2 + 1 \cdot 0\bigr) \\
&\quad = 9
\end{aligned}
$$
입니다. 괄호 안은 $x = 1, 2, 3, 4$의 차례입니다. $1$에서 $3$까지 평균 $2$걸음, $3$에서 $4$까지 평균 $7$걸음이라는 것과 맞습니다.
:::

:::example[전도도가 다른 세 점에서 한 바퀴]
$V = \{1, 2, 3\}$이고 $c(1, 2) = 1$, $c(2, 3) = 2$, $c(1, 3) = 3$이며 대칭이라 합시다. $c_V = 12$이고 유효저항의 합은 $\frac{5}{11} + \frac{4}{11} + \frac{3}{11} = \frac{12}{11}$이므로, $1$, $2$, $3$, $1$의 차례로 도는 평균 시간도 거꾸로 도는 평균 시간도 $\frac{1}{2} \cdot 12 \cdot \frac{12}{11} = \frac{72}{11}$입니다. 하나씩 보면 $\mu_{1,2} = \frac{35}{11}$이고 $\mu_{2,1} = \frac{25}{11}$로 다릅니다.
:::

:::counterexample[한 방향으로 도는 세 상태 연쇄에서 순환 등식]
세 상태를 $1$, $2$, $3$, $1$의 차례로만 도는 전이행렬에서는 $\mu_{1,2} + \mu_{2,3} + \mu_{3,1} = 3$이고 $\mu_{1,3} + \mu_{3,2} + \mu_{2,1} = 6$입니다. 이 연쇄는 어떤 회로망의 전이행렬도 아니므로 (2)와 어긋나지 않습니다. 회로망의 걷기는 한 바퀴를 어느 쪽으로 돌든 같은 시간이 걸리지만, 방향이 있는 걷기는 그렇지 않습니다.
:::

## 확인 질문

:::check[$V_1$ 이 점 하나이고 고리가 있으면 (3)은 무엇을 말하는가?]
$V_1 = \{x\}$이면 $\mu_{x,y} = \frac{c_x}{c(x, y)} = 1 + \frac{c(x, x)}{c(x, y)}$입니다. 고리가 없으면 $1$이고, 고리가 있으면 제자리에 머무는 만큼 늘어납니다. 걸음마다 확률 $\frac{c(x, y)}{c_x}$로 떠나므로 떠날 때까지의 평균 걸음 수가 그 역수라는 것과 같습니다.
:::

:::check[$r = 2$ 일 때 (1)은 통근 시간 등식과 맞는가?]
$V = \{1, 2\}$이고 $R = \operatorname{Reff}(1, 2) = \frac{1}{c(1, 2)}$이면 (1)에서 $\mu_{1,2} = \frac{1}{2}(c_1 \cdot 2R + c_2 \cdot 0) = c_1 R$이고 $\mu_{2,1} = c_2 R$입니다. 둘을 더하면 $c_V R$입니다.
:::
