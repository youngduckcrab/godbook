---
written_by: Claude
status: reviewed
sources:
  - ref: knight-game-theory-class-site
    loc: "Cooperative Games, Example questions, Question 1–2, src/topics/cooperative-games.md:17–63 (세 사람 게임의 한계 기여 벡터와 섀플리 값을 계산하기. 문제 '코어와 섀플리 값과 한계 기여 벡터'와 같은 종류); Question 4, 87–108 (만장일치 게임의 합으로 적어 섀플리 값을 구하기. 문제 '쌍마다 무게가 있는 게임'의 1이 쓰는 방법)"
added: 2026-12-23
---

:::exercise[코어와 섀플리 값과 한계 기여 벡터]
$N = 3$이고 $w(\{1\}) = 1$, $w(\{2\}) = 2$, $w(\{3\}) = 0$, $w(\{1, 2\}) = 8$, $w(\{1, 3\}) = 4$, $w(\{2, 3\}) = 5$, $w(I) = 10$이라 하자.

1. $x(I) = 10$인 $x \in \mathbb{R}^3$가 $\operatorname{Core}(w)$의 원소인 것은 정확히 $1 \le x_1 \le 5$, $2 \le x_2 \le 6$, $0 \le x_3 \le 2$일 때임을 보여라.
2. $\operatorname{Shv}(w)$를 구하고 코어의 원소임을 확인하여라.
3. $w$가 볼록하지 않음을 보이고, 코어에 들지 않는 한계 기여 벡터를 하나 찾아라.
:::

:::solution
**1.** $x(I) = 10$일 때 한 사람인 모임의 조건은 $x_1 \ge 1$, $x_2 \ge 2$, $x_3 \ge 0$이다. $x(\{1, 2\}) = 10 - x_3 \ge 8$은 $x_3 \le 2$와 같고, $x(\{1, 3\}) = 10 - x_2 \ge 4$는 $x_2 \le 6$, $x(\{2, 3\}) = 10 - x_1 \ge 5$는 $x_1 \le 5$와 같다. $\emptyset$과 $I$의 조건은 저절로 성립한다.

**2.** [[shapley-value|섀플리 값]]의 (1)의 (ii)를 쓴다. $N = 3$이면 $p_T$는 $|T| = 0, 1, 2$일 때 차례로 $\frac{1}{3}, \frac{1}{6}, \frac{1}{3}$이다.
$$
\begin{aligned}
\operatorname{Shv}_1(w) &= \tfrac{1}{3} + \tfrac{6 + 4}{6} + \tfrac{5}{3} = \tfrac{11}{3}, \\
\operatorname{Shv}_2(w) &= \tfrac{2}{3} + \tfrac{7 + 5}{6} + \tfrac{6}{3} = \tfrac{14}{3}, \\
\operatorname{Shv}_3(w) &= 0 + \tfrac{3 + 3}{6} + \tfrac{2}{3} = \tfrac{5}{3}
\end{aligned}
$$
합은 $10$이다. $1 \le \frac{11}{3} \le 5$, $2 \le \frac{14}{3} \le 6$, $0 \le \frac{5}{3} \le 2$이므로 1에 의해 코어의 원소이다.

**3.** $T = \{1, 2\}$, $T' = \{1, 3\}$이면 $w(T) + w(T') = 12$이고 $w(T \cup T') + w(T \cap T') = 10 + 1 = 11$이므로 볼록하지 않다. $\pi(k) = k$인 $\pi$에 대한 한계 기여 벡터는 $(1, 8 - 1, 10 - 8) = (1, 7, 2)$이고, $7 > 6$이므로 1에 의해 코어에 들지 않는다. 섀플리 값이 코어의 원소라고 해서 게임이 볼록한 것은 아니다. 곧 섀플리 값 항목의 (4)의 역은 성립하지 않는다.
:::

