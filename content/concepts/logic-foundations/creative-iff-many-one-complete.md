---
title: 창조적 집합은 정확히 다대일로 완전한 집합이다
title_en: The Creative Sets Are Exactly the Many-One Complete Computably Enumerable Sets
aliases: [마이힐의 정리, 창조적 집합과 완전 집합, "creative sets are m-complete", Myhill theorem on creative sets]
kind: theorem
field: logic-foundations
msc: ["03D25"]
level: undergrad
proof: full
summary: 집합이 생산적인 것은 정확히 정지 집합의 여집합이 그 집합으로 다대일 환원될 때이고, 계산 가능 열거 집합이 창조적인 것은 정확히 다대일로 완전할 때이다. 생산적 집합에서 환원을 만들 때에는 자기 표기를 쓰는 매개변수가 있는 고정점 정리를 쓴다. 따름으로 생산적 집합은 어디서나 정의되는 생산 함수를 갖고, 창조적 집합은 모두 서로 다대일 동치이다.
requires: [productive-set, creative-set, many-one-complete-ce-set, many-one-reduction, many-one-equivalence-and-join, halting-problem, domain-of-a-numbered-partial-function, computably-enumerable-set, partial-recursive-function, primitive-recursive-function, kleene-t-predicate, pairing-on-nonnegative-integers, kleene-normal-form-theorem, primitive-recursive-relation, decidable-set-and-relation, fixed-points-with-parameters, theorems-of-q-are-many-one-complete, productive-set-has-infinite-ce-subset]
sources:
  - ref: spreen-partiality
    loc: "5절, Theorem 5.18 (2)와 증명, 27쪽; Theorem 5.19, 28쪽"
    checked: original
    note: "출처 Theorem 5.18 (2)는 C 가 A-생산적인 것, ω∖K 가 C 로 일대일 환원되는 것, 다대일 환원되는 것이 같다고 진술한다. 증명은 매개변수가 있는 재귀 정리로 W_{g(i)} 가 i ∈ K 이면 {p(g(i))}, 아니면 공집합인 함수 g 를 얻고 두 경우를 나눈다. (2)의 증명은 이것을 따르되, 일대일을 요구하지 않아 p 와 g 를 일대일로 고치는 단계가 없고, p 가 전역이라고 가정하지 않아 p(ν(z)) 가 정의된다는 것을 함께 보인다. Theorem 5.19 는 일대일로 완전, 다대일로 완전, A-창조적, K^A 와 계산 가능하게 동형이 모두 같다고 진술한다. 출처가 27쪽에서 'Myhill’s theorem' 이라 부르는 것은 일대일 동치와 계산 가능한 동형이 같다는 정리이고, 이 항목의 정리와 다른 진술이다."
  - ref: coq-synthetic-computability
    loc: "theories/ReducibilityDegrees/simple.v:28–33, 57–77"
    checked: original
    note: "productive_red(57–67행)와 K0_productive(28–33행)를 합해 다대일로 완전한 술어의 여집합이 생산적이라는 것을 many_one_complete_subpredicate 의 증명 안에서 쓴다(69–77행). (4)의 (ii)에서 (i)로 가는 방향과 같은 논법이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
