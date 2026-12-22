---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[창조적 집합 둘의 합집합과 교집합]
$\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이고 $\operatorname{join}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다.

1. $\operatorname{join}(\mathrm{K}, \emptyset)$, $\operatorname{join}(\emptyset, \mathrm{K})$, $\operatorname{join}(\mathrm{K}, \mathbb{Z}_{\ge 0})$, $\operatorname{join}(\mathbb{Z}_{\ge 0}, \mathrm{K})$가 창조적임을 보여라.
2. 1의 앞 두 집합의 교집합과 합집합, 뒤 두 집합의 교집합과 합집합을 구하고, 각각 창조적인지 정하라.
3. $A \cup B = \mathbb{Z}_{\ge 0}$이고 $A \cap B = \emptyset$인 창조적 집합 $A$, $B$는 없음을 보여라.
:::

:::solution
다대일 동치와 두 집합의 결합을 "ME"로 줄여 번호를 인용한다.

1. $\mathrm{K}$, $\emptyset$, $\mathbb{Z}_{\ge 0}$은 정지 문제의 (1)과 [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해 계산 가능 열거 집합이므로 ME의 (4)에 의해 네 결합도 그렇다. ME의 (3)에 의해 $\mathrm{K}$는 네 결합으로 다대일 환원된다. [[creative-set|창조적 집합]]의 (1)에 의해 $\mathrm{K}$가 창조적이므로 그 (3)에 의해 네 결합은 창조적이다.

2. 결합의 정의에 의해 짝수 $2x$와 홀수 $2x + 1$을 따로 보면 된다.
   - 앞 두 집합은 $\{2x : x \in \mathrm{K}\}$와 $\{2x + 1 : x \in \mathrm{K}\}$이다. 교집합은 $\emptyset$이고 합집합은 $\operatorname{join}(\mathrm{K}, \mathrm{K})$이다.
   - 뒤 두 집합의 교집합은 $\operatorname{join}(\mathrm{K}, \mathrm{K})$이다. 앞의 것은 홀수를 모두 품고 뒤의 것은 짝수를 모두 품으므로 합집합은 $\mathbb{Z}_{\ge 0}$이다.

   $\operatorname{join}(\mathrm{K}, \mathrm{K})$는 1과 같은 까닭으로 창조적이다. $\emptyset$과 $\mathbb{Z}_{\ge 0}$은 결정가능 집합이므로 창조적 집합의 (2)에 의해 창조적이지 않다. 교집합도 합집합도 창조적일 수도 있고 아닐 수도 있다.

3. 그런 $A$, $B$에서는 $B = \mathbb{Z}_{\ge 0} - A$이다. $B$는 창조적이므로 계산 가능 열거 집합인데, 창조적 집합의 (2)에 의해 $\mathbb{Z}_{\ge 0} - A$는 계산 가능 열거 집합이 아니다. 모순이다.
:::

:::exercise[단순 집합의 작은 원소]
$\psi$와 $S_\psi$는 [[simple-set|단순 집합]]의 (3), (4)의 것이다.

1. $24$가 가장 작은 $1$자리 표기이고, 다른 $1$자리 표기는 모두 $2^{96}$ 이상임을 보여라.
2. $\{0, 1, \dots, 2^{97}\}$에 드는 $S_\psi$의 원소는 많아야 하나이고, 그런 원소는 $49$ 이상임을 보여라. 단순 집합의 (4)가 같은 범위에서 주는 상계는 몇 개인가?
3. 모든 수 $N$에서 $N < e$이고 $\psi(e) = 2e + 1$인 수 $e$가 있음을 보여라.
:::

:::solution
[[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]를 "NT", [[code-of-finite-sequence|유한열의 부호]]를 "CD"로 줄여 번호를 인용한다.

1. NT의 (1)과 표기의 정의에 의해 $1$자리 표기, 곧 둘째 성분이 $1$인 표기는 다음 꼴뿐이다.
   $$
   \begin{gathered}
   \operatorname{code}(1, 1), \quad \operatorname{code}(2, 1, 1), \\
   \operatorname{code}(3, 1, f, w), \\
   \operatorname{code}(4, 1, f, g), \quad \operatorname{code}(5, 1, g)
   \end{gathered}
   $$
   유한열의 부호의 정의에 의해 $\operatorname{code}(s \frown \langle a \rangle) = 2^{\operatorname{code}(s)}(2a + 1)$이다. $\operatorname{code}(1) = 3$이므로 $\operatorname{code}(1, 1) = 2^3 \cdot 3 = 24$이다. 또 $\operatorname{code}(2) = 5$, $\operatorname{code}(2, 1) = 2^5 \cdot 3 = 96$이므로 $\operatorname{code}(2, 1, 0) = 2^{96}$이다.

   $24$가 아닌 $1$자리 표기는 $2 \le a \le 5$이고 어떤 $c$로 $\langle a, 1, c \rangle$로 시작하는 기호열의 부호이다. CD의 (2)의 (ii)에 의해 그 부호는 $\operatorname{code}(a, 1, c)$ 이상이고, (2)의 (iii)에 의해 $\operatorname{code}(a, 1, c) \ge \operatorname{code}(2, 1, 0) = 2^{96}$이다. $24 < 2^{96}$이므로 $24$가 가장 작은 $1$자리 표기이다.

2. $e < 2^{96}$이고 $e \ne 24$이면 1에 의해 $e$는 $1$자리 표기가 아니므로 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 (1)에 의해 $\operatorname{dmn}(e) = \emptyset$이다. 단순 집합의 (3)에 의해 $\psi$는 $\langle e \rangle$에서 정의되지 않는다. $x \in S_\psi$이고 $x \le 2^{97}$이라 하고 $x = \psi(e)$라 하자. $2e < \psi(e) \le 2^{97}$이므로 $e < 2^{96}$이고, 따라서 $e = 24$이다. 그러므로 $S_\psi \cap \{0, \dots, 2^{97}\} \subseteq \{\psi(24)\}$이다.

   NT의 (3)에 의해 $\llbracket 24 \rrbracket_1 = \operatorname{Succ}$이고 $\operatorname{dmn}(24) = \mathbb{Z}_{\ge 0}$이므로 $\psi(24)$는 정의되고 $\psi(24) > 48$이다. 그래서 $0, 1, \dots, 48$은 $S_\psi$에 들지 않는다.

   단순 집합의 (4)를 $n = 2^{96}$으로 쓰면 많아야 $2^{96}$개라는 상계를 얻는다. (4)는 번호마다 원소가 하나씩 뽑힐 수 있다고 보고 센 것이고, 실제로는 표기가 아닌 번호에서는 아무것도 뽑히지 않는다.

3. "$x = 2a + 1$"인 $\langle a, x, y \rangle$ 전체는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1), (2)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀 관계이고 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. 수가 정하는 부분함수의 정의역의 (4)에 의해 모든 $a$에서 $\operatorname{dmn}(\sigma(a)) = \{2a + 1\}$인 $1$자리 원시 재귀 함수 $\sigma$가 있다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (4)에 의해 $N < e$이고 $\llbracket e \rrbracket_1 = \llbracket \sigma(e) \rrbracket_1$인 $e$가 있고, 수가 정하는 부분함수의 정의역의 (1)에 의해 $\operatorname{dmn}(e) = \operatorname{dmn}(\sigma(e)) = \{2e + 1\}$이다. $2e < 2e + 1$이므로 단순 집합의 (3)에 의해 $\psi(e)$가 정의되고 $\psi(e) \in \{2e + 1\}$이다.
:::

:::exercise[생산적 집합에서 빼고 더하기]
$P \subseteq \mathbb{Z}_{\ge 0}$가 생산적이라 하자.

1. $A \subseteq P$가 계산 가능 열거 집합이면 $P - A$가 생산적임을 보여라.
2. $D$가 $P \cap D = \emptyset$인 결정가능 집합이면 $P \cup D$가 생산적임을 보여라.
3. 2에서 "결정가능 집합"을 "계산 가능 열거 집합"으로 바꾸면 거짓이 됨을 예로 보여라.
:::

:::solution
$p$를 $P$의 생산 함수라 하고([[productive-set|생산적 집합]]), $\operatorname{dmn}$의 항목 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]을 "DN"으로 줄여 번호를 인용한다.