:::exercise[쌍마다 무게가 있는 게임]
$i, j \in I$, $i \ne j$마다 실수 $g_{ij} = g_{ji}$가 정해져 있다. 음수여도 된다. $w(T)$를 $T$에 들어 있는 두 사람의 쌍 $\{i, j\}$ 전체에 대한 $g_{ij}$의 합이라 하자. 원소가 하나 이하인 모임의 값은 $0$이다.

1. $\operatorname{Shv}_i(w) = \frac{1}{2} \sum_{j \in I - \{i\}} g_{ij}$임을 보여라.
2. $x = \operatorname{Shv}(w)$라 하자. 모든 모임 $T$에서
   $$
   x(T) - w(T) = \tfrac{1}{2} \sum_{i \in T} \sum_{j \in I - T} g_{ij}
   $$
   임을 보여라.
3. $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히 $\operatorname{Shv}(w) \in \operatorname{Core}(w)$일 때임을 보여라.
:::

:::solution
**1.** 쌍 $\{i, j\}$의 만장일치 게임 $\mathbf{u}_{\{i, j\}}$는 $T$가 그 쌍을 포함할 때만 $1$이므로, $w$는 쌍 전체에 대한 $g_{ij}\, \mathbf{u}_{\{i, j\}}$의 합이다. [[shapley-value-axioms|섀플리 값의 공리]]의 (2)의 (i)에서 이렇게 펼치는 방법은 하나뿐이므로, $c_{\{i, j\}} = g_{ij}$이고 원소가 둘이 아닌 모임의 $c_T$는 $0$이다. (2)의 (ii)에 의해 $\operatorname{Shv}_i(w)$는 $i$가 드는 쌍에 대한 $\frac{1}{2} g_{ij}$의 합이다.

**2.** 1에 의해
$$
\begin{aligned}
x(T) &= \tfrac{1}{2} \sum_{i \in T} \sum_{j \in T - \{i\}} g_{ij} \\
&\quad + \tfrac{1}{2} \sum_{i \in T} \sum_{j \in I - T} g_{ij}
\end{aligned}
$$
이다. 첫째 합에는 $T$에 들어 있는 쌍마다 $g_{ij}$가 두 번씩 나오므로 첫째 항은 $w(T)$이다.

**3.** $\operatorname{Shv}(w) \in \operatorname{Core}(w)$이면 코어는 공집합이 아니다. 거꾸로 $y \in \operatorname{Core}(w)$라 하자. $T \subseteq I$이면 $y(T) \ge w(T)$이고 $y(I - T) \ge w(I - T)$이므로 두 식을 더해
$$
w(I) = y(I) \ge w(T) + w(I - T)
$$
를 얻는다. $I$에 들어 있는 쌍은 $T$에 들거나 $I - T$에 들거나 한 사람씩 나뉘므로, $w(I) - w(T) - w(I - T)$는 $i \in T$, $j \in I - T$인 $g_{ij}$의 합이다. 이 합이 $0$ 이상이므로 2에 의해 $x(T) \ge w(T)$이다. 섀플리 값 항목의 (2)에 의해 $x(I) = w(I)$이므로 $x \in \operatorname{Core}(w)$이다.
:::

:::exercise[나머지 사람들에게서 거꾸로 정한 게임]
협조 게임 $w$에 대하여 $w^{\sharp}(T) = w(I) - w(I - T)$로 두자.

1. $w^{\sharp}$이 협조 게임이고 $\operatorname{Shv}(w^{\sharp}) = \operatorname{Shv}(w)$임을 보여라.
2. $x(I) = w(I)$인 $x \in \mathbb{R}^N$가 $\operatorname{Core}(w)$의 원소인 것은 정확히 모든 $T$에서 $x(T) \le w^{\sharp}(T)$일 때임을 보여라.
3. $\operatorname{Core}(w) \cap \operatorname{Core}(w^{\sharp}) \ne \emptyset$이면, 모든 $T$에서 $w(T) = x(T)$인 $x \in \mathbb{R}^N$가 있음을 보여라.
:::

