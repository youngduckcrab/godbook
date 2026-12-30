---
written_by: Claude
status: reviewed
added: 2026-12-30
---

:::exercise[세 가지 넣기]
$M = v_0(\lambda(v_1v_2v_0))$, $N = \lambda(v_0v_1)$이라 하자.

1. $M[N]$, $M[N/v_0]$, $M[N/v_1]$을 구하라.
2. $\operatorname{FV}(M)$과 $\operatorname{FV}(N)$을 구하고, 1의 세 항의 자유 변수를 1의 결과를 보지 않고 구하라.
:::

:::solution
**1.** 세 항은 모두 $M$에 [[renaming-and-simultaneous-substitution|동시 대입]] $\operatorname{sub}_\sigma$를 한 것이고 $\sigma$만 다르다. $\operatorname{sub}$의 등식에 의해
$$
\begin{aligned}
&\operatorname{sub}_\sigma(M) \\
&\quad = \sigma(0)\bigl(\lambda(\sigma{\uparrow}(1)\,\sigma{\uparrow}(2)\,v_0)\bigr)
\end{aligned}
$$
이고 $\sigma{\uparrow}(1) = \operatorname{ren}_{\mathsf{s}}(\sigma(0))$, $\sigma{\uparrow}(2) = \operatorname{ren}_{\mathsf{s}}(\sigma(1))$이다. 또 $\operatorname{ren}_{\mathsf{s}}(N) = \lambda(v_{\mathsf{s}{\uparrow}(0)}v_{\mathsf{s}{\uparrow}(1)}) = \lambda(v_0v_2)$이다.

- $M[N]$에서는 $\sigma = N \cdot v$이므로 $\sigma(0) = N$, $\sigma(1) = v_0$이다.
  $$M[N] = N\bigl(\lambda((\lambda(v_0v_2))v_1v_0)\bigr)$$
- $M[N/v_0]$에서는 [[named-abstraction|이름 있는 추상화]]의 정의에 의해 $\sigma(0) = N$, $\sigma(1) = v_1$이다.
  $$
  \begin{aligned}
  &M[N/v_0] \\
  &\quad = N\bigl(\lambda((\lambda(v_0v_2))v_2v_0)\bigr)
  \end{aligned}
  $$
- $M[N/v_1]$에서는 $\sigma(0) = v_0$, $\sigma(1) = N$이다.
  $$
  \begin{aligned}
  &M[N/v_1] \\
  &\quad = v_0\bigl(\lambda(v_1(\lambda(v_0v_2))v_0)\bigr)
  \end{aligned}
  $$

**2.** $\operatorname{FV}(v_1v_2v_0) = \{0, 1, 2\}$이므로 $\operatorname{FV}(\lambda(v_1v_2v_0)) = \{0, 1\}$이고 $\operatorname{FV}(M) = \{0, 1\}$이다. $\operatorname{FV}(v_0v_1) = \{0, 1\}$이므로 $\operatorname{FV}(N) = \{0\}$이다.

$0 \in \operatorname{FV}(M)$이므로 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 (3)에 의해
$$
\begin{aligned}
\operatorname{FV}(M[N]) &= \operatorname{FV}(\lambda M) \cup \operatorname{FV}(N) \\
&= \{0\} \cup \{0\} = \{0\}
\end{aligned}
$$
이다. 나머지는 [[substitution-lemma-for-lambda-terms|람다 항의 대입 보조정리]]의 (7)에서 나온다. $v_0$과 $v_1$이 모두 $M$에 자유롭게 나오므로
$$
\begin{aligned}
\operatorname{FV}(M[N/v_0]) &= \{1\} \cup \{0\} \\
&= \{0, 1\}, \\
\operatorname{FV}(M[N/v_1]) &= \{0\} \cup \{0\} \\
&= \{0\}
\end{aligned}
$$
이다. 1에서 구한 항에서 직접 세어도 같다.
:::