1. DN의 (2)에 의해 $A = \operatorname{dmn}(a)$인 수 $a$가 있다. DN의 (5)의 (i)의 함수 $u$로 $u_a(e) = u(e, a)$로 두면 $\operatorname{dmn}(u_a(e)) = \operatorname{dmn}(e) \cup A$이다. $p$가 $\langle u_a(e) \rangle$에서 정의될 때만 정의되고 값이 $q(e) = p(u_a(e))$인 $1$자리 부분함수 $q$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (1)에 의해 부분 재귀 함수이다.

   $\operatorname{dmn}(e) \subseteq P - A$라 하자. $\operatorname{dmn}(u_a(e)) = \operatorname{dmn}(e) \cup A \subseteq P$이므로 $q(e)$가 정의되고, 그 값은 $P$에 들면서 $\operatorname{dmn}(e)$에도 $A$에도 들지 않는다. 곧 $q(e) \in (P - A) - \operatorname{dmn}(e)$이다. $q$는 $P - A$의 생산 함수이다.

2. "$\mathrm{T}_1(e, x, y)$이고 $x \notin D$"인 $\langle e, x, y \rangle$ 전체는 [[kleene-t-predicate|클리니의 T 관계]]의 (1)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (3), (7)에 의해 재귀 관계이다. DN의 (4)와 (1)에 의해 모든 $e$에서 $\operatorname{dmn}(r(e)) = \operatorname{dmn}(e) - D$인 $1$자리 원시 재귀 함수 $r$이 있다. 값이 $q(e) = p(r(e))$인 $1$자리 부분함수 $q$는 1에서처럼 부분 재귀 함수이다.

   $\operatorname{dmn}(e) \subseteq P \cup D$라 하자. $\operatorname{dmn}(r(e)) = \operatorname{dmn}(e) - D \subseteq P$이므로 $q(e)$가 정의되고 $q(e) \in P$, $q(e) \notin \operatorname{dmn}(e) - D$이다. $P \cap D = \emptyset$이므로 $q(e) \notin D$이고, 따라서 $q(e) \notin \operatorname{dmn}(e)$이다. 곧 $q(e) \in (P \cup D) - \operatorname{dmn}(e)$이다.

