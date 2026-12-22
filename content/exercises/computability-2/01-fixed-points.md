---
written_by: Claude
status: reviewed
sources:
  - ref: sep-recursive-functions
    loc: "3.4절 The Recursion Theorem, Corollary 3.2 뒤의 예 — 문제 '자기 표기에서 입력을 뺀 값'의 1과 같은 발상(출처는 φ_n(x) = x + n 인 n 을 든다)"
added: 2026-12-22
---

:::exercise[수마다 정한 정의역 읽기]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다.

1. 모든 수 $a$에서 $\operatorname{dmn}(\sigma(a)) = \{x : \exists y\, (x \cdot y = a)\}$인 $1$자리 원시 재귀 함수 $\sigma$가 있음을 보이고, $\operatorname{dmn}(\sigma(12))$와 $\operatorname{dmn}(\sigma(0))$을 구하라.
2. 같은 항목의 (5)의 (ii)의 함수를 $v$라 하자. $\operatorname{dmn}(v(\sigma(12), \sigma(18)))$을 구하라. 모든 수 $a$에서 $\operatorname{dmn}(v(\sigma(a), \sigma(0))) = \operatorname{dmn}(\sigma(a))$임을 보여라.
3. $f(x) = x \cdot x$에 대해 같은 항목의 (5)의 (iv)가 주는 함수를 $r$이라 하자. $\operatorname{dmn}(r(\sigma(72)))$를 구하라.
4. $\operatorname{dmn}(\sigma(a))$가 유한집합인 수 $a$를 모두 구하라.
:::