:::solution
**1.** $w^{\sharp}(\emptyset) = w(I) - w(I) = 0$이다. $i \in I$, $T \subseteq I - \{i\}$이고 $T' = I - (T \cup \{i\})$라 하면 $I - T = T' \cup \{i\}$이므로
$$
\begin{aligned}
&w^{\sharp}(T \cup \{i\}) - w^{\sharp}(T) \\
&\quad = w(T' \cup \{i\}) - w(T')
\end{aligned}
$$
이다. $|T'| = N - |T| - 1$이므로 [[shapley-value|섀플리 값]]의 (1)의 $p_T$는 $p_{T'}$과 같다. $T$를 $T'$으로 보내는 함수는 $I - \{i\}$의 부분집합 전체에서 자기 자신으로의 전단사이므로, 그 (1)의 (ii)의 두 합은 같다.

**2.** $x(I) = w(I)$이면 $x(T) = w(I) - x(I - T)$이다. 따라서 $x(T) \le w^{\sharp}(T)$는 $x(I - T) \ge w(I - T)$와 같다. $T$가 모든 모임을 지나면 $I - T$도 모든 모임을 지난다.

**3.** $x$가 두 코어의 원소라 하자. $w^{\sharp}(I) = w(I) - w(\emptyset) = w(I)$이므로 $x(I) = w(I)$이고, 2에 의해 모든 $T$에서 $x(T) \le w^{\sharp}(T)$이다. $x \in \operatorname{Core}(w^{\sharp})$이므로 $x(T) \ge w^{\sharp}(T)$이다. 따라서 $x(T) = w^{\sharp}(T)$이고
$$
\begin{aligned}
w(I - T) &= w(I) - w^{\sharp}(T) \\
&= x(I) - x(T) \\
&= x(I - T)
\end{aligned}
$$
이다. $T$가 아무 모임이나 되므로 모든 모임에서 $w$의 값이 $x$의 합과 같다.
:::

:::exercise[값이 사람 수로 정해지는 게임의 코어]
$f(0) = 0$인 실수 $f(0), f(1), \dots, f(N)$이 있고 모든 모임 $T$에서 $w(T) = f(|T|)$라 하자.

1. $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히 $1 \le k \le N$인 모든 정수 $k$에서 $\frac{f(k)}{k} \le \frac{f(N)}{N}$일 때임을 보여라.
2. $N = 4$이고 $f(1) = 0$, $f(2) = 2$, $f(3) = 5$라 하자. $w$가 초가법이지만 코어가 공집합인 $f(4)$의 값을 모두 구하여라.
:::

:::solution
**1.** 부등식이 성립한다고 하고 모든 성분이 $\frac{f(N)}{N}$인 $x$를 잡자. $x(I) = f(N) = w(I)$이고, $|T| = k \ge 1$이면 $x(T) = k \cdot \frac{f(N)}{N} \ge f(k) = w(T)$이다. 따라서 $x \in \operatorname{Core}(w)$이다.

거꾸로 $x \in \operatorname{Core}(w)$이고 $1 \le k \le N$이라 하자. 사람 $1, \dots, N$을 이 차례로 둥글게 놓고, 사람 $a$부터 잇달아 $k$명을 모은 모임을 $T_a$라 하자($a = 1, \dots, N$). $k \le N$이므로 $|T_a| = k$이고, 사람마다 자기가 드는 $T_a$가 정확히 $k$개이다. 따라서
$$
\begin{aligned}
k\,f(N) &= k\,x(I) = \sum_{a=1}^{N} x(T_a) \\
&\ge N f(k)
\end{aligned}
$$
이다. $kN > 0$으로 나누면 구하는 부등식이다.

**2.** 공집합이 드는 경우의 초가법 부등식은 등식이다. 그 밖의 서로소인 두 모임의 원소의 개수는 $(1, 1)$, $(1, 2)$, $(1, 3)$, $(2, 2)$ 꼴이다. 앞의 둘은 $0 \le 2$, $2 \le 5$로 성립하고, 뒤의 둘은 $5 \le f(4)$, $4 \le f(4)$이다. 따라서 $w$가 초가법인 것은 정확히 $f(4) \ge 5$일 때이다. 코어가 공집합이 아닌 것은 1에 의해 $0 \le \frac{f(4)}{4}$, $1 \le \frac{f(4)}{4}$, $\frac{5}{3} \le \frac{f(4)}{4}$일 때, 곧 $f(4) \ge \frac{20}{3}$일 때이다. 답은 $5 \le f(4) < \frac{20}{3}$이다.
:::