:::exercise[이름과 번호 사이를 오가기]
1. $x = v_0$, $y = v_1$, $z = v_3$일 때 $\lambda x.y(\lambda y.xyz)$를 이름 없는 꼴로 적어라.
2. $P = \lambda\lambda\bigl(v_1v_3(\lambda(v_1v_4))\bigr)$을 $\lambda ab.Q$의 꼴로 적어라. $a = v_5$, $b = v_6$으로 두고, $Q$ 안의 추상화에는 $c = v_7$을 써라.
3. 2의 답에서 $a$를 모두 $v_1$로 바꾸어 적으면 어떤 항이 되는가? $P$와 같은가?
:::

:::solution
수 $n$의 이름 바꾸기 $\xi_n$은 [[named-abstraction|이름 있는 추상화]]의 것이다. $\xi_n(n) = 0$이고 $m \ne n$이면 $\xi_n(m) = m + 1$이다.

**1.** 안쪽부터 푼다. $\xi_1$은 $0, 1, 3$을 $1, 0, 4$로 보내므로 $\lambda y.xyz = \lambda(v_1v_0v_4)$이다. 이제 $v_1(\lambda(v_1v_0v_4))$에서 $x = v_0$을 추상화한다. 바깥의 $v_1$은 $v_{\xi_0(1)} = v_2$가 된다. $\lambda$ 안에서는 $\xi_0{\uparrow}$를 쓰고, 그 값은 $0$에서 $0$, $1$에서 $\xi_0(0) + 1 = 1$, $4$에서 $\xi_0(3) + 1 = 5$이다. 따라서
$$\lambda x.y(\lambda y.xyz) = \lambda\bigl(v_2(\lambda(v_1v_0v_5))\bigr)$$
이다.

**2.** 답은
$$P = \lambda ab.\bigl(a\,v_1(\lambda c.b\,v_1)\bigr)$$
이다. 오른쪽을 풀어 확인한다. $\lambda c.b\,v_1 = \lambda(v_{\xi_7(6)}v_{\xi_7(1)}) = \lambda(v_7v_2)$이다.

$v_5v_1(\lambda(v_7v_2))$에서 $b = v_6$을 추상화하면 바깥의 $5, 1$은 $6, 2$가 되고, $\lambda$ 안에서는 $\xi_6{\uparrow}(7) = \xi_6(6) + 1 = 1$, $\xi_6{\uparrow}(2) = \xi_6(1) + 1 = 3$이다. 결과는 $\lambda\bigl(v_6v_2(\lambda(v_1v_3))\bigr)$이다.

여기서 $a = v_5$를 추상화한다. 첫 $\lambda$ 안에서는 $\xi_5{\uparrow}$를 쓰므로 $6$은 $\xi_5(5) + 1 = 1$, $2$는 $\xi_5(1) + 1 = 3$이 된다. 그 안의 $\lambda$ 안에서는 $(\xi_5{\uparrow}){\uparrow}$를 쓰므로 $1$은 그대로이고 $3$은 $\xi_5{\uparrow}(2) + 1 = 4$가 된다. 결과는 $\lambda\lambda\bigl(v_1v_3(\lambda(v_1v_4))\bigr) = P$이다.

**3.** $\lambda v_1v_6.\bigl(v_1v_1(\lambda v_7.v_6v_1)\bigr)$이다. 같은 방법으로 풀면, $v_6$까지 추상화한 것은 $\lambda\bigl(v_2v_2(\lambda(v_1v_3))\bigr)$이다. $v_1$을 추상화할 때 $\xi_1{\uparrow}(2) = \xi_1(1) + 1 = 1$이고 $(\xi_1{\uparrow}){\uparrow}(3) = \xi_1{\uparrow}(2) + 1 = 2$이므로
$$\lambda\lambda\bigl(v_1v_1(\lambda(v_1v_2))\bigr)$$
이다. 이것은 $P$와 다르다. $\operatorname{FV}(P) = \{1\}$이므로 $v_1$은 추상화 $P$에 이름을 붙이는 이름 있는 추상화의 (4)의 가정에 맞지 않는다. 실제로 새 항은 닫힌 항이어서 자유 변수부터 다르다.
:::

