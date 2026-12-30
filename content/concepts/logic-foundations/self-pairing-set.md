---
title: 짝지을 수 있는 집합
title_en: "Self-Pairing Sets"
aliases: [순서쌍이 들어가는 집합, self-pairing set]
kind: definition
field: logic-foundations
msc: ["03E10"]
level: undergrad
proof: full
summary: "ℕ 과 X × X 가 X 로 단사로 들어가는 집합 X 를 짝지을 수 있는 집합이라 정의하고, X 의 원소의 유한열 전체가 X 와 크기가 같다는 것, ℕ, ℝ, 𝒫(ℕ) 이 그런 집합이라는 것, 모든 집합이 짝지을 수 있는 집합으로 단사로 들어간다는 것을 선택 공리 없이 증명한다."
requires: [comparing-cardinalities, equal-cardinality, properties-of-cardinality-comparison, cantor-bernstein-theorem, cardinality-of-products-and-function-sets, recursion-theorem, finite-set, number-of-elements-is-unique, number-of-functions, pairing-of-natural-numbers, reals-and-power-set-of-naturals, mathematical-induction]
sources:
  - ref: mathlib4-set-theory
    loc: "mul_eq_self, aleph0_mul_eq, mk_list_eq_mk, SetTheory/Cardinal/Arithmetic.lean:42, 87, 734; continuum_mul_self, SetTheory/Cardinal/Continuum.lean:132"
    checked: original
    note: "출처는 선택 공리를 써서 모든 무한 기수 c 에서 c · c = c 를 증명하고(42), 거기서 무한한 α 의 원소의 유한한 목록 전체가 α 와 크기가 같다는 것을 얻는다(734). 이 항목은 |X × X| ≤ |X| 를 가정으로 두어 선택 공리를 쓰지 않는다. (5)의 𝒫(ℕ) 과 ℝ 은 continuum_mul_self 에 해당한다. (2)는 mk_list_eq_mk 에 해당하고, 출처는 길이마다의 크기를 더해서, 이 항목은 유한열마다 부호를 재귀로 정해서 증명한다. 짝지을 수 있는 집합이라는 이름은 이 사이트에서 붙였다."
  - ref: open-logic-project-text
    loc: "Pairing Functions and Codes 절과 An Alternative Pairing Function 절, content/sets-functions-relations/size-of-sets/pairing.tex:47–64; pairing-alt.tex:70–92"
    checked: original
    note: "출처는 A × B 에서 자연수로 가는 단사를 pairing function 이라 부르고, 자연수의 순서쌍 (n, m) 을 2^n (2m+1) 번째에 두는 보기를 든다. (5)의 ℕ 에 해당하고, 예시 '자연수의 유한열의 부호'의 π 는 1 부터 세는 자연수로 적은 같은 함수이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$|A| \le |B|$는 [[comparing-cardinalities|크기의 비교]], $|A| = |B|$는 [[equal-cardinality|크기가 같다는 정의]]의 표기이고, $\{1, \dots, n\}$은 [[finite-set|유한집합과 원소의 개수]]의 것이다. $0$ 이상인 정수 $n$에 대하여 집합 $X$의 원소의 길이 $n$인 열은 [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 것, 곧 $\{1, \dots, n\}$에서 $X$로의 함수이다.

**짝지을 수 있는 집합.** 집합 $X$가 **짝지을 수 있는 집합**(self-pairing set)인 것은 정확히 $|\mathbb{N}| \le |X|$이고 $|X \times X| \le |X|$일 때이다.

**유한열 전체.** 집합 $X$에 대하여
$$
\begin{aligned}
X^{<\omega} = \{&s \in \mathscr{P}(\mathbb{N} \times X) : \\
&\text{어떤 정수 } n \ge 0 \text{에서} \\
&s \text{는 길이 } n \text{인 열}\}
\end{aligned}
$$
로 쓴다. 이 기호는 통째로 $X$의 원소의 유한열 전체의 집합을 나타내고, 지수 자리의 $\omega$에 따로 뜻을 두지 않는다. $s \in X^{<\omega}$의 길이는 $s$의 정의역의 원소의 개수이므로 하나로 정해진다. 길이가 $0$인 열은 $\emptyset$ 하나이다.