3. $\mathrm{K}$를 [[halting-problem|정지 문제]]의 정지 집합이라 하고 $P = \mathbb{Z}_{\ge 0} - \mathrm{K}$, $D = \mathrm{K}$로 둔다. $P$는 생산적 집합의 (2)에 의해 생산적이고, $D$는 정지 문제의 (1)에 의해 계산 가능 열거 집합이며 $P \cap D = \emptyset$이다. 그런데 $P \cup D = \mathbb{Z}_{\ge 0}$은 계산 가능 열거 집합이므로 생산적 집합의 (1)에 의해 생산적이지 않다.

   2의 증명은 $r$을 만드는 데서 멈춘다. 이 $P$, $D$에서 $\operatorname{dmn}(r(e)) = \operatorname{dmn}(e) - \mathrm{K}$인 $1$자리 재귀 함수 $r$은 없다. 있다면 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}$인 $e$에서 $\operatorname{dmn}(r(e)) = \mathbb{Z}_{\ge 0} - \mathrm{K}$가 되어 DN의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$가 계산 가능 열거 집합이기 때문이다.
:::

:::exercise[단순 집합을 품는 집합]
$S$가 단순 집합이라 하자.

1. $C$가 $S \subseteq C$인 계산 가능 열거 집합이면 $C$가 단순하거나 $\mathbb{Z}_{\ge 0} - C$가 유한집합임을 보여라.
2. $\mathrm{K} \cup S$가 다대일로 완전하지 않음을 보여라. $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.
3. $A$가 창조적이면 $S - A$가 무한집합임을 보여라.
:::

:::solution
1. $\mathbb{Z}_{\ge 0} - C$가 무한집합이라 하자. $B \subseteq \mathbb{Z}_{\ge 0} - C$이면 $B \subseteq \mathbb{Z}_{\ge 0} - S$이므로, [[simple-set|단순 집합]]의 정의에 의해 $B$는 무한 계산 가능 열거 집합이 아니다. $C$는 계산 가능 열거 집합이므로 단순 집합의 세 조건을 만족한다.

2. $\mathrm{K} \cup S$는 [[computably-enumerable-set|계산 가능 열거 집합]]의 (2)에 의해 계산 가능 열거 집합이고 $S$를 품는다. 1에 의해 두 경우가 있다. 단순하면 [[simple-set-is-not-many-one-complete|단순 집합은 다대일로 완전하지 않다]]의 (2)에 의해 다대일로 완전하지 않다. 여집합이 유한집합이면 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 (2)에 의해 다대일로 완전하지 않다. 다대일로 완전한 집합에 계산 가능 열거 집합을 더하면 완전하지 않게 될 수 있다.

3. [[creative-set|창조적 집합]]의 (4)에 의해 $A \cap B = \emptyset$인 무한 계산 가능 열거 집합 $B$가 있다. 단순 집합의 (1)에 의해 $S \cap B$는 무한집합이고, $S \cap B \subseteq S - A$이다. 유한집합의 부분집합은 유한집합이므로([[subset-of-finite-set|유한집합의 부분집합]]의 1) $S - A$는 무한집합이다. 특히 창조적 집합은 단순 집합을 품지 않는다.
:::

