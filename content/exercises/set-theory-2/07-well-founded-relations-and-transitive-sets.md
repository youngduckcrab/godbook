---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Using Ordinal Addition, rankcomputation, content/set-theory/ord-arithmetic/using-addition.tex:10–49 — 문제 '집합이 처음 들어가는 단계'와 같은 계산(멱집합, 두 원소의 집합, 합집합의 높이. 출처는 서수 높이로 모든 집합에서 말하고, 문제는 유한 단계의 번호로 말한다)"
  - ref: open-logic-project-text
    loc: "Pairs, Tuples, Cartesian Products, wienerkuratowski 와 그 아래의 연습문제, content/sets-functions-relations/sets/pairs-and-products.tex:29–37 — 문제 '이진수로 하는 집합의 연산'의 2, 3번과 같은 발상(순서쌍을 {{a}, {a, b}} 로 적기. 문제는 이것을 이진수로 옮긴다)"
added: 2026-12-30
---

:::exercise[절반보다 작은 수]
$X = \{x \in \mathbb{Z} : x \ge 0\}$ 위의 관계 $E$를 $y E x$인 것이 정확히 $2y < x$일 때로 정한다.

1. $E$가 정초임을 보이고 $\operatorname{pred}_E(7)$을 구하라.
2. $\rho$를 $(X, E)$의 높이 함수라 하자. $k \ge 0$이 정수이고
   $$
   2^k - 1 \le x \le 2^{k+1} - 2
   $$
   이면 $\rho(x)$는 유한 서수 $k$임을 보여라. $\rho(100)$은 얼마인가?
3. $E$는 외연적인가?
:::

:::solution
**1.** $2y < x$이면 $y \ge 0$이므로 $y \le 2y < x$이다. 따라서 $g(x) = x + 1$로 정한 함수 $g : X \to \mathbb{N}$은 $y E x$이면 $g(y) < g(x)$이다. $(\mathbb{N}, \le)$은 정렬집합이므로 [[well-founded-relation|정초 관계]]의 (4)의 (iii)에 의해 $<$는 $\mathbb{N}$ 위의 정초 관계이고, (4)의 (i)에 의해 $E$는 정초이다. $2y < 7$인 $y \ge 0$은 $0, 1, 2, 3$이므로 $\operatorname{pred}_E(7) = \{0, 1, 2, 3\}$이다.

**2.** $x \in X$이면 $x + 1 \ge 1$이므로 $2^k \le x + 1 < 2^{k+1}$인 정수 $k \ge 0$이 정확히 하나 있다. 이것을 $k(x)$로 쓰면 문제의 부등식은 $k = k(x)$라는 것과 같다. $\rho(x) = k(x)$임을 $x$에 관한 [[strong-induction|강한 귀납법]]으로 보인다.

$x = 0$이면 $2y < 0$인 $y \in X$가 없으므로 $\operatorname{pred}_E(0) = \emptyset$이고, [[height-function-of-a-well-founded-relation|정초 관계의 높이]]의 (2)에 의해 $\rho(0) = 0 = k(0)$이다.

$x \ge 1$이고 $x$보다 작은 수에서 성립한다고 하자. $k = k(x)$라 하면 $x + 1 \ge 2$이므로 $k \ge 1$이다. $z = 2^{k-1} - 1$로 두면 $2z = 2^k - 2 < 2^k - 1 \le x$이므로 $z E x$이고, $z + 1 = 2^{k-1}$이므로 $k(z) = k - 1$이다. 또 $y E x$이면 $2y < x \le 2^{k+1} - 2$이므로 $y < 2^k - 1$, 곧 $y + 1 < 2^k$이고 $k(y) \le k - 1$이다. $E$-앞 원소는 모두 $x$보다 작으므로 귀납 가정에 의해 $\rho(z) = k - 1$이고 모든 $y \in \operatorname{pred}_E(x)$에서 $\rho(y) \preceq k - 1$이다. 따라서 모든 $\rho(y)$보다 큰 서수는 정확히 $k - 1$보다 큰 서수이고, 그 가운데 가장 작은 것은 $k$이다. 높이의 정의에 의해 $\rho(x) = k$이다.