생산적과 생산 함수는 [[productive-set|생산적 집합]]의 것이고, 창조적은 [[creative-set|창조적 집합]]의 것이며, 다대일로 완전은 [[many-one-complete-ce-set|다대일로 완전한 계산 가능 열거 집합]]의 것이다. 다대일 환원과 $\le_{\mathrm{m}}$은 [[many-one-reduction|다대일 환원]]의 것이고, $\equiv_{\mathrm{m}}$은 [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 것이며, 정지 집합 $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다. $\operatorname{dmn}(e)$는 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, 계산 가능 열거 집합은 [[computably-enumerable-set|계산 가능 열거 집합]]의 것이며, 부분 재귀 함수와 재귀 함수는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 것이고, 원시 재귀 함수는 [[primitive-recursive-function|원시 재귀 함수]]의 것이다. 아래에서 $A, P \subseteq \mathbb{Z}_{\ge 0}$이다.

다음이 성립한다.

1. (환원에서 생산 함수로) $f$가 $\mathbb{Z}_{\ge 0} - \mathrm{K}$를 $P$로 다대일로 환원하고, $r$이 모든 수 $e$에서 $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$인 $1$자리 재귀 함수이면, 값이 $f(r(e))$인 $1$자리 함수는 $P$의 생산 함수이고 재귀 함수이다.
2. (생산 함수에서 환원으로) $p$가 $P$의 생산 함수이고 $B$가 계산 가능 열거 집합이면, $1$자리 원시 재귀 함수 $\nu$가 있어 모든 수 $z$에서 $p$는 $\langle \nu(z) \rangle$에서 정의되고
   $$
   \begin{aligned}
   &z \in B \text{이면} \\
   &\quad \operatorname{dmn}(\nu(z)) = \{p(\nu(z))\}, \\
   &z \notin B \text{이면} \\
   &\quad \operatorname{dmn}(\nu(z)) = \emptyset
   \end{aligned}
   $$
   이다. 값이 $\rho(z) = p(\nu(z))$인 $1$자리 함수 $\rho$는 재귀 함수이고, $\mathbb{Z}_{\ge 0} - B$를 $P$로 다대일로 환원한다.
3. (생산적 집합) 다음은 서로 같다.
   - (i) $P$는 생산적이다.
   - (ii) $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} P$이다.
   - (iii) 모든 계산 가능 열거 집합 $B$에서 $\mathbb{Z}_{\ge 0} - B \le_{\mathrm{m}} P$이다.
   - (iv) 재귀 함수인 $P$의 생산 함수가 있다.
4. (창조적 집합) 다음은 서로 같다.
   - (i) $A$는 창조적이다.
   - (ii) $A$는 다대일로 완전하다.
   - (iii) $A \equiv_{\mathrm{m}} \mathrm{K}$이다.

   따라서 창조적 집합은 모두 서로 다대일 동치이다.
:::

:::english
"Productive" and productive functions are as in "productive set", "creative" is as in "creative set", and many-one completeness is as in "many-one complete computably enumerable set". Many-one reductions and $\le_{\mathrm{m}}$ are as in "many-one reduction", $\equiv_{\mathrm{m}}$ is as in "many-one equivalence and the join of two sets", and the halting set $\mathrm{K}$ is as in "the halting problem". $\operatorname{dmn}(e)$ is as in "domain of a numbered partial function", computably enumerable sets are as in "computably enumerable set", partial recursive functions and recursive functions are as in "partial recursive functions and recursive functions", and primitive recursive functions are as in "primitive recursive function". Below, $A, P \subseteq \mathbb{Z}_{\ge 0}$.

The following hold.

1. (From a reduction to a productive function) If $f$ many-one reduces $\mathbb{Z}_{\ge 0} - \mathrm{K}$ to $P$, and $r$ is a $1$-place recursive function with $\operatorname{dmn}(r(e)) = \{x : f(x) \in \operatorname{dmn}(e)\}$ for all numbers $e$, then the $1$-place function with value $f(r(e))$ is a productive function of $P$ and is recursive.
2. (From a productive function to a reduction) If $p$ is a productive function of $P$ and $B$ is computably enumerable, then there is a $1$-place primitive recursive function $\nu$ such that for all numbers $z$, $p$ is defined at $\langle \nu(z) \rangle$, $\operatorname{dmn}(\nu(z)) = \{p(\nu(z))\}$ if $z \in B$, and $\operatorname{dmn}(\nu(z)) = \emptyset$ if $z \notin B$. The $1$-place function $\rho$ with value $\rho(z) = p(\nu(z))$ is recursive and many-one reduces $\mathbb{Z}_{\ge 0} - B$ to $P$.
3. (Productive sets) The following are equivalent.
   - (i) $P$ is productive.
   - (ii) $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} P$.
   - (iii) $\mathbb{Z}_{\ge 0} - B \le_{\mathrm{m}} P$ for every computably enumerable set $B$.
   - (iv) $P$ has a productive function that is recursive.
4. (Creative sets) The following are equivalent.
   - (i) $A$ is creative.
   - (ii) $A$ is many-one complete.
   - (iii) $A \equiv_{\mathrm{m}} \mathrm{K}$.

   Hence any two creative sets are many-one equivalent.
:::

## 직관

창조적이라는 것은 여집합을 모으려는 시도마다 빠진 수를 짚어 준다는 뜻이고, 다대일로 완전하다는 것은 모든 계산 가능 열거 집합의 물음을 받아 준다는 뜻입니다. 앞의 것은 한 집합 안의 이야기이고 뒤의 것은 다른 모든 집합과의 관계입니다. 두 성질이 같다는 것이 이 정리입니다.

