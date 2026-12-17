---
written_by: Claude
status: reviewed
sources:
  - ref: open-logic-project-text
    loc: "Reducibility 절, Proposition prop:reduce 의 1, content/computability/computability-theory/prop-reduce.tex:35–41 — 문제 '재귀 함수에 의한 역상'의 1과 같은 발상(출처는 다대일 환원 A ≤_m B 와 계산 가능 열거 집합 B 로 진술하고, 이 문제는 재귀 함수 f 에 의한 역상으로 진술한다)"
added: 2026-12-17
---

:::exercise[합성수를 늘어놓는 원시 재귀 함수]
$2 \le y < x$이고 $y \mid x$인 $\langle x, y \rangle$ 전체인 $2$자리 관계를 $R$이라 하고, $A = \{x : \exists y\, R(x, y)\}$로 둔다. $A$는 $4$ 이상인 합성수 전체, 곧 $2$ 이상인 두 정수의 곱으로 쓰이는 수 전체이고 그 최소 원소는 $4$이다. [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (3)처럼, 수 $z$마다 $R(\operatorname{left}(z), \operatorname{right}(z))$이면 $f(z) = \operatorname{left}(z)$이고 아니면 $f(z) = 4$인 $1$자리 함수를 $f$라 하자. $\operatorname{left}$, $\operatorname{right}$, $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다.

1. $R$이 원시 재귀 관계임을 보여라.
2. $f(447)$과 $f(448)$을 구하라.
3. $f(z) = 6$인 가장 작은 수 $z$를 구하라.
4. $f(z) = 15$인 수 $z$를 모두 구하라. $f(z) = 4$인 수 $z$는 몇 개인가?
:::

:::solution
1. [[division-and-primes-are-primitive-recursive|나누어떨어짐, 몫과 나머지, 소수는 원시 재귀이다]]의 (1)에 의해 $y \mid x$인 $\langle y, x \rangle$ 전체는 원시 재귀 관계이고, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)으로 두 인자의 자리를 바꾸면($g_1 = \operatorname{Proj}^2_2$, $g_2 = \operatorname{Proj}^2_1$) $y \mid x$인 $\langle x, y \rangle$ 전체도 원시 재귀이다. 원시 재귀 관계의 (1)과 (3)에 의해 $2 \le y$인 것(상수함수 $\operatorname{Const}^2_2$와 $\operatorname{Proj}^2_2$를 넣는다)과 $y < x$인 것도 원시 재귀이고, 원시 재귀 관계의 (2)에 의해 이 셋의 교집합 $R$은 원시 재귀이다.

2. 짝짓기의 (1)에 의해 $\operatorname{pair}(a, b) = 2^a(2b + 1) - 1$이다. $447 + 1 = 448 = 2^6 \cdot 7$이므로 $447 = \operatorname{pair}(6, 3)$이고, 짝짓기의 (2)에 의해 $\operatorname{left}(447) = 6$, $\operatorname{right}(447) = 3$이다. $2 \le 3 < 6$이고 $3 \mid 6$이므로 $R(6, 3)$이고 $f(447) = 6$이다. $448 + 1 = 449$는 홀수이므로 $449 = 2^0(2 \cdot 224 + 1)$, 곧 $448 = \operatorname{pair}(0, 224)$이다. $R(0, 224)$가 아니므로($224 < 0$이 아니다) $f(448) = 4$이다.

3. $6 \ne 4$이므로 $f(z) = 6$인 것은 정확히 $\operatorname{left}(z) = 6$이고 $R(6, \operatorname{right}(z))$일 때이다. $R(6, b)$인 $b$는 $2 \le b < 6$이고 $b \mid 6$인 $b$, 곧 $2$와 $3$이다. 그래서 $f(z) = 6$인 $z$는 정확히 $\operatorname{pair}(6, 2) = 2^6 \cdot 5 - 1 = 319$와 $\operatorname{pair}(6, 3) = 447$이고, 가장 작은 것은 $319$이다.

4. 3과 같이 $f(z) = 15$인 것은 정확히 $z = \operatorname{pair}(15, b)$이고 $b \in \{3, 5\}$일 때이다. 그래서 그런 $z$는
   $$
   \begin{aligned}
   \operatorname{pair}(15, 3) &= 2^{15} \cdot 7 - 1 \\
   &= 229375, \\
   \operatorname{pair}(15, 5) &= 2^{15} \cdot 11 - 1 \\
   &= 360447
   \end{aligned}
   $$
   의 둘이다. 한편 $\operatorname{left}(z) = 0$이면 $R(0, \operatorname{right}(z))$가 아니므로 $f(z) = 4$이다. 짝짓기의 (2)에 의해 모든 $b$에서 $z = \operatorname{pair}(0, b) = 2b$가 그런 수이므로, $f(z) = 4$인 $z$는 무한히 많다. 늘어놓는 함수는 $A$의 원소를 여러 번 내고, 최소 원소 $4$는 무한히 여러 번 낸다.
