---
title: 벌칙항과 닫힌 부분공간
title_en: Penalization and a Closed Subspace
aliases: [벌칙항, 벌칙법, 벌칙 매개변수, penalty term, penalty method, penalization]
kind: theorem
field: functional-analysis
msc: ["47A07", "49M30", "65N30"]
level: undergrad
summary: "대칭이고 강압적인 형식에 0 이상인 이차항을 큰 계수로 더하면, 계수가 끝없이 커질 때 약한 문제의 해가 그 이차항이 0인 닫힌 부분공간으로 좁힌 문제의 해로 수렴한다. 최소 에너지가 늘어나며 수렴한다는 것과 공간의 완비성만으로 증명한다."
requires: [hilbert-space, banach-space, lax-milgram-theorem, space-of-bounded-operators, orthogonal-decomposition-of-a-hilbert-space, differentiable-family-of-weak-problems, adjoint-state, weak-problem-on-a-closed-subspace, limits-of-monotone-functions, limit-at-infinity, lp-space-on-a-set]
proof: full
sources:
  - ref: clason-finite-element-methods
    loc: "3장 Galerkin approach for elliptic problems, Theorem 3.3 과 증명 (pp.26–27), Theorem 3.1 (p.25)"
    checked: original
    note: "Theorem 3.3 은 대칭인 약한 문제의 해가 이차식을 가장 작게 하는 벡터라는 것이고, Theorem 3.1 은 닫힌 부분공간으로 좁힌 문제의 해가 하나 있다는 것이다. 이 항목의 증명은 벌칙항을 더한 이차식과 좁힌 문제의 이차식의 최솟값을 견준다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "5장 The obstacle problem, 벌칙항을 더한 문제 (Penalized problem) (pp.132–133)"
    checked: original
    note: "출처는 장애물 문제의 제약을 벌칙항으로 바꾼 범함수의 해가 매개변수를 0 으로 보낼 때 본래 문제의 해로 간다고 적고, 자세한 것은 다른 문헌을 가리킨다. 제약은 부등식이고 예로 든 벌칙항은 지수함수로 만든 것이다. 이 항목은 제약이 닫힌 부분공간이고 벌칙항이 이차인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$H$는 실수 위의 [[hilbert-space|힐베르트 공간]]이고 $\mathscr{L}(H, \mathbb{R})$는 [[space-of-bounded-operators|유계 작용소의 공간]]의 것이다. 쌍선형 형식은 [[differentiable-family-of-weak-problems|매개변수를 갖는 약한 문제의 미분]], 유계는 [[lax-milgram-theorem|랙스–밀그램 정리]], 에너지 노름 $\lVert v \rVert_a = \sqrt{a(v, v)}$와 좁힌 문제는 [[weak-problem-on-a-closed-subspace|닫힌 부분공간으로 좁힌 약한 문제]], 컴플라이언스는 [[adjoint-state|수반 상태]]의 것이다.

$a$는 $H$ 위의 유계이고 대칭인 쌍선형 형식이고, 양의 실수 $c$가 있어 모든 $v \in H$에서 $a(v, v) \ge c\, \lVert v \rVert^2$이다. $b$는 $H$ 위의 유계이고 대칭인 쌍선형 형식이고 모든 $v \in H$에서 $b(v, v) \ge 0$이다. $\ell \in \mathscr{L}(H, \mathbb{R})$이고
$$
W = \{v \in H : b(v, v) = 0\}
$$
이라 하자. 실수 $\kappa \ge 0$마다 $\kappa\, b$를 **벌칙항**, $\kappa$를 **벌칙의 크기**라 한다.

1. (벌칙이 없는 부분공간) $W$는 $H$의 닫힌 부분공간이고, $v \in W$이면 모든 $w \in H$에서 $b(v, w) = 0$이다.
2. (벌칙항을 더한 문제) $\kappa \ge 0$이면 모든 $v \in H$에서
   $$
   a(u_\kappa, v) + \kappa\, b(u_\kappa, v) = \ell(v)
   $$
   인 $u_\kappa \in H$가 정확히 하나 있다.