완전하면 창조적이라는 쪽은 옮겨 적기입니다. $\mathrm{K}$의 여집합은 생산적이고, 생산성은 환원을 따라 올라갑니다. 어려운 쪽은 생산 함수 $p$ 하나만 가지고 아무 계산 가능 열거 집합 $B$의 물음에 답하게 만드는 일입니다.

방법은 $p$에게 함정을 놓는 것입니다. 수 $z$마다 집합을 하나 만들어 그 이름표 $\nu(z)$를 $p$에게 건넵니다. $z \notin B$이면 이 집합은 비어 있습니다. 빈 집합은 $P$에 들어 있으므로 $p$는 정직하게 $P$의 원소를 냅니다. $z \in B$이면 이 집합은 $p$가 내놓을 바로 그 답 하나만 담고 있습니다. 답이 $P$의 원소라면 집합이 $P$에 들어 있는 것이 되고, 그러면 $p$는 그 집합에 없는 수를 냈어야 하는데 답은 그 집합의 원소입니다. 그래서 답은 $P$ 밖의 수일 수밖에 없습니다. $p$의 답이 $P$에 드는지 아닌지로 $z$가 $B$에 드는지를 읽어 낼 수 있습니다.

집합 안에 "나의 이름표를 $p$에 넣었을 때의 값"을 적어야 하므로 집합이 자기 이름표를 알아야 합니다. 이 일을 매개변수가 있는 고정점 정리가 해 줍니다.

## 증명

:::idea
(2)에서는 $z \in B$일 때 자기 표기를 $p$에 넣은 값 하나만 정의역으로 갖는 표기 $\nu(z)$를 고정점 정리로 얻는다. 나머지는 생산성이 환원을 따라 옮겨 간다는 것이다.
:::

:::hint
$z \in B$일 때 $\operatorname{dmn}(\nu(z)) = \{p(\nu(z))\}$라 하자. $p(\nu(z)) \in P$이면 무엇이 어긋나는가?
:::

:::hint
$p(\nu(z))$가 정의되지 않는다면 $\operatorname{dmn}(\nu(z))$는 무엇이고, 생산 함수의 정의는 무엇을 말하는가?
:::

:::hint
"$z$의 증인을 찾는 것"과 "$p(e)$의 계산 기록을 찾는 것"은 수 하나의 왼쪽 성분과 오른쪽 성분으로 묶을 수 있다.
:::

:::proof
**(1)** 생산적 집합의 (2)에 의해 값이 $e$인 재귀 함수는 $\mathbb{Z}_{\ge 0} - \mathrm{K}$의 생산 함수이다. 생산적 집합의 (3)을 이 생산 함수와 $f$, $r$에 쓰면 된다.

**(2)** $R_B(z, t)$가 $2$자리 재귀 관계이고 $B = \{z : \exists t\, R_B(z, t)\}$라 하자. $\mathrm{T}_1$, $\mathrm{U}$를 [[kleene-t-predicate|클리니의 T 관계]]의 것, $\operatorname{left}$, $\operatorname{right}$, $\operatorname{pair}$를 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이라 하자. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $p = \llbracket d \rrbracket_1$인 수 $d$가 있다. $4$자리 관계 $R(z, e, x, y)$를 다음 셋이 모두 참인 것으로 정한다.
$$
\begin{gathered}
R_B(z, \operatorname{left}(y)), \\
\mathrm{T}_1(d, e, \operatorname{right}(y)), \\
\mathrm{U}(\operatorname{right}(y)) = x
\end{gathered}
$$
클리니의 T 관계의 (1)과 짝짓기의 (4)에 의해 $\mathrm{T}_1$은 원시 재귀 관계이고 $\mathrm{U}$, $\operatorname{left}$, $\operatorname{right}$는 원시 재귀 함수이므로, [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)과 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (2), (3)에 의해 $R$은 재귀 관계이다. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (2)를 $m = 1$로 쓰면 $1$자리 원시 재귀 함수 $\nu$가 있어 모든 수 $z$에서
$$
\begin{aligned}
&\operatorname{dmn}(\nu(z)) \\
&\quad = \{x : \exists y\, R(z, \nu(z), x, y)\}
\end{aligned}
$$
이다.