:::exercise[값이 0과 1뿐인 게임]
모든 모임 $T$에서 $w(T) \in \{0, 1\}$이고 $w(I) = 1$이라 하자. $w(T) = 1$인 모든 모임 $T$에 드는 사람 전체의 집합을 $Z$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{Core}(w) = \{x \in \mathbb{R}^N : \\
   &\quad x \ge 0,\ x(I) = 1, \\
   &\quad i \in I - Z\text{이면 } x_i = 0\}
   \end{aligned}
   $$
2. $\operatorname{Core}(w) \ne \emptyset$인 것은 정확히 $Z \ne \emptyset$일 때임을 보여라.
3. 네 사람이 차례로 $5, 3, 2, 2$표를 갖고, 표의 합이 $8$ 이상인 모임의 값이 $1$, 다른 모임의 값이 $0$이라 하자. 코어와 섀플리 값을 구하여라.
:::

:::solution
**1.** $x \in \operatorname{Core}(w)$라 하자. $x(I) = w(I) = 1$이고 모든 $i$에서 $x_i \ge w(\{i\}) \ge 0$이다. $i \notin Z$이면 $w(T) = 1$이고 $i \notin T$인 모임 $T$가 있다. 성분이 모두 $0$ 이상이므로 $1 \le x(T) \le x(I) - x_i = 1 - x_i$이고, $x_i \le 0$이다. 따라서 $x_i = 0$이다.

거꾸로 $x$가 오른쪽 집합의 원소라 하자. $w(T) = 0$이면 $x(T) \ge 0 = w(T)$이다. $w(T) = 1$이면 $Z \subseteq T$이고 $T$ 밖의 성분은 $0$이므로 $x(T) = x(I) = 1 = w(T)$이다. 따라서 $x \in \operatorname{Core}(w)$이다.

**2.** $Z = \emptyset$이면 1의 조건에서 $x = 0$이고 $x(I) = 1$일 수 없으므로 코어는 공집합이다. $i \in Z$가 있으면 $i$번째 성분이 $1$이고 나머지가 $0$인 벡터가 1의 오른쪽 집합의 원소이다.

**3.** 값이 $1$인 모임 가운데 $\{1, 2\}$(합 $8$)와 $\{1, 3, 4\}$(합 $9$)가 있으므로 $Z \subseteq \{1\}$이다. 사람 $1$이 없으면 합이 $7$ 이하이므로 $Z = \{1\}$이고, 1에 의해 $\operatorname{Core}(w) = \{(1, 0, 0, 0)\}$이다.

[[shapley-value|섀플리 값]]의 (1)의 (ii)에서 $w(T \cup \{i\}) - w(T)$가 $1$인 $T$만 남는다. $N = 4$이면 $p_T$는 $|T| = 1, 2, 3$일 때 차례로 $\frac{1}{12}, \frac{1}{12}, \frac{1}{4}$이다.