:::

:::exercise[증가하는 재귀 함수의 값 전체]
$f$가 $1$자리 재귀 함수이고 모든 수 $y$에서 $f(y) < f(y + 1)$이라 하자. $A = \{f(y) : y \in \mathbb{Z}_{\ge 0}\}$로 둔다.

1. 모든 수 $y$에서 $y \le f(y)$임을 보여라.
2. $A$가 결정가능 집합임을 보여라.
3. 정지 집합 $\mathrm{K}$는 공집합이 아닌 계산 가능 열거 집합이고 어떤 $1$자리 원시 재귀 함수의 값 전체이다. 그런데 $\mathrm{K}$는 모든 $y$에서 $g(y) < g(y + 1)$인 어떤 $1$자리 재귀 함수 $g$의 값 전체도 아님을 보여라.
:::

:::solution
1. $y$에 대한 귀납이다. $0 \le f(0)$이다. $y \le f(y)$이면 $f(y) < f(y + 1)$이므로 $y + 1 \le f(y) + 1 \le f(y + 1)$이다.

2. $2$자리 관계 $G$를 $f(y) = x$인 $\langle x, y \rangle$ 전체로 두자. 같음은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1)에 의해 원시 재귀이므로 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이고, $g_1 = \operatorname{Comp}_2(f, \operatorname{Proj}^2_2)$, $g_2 = \operatorname{Proj}^2_1$은 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해 재귀 함수이므로, 재귀 관계와 결정가능 집합의 (3)에 의해 $G$는 재귀 관계이다.

   $x \in A$이면 $f(y) = x$인 $y$가 있고, 1에 의해 $y \le f(y) = x$이다. 그래서 $x \in A$인 것은 정확히 $\exists y \le x\, G(x, y)$일 때이다. 재귀 관계와 결정가능 집합의 (6)의 마지막 문장을 한계 함수 $b = \operatorname{Proj}^1_1$로 쓰면 이것이 참인 $\langle x \rangle$ 전체는 재귀 관계이고, 같은 (7)에 의해 $A$는 결정가능 집합이다.

3. [[halting-problem|정지 문제]]의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이고, (2)에 의해 결정가능 집합이 아니다. $\chi_\emptyset = \operatorname{Const}^1_0$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)과 부분 재귀 함수와 재귀 함수의 (4)에 의해 재귀 함수이므로 $\emptyset$은 결정가능 집합이고, 그래서 $\mathrm{K} \ne \emptyset$이다. 또 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 (1)의 (iv)에 의해 $\mathrm{K}$는 어떤 $1$자리 원시 재귀 함수의 값 전체이다. $\mathrm{K}$가 모든 $y$에서 $g(y) < g(y + 1)$인 $1$자리 재귀 함수 $g$의 값 전체라면, 2를 $g$에 써서 $\mathrm{K}$가 결정가능 집합이 되어 정지 문제의 (2)와 어긋난다.
:::

:::exercise[재귀 함수에 의한 역상]
1. $B \subseteq \mathbb{Z}_{\ge 0}$가 계산 가능 열거 집합이고 $f$가 $1$자리 재귀 함수이면 $\{x : f(x) \in B\}$가 계산 가능 열거 집합임을 보여라.
2. 모든 수 $x$에서 "$x \notin \mathrm{K}$인 것은 정확히 $f(x) \in \mathrm{K}$일 때"인 $1$자리 재귀 함수 $f$는 없음을 보여라. $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.
:::