$2^6 - 1 = 63 \le 100 \le 126 = 2^7 - 2$이므로 $\rho(100) = 6$이다.

**3.** 아니다. $2y < 1$인 $y$도, $2y < 2$인 $y$도 $0$뿐이므로 $\operatorname{pred}_E(1) = \operatorname{pred}_E(2) = \{0\}$이지만 $1 \ne 2$이다.
:::

:::exercise[두 정초 관계를 곱에서 합치기]
$E$가 집합 $X$ 위의, $F$가 집합 $Y$ 위의 정초 관계라 하자. $X \times Y$ 위의 관계 $L$과 $Q$를 다음과 같이 정한다.

- $(x, y) L (x', y')$인 것은 정확히 $x E x'$이거나, $x = x'$이고 $y F y'$일 때이다.
- $(x, y) Q (x', y')$인 것은 정확히 $x E x'$이거나 $y F y'$일 때이다.

1. $L$이 정초임을 보여라.
2. $Q$가 정초인 것은 정확히 $E = \emptyset$이거나 $F = \emptyset$일 때임을 보여라.
:::

:::solution
**1.** $A \subseteq X \times Y$가 공집합이 아니라 하자. $A_1 = \{x \in X : (x, y) \in A \text{인 } y \in Y \text{가 있다}\}$는 공집합이 아니므로 $E$-극소 원소 $m$을 갖는다. $A_2 = \{y \in Y : (m, y) \in A\}$도 공집합이 아니므로 $F$-극소 원소 $n$을 갖는다. $(m, n) \in A$이다. $(x, y) \in A$이고 $(x, y) L (m, n)$이라 하자. $x E m$이면 $x \in A_1$이므로 $m$이 극소라는 데 어긋난다. $x = m$이고 $y F n$이면 $y \in A_2$이므로 $n$이 극소라는 데 어긋난다. 따라서 그런 $(x, y)$는 없고 $(m, n)$은 $A$의 $L$-극소 원소이다.

**2.** *둘 다 공집합이 아닐 때.* $x E x'$인 $x, x' \in X$와 $y F y'$인 $y, y' \in Y$를 잡자. $x E x'$이므로 $(x, y') Q (x', y)$이고, $y F y'$이므로 $(x', y) Q (x, y')$이다. [[well-founded-relation|정초 관계]]의 (3)의 (i)에 의해 $Q$는 정초가 아니다.

*$E = \emptyset$일 때.* $(x, y) Q (x', y')$인 것은 정확히 $y F y'$일 때이다. $(x, y)$를 $y$로 보내는 함수 $X \times Y \to Y$에 정초 관계의 (4)의 (i)을 쓰면 $Q$는 정초이다. $F = \emptyset$일 때는 $(x, y)$를 $x$로 보내는 함수를 쓴다.
:::

:::exercise[유한한 사다리들 위의 한 점]
$P = \{(m, n) \in \mathbb{N} \times \mathbb{N} : n \le m\}$이고 $t$가 $P$에 속하지 않는 대상이라 하자. $X = P \cup \{t\}$ 위의 관계 $E$를 다음과 같이 정한다. $(m, n), (m', n') \in P$이면 $(m, n) E (m', n')$인 것은 정확히 $m = m'$이고 $n < n'$일 때이다. 모든 $(m, n) \in P$에서 $(m, n) E t$이다. 이 밖에는 $E$가 성립하지 않는다.

1. $E$가 정초임을 보여라.
2. $X$의 모든 원소의 높이를 구하라.
3. $L \ge 1$이 정수이면 $x_0 = t$이고 $0 \le i < L$인 모든 $i$에서 $x_{i+1} E x_i$인 $x_0, \dots, x_L$이 있음을 보여라. 이런 내림열을 끝없이 이을 수 있는가?
:::

:::solution
**1.** $A \subseteq X$가 공집합이 아니라 하자. $A = \{t\}$이면 $t E t$가 아니므로 $t$가 극소 원소이다. 그렇지 않으면 $A \cap P \ne \emptyset$이므로 $A \cap P$의 원소 $(m, n)$ 가운데 $n$이 가장 작은 것을 하나 잡는다. $(m, n)$의 앞 원소는 $n' < n$인 $(m, n')$뿐이고, 그런 것은 $A$에 없다. 따라서 $(m, n)$은 $A$의 $E$-극소 원소이다.