(1)에 의해 $W$로 좁힌 문제의 해, 곧 모든 $w \in W$에서 $a(u_W, w) = \ell(w)$인 하나뿐인 $u_W \in W$가 있다. $\kappa \ge 0$과 $v \in H$에 대하여
$$
\begin{aligned}
F_\kappa(v) &= \tfrac{1}{2}\, a(v, v) + \tfrac{\kappa}{2}\, b(v, v) - \ell(v), \\
m_\kappa &= F_\kappa(u_\kappa), \\
m_\infty &= F_0(u_W)
\end{aligned}
$$
로 둔다.

3. (최소 에너지의 단조성) $m_\kappa = -\frac{1}{2}\, \ell(u_\kappa)$이고 $m_\infty = -\frac{1}{2}\, \ell(u_W)$이다. $0 \le \kappa \le \kappa'$이면
   $$
   \begin{aligned}
   \tfrac{1}{2} \lVert u_{\kappa'} - u_\kappa \rVert_a^2 &\le m_{\kappa'} - m_\kappa, \\
   \tfrac{1}{2} \lVert u_W - u_\kappa \rVert_a^2 &\le m_\infty - m_\kappa
   \end{aligned}
   $$
   이다. 따라서 $m_\kappa \le m_{\kappa'} \le m_\infty$이고 컴플라이언스는 $\ell(u_\kappa) \ge \ell(u_{\kappa'}) \ge \ell(u_W)$이다.
4. (벌칙이 커질 때의 극한) $\kappa$가 끝없이 커질 때 $m_\kappa$는 $m_\infty$로 수렴한다. 따라서
   - (i) $\lVert u_\kappa - u_W \rVert$와 $\lVert u_\kappa - u_W \rVert_a$는 $0$으로 수렴한다.
   - (ii) $\kappa\, b(u_\kappa, u_\kappa)$는 $0$으로 수렴한다. 또 모든 $\kappa > 0$에서
     $$
     b(u_\kappa, u_\kappa) \le \frac{2(m_\infty - m_0)}{\kappa}
     $$
     이다.
   - (iii) $J \in \mathscr{L}(H, \mathbb{R})$이면 $J(u_\kappa)$는 $J(u_W)$로 수렴한다. 특히 컴플라이언스 $\ell(u_\kappa)$는 $\ell(u_W)$로 수렴한다.
:::

:::english
Let $H$ be a Hilbert space over the reals and let $\mathscr{L}(H, \mathbb{R})$ be as in the entry on spaces of bounded operators. Bilinear forms are as in the entry on weak problems with a parameter, boundedness as in the Lax–Milgram theorem, the energy norm $\lVert v \rVert_a = \sqrt{a(v, v)}$ and restricted problems as in the entry on weak problems restricted to a closed subspace, and compliance as in the entry on the adjoint state.

Let $a$ be a bounded symmetric bilinear form on $H$ and suppose there is a positive real number $c$ with $a(v, v) \ge c\, \lVert v \rVert^2$ for all $v \in H$. Let $b$ be a bounded symmetric bilinear form on $H$ with $b(v, v) \ge 0$ for all $v \in H$. Let $\ell \in \mathscr{L}(H, \mathbb{R})$ and put
$$
W = \{v \in H : b(v, v) = 0\}.
$$
For each real $\kappa \ge 0$ we call $\kappa\, b$ the **penalty term** and $\kappa$ the **size of the penalty**.

1. (The subspace without penalty) $W$ is a closed subspace of $H$, and if $v \in W$ then $b(v, w) = 0$ for all $w \in H$.
2. (The problem with the penalty term) For $\kappa \ge 0$ there is exactly one $u_\kappa \in H$ such that for all $v \in H$
   $$
   a(u_\kappa, v) + \kappa\, b(u_\kappa, v) = \ell(v).
   $$

By (1) there is a solution of the problem restricted to $W$, that is, a unique $u_W \in W$ with $a(u_W, w) = \ell(w)$ for all $w \in W$. For $\kappa \ge 0$ and $v \in H$ put
$$
\begin{aligned}
F_\kappa(v) &= \tfrac{1}{2}\, a(v, v) + \tfrac{\kappa}{2}\, b(v, v) - \ell(v), \\
m_\kappa &= F_\kappa(u_\kappa), \\
m_\infty &= F_0(u_W).
\end{aligned}
$$