:::solution
1. [[computably-enumerable-set|계산 가능 열거 집합]]의 정의에 의해 $B = \{y : \exists z\, R(y, z)\}$인 $2$자리 재귀 관계 $R$이 있다. $g_1 = \operatorname{Comp}_2(f, \operatorname{Proj}^2_1)$과 $g_2 = \operatorname{Proj}^2_2$는 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (5)에 의해 $2$자리 재귀 함수이므로, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 $R(f(x), z)$인 $\langle x, z \rangle$ 전체인 $2$자리 관계 $R'$은 재귀 관계이다. $f(x) \in B$인 것은 정확히 $R(f(x), z)$인 $z$가 있을 때, 곧 $R'(x, z)$인 $z$가 있을 때이므로 $\{x : f(x) \in B\} = \{x : \exists z\, R'(x, z)\}$는 계산 가능 열거 집합이다.

2. 그런 $f$가 있다고 하자. 그러면 $\mathbb{Z}_{\ge 0} - \mathrm{K} = \{x : f(x) \in \mathrm{K}\}$이다. 정지 문제의 (1)에 의해 $\mathrm{K}$는 계산 가능 열거 집합이므로, 1에 의해 $\mathbb{Z}_{\ge 0} - \mathrm{K}$는 계산 가능 열거 집합이다. 이것은 [[complement-of-halting-set-not-ce|정지 집합의 여집합은 계산 가능 열거 집합이 아니다]]의 (2)와 어긋난다.
:::

:::exercise[자기 자신에서 값이 0인 수]
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이다. $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의되고 $\llbracket e \rrbracket_1(e) = 0$인 수 $e$ 전체를 $Z$라 하자.

1. $Z$가 계산 가능 열거 집합임을 보여라.
2. $Z$가 결정가능 집합이 아님을 보여라.
3. $\mathbb{Z}_{\ge 0} - Z$는 계산 가능 열거 집합인가?
:::

:::solution
1. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀인 $3$자리 관계이고 $\mathrm{U}$는 원시 재귀 함수이다. [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $\mathrm{T}_1(e, e, s)$인 $\langle e, s \rangle$ 전체($g_1 = g_2 = \operatorname{Proj}^2_1$, $g_3 = \operatorname{Proj}^2_2$)와 $\mathrm{U}(s) = 0$인 $\langle e, s \rangle$ 전체는 원시 재귀 관계이고, 같은 (2)에 의해 그 교집합
   $$
   S = \{\langle e, s \rangle : \mathrm{T}_1(e, e, s),\ \mathrm{U}(s) = 0\}
   $$
   도 원시 재귀이다. 클리니 표준형 정리의 (1)에 의해 $\llbracket e \rrbracket_1$이 $\langle e \rangle$에서 정의되는 것은 정확히 $\mathrm{T}_1(e, e, s)$인 $s$가 있을 때이고, 그때 그런 모든 $s$에서 $\mathrm{U}(s) = \llbracket e \rrbracket_1(e)$이다. 그래서 $e \in Z$인 것은 정확히 $S(e, s)$인 $s$가 있을 때이고, $Z = \{e : \exists s\, S(e, s)\}$이다. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 $S$는 재귀 관계이므로 $Z$는 계산 가능 열거 집합이다.

2. $Z$가 결정가능 집합이라 하자. 그러면 특성함수 $\chi_Z$는 $1$자리 재귀 함수이고, 클리니 표준형 정리의 (3)에 의해 $\llbracket e_0 \rrbracket_1 = \chi_Z$인 수 $e_0$이 있다. $\chi_Z$는 모든 수에서 정의되므로 $\llbracket e_0 \rrbracket_1$은 $\langle e_0 \rangle$에서 정의된다. 그러면 $e_0 \in Z$인 것은 정확히 $\llbracket e_0 \rrbracket_1(e_0) = \chi_Z(e_0) = 0$일 때, 곧 $e_0 \notin Z$일 때이다. 이것은 모순이므로 $Z$는 결정가능 집합이 아니다.

3. 아니다. $\mathbb{Z}_{\ge 0} - Z$가 계산 가능 열거 집합이면 1과 [[decidable-iff-set-and-complement-ce|결정가능 집합은 그 집합과 여집합이 계산 가능 열거 집합인 집합이다]]의 (1)에 의해 $Z$가 결정가능 집합이 되어 2와 어긋난다.
:::

:::exercise[라이스 정리로 가르는 두 집합]
$\llbracket e \rrbracket_1$은 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 것이고, $1$자리 부분함수의 정의역에 드는 수 전체는 [[ce-sets-equivalent-definitions|계산 가능 열거 집합의 동치인 정의]]의 것이다. 다음 두 집합이 결정가능 집합이 아님을 보여라.

1. $\llbracket e \rrbracket_1$의 정의역에 드는 수 전체가 유한집합인 수 $e$ 전체 $F$
2. $e_0$이 고정된 수일 때 $\llbracket e \rrbracket_1 = \llbracket e_0 \rrbracket_1$인 수 $e$ 전체 $E_{e_0}$
:::

:::solution
[[rice-theorem|라이스 정리]]의 (1)을 쓴다. 클리니 표준형 정리의 (1)에 의해 모든 $\llbracket e \rrbracket_1$은 $1$자리 부분 재귀 함수이다. 또 $1$자리 함수 $\operatorname{Const}^1_0$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이고 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 부분 재귀 함수이며, 모든 수에서 정의되므로 정의역에 드는 수 전체가 $\mathbb{Z}_{\ge 0}$, 곧 무한집합이다. 한편 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (4)에 의해 $\operatorname{den}(e_1) = \emptyset$인 $1$자리 표기 $e_1$이 있고, 클리니 표준형 정리의 (2)에 의해 $\llbracket e_1 \rrbracket_1 = \emptyset$이다. 그 정의역에 드는 수 전체는 $\emptyset$이다.

1. 정의역에 드는 수 전체가 유한집합인 $1$자리 부분 재귀 함수 전체를 $C$라 하면 $F = A_C$이다. $\llbracket e_1 \rrbracket_1 = \emptyset \in C$이므로 $C \ne \emptyset$이고, $\operatorname{Const}^1_0 \notin C$이므로 $C$는 $1$자리 부분 재귀 함수 전체가 아니다. 라이스 정리의 (1)에 의해 $F$는 결정가능 집합이 아니다.

2. $C = \{\llbracket e_0 \rrbracket_1\}$로 두면 $E_{e_0} = A_C$이고 $C \ne \emptyset$이다. $\emptyset$과 $\operatorname{Const}^1_0$은 서로 다른 $1$자리 부분 재귀 함수이므로 둘 가운데 적어도 하나는 $\llbracket e_0 \rrbracket_1$과 달라 $C$에 들지 않는다. 그래서 $C$는 $1$자리 부분 재귀 함수 전체가 아니고, 라이스 정리의 (1)에 의해 $E_{e_0}$는 결정가능 집합이 아니다. 특히 "두 수가 같은 부분함수를 정하는가"를 판정하는 재귀 함수는 없다. 그런 판정이 있으면 $e_0$을 고정해 $E_{e_0}$의 특성함수를 얻기 때문이다.
:::

:::exercise[정지 집합을 단계로 자르기]
수 $s$마다 $\exists t \le s\, \mathrm{T}_1(e, e, t)$인 수 $e$ 전체를 $\mathrm{K}_s$라 하자. $\mathrm{T}_1$은 [[kleene-t-predicate|클리니의 T 관계]]의 것이고, $\mathrm{K}$는 [[halting-problem|정지 문제]]의 정지 집합이다.

1. $e \in \mathrm{K}_s$인 $\langle e, s \rangle$ 전체가 원시 재귀인 $2$자리 관계임을 보이고, 모든 $s$에서 $\mathrm{K}_s$가 결정가능 집합임을 보여라.
2. 모든 $s$에서 $\mathrm{K}_s \subseteq \mathrm{K}_{s+1}$이고, $\mathrm{K}$는 모든 $\mathrm{K}_s$의 합집합임을 보여라.
3. [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (2)에 의해 결정가능 집합 두 개의 합집합은 결정가능 집합이다. 결정가능 집합의 증가하는 열의 합집합은 어떤가?
:::

:::solution
1. [[kleene-t-predicate|클리니의 T 관계]]의 (1)에 의해 $\mathrm{T}_1$은 원시 재귀이고, [[primitive-recursive-relation|원시 재귀 관계]]의 (3)에 의해 $\mathrm{T}_1(e, e, t)$인 $\langle e, t \rangle$ 전체도 원시 재귀이다. 원시 재귀 관계의 (4)의 (iii)에 의해 $\exists t \le s\, \mathrm{T}_1(e, e, t)$인 $\langle e, s \rangle$ 전체는 원시 재귀인 $2$자리 관계이다. $s$를 고정하면, 원시 재귀 관계의 (3)으로 둘째 자리에 $\operatorname{Const}^1_s$를 넣어 $\{\langle e \rangle : e \in \mathrm{K}_s\}$가 원시 재귀이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1), (7)에 의해 $\mathrm{K}_s$는 결정가능 집합이다.

2. $t \le s$이면 $t \le s + 1$이므로 $\mathrm{K}_s \subseteq \mathrm{K}_{s+1}$이다. [[halting-problem|정지 문제]]의 (1)에 의해 $e \in \mathrm{K}$인 것은 정확히 $\mathrm{T}_1(e, e, t)$인 $t$가 있을 때이다. 그런 $t$가 있으면 $s = t$에서 $e \in \mathrm{K}_s$이고, 거꾸로 어떤 $s$에서 $e \in \mathrm{K}_s$이면 그런 $t$가 있다. 그래서 $\mathrm{K}$는 $\mathrm{K}_s$ 전체의 합집합이다.

3. 결정가능 집합이 아닐 수 있다. 1, 2에 의해 $\mathrm{K}_0 \subseteq \mathrm{K}_1 \subseteq \cdots$은 결정가능 집합의 증가하는 열이고, 1에서 본 것처럼 "$e \in \mathrm{K}_s$인가"는 $e$와 $s$를 함께 넣는 하나의 원시 재귀 관계로 판정된다. 그런데도 그 합집합 $\mathrm{K}$는 정지 문제의 (2)에 의해 결정가능 집합이 아니다. 각 단계의 판정이 있어도, $e$가 언젠가 들어오는지는 어느 단계까지 보면 되는지 알려 주지 않는다. 이 합집합이 계산 가능 열거 집합이라는 것은 정지 문제의 (1)과 같은 것이다.
:::