:::exercise[대입한 항의 길이]
수 $n$과 항 $M$에 대하여 수 $o_n(M)$을 다음으로 정한다. $o_n(M)$은 $v_n$이 $M$에 자유롭게 나오는 횟수이다.
$$
\begin{gathered}
o_n(v_n) = 1, \quad o_n(v_m) = 0 \ (m \ne n), \\
o_n(\mathsf{c}_m) = 0, \\
o_n(MM') = o_n(M) + o_n(M'), \\
o_n(\lambda M) = o_{n+1}(M)
\end{gathered}
$$

1. $|M[N]| = |M| + o_0(M)(|N| - 1)$임을 보여라.
2. $|N| \ge 2$일 때, $|M[N]| = |M|$인 것은 정확히 $0 \notin \operatorname{FV}(M)$일 때임을 보여라.
3. $M[N]$이 $(\lambda M)N$보다 길 조건을 $o_0(M) = 1$일 때와 $o_0(M) = 2$일 때 각각 구하라.
:::

:::solution
**1.** $\sigma = N \cdot v$라 하고 $\sigma{\uparrow}^j$를 [[composition-of-substitutions|대입의 합성]]의 (9)의 것이라 하자. 모든 수 $j$에서
$$
\begin{aligned}
&|\operatorname{sub}_{\sigma{\uparrow}^j}(M)| \\
&\quad = |M| + o_j(M)(|N| - 1)
\end{aligned}
$$
임을 $M$에 대한 귀납법([[lambda-term|람다 항]]의 (1))으로 보인다. $j = 0$이면 구하는 식이다.

- $M = v_m$, $m < j$. 대입의 합성의 (9)에 의해 $\sigma{\uparrow}^j(m) = v_m$이고 양변은 $1$이다.
- $M = v_j$. 같은 (9)에 의해 $\sigma{\uparrow}^j(j) = \operatorname{ren}_{\mathsf{s}_j}(N)$이다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 (4)에 의해 길이는 $|N| = 1 + 1 \cdot (|N| - 1)$이다.
- $M = v_{j+n+1}$. $\sigma{\uparrow}^j(j + n + 1) = \operatorname{ren}_{\mathsf{s}_j}(v_n)$은 변수이고 양변은 $1$이다.
- $M$이 상수이면 바뀌지 않고 양변은 $1$이다.
- $M = PQ$이면 $|PQ| = 1 + |P| + |Q|$와 $o_j(PQ) = o_j(P) + o_j(Q)$, 그리고 귀납 가정에서 나온다.
- $M = \lambda P$이면 $\operatorname{sub}_{\sigma{\uparrow}^j}(\lambda P) = \lambda(\operatorname{sub}_{\sigma{\uparrow}^{j+1}}(P))$이다. $j + 1$에서의 귀납 가정에 의해 길이는 $1 + |P| + o_{j+1}(P)(|N| - 1)$이고, $1 + |P| = |\lambda P|$, $o_{j+1}(P) = o_j(\lambda P)$이다.

**2.** 먼저 $o_n(M) \ge 1$인 것은 정확히 $n \in \operatorname{FV}(M)$일 때이다. 모든 $n$에 대한 주장으로 두고 $M$에 대한 귀납법을 쓰면, 원자 항에서는 정의이다. 적용에서는 $o_n(P) + o_n(Q) \ge 1$인 것이 정확히 둘 가운데 하나가 $1$ 이상일 때이고, 추상화에서는 $n \in \operatorname{FV}(\lambda P)$와 $n + 1 \in \operatorname{FV}(P)$가 같다는 것을 쓴다.

$|N| - 1 \ge 1$이므로 1에 의해 $|M[N]| = |M|$인 것은 정확히 $o_0(M) = 0$일 때이고, 이것은 $0 \notin \operatorname{FV}(M)$과 같다.

**3.** 람다 항의 (4)에 의해 $|(\lambda M)N| = 2 + |M| + |N|$이다. 1에 의해 $M[N]$이 더 길 조건은
$$o_0(M)(|N| - 1) > |N| + 2$$
이다. $o_0(M) = 1$이면 $|N| - 1 > |N| + 2$이므로 결코 성립하지 않는다. $o_0(M) = 2$이면 $2|N| - 2 > |N| + 2$, 곧 $|N| \ge 5$일 때이고, $M$의 나머지 모양과는 관계없다.
:::