(1)–(3)에서 $X$는 짝지을 수 있는 집합이다. 다음이 성립한다.

1. (여러 벌) $X$는 무한집합이고 $|X \times X| = |\mathbb{N} \times X| = |\{0, 1\} \times X| = |X|$이다.
2. (유한열) $|X^{<\omega}| = |X|$이다.
3. ($X$에 들어가는 집합들) $A$, $B$가 $|A| \le |X|$, $|B| \le |X|$인 집합이면 다음이 성립한다.
   - (i) $|A \times B| \le |X|$이다.
   - (ii) $|(A \times \{0\}) \cup (B \times \{1\})| \le |X|$이고 $|A \cup B| \le |X|$이다.
   - (iii) $|A^{<\omega}| \le |X|$이다.
4. (옮기기) $X$가 짝지을 수 있는 집합이고 $|Y| = |X|$이면 $Y$도 짝지을 수 있는 집합이다. $X$가 짝지을 수 있는 집합이면 $\mathscr{P}(X)$도 그렇다.
5. (예) $\mathbb{N}$, $\mathscr{P}(\mathbb{N})$, $\mathbb{R}$은 짝지을 수 있는 집합이다.
6. (집합을 키우기) 모든 집합 $Z$에 대하여 $|Z| \le |Y|$인 짝지을 수 있는 집합 $Y$가 있다. 실제로 $C = (\mathbb{N} \times \{0\}) \cup (Z \times \{1\})$이라 하고 $Y = C^{<\omega}$로 둘 수 있다.
7. ($|X \times X| \le |X|$인 집합) 집합 $X$에 대하여 $|X \times X| \le |X|$인 것은 정확히 $X$가 공집합이거나, 원소를 $1$개 갖거나, 짝지을 수 있는 집합일 때이다.
:::

:::english
$|A| \le |B|$ and $|A| = |B|$ are the notations of the entries on comparing cardinalities and equal cardinality, and $\{1, \dots, n\}$ is as in the entry on finite sets. For an integer $n \ge 0$, a sequence of length $n$ of elements of a set $X$ is a function from $\{1, \dots, n\}$ to $X$.

A set $X$ is a **self-pairing set** exactly when $|\mathbb{N}| \le |X|$ and $|X \times X| \le |X|$.

For a set $X$ write
$$
\begin{aligned}
X^{<\omega} = \{&s \in \mathscr{P}(\mathbb{N} \times X) : \\
&s \text{ is a sequence of length } n \\
&\text{for some integer } n \ge 0\}
\end{aligned}
$$
This symbol as a whole denotes the set of all finite sequences of elements of $X$; no separate meaning is given to the $\omega$ in the exponent. The length of $s \in X^{<\omega}$ is the number of elements of its domain, so it is uniquely determined. The only sequence of length $0$ is $\emptyset$.

In (1)–(3) $X$ is a self-pairing set. The following hold.

1. (Several copies) $X$ is infinite and $|X \times X| = |\mathbb{N} \times X| = |\{0, 1\} \times X| = |X|$.
2. (Finite sequences) $|X^{<\omega}| = |X|$.
3. (Sets that fit into $X$) If $A$, $B$ are sets with $|A| \le |X|$ and $|B| \le |X|$, then the following hold.
   - (i) $|A \times B| \le |X|$.
   - (ii) $|(A \times \{0\}) \cup (B \times \{1\})| \le |X|$ and $|A \cup B| \le |X|$.
   - (iii) $|A^{<\omega}| \le |X|$.
