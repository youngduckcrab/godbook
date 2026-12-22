---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[함수 하나가 환원하는 집합]
$B$를 $4$의 배수인 수 전체의 집합이라 하자.

1. 다음 함수가 $B$로 다대일로 환원하는 집합을 각각 구하라. $f_1(x) = x^2$, $f_2(x) = x^2 + 1$, $f_3(x) = 4x$, $f_4(x) = x + 2$.
2. $1$자리 재귀 함수 $f$마다 $f$가 $B$로 환원하는 집합 $A$가 정확히 하나 있음을 보여라. 모든 $1$자리 재귀 함수 $f$를 생각할 때 이렇게 나오는 $A$ 전체는 무엇인가?
3. $3$의 배수가 아닌 수 전체를 $\mathbb{Z}_{\ge 0} - \{0\}$으로 환원하는 함수를 하나 적어라.
:::

:::solution
1. $f$가 $A$를 $B$로 환원한다는 것은 모든 $x$에서 $x \in A$인 것이 정확히 $f(x) \in B$일 때라는 것이다([[many-one-reduction|다대일 환원]]). 곧 $A = \{x : f(x) \in B\}$이다. 네 함수는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)와 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (5)에 의해 재귀 함수이다.
   - $x = 2u$이면 $x^2 = 4u^2$이고, $x = 2u + 1$이면 $x^2 = 4(u^2 + u) + 1$이다. 그래서 $f_1$이 환원하는 집합은 짝수 전체이다.
   - 같은 계산에 의해 $x^2 + 1$을 $4$로 나눈 나머지는 $1$이나 $2$이다. $f_2$가 환원하는 집합은 $\emptyset$이다.
   - $4x$는 늘 $4$의 배수이므로 $f_3$이 환원하는 집합은 $\mathbb{Z}_{\ge 0}$이다.
   - $x + 2$가 $4$의 배수인 것은 정확히 $x$를 $4$로 나눈 나머지가 $2$일 때이다. $f_4$가 환원하는 집합은 $\{2, 6, 10, \dots\}$이다.

2. 1의 첫 문장에서 본 것처럼 $A = \{x : f(x) \in B\}$가 조건을 만족하는 하나뿐인 집합이다.

   이렇게 나오는 $A$는 $A \le_{\mathrm{m}} B$인 집합 전체이고, 이것은 결정가능 집합 전체와 같다. [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (3), (7)에 의해 $B$는 결정가능 집합이므로, $A \le_{\mathrm{m}} B$이면 다대일 환원의 (3)에 의해 $A$는 결정가능 집합이다. 거꾸로 $A$가 결정가능 집합이면 $0 \in B$, $1 \notin B$이므로 다대일 환원의 (5)에 의해 $A \le_{\mathrm{m}} B$이다.

3. $f(x) = \operatorname{rem}(3, x)$, 곧 $x$를 $3$으로 나눈 나머지로 둔다. 나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다의 (2)에 의해 원시 재귀 함수이고, $3 \nmid x$인 것은 정확히 $f(x) \ne 0$일 때이다.
:::

:::exercise[환원하는 함수의 값은 몇 개인가]
$A, B \subseteq \mathbb{Z}_{\ge 0}$이고 $f$가 $A$를 $B$로 다대일로 환원한다고 하자.

1. $\{f(x) : x \in A\}$가 유한집합이면 $A$가 결정가능 집합임을 보여라.
2. $A$가 결정가능 집합이 아니면 $\{f(x) : x \in A\}$와 $\{f(x) : x \notin A\}$가 둘 다 무한집합임을 보여라.
3. 1의 역은 성립하지 않는다. 결정가능 집합 $A$와, $A$를 어떤 집합으로 환원하지만 $\{f(x) : x \in A\}$와 $\{f(x) : x \notin A\}$가 둘 다 무한집합인 $f$를 들어라.
:::

:::solution
1. $V = \{f(x) : x \in A\}$로 두고, $f$가 $A$를 $V$로 환원한다는 것을 보인다. $x \in A$이면 $f(x) \in V$이다. $x \notin A$이면 $f(x) \notin B$인데, $V$의 원소는 모두 $x' \in A$인 $f(x')$이어서 $B$에 들므로 $f(x) \notin V$이다. $V$가 유한집합이면 [[many-one-reduction|다대일 환원]]의 (5)에 의해 $V$는 결정가능 집합이고, 그 (3)에 의해 $A$도 결정가능 집합이다. $A = \emptyset$이면 $V = \emptyset$이고 이 논법은 그대로 통한다.

