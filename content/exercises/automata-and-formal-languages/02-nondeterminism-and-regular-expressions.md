---
written_by: Claude
status: reviewed
sources:
  - ref: moore-automata-languages-grammars
    loc: "6절, p.14, Exercise 24 — 문제 '같은 글자가 이어지지 않는 단어의 두 식'과 같은 발상(작은 오토마톤에서 같은 언어의 서로 다른 정규표현식 둘을 얻는다. 언어와 방법은 다르다)"
added: 2026-12-29
---

:::exercise[부분집합 구성을 손으로 하기]
$\Sigma = \{a, b\}$ 위의 비결정적 유한 오토마톤 $\mathcal{N}$의 상태가 $0, 1, 2$이고 $I = \{0\}$, $F = \{2\}$이며 전이표가 다음과 같다. 칸에는 갈 수 있는 상태 전체의 집합을 적었다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $0$ | $\{0\}$ | $\{0, 1\}$ |
| $1$ | $\{1\}$ | $\{2\}$ |
| $2$ | $\emptyset$ | $\emptyset$ |

1. 부분집합 구성으로 얻는 결정적 유한 오토마톤에서 도달 가능한 부분의 전이표를 적어라.
2. $\mathcal{N}$의 언어를 말로 적고, 1의 표로 증명하라.
:::

:::solution
**1.** [[subset-construction|부분집합 구성]]의 처음 상태는 $I = \{0\}$이다. 글자마다 갈 수 있는 상태를 모으고, 새로 나온 집합에서 되풀이한다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $\{0\}$ (처음) | $\{0\}$ | $\{0, 1\}$ |
| $\{0, 1\}$ | $\{0, 1\}$ | $\{0, 1, 2\}$ |
| $\{0, 1, 2\}$ (끝) | $\{0, 1\}$ | $\{0, 1, 2\}$ |

예를 들어 $\{0, 1\}$에서 $b$를 읽으면 $0$에서 $\{0, 1\}$로, $1$에서 $\{2\}$로 가므로 $\{0, 1, 2\}$이다. 새 집합이 더 나오지 않으므로 도달 가능한 상태는 이 셋이고, $F = \{2\}$와 만나는 것은 $\{0, 1, 2\}$뿐이다.

**2.** 언어는 $b$가 두 번 이상 나오고 $b$로 끝나는 단어 전체이다. $s(w)$를, $b$가 $w$에 나오지 않으면 $\{0\}$, $b$가 두 번 이상 나오고 $w$가 $b$로 끝나면 $\{0, 1, 2\}$, 나머지 경우에는 $\{0, 1\}$로 정하자. 나머지 경우는 $b$가 정확히 한 번 나오거나, 두 번 이상 나오고 $a$로 끝나는 경우이다. $s(\varepsilon) = \{0\}$이다.

- $s(w) = \{0\}$이면 $wa$에는 $b$가 없고 $wb$에는 $b$가 한 번 나온다. 값은 $\{0\}$과 $\{0, 1\}$이다.
- $s(w) \ne \{0\}$이면 $w$에 $b$가 한 번 이상 나온다. $wa$는 $b$가 한 번 이상 나오고 $a$로 끝나므로 $s(wa) = \{0, 1\}$이고, $wb$는 $b$가 두 번 이상 나오고 $b$로 끝나므로 $s(wb) = \{0, 1, 2\}$이다.

모두 1의 표와 맞으므로 [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)와 (7)에 의해 $s(w)$는 부분집합 구성의 오토마톤이 $w$를 읽은 뒤의 상태이고, 받아들이는 단어는 정확히 $s(w) = \{0, 1, 2\}$인 $w$이다. 부분집합 구성의 (2)에 의해 이 언어는 $L(\mathcal{N})$이다.
:::