4. (Transfer) If $X$ is a self-pairing set and $|Y| = |X|$, then $Y$ is a self-pairing set. If $X$ is a self-pairing set, so is $\mathscr{P}(X)$.
5. (Examples) $\mathbb{N}$, $\mathscr{P}(\mathbb{N})$ and $\mathbb{R}$ are self-pairing sets.
6. (Enlarging a set) For every set $Z$ there is a self-pairing set $Y$ with $|Z| \le |Y|$. In fact one can put $C = (\mathbb{N} \times \{0\}) \cup (Z \times \{1\})$ and $Y = C^{<\omega}$.
7. (Sets with $|X \times X| \le |X|$) For a set $X$, $|X \times X| \le |X|$ exactly when $X$ is empty, has $1$ element, or is a self-pairing set.
:::

## 직관

서수를 더하거나 곱할 때는 두 줄을 이어 붙이거나, 한 줄의 원소마다 다른 줄을 통째로 끼워 넣습니다. 새 줄의 원소는 "어느 줄의 어느 원소"라는 순서쌍입니다. 이 강의의 서수는 집합 $X$에 들어가는 줄의 모양이므로, 새 줄의 모양이 다시 $X$의 서수가 되려면 순서쌍 전체가 $X$에 들어갈 자리가 있어야 합니다. 짝지을 수 있는 집합은 그 자리가 있는 집합입니다.

순서쌍 둘을 원소 하나로 적을 수 있으면 유한열도 원소 하나로 적을 수 있습니다. 열의 앞에서부터 "지금까지의 부호와 다음 항"을 순서쌍으로 묶어 새 부호로 삼는 일을 되풀이하면 됩니다. 마지막에 길이를 함께 적어 두면 몇 번 풀어야 하는지를 알 수 있어 열이 되살아납니다. 서수의 거듭제곱에서 이 사실을 씁니다.

(6)은 $X$가 이 조건을 만족하지 않아도 곤란하지 않다는 뜻입니다. 어떤 집합이든 짝지을 수 있는 집합 안으로 들어가므로, 필요하면 집합을 먼저 키우고 시작하면 됩니다.

## 증명

:::idea
(2)는 단사 $J : X \times X \to X$로 열을 앞에서부터 접어 원소 하나로 만드는 것입니다. (6)은 두 유한열을 이어 붙이고 맨 앞에 첫 열의 길이를 적으면 유한열 하나가 된다는 것이고, (7)은 $J$로 $\mathbb{N}$에서 $X$로의 단사를 만드는 것입니다.
:::

:::hint
$|X \times X| \le |X|$이면 거꾸로 $|X| \le |X \times X|$도 쉽게 보입니다. 칸토어–베른슈타인 정리를 쓰면 (1)이 나옵니다.
:::

:::hint
길이가 같은 두 열의 부호가 같으면 마지막 걸음의 순서쌍이 같습니다. $J$가 단사이므로 마지막 항과 한 걸음 앞의 부호가 각각 같습니다.
:::

:::proof
"크기 (n)"은 [[properties-of-cardinality-comparison|크기 비교의 성질]]의 번호, "곱 (n)"은 [[cardinality-of-products-and-function-sets|곱집합·함수 집합·멱집합의 크기]]의 번호이다. $|A| \le |B|$이고 $|B| \le |C|$이면 $|A| \le |C|$라는 것(크기 (3))은 따로 말하지 않고 쓴다. $|A| \le |B|$이고 $|B| \le |A|$이면 $|A| = |B|$라는 것은 [[cantor-bernstein-theorem|칸토어–베른슈타인 정리]]이다.

**1의 증명.** $X$가 원소를 $n$개 갖는다고 하자. 단사 $\mathbb{N} \to X$를 $\{1, \dots, n + 1\}$로 제한하면 원소를 $n + 1$개 갖는 집합에서 $n$개 갖는 집합으로의 단사가 되어 [[number-of-elements-is-unique|원소의 개수는 하나로 정해진다]]의 (3)에 어긋난다. 따라서 $X$는 무한집합이다.