이 집합을 읽는다. $R(z, \nu(z), x, y)$인 $y$가 있으면 $z \in B$이고, 클리니 표준형 정리의 (1)에 의해 $p$가 $\langle \nu(z) \rangle$에서 정의되며 $x = p(\nu(z))$이다. 거꾸로 $z \in B$이고 $p$가 $\langle \nu(z) \rangle$에서 정의되며 $x = p(\nu(z))$이면, $R_B(z, t)$인 $t$와 $\mathrm{T}_1(d, \nu(z), s)$인 $s$가 있고 $\mathrm{U}(s) = x$이므로, 짝짓기의 (2)에 의해 $y = \operatorname{pair}(t, s)$에서 $R(z, \nu(z), x, y)$이다. 따라서
- (가) $z \in B$이고 $p$가 $\langle \nu(z) \rangle$에서 정의되면 $\operatorname{dmn}(\nu(z)) = \{p(\nu(z))\}$이다.
- (나) $z \notin B$이거나 $p$가 $\langle \nu(z) \rangle$에서 정의되지 않으면 $\operatorname{dmn}(\nu(z)) = \emptyset$이다.

$p$가 $\langle \nu(z) \rangle$에서 정의되지 않는 $z$가 있다고 하자. (나)에 의해 $\operatorname{dmn}(\nu(z)) = \emptyset \subseteq P$이므로, 생산 함수의 정의에 의해 $p$는 $\langle \nu(z) \rangle$에서 정의된다. 모순이다. 그러므로 $p$는 모든 $\langle \nu(z) \rangle$에서 정의되고, (가)와 (나)는 진술의 두 경우가 된다.

$\nu$는 부분 재귀 함수와 재귀 함수의 (4)에 의해 재귀 함수이고, $\rho$는 $p$와 $\nu$의 합성이므로 그 (1)에 의해 부분 재귀 함수이다. $\rho$는 전역이므로 재귀 함수이다.

$z \notin B$이면 $\operatorname{dmn}(\nu(z)) = \emptyset \subseteq P$이므로 $\rho(z) = p(\nu(z)) \in P$이다. $z \in B$이면 $\operatorname{dmn}(\nu(z)) = \{\rho(z)\}$이다. 이때 $\rho(z) \in P$라면 $\operatorname{dmn}(\nu(z)) \subseteq P$이므로 $\rho(z) = p(\nu(z)) \notin \operatorname{dmn}(\nu(z)) = \{\rho(z)\}$가 되어 모순이다. 따라서 $\rho(z) \notin P$이다. 곧 $z \in \mathbb{Z}_{\ge 0} - B$인 것은 정확히 $\rho(z) \in P$일 때이다.

**(3)** (i)이면 (2)에 의해 (iii)이다. $\mathrm{K}$는 정지 문제의 (1)에 의해 계산 가능 열거 집합이므로 (iii)이면 (ii)이다. (ii)이면 환원하는 함수 $f$를 잡고, 수가 정하는 부분함수의 정의역의 (5)의 (iv)가 주는 원시 재귀 함수 $r$로 (1)을 쓰면 (iv)이다. 재귀 함수는 부분 재귀 함수이므로 (iv)이면 (i)이다.

**(4)** (i)이라 하자. $A$는 계산 가능 열거 집합이고 $\mathbb{Z}_{\ge 0} - A$는 생산적이다. $B$가 계산 가능 열거 집합이면 (3)에 의해 $\mathbb{Z}_{\ge 0} - B \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$이고, 다대일 환원의 (2)에 의해 $B \le_{\mathrm{m}} A$이다. 따라서 (ii)이다. (ii)이면 $\mathrm{K} \le_{\mathrm{m}} A$이고 $A$는 계산 가능 열거 집합이다. 창조적 집합의 (1)에 의해 $\mathrm{K}$는 창조적이므로 그 (3)에 의해 $A$도 창조적이다. (ii)와 (iii)이 같다는 것은 다대일 동치와 두 집합의 결합의 (2)이고, 마지막 문장은 (iii)과 그 (1)에서 나온다.
:::

## 예시와 반례

:::example[정지 집합의 여집합에 (2)를 쓰면]
$P = \mathbb{Z}_{\ge 0} - \mathrm{K}$이고 $p(e) = e$이면 $\rho = \nu$이고, $z \in B$이면 $\operatorname{dmn}(\nu(z)) = \{\nu(z)\}$, 아니면 $\operatorname{dmn}(\nu(z)) = \emptyset$입니다. $z \in B$이면 $\nu(z)$는 자기 정의역에 드는 수이므로 $\mathrm{K}$에 들고, $z \notin B$이면 들지 않습니다. $B$를 $\mathrm{K}$로 환원하는 함수를 자기 표기를 써서 얻은 것입니다.
:::