2. 앞의 집합이 무한집합이라는 것은 1의 대우이다. 다대일 환원의 (2)에 의해 $f$는 $\mathbb{Z}_{\ge 0} - A$를 $\mathbb{Z}_{\ge 0} - B$로 환원한다. $\{f(x) : x \notin A\}$가 유한집합이면 1을 여기에 써서 $\mathbb{Z}_{\ge 0} - A$가 결정가능 집합이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)에 의해 $A$도 결정가능 집합이 되어 가정과 어긋난다.

3. $A$를 짝수 전체의 집합, $f(x) = x$라 하자. $A$는 [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)과 재귀 관계와 결정가능 집합의 (1), (3), (7)에 의해 결정가능 집합이고, $f$는 $A$를 $A$로 환원한다. 두 값의 집합은 짝수 전체와 홀수 전체이다. 둘 가운데 하나가 원소를 $n$개 갖는 유한집합이라면, $\{0, 2, \dots, 2n\}$이나 $\{1, 3, \dots, 2n + 1\}$이라는 원소가 $n + 1$개인 부분집합이 있어 [[subset-of-finite-set|유한집합의 부분집합]]의 1과 어긋난다.
:::

:::exercise[결정가능 집합과 결합하기]
$\operatorname{join}$과 $\equiv_{\mathrm{m}}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다. $A \subseteq \mathbb{Z}_{\ge 0}$이다.

1. $\operatorname{join}(A, \mathbb{Z}_{\ge 0}) \equiv_{\mathrm{m}} A$인 것은 정확히 $A \ne \emptyset$일 때임을 보여라.
2. $\operatorname{join}(A, \emptyset) \equiv_{\mathrm{m}} A$인 것은 정확히 $A \ne \mathbb{Z}_{\ge 0}$일 때임을 보여라.
3. $D$가 $\emptyset$도 $\mathbb{Z}_{\ge 0}$도 아닌 결정가능 집합이라 하자. $\operatorname{join}(A, D) \equiv_{\mathrm{m}} A$인 $A$를 모두 구하라.
:::

:::solution
[[many-one-reduction|다대일 환원]]을 "MR", 다대일 동치와 두 집합의 결합을 "ME"로 줄여 번호를 인용한다. ME의 (3)에 의해 $A \le_{\mathrm{m}} \operatorname{join}(A, E)$는 늘 성립한다. 또 $A \le_{\mathrm{m}} A$이므로(MR의 (1)), 같은 (3)에 의해 $E \le_{\mathrm{m}} A$이면 $\operatorname{join}(A, E) \le_{\mathrm{m}} A$이고, 거꾸로 $\operatorname{join}(A, E) \le_{\mathrm{m}} A$이면 $E \le_{\mathrm{m}} \operatorname{join}(A, E)$와 추이에 의해 $E \le_{\mathrm{m}} A$이다. 그래서 다음을 얻는다.
$$
\begin{gathered}
\operatorname{join}(A, E) \equiv_{\mathrm{m}} A \text{인 것은} \\
\text{정확히 } E \le_{\mathrm{m}} A \text{일 때이다.}
\end{gathered}
$$

1. $\mathbb{Z}_{\ge 0} \le_{\mathrm{m}} A$인 것이 정확히 $A \ne \emptyset$일 때임을 보이면 된다. $a \in A$이면 값이 늘 $a$인 함수가 $\mathbb{Z}_{\ge 0}$을 $A$로 환원한다. $A = \emptyset$이면 MR의 (5)에 의해 $\emptyset$으로 환원되는 집합은 $\emptyset$뿐이므로 $\mathbb{Z}_{\ge 0} \le_{\mathrm{m}} A$가 아니다.

2. MR의 (2)에 의해 $\emptyset \le_{\mathrm{m}} A$인 것은 정확히 $\mathbb{Z}_{\ge 0} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$일 때이고, 1에서 본 것에 의해 정확히 $\mathbb{Z}_{\ge 0} - A \ne \emptyset$일 때이다.