$0$을 $1$로, $1$을 $2$로 보내는 함수는 단사이므로 $|\{0, 1\}| \le |\mathbb{N}| \le |X|$이고, 곱 (1)에 의해
$$
\begin{aligned}
|\{0, 1\} \times X| &\le |\mathbb{N} \times X| \\
&\le |X \times X| \le |X|
\end{aligned}
$$
이다. $x$를 $(0, x)$로 보내는 함수는 $X$에서 $\{0, 1\} \times X$로의 단사이므로 $|X| \le |\{0, 1\} \times X|$이다. 따라서 네 집합은 서로의 안으로 단사로 들어가고, 칸토어–베른슈타인 정리에 의해 크기가 같다.

**2의 증명.** 단사 $J : X \times X \to X$와 $x_0 \in X$를 하나씩 잡아 끝까지 바꾸지 않는다. 길이가 $n$인 $s \in X^{<\omega}$에 대하여 $k \le n$이면 $J(t, s(k))$, $k > n$이면 $x_0$을 $(k, t) \in \mathbb{N} \times X$에서의 값으로 하는 함수를 $g_s : \mathbb{N} \times X \to X$라 하자. [[recursion-theorem|재귀 정리]]에 의해 $c_s(1) = x_0$이고 모든 자연수 $k$에서 $c_s(k + 1) = g_s(k, c_s(k))$인 함수 $c_s : \mathbb{N} \to X$가 정확히 하나 있다. 곧 $1 \le k \le n$이면
$$c_s(k + 1) = J(c_s(k), s(k))$$
이다. $E(s) = (n + 1, c_s(n + 1))$로 정한 함수 $E : X^{<\omega} \to \mathbb{N} \times X$가 단사임을 보인다.

$E(s) = E(t)$라 하자. 첫째 성분이 같으므로 $s$와 $t$의 길이가 같다. 그것을 $n$이라 하자. $0 \le k \le n$인 정수 $k$에 대하여 "$c_s(k + 1) = c_t(k + 1)$이면 $1 \le i \le k$인 모든 $i$에서 $s(i) = t(i)$이다"를 $k$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $k = 0$이면 보일 것이 없다. $k < n$이고 $k$에서 성립한다고 하자. $c_s(k + 2) = c_t(k + 2)$이면 $J(c_s(k+1), s(k+1)) = J(c_t(k+1), t(k+1))$이고, $J$가 단사이므로 $c_s(k + 1) = c_t(k + 1)$이고 $s(k + 1) = t(k + 1)$이다. 귀납 가정에 의해 $1 \le i \le k$에서도 $s(i) = t(i)$이다. $E(s) = E(t)$의 둘째 성분에서 $c_s(n + 1) = c_t(n + 1)$이므로 $k = n$으로 두면 $s = t$이다.

그러므로 (1)에 의해 $|X^{<\omega}| \le |\mathbb{N} \times X| = |X|$이다. $x$를 길이 $1$인 열 $\{(1, x)\}$로 보내는 함수는 $X$에서 $X^{<\omega}$로의 단사이므로 $|X| \le |X^{<\omega}|$이다.

**3의 증명.** 단사 $f : A \to X$와 $g : B \to X$를 잡는다.

(i) 곱 (1)에 의해 $|A \times B| \le |X \times X| \le |X|$이다.

(ii) $(a, 0)$을 $(0, f(a))$로, $(b, 1)$을 $(1, g(b))$로 보내는 함수는 $(A \times \{0\}) \cup (B \times \{1\})$에서 $\{0, 1\} \times X$로의 단사이므로 (1)에 의해 첫 부등식이 성립한다. $x \in A$이면 $x$를 $(x, 0)$으로, $x \in B - A$이면 $x$를 $(x, 1)$로 보내는 함수는 $A \cup B$에서 $(A \times \{0\}) \cup (B \times \{1\})$로의 단사이다.