- $i = 1$: $T$는 $\{2\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$, $\{2, 3, 4\}$이다. 합은 $\frac{4}{12} + \frac{1}{4} = \frac{7}{12}$이다.
- $i = 2$: $T$는 $\{1\}$, $\{1, 3\}$, $\{1, 4\}$이다. 합은 $\frac{3}{12} = \frac{1}{4}$이다.
- $i = 3$: $T$는 $\{1, 4\}$뿐이고, $i = 4$이면 $\{1, 3\}$뿐이다. 각각 $\frac{1}{12}$이다.

따라서 $\operatorname{Shv}(w) = \bigl(\frac{7}{12}, \frac{1}{4}, \frac{1}{12}, \frac{1}{12}\bigr)$이고, 합은 $1$이다.
:::

:::exercise[꼭짓점이 내시 협상 해가 되는 기준점]
$F = \{x \in \mathbb{R}^2 : x \ge 0,\ x_1 + x_2 \le 8,\ 2x_1 + x_2 \le 12\}$라 하자. $F$는 콤팩트 볼록집합이다.

1. $\operatorname{Nb}(F, (3, 1))$을 구하여라.
2. $d < (4, 4)$인 $d \in \mathbb{R}^2$에 대하여, $\operatorname{Nb}(F, d) = (4, 4)$인 것은 정확히
   $$
   4 - d_1 \le 4 - d_2 \le 2(4 - d_1)
   $$
   일 때임을 보여라.
:::

:::solution
**1.** $z = \bigl(\frac{17}{4}, \frac{7}{2}\bigr)$로 두자. $2z_1 + z_2 = 12$이고 $z_1 + z_2 = \frac{31}{4} \le 8$이므로 $z \in F$이고, $(3, 1) < z$이다. $z_1 - 3 = \frac{5}{4}$, $z_2 - 1 = \frac{5}{2}$이므로 $x \in F$이면
$$
\begin{aligned}
&\frac{x_1 - 3}{5/4} + \frac{x_2 - 1}{5/2} \\
&\quad = \frac{2(2x_1 + x_2) - 14}{5} \\
&\quad \le \frac{24 - 14}{5} = 2
\end{aligned}
$$
이다. [[nash-bargaining-solution|내시 협상 해]]의 (2)에 의해 $\operatorname{Nb}(F, (3, 1)) = z$이다.

**2.** $a = 4 - d_1 > 0$, $b = 4 - d_2 > 0$으로 두자. $(4, 4) \in F$이므로 $(F, d)$는 협상 문제이다. $\frac{x_1 - d_1}{a} = 1 + \frac{x_1 - 4}{a}$이고 둘째 항도 같은 꼴이므로, 같은 항목의 (2)에 의해 $\operatorname{Nb}(F, d) = (4, 4)$인 것은 정확히 모든 $x \in F$에서
$$
\frac{x_1 - 4}{a} + \frac{x_2 - 4}{b} \le 0
$$
일 때이다. $ab > 0$을 곱하면 $b(x_1 - 4) + a(x_2 - 4) \le 0$이다.

이 부등식이 $F$에서 성립한다고 하자. $(0, 8) \in F$에서 $-4b + 4a \le 0$이므로 $a \le b$이고, $(6, 0) \in F$에서 $2b - 4a \le 0$이므로 $b \le 2a$이다.

거꾸로 $a \le b \le 2a$라 하자. $x \in F$이면
$$
\begin{aligned}
&b(x_1 - 4) + a(x_2 - 4) \\
&\quad = (b - a)(2x_1 + x_2 - 12) \\
&\qquad + (2a - b)(x_1 + x_2 - 8)
\end{aligned}
$$
이다. 오른쪽에서 $x_1$의 계수는 $2(b - a) + (2a - b) = b$, $x_2$의 계수는 $(b - a) + (2a - b) = a$, 상수항은 $-12(b - a) - 8(2a - b) = -4a - 4b$로 왼쪽과 같다. $b - a \ge 0$, $2a - b \ge 0$이고 괄호 안의 두 식은 $F$에서 $0$ 이하이므로 부등식이 성립한다.
:::

:::exercise[기준점을 옮길 때의 내시 협상 해]
$(F, d)$가 협상 문제이고 $z = \operatorname{Nb}(F, d)$라 하자.

1. $0 \le t < 1$이고 $d' = d + t(z - d)$이면, $(F, d')$이 협상 문제이고 $\operatorname{Nb}(F, d') = z$임을 보여라.
2. $d_1 < d_1'$이고 $d' = (d_1', d_2)$이며 $(F, d')$도 협상 문제라 하자. $z' = \operatorname{Nb}(F, d')$이면 $z_1 \le z_1'$임을 보여라.
:::

