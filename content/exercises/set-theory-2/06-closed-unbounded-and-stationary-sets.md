---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[네 집합의 판정]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 하자. $\omega^2 = \omega \cdot \omega$로 쓴다. 다음 집합이 $W$에서 비유계인지, 닫혀 있는지 판정하라.

1. $A = \{3\} \cup \{\alpha \in W : \omega^2 \preceq \alpha\}$
2. $B = \{\alpha + \omega : \alpha \in W\}$
3. $C = \{\omega^2 \beta : \beta \in W\}$
4. $D = W - \{\omega\}$
:::

:::solution
[[closed-unbounded-set|닫힌 비유계 집합]]의 가정에 적힌 대로 $W$는 비가산인 정칙 정렬집합이다. $W$에는 최대 원소가 없으므로, $w \in W$가 무엇이든 $w \prec c$인 $c$가 들어 있는 집합은 비유계이다. 답은 다음과 같다.

| 집합 | 비유계 | 닫혀 있다 |
|---|---|---|
| $A$ | 그렇다 | 그렇다 |
| $B$ | 그렇다 | 아니다 |
| $C$ | 그렇다 | 그렇다 |
| $D$ | 그렇다 | 아니다 |

**1.** 닫힌 비유계 집합의 (4)의 (i)에 의해 $\{\alpha : \omega^2 \preceq \alpha\}$가 비유계이므로 이것을 포함하는 $A$도 비유계이다. $s$를 $A$의 극한점이라 하자. $s$는 극한 서수이므로 $3 \prec s$이고, 극한점의 정의를 $x = 3$에 쓰면 $3 \prec c \prec s$인 $c \in A$가 있다. $c \ne 3$이므로 $\omega^2 \preceq c \prec s$이고 $s \in A$이다. 닫힌 비유계 집합의 (3)에 의해 $A$는 닫혀 있다.