3. (Monotonicity of the minimal energy) We have $m_\kappa = -\frac{1}{2}\, \ell(u_\kappa)$ and $m_\infty = -\frac{1}{2}\, \ell(u_W)$. If $0 \le \kappa \le \kappa'$, then
   $$
   \begin{aligned}
   \tfrac{1}{2} \lVert u_{\kappa'} - u_\kappa \rVert_a^2 &\le m_{\kappa'} - m_\kappa, \\
   \tfrac{1}{2} \lVert u_W - u_\kappa \rVert_a^2 &\le m_\infty - m_\kappa.
   \end{aligned}
   $$
   Hence $m_\kappa \le m_{\kappa'} \le m_\infty$, and the compliances satisfy $\ell(u_\kappa) \ge \ell(u_{\kappa'}) \ge \ell(u_W)$.
4. (The limit of large penalty) As $\kappa$ grows without bound, $m_\kappa$ converges to $m_\infty$. Consequently:
   - (i) $\lVert u_\kappa - u_W \rVert$ and $\lVert u_\kappa - u_W \rVert_a$ converge to $0$.
   - (ii) $\kappa\, b(u_\kappa, u_\kappa)$ converges to $0$. Moreover, for all $\kappa > 0$,
     $$
     b(u_\kappa, u_\kappa) \le \frac{2(m_\infty - m_0)}{\kappa}.
     $$
   - (iii) If $J \in \mathscr{L}(H, \mathbb{R})$, then $J(u_\kappa)$ converges to $J(u_W)$. In particular the compliance $\ell(u_\kappa)$ converges to $\ell(u_W)$.
:::

## 직관

어떤 방향으로 움직이지 못하게 하는 두 방법을 견주어 봅시다. 하나는 그 방향을 아예 막아 움직일 수 있는 공간을 $W$로 좁히는 것이고, 다른 하나는 그 방향으로 움직이면 큰 값을 치르게 하는 것입니다. 뒤의 방법에서는 방향을 막지 않고, 매우 단단한 용수철 $\kappa\, b$를 답니다. 이 정리는 용수철을 끝없이 단단하게 하면 두 방법의 답이 같아진다는 것을 말합니다.

증명은 에너지의 장부를 봅니다. 용수철이 단단해질수록 최소 에너지 $m_\kappa$는 내려가지 않지만, 막아 버린 문제의 최소 에너지 $m_\infty$를 넘지 못합니다. $W$의 벡터는 용수철의 값을 치르지 않기 때문입니다. 내려가지 않으면서 위가 막혀 있으니 $m_\kappa$는 수렴하고, (3)에 의해 에너지의 변화가 해의 변화를 누르므로 해도 수렴합니다. 극한에서 용수철의 값이 유한하려면 $b$의 값이 $0$이어야 하므로 극한은 $W$에 있습니다.

얼마나 빨리 수렴하는지는 이 정리가 말하지 않습니다. 아래 반례에서 보듯 무한차원에서는 느릴 수 있습니다.

## 증명

:::idea
$m_\kappa$가 커지면서 유계라는 것에서 $(u_n)$이 코시 수열임을 얻고, 극한이 $W$에 있음을 보여 에너지를 견준다.
:::