(iii) $s$를 $f \circ s$로 보내는 함수 $A^{<\omega} \to X^{<\omega}$를 생각하자. $f \circ s$의 길이는 $s$의 길이와 같다. $f \circ s = f \circ t$이면 두 열의 길이가 같고, $f$가 단사이므로 모든 자리에서 $s(i) = t(i)$이다. 따라서 이 함수는 단사이고 (2)에 의해 $|A^{<\omega}| \le |X^{<\omega}| = |X|$이다.

**4의 증명.** $|Y| = |X|$이면 $|\mathbb{N}| \le |X| = |Y|$이고, 곱 (1)에 의해 $|Y \times Y| = |X \times X| \le |X| = |Y|$이다.

$x$를 $\{x\}$로 보내는 함수는 $X$에서 $\mathscr{P}(X)$로의 단사이므로 $|\mathbb{N}| \le |X| \le |\mathscr{P}(X)|$이다. $(S, T) \in \mathscr{P}(X) \times \mathscr{P}(X)$를 $\{0, 1\} \times X$의 부분집합 $(\{0\} \times S) \cup (\{1\} \times T)$로 보내는 함수는 단사이다. 상에서 첫째 성분이 $0$인 원소들과 $1$인 원소들을 보면 $S$와 $T$가 되살아나기 때문이다. 따라서 (1)과 곱 (7)의 (ii)에 의해
$$
\begin{aligned}
&|\mathscr{P}(X) \times \mathscr{P}(X)| \\
&\quad \le |\mathscr{P}(\{0, 1\} \times X)| \\
&\quad \le |\mathscr{P}(X)|
\end{aligned}
$$
이다.

**5의 증명.** $|\mathbb{N}| \le |\mathbb{N}|$이고 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 (1)에 의해 $|\mathbb{N} \times \mathbb{N}| = |\mathbb{N}|$이므로 $\mathbb{N}$은 짝지을 수 있는 집합이다. (4)에 의해 $\mathscr{P}(\mathbb{N})$도 그렇다. [[reals-and-power-set-of-naturals|실수 전체와 자연수의 멱집합의 크기]]의 (3)에 의해 $|\mathbb{R}| = |\mathscr{P}(\mathbb{N})|$이므로 (4)에 의해 $\mathbb{R}$도 그렇다.

**6의 증명.** $z$를 길이 $1$인 열 $\{(1, (z, 1))\}$로 보내는 함수는 $Z$에서 $Y = C^{<\omega}$로의 단사이고, $n$을 $\{(1, (n, 0))\}$으로 보내는 함수는 $\mathbb{N}$에서 $Y$로의 단사이다. 따라서 $|Z| \le |Y|$이고 $|\mathbb{N}| \le |Y|$이다.

$s, t \in Y$의 길이를 $n$, $m$이라 하자. 길이가 $n + m + 1$인 열 $P(s, t) \in Y$를
$$
\begin{gathered}
P(s, t)(1) = (n + 1, 0), \\
P(s, t)(1 + i) = s(i), \\
P(s, t)(1 + n + j) = t(j)
\end{gathered}
$$
로 정한다($1 \le i \le n$, $1 \le j \le m$). $P(s, t)$의 첫 항에서 $n$이 정해지고, $P(s, t)$의 길이에서 $m$이 정해지며, 나머지 항에서 $s$와 $t$가 정해진다. 따라서 $P : Y \times Y \to Y$는 단사이고 $|Y \times Y| \le |Y|$이다.

**7의 증명.** $X = \emptyset$이면 $X \times X = \emptyset$이고, $X = \{x\}$이면 $X \times X = \{(x, x)\}$이므로 $|X \times X| \le |X|$이다. 짝지을 수 있는 집합에서는 정의에 들어 있다.