:::exercise[넣어도 그대로인 항]
1. 항 $M$에 대한 다음 세 조건이 서로 같음을 보여라.
   - (i) $M$은 닫힌 항이다.
   - (ii) 모든 항 $N$에서 $M[N] = M$이다.
   - (iii) $M[\mathsf{I}] = M$이다.
2. $M[v_0] = M$인 것은 정확히 $\operatorname{FV}(M) \subseteq \{0\}$일 때임을 보여라.
:::

:::solution
**1.** (i)이면 [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 (4)에 의해 (ii)이다. (ii)에서 $N = \mathsf{I}$로 두면 (iii)이다.

(iii)이면 (i)임을 대우로 보인다. $M$이 닫힌 항이 아니라 하자. 자유 변수의 (1)에 의해 $\operatorname{FV}(M)$은 공집합이 아니고 위로 유계이므로 가장 큰 원소 $k$가 있다. $\mathsf{I}$는 닫힌 항이므로 자유 변수의 (3)에 의해, $0$이 $\operatorname{FV}(M)$에 들든 들지 않든
$$
\begin{aligned}
\operatorname{FV}(M[\mathsf{I}]) &= \operatorname{FV}(\lambda M) \\
&= \{n : n + 1 \in \operatorname{FV}(M)\}
\end{aligned}
$$
이다. $k + 1 \notin \operatorname{FV}(M)$이므로 $k$는 이 집합에 들지 않는다. $k \in \operatorname{FV}(M)$이므로 두 항의 자유 변수가 다르고 $M[\mathsf{I}] \ne M$이다.

**2.** $\operatorname{FV}(M) \subseteq \{0\}$이라 하자. $M[v_0]$은 대입 $v_0 \cdot v$를 한 것이고 $(v_0 \cdot v)(0) = v_0$이므로, 이 대입의 값은 $\operatorname{FV}(M)$ 위에서 $v$와 같다. 자유 변수의 (2)에 의해 $M[v_0] = M$이다.

거꾸로 $\operatorname{FV}(M) \not\subseteq \{0\}$이라 하고 $\operatorname{FV}(M)$의 가장 큰 원소를 $k$라 하면 $k \ge 1$이다. 자유 변수의 (3)에 의해
$$
\operatorname{FV}(M[v_0]) \subseteq \operatorname{FV}(\lambda M) \cup \{0\}
$$
이다. $k + 1 \notin \operatorname{FV}(M)$이므로 $k \notin \operatorname{FV}(\lambda M)$이고 $k \ne 0$이다. 따라서 $k \notin \operatorname{FV}(M[v_0])$이고 $M[v_0] \ne M$이다.
:::

:::exercise[되돌릴 수 있는 대입]
$\sigma$가 대입이라 하자.

1. 모든 항 $M$에서 $\operatorname{sub}_\tau(\operatorname{sub}_\sigma(M)) = M$인 대입 $\tau$가 있으면, $\sigma = v \circ \xi$인 단사인 이름 바꾸기 $\xi$가 있음을 보여라.
2. 거꾸로 $\sigma = v \circ \xi$이고 $\xi$가 단사이면 그런 $\tau$가 있음을 보여라.
3. 1의 $\tau$에 대하여 모든 항 $M$에서 $\operatorname{sub}_\sigma(\operatorname{sub}_\tau(M)) = M$이라고 할 수 있는가?
:::

:::solution
**1.** $M = v_n$으로 두면 $\operatorname{sub}_\tau(\sigma(n)) = v_n$이다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 정의에 의해 $\operatorname{sub}_\tau$는 상수를 상수로, 적용을 적용으로, 추상화를 추상화로 보낸다. [[lambda-term|람다 항]]의 (2)에 의해 변수 $v_n$은 이 셋 가운데 어느 것도 아니므로 $\sigma(n)$은 변수이다. 그 번호를 $\xi(n)$이라 하면 $\sigma = v \circ \xi$이다. $\xi(n) = \xi(m)$이면
$$v_n = \operatorname{sub}_\tau(v_{\xi(n)}) = \operatorname{sub}_\tau(v_{\xi(m)}) = v_m$$
이므로 $n = m$이다. 곧 $\xi$는 단사이다.

**2.** $m = \xi(n)$인 $n$이 있으면 그 $n$을, 없으면 $0$을 $\eta(m)$으로 정한다. $\xi$가 단사이므로 그런 $n$은 많아야 하나이고, $\eta \circ \xi = \mathrm{id}$이다. $\tau = v \circ \eta$로 둔다. [[composition-of-substitutions|대입의 합성]]의 (1)에 의해 $\operatorname{sub}_\sigma = \operatorname{ren}_\xi$이고 $\operatorname{sub}_\tau = \operatorname{ren}_\eta$이다. 그 (2)와 (1)에 의해
$$
\begin{aligned}
\operatorname{sub}_\tau(\operatorname{sub}_\sigma(M)) &= \operatorname{ren}_\eta(\operatorname{ren}_\xi(M)) \\
&= \operatorname{ren}_{\mathrm{id}}(M) = M
\end{aligned}
$$
이다.

**3.** 할 수 없다. $\xi = \mathsf{s}$, 곧 $\sigma(n) = v_{n+1}$이고 $\tau$가 2에서 만든 것이면 $\eta(0) = 0$이므로
$$\operatorname{sub}_\sigma(\operatorname{sub}_\tau(v_0)) = \operatorname{sub}_\sigma(v_0) = v_1$$
이고, 이것은 $v_0$이 아니다.
:::

:::exercise[새 변수를 넣어 두 항을 견주기]
1. 수 $k$에 대하여 $k \notin \operatorname{FV}(\lambda M) \cup \operatorname{FV}(\lambda M')$이고 $M[v_k] = M'[v_k]$이면 $M = M'$임을 보여라.
2. 모든 $k$에 대하여, 자유 변수에 대한 조건이 없으면 1이 거짓임을 보여라.
3. $v_k$를 닫힌 항으로 바꾸면, 어떤 닫힌 항 $N$을 고르더라도 "$M[N] = M'[N]$이면 $M = M'$"이라고 할 수 없음을 보여라.
:::

:::solution
**1.** $x = v_k$라 하자. $x \notin \operatorname{FV}(\lambda M)$이므로 [[named-abstraction|이름 있는 추상화]]의 (4)에 의해 $\lambda M = \lambda x.(M[x])$이고, 같은 까닭으로 $\lambda M' = \lambda x.(M'[x])$이다. $M[x] = M'[x]$이므로 $\lambda M = \lambda M'$이고, [[lambda-term|람다 항]]의 (2)에 의해 $M = M'$이다.

**2.** $M = v_0$, $M' = v_{k+1}$로 둔다. [[renaming-and-simultaneous-substitution|이름 바꾸기와 동시 대입]]의 (3)에 의해 $M[v_k] = v_k = M'[v_k]$이지만 $M \ne M'$이다. 여기서 $\operatorname{FV}(\lambda M') = \{k\}$이므로 1의 조건이 성립하지 않는다.