:::solution
1. "$x \cdot y = a$"인 $\langle a, x, y \rangle$ 전체 $R$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (2)와 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (3)에 의해 원시 재귀 관계이고, [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. 수가 정하는 부분함수의 정의역의 (4)를 $m = 1$로 쓰면 $\sigma$를 얻는다.

   $x \cdot y = 12$인 수 $y$가 있는 $x$는 $12$의 약수이므로 $\operatorname{dmn}(\sigma(12)) = \{1, 2, 3, 4, 6, 12\}$이다. $a = 0$이면 모든 $x$에서 $x \cdot 0 = 0$이므로 $\operatorname{dmn}(\sigma(0)) = \mathbb{Z}_{\ge 0}$이다.

2. $18$의 약수는 $1, 2, 3, 6, 9, 18$이므로
   $$
   \begin{aligned}
   &\operatorname{dmn}(v(\sigma(12), \sigma(18))) \\
   &= \operatorname{dmn}(\sigma(12)) \\
   &\quad \cap \operatorname{dmn}(\sigma(18)) \\
   &= \{1, 2, 3, 6\}
   \end{aligned}
   $$
   이다. 또 $\operatorname{dmn}(\sigma(0)) = \mathbb{Z}_{\ge 0}$이므로 $\operatorname{dmn}(v(\sigma(a), \sigma(0))) = \operatorname{dmn}(\sigma(a)) \cap \mathbb{Z}_{\ge 0} = \operatorname{dmn}(\sigma(a))$이다.

3. $x \in \operatorname{dmn}(r(\sigma(72)))$인 것은 정확히 $x^2 \in \operatorname{dmn}(\sigma(72))$, 곧 $x^2 \cdot y = 72$인 수 $y$가 있을 때이다. $72 = 2^3 \cdot 3^2$이다. $x \ge 9$이면 $x^2 \ge 81 > 72$이고 $x = 0$이면 $0 \ne 72$이므로 $1 \le x \le 8$만 보면 된다. $1, 4, 9, 36$은 $72$의 약수이고 $16, 25, 49, 64$는 아니다. 따라서 $\operatorname{dmn}(r(\sigma(72))) = \{1, 2, 3, 6\}$이다.

4. $a \ge 1$이고 $x \cdot y = a$이면 $y \ge 1$이므로 $x \le x \cdot y = a$이다. 그래서 $\operatorname{dmn}(\sigma(a))$는 $\{1, \dots, a\}$의 부분집합이고($x = 0$이면 곱이 $0$이다), [[finite-set|유한집합과 원소의 개수]]의 (F2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $a = 0$이면 $\operatorname{dmn}(\sigma(0)) = \mathbb{Z}_{\ge 0}$이고, 이것은 유한집합이 아니다. 원소를 $n$개 갖는다면 원소를 $n + 1$개 갖는 부분집합 $\{1, \dots, n + 1\}$이 유한집합의 부분집합의 1과 어긋나기 때문이다. 구하는 $a$는 $1$ 이상인 수 전체이다.
:::

:::exercise[자기 표기에서 입력을 뺀 값]
$\mathbin{\dot{-}}$은 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (5)의 잘린 뺄셈이다. 수 $e$가 "모든 수 $y$에서 $\llbracket e \rrbracket_1(y) = e \mathbin{\dot{-}} y$"를 만족할 때 $e$를 이 문제에서만 좋은 수라 하자.

1. 좋은 수인 $1$자리 표기가 있음을 보여라.
2. $e$가 좋은 수일 때 $\llbracket e \rrbracket_1(y) > 0$인 수 $y$는 정확히 $e$개임을 보이고, $\llbracket e \rrbracket_1(e)$를 구하라. $e < e'$이 둘 다 좋은 수이면 $\llbracket e \rrbracket_1 \ne \llbracket e' \rrbracket_1$임을 보여라.
3. 모든 수 $N$에서 $N$보다 큰 좋은 수가 있음을 보여라.
:::

:::solution
1. $g(x, y) = x \mathbin{\dot{-}} y$는 덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다의 (5)에 의해 원시 재귀 함수이고, [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4)에 의해 전역인 부분 재귀 함수이다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (1)을 $n = 1$로 쓰면, 모든 $y$에서 $\llbracket e \rrbracket_1(y) = g(e, y) = e \mathbin{\dot{-}} y$인 $1$자리 표기 $e$가 있다.

2. 잘린 뺄셈의 (5)에 의해 $e \mathbin{\dot{-}} y = 0$인 것은 정확히 $e \le y$일 때이다. 그래서 값이 $0$보다 큰 $y$는 $0, 1, \dots, e - 1$의 $e$개이고, $\llbracket e \rrbracket_1(e) = 0$이다. $e < e'$이 둘 다 좋은 수이면 $\llbracket e' \rrbracket_1(e) = e' \mathbin{\dot{-}} e = e' - e > 0 = \llbracket e \rrbracket_1(e)$이므로 두 부분함수는 다르다.

3. [[s-m-n-theorem|s-m-n 정리]]의 (5)를 $m = n = 1$로 $g$에 쓰면, 모든 $x$, $y$에서 $\llbracket \sigma(x) \rrbracket_1(y) = x \mathbin{\dot{-}} y$인 $1$자리 원시 재귀 함수 $\sigma$가 있다. $\sigma$는 재귀 함수이므로 클리니의 고정점 정리의 (4)에 의해 $N < e$이고 $\llbracket e \rrbracket_1 = \llbracket \sigma(e) \rrbracket_1$인 수 $e$가 있다. 모든 $y$에서 $\llbracket e \rrbracket_1(y) = \llbracket \sigma(e) \rrbracket_1(y) = e \mathbin{\dot{-}} y$이므로 $e$는 좋은 수이다.

   2에 의해 이렇게 얻는 부분함수들은 서로 다르다. 같은 부분함수의 더 큰 표기를 잡는 것만으로는 3을 얻을 수 없다.
:::

:::exercise[서로를 가리키는 두 표기]
1. $h$, $k$가 $3$자리 부분 재귀 함수라 하자. 다음을 만족하는 $1$자리 표기 $d$, $e$가 있음을 보여라. 모든 수 $y$에서 $\llbracket d \rrbracket_1$이 $\langle y \rangle$에서 정의되는 것은 정확히 $h$가 $\langle d, e, y \rangle$에서 정의될 때이고 그때 두 값이 같으며, $\llbracket e \rrbracket_1$이 $\langle y \rangle$에서 정의되는 것은 정확히 $k$가 $\langle d, e, y \rangle$에서 정의될 때이고 그때 두 값이 같다.
2. 모든 $y$에서 $\llbracket d \rrbracket_1(y) = e$이고 $\llbracket e \rrbracket_1(y) = d + 1$인 $1$자리 표기 $d$, $e$가 있음을 보여라. 이런 $d$, $e$는 늘 서로 다름을 보여라.
3. $\operatorname{dmn}(d) = \{e\}$이고 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0} - \{d\}$인 $1$자리 표기 $d$, $e$가 있음을 보이고, $d$와 $e$가 정지 집합 $\mathrm{K}$에 드는지 정하라. $\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이고, $\mathrm{K}$는 [[halting-problem|정지 문제]]의 것이다.
:::

:::solution
1. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (1)을 $m = n = 1$로 $k$에 쓰면 $1$자리 원시 재귀 함수 $\nu$가 있어, 모든 $a$에서 $\nu(a)$는 $1$자리 표기이고 $\llbracket \nu(a) \rrbracket_1$은 $k(a, \nu(a), y)$가 정의되는 $\langle y \rangle$에서만 정의되며 거기서 그 값을 갖는다. $\langle x, y \rangle$에서 값이 $h(x, \nu(x), y)$이고 $h$가 $\langle x, \nu(x), y \rangle$에서 정의될 때만 정의되는 $2$자리 부분함수를 $g$라 하자. $g$는 $h$에 사영과 $\nu$를 넣은 합성이므로 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (4), (5), (1)에 의해 부분 재귀 함수이다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (1)을 $n = 1$로 $g$에 써서 얻은 $1$자리 표기를 $d$라 하고 $e = \nu(d)$로 둔다. $g(d, y)$는 $h(d, e, y)$이므로 $d$는 조건을 만족하고, $\nu$의 성질에 $a = d$를 넣으면 $e$도 조건을 만족한다.

2. $h(x_1, x_2, y) = x_2$와 $k(x_1, x_2, y) = x_1 + 1$은 [[primitive-recursive-function|원시 재귀 함수]]의 (4)에 의해 원시 재귀 함수이므로 부분 재귀 함수이다. 1을 쓰면 $d$, $e$를 얻는다. $d = e$라면 $\llbracket d \rrbracket_1(0) = e = d$이고 $\llbracket e \rrbracket_1(0) = d + 1$인데, 같은 부분함수의 같은 자리에서의 값이므로 $d = d + 1$이 되어 모순이다.

3. $h$를 "$y = x_2$"인 $\langle x_1, x_2, y \rangle$에서만 정의되고 값이 $0$인 부분함수, $k$를 "$y \ne x_1$"인 $\langle x_1, x_2, y \rangle$에서만 정의되고 값이 $0$인 부분함수라 하자. 두 조건은 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)에 의해 원시 재귀 관계이고, 쓰지 않는 자리 $z$를 더한 관계도 그렇다. $h$와 $k$는 그 관계를 $z$에 대해 최소화한 것이므로([[unbounded-minimization|최소화]]의 (3)) 부분 재귀 함수와 재귀 함수의 (6)에 의해 부분 재귀 함수이다. 1을 쓰면 $\operatorname{dmn}(d) = \{e\}$이고 $\operatorname{dmn}(e) = \mathbb{Z}_{\ge 0} - \{d\}$인 $1$자리 표기 $d$, $e$를 얻는다.

   $d = e$라면 $\{e\} = \mathbb{Z}_{\ge 0} - \{e\}$가 되어 모순이므로 $d \ne e$이다. 그래서 $d \notin \operatorname{dmn}(d)$이고 $e \in \operatorname{dmn}(e)$이다. 수가 정하는 부분함수의 정의역의 (3)에 의해 $d \notin \mathrm{K}$이고 $e \in \mathrm{K}$이다.