**2.** $\rho$를 높이 함수라 하자. $\rho(m, n)$은 유한 서수 $n - 1$이고 $\rho(t) = \omega$이다.

$(m, n) \in P$에 대하여 $n$에 관한 [[strong-induction|강한 귀납법]]을 쓴다. $n = 1$이면 앞 원소가 없으므로 [[height-function-of-a-well-founded-relation|정초 관계의 높이]]의 (2)에 의해 높이는 $0$이다. $n \ge 2$이면 앞 원소는 $(m, 1), \dots, (m, n - 1)$이고 귀납 가정에 의해 그 높이는 $0, \dots, n - 2$이다. 이들보다 모두 큰 서수 가운데 가장 작은 것은 $n - 1$이다.

$t$의 앞 원소는 $P$의 원소 전부이다. $k \ge 0$이 정수이면 $(k + 1, k + 1) \in P$의 높이가 $k$이므로, 앞 원소의 높이는 유한 서수 전체이다. [[finite-ordinals-and-omega|유한 서수와 ω]]의 (3)의 (i)에 의해 $\omega$는 모든 유한 서수보다 크다. $\alpha \prec \omega$이면 $\alpha$는 유한 서수여서 모든 유한 서수보다 크지는 않다. 따라서 $\rho(t) = \omega$이다.

**3.** $x_0 = t$, $1 \le i \le L$이면 $x_i = (L, L - i + 1)$로 둔다. $x_1 = (L, L) E t$이고, $i \ge 1$이면 $L - i < L - i + 1$이므로 $x_{i+1} E x_i$이다. 그러나 끝없이 이을 수는 없다. [[well-founded-relation|정초 관계]]의 (3)의 (ii)에 의해 모든 자연수 $n$에서 $f(n + 1) E f(n)$인 함수 $f : \mathbb{N} \to X$는 없다. $t$에서 내려가는 열은 얼마든지 길 수 있지만, 첫걸음에서 $m$을 정하는 순간 남은 길이가 정해진다. 높이 $\omega$가 이 사정을 나타낸다.
:::

:::exercise[두 추이적 집합의 가장 큰 동형사상]
$M$과 $M'$이 추이적 집합이고 $\in_M$과 $\in_{M'}$이 정초라 하자.