거꾸로 $J : X \times X \to X$가 단사이고 $X$가 서로 다른 두 원소 $a$, $b$를 갖는다고 하자. $|\mathbb{N}| \le |X|$를 보이면 된다. 재귀 정리에 의해 $c(1) = J(b, b)$이고 모든 자연수 $n$에서 $c(n + 1) = J(a, c(n))$인 함수 $c : \mathbb{N} \to X$가 있다. 자연수 $n$에 대하여 "$n < m$인 모든 자연수 $m$에서 $c(n) \ne c(m)$이다"를 귀납법으로 보인다. $n = 1$이고 $m = k + 1$이면 $c(m) = J(a, c(k))$이고 $a \ne b$이므로 $J$가 단사라는 것에서 $c(m) \ne J(b, b) = c(1)$이다. $n$에서 성립한다고 하고 $n + 1 < m = k + 1$이라 하자. $c(n + 1) = c(m)$이면 $J(a, c(n)) = J(a, c(k))$이므로 $c(n) = c(k)$인데 $n < k$이므로 귀납 가정에 어긋난다. 따라서 $c$는 단사이다.
:::

## 예시와 반례

:::example[자연수의 유한열의 부호]
$X = \mathbb{N}$이고 $J$를 [[pairing-of-natural-numbers|ℕ × ℕ 과 ℕ 의 전단사]]의 $\pi(k, l) = 2^{k-1}(2l - 1)$, $x_0 = 1$로 잡아 (2)의 증명을 따라가 봅시다. 열 $s = (2, 1)$에서 $c_s(1) = 1$, $c_s(2) = \pi(1, 2) = 3$, $c_s(3) = \pi(3, 1) = 4$이므로 $E(s) = (3, 4)$입니다. 거꾸로 $(3, 4)$에서 길이가 $2$임을 읽고, $4 = \pi(3, 1)$에서 둘째 항 $1$과 앞의 부호 $3$을, $3 = \pi(1, 2)$에서 첫째 항 $2$를 얻습니다.
:::

:::example[길이를 함께 적는 까닭]
위와 같은 $J$와 $x_0$에서 길이 $1$인 열 $(1)$의 부호는 $c(2) = \pi(1, 1) = 1$이고, 길이 $0$인 열의 부호는 $c(1) = 1$입니다. 둘째 성분만으로는 두 열이 구별되지 않습니다. $E$의 값은 $(2, 1)$과 $(1, 1)$로 다릅니다.
:::

:::counterexample[원소가 둘 이상인 유한집합]
$X$가 원소를 둘 이상 갖는 유한집합이면 $X \times X$에서 $X$로의 단사가 없습니다. 있다면 (7)에 의해 $X$가 짝지을 수 있는 집합이 되는데, (1)에 의해 그런 집합은 무한집합이기 때문입니다. 두 조건 가운데 $|X \times X| \le |X|$만 요구하면 원소가 하나인 집합과 공집합이 들어오고, 이 두 집합에서는 $\{0, 1\} \times X$가 들어가는지가 갈립니다. 원소가 하나이면 $\{0, 1\} \times X$는 원소가 둘이라 들어가지 않습니다.
:::

## 확인 질문

:::check[$X$가 짝지을 수 있는 집합이면 $X \times X \times X$, 곧 $(X \times X) \times X$도 $X$로 단사로 들어가는가?]
그렇습니다. $A = X \times X$, $B = X$로 두면 $|A| \le |X|$이고 $|B| \le |X|$이므로 (3)의 (i)에 의해 $|A \times B| \le |X|$입니다.
:::

:::check[$X$가 짝지을 수 있는 집합이고 $X \subseteq Y$이면 $Y$도 짝지을 수 있는 집합이라고 이 항목에서 말할 수 있는가?]
이 항목의 진술만으로는 말할 수 없습니다. $|\mathbb{N}| \le |Y|$는 성립하지만, $|Y \times Y| \le |Y|$는 $Y$에 관한 조건이고 $X$에서 넘어오지 않습니다. (6)이 말하는 것은 $Y$를 더 큰 집합으로 바꾸면 된다는 것입니다.
:::