**2.** $w \in W$이면 [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (2)에 의해 $w = w + 0 \prec w + \omega \in B$이다. 따라서 $B$는 비유계이다.

$n$이 자연수이면 [[ordinal-multiplication|서수의 곱]]의 (4)의 (i)에 의해 $\omega \cdot n = \omega \cdot (n - 1) + \omega \in B$이다. 같은 항목의 (4)의 (ii)에 의해 이들의 상한은 $\omega \cdot \omega = \omega^2$이다($n = 0$의 값 $0$을 넣어도 상한은 같다). 그런데 $\omega^2 \notin B$이다. $\alpha + \omega = \omega^2$이라 하면 $\alpha \prec \alpha + \omega = \omega^2$이므로, 서수의 곱의 (2)에 의해 $\alpha = \omega \cdot m + n$인 유한 서수 $m$, $n$이 있다. [[laws-of-ordinal-addition|서수의 합의 법칙]]의 (1)과 (7)에 의해
$$
\begin{aligned}
\alpha + \omega &= \omega \cdot m + (n + \omega) \\
&= \omega \cdot m + \omega \\
&= \omega \cdot (m + 1) \prec \omega^2
\end{aligned}
$$
가 되어 모순이다. 따라서 $B$는 닫혀 있지 않다.

**3.** $\omega^2 \ne 0$이므로 서수의 곱의 (8)에 의해 $\beta$를 $\omega^2 \beta$로 보내는 함수 $W \to W$는 정규함수이다. $C$는 그 상이므로 닫힌 비유계 집합의 (5)에 의해 닫힌 비유계 집합이다.

**4.** $D$는 비유계인 $\{\alpha \in W : \omega \prec \alpha\}$를 포함하므로 비유계이다. 유한 서수는 모두 $D$에 들지만, [[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (iii)에 의해 유한 서수 전체의 상한은 $\omega$이고 $\omega \notin D$이다. 따라서 $D$는 닫혀 있지 않다.
:::

:::exercise[ω를 더해도 넘지 않는 자리]
$\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$, $\omega^2 = \omega \cdot \omega$라 하자. $f(\alpha) = \alpha + \omega$로 정한 함수 $f : W \to W$에 대하여
$$
\operatorname{Cl}(f) = \{\omega^2 \beta : \beta \in W\}
$$
임을 보여라. $0$ 다음으로 작은 닫힌 점 둘은 무엇인가?
:::

:::solution
$\delta \in W$라 하자. $\omega^2 \ne 0$이므로 [[ordinal-division|서수의 나눗셈]]의 (1)에 의해 $\delta = \omega^2 \beta + \rho$, $\rho \prec \omega^2$인 $\beta$, $\rho$가 정확히 하나씩 있다. $\rho = 0$이면 $\delta \in \operatorname{Cl}(f)$이고 $\rho \ne 0$이면 $\delta \notin \operatorname{Cl}(f)$임을 보이면 된다.

*$\rho = 0$일 때.* $\delta = \omega^2 \beta$이다. $x \prec \delta$라 하자. [[ordinal-multiplication|서수의 곱]]의 (2)에 의해 $x = \omega^2 \eta + \xi$, $\eta \prec \beta$, $\xi \prec \omega^2$로 적히고, 다시 (2)에 의해 $\xi = \omega \cdot m + n$인 유한 서수 $m$, $n$이 있다. $n + \omega = \omega$이므로([[laws-of-ordinal-addition|서수의 합의 법칙]]의 (7))
$$
\begin{aligned}
x + \omega &= \omega^2 \eta + \omega \cdot m + \omega \\
&= \omega^2 \eta + \omega \cdot (m + 1) \\
&\prec \omega^2 \eta + \omega^2 \\
&= \omega^2 (\eta + 1) \preceq \omega^2 \beta
\end{aligned}
$$
이다. 셋째 줄은 $\omega \cdot (m + 1) \prec \omega \cdot \omega$와 합의 법칙의 (2)이고, 마지막 부등식은 $\eta + 1 \preceq \beta$와 서수의 곱의 (7)의 (ii)이다. 따라서 $\delta$는 닫힌 점이다. $\beta = 0$이면 $x \prec 0$인 $x$가 없으므로 조건이 저절로 성립한다.

*$\rho \ne 0$일 때.* 서수의 곱의 (2)에 의해 $\rho = \omega \cdot m + n$인 유한 서수 $m$, $n$이 있고, 둘이 함께 $0$은 아니다.

- $n \ne 0$이면 $x = \omega^2 \beta + \omega \cdot m$으로 둔다. $x \prec x + n = \delta$이지만 $n \prec \omega$이므로 $f(x) = x + \omega \succ x + n = \delta$이다.
- $n = 0$이면 $m \ge 1$이다. $x = \omega^2 \beta + \omega \cdot (m - 1)$로 두면 $x \prec x + \omega = \omega^2 \beta + \omega \cdot m = \delta$이고 $f(x) = \delta$이다.

어느 경우에나 $x \prec \delta$이면서 $f(x) \prec \delta$가 아닌 $x$가 있으므로 $\delta \notin \operatorname{Cl}(f)$이다.

$\beta$에 $\omega^2 \beta$를 대응시키는 함수는 엄격하게 순서를 지키므로 $0$ 다음의 닫힌 점은 $\omega^2$이고, 그다음은 $\omega^2 \cdot 2$이다.
:::

:::exercise[닫힌집합의 합집합]
$W$를 비가산인 정칙 정렬집합이라 하자.

1. $C, D \subseteq W$가 닫혀 있으면 $C \cup D$도 닫혀 있음을 보여라.
2. $\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 하자. 모든 $C_n$이 닫힌 비유계 집합이지만 $\bigcup_{n \in \mathbb{N}} C_n$은 닫혀 있지 않은 함수 $C : \mathbb{N} \to \mathscr{P}(W)$를 하나 구하라.
:::

:::solution
**1.** $s$를 $C \cup D$의 극한점이라 하자. [[closed-unbounded-set|닫힌 비유계 집합]]의 (3)에 의해 $s \in C \cup D$임을 보이면 된다. $s$는 극한 원소이다. $s$가 $C$의 극한점도 $D$의 극한점도 아니라 하자. 그러면 $x \prec s$이고 $x \prec c \prec s$인 $c \in C$가 없는 $x$와, $y \prec s$이고 $y \prec d \prec s$인 $d \in D$가 없는 $y$가 있다. $z$를 $x$와 $y$ 가운데 큰 쪽이라 하면 $z \prec s$이므로 $z \prec e \prec s$인 $e \in C \cup D$가 있다. $e \in C$이면 $x \preceq z \prec e \prec s$여서 $x$의 조건에 어긋나고, $e \in D$이면 $y$의 조건에 어긋난다. 따라서 $s$는 $C$의 극한점이거나 $D$의 극한점이다. $C$와 $D$가 닫혀 있으므로 같은 (3)에 의해 $s \in C$이거나 $s \in D$이다.

**2.** $\omega^2 = \omega \cdot \omega$로 쓰고
$$
C_n = \{\omega \cdot n\} \cup \{\alpha \in W : \omega^2 \prec \alpha\}
$$
로 둔다.

*$C_n$은 닫힌 비유계 집합이다.* 닫힌 비유계 집합의 (4)의 (i)에 의해 $\{\alpha : \omega^2 \prec \alpha\}$는 닫힌 비유계 집합이므로 $C_n$은 비유계이다. 한 점 집합 $\{\omega \cdot n\}$의 공집합이 아닌 부분집합은 자신뿐이고 그 상한은 $\omega \cdot n$이므로 $\{\omega \cdot n\}$은 닫혀 있다. 1에 의해 $C_n$은 닫혀 있다.

*합집합은 닫혀 있지 않다.* 합집합은 $\{\omega \cdot n : n \in \mathbb{N}\}$을 포함하고, [[ordinal-multiplication|서수의 곱]]의 (4)의 (ii)에 의해 이 부분집합의 상한은 $\omega^2$이다. 그런데 모든 $n$에서 $\omega \cdot n \prec \omega^2$이므로 $\omega^2$은 어느 $C_n$에도 들지 않는다.

1을 되풀이하면 유한 개의 닫힌집합의 합집합은 닫혀 있다. 교집합과 달리 합집합에서는 "열"까지 넓힐 수 없다.
:::

:::exercise[전단사가 그대로 두는 앞부분]
$(W, \preceq)$를 비가산인 정칙 정렬집합이라 하자.

1. $\pi : W \to W$가 전단사이면
   $$
   \begin{aligned}
   E = \{&w \in W : \\
   &\pi(W_{\prec w}) = W_{\prec w}\}
   \end{aligned}
   $$
   가 닫힌 비유계 집합임을 보여라.
2. $\sqsubseteq$가 $W$ 위의 다른 정렬 순서이고 $(W, \sqsubseteq)$가 $(W, \preceq)$와 순서동형이라 하자. $W_{\prec w}$가 $(W, \sqsubseteq)$의 시작 마디이기도 한 $w \in W$ 전체의 집합은 어떤 닫힌 비유계 집합을 포함함을 보여라.
:::

:::solution
**1.** $E = \operatorname{Cl}(\pi) \cap \operatorname{Cl}(\pi^{-1})$임을 보인다.

$w \in E$이고 $x \prec w$라 하자. $\pi(x) \in \pi(W_{\prec w}) = W_{\prec w}$이므로 $\pi(x) \prec w$이다. 또 $x \in W_{\prec w} = \pi(W_{\prec w})$이므로 $x = \pi(y)$인 $y \prec w$가 있고, $\pi^{-1}(x) = y \prec w$이다. 따라서 $w$는 $\pi$와 $\pi^{-1}$의 닫힌 점이다.

거꾸로 $w$가 둘 모두의 닫힌 점이라 하자. $x \prec w$이면 $\pi(x) \prec w$이므로 $\pi(W_{\prec w}) \subseteq W_{\prec w}$이다. 또 $x \prec w$이면 $\pi^{-1}(x) \prec w$이고 $x = \pi(\pi^{-1}(x))$이므로 $W_{\prec w} \subseteq \pi(W_{\prec w})$이다. 따라서 $w \in E$이다.

[[closure-points-and-fixed-points|닫힌 점과 고정점]]의 (1)에 의해 $\operatorname{Cl}(\pi)$와 $\operatorname{Cl}(\pi^{-1})$은 닫힌 비유계 집합이고, [[intersections-of-closed-unbounded-sets|닫힌 비유계 집합의 교집합]]의 (2)에 의해 그 교집합 $E$도 그렇다.

**2.** $\pi$를 $(W, \preceq)$에서 $(W, \sqsubseteq)$로의 순서동형사상이라 하자. $\pi$는 $W$에서 $W$로의 전단사이므로 1의 $E$는 닫힌 비유계 집합이다. $w \in E$이면 [[order-preserving-map|순서를 지키는 함수와 순서동형]]의 (6)의 (iv)에 의해
$$
W_{\prec w} = \pi(W_{\prec w}) = W_{\sqsubset \pi(w)}
$$
이고, 오른쪽은 $(W, \sqsubseteq)$의 시작 마디이다. 따라서 문제의 집합은 $E$를 포함한다.

$W$를 어떤 차례로 다시 늘어세워도 모양이 같기만 하면, 두 줄은 처음부터 끝없이 많은 자리에서 "여기까지 나온 원소"가 일치한다.
:::

:::exercise[대각 합집합]
$W$를 비가산인 정칙 정렬집합, $N : W \to \mathscr{P}(W)$를 함수라 하고
$$
\begin{aligned}
\nabla = \{&w \in W : a \prec w \text{이고} \\
&w \in N_a \text{인 } a \text{가 있다}\}
\end{aligned}
$$
라 하자.

1. 함수 $C : W \to \mathscr{P}(W)$가 있어 모든 $a \in W$에서 $C_a$가 닫힌 비유계 집합이고 $N_a \cap C_a = \emptyset$이면 $\nabla$는 정상집합이 아님을 보여라.
2. $a$의 다음 원소를 $a^{+}$로 쓰고 $N_a = \{a, a^{+}\}$라 하자. 1의 가정을 만족하는 $C$를 하나 구하고, $\nabla$와 $\bigcup_{a \in W} N_a$를 구하라. 1의 $\nabla$를 $\bigcup_{a \in W} N_a$로 바꾸면 결론이 성립하는가?
:::

:::solution
**1.** [[diagonal-intersection|대각 교집합]]의 (1)에 의해 $\Delta = \Delta_{a \in W} C_a$는 닫힌 비유계 집합이다. $w \in \nabla$이면 $a \prec w$이고 $w \in N_a$인 $a$가 있고, $N_a \cap C_a = \emptyset$이므로 $w \notin C_a$이다. 따라서 $w \notin \Delta$이다. 곧 $\nabla \cap \Delta = \emptyset$이고, [[stationary-set|정상집합]]의 (2)에 의해 $\nabla$는 정상집합이 아니다.

**2.** $C_a = \{w \in W : a^{+} \prec w\}$로 두면 [[closed-unbounded-set|닫힌 비유계 집합]]의 (4)의 (i)에 의해 닫힌 비유계 집합이고 $N_a \cap C_a = \emptyset$이다.

$w \in \nabla$인 것은 $a \prec w$이고 $w \in \{a, a^{+}\}$인 $a$가 있다는 것인데, $w = a$는 $a \prec w$와 함께 성립하지 않으므로 $w = a^{+}$이다. 거꾸로 $w = a^{+}$이면 $a \prec w$이고 $w \in N_a$이다. 따라서 $\nabla$는 $W$의 어떤 원소의 다음 원소인 것 전체의 집합이다. 이 집합은 극한 원소 전체로 된 닫힌 비유계 집합과 만나지 않으므로 실제로 정상집합이 아니다.

한편 $w \in N_w$이므로 $\bigcup_{a \in W} N_a = W$이다. $W$는 닫힌 비유계 집합이므로 정상집합이다. 따라서 $\nabla$를 그냥 합집합으로 바꾸면 결론이 성립하지 않는다. $w$를 놓고 볼 때 $w$보다 앞의 번호 $a$에 대한 $N_a$만 따지는 것이 대각 합집합의 요점이다.
:::

:::exercise[상수이거나 엄격하게 순서를 지키는 부분]
$W$를 비가산인 정칙 정렬집합이라 하자. 모든 함수 $f : W \to W$에 대하여, 비유계인 $J \subseteq W$가 있어 $f|_J$가 상수함수이거나 엄격하게 순서를 지키는 함수임을 보여라.
:::

:::solution
$S = \{s \in W : f(s) \prec s\}$라 하고, $S$가 정상집합인지에 따라 나눈다.

*$S$가 정상집합일 때.* $f|_S$는 $S$에서 아래로 내려가는 함수이므로 [[fodor-lemma|포도르의 보조정리]]의 (2)에 의해, $J = \{s \in S : f(s) = a\}$가 비유계인 $a \in W$가 있다. $f|_J$는 값이 $a$인 상수함수이다.

*$S$가 정상집합이 아닐 때.* [[stationary-set|정상집합]]의 (2)에 의해 $S \cap C = \emptyset$인 닫힌 비유계 집합 $C$가 있다. $J = C \cap \operatorname{Cl}(f)$로 두면 [[closure-points-and-fixed-points|닫힌 점과 고정점]]의 (1)과 [[intersections-of-closed-unbounded-sets|닫힌 비유계 집합의 교집합]]의 (2)에 의해 $J$는 닫힌 비유계 집합이고, 특히 비유계이다. $s, t \in J$이고 $s \prec t$라 하자. $t$는 $f$의 닫힌 점이고 $s \prec t$이므로 $f(s) \prec t$이다. 또 $t \in C$이므로 $t \notin S$, 곧 $t \preceq f(t)$이다. 따라서
$$
f(s) \prec t \preceq f(t)
$$
이고 $f|_J$는 엄격하게 순서를 지킨다.

포도르의 보조정리에서 (3)이 아니라 (2)를 썼으므로 선택함수에 관한 가정이 필요하지 않다. $C$는 그런 집합이 있다는 데서 하나를 잡은 것이고, 한 번만 잡는다.
:::

:::exercise[정의역이 유한한 부분함수들]
$W$를 비가산인 정칙 정렬집합, $Y$를 집합이라 하고, 함수 $p : W \to \operatorname{Par}(Y, \{0, 1\})$의 $i$에서의 값을 $p_i$로 쓰자. 두 부분함수가 서로 맞는다는 것은 정의역이 겹치는 곳에서 값이 같다는 것이다([[extension-order-on-partial-functions|부분함수의 확장 순서]]).

1. 모든 $\operatorname{dom} p_i$가 유한집합이면, 비유계인 $J \subseteq W$가 있어 모든 $i, j \in J$에서 $p_i$와 $p_j$가 서로 맞음을 보여라.
2. $\mathbb{R}$을 정렬할 수 있다고 하고 $W = H(\mathbb{N})$이라 하자. 1에서 "유한집합"을 "가산집합"으로 바꾸면 성립하지 않음을 보여라.
:::

:::solution
**1.** $A_i = \operatorname{dom} p_i$로 두자. [[delta-system-lemma|델타계 보조정리]]의 (1)에 의해 비유계인 $J_0 \subseteq W$와 유한집합 $R \subseteq Y$가 있어, $i \ne j$인 모든 $i, j \in J_0$에서 $A_i \cap A_j = R$이다. $W$에 최대 원소가 없으므로 비유계인 $J_0$에는 원소가 둘 이상 있고, 따라서 $i \in J_0$마다 $R \subseteq A_i$이다. 그래서 $p_i|_R$는 $R$에서 $\{0, 1\}$로의 함수이다.

$Q = \{0, 1\}^R$라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 $Q$는 유한집합이므로 정렬할 수 있고 $|Q| < |W|$이다. $q \in Q$에 대하여 $J_q = \{i \in J_0 : p_i|_R = q\}$라 하면 $J_0 = \bigcup_{q \in Q} J_q$이다. 모든 $q$에서 $J_q$가 위로 유계라 하자. [[regular-and-singular-cardinals|정칙과 특이]]의 (3)의 (ii)에 의해 $|J_q| < |W|$이고, 같은 (3)의 (iv)에 의해 $|J_0| < |W|$이다. 다시 (ii)에 의해 $J_0$이 위로 유계가 되어 모순이다. 따라서 $J_q$가 비유계인 $q \in Q$가 있다. $J = J_q$로 두자.

$i, j \in J$이고 $x \in A_i \cap A_j$라 하자. $i = j$이면 $p_i(x) = p_j(x)$이다. $i \ne j$이면 $x \in R$이므로 $p_i(x) = q(x) = p_j(x)$이다. 따라서 $p_i$와 $p_j$는 서로 맞는다.

**2.** $\mathbb{R}$은 비가산이고 정렬할 수 있으므로 [[countable-ordinals|가산 서수 전체의 집합]]의 (5)에 의해 $|H(\mathbb{N})| \le |\mathbb{R}|$이고, [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $|\mathbb{R}| = |\{0, 1\}^{\mathbb{N}}|$이다. 따라서 단사 $p : W \to \{0, 1\}^{\mathbb{N}}$이 있다. $Y = \mathbb{N}$으로 두면 $p_i$는 정의역이 가산집합 $\mathbb{N}$인 부분함수이다. $i \ne j$이면 $p_i \ne p_j$이고 두 정의역이 모두 $\mathbb{N}$이므로 $p_i(n) \ne p_j(n)$인 $n$이 있다. 곧 $p_i$와 $p_j$는 서로 맞지 않는다. 비유계인 $J$는 원소를 둘 이상 가지므로 1의 결론을 만족하는 $J$가 없다.
:::

:::exercise[정상집합은 몇 개인가]
$K$가 정렬할 수 있는 무한집합이고 $\mathscr{P}(H(K))$를 정렬할 수 있다고 하자. $W = H(K)$라 하자.

1. $W$의 부분집합 가운데 정상집합이 아닌 것 전체의 집합 $\mathcal{N}$에 대하여 $|\mathcal{N}| = |\mathscr{P}(W)|$임을 보여라.
2. $W$의 정상집합 전체의 집합 $\mathcal{S}$에 대하여 $|\mathcal{S}| = |\mathscr{P}(W)|$임을 보여라.
:::

:::solution
[[ulam-matrix|울람 행렬]]의 (4)에 의해 $W$는 비가산인 정칙 정렬집합이다. $\mathcal{N}$과 $\mathcal{S}$는 $\mathscr{P}(W)$의 부분집합이므로 크기가 $|\mathscr{P}(W)|$ 이하이다. [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]에 의해 $|\mathscr{P}(W)| \le |\mathcal{N}|$과 $|\mathscr{P}(W)| \le |\mathcal{S}|$를 보이면 된다.

**1.** $M$을 $W$의 어떤 원소의 다음 원소인 것 전체의 집합이라 하자. $w \in W$이면 $w^{+} \in M$이므로 $M$은 비유계이고, [[closed-unbounded-set|닫힌 비유계 집합]]의 (1)의 (iii)에 의해 $|M| = |W|$이다. 같은 항목의 (4)의 (ii)에 의해 극한 원소 전체의 집합 $L$은 닫힌 비유계 집합이고 $M \cap L = \emptyset$이다. $T \subseteq M$이면 $T \cap L = \emptyset$이므로 $T \in \mathcal{N}$이다. 따라서 $\mathscr{P}(M) \subseteq \mathcal{N}$이고, [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 (7)의 (iii)에 의해 $|\mathscr{P}(W)| = |\mathscr{P}(M)| \le |\mathcal{N}|$이다.

**2.** 울람 행렬의 (4)에 의해 $|D| = |W|$인 $D \subseteq W$와, 값 $S_a$가 모두 정상집합이고 둘씩 서로소인 함수 $S : D \to \mathscr{P}(W)$가 있다. $a_0 \in D$를 하나 잡고 $D' = D - \{a_0\}$이라 하면 [[sums-and-finite-sequences-of-infinite-cardinals|무한 기수의 합과 곱과 유한열]]의 (5)에 의해 $|D'| = |D| = |W|$이다. $T \subseteq D'$에 대하여
$$
\Theta(T) = S_{a_0} \cup \bigcup_{a \in T} S_a
$$
로 정하자. $\Theta(T)$는 정상집합 $S_{a_0}$을 포함하므로 [[stationary-set|정상집합]]의 (1)의 (ii)에 의해 정상집합이다. $T = \emptyset$일 때에도 그렇다.

$\Theta$는 단사이다. $a \in D'$라 하자. $a \in T$이면 $S_a \subseteq \Theta(T)$이다. $a \notin T$이면 $S_a$는 $S_{a_0}$과도, $b \in T$인 모든 $S_b$와도 서로소이므로 $S_a \cap \Theta(T) = \emptyset$이고, 정상집합 $S_a$는 $W$와 만나므로 공집합이 아니어서 $S_a \not\subseteq \Theta(T)$이다. 따라서 $T = \{a \in D' : S_a \subseteq \Theta(T)\}$이고 $\Theta(T)$가 $T$를 정한다.

그러므로 $|\mathscr{P}(W)| = |\mathscr{P}(D')| \le |\mathcal{S}|$이다. 정상집합과 정상이 아닌 집합은 개수로는 구별되지 않는다.
:::