:::exercise[ε-이동을 없애기]
$\Sigma = \{a, b\}$ 위의 ε-이동이 있는 유한 오토마톤 $\mathcal{M}$이 $Q = \{0, 1, 2\}$, $E = \{(0, a, 1), (1, b, 2)\}$, $D = \{(0, 1), (2, 0)\}$, $I = \{0\}$, $F = \{2\}$로 주어졌다.

1. ε-이동의 제거의 (2)에서 정한 $E'$과 $F'$을 구하라.
2. $L(\mathcal{M}) = \{b, ab\}^{+}$임을 보여라.
3. $abbab$와 $abaab$ 가운데 $\mathcal{M}$이 받아들이는 것은 어느 것인가?
:::

:::solution
**1.** [[epsilon-transitions|ε-이동의 제거]]의 $\rightsquigarrow$를 먼저 구한다. ε-이동만 써서 $0$에서는 $0, 1$에, $1$에서는 $1$에, $2$에서는 $2, 0, 1$에 갈 수 있다. $E'$은 $p \rightsquigarrow p'$이고 $(p', c, q) \in E$인 $(p, c, q)$ 전체이다.

| $p$ | $p \rightsquigarrow p'$인 $p'$ | $E'$에 드는 전이 |
|---|---|---|
| $0$ | $0, 1$ | $(0, a, 1)$, $(0, b, 2)$ |
| $1$ | $1$ | $(1, b, 2)$ |
| $2$ | $2, 0, 1$ | $(2, a, 1)$, $(2, b, 2)$ |

$p \rightsquigarrow 2$인 $p$는 $2$뿐이므로 $F' = \{2\}$이다.

**2.** ε-이동 $(2, 0)$만 뺀 오토마톤을 $\mathcal{M}_0$이라 하자. $\mathcal{M}_0$에서 $0$에서 $2$로 가는 달림은 $0$에서 $1$로 $a$를 읽거나 아무것도 읽지 않고 간 뒤 $b$를 읽어 $2$로 가는 것뿐이다. $0$으로 들어오는 이동과 $2$에서 나가는 이동이 없기 때문이다. 읽는 단어는 $ab$나 $b$이다.

$\mathcal{M}$에서 $0$에서 $2$로 가는 달림을 ε-이동 $(2, 0)$을 쓴 자리마다 끊자. $(2, 0)$을 $k \ge 0$번 썼으면 조각은 $k + 1$개이고, 각 조각은 $0$에서 $2$로 가는 $\mathcal{M}_0$의 달림이다. 따라서 읽는 단어는 $\{b, ab\}$의 단어를 $k + 1$개 이은 것이다. 거꾸로 $\{b, ab\}$의 단어를 하나 이상 이은 단어가 있으면, 조각마다 $\mathcal{M}_0$의 달림을 잡고 그 사이를 $(2, 0)$으로 이어 $\mathcal{M}$의 달림을 얻는다. [[formal-language|언어와 언어의 연산]]의 (1)에 의해 $L(\mathcal{M}) = \{b, ab\}^{+}$이다.

**3.** $abbab$는 $ab \cdot b \cdot ab$이므로 2에 의해 받아들인다. $abaab$는 받아들이지 않는다. 1의 $E'$으로 $0$에서 시작해 $a, b, a$를 읽으면 상태는 $1, 2, 1$로 하나씩 정해지고, $1$에서 $a$를 읽는 전이가 없다. ε-이동의 제거의 (2)에 의해 두 오토마톤의 언어는 같다.
:::

:::exercise[왼쪽 몫을 모두 구하기]
$\Sigma = \{a, b\}$이고 $L = \{ab, ba\}^{\star}$라 하자.

1. $L$의 왼쪽 몫 $u^{-1}L$($u \in \Sigma^*$)을 모두 구하고, 그 개수를 답하라.
2. 1을 써서 $abba$와 $abaab$가 각각 $L$의 원소인지 판정하라.
:::

:::solution
**1.** $K = \{ab, ba\}$로 두자. [[left-quotient-of-a-language|왼쪽 몫 언어]]의 (2)(i)–(iii)에 의해 $a^{-1}K = \{b\}$, $b^{-1}K = \{a\}$이고, (2)(iv)에 의해
$$
\begin{aligned}
a^{-1}L &= \{b\}L, & b^{-1}L &= \{a\}L
\end{aligned}
$$
이다. $\varepsilon \notin \{b\}$이므로 (2)의 (i)과 (iii)에 의해
$$
\begin{aligned}
a^{-1}(\{b\}L) &= \emptyset L = \emptyset, \\
b^{-1}(\{b\}L) &= \{\varepsilon\}L = L
\end{aligned}
$$
이고, 같은 까닭으로 $a^{-1}(\{a\}L) = L$, $b^{-1}(\{a\}L) = \emptyset$이다. $\emptyset$의 왼쪽 몫은 $\emptyset$이다. 이것을 표로 적으면 다음과 같다.

| 언어 | $a$를 뗀 것 | $b$를 뗀 것 |
|---|---|---|
| $L$ | $\{b\}L$ | $\{a\}L$ |
| $\{b\}L$ | $\emptyset$ | $L$ |
| $\{a\}L$ | $L$ | $\emptyset$ |
| $\emptyset$ | $\emptyset$ | $\emptyset$ |

왼쪽 몫 언어의 (1)에 의해 $\varepsilon^{-1}L = L$이고 $(uc)^{-1}L = c^{-1}(u^{-1}L)$이므로, 단어의 길이에 대한 귀납법으로 모든 왼쪽 몫은 이 네 언어 가운데 하나이고, 표에서 보듯 네 언어가 모두 나온다. $L$은 $\varepsilon$을 갖고, $\{b\}L$의 단어는 $b$로, $\{a\}L$의 단어는 $a$로 시작하며 $b \in \{b\}L$, $a \in \{a\}L$이므로 넷은 서로 다르다. 왼쪽 몫은 $4$개이다.

**2.** 왼쪽 몫 언어의 (1)에 의해 $u \in L$인 것은 정확히 $\varepsilon \in u^{-1}L$일 때이고, 네 언어 가운데 $\varepsilon$을 갖는 것은 $L$뿐이다. $abba$를 한 글자씩 떼면
$$
L,\ \{b\}L,\ L,\ \{a\}L,\ L
$$
이므로 $abba \in L$이다. $abaab$를 떼면 $L$, $\{b\}L$, $L$, $\{b\}L$, $\emptyset$, $\emptyset$이므로 $abaab \notin L$이다.
:::

:::exercise[처음 상태와 끝 상태가 하나씩인 비결정적 오토마톤]
$L$이 $\Sigma$ 위의 언어라 하자.

1. $L$이 정규언어이고 $\varepsilon \notin L$이면, 처음 상태가 하나이고 끝 상태가 하나인 비결정적 유한 오토마톤으로서 언어가 $L$인 것이 있음을 보여라.
2. 처음 상태가 하나이고 끝 상태가 하나인 비결정적 유한 오토마톤의 언어가 $L$이고 $\varepsilon \in L$이면, $L^{\star} = L$임을 보여라.
3. $a \in \Sigma$일 때 $\{\varepsilon, a\}$는 1의 결론을 만족하지 않음을 보여라.
:::

:::solution
[[nondeterministic-finite-automaton|비결정적 유한 오토마톤]]의 (1)을 "관계의 규칙"이라 부른다.

**1.** [[subset-construction|부분집합 구성]]의 (3)에 의해 $L = L(\mathcal{N})$인 비결정적 유한 오토마톤 $\mathcal{N} = (Q, \Sigma, E, I, F)$가 있다. 비결정적 유한 오토마톤의 (3)에 의해 상태의 이름을 바꾸어 $Q = \{1, \dots, n\}$이라 해도 된다($n \ge 0$). $i = 0$, $f = n + 1$로 두고, $E$에 다음을 모두 더한 것을 $E_1$이라 하자.

- $(p, c, q) \in E$이고 $p \in I$일 때 $(i, c, q)$
- $(p, c, q) \in E$이고 $q \in F$일 때 $(p, c, f)$
- $(p, c, q) \in E$이고 $p \in I$, $q \in F$일 때 $(i, c, f)$

$\mathcal{N}_1 = (Q \cup \{i, f\}, \Sigma, E_1, \{i\}, \{f\})$의 언어가 $L$임을 보인다. $i \ne f$이므로 비결정적 유한 오토마톤의 (4)에 의해 $\varepsilon \notin L(\mathcal{N}_1)$이고, 가정에 의해 $\varepsilon \notin L$이다.

$|w| = m \ge 1$이라 하자. $\mathcal{N}$에서 $w$를 읽는 달림 $p_0, p_1, \dots, p_m$이 $p_0 \in I$, $p_m \in F$이면, $p_0$을 $i$로, $p_m$을 $f$로 바꾼 열은 $\mathcal{N}_1$에서 $w$를 읽는 $i$에서 $f$로의 달림이다. $m = 1$이면 셋째 종류의 전이 하나를, $m \ge 2$이면 첫 걸음에 첫째 종류, 마지막 걸음에 둘째 종류를 쓴다. 거꾸로 $\mathcal{N}_1$에서 $w$를 읽는 $i$에서 $f$로의 달림이 있다고 하자. $i$로 들어오는 전이와 $f$에서 나가는 전이가 없으므로 $i$는 맨 처음에만, $f$는 맨 끝에만 나온다. 가운데의 걸음은 $E$의 전이이다. $m \ge 2$이면 첫 걸음의 $(i, c, q)$에 대하여 $(p, c, q) \in E$인 $p \in I$가 있고, 마지막 걸음의 $(p', c', f)$에 대하여 $(p', c', q') \in E$인 $q' \in F$가 있다. $i$를 $p$로, $f$를 $q'$으로 바꾸면 $\mathcal{N}$의 달림이다. $m = 1$이면 $(i, c, f)$에 대하여 $(p, c, q) \in E$인 $p \in I$, $q \in F$가 있다. 두 경우 모두 $w \in L$이다.

**2.** 처음 상태를 $i$, 끝 상태를 $f$라 하자. $\varepsilon \in L$이므로 비결정적 유한 오토마톤의 (4)에 의해 $\{i\} \cap \{f\} \ne \emptyset$, 곧 $i = f$이다. $u, v \in L$이면 $(i, i) \in R_u$이고 $(i, i) \in R_v$이므로 관계의 규칙의 (iii)에 의해 $(i, i) \in R_{uv}$, 곧 $uv \in L$이다. $L \subseteq L$이고 $\varepsilon \in L$이므로 [[formal-language|언어와 언어의 연산]]의 (4)에 의해 $L^{\star} \subseteq L$이고, 같은 (4)에 의해 $L \subseteq L^{\star}$이다.

**3.** $\{\varepsilon, a\}$를 받아들이는, 처음 상태와 끝 상태가 하나씩인 비결정적 유한 오토마톤이 있으면 2에 의해 $\{\varepsilon, a\}^{\star} = \{\varepsilon, a\}$이다. 그런데 $aa$는 왼쪽의 원소이고 오른쪽의 원소가 아니다. 모순이다. $\{\varepsilon, a\}$는 정규언어이므로 1에서 $\varepsilon \notin L$이라는 가정을 뺄 수 없다.
:::

:::exercise[정규표현식에서 0과 1이 하는 일]
$\Sigma$가 알파벳이라 하자.

1. $\Sigma$ 위의 모든 정규표현식 $\alpha$에 대하여, $L(\alpha) = \emptyset$이거나, 기호 $\mathbf{0}$이 나오지 않고 $L(\beta) = L(\alpha)$인 정규표현식 $\beta$가 있음을 보여라.
2. 기호 $\mathbf{0}$과 $\mathbf{1}$이 나오지 않는 정규표현식 $\alpha$에 대하여, $L(\alpha)$에는 $\varepsilon$이 아닌 단어가 있고, $\varepsilon \in L(\alpha)$이면 $L(\alpha)$는 무한집합임을 보여라.
3. 유한 언어 $\{\varepsilon, a\}$($a \in \Sigma$)를 나타내는 정규표현식에는 $\mathbf{0}$이나 $\mathbf{1}$이 나옴을 보여라.
:::

:::solution
[[regular-expression|정규표현식]]의 (1)의 귀납법을 쓴다.

**1.** $\mathbf{0}$에서는 $L(\mathbf{0}) = \emptyset$이다. $\mathbf{1}$과 글자에는 $\mathbf{0}$이 나오지 않으므로 $\beta = \alpha$로 두면 된다. $\alpha_1$, $\alpha_2$에서 성립한다고 하고, $L(\alpha_j) \ne \emptyset$이면 귀납 가정의 식을 $\beta_j$라 하자.

- $\alpha_1 + \alpha_2$: 두 언어가 모두 공집합이면 합집합도 공집합이다. 하나만 공집합이면 다른 쪽의 $\beta_j$를, 둘 다 공집합이 아니면 $\beta_1 + \beta_2$를 쓴다.
- $\alpha_1\alpha_2$: 하나라도 공집합이면 [[formal-language|언어와 언어의 연산]]의 (6)에 의해 $L(\alpha_1\alpha_2) = \emptyset$이다. 아니면 $\beta_1\beta_2$를 쓴다.
- $\alpha_1^{\star}$: $L(\alpha_1) = \emptyset$이면 같은 (6)에 의해 $L(\alpha_1^{\star}) = \{\varepsilon\} = L(\mathbf{1})$이므로 $\mathbf{1}$을, 아니면 $\beta_1^{\star}$를 쓴다.

**2.** 두 성질을 함께 귀납법으로 보인다. $\mathbf{0}$과 $\mathbf{1}$에 대해서는 보일 것이 없다. 글자 $c$에서는 $L(c) = \{c\}$이고 $c \ne \varepsilon$이며 $\varepsilon \notin L(c)$이다. $\alpha_1$, $\alpha_2$에서 성립한다고 하자. $\alpha_1 + \alpha_2$, $\alpha_1\alpha_2$, $\alpha_1^{\star}$에 $\mathbf{0}$과 $\mathbf{1}$이 나오지 않으면 $\alpha_1$, $\alpha_2$에도 나오지 않는다. 귀납 가정에 의해 $u \in L(\alpha_1)$, $v \in L(\alpha_2)$이고 $u, v \ne \varepsilon$인 단어가 있다.

- $\alpha_1 + \alpha_2$: $u$가 언어에 든다. $\varepsilon$이 들면 $L(\alpha_1)$이나 $L(\alpha_2)$에 $\varepsilon$이 들고, 그 언어가 무한집합이므로 합집합도 무한집합이다.
- $\alpha_1\alpha_2$: $uv \ne \varepsilon$이 언어에 든다. $\varepsilon$이 들면 $\varepsilon = st$인 $s \in L(\alpha_1)$, $t \in L(\alpha_2)$가 있고 [[string-of-symbols|기호열]]의 (3)(v)에 의해 $s = t = \varepsilon$이다. 귀납 가정에 의해 $L(\alpha_1)$은 무한집합이고, $L(\alpha_1) = L(\alpha_1)\{\varepsilon\} \subseteq L(\alpha_1\alpha_2)$이다.
- $\alpha_1^{\star}$: $u$가 언어에 든다. $u^k$($k \ge 0$)가 모두 언어에 들고, $|u^k| = k|u|$이며 $|u| \ge 1$이므로 이 단어들은 서로 다르다. 따라서 언어는 무한집합이다.

두 군데에서 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해, 무한집합을 포함하는 집합은 무한집합이라는 것을 썼다.

**3.** $\{\varepsilon, a\}$를 나타내는 식에 $\mathbf{0}$도 $\mathbf{1}$도 나오지 않으면, $\varepsilon$이 이 언어에 들므로 2에 의해 언어가 무한집합이어야 한다. 원소가 둘뿐이므로 모순이다. 실제로 $\mathbf{1} + a$나 $\mathbf{0}^{\star} + a$가 이 언어를 나타낸다.
:::

:::exercise[같은 글자가 이어지지 않는 단어의 두 식]
$\Sigma = \{a, b\}$에서 $aa$도 $bb$도 품지 않는 단어 전체의 언어를 $X$라 하자. 이 언어는 상태가 $e$, $A$, $B$, $Z$이고 처음 상태가 $e$, 끝 상태가 $e$, $A$, $B$인 다음 오토마톤이 받아들인다(1단원의 연습문제).

| 상태 | $a$ | $b$ |
|---|---|---|
| $e$ | $A$ | $B$ |
| $A$ | $Z$ | $B$ |
| $B$ | $A$ | $Z$ |
| $Z$ | $Z$ | $Z$ |

1. 상태마다 등식을 세우고 아덴의 보조정리로 풀어, $X$를 나타내는 정규표현식을 구하라.
2. $X$가 $(\mathbf{1} + b)(ab)^{\star}(\mathbf{1} + a)$로도 나타내어짐을 언어 연산의 법칙으로 보여라.
:::

:::solution
**1.** 상태 $q$에서 시작할 때 받아들이는 단어 전체를 $X_q$라 하면 $X = X_e$이다. 첫 글자로 나누면([[left-quotient-of-a-language|왼쪽 몫 언어]]의 (3)과 (5))
$$
\begin{aligned}
X_e &= \{a\}X_A \cup \{b\}X_B \cup \{\varepsilon\}, \\
X_A &= \{a\}X_Z \cup \{b\}X_B \cup \{\varepsilon\}, \\
X_B &= \{a\}X_A \cup \{b\}X_Z \cup \{\varepsilon\}
\end{aligned}
$$
이다. $Z$에서는 끝 상태에 갈 수 없으므로 $X_Z = \emptyset$이고, $X_A = \{b\}X_B \cup \{\varepsilon\}$, $X_B = \{a\}X_A \cup \{\varepsilon\}$이다. 뒤의 것을 앞의 것에 넣으면
$$
X_A = \{ba\}X_A \cup \{\varepsilon, b\}
$$
이다. $\varepsilon \notin \{ba\}$이므로 [[ardens-lemma|아덴의 보조정리]]의 (2)에 의해 $X_A = \{ba\}^{\star}\{\varepsilon, b\}$이다. $a$와 $b$의 자리를 바꾸어 앞의 것을 뒤의 것에 넣으면 $X_B = \{ab\}X_B \cup \{\varepsilon, a\}$이고 $X_B = \{ab\}^{\star}\{\varepsilon, a\}$이다. 첫 식에 넣으면 $X$를 나타내는 식은
$$
\mathbf{1} + a(ba)^{\star}(\mathbf{1} + b) + b(ab)^{\star}(\mathbf{1} + a)
$$
이다.

**2.** $C = \{ab\}^{\star}$로 두자. [[laws-of-language-operations|언어 연산의 법칙]]의 (6)에 $L = \{a\}$, $M = \{b\}$를 넣으면 $\{a\}\{ba\}^{\star} = C\{a\}$이다. 따라서
$$
\begin{aligned}
\{a\}\{ba\}^{\star}\{\varepsilon, b\} &= C\{a\}\{\varepsilon, b\} \\
&= C\{a\} \cup C\{ab\}
\end{aligned}
$$
이다. 같은 항목의 (5)에 의해 $\{\varepsilon\} \cup C\{ab\} = C$이다. 1의 식의 언어는
$$
\begin{aligned}
X &= \{\varepsilon\} \cup C\{ab\} \cup C\{a\} \\
&\quad \cup \{b\}C \cup \{b\}C\{a\} \\
&= C \cup C\{a\} \cup \{b\}C \cup \{b\}C\{a\} \\
&= \{\varepsilon, b\}\,C\,\{\varepsilon, a\}
\end{aligned}
$$
이다. 마지막 등호는 (2)의 분배법칙이다. 이것은 $(\mathbf{1} + b)(ab)^{\star}(\mathbf{1} + a)$의 언어이다.
:::

:::exercise[글자 하나를 지운 단어]
$\Sigma$ 위의 언어 $L$에 대하여, $L$의 단어에서 글자를 정확히 하나 지워 얻는 단어 전체의 언어를
$$
\begin{aligned}
L' = \{uv : {}&u, v \in \Sigma^*,\ uav \in L\text{인} \\
&a \in \Sigma\text{가 있다}\}
\end{aligned}
$$
라 하자.

1. $L = \{aba\}$일 때와 $L = \{\varepsilon\}$일 때 $L'$을 구하라.
2. $L$이 정규언어이면 $L'$도 정규언어임을 보여라.
:::

:::solution
**1.** $aba$에서 첫째, 둘째, 셋째 글자를 지우면 $ba$, $aa$, $ab$이므로 $L' = \{ba, aa, ab\}$이다. $\varepsilon$에는 지울 글자가 없으므로 $\{\varepsilon\}' = \emptyset$이다.

**2.** $L$을 받아들이는 결정적 유한 오토마톤을 $\mathcal{A} = (Q, \Sigma, \delta, q_0, F)$라 하자. 같은 오토마톤을 두 벌 놓고, 첫째 벌에서 둘째 벌로 "글자 하나를 읽은 셈 치고" 넘어가게 한다. ε-이동이 있는 유한 오토마톤 $\mathcal{M}$을 상태의 집합 $Q \times \{0, 1\}$, 처음 상태 $(q_0, 0)$, 끝 상태의 집합 $F \times \{1\}$과
$$
\begin{aligned}
E = \{&((p, i), c, (\delta(p, c), i)) : \\
&p \in Q,\ c \in \Sigma,\ i \in \{0, 1\}\}, \\
D = \{&((p, 0), (\delta(p, a), 1)) : \\
&p \in Q,\ a \in \Sigma\}
\end{aligned}
$$
로 정한다. $L(\mathcal{M}) = L'$임을 보인다.

$w = uv$이고 $uav \in L$이라 하자. $\hat{\delta}(q_0, u) = p$라 하면 $\mathcal{M}$은 $(q_0, 0)$에서 $u$를 읽어 $(p, 0)$으로, ε-이동으로 $(\delta(p, a), 1)$로, $v$를 읽어 $(\hat{\delta}(\delta(p, a), v), 1)$로 갈 수 있다. [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (1)과 (2)에 의해 $\hat{\delta}(\delta(p, a), v) = \hat{\delta}(q_0, uav) \in F$이므로 $w \in L(\mathcal{M})$이다.

거꾸로 $\mathcal{M}$이 $w$를 받아들이는 달림이 있다고 하자. 둘째 성분은 $0$에서 시작해 $1$에서 끝나고, $E$의 전이에서는 그대로이며 ε-이동에서는 $0$에서 $1$로만 바뀐다. 따라서 ε-이동을 정확히 한 번 쓴다. 그 앞에서 읽은 단어를 $u$, 뒤에서 읽은 단어를 $v$라 하면 $w = uv$이다. 그 ε-이동은 $p = \hat{\delta}(q_0, u)$와 어떤 $a \in \Sigma$에 대한 $((p, 0), (\delta(p, a), 1))$이고, 마지막 상태의 첫째 성분은 $\hat{\delta}(\delta(p, a), v) = \hat{\delta}(q_0, uav)$이며 $F$의 원소이다. 곧 $uav \in L$이고 $w \in L'$이다.

[[epsilon-transitions|ε-이동의 제거]]의 (3)에 의해 $L' = L(\mathcal{M})$은 정규언어이다.
:::

:::exercise[짝수째 글자만 남기기]
단어 $w = a_1a_2 \cdots a_n \in \Sigma^*$에서 둘째, 넷째, 여섯째, … 글자만 차례로 남긴 단어를 $\operatorname{ev}(w)$라 하자. 예를 들어 $\operatorname{ev}(abbab) = ba$이고 $\operatorname{ev}(\varepsilon) = \operatorname{ev}(a) = \varepsilon$이다.

1. $\Sigma$가 글자를 하나라도 가지면 $\operatorname{ev}$는 모노이드 준동형이 아님을 보여라.
2. $L$이 정규언어이면 $\operatorname{ev}(L) = \{\operatorname{ev}(w) : w \in L\}$도 정규언어임을, 준동형의 역상과 상, 교집합만 써서 보여라.
:::

:::solution
**1.** $a \in \Sigma$이면 $\operatorname{ev}(aa) = a$인데 $\operatorname{ev}(a)\operatorname{ev}(a) = \varepsilon$이다.

**2.** 글자마다 "홀수째"인지 "짝수째"인지를 표로 달아 주면 준동형으로 다룰 수 있다. 알파벳 $\Gamma = \{0, 1\} \times \Sigma$를 두고, 글자에서의 값이 다음과 같은 두 준동형 $g, k : \Gamma^* \to \Sigma^*$를 잡는다($c \in \Sigma$).
$$
\begin{aligned}
&g((1, c)) = c, & &g((0, c)) = c, \\
&k((1, c)) = \varepsilon, & &k((0, c)) = c
\end{aligned}
$$
$g$는 표를 떼고, $k$는 표가 $1$인 글자를 지우고 나머지에서 표를 뗀다. 글자에서의 값을 정하면 준동형이 하나로 정해진다는 것은 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 진술에 있다.

$O = \{(1, c) : c \in \Sigma\}$, $E = \{(0, c) : c \in \Sigma\}$로 두고
$$
R = (OE)^{\star}(\{\varepsilon\} \cup O)
$$
라 하자. $R$은 홀수째 글자의 표가 모두 $1$이고 짝수째 글자의 표가 모두 $0$인 $\Gamma$ 위의 단어 전체이다. 길이가 짝수인 것은 두 글자씩 묶고, 홀수인 것은 마지막 글자 하나가 남는다. $O$, $E$, $\{\varepsilon\} \cup O$는 유한 언어이므로 [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)과 [[concatenation-and-star-of-regular-languages|정규언어의 이어 붙이기와 별]]의 (3)에 의해 $R$은 정규언어이다.

이제
$$
\operatorname{ev}(L) = k(g^{-1}(L) \cap R)
$$
임을 보인다. $w = a_1 \cdots a_n \in L$이면 $i$가 홀수일 때 $(1, a_i)$, 짝수일 때 $(0, a_i)$를 $i$째 글자로 갖는 단어 $z$는 $R$의 원소이고 $g(z) = w \in L$이며, $k(z)$는 짝수째 글자만 남긴 $\operatorname{ev}(w)$이다. 거꾸로 $z \in g^{-1}(L) \cap R$이면 $w = g(z)$는 $L$의 단어이고, $z$의 표는 홀수째에서 $1$, 짝수째에서 $0$이므로 $k(z) = \operatorname{ev}(w)$이다.

정규언어의 뒤집기와 준동형의 (3)에 의해 $g^{-1}(L)$은 정규언어이고, [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)에 의해 $g^{-1}(L) \cap R$은 정규언어이며, 정규언어의 뒤집기와 준동형의 (4)에 의해 그 상 $\operatorname{ev}(L)$은 정규언어이다.
:::