**3.** $N$이 닫힌 항이라 하고 $M = v_0$, $M' = N$으로 둔다. $M[N] = N$이고, [[free-variables-of-a-lambda-term|람다 항의 자유 변수]]의 (4)에 의해 $M'[N] = N[N] = N$이다. 두 결과가 같지만, 같은 (4)에 의해 변수는 닫힌 항이 아니므로 $M \ne M'$이다. 새 변수는 $M$에 이미 있던 것과 구별되지만 닫힌 항은 $M$에 이미 들어 있을 수 있다.
:::

:::exercise[닫힌 항의 개수]
$k \ge 0$, $n \ge 1$에 대하여, 길이가 $n$이고 자유 변수의 번호가 모두 $k$보다 작은 순수한 항의 개수를 $a_k(n)$이라 하자.

1. $a_k(1) = k$이고 $n \ge 1$이면
   $$
   \begin{aligned}
   &a_k(n + 1) = a_{k+1}(n) \\
   &\quad + \sum_{\substack{i + j = n \\ i, j \ge 1}} a_k(i)\,a_k(j)
   \end{aligned}
   $$
   임을 보여라. $n = 1$이면 합은 $0$이다.
2. 길이가 $2$, $3$, $4$, $5$인 닫힌 순수한 항의 개수를 구하고, 길이가 $4$인 것을 모두 적어라.
3. $\llbracket P \rrbracket$가 길이 $5$인 닫힌 순수한 항인 이름 있는 항 $P$들은 알파 동치로 몇 개의 동치류로 나뉘는가?
:::