:::exercise[단순 집합을 짝수와 홀수로 나누기]
$S$, $T \subseteq \mathbb{Z}_{\ge 0}$이고 $\operatorname{join}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이다. 여집합이 유한집합인 집합을 이 문제에서만 거의 전체인 집합이라 하자.

1. $\operatorname{join}(S, T)$가 단순하면 $S$와 $T$는 각각 단순하거나 거의 전체이고, 적어도 하나는 단순함을 보여라.
2. $S$가 단순하고 $T$가 단순하거나 거의 전체이면 $\operatorname{join}(S, T)$가 단순함을 보여라.
3. $S$가 단순할 때 $\operatorname{join}(S, \mathbb{Z}_{\ge 0})$과 $\operatorname{join}(S, \emptyset)$은 각각 단순한가?
:::

:::solution
다대일 동치와 두 집합의 결합을 "ME"로 줄여 번호를 인용한다. 먼저 두 가지를 적어 둔다.

(가) $X, Y \subseteq \mathbb{Z}_{\ge 0}$일 때 $\operatorname{join}(X, Y)$가 유한집합인 것은 정확히 $X$와 $Y$가 둘 다 유한집합일 때이다. $x$를 $2x$로 보내는 함수와 $2x + 1$로 보내는 함수는 단사이므로, $X$, $Y$가 원소를 $m$개, $n$개 가지면 결합은 서로 만나지 않는 원소가 $m$개, $n$개인 두 집합의 합집합이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)를 되풀이하면 유한집합이다. 거꾸로 결합이 유한집합이면 그 부분집합 $\{2x : x \in X\}$와 $\{2x + 1 : x \in Y\}$가 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이고, [[finite-set|유한집합과 원소의 개수]]의 (F3), (F4)에 의해 $X$, $Y$도 유한집합이다.

(나) 모든 $B \subseteq \mathbb{Z}_{\ge 0}$는 $B_0 = \{x : 2x \in B\}$와 $B_1 = \{x : 2x + 1 \in B\}$의 결합 $\operatorname{join}(B_0, B_1)$이다. ME의 (4)에 의해 $B$가 계산 가능 열거 집합인 것은 정확히 $B_0$과 $B_1$이 둘 다 그럴 때이다.

1. ME의 (4)에 의해 $S$와 $T$는 계산 가능 열거 집합이고, 결합의 여집합은 $\operatorname{join}(\mathbb{Z}_{\ge 0} - S, \mathbb{Z}_{\ge 0} - T)$이다. $B \subseteq \mathbb{Z}_{\ge 0} - S$가 무한 계산 가능 열거 집합이라면, $\operatorname{join}(B, \emptyset)$은 (나)와 (가)에 의해 무한 계산 가능 열거 집합이고 결합의 여집합에 든다. 이것은 결합이 단순하다는 것과 어긋난다. 따라서 $\mathbb{Z}_{\ge 0} - S$가 무한집합이면 $S$는 단순하고, 아니면 $S$는 거의 전체이다. $T$도 $\operatorname{join}(\emptyset, B)$로 같게 한다. 결합의 여집합은 무한집합이므로 (가)에 의해 $\mathbb{Z}_{\ge 0} - S$와 $\mathbb{Z}_{\ge 0} - T$ 가운데 하나는 무한집합이고, 그쪽은 단순하다.