1. $\in_M$과 $\in_{M'}$에 대한 [[extensional-well-founded-relation|외연적인 정초 관계]]의 (3)의 가장 큰 동형사상 $F$는 $M \cap M'$ 위의 항등함수임을 보여라.
2. $M = V_3$, $M' = \nu_4$일 때 $F$의 정의역을 구하라.
:::

:::solution
**1.** [[von-neumann-ordinals|추이적 집합과 폰 노이만 서수]]의 (1)의 (i)에 의해 $\in_M$과 $\in_{M'}$은 외연적이므로 $F$를 말할 수 있다. 같은 (1)에 의해, 닫힌 부분집합은 정확히 부분집합인 추이적 집합이고(i), $M \cap M'$은 추이적 집합이다(ii).

*$M \cap M' \subseteq \operatorname{dom} F$이다.* $M \cap M'$은 $M$의 부분집합이면서 $M'$의 부분집합인 추이적 집합이므로 두 관계 모두에서 닫힌 부분집합이다. $M \cap M'$ 위의 항등함수 $i$는 동형사상이다. $x \in_M y$인 것도 $x \in_{M'} y$인 것도 $x \in y$라는 뜻이기 때문이다. 따라서 (3)의 (ii)에 의해 $M \cap M' \subseteq \operatorname{dom} F$이고 $F$는 $M \cap M'$에서 항등함수와 같다.

*$\operatorname{dom} F \subseteq M \cap M'$이다.* $D = \operatorname{dom} F$, $D' = F(D)$라 하면 (3)의 (i)에 의해 둘은 닫힌 부분집합, 곧 추이적 집합이고 $F : D \to D'$은 $\in_D$와 $\in_{D'}$에 대한 동형사상이다. [[well-founded-relation|정초 관계]]의 (4)의 (ii)에 의해 $\in_D$는 정초이다. 추이적 집합과 폰 노이만 서수의 (4)에 의해 $D = D'$이다. $D \subseteq M$이고 $D' \subseteq M'$이므로 $D \subseteq M \cap M'$이다.

**2.** [[finite-stages-of-the-cumulative-hierarchy|누적 위계의 유한 단계]]의 (2)에 의해 $V_3$은 추이적 집합이고 $\in_{V_3}$은 정초이다. $\nu_4$는 폰 노이만 서수이므로 추이적 집합이고, $\in_{\nu_4}$는 정렬 순서의 엄격한 부분이므로 정초이다. 1에 의해 정의역은 $V_3 \cap \nu_4$이다. $\nu_4 = \{\nu_0, \nu_1, \nu_2, \nu_3\}$이고, 누적 위계의 유한 단계의 (4)에 의해 $V_3$의 원소인 폰 노이만 서수는 $\nu_0$, $\nu_1$, $\nu_2$이다. 따라서
$$
V_3 \cap \nu_4 = \{\nu_0, \nu_1, \nu_2\} = \nu_3
$$
이다. $V_3$과 $\nu_4$는 원소가 $4$개씩이지만, 빠지는 원소는 $V_3$에서 $\{\nu_1\}$, $\nu_4$에서 $\nu_3$으로 서로 다르다.
:::

:::exercise[넷째 단계의 원소인 추이적 집합]
$V_4$의 원소 $16$개 가운데 추이적 집합을 모두 찾고, 그 가운데 폰 노이만 서수가 아닌 것을 가려내라.
:::

:::solution
$V_4 = \mathscr{P}(V_3)$이므로 $V_3$의 부분집합 가운데 추이적 집합을 찾으면 된다. $V_3$은 $V_2 = \{\nu_0, \nu_1\}$의 부분집합 전체이므로, $s = \{\nu_1\} = \{\{\emptyset\}\}$로 쓰면 그 원소는 다음 넷이다.
$$
\begin{gathered}
\nu_0 = \emptyset, \quad \nu_1 = \{\nu_0\}, \\
s = \{\nu_1\}, \quad \nu_2 = \{\nu_0, \nu_1\}
\end{gathered}
$$
따라서 $a \subseteq V_3$이 추이적 집합인 것은 정확히 다음 셋이 성립할 때이다. $\nu_1 \in a$이면 $\nu_0 \in a$이다. $s \in a$이면 $\nu_1 \in a$이다. $\nu_2 \in a$이면 $\nu_0, \nu_1 \in a$이다.

- $\nu_1 \notin a$이면 $s$도 $\nu_2$도 $a$에 들지 않으므로 $a$는 $\emptyset$이거나 $\{\nu_0\}$이다.
- $\nu_1 \in a$이면 $\nu_0 \in a$이고, $s$와 $\nu_2$는 넣어도 되고 빼도 된다. 그래서 $\{\nu_0, \nu_1\}$, $\{\nu_0, \nu_1, s\}$, $\{\nu_0, \nu_1, \nu_2\}$, $V_3$의 넷이다.

추이적 집합은 모두 $6$개이다. 이 가운데 $\emptyset = \nu_0$, $\{\nu_0\} = \nu_1$, $\{\nu_0, \nu_1\} = \nu_2$, $\{\nu_0, \nu_1, \nu_2\} = \nu_3$은 폰 노이만 서수이고, 이것은 [[finite-stages-of-the-cumulative-hierarchy|누적 위계의 유한 단계]]의 (4)와 맞는다. 남은 둘 $\{\nu_0, \nu_1, s\}$와 $V_3$은 폰 노이만 서수가 아니다. 둘 다 $\nu_0$과 $s$를 원소로 갖는데 $\nu_0 \ne s$이고, $s$의 원소는 $\nu_1$뿐이므로 $\nu_0 \notin s$이며, $\nu_0$은 공집합이므로 $s \notin \nu_0$이다. 소속 관계가 전순서의 엄격한 부분이 아니다.
:::

:::exercise[집합이 처음 들어가는 단계]
$m \ge 0$이 정수이고 $x \in V_m$이면 $V_m$이 추이적 집합이므로 $x \subseteq V_m$이다. $x \subseteq V_n$인 정수 $0 \le n \le m$ 가운데 가장 작은 것을 $r(x)$로 쓰자. $m$을 더 큰 수로 바꾸어도 가장 작은 $n$은 그대로이므로 $r(x)$는 $x$만으로 정해진다. 아래에서 $x$와 $y$는 어떤 유한 단계의 원소이다.

1. $x \ne \emptyset$이면 $r(x)$는 $z \in x$에 대한 $r(z) + 1$ 가운데 가장 큰 수임을 보여라. $r(\emptyset)$은 얼마인가?
2. $r(\mathscr{P}(x)) = r(x) + 1$이고, $r(\{x, y\})$는 $r(x)$와 $r(y)$ 가운데 작지 않은 쪽에 $1$을 더한 수임을 보여라.
3. $x \ne \emptyset$이면 $r(\bigcup x) = r(x) - 1$임을 보여라. 여기서 $\bigcup x$는 $x$의 원소들의 합집합이다.
4. $x = \{\emptyset, \{\{\emptyset\}\}\}$에 대하여 $r(x)$, $r(\mathscr{P}(x))$, $r(\bigcup x)$를 구하라.
:::

:::solution
[[finite-stages-of-the-cumulative-hierarchy|누적 위계의 유한 단계]]의 (2)에 의해 $n \le n'$이면 $V_n \subseteq V_{n'}$이다. 따라서 $x \subseteq V_n$인 것은 정확히 $r(x) \le n$일 때이다. 또 $V_{n+1} = \mathscr{P}(V_n)$이므로 $z \in V_{n+1}$인 것은 정확히 $z \subseteq V_n$, 곧 $r(z) + 1 \le n + 1$일 때이다. $V_0 = \emptyset$이고 $r(z) + 1 \ge 1$이므로 $n = 0$까지 넣어 다음과 같이 말할 수 있다.

(가) $n \ge 0$이 정수이면, $z \in V_n$인 것은 정확히 $r(z) + 1 \le n$일 때이다.

**1.** $\emptyset \subseteq V_0$이므로 $r(\emptyset) = 0$이다. $x \ne \emptyset$이라 하자. $x$의 원소도 유한 단계의 원소이므로 $r(z)$가 정해지고, $x$는 유한집합 $V_m$의 부분집합이므로 $r(z) + 1$ 가운데 가장 큰 수 $M$이 있다. $x \subseteq V_n$인 것은 모든 $z \in x$에서 $z \in V_n$인 것이고, (가)에 의해 이것은 $M \le n$과 같다. 그런 $n$ 가운데 가장 작은 것은 $M$이다.

**2.** $\mathscr{P}(x)$의 원소는 $x$의 부분집합이고, $z \subseteq x$이면 $z \subseteq V_{r(x)}$이므로 $r(z) \le r(x)$이다. $x$ 자신도 $\mathscr{P}(x)$의 원소이므로 $r(z) + 1$의 최댓값은 $r(x) + 1$이고, 1에 의해 $r(\mathscr{P}(x)) = r(x) + 1$이다. $\{x, y\}$의 원소는 $x$와 $y$뿐이므로 둘째 등식도 1이다. ($x \subseteq V_{r(x)}$이므로 $\mathscr{P}(x) \subseteq V_{r(x)+1}$이고, $\mathscr{P}(x)$와 $\{x, y\}$도 유한 단계의 원소이다.)

**3.** $x \in V_m$이면 $V_m$이 추이적 집합이므로 $\bigcup x \subseteq V_m$이고, $\bigcup x$는 $V_{m+1}$의 원소이다. $\bigcup x \subseteq V_n$인 것은 정확히 모든 $z \in x$에서 $z \subseteq V_n$일 때, 곧 모든 $z \in x$에서 $r(z) \le n$일 때이다. 그런 $n \ge 0$ 가운데 가장 작은 것은 $z \in x$에 대한 $r(z)$의 최댓값이고, 1에 의해 이것은 $r(x) - 1$이다.

**4.** $r(\emptyset) = 0$이고, 1을 되풀이하면 $r(\{\emptyset\}) = 1$, $r(\{\{\emptyset\}\}) = 2$이다. $x$의 원소는 $\emptyset$과 $\{\{\emptyset\}\}$이므로 $r(x) = 2 + 1 = 3$이고, 2에 의해 $r(\mathscr{P}(x)) = 4$, 3에 의해 $r(\bigcup x) = 2$이다. 실제로 $\bigcup x = \emptyset \cup \{\{\emptyset\}\} = \{\{\emptyset\}\}$이다.
:::

:::exercise[이진수로 하는 집합의 연산]
$\varepsilon$과 $N$은 [[membership-by-binary-digits|이진법으로 적은 소속 관계]]의 것이다.

1. $b = 12$에 대하여, 그 항목의 (2)의 (ii)의 수 $u$(합집합)와 (iii)의 수 $p$(멱집합)를 구하라.
2. $a, b \in \mathbb{Z}_{\ge 0}$에 대하여 $q(a, b) = N(\{N(\{a\}), N(\{a, b\})\})$으로 정하자. $q(0, 1)$, $q(1, 0)$, $q(1, 1)$을 구하고 $q(a, b)$를 $a$와 $b$의 식으로 적어라.
3. $q(a, b) = q(a', b')$이면 $a = a'$이고 $b = b'$임을 보여라.
:::

:::solution
**1.** $12 = 2^2 + 2^3$이므로 $\operatorname{pred}_\varepsilon(12) = \{2, 3\}$이다. $2 = 2^1$, $3 = 2^0 + 2^1$이므로 $\operatorname{pred}_\varepsilon(2) = \{1\}$, $\operatorname{pred}_\varepsilon(3) = \{0, 1\}$이다. 두 집합의 합집합은 $\{0, 1\}$이므로 $u = 2^0 + 2^1 = 3$이다. $\{2, 3\}$의 부분집합 $\emptyset$, $\{2\}$, $\{3\}$, $\{2, 3\}$의 수는 $0$, $4$, $8$, $12$이므로
$$
\begin{aligned}
p &= 2^0 + 2^4 + 2^8 + 2^{12} \\
&= 1 + 16 + 256 + 4096 = 4369
\end{aligned}
$$
이다.

**2.** $N(\{a\}) = 2^a$이다. $a \ne b$이면 $N(\{a, b\}) = 2^a + 2^b$이고 이것은 $2^a$과 다르므로
$$
q(a, b) = 2^{2^a} + 2^{2^a + 2^b}
$$
이다. $a = b$이면 $\{a, b\} = \{a\}$이고 $N$을 씌우는 집합의 원소가 하나이므로 $q(a, a) = 2^{2^a}$이다. 따라서
$$
\begin{aligned}
q(0, 1) &= 2^1 + 2^3 = 10, \\
q(1, 0) &= 2^2 + 2^3 = 12, \\
q(1, 1) &= 2^2 = 4
\end{aligned}
$$
이다. 1의 $12$는 순서쌍 $(1, 0)$의 수였던 셈이다.

**3.** $c = q(a, b)$라 하자. 이진법으로 적은 소속 관계의 (1)의 (i)에 의해 $c$는 $\operatorname{pred}_\varepsilon(c) = \{2^a, N(\{a, b\})\}$를 정한다.

이 집합의 원소가 하나이면 $N(\{a, b\}) = 2^a$이므로 2에서 본 대로 $a = b$이고, 그 하나뿐인 원소 $2^a$이 $a$를 정한다. 원소가 둘이면 $a \ne b$이고, 두 원소는 $2^a$과 $2^a + 2^b$이다. 작은 쪽이 $2^a$이므로 $a$가 정해지고, 큰 쪽에서 작은 쪽을 뺀 $2^b$이 $b$를 정한다. 어느 경우인지도 $c$가 정하므로 $c$에서 $a$와 $b$가 모두 정해진다.

집합으로 읽으면 $q(a, b)$는 $\{\{a\}, \{a, b\}\}$에 해당하고, 3은 이 집합이 순서쌍의 구실을 한다는 것이다.
:::