:::solution
**1.** [[lambda-term|람다 항]]의 (4)에 의해 적용의 길이는 $3$ 이상이고 추상화의 길이는 $2$ 이상이므로, 길이가 $1$인 항은 원자 항이다. 그 가운데 순수한 것은 변수이고 $\operatorname{FV}(v_m) = \{m\}$이므로 $a_k(1) = k$이다.

길이가 $n + 1 \ge 2$인 순수한 항은 추상화이거나 적용이고, 람다 항의 (2)에 의해 둘은 겹치지 않으며 성분이 하나로 정해진다. 성분이 순수한 항인 것은 람다 항의 (6)이다.
- $\lambda M$의 길이가 $n + 1$인 것은 $|M| = n$인 것이다. $\operatorname{FV}(\lambda M)$은 $m + 1 \in \operatorname{FV}(M)$인 $m$ 전체이므로, 그 원소가 모두 $k$보다 작은 것은 정확히 $\operatorname{FV}(M)$의 원소가 모두 $k + 1$보다 작을 때이다. 이런 항은 $a_{k+1}(n)$개이다.
- $MN$의 길이가 $n + 1$인 것은 $|M| + |N| = n$인 것이고, $\operatorname{FV}(MN) = \operatorname{FV}(M) \cup \operatorname{FV}(N)$이므로 조건은 $M$과 $N$ 각각에 대한 조건이다. 길이가 $i$, $j$인 것은 $a_k(i)\,a_k(j)$개이다.

$n$에 대한 귀납법으로 이 개수들은 모두 유한하고, 더하면 주어진 식이다.

**2.** 닫힌 항은 $k = 0$인 경우이고 $a_0(1) = 0$이다. 필요한 값을 차례로 구한다.
$$
\begin{aligned}
a_0(2) &= a_1(1) = 1, \\
a_0(3) &= a_1(2) + a_0(1)^2 = a_2(1) = 2, \\
a_1(3) &= a_2(2) + a_1(1)^2 \\
&= a_3(1) + 1 = 4, \\
a_0(4) &= a_1(3) + 2a_0(1)a_0(2) = 4
\end{aligned}
$$
이고
$$
\begin{aligned}
a_2(3) &= a_3(2) + a_2(1)^2 \\
&= a_4(1) + 4 = 8, \\
a_1(4) &= a_2(3) + 2a_1(1)a_1(2) \\
&= 8 + 2 \cdot 1 \cdot 2 = 12, \\
a_0(5) &= a_1(4) + 2a_0(1)a_0(3) \\
&\quad + a_0(2)^2 \\
&= 12 + 0 + 1 = 13
\end{aligned}
$$
이다. 따라서 차례로 $1$, $2$, $4$, $13$개이다. 길이가 $4$인 것은
$$
\begin{gathered}
\lambda\lambda\lambda v_0, \quad \lambda\lambda\lambda v_1, \\
\lambda\lambda\lambda v_2, \quad \lambda(v_0v_0)
\end{gathered}
$$
의 넷이다. 이들은 서로 다르고 모두 조건에 맞으며, 개수가 넷이므로 이것이 전부이다.

**3.** $13$개이다. [[alpha-equivalence-of-named-terms|이름 있는 항과 알파 동치]]의 (5)에 의해 $P$의 동치류에 $\llbracket P \rrbracket$를 대응시키는 것은 동치류 전체에서 람다 항 전체로의 전단사이다. 따라서 $\llbracket P \rrbracket$가 주어진 조건을 만족하는 동치류의 개수는 그 조건을 만족하는 람다 항의 개수 $a_0(5) = 13$이다.
:::