:::solution
$d < z$이므로 [[nash-bargaining-solution|내시 협상 해]]의 (2)의 부등식은 양변에서 $2$를 빼어
$$
\frac{x_1 - z_1}{z_1 - d_1} + \frac{x_2 - z_2}{z_2 - d_2} \le 0
$$
으로 적을 수 있다.

**1.** $z - d' = (1 - t)(z - d)$이고 $1 - t > 0$이므로 $d' < z$이다. 따라서 $(F, d')$은 협상 문제이다. 모든 $x \in F$에서 위의 부등식을 $1 - t$로 나누면 $d$를 $d'$으로 바꾼 부등식이 되므로, 같은 항목의 (2)에 의해 $z = \operatorname{Nb}(F, d')$이다.

**2.** $z_1' < z_1$이라 하고 $a = z_1 - z_1' > 0$, $b = z_2' - z_2$로 두자. $(F, d)$의 부등식에 $x = z'$을, $(F, d')$의 부등식에 $x = z$를 넣으면
$$
\begin{aligned}
\frac{b}{z_2 - d_2} &\le \frac{a}{z_1 - d_1}, \\
\frac{a}{z_1' - d_1'} &\le \frac{b}{z_2' - d_2}
\end{aligned}
$$
이다. 둘째 식의 왼쪽이 양수이므로 $b > 0$, 곧 $z_2 < z_2'$이고 $\frac{b}{z_2' - d_2} < \frac{b}{z_2 - d_2}$이다. 이어 쓰면 $\frac{a}{z_1' - d_1'} < \frac{a}{z_1 - d_1}$이므로 $z_1 - d_1 < z_1' - d_1'$이다. 그런데 $z_1' < z_1$이고 $d_1 < d_1'$이므로 $z_1' - d_1' < z_1 - d_1$이다. 모순이다.
:::

:::exercise[고를 수 있는 점이 늘 때]
$F = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 1\}$이고 $G = \{x \in \mathbb{R}^2 : 0 \le x_1 \le 1,\ 0 \le x_2 \le 4 - 3x_1\}$이라 하자.

1. $F \subseteq G$임을 보이고 $\operatorname{Nb}(F, 0)$과 $\operatorname{Nb}(G, 0)$을 구하여라.
2. 1의 결과가 내시 협상 해의 (IIA)와 어긋나지 않는 까닭을 말하여라.
:::

:::solution
$F$와 $G$는 유계인 닫힌집합이고 일차부등식으로 정한 볼록집합이며, 성분이 모두 양수인 점을 갖는다. 따라서 $(F, 0)$과 $(G, 0)$은 협상 문제이다.

**1.** $x \in F$이면 $x_1 \le 1$이므로 $4 - 3x_1 \ge 1 \ge x_2$이고 $x \in G$이다. $F$에서 $x_1 + x_2 \le 2$이므로 [[nash-bargaining-solution|내시 협상 해]]의 (2)에 의해 $\operatorname{Nb}(F, 0) = (1, 1)$이다. $z = \bigl(\frac{2}{3}, 2\bigr)$은 $4 - 3 \cdot \frac{2}{3} = 2$이므로 $G$의 원소이고, $x \in G$이면
$$
\frac{x_1}{2/3} + \frac{x_2}{2} = \frac{3x_1 + x_2}{2} \le \frac{4}{2} = 2
$$
이므로 $\operatorname{Nb}(G, 0) = \bigl(\frac{2}{3}, 2\bigr)$이다. 점이 늘었는데 첫째 성분은 $1$에서 $\frac{2}{3}$로 줄었다.

**2.** [[nash-bargaining-axioms|내시 협상 해의 공리]]의 (IIA)는 $F \subseteq G$이고 $\operatorname{Nb}(G, 0) \in F$일 때만 두 답이 같다고 말한다. 여기서는 $\operatorname{Nb}(G, 0)$의 둘째 성분이 $2$이므로 $\operatorname{Nb}(G, 0) \notin F$이고, (IIA)의 가정이 성립하지 않는다.
:::