:::

:::exercise[표기 고정점 전체의 집합]
$f$가 $1$자리 재귀 함수일 때 $F_f = \{e : \llbracket e \rrbracket_1 = \llbracket f(e) \rrbracket_1\}$로 둔다. 곧 $F_f$는 $f$의 표기 고정점 전체이다.

1. 모든 $1$자리 재귀 함수 $f$에서 $F_f$가 무한집합임을 보여라.
2. $f(x) = 24$이면 $F_f$가 결정가능 집합이 아님을 보여라.
3. $F_f = \mathbb{Z}_{\ge 0}$이지만 $f(0) \ne 0$인 $1$자리 원시 재귀 함수 $f$가 있음을 보여라.
:::

:::solution
1. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (4)에 의해 모든 수 $N$에서 $N < e$인 $e \in F_f$가 있다. $F_f$가 원소를 $n$개 갖는 유한집합이라 하자. $e_1 \in F_f$를 잡고 $e_1 < e_2$, …, $e_n < e_{n+1}$인 $F_f$의 원소를 차례로 잡으면(각각 그런 가장 작은 것으로 한다) $\{e_1, \dots, e_{n+1}\}$은 원소를 $n + 1$개 갖는 $F_f$의 부분집합이다. 이것은 [[subset-of-finite-set|유한집합의 부분집합]]의 1과 어긋난다.