3. $\emptyset$도 $\mathbb{Z}_{\ge 0}$도 아닌 모든 $A$이다. $A$가 둘 다 아니면 MR의 (5)의 마지막 문장에 의해 $D \le_{\mathrm{m}} A$이다. $A = \emptyset$이거나 $A = \mathbb{Z}_{\ge 0}$이면 MR의 (5)에 의해 $A$로 환원되는 집합은 $A$ 자신뿐인데 $D \ne A$이므로 $D \le_{\mathrm{m}} A$가 아니다.
:::

:::exercise[두 수를 함께 묻는 집합]
$\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이고 $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다.
$$
\begin{aligned}
P = \{\operatorname{pair}(a, b) : {}&a \in \mathrm{K} \text{이고} \\
&b \in \mathrm{K}\}, \\
Q = \{\operatorname{pair}(a, b) : {}&a \in \mathrm{K} \text{이거나} \\
&b \in \mathrm{K}\}, \\
C = \{\operatorname{pair}(a, b) : {}&a \in \mathrm{K} \text{이고} \\
&b \notin \mathrm{K}\}
\end{aligned}
$$

1. $P$와 $Q$가 다대일로 완전함을 보여라.
2. $C$도 $\mathbb{Z}_{\ge 0} - C$도 계산 가능 열거 집합이 아님을 보여라.
3. $\operatorname{join}(\mathrm{K}, \mathbb{Z}_{\ge 0} - \mathrm{K}) \le_{\mathrm{m}} C$임을 보여라. $\operatorname{join}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다.
:::

:::solution
[[many-one-reduction|다대일 환원]]을 "MR"로 줄여 번호를 인용한다. 짝짓기의 (4)와 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 $\operatorname{pair}$, $\operatorname{left}$, $\operatorname{right}$는 재귀 함수이고, 짝짓기의 (2)에 의해 $\operatorname{left}(\operatorname{pair}(a, b)) = a$, $\operatorname{right}(\operatorname{pair}(a, b)) = b$이다.

1. $K_1 = \{z : \operatorname{left}(z) \in \mathrm{K}\}$와 $K_2 = \{z : \operatorname{right}(z) \in \mathrm{K}\}$는 $\operatorname{left}$와 $\operatorname{right}$에 의해 $\mathrm{K}$로 환원되므로 MR의 (4)에 의해 계산 가능 열거 집합이다. $P = K_1 \cap K_2$, $Q = K_1 \cup K_2$이므로 [[computably-enumerable-set|계산 가능 열거 집합]]의 (2)에 의해 둘 다 계산 가능 열거 집합이다. $x$에서 값이 $\operatorname{pair}(x, x)$인 함수는 재귀 함수이고, $x \in \mathrm{K}$인 것은 정확히 $\operatorname{pair}(x, x) \in P$일 때이고 또 정확히 $\operatorname{pair}(x, x) \in Q$일 때이다. 따라서 $\mathrm{K} \le_{\mathrm{m}} P$, $\mathrm{K} \le_{\mathrm{m}} Q$이고, [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (4)에 의해 $P$와 $Q$는 다대일로 완전하다.

2. $0$은 표기가 아니므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset$이고 $0 \notin \mathrm{K}$이다. $24$는 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)에 의해 $\operatorname{Succ}$의 표기이므로 $24 \in \mathrm{K}$이다. 그래서
   - $x \in \mathrm{K}$인 것은 정확히 $\operatorname{pair}(x, 0) \in C$일 때이고,
   - $x \notin \mathrm{K}$인 것은 정확히 $\operatorname{pair}(24, x) \in C$일 때이다.

   곧 $\mathrm{K} \le_{\mathrm{m}} C$이고 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} C$이다. $C$가 계산 가능 열거 집합이면 MR의 (4)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$도 그렇다. $\mathbb{Z}_{\ge 0} - C$가 계산 가능 열거 집합이면, 앞의 환원과 MR의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - C$이므로 역시 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이다. 둘 다 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋난다.

3. 2에서 본 두 환원에 다대일 동치와 두 집합의 결합의 (3)의 뒷부분을 쓰면 된다.
:::

:::exercise[정의역의 원소가 둘 이상인가, 정확히 하나인가]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다.