:::hint
(3)의 첫 부등식은 $F_{\kappa'}(u_{\kappa'}) \ge F_\kappa(u_{\kappa'})$에서 시작한다.
:::

:::hint
$F_\kappa(u_W) = F_0(u_W)$이다.
:::

:::proof
**(1).** 랙스–밀그램 정리의 (1)에 의해 모든 $v, w \in H$에서 $b(v, w) = \langle v, Bw \rangle$인 유계 작용소 $B$가 있다. $v \in W$, $w \in H$이고 $s$가 실수이면
$$
\begin{aligned}
0 &\le b(w + sv, w + sv) \\
&= b(w, w) + 2s\, b(v, w)
\end{aligned}
$$
이다. 이것이 모든 실수 $s$에서 성립하므로 $b(v, w) = 0$이다. 거꾸로 모든 $w$에서 $b(v, w) = 0$이면 $b(v, v) = 0$이다. 따라서 $W$는 모든 $Bw$와 직교하는 벡터 전체의 집합이고, [[orthogonal-decomposition-of-a-hilbert-space|힐베르트 공간의 직교분해]]의 (1)의 (ii)에 의해 닫힌 부분공간이다.

**(2).** $a_\kappa = a + \kappa\, b$는 유계이고 대칭인 쌍선형 형식이고 $a_\kappa(v, v) \ge a(v, v) \ge c\, \lVert v \rVert^2$이다. 약한 문제의 미분의 (1)을 쓴다.

**(3).** 좁힌 약한 문제의 (3)을 형식 $a_\kappa$와 부분공간 $H$에 쓰면 $m_\kappa = -\frac{1}{2}\, \ell(u_\kappa)$이고, 모든 $v \in H$에서
$$
\begin{aligned}
F_\kappa(v) &= m_\kappa + \tfrac{1}{2}\, a_\kappa(v - u_\kappa, v - u_\kappa) \\
&\ge m_\kappa + \tfrac{1}{2} \lVert v - u_\kappa \rVert_a^2
\end{aligned}
$$
이다. 같은 (3)을 $a$와 $W$에 쓰면 $m_\infty = -\frac{1}{2}\, \ell(u_W)$이다. $\kappa \le \kappa'$이면 $m_{\kappa'} = F_{\kappa'}(u_{\kappa'}) \ge F_\kappa(u_{\kappa'})$이므로 위 부등식에 $v = u_{\kappa'}$을 넣어 첫 부등식을 얻는다. $b(u_W, u_W) = 0$이므로 $F_\kappa(u_W) = m_\infty$이고, $v = u_W$를 넣어 둘째 부등식을 얻는다.

**(4).** (3)에 의해 $\kappa$에서의 값이 $m_\kappa$인 함수는 단조증가이고 $m_\infty$를 넘지 않는다. [[limits-of-monotone-functions|단조함수의 한쪽 극한과 무한대에서의 극한]]의 (3)의 (i)에 의해 $m_\kappa$는 [[limit-at-infinity|무한대에서]] 상한 $M \le m_\infty$로 수렴한다. $M = m_\infty$임을 보이자.

자연수 $n \le k$에서 (3)에 의해 $\lVert u_k - u_n \rVert_a^2 \le 2(m_k - m_n) \le 2(M - m_n)$이다. 오른쪽은 $n$이 커지면 $0$으로 가므로 $(u_n)$은 에너지 노름으로 코시 수열이다. 좁힌 약한 문제의 (1)에 의해 에너지 내적을 준 $H$도 힐베르트 공간이므로, [[banach-space|바나흐 공간]]의 (1)에 의해 $(u_n)$은 어떤 $u_* \in H$로 수렴하고, 처음 노름으로도 그렇다.

$F_\kappa(u_\kappa) = F_0(u_\kappa) + \frac{\kappa}{2}\, b(u_\kappa, u_\kappa)$이고, (3)의 부등식에서 $\kappa = 0$으로 두면 $F_0(u_\kappa) \ge m_0$이다. 따라서 $\kappa > 0$이면
$$
\begin{aligned}
\tfrac{\kappa}{2}\, b(u_\kappa, u_\kappa) &= m_\kappa - F_0(u_\kappa) \\
&\le m_\infty - m_0
\end{aligned}
$$
이다. 이것이 (ii)의 부등식이다.

$v_n$이 $v$로 수렴하면 $b$가 상수 $C$로 유계일 때
$$
\begin{aligned}
&|b(v_n, v_n) - b(v, v)| \\
&\quad = |b(v_n - v, v_n) + b(v, v_n - v)| \\
&\quad \le C\, \lVert v_n - v \rVert\, (\lVert v_n \rVert + \lVert v \rVert)
\end{aligned}
$$
이므로 $b(v_n, v_n)$은 $b(v, v)$로 수렴한다. $a$도 같고 $\ell$은 연속이므로 $F_0(v_n)$은 $F_0(v)$로 수렴한다. 이것을 $(u_n)$에 쓰면 방금의 부등식에서 $b(u_*, u_*) = 0$, 곧 $u_* \in W$이다. 또 모든 $n$에서 $F_0(u_n) \le m_n \le M$이므로 $F_0(u_*) \le M$이다. 좁힌 약한 문제의 (3)에 의해 $m_\infty$는 $W$에서 $F_0$의 가장 작은 값이므로
$$
m_\infty \le F_0(u_*) \le M \le m_\infty
$$
이고 $M = m_\infty$이다.

(i) (3)의 둘째 부등식에서 $\lVert u_\kappa - u_W \rVert_a^2 \le 2(m_\infty - m_\kappa)$이고, $c\, \lVert v \rVert^2 \le \lVert v \rVert_a^2$이다. (iii) $|J(u_\kappa) - J(u_W)| \le \lVert J \rVert_{\mathrm{op}} \lVert u_\kappa - u_W \rVert$이다. (ii)에서 남은 것은 $\kappa\, b(u_\kappa, u_\kappa) = 2(m_\kappa - F_0(u_\kappa))$의 극한이다. (i)과 위의 어림에 의해 $F_0(u_\kappa)$는 $F_0(u_W) = m_\infty$로 수렴하므로 극한은 $0$이다.
:::

## 예시와 반례

:::example[평면에서 한 좌표에 벌칙을 주기]
$H = \mathbb{R}^2$, $a(x, y) = x_1y_1 + x_2y_2$, $b(x, y) = x_2y_2$, $\ell(y) = y_1 + y_2$라 합시다. $W = \{x : x_2 = 0\}$이고
$$
u_\kappa = \Bigl(1,\ \frac{1}{1 + \kappa}\Bigr), \quad u_W = (1, 0)
$$
입니다. $m_\kappa = -\frac{1}{2}\bigl(1 + \frac{1}{1 + \kappa}\bigr)$은 $-1$에서 시작해 $m_\infty = -\frac{1}{2}$로 올라갑니다. $\kappa\, b(u_\kappa, u_\kappa) = \frac{\kappa}{(1 + \kappa)^2}$는 $0$으로 가고, (4)의 (ii)의 부등식은 $\frac{1}{(1 + \kappa)^2} \le \frac{1}{\kappa}$입니다.
:::

:::counterexample[수렴의 빠르기]
앞의 예에서는 $\lVert u_\kappa - u_W \rVert$가 $\frac{1}{1 + \kappa}$입니다. 무한차원에서는 훨씬 느릴 수 있습니다. $H = \ell^2(\mathbb{N})$([[lp-space-on-a-set|집합 위의 ℓᵖ 공간]]의 (6)), $a(x, y) = \langle x, y \rangle$라 하고, $b(x, y) = \langle \beta x, y \rangle$라 합시다. $\beta x$는 $s$에서의 값이 $\frac{x(s)}{s^2}$인 벡터입니다. $W = \{0_H\}$이므로 $u_W = 0_H$입니다. $g(s) = \frac{1}{s}$이고 $\ell(v) = \langle g, v \rangle$이면
$$
u_\kappa(s) = \frac{1}{s} \cdot \frac{s^2}{s^2 + \kappa} = \frac{s}{s^2 + \kappa}
$$
입니다. $\kappa = n^2$이고 $n \le s \le 2n$이면 $u_\kappa(s) \ge \frac{n}{5n^2} = \frac{1}{5n}$입니다. 이런 $s$가 $n + 1$개이므로 $\lVert u_\kappa \rVert^2 \ge \frac{1}{25n} = \frac{1}{25\sqrt{\kappa}}$입니다. 이 정리에 의해 $0$으로 가기는 하지만, $\kappa\, \lVert u_\kappa \rVert$는 유계가 아닙니다.
:::

:::counterexample[음수가 되는 벌칙항]
$b(v, v) \ge 0$이라는 가정을 빼면 (2)부터 깨질 수 있습니다. $H = \mathbb{R}$, $a(x, y) = xy$, $b(x, y) = -xy$, $\ell(y) = y$이면 $\kappa = 1$에서 방정식은 모든 $y$에서 $0 = y$가 되어 해가 없습니다.
:::

## 확인 질문

:::check[$b$가 강압적이면, 곧 어떤 양수 $c'$이 있어 모든 $v$에서 $b(v, v) \ge c' \lVert v \rVert^2$이면 $u_\kappa$는 어디로 가는가?]
$0_H$으로 갑니다. $W = \{0_H\}$이므로 $u_W = 0_H$이고 $m_\infty = 0$입니다. 이때는 $a_\kappa$가 상수 $c + \kappa c'$으로 강압적이므로 $\lVert u_\kappa \rVert \le \frac{1}{c + \kappa c'} \lVert \ell \rVert_{\mathrm{op}}$이라는 빠르기도 나옵니다.
:::

:::check[전체 공간의 해 $u_0$이 $W$에 있으면 $u_\kappa$는 $\kappa$에 따라 어떻게 바뀌는가?]
바뀌지 않습니다. $b(u_0, v) = 0$이 모든 $v$에서 성립하므로 $u_0$이 모든 $\kappa$에서 벌칙항을 더한 문제의 해입니다. 해는 하나뿐이므로 $u_\kappa = u_0$입니다.
:::