2. $24 = \operatorname{code}(1, 1)$은 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (3)에 의해 $\operatorname{Succ}$를 나타내는 $1$자리 표기이므로 $\llbracket 24 \rrbracket_1 = \operatorname{Succ}$이고 $F_f = \{e : \llbracket e \rrbracket_1 = \operatorname{Succ}\}$이다. $\llbracket e \rrbracket_1 = \llbracket e' \rrbracket_1$이면 $e \in F_f$인 것과 $e' \in F_f$인 것이 같다. $24 \in F_f$이고, $0$은 표기가 아니어서 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (2)에 의해 $\llbracket 0 \rrbracket_1 = \emptyset \ne \operatorname{Succ}$이므로 $0 \notin F_f$이다. $F_f$가 결정가능 집합이면 [[rice-theorem-by-fixed-points|고정점 정리로 보는 라이스 정리]]의 (2)에 의해 $F_f$는 $\emptyset$이거나 $\mathbb{Z}_{\ge 0}$이어야 하므로 모순이다.

3. [[universal-partial-recursive-function|보편 부분 재귀 함수]]의 (1)에 의해 $\operatorname{Univ}_1$은 $2$자리 부분 재귀 함수이다. [[s-m-n-theorem|s-m-n 정리]]의 (5)를 $m = n = 1$로 $\operatorname{Univ}_1$에 쓰면 $1$자리 원시 재귀 함수 $f$가 있어, 모든 $e$에서 $f(e)$는 $1$자리 표기이고 $\llbracket f(e) \rrbracket_1$은 $\operatorname{Univ}_1$이 $\langle e, y \rangle$에서 정의되는 $\langle y \rangle$에서만 정의되며 거기서 값이 $\operatorname{Univ}_1(e, y) = \llbracket e \rrbracket_1(y)$이다. 곧 모든 $e$에서 $\llbracket f(e) \rrbracket_1 = \llbracket e \rrbracket_1$이고 $F_f = \mathbb{Z}_{\ge 0}$이다. $f(0)$은 표기이고 $0$은 표기가 아니므로 $f(0) \ne 0$이다.

   $f(x) = x$도 $F_f = \mathbb{Z}_{\ge 0}$이지만, 모든 수가 표기 고정점이라는 것이 $f(e) = e$라는 뜻은 아니다.
:::

:::exercise[정의역의 원소를 모두 넘는 수]
$\operatorname{dmn}$은 [[domain-of-a-numbered-partial-function|수가 정하는 부분함수의 정의역]]의 것이다.

1. 다음을 만족하는 $1$자리 부분 재귀 함수 $f$가 없음을 보여라. $\operatorname{dmn}(e)$가 유한집합인 모든 수 $e$에서 $f$가 $\langle e \rangle$에서 정의되고, $\operatorname{dmn}(e)$의 모든 원소 $x$에서 $x \le f(e)$이다.
2. $\operatorname{dmn}(e)$가 원소를 하나나 둘 갖고 $0$을 품는 $e$에서만 같은 것을 요구해도 그런 $f$가 없음을 보여라.
3. $\operatorname{dmn}(e)$가 원소를 정확히 하나 갖는 $e$에서만 요구하면 그런 $f$가 있음을 보여라.
:::

:::solution
1. 2의 $e$에서는 $\operatorname{dmn}(e)$가 유한집합이므로, 1의 요구를 만족하는 $f$는 2의 요구도 만족한다. 그래서 2를 보이면 된다.