1. $\operatorname{dmn}(e)$에 서로 다른 두 원소가 있는 수 $e$ 전체의 집합 $E$가 다대일로 완전함을 보여라.
2. $\operatorname{dmn}(e)$의 원소가 정확히 하나인 수 $e$ 전체의 집합을 $O$라 하자. $\mathrm{K} \le_{\mathrm{m}} O$이고 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} O$임을 보여라. $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.
3. $O \le_{\mathrm{m}} \mathrm{K}$도 $O \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$도 성립하지 않음을 보여라.
:::

:::solution
수가 정하는 부분함수의 정의역을 "DN"으로 줄여 번호를 인용한다. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고 그 (1)에 의해 원시 재귀 관계이다. 아래의 관계들이 재귀 관계라는 것은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에서 나온다.

1. $(z)_i$는 [[code-of-finite-sequence|유한열의 부호]]의 성분이고 그 (4)에 의해 $\langle z, i \rangle$의 원시 재귀 함수이다. DN의 (1)에 의해 $e \in E$인 것은 정확히 어떤 수 $z$가 있어
   $$
   \begin{gathered}
   \mathrm{T}_1(e, (z)_1, (z)_3), \\
   \mathrm{T}_1(e, (z)_2, (z)_4), \\
   (z)_1 \ne (z)_2
   \end{gathered}
   $$
   일 때이다. $\operatorname{dmn}(e)$의 서로 다른 두 원소 $x$, $x'$과 $\mathrm{T}_1(e, x, s)$, $\mathrm{T}_1(e, x', s')$인 $s$, $s'$이 있으면 유한열의 부호의 (3)의 (iii)에 의해 $z = \operatorname{code}(x, x', s, s')$이 그런 수이다. 세 조건을 함께 만족한다는 것은 $\langle e, z \rangle$의 재귀 관계이므로 $E$는 [[computably-enumerable-set|계산 가능 열거 집합]]이다.

   [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (1)을 $B = \mathrm{K}$로 쓰면, $x \in \mathrm{K}$이면 $\operatorname{dmn}(\sigma(x)) = \mathbb{Z}_{\ge 0}$이고 아니면 $\operatorname{dmn}(\sigma(x)) = \emptyset$인 원시 재귀 함수 $\sigma$가 있다. 앞의 경우 $\sigma(x) \in E$이고 뒤의 경우 $\sigma(x) \notin E$이므로 $\mathrm{K} \le_{\mathrm{m}} E$이다. 같은 항목의 (4)에 의해 $E$는 다대일로 완전하다.

2. $\langle a, x, y \rangle$의 두 재귀 관계를 정한다.
   - $R_1(a, x, y)$: $x = 0$이고 $\mathrm{T}_1(a, a, y)$이다.
   - $R_2(a, x, y)$: $x = 0$이거나 $\mathrm{T}_1(a, a, y)$이다.

   DN의 (4)를 $m = 1$로 쓰면 $\operatorname{dmn}(\sigma_i(a)) = \{x : \exists y\, R_i(a, x, y)\}$인 원시 재귀 함수 $\sigma_1$, $\sigma_2$가 있다. DN의 (1)과 (3)에 의해 $\mathrm{T}_1(a, a, y)$인 $y$가 있는 것은 정확히 $a \in \mathrm{K}$일 때이므로 다음과 같다.

   - $a \in \mathrm{K}$이면 $\operatorname{dmn}(\sigma_1(a)) = \{0\}$이고 $\operatorname{dmn}(\sigma_2(a)) = \mathbb{Z}_{\ge 0}$이다.
   - $a \notin \mathrm{K}$이면 $\operatorname{dmn}(\sigma_1(a)) = \emptyset$이고 $\operatorname{dmn}(\sigma_2(a)) = \{0\}$이다.

   그래서 $a \in \mathrm{K}$인 것은 정확히 $\sigma_1(a) \in O$일 때이고, $a \notin \mathrm{K}$인 것은 정확히 $\sigma_2(a) \in O$일 때이다.

3. $O \le_{\mathrm{m}} \mathrm{K}$이면 [[many-one-reduction|다대일 환원]]의 (1)과 2에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathrm{K}$이고, $O \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$이면 $\mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - \mathrm{K}$이다. 둘 다 다대일 환원의 (6)과 어긋난다.
:::

:::exercise[부정이 도출되는 문장으로 옮기기]
$\Theta_\Gamma$는 [[complete-axiomatizable-theory-is-decidable|모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다]]의 것이고, $\Theta^{\neg}_\Gamma$는 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다. $a$가 $L_A$-문장의 괴델 수이면 $h(a) = \operatorname{conc}(7, a)$이고 아니면 $h(a) = 0$인 $1$자리 함수를 $h$라 하자.

1. $h$가 재귀 함수임을 보여라.
2. $\Gamma \subseteq \mathrm{Sent}_{L_A}$가 무엇이든 $h$는 $\Theta_\Gamma$를 $\Theta^{\neg}_\Gamma$로 환원하고, $\Theta^{\neg}_\Gamma$를 $\Theta_\Gamma$로도 환원함을 보여라.
3. $\Theta^{\neg}_{\mathsf{Q}}$와 $\Theta^{\neg}_\emptyset$이 다대일로 완전함을 보여라.
:::

:::solution
1. $L_A$-문장의 괴델 수 전체는 모든 문장을 가르는 결정가능한 공리 집합의 정리 전체는 결정가능하다의 (2)에 의해 원시 재귀이고, $a$에서 값이 $\operatorname{conc}(7, a)$인 함수는 [[numeral-and-substitution-are-primitive-recursive|숫자항과 닫힌 항의 대입은 원시 재귀이다]]의 (1)에 의해 원시 재귀이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (5)에 의해 $h$는 원시 재귀 함수이고, [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 재귀 함수이다.

2. $\vdash$는 $\vdash_{L_A}$이다. 두 집합은 $L_A$-문장의 괴델 수로만 이루어진다. $a$가 $L_A$-문장의 괴델 수가 아니면 $a$는 두 집합에 들지 않고, $h(a) = 0$도 그렇다([[godel-numbering-of-strings|기호열의 괴델 수]]의 (2)의 (i)에 의해 $0$은 $\varepsilon$의 괴델 수이고, $\varepsilon$은 논리식이 아니다). 이제 $a = \ulcorner A \urcorner$이고 $A$가 $L_A$-문장이라 하자. 숫자항과 닫힌 항의 대입은 원시 재귀이다의 (1)에 의해 $h(a) = \ulcorner \neg A \urcorner$이고 $\neg A$도 $L_A$-문장이다. 괴델 수가 같은 기호열은 같으므로 다음이 성립한다.
   - $a \in \Theta^{\neg}_\Gamma$인 것은 정확히 $\Gamma \vdash \neg A$일 때, 곧 $h(a) \in \Theta_\Gamma$일 때이다.
   - $h(a) \in \Theta^{\neg}_\Gamma$인 것은 정확히 $\Gamma \vdash \neg \neg A$일 때이다.

   둘째에서 $\Gamma \vdash \neg \neg A$인 것이 정확히 $\Gamma \vdash A$일 때임을 [[derivability-first-order|1차 논리의 도출 가능과 무모순]]으로 보인다. $\Gamma \vdash A$이면 (2)와 (7)의 (iv)에 의해 $\Gamma \cup \{\neg A\} \vdash \bot$이고, 다시 (7)의 (iv)에 의해 $\Gamma \vdash \neg \neg A$이다. 거꾸로 $\Gamma \vdash \neg \neg A$이면 (10)의 $\neg \neg A \vdash A$와 (4)에 의해 $\Gamma \vdash A$이다. 따라서 $a \in \Theta_\Gamma$인 것은 정확히 $h(a) \in \Theta^{\neg}_\Gamma$일 때이다.

3. 2에 의해 $\Theta^{\neg}_\Gamma \equiv_{\mathrm{m}} \Theta_\Gamma$이다($\equiv_{\mathrm{m}}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다). [[theorems-of-q-are-many-one-complete|𝖰 의 정리 전체는 다대일로 완전하다]]의 (3)에 의해 $\Theta_{\mathsf{Q}}$와 $\Theta_\emptyset$은 다대일로 완전하므로, 다대일 동치와 두 집합의 결합의 (2)에 의해 $\mathrm{K}$와 다대일 동치이다. 그 (1)의 추이에 의해 $\Theta^{\neg}_{\mathsf{Q}}$와 $\Theta^{\neg}_\emptyset$도 $\mathrm{K}$와 다대일 동치이고, 다시 (2)에 의해 다대일로 완전하다.
:::