:::example[양 끝의 B]
$B = \emptyset$이면 모든 $z$에서 $\operatorname{dmn}(\nu(z)) = \emptyset$이고 $\rho(z) \in P$입니다. $B = \mathbb{Z}_{\ge 0}$이면 모든 $z$에서 $\operatorname{dmn}(\nu(z)) = \{\rho(z)\}$이고 $\rho(z) \notin P$입니다. 뒤의 경우는 $P \ne \mathbb{Z}_{\ge 0}$이어야 가능한데, [[productive-set|생산적 집합]]의 (1)에 의해 생산적 집합의 여집합은 무한집합이므로 어긋나지 않습니다.
:::

:::example[로빈슨 산술의 정리 전체]
[[theorems-of-q-are-many-one-complete|𝖰 의 정리 전체는 다대일로 완전하다]]에 의해 로빈슨 산술 $\mathsf{Q}$의 정리의 괴델 수 전체 $\Theta_{\mathsf{Q}}$는 다대일로 완전하므로 창조적입니다. 그러므로 재귀 함수 $q$가 있어, $\Theta_{\mathsf{Q}}$와 서로소인 $\operatorname{dmn}(e)$마다 $q(e)$는 $\Theta_{\mathsf{Q}}$에도 $\operatorname{dmn}(e)$에도 들지 않습니다. 도출되지 않는 문장의 괴델 수를 아무리 잘 모아도, 모으는 방법을 적은 수 $e$에서 빠진 수를 계산할 수 있습니다.
:::

:::counterexample[K 가 환원되지만 창조적이지 않은 집합]
$A = \operatorname{join}(\mathrm{K}, \mathbb{Z}_{\ge 0} - \mathrm{K})$라 합시다. [[many-one-equivalence-and-join|다대일 동치와 두 집합의 결합]]의 (3)에 의해 $\mathrm{K} \le_{\mathrm{m}} A$이고, [[many-one-reduction|다대일 환원]]의 (2)에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K} \le_{\mathrm{m}} \mathbb{Z}_{\ge 0} - A$이므로 이 정리의 (3)에 의해 $\mathbb{Z}_{\ge 0} - A$는 생산적입니다. 그러나 같은 항목의 (5)에 의해 $A$는 계산 가능 열거 집합이 아니므로 창조적이지 않습니다. (4)에서 창조적이라는 말 속의 "계산 가능 열거 집합"은 뺄 수 없습니다.
:::

## 확인 질문

:::check[(2)에서 자기 표기를 쓰지 않고 ν(z) 를 만들려 하면 어디서 막히는가?]
$z \in B$일 때 정의역이 원소 하나인 집합 $\{c\}$인 표기는 고정점 정리 없이 만들 수 있습니다. 그러나 모순을 얻으려면 $c$가 바로 그 표기를 $p$에 넣은 값이어야 합니다. $c$를 먼저 정하면 표기가 정해지고, 그 표기를 $p$에 넣은 값은 $c$와 다를 수 있습니다. $\operatorname{dmn}(\nu(z)) = \{c\}$이고 $c \in P$이면 $p$는 $c$가 아닌 $P$의 원소를 내므로 $z \in B$인데도 값이 $P$에 듭니다. $c \notin P$이면 $\operatorname{dmn}(\nu(z))$가 $P$에 들지 않아 $p$의 값에 아무 보장이 없습니다.
:::

:::check[P 가 생산적이면 단사인 생산 함수가 있다는 것까지 이 정리의 진술에서 나오는가?]
나오지 않습니다. (3)의 (iv)는 재귀 함수인 생산 함수가 있다는 것까지입니다. (1)이 주는 함수의 값은 $f(r(e))$인데 $f$가 서로 다른 수를 같은 수로 보낼 수 있습니다. [[productive-set-has-infinite-ce-subset|생산적 집합의 무한 계산 가능 열거 부분집합]]의 (2)에서 $b_n$이 서로 다른 것은 생산 함수가 단사여서가 아니라, 앞의 값들을 품은 집합을 다시 넣기 때문입니다.
:::