2. $f$가 $1$자리 부분 재귀 함수라 하자. [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $f = \llbracket d \rrbracket_1$인 수 $d$가 있다. $\mathrm{T}_1$, $\mathrm{U}$는 [[kleene-t-predicate|클리니의 T 관계]]의 것이다. $R(e, x, y)$를
   $$
   \begin{gathered}
   x = 0 \text{이거나,} \\
   \mathrm{T}_1(d, e, y) \text{이고 } x = \mathrm{U}(y) + 1
   \end{gathered}
   $$
   로 두면, 클리니의 T 관계의 (1)과 [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3), [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (1)에 의해 재귀 관계이다. [[fixed-points-with-parameters|매개변수가 있는 고정점 정리]]의 (2)를 $m = 0$으로 쓰면 $\operatorname{dmn}(e) = \{x : \exists y\, R(e, x, y)\}$인 $1$자리 표기 $e$가 있다. 클리니 표준형 정리의 (1)에 의해, $f$가 $\langle e \rangle$에서 정의되면 $\mathrm{T}_1(d, e, y)$인 $y$가 있고 그런 모든 $y$에서 $\mathrm{U}(y) = f(e)$이며, 정의되지 않으면 그런 $y$가 없다. 따라서 다음이 성립한다.
   - $f$가 $\langle e \rangle$에서 정의되면 $\operatorname{dmn}(e) = \{0, f(e) + 1\}$이고,
   - 정의되지 않으면 $\operatorname{dmn}(e) = \{0\}$이다.

   어느 경우에나 $\operatorname{dmn}(e)$는 $0$을 품고 원소를 하나나 둘 갖는다. $f$가 $\langle e \rangle$에서 정의되지 않으면 요구를 어긴다. 정의되면 $f(e) + 1 \in \operatorname{dmn}(e)$이고 $f(e) + 1 > f(e)$이므로 역시 요구를 어긴다.

3. $\operatorname{left}$, $\operatorname{right}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다. $\mathrm{T}_1(e, \operatorname{left}(z), \operatorname{right}(z))$인 가장 작은 $z$가 있을 때만 정의되고 값이 $\operatorname{left}(z)$인 $1$자리 부분함수를 $f$라 하자. 짝짓기의 (4), 클리니의 T 관계의 (1), 원시 재귀 관계의 (3)과 [[partial-recursive-function|부분 재귀 함수와 재귀 함수]]의 (6), (4), (1)에 의해 $f$는 부분 재귀 함수이다. $\operatorname{dmn}(e) = \{a\}$라 하자. 수가 정하는 부분함수의 정의역의 (1)에 의해 $\mathrm{T}_1(e, a, s)$인 $s$가 있고, 짝짓기의 (2)에 의해 $z = \operatorname{pair}(a, s)$가 조건을 만족하므로 $f$는 $\langle e \rangle$에서 정의된다. 이때 $f(e) \in \operatorname{dmn}(e)$이므로 $f(e) = a$이고 요구를 만족한다.

   원소가 하나뿐임을 알면 하나를 찾는 것으로 끝난다. 2에서는 $0$을 찾은 뒤에 원소가 더 있는지 알 수 없다.
:::

:::exercise[수를 내는 가장 작은 0자리 번호]
수 $y$에 대하여 $\llbracket e \rrbracket_0(\varepsilon) = y$인 가장 작은 수 $e$를 $m(y)$라 하자($\llbracket e \rrbracket_0$이 $\varepsilon$에서 정의되지 않는 $e$는 세지 않는다).

1. 모든 $y$에서 $m(y)$가 정해지고 $y \ne y'$이면 $m(y) \ne m(y')$임을 보여라. $m(0)$을 구하라.
2. 모든 수 $x$에서 $m(y) > x$인 수 $y$가 있음을 보여라.
3. $1$자리 함수 $m$이 재귀 함수가 아님을 보여라.
4. $m(y) \le n$인 $\operatorname{pair}(y, n)$ 전체의 집합은 계산 가능 열거 집합이지만 결정가능 집합이 아님을 보여라. $\operatorname{pair}$는 [[pairing-on-nonnegative-integers|0 이상인 정수의 짝짓기]]의 것이다.
:::

:::solution
1. $\operatorname{Const}^0_y$는 [[basic-primitive-recursive-functions|덧셈, 곱셈, 거듭제곱, 잘린 뺄셈은 원시 재귀 함수이다]]의 (1)에 의해 원시 재귀 함수이므로 [[kleene-normal-form-theorem|클리니 표준형 정리]]의 (3)에 의해 $\llbracket e \rrbracket_0 = \operatorname{Const}^0_y$인 $e$가 있다. 그래서 $\llbracket e \rrbracket_0(\varepsilon) = y$인 수가 있고, [[well-ordering-principle|정렬 원리]]의 3에 의해 가장 작은 것이 있다. $m(y) = m(y') = e$이면 $y = \llbracket e \rrbracket_0(\varepsilon) = y'$이다.

   [[code-of-finite-sequence|유한열의 부호]]의 정의로 $\operatorname{code}(0) = 2^0 \cdot 1 = 1$, $\operatorname{code}(0, 0) = 2^1 \cdot 1 = 2$이다. $0 = \operatorname{code}(\varepsilon)$과 $1$은 길이가 $2$보다 짧은 열의 부호이므로 [[notation-for-partial-recursive-functions|부분 재귀 함수의 표기]]의 (1)에 의해 표기가 아니고, $\llbracket 0 \rrbracket_0 = \llbracket 1 \rrbracket_0 = \emptyset$이다. $2$는 같은 항목의 (3)에 의해 $\operatorname{Zero}$를 나타내는 $0$자리 표기이고 $\operatorname{Zero}(\varepsilon) = 0$이다. 그러므로 $m(0) = 2$이다.

2. 그런 $y$가 없으면 $m$은 $\{0, 1, \dots, x + 1\}$을 $\{0, 1, \dots, x\}$ 안으로 보내고, 1에 의해 단사이다. 앞의 집합은 원소를 $x + 2$개 가지므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 상은 원소를 $x + 2$개 갖는데, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 많아야 $x + 1$개이다. 모순이다.

3. $m$이 재귀 함수라 하자. $x < m(y)$인 $\langle x, y \rangle$ 전체는 [[decidable-set-and-relation|재귀 관계와 결정가능 집합]]의 (3)에 의해 재귀 관계이고, 2에 의해 모든 $x$에 그런 $y$가 있으므로, 같은 항목의 (5)에 의해 $g(x) = \mu y\, [x < m(y)]$는 $1$자리 재귀 함수이다. [[kleene-fixed-point-theorem|클리니의 고정점 정리]]의 (1)을 $n = 0$으로 $g$에 쓰면 $\llbracket e \rrbracket_0(\varepsilon) = g(e)$인 $0$자리 표기 $e$가 있다. $y = g(e)$로 두면 $m$의 정의에 의해 $m(y) \le e$이고, $g$의 정의에 의해 $e < m(y)$이다. 모순이므로 $m$은 재귀 함수가 아니다.

4. $m(y) \le n$인 것은 정확히 $e \le n$이고 $\llbracket e \rrbracket_0(\varepsilon) = y$인 $e$가 있을 때이다. $\mathrm{T}_0$, $\mathrm{U}$를 [[kleene-t-predicate|클리니의 T 관계]]의 것이라 하면, 클리니 표준형 정리의 (1)에 의해 이것은 정확히 어떤 수 $w$가 있어 $e = \operatorname{left}(w)$, $s = \operatorname{right}(w)$에서
   $$
   \begin{gathered}
   e \le n, \quad \mathrm{T}_0(e, s), \quad \mathrm{U}(s) = y
   \end{gathered}
   $$
   일 때이다. $y = \operatorname{left}(a)$, $n = \operatorname{right}(a)$로 두면 이것은 $\langle a, w \rangle$에 대한 조건이고, 클리니의 T 관계의 (1), 짝짓기의 (4), [[primitive-recursive-relation|원시 재귀 관계]]의 (1), (2), (3)과 재귀 관계와 결정가능 집합의 (1)에 의해 재귀 관계이다. 짝짓기의 (2)에 의해 모든 수 $a$는 $\operatorname{pair}(\operatorname{left}(a), \operatorname{right}(a))$이므로, 주어진 집합은 이 관계에 "어떤 $w$"를 붙인 것이고 [[computably-enumerable-set|계산 가능 열거 집합]]이다.

   이 집합이 결정가능 집합이면 재귀 관계와 결정가능 집합의 (7), (3)에 의해 $m(y) \le n$인 $\langle y, n \rangle$ 전체는 재귀 관계이고, 모든 $y$에 그런 $n$이 있으므로 같은 항목의 (5)에 의해 $\mu n\, [m(y) \le n] = m(y)$는 $y$의 재귀 함수이다. 이것은 3과 어긋난다.
:::