2. $T$가 단순하면 정의에 의해, 거의 전체이면 여집합이 [[many-one-reduction|다대일 환원]]의 (5)에 의해 결정가능 집합이어서([[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (7)) [[computably-enumerable-set|계산 가능 열거 집합]]의 (1)에 의해, $T$는 계산 가능 열거 집합이다. ME의 (4)에 의해 결합은 계산 가능 열거 집합이다. $\mathbb{Z}_{\ge 0} - S$가 무한집합이므로 (가)에 의해 결합의 여집합은 무한집합이다. $B$가 결합의 여집합에 드는 무한 계산 가능 열거 집합이라 하자. (나)에 의해 $B_0 \subseteq \mathbb{Z}_{\ge 0} - S$와 $B_1 \subseteq \mathbb{Z}_{\ge 0} - T$는 계산 가능 열거 집합이고 (가)에 의해 하나는 무한집합이다. $B_0$이 무한집합이면 $S$가 단순하다는 것과 어긋난다. $B_1$이 무한집합이면, $T$가 단순할 때는 단순하다는 것과 어긋나고, 거의 전체일 때는 유한집합 $\mathbb{Z}_{\ge 0} - T$가 무한집합을 품게 되어 어긋난다.

3. $\mathbb{Z}_{\ge 0}$의 여집합은 $\emptyset$이므로 거의 전체이고, 2에 의해 $\operatorname{join}(S, \mathbb{Z}_{\ge 0})$은 단순하다. $\emptyset$은 여집합이 무한집합이므로 거의 전체가 아니고, [[simple-set|단순 집합]]의 (1)에 의해 단순 집합은 무한집합이므로 단순하지도 않다. 1에 의해 $\operatorname{join}(S, \emptyset)$은 단순하지 않다.
:::

:::exercise[부분함수의 성질로 정한 두 집합의 분리]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, 결정가능 집합으로 분리되지 않는다는 것은 [[computable-inseparability-of-q|𝖰 가 도출하는 문장과 부정을 도출하는 문장은 결정가능 집합으로 분리되지 않는다]]의 것이다.

1. $i = 0, 1$에 대해 $\llbracket e \rrbracket_1$이 $\langle 0 \rangle$에서 정의되고 값이 $i$인 수 $e$ 전체를 $X_i$라 하자. $X_0$과 $X_1$이 결정가능 집합으로 분리되지 않음을 보여라.
2. $\{e : \operatorname{dmn}(e) = \emptyset\}$과 $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$이 결정가능 집합으로 분리되지 않음을 보여라.
3. $1$자리 표기가 아닌 수 전체와 $\{e : \operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}\}$은 결정가능 집합으로 분리됨을 보여라. 이것이 2와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
1. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)과 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해, $\langle x, z \rangle$에서 값이 $\operatorname{Univ}_1(x, x)$이고 $\operatorname{Univ}_1$이 $\langle x, x \rangle$에서 정의될 때만 정의되는 $2$자리 부분함수 $h$는 부분 재귀 함수이다. [[s-m-n-theorem|s-m-n 정리]]의 (5)에 의해 $1$자리 원시 재귀 함수 $\sigma$가 있어, $\llbracket \sigma(x) \rrbracket_1$이 $\langle z \rangle$에서 정의되는 것은 정확히 $\llbracket x \rrbracket_1$이 $\langle x \rangle$에서 정의될 때이고 그때 값은 $\llbracket x \rrbracket_1(x)$이다. $z = 0$에서 읽으면, [[computably-inseparable-ce-sets|결정가능 집합으로 분리되지 않는 두 계산 가능 열거 집합]]의 $\mathrm{K}_{=0}$, $\mathrm{K}_{=1}$에 대해 $x \in \mathrm{K}_{=0}$이면 $\sigma(x) \in X_0$이고 $x \in \mathrm{K}_{=1}$이면 $\sigma(x) \in X_1$이다. 같은 항목의 (2)와 (4)의 (ii)에 의해 $X_0$과 $X_1$은 결정가능 집합으로 분리되지 않는다.

2. $C$가 결정가능 집합이라 하자. "$e \in C$"인 $\langle e, x, y \rangle$ 전체는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3), (7)에 의해 재귀 관계이다. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (2)를 $m = 0$으로 쓰면 $\operatorname{dmn}(e) = \{x : \exists y\, (e \in C)\}$인 $1$자리 표기 $e$가 있다. 곧
   - $e \in C$이면 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0}$이고,
   - $e \notin C$이면 $\operatorname{dmn}(e) = \emptyset$이다.

   앞의 경우 $C$는 둘째 집합과 만나고, 뒤의 경우 $C$는 첫째 집합을 품지 않는다. 그러므로 $C$는 두 집합의 결정가능한 분리가 아니다.

3. $1$자리 표기가 아닌 수 전체를 $C$라 하자. [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (2)에서 자리 수에 $1$을 넣고 [[primitive-recursive-relation|원시 재귀 관계]]의 (2), (3)과 재귀 관계와 결정가능 집합의 (1), (7)을 쓰면 $C$는 결정가능 집합이다. $e \in C$이면 수가 정하는 부분함수의 정의역의 (1)에 의해 $\operatorname{dmn}(e) = \emptyset \ne \mathbb{Z}_{\ge 0}$이므로 $C$는 둘째 집합과 만나지 않는다. $C$ 자신이 결정가능한 분리이다.

   $C$는 2의 첫째 집합의 부분집합이지만 같지 않다. $\operatorname{dmn}(e) = \emptyset$인 $1$자리 표기 $e$도 있고(부분 재귀 함수의 표기의 (4)), 그런 $e$는 $C$에 들지 않으므로 $C$는 2의 두 집합을 분리하지 않는다.
:::
